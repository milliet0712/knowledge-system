import {metric} from './growth.mjs'
// Identity Toolkit owns passwords, mailbox verification and password reset.
export async function emailAuth({env,req,path,b,user,sql,db,hash,random,loginReply,now,reply,error}){
 if(!env.FIREBASE_API_KEY)return error(503,'邮箱服务尚未启用，请使用原登录方式')
 const email=String(b.email||'').trim().toLowerCase()
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return error(400,'请检查邮箱地址')
 const action=path.split('/').pop()
 if(!['register','login','reset','bind'].includes(action))return error(404,'未知请求')
 if(action==='bind'&&!user)return error(401,'请先登录原账户')
 const password=b.password
 if(action!=='reset'&&(typeof password!=='string'||!password.length||password.length>128||(action==='register'&&password.length<12)))return error(400,'注册密码需 12–128 位')
 const outgoing=action==='reset'||action==='register'
 for(const [scope,limit] of [['ip:'+req.headers.get('CF-Connecting-IP'),outgoing?10:30],['email:'+email,outgoing?3:12]]){
  const bucket=await hash('mail:'+outgoing+scope+Math.floor(now/600000))
  const rate=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket,now+600000).first()
  if(rate.n>limit)return error(429,'请稍后重试')
 }
 const send=async(endpoint,body)=>{
  const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+endpoint+'?key='+encodeURIComponent(env.FIREBASE_API_KEY),{
   method:'POST',headers:{'Content-Type':'application/json','X-Firebase-Locale':'zh-CN'},body:JSON.stringify(body)})
  const result=await r.json()
  if(r.status===429||r.status>=500||/INVALID_API_KEY|API_KEY_INVALID|OPERATION_NOT_ALLOWED|TOO_MANY_ATTEMPTS/.test(result.error?.message||''))throw Error('email service unavailable')
  return r.ok?result:null
 }
 if(action==='reset'){
  await send('sendOobCode',{requestType:'PASSWORD_RESET',email})
  return reply({message:'如该邮箱已注册，请查收重置邮件。新密码生效后请重新登录。'})
 }
 const auth=await send(action==='register'?'signUp':'signInWithPassword',{email,password,returnSecureToken:true})
 if(!auth?.idToken)return error(400,action==='register'?'暂时无法注册，请检查邮箱、密码或尝试登录':'邮箱或密码错误')
 const profile=(await send('lookup',{idToken:auth.idToken}))?.users?.[0]
 if(!profile?.localId||profile.disabled||profile.email.toLowerCase()!==email)return error(400,'邮箱身份核验失败')
 if(!profile.emailVerified){
  if(!await send('sendOobCode',{requestType:'VERIFY_EMAIL',idToken:auth.idToken}))return error(400,'验证邮件发送失败，请稍后重新登录')
  return reply({message:'已发送验证邮件。请先点击邮件中的链接，再回到这里登录。绑定原账号时请再次选择绑定。'})
 }
 const uid=await hash('firebase:'+profile.localId)
 const linked=await sql('SELECT name FROM identities WHERE uid=?',uid).first()
 if(action==='bind'){
  if(linked||await sql('SELECT name FROM identities WHERE name=?',user.name).first())return error(409,'邮箱或账户已绑定，无法覆盖')
  await sql('INSERT INTO identities VALUES(?,?)',uid,user.name).run()
  return reply({message:'绑定完成，今后可以使用邮箱登录此账户。'})
 }
 const name=linked?.name||'u.'+uid.slice(0,20)
 const token=random(),session=await hash(token)
 if(!linked)await db.batch([sql('INSERT INTO identities VALUES(?,?)',uid,name),sql('INSERT INTO learners(name,credential) VALUES(?,?)',name,random())])
 if(!linked)await metric(sql,now,'signup').run().catch(()=>{})
 const data=await sql('UPDATE learners SET session=?,expires=?,ticket=NULL WHERE name=? RETURNING name,until',session,now+3600000,name).first()
 return loginReply({...data,bound:true},token)
}
