import {spawn,execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {once} from 'node:events'
const dir=mkdtempSync(tmpdir()+'/atlas-')
const origin='http://127.0.0.1:18787'
const env={...process.env,PORT:'18787',DATA_DIR:dir,ORIGIN:origin}
const server=spawn(process.execPath,['server/main.mjs'],{env,stdio:['ignore','pipe','inherit']})
let cookie=''
async function api(path,b={},status=200,source=origin){
 const res=await fetch(origin+'/api/'+path,{method:'POST',headers:{cookie,origin:source,'Content-Type':'application/json'},body:JSON.stringify(b)})
 const data=await res.json()
 assert.equal(res.status,status,path+JSON.stringify(data))
 if(res.headers.has('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
 return data
}
const cli=action=>execFileSync(process.execPath,['server/main.mjs',action,'test01'],{env})
try{
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(()=>{throw Error('startup failed')})])
 assert.match(await (await fetch(origin)).text(),/js\/member.js/)
 assert.equal((await fetch(origin+'/server/questions.mjs')).status,404)
 const creds={name:'test01',password:'test-only-long-string'}
 await api('next',{},401)
 await api('register',creds,403,'https://invalid.test')
 await api('register',creds)
 await api('next',{until:9999999999999},403)
 const old=cookie
 await api('logout')
 cookie=old
 assert.deepEqual(await api('me'),{})
 await api('login',{...creds,password:'not-the-password'},401)
 await api('login',creds)
 cli('grant')
 assert((await api('me')).until>Date.now())
 const q=await api('next')
 assert(!q.answer)
 const result=await api('answer',{ticket:q.ticket,choice:q.options[0]})
 assert(result.reason&&result.due>Date.now())
 await api('answer',{ticket:q.ticket,choice:q.options[0]},409)
 assert.equal((await api('next',{review:true})).next,result.due)
 cli('revoke')
 await api('next',{},403)
 console.log('PASS login / logout / membership / review / revocation')
}finally{server.kill();rmSync(dir,{recursive:true,force:true})}
