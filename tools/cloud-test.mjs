// Local D1 interface backed by ephemeral SQLite. No network or real credentials.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import worker from '../server/worker.mjs'
import {SEED} from '../js/seed.js'
const db=new DatabaseSync(':memory:')
const DB={
 prepare(s){
  const st=db.prepare(s)
  let args=[]
  return {bind(...values){args=values;return this},run:()=>({meta:st.run(...args)}),first:()=>st.get(...args),all:()=>({results:st.all(...args)})}
 },
 batch:items=>items.map(x=>{const r=x.all();return {...r,meta:db.prepare('SELECT changes() AS changes').get()}})
}
let cookie='',admin=''
const env={DB}
const origin='https://example.test'
async function api(path,data={},status=200,from=origin){
 const req=new Request(origin+'/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',origin:from,cookie,"X-Admin-Key":admin},body:JSON.stringify(data)})
 const r=await worker.fetch(req,env)
 assert.equal(r.status,status,path)
 assert.equal(r.headers.get('cache-control'),'no-store')
 if(r.headers.has('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0]
 return r.json()
}
const name='learner'
await api('register',{name},403,'https://invalid.test')
const {key}=await api('register',{name})
assert.equal(key.length,40)
assert.deepEqual(await api('me'),{name,until:0})
await api('next',{until:9999999999999},403)
const previous=cookie
await api('logout')
cookie=previous
await api('next',{},401)
await api('login',{name,password:'wrong'},401)
await api('login',{name,password:key})
await api('admin/members',{},503)
env.ADMIN_KEY=crypto.randomUUID()
await api('admin/members',{},401)
admin=env.ADMIN_KEY
const stats=await api('admin/members')
assert.equal(stats.total,1)
assert.deepEqual(stats.members,[{name,until:0}])
await api('admin/change',{name,until:0,action:'grant'})
await api('admin/change',{name,until:0,action:'grant'},409)
const result=await api('admin/members',{paid:true})
assert.equal(result.paid,1)
assert.equal(result.logs.length,1)
await api('admin/change',{name,until:result.members[0].until,action:'revoke'})
await api('next',{},403)
await api('admin/change',{name,until:0,action:'grant'})
admin=''
for(let i=0;i<12;i++){
 const q=await api('next')
 assert.equal(q.studied,i)
 const answer={choice:q.options[0],ticket:q.ticket}
 const a=await api('answer',answer)
 assert.equal(SEED.entries.find(e=>e.id===a.id).name,a.term)
 assert(a.due>Date.now())
 await api('answer',answer,409)
}
assert((await api('next',{review:true})).next>Date.now())
db.exec('UPDATE reviews SET due=0')
assert.equal((await api('next',{review:true})).due,12)
const rows=[['输入假说','测试题','A','B','C','说明','th-input-hypothesis']]
await api('admin/import',{rows},401)
admin=env.ADMIN_KEY
assert.equal((await api('admin/import',{rows})).added,1)
assert.equal((await api('admin/import',{rows})).added,0)
admin=''
const privateQ=await api('next')
assert.equal(privateQ.total,13)
assert.equal(privateQ.answer,undefined)
assert.equal((await api('answer',{ticket:privateQ.ticket,choice:'A'})).id,'th-input-hypothesis')
db.exec('UPDATE learners SET until=1')
await api('next',{},403)
await api('email/login',{},503)
const network=globalThis.fetch
let verified=false
const mail={email:'tester@example.org',password:'unique-test-password'}
env.FIREBASE_API_KEY='mock'
globalThis.fetch=async url=>Response.json(url.includes(':lookup')?{users:[{localId:'123',email:mail.email,emailVerified:verified}]}:{idToken:'fake'})
try{
 assert((await api('email/register',mail)).message)
 await api('email/reset',{email:mail.email})
 verified=true
 await api('email/bind',mail)
 await api('logout')
 assert.equal((await api('email/login',mail)).name,name)
 assert.equal((await api('me')).bound,true)
}finally{globalThis.fetch=network}
db.close()
console.log('PASS cloud registration, session, expiry, 12 questions, review')
