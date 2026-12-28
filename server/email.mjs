import {within} from './protection.mjs'
import {metric} from './growth.mjs'

const bytes=s=>new TextEncoder().encode(s)
async function verifier(proof,salt){
 const key=await crypto.subtle.importKey('raw',bytes(proof),'PBKDF2',false,['deriveBits'])
 const result=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:10000,salt:bytes(salt)},key,256)
 return Array.from(new Uint8Array(result),n=>n.toString(16).padStart(2,'0')).join('')
}
function equal(a,b){
 if(!a||a.length!==b.length)return false
 let diff=0
 for(let i=0;i<b.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i)
 return diff===0
}
const valid=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x)
export async function emailAuth({req,path,b,user,sid,sql,db,hash,random,loginReply,now,error}){
 const mode=path.slice('/api/email/'.length)
 if(!['register','bind','login','recover','change'].includes(mode))return error(404,'未知操作')
 const email=typeof b.email==='string'?b.email.trim().toLowerCase():''
 if(email.length>254||!/^[^@\s]{1,64}@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(email)||!valid(b.proof))return error(400,'请检查邮箱和密码')
 const bind=mode==='bind',create=mode==='register',change=mode==='change'
 if((bind||change)&&!user)return error(401,'请重新登录')
 if(create&&user)return error(409,'请先退出当前账户，或直接绑定邮箱')
 const id=await hash('email:'+email),ip=req.headers.get('CF-Connecting-IP')||'local'
 if(!await within(sql,hash,now,'auth:'+ip,50,600000)||
    !await within(sql,hash,now,'auth:'+mode+':'+id,10,600000)||
    (create&&!await within(sql,hash,now,'signup:'+ip,10,600000)))return error(429,'尝试次数过多，请十分钟后重试')
 const token=random(),session=await hash(token),expiry=now+604800000
 const fail=()=>error(403,'邮箱、密码或恢复码有误，请核对后重试')
 const recoveryCode=random(),salt=random()
 const digest=(name,code)=>hash('recovery:'+name+':'+code)
 if(create||bind){
  const name=create?'u.'+random().slice(0,16):user.name
  const credential=bind?await hash(name+':'+String(b.loginCode||'').trim()):random()
  const args=[id,name,email[0]+'***@'+email.split('@')[1],salt,await verifier(b.proof,salt),await digest(name,recoveryCode)]
  const insert='INSERT OR IGNORE INTO local_logins(email_id,name,hint,salt,verifier,recovery) '
  const [result]=await db.batch([
   bind?sql(insert+'SELECT ?,?,?,?,?,? FROM learners WHERE name=? AND credential=? AND (session=? OR name=(SELECT name FROM devices WHERE session=?))',...args,name,credential,sid,sid)
       :sql(insert+'VALUES(?,?,?,?,?,?)',...args),
   bind?sql('UPDATE learners SET session=?,expires=?,ticket=NULL WHERE name=? AND changes()=1',session,expiry,name)
       :sql('INSERT INTO learners(name,credential,session,expires) SELECT ?,?,?,? WHERE changes()=1',name,credential,session,expiry),
   sql('DELETE FROM devices WHERE name=? AND changes()=1',name)
  ])
  if(!result.meta.changes)return error(409,bind?'绑定失败，请检查原登录码和邮箱是否已绑定':'无法注册，请尝试登录或使用其他邮箱')
  if(create)await metric(sql,now,'signup').run().catch(()=>{})
  return loginReply({name,until:user?.until||0,recoveryCode},token)
 }
 const row=await sql('SELECT * FROM local_logins WHERE email_id=?',id).first()
 if(mode==='recover'){
  const value=await digest(row?.name||'-',String(b.recoveryCode||'').trim())
  if(!equal(row?.recovery,value))return fail()
 }else{
  const input=change?b.currentProof:b.proof
  if(!valid(input))return fail()
  const value=await verifier(input,row?.salt||salt)
  if(!equal(row?.verifier,value))return fail()
  if(mode==='login'){
   const account=await sql('UPDATE learners SET session=?,expires=?,ticket=NULL WHERE name=? AND EXISTS(SELECT 1 FROM local_logins WHERE email_id=? AND verifier=?) RETURNING name,until',session,expiry,row.name,id,value).first()
   return account?loginReply(account,token):fail()
  }
  if(user.name!==row.name)return fail()
 }
 // Rotate both credentials and revoke the prior session in a single D1 transaction.
 const [,updated]=await db.batch([
  sql('UPDATE local_logins SET salt=?,verifier=?,recovery=? WHERE email_id=? AND verifier=? AND recovery=?'+(change?' AND EXISTS(SELECT 1 FROM learners WHERE name=? AND (session=? OR name=(SELECT name FROM devices WHERE session=?)))':''),
   salt,await verifier(b.proof,salt),await digest(row.name,recoveryCode),id,row.verifier,row.recovery,...(change?[row.name,sid,sid]:[])),
  sql('UPDATE learners SET session=?,expires=?,ticket=NULL WHERE name=? AND changes()=1 RETURNING name,until',session,expiry,row.name),
  sql('DELETE FROM devices WHERE name=? AND changes()=1',row.name)
 ])
 const account=updated.results[0]
 return account?loginReply({...account,recoveryCode},token):fail()
}
