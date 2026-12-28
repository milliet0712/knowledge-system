import './create-bank.mjs'
// Local D1 interface backed by ephemeral SQLite. No network or real credentials.
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
const {default:worker}=await import('../server/worker.mjs')
import {SEED} from '../js/seed.js'
const db=new DatabaseSync(':memory:')
const DB={
 prepare(s){
  const st=()=>db.prepare(s)
  let args=[]
  return {bind(...values){args=values;return this},run:async()=>({meta:st().run(...args)}),first:()=>st().get(...args),all:()=>({results:st().all(...args)})}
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
assert.deepEqual((await api('me',{catalog:true})).catalog,{total:500,imported:0,exam:40})
for(const kind of ['status','quiz','review','compare'])await api('allowance',{kind},401)
await api('allowance',{kind:'quiz',ids:['test']},401)
await api('learning',{action:'read'},401)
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
await api('me',{visit:true,first:true})
await api('me',{visit:true,first:false})
await api('admin/issue',{days:365,count:1},400)
const trial=await api('admin/issue',{days:7,count:2})
const pass=await api('admin/issue',{days:30,count:3})
const chart=(await api('admin/members')).growth
assert.equal(chart.week.length,7)
assert.equal(chart.week.at(-1).visits,2)
assert.equal(chart.week.at(-1).browsers,1)
assert.equal(chart.week.at(-1).signups,1)
assert(!JSON.stringify(chart).includes(pass.codes[0]))
assert.equal(chart.totals.available,5)
await api('admin/revoke-code',{id:chart.codes[0].id})
admin=''
await api('admin/issue',{days:30,count:1},401)
await api('redeem',{code:pass.codes[2]},409)
const gift=await api('redeem',{code:trial.codes[0].toLowerCase()})
assert.equal(gift.days,7)
await api('redeem',{code:trial.codes[0]},409)
await api('redeem',{code:trial.codes[1]},409)
const full=await api('redeem',{code:pass.codes[0]})
assert.equal(full.until,gift.until+30*86400000)
await api('redeem',{code:pass.codes[0]},409)
db.exec('UPDATE vouchers SET expiry=1 WHERE used IS NULL')
await api('redeem',{code:pass.codes[1]},409)
admin=env.ADMIN_KEY
const updated=await api('admin/members')
assert.equal(updated.growth.week.at(-1).redeemed,2)
assert.equal(updated.growth.totals.used,2)
assert.equal(updated.growth.totals.available,0)
await api('admin/change',{name,until:full.until,action:'revoke'})
console.log('PASS redemption, expiry, revocation, replay protection and daily totals')
await api('admin/change',{name,until:0,action:'grant'})
admin=''
const {questions:pastQuestions}=await import('../js/past-data.js')
const ids=pastQuestions.slice(0,5).map(q=>q.id)
const guest=crypto.randomUUID()
const host='https://milliet0712.github.io'
await api('guide',{guest,ids},401,host)
await api('allowance',{kind:'quiz',ids:['constructor']},400)
assert.deepEqual(Object.keys((await api('allowance',{kind:'quiz',ids})).data.guides),ids)
const beforePractice=Date.now
let simulatedMinute=beforePractice()
Date.now=()=>simulatedMinute
for(let i=0;i<30;i++)await api('next')
await api('next',{},429)
for(let i=0;i<500;i++){
 if(i%20===0)simulatedMinute+=60000
 const q=await api('next')
 assert.equal(q.studied,i)
 assert.equal(q.total,500)
 assert(q.source.kind)
 assert.equal(q.answer,undefined)
 assert.equal(new Set(q.options).size,3)
 const answer={choice:q.options[0],ticket:q.ticket}
 const a=await api('answer',answer)
 assert.deepEqual(a.source,q.source)
 assert.equal(SEED.entries.find(e=>e.id===a.id).name,a.term)
 assert(a.due>Date.now())
 await api('answer',answer,409)
}
Date.now=beforePractice
db.exec('DELETE FROM limits')
assert((await api('next',{review:true})).next>Date.now())
db.exec('UPDATE reviews SET due=0')
assert.equal((await api('next',{review:true})).due,500)
for(const [exam,total] of [[2019,8],[2020,7],[2021,7],[2024,18],['all',40]]){
 const q=await api('next',{exam})
 assert.equal(q.total,total)
 if(exam!=='all')assert.equal(q.source.year,exam)
 assert(q.source.number&&q.source.url.startsWith('https://yz.'))
 const result=await api('answer',{ticket:q.ticket,choice:q.options[1]})
 assert.deepEqual(result.source,q.source)
}
await api('next',{exam:2023},400)
const rows=[['输入假说','测试题','A','B','C','说明','th-input-hypothesis']]
await api('admin/import',{rows},401)
admin=env.ADMIN_KEY
assert.equal((await api('admin/import',{rows})).added,1)
assert.equal((await api('admin/import',{rows})).added,0)
admin=''
const selected=await api('next',{curated:true})
assert.equal(selected.total,1)
assert.equal(selected.prompt,'测试题')
const privateQ=await api('next')
assert.equal(privateQ.total,501)
assert.equal(privateQ.answer,undefined)
assert.equal((await api('answer',{ticket:privateQ.ticket,choice:'A'})).id,'th-input-hypothesis')
const studioData={action:'save',row:['输入假说','进阶理解题','答案一','答案二','答案三','自编解析','th-input-hypothesis'],source:'练习来源'}
await api('admin/studio',studioData,401)
admin=env.ADMIN_KEY
const manageItem=(params,status=200)=>api('admin/studio',params,status)
await manageItem({...studioData,source:''},400)
await manageItem({...studioData,row:studioData.row.map((s,i)=>i===3?'答案一':s)},400)
const draft=await manageItem(studioData)
assert.equal(draft.state,'draft')
assert.equal((await api('me',{catalog:true})).catalog.total,501)
await manageItem(studioData,409)
assert.equal((await manageItem({action:'list',state:'draft',query:'进阶'})).items.length,1)
assert.equal((await manageItem({action:'read',id:draft.id})).row[7].kind,studioData.source)
const activeItem=await manageItem({...draft,action:'publish'})
await manageItem({...draft,action:'publish'},409)
await manageItem({...studioData,...activeItem},409)
assert.equal((await api('admin/members')).bankSize,502)
const issuedItem=await api('next')
assert.equal(issuedItem.prompt,'进阶理解题')
assert.equal(issuedItem.source.kind,studioData.source)
assert(!JSON.stringify(issuedItem).includes('自编解析'))
const removed=await manageItem({...activeItem,action:'withdraw'})
await api('answer',{ticket:issuedItem.ticket,choice:'答案一'},409)
const updatedItem=await manageItem({...studioData,...removed,source:'修订来源'})
const online=await manageItem({...updatedItem,action:'publish'})
const retryQ=await api('next')
assert.equal(retryQ.source.kind,'修订来源')
const attempt={ticket:retryQ.ticket,choice:'答案一'}
const firstResult=await api('answer',attempt)
assert(firstResult.correct)
const firstReview=db.prepare('SELECT * FROM reviews WHERE name=? AND q=?').get(name,online.id+11)
assert.deepEqual(await api('answer',{...attempt,retry:true}),firstResult)
await api('answer',{...attempt,retry:true,choice:'答案二'},409)
assert.deepEqual(db.prepare('SELECT * FROM reviews WHERE name=? AND q=?').get(name,online.id+11),firstReview)
await manageItem({...online,action:'withdraw'})
assert.equal((await api('next')).total,501)
admin=''
console.log('PASS private question workflow, ticket invalidation, score recovery and stable numbering')
db.exec('UPDATE learners SET until=1')
await api('next',{},403)
const network=globalThis.fetch
const mail={email:'tester@example.org',proof:'a'.repeat(64)}
await api('email/bind',{...mail,loginCode:'bad'},409)
const linked=await api('email/bind',{...mail,loginCode:key})
assert.equal(linked.until,1)
assert.equal(linked.name,name)
await api('logout')
await api('email/login',{...mail,proof:'b'.repeat(64)},403)
assert.equal((await api('email/login',{...mail,email:mail.email.toUpperCase()})).name,name)
assert.equal((await api('me',{catalog:true})).bound,true)
await api('wx/create',{},503)
// Simulated provider uses disposable keys. Test calls never contact WeChat.
const algo={name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'}
const pair=await crypto.subtle.generateKey(algo,true,['sign','verify'])
const encode=x=>new TextEncoder().encode(x)
const b64=x=>Buffer.from(x).toString('base64')
Object.assign(env,{WX_ENABLED:'1',WX_ORIGIN:origin,WX_APPID:'wxDemo',WX_MCHID:'demo',WX_PRIVATE_KEY:b64(await crypto.subtle.exportKey('pkcs8',pair.privateKey)),WX_SERIAL:'test',WX_PUBLIC_KEY_ID:'test-key',WX_PUBLIC_KEY:b64(await crypto.subtle.exportKey('spki',pair.publicKey)),WX_API_V3_KEY:crypto.randomUUID().replaceAll('-','')})
async function headers(body){
 const ts=Math.floor(Date.now()/1000),nonce=crypto.randomUUID()
 return {'Wechatpay-Serial':'test-key','Wechatpay-Nonce':nonce,'Wechatpay-Timestamp':String(ts),'Wechatpay-Signature':b64(await crypto.subtle.sign(algo,pair.privateKey,encode([ts,nonce,body,''].join('\n'))))}
}
globalThis.fetch=async (url,opts)=>{
 assert.equal(url,'https://api.mch.weixin.qq.com/v3/pay/transactions/native')
 assert.equal(JSON.parse(opts.body).amount.total,990)
 const body=JSON.stringify({code_url:'weixin://wxpay/bizpayurl?pr=demo'})
 return new Response(body,{headers:await headers(body)})
}
const order=await api('wx/create',{amount:1})
assert.equal((await api('wx/create')).id,order.id)
globalThis.fetch=network
async function notify(total,tamper=false){
 const value={appid:'wxDemo',mchid:'demo',out_trade_no:order.id,transaction_id:'mock',trade_state:'SUCCESS',trade_type:'NATIVE',amount:{total,currency:'CNY'}}
 const key=await crypto.subtle.importKey('raw',encode(env.WX_API_V3_KEY),'AES-GCM',false,['encrypt'])
 const nonce=crypto.randomUUID().slice(0,12)
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv:encode(nonce)},key,encode(JSON.stringify(value)))
 const body=JSON.stringify({event_type:'TRANSACTION.SUCCESS',resource:{nonce,algorithm:'AEAD_AES_256_GCM',original_type:'transaction',ciphertext:b64(cipher)}})
 return (await worker.fetch(new Request(origin+'/api/wx/notify',{method:'POST',body:tamper?body+' ':body,headers:await headers(body)}),env)).status
}
assert.equal(await notify(1),400)
assert.equal(await notify(1290),400)
assert.equal(await notify(990,true),400)
assert.equal((await api('me')).until,1)
assert.equal(await notify(990),204)
const paidUntil=(await api('me')).until
assert(paidUntil>Date.now()+29*86400000)
assert.equal(await notify(990),204)
assert.equal((await api('me')).until,paidUntil)
assert((await api('wx/status',{id:order.id})).paid)
console.log('PASS mock email and WeChat Pay, server amount, signature, duplicate handling')
const frame=await worker.fetch(new Request(origin+'/api/portal'),env)
assert.match(frame.headers.get('content-security-policy'),/frame-ancestors https:\/\/milliet0712.github.io/)
let panelToken=''
async function panel(path,body={},expected=200){
 const r=await worker.fetch(new Request(origin+'/api/'+path,{method:'POST',headers:{origin,'Content-Type':'application/json','X-Study-Panel':'1',Authorization:'Bearer '+panelToken,cookie},body:JSON.stringify(body)}),env)
 assert.equal(r.status,expected)
 assert(!r.headers.get('set-cookie'))
 return r.json()
}
assert(!(await panel('me')).name)
const account=await panel('register',{name:'panelstudent'})
panelToken=account.sessionToken
assert(panelToken)
const grantTest=async kind=>panel('allowance',{kind})
assert.equal((await grantTest('compare')).allowed,false)
for(const [kind,max] of [['review',20],['quiz',5]]){
 for(let i=1;i<=max;i++){
  const r=await grantTest(kind)
  assert.equal(r[kind],i)
  assert.equal(r.allowed,true)
 }
 assert.equal((await grantTest(kind)).allowed,false)
}
assert.equal((await panel('allowance',{kind:'quiz',ids})).data,undefined)
await panel('allowance',{kind:'bogus'},400)
const {allowance}=await import('../server/allowance.mjs')
const clock=(time)=>allowance((q,...args)=>DB.prepare(q).bind(...args),{name:'clock',until:0},Date.parse(time),'review')
assert.equal((await clock('2026-12-27T15:59:59Z')).review,1)
assert.equal((await clock('2026-12-27T16:00:00Z')).review,1)
assert.equal((await clock('2026-12-27T16:01:00Z')).review,2)
await panel('next',{},403)
admin=env.ADMIN_KEY
await api('admin/change',{name:account.name,until:0,action:'grant'})
assert((await panel('me')).until>Date.now())
assert((await panel('next')).ticket)
for(const kind of ['review','quiz','compare'])assert.equal((await grantTest(kind)).allowed,true)
await panel('logout')
await panel('next',{},401)
panelToken=(await panel('login',{name:account.name,password:account.key})).sessionToken
assert((await panel('me')).until>Date.now())
console.log('PASS isolated panel registration, manual grant, practice, logout, login')
await panel('logout')
await panel('membership',{action:'status'},401)
const entry=await panel('register',{name:'renewtester'})
panelToken=entry.sessionToken
const applyNow=until=>panel('membership',{action:'submit',until})
const pending=(await applyNow(0)).application
assert.equal((await applyNow(0)).application.id,pending.id)
assert.equal((await panel('me',{catalog:true})).application.status,'pending')
await panel('next',{},403)
admin=''
await api('admin/applications',{action:'list'},401)
admin=env.ADMIN_KEY
const decision=(a,until,action='approve',status=200)=>api('admin/applications',{action,until,id:a.id,note:'测试回复'},status)
await decision(pending,0,'decline')
assert.equal((await panel('membership',{action:'status'})).application.note,'测试回复')
const another=(await applyNow(0)).application
await panel('membership',{action:'cancel',id:another.id})
await decision(another,0,'approve',409)
const valid=(await applyNow(0)).application
const accepted=await decision(valid,0)
assert(accepted.until>Date.now())
await decision(valid,0,'approve',409)
assert.equal((await panel('me')).until,accepted.until)
const renewal=(await applyNow(accepted.until)).application
assert.equal(renewal.renewal,1)
await decision(renewal,0,'approve',409)
const renewed=await decision(renewal,accepted.until)
assert.equal(renewed.until-accepted.until,30*86400000)
const conversion=await api('admin/applications',{action:'list',status:'approved'})
assert.equal(conversion.submitted,4)
assert.equal(conversion.approved,2)
assert.equal(conversion.renewed,1)
assert.equal(conversion.pending,0)
const manual=(await applyNow(renewed.until)).application
await api('admin/change',{name:entry.name,action:'grant',until:renewed.until})
assert.equal((await panel('membership',{action:'status'})).application.status,'approved')
await decision(manual,renewed.until,'approve',409)
db.prepare('UPDATE learners SET until=? WHERE name=?').run(Date.now()+3600000,entry.name)
assert((await api('admin/members',{ending:true})).members.some(u=>u.name===entry.name))
console.log('PASS membership application, deduplication, cancellation, approval, extension, reminders and reporting')
await panel('logout')
panelToken=''
{
 const credentials={email:'panel@example.org',proof:'b'.repeat(64)}
 const created=await panel('email/register',credentials)
 assert(created.recoveryCode&&created.sessionToken)
 await panel('email/register',credentials,409)
 panelToken=created.sessionToken
 assert.equal((await panel('me')).name,created.name)
 const owner=(await panel('allowance',{kind:'status'})).owner
 const load={action:'read',owner}
 assert.deepEqual(await panel('learning',load),{revision:0,state:null})
 const save={action:'save',owner,revision:0,state:{
  study:{cards:{item:{due:0,count:2}},notes:{item:'字'.repeat(2800)},days:{},material:[],errors:['item']},
  fav:{item:2},marks:Object.fromEntries(pastQuestions.map(q=>[q.id,'again'])),log:{days:{},goal:5,recent:['item']}
 }}
 assert.equal((await panel('learning',save)).revision,1)
 await panel('learning',{...save,state:{bad:true}},400)
 await panel('learning',{...load,owner:'stranger'},403)
 const deviceA=panelToken
 const deviceB=(await panel('email/login',credentials)).sessionToken
 panelToken=deviceB
 assert.deepEqual((await panel('learning',load)).state,save.state)
 assert.equal((await panel('learning',{...save,state:{...save.state,fav:{}}})).conflict,true)
 panelToken=deviceA
 assert.equal((await panel('learning',load)).revision,1)
 const reset={...credentials,proof:'c'.repeat(64),recoveryCode:created.recoveryCode}
 const recovered=await panel('email/recover',reset)
 assert.notEqual(recovered.recoveryCode,created.recoveryCode)
 assert(!(await panel('me')).name)
 panelToken=deviceB
 await panel('learning',load,401)
 await panel('email/recover',reset,403)
 await panel('email/login',credentials,403)
 panelToken=recovered.sessionToken
 assert.equal((await panel('learning',load)).revision,1)
 await panel('email/change',{...credentials,currentProof:credentials.proof},403)
 const changed=await panel('email/change',{...credentials,currentProof:reset.proof})
 assert(changed.sessionToken)
 assert.equal((await panel('email/login',credentials)).name,created.name)
 const data=await panel('email/login',mail)
 panelToken=data.sessionToken
 await panel('learning',load,403)
 const second=(await panel('allowance',{kind:'status'})).owner
 assert.equal((await panel('learning',{...load,owner:second})).state,null)
 console.log('PASS cloud sync, concurrent devices, stale writes, password reset and account isolation')
 assert.equal((await panel('me')).name,name)
 assert.equal((await panel('membership',{action:'status'})).application,null)
 console.log('PASS D1 email, legacy binding, one-use recovery, credential rotation and isolation')
}
const fb={receipt:crypto.randomUUID(),entry:'th-input-hypothesis',kind:'补充文献',note:'请检查版本和页码',source:'Krashen (1982)'}
const gh='https://milliet0712.github.io'
const preflight=await worker.fetch(new Request(origin+'/api/feedback',{method:'OPTIONS',headers:{origin:gh}}),env)
assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),gh)
await api('feedback',fb,403,'https://invalid.test')
await api('feedback',{...fb,source:''},400,gh)
await api('feedback',{...fb,entry:'unknown'},400,gh)
await api('admin/feedback',{state:'待审核'},403,gh)
admin=''
await api('admin/feedback',{state:'待审核'},401)
const receiptResult=await api('feedback',fb,200,gh)
assert.deepEqual(receiptResult,{id:1,state:'待审核'})
assert.deepEqual(await api('feedback',fb),receiptResult)
admin=env.ADMIN_KEY
const queue=await api('admin/feedback',{state:'待审核'})
assert.equal(queue.items.length,1)
assert.equal(queue.items[0].title,'输入假说')
assert.equal(queue.items[0].source,fb.source)
const changeFeedback={action:'change',id:1,state:'已采纳',revision:0}
await api('admin/feedback',changeFeedback)
await api('admin/feedback',changeFeedback,409)
assert.deepEqual(await api('feedback',{action:'status',receipt:fb.receipt},200,gh),{id:1,state:'已采纳'})
await api('feedback',{action:'status',receipt:crypto.randomUUID()},404,gh)
for(let i=0;i<8;i++)await api('feedback',{...fb,receipt:crypto.randomUUID()})
await api('feedback',{...fb,receipt:crypto.randomUUID()},429)
console.log('PASS feedback validation, origin, idempotency, review, receipt and throttling')
db.close()
console.log('PASS cloud registration, session, expiry, 500 questions, review')
const {bank}=await import('../server/bank.mjs')
const upload=Array.from({length:30},(_,i)=>['语音学','原有题 '+i,'甲','乙','丙','练习','br-phonetics'])
const existing=bank(upload,30)
assert.equal(existing.size,500)
for(let i=0;i<30;i++)assert.equal(existing.get(12+i),upload[i])
const withNew=bank([...upload,rows[0]],30)
assert.equal(withNew.size,501)
for(const [key,row] of existing)assert.equal(withNew.get(key),row)
console.log('PASS 30 previous uploads, stable IDs and new imports')

// Simulate the old installation with a rowid gap and a subsequent cold start.
const legacyDb=new DatabaseSync(':memory:')
legacyDb.exec("CREATE TABLE cases(prompt TEXT PRIMARY KEY,content TEXT); CREATE TABLE learners(q INTEGER,ticket TEXT); CREATE TABLE bank_editions(version INTEGER PRIMARY KEY,original INTEGER); INSERT INTO bank_editions VALUES(1,2); INSERT INTO cases(rowid,prompt,content) VALUES(1,'A','[]'),(3,'B','[]')")
const {studioSchema}=await import('../server/studio.mjs')
function migrate(){for(const statement of studioSchema(s=>s))legacyDb.exec(statement)}
migrate()
legacyDb.exec("UPDATE private_bank SET state='off' WHERE id=1")
migrate()
assert.deepEqual(legacyDb.prepare('SELECT id,prompt,state FROM private_bank ORDER BY id').all().map(r=>[r.id,r.prompt,r.state]),[[1,'A','off'],[2,'B','live']])
legacyDb.close()
console.log('PASS legacy migration, hidden items and repeated cold starts')
