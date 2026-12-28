import {learning,learningTables} from './learning.mjs'
import {applicationTables,apply,latest} from './applications.mjs'
import {privateOffset,studioSchema} from './studio.mjs'
import {within,roundData} from './protection.mjs'
import {feedbackTables,submit} from './feedback.mjs'
import {quotaTable,allowance} from './allowance.mjs'
import {portal} from './portal.mjs'
import {tables,metric,redeem} from './growth.mjs'
import {notify,payment,configured} from './wechat.mjs'
import {emailAuth} from './email.mjs'
import {manage} from './admin.mjs'
import {bank,bankSize,selectPool,sourceOf} from './bank.mjs'
const ids=['th-interaction-hypothesis','th-output-hypothesis','cp-wtc','th-cooperation','th-speech-act','th-conceptual-metaphor','cp-phoneme','cp-inflection','cp-collocation','mt-questionnaire','th-noticing-hypothesis','cp-interlanguage']
const day=86400000
const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')
const random=()=>hex(crypto.getRandomValues(new Uint8Array(20)))
const hash=async s=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))))
const reply=(data,status=200,headers={})=>Response.json(data,{status,headers:{'Cache-Control':'no-store',...headers}})
const error=(status,message)=>reply({error:message},status)
let ready=false
async function api(req,db,url,env,allowedOrigin=url.origin){
 if(req.method!=='POST'||req.headers.get('origin')!==allowedOrigin||req.headers.get('content-type')!=='application/json')return error(403,'请求来源不符')
 if(!req.body)return error(400,'缺少请求内容')
 const reader=req.body.getReader(),decoder=new TextDecoder()
 let size=0,rawBody=''
 while(true){
  const {value,done}=await reader.read()
  if(done)break
  size+=value.length
  if(size>(url.pathname==='/api/learning'?524288:url.pathname==='/api/admin/import'?128000:url.pathname==='/api/admin/studio'?32768:4096)){await reader.cancel();return error(413,'请求过长')}
  rawBody+=decoder.decode(value,{stream:true})
 }
 let b
 try{b=JSON.parse(rawBody+decoder.decode())}catch{return error(400,'格式有误')}
 if(!b||typeof b!=='object')return error(400,'格式有误')
 const sql=(s,...args)=>args.length?db.prepare(s).bind(...args):db.prepare(s)
 if(!ready){
  await db.batch([
   ...tables(sql),quotaTable(sql),...feedbackTables(sql),
   sql('CREATE TABLE IF NOT EXISTS local_logins(email_id TEXT PRIMARY KEY,name TEXT UNIQUE NOT NULL,hint TEXT,salt TEXT,verifier TEXT,recovery TEXT)'),
   sql('CREATE TABLE IF NOT EXISTS learners(name TEXT PRIMARY KEY, credential TEXT, session TEXT UNIQUE, expires INTEGER, until INTEGER DEFAULT 0, ticket TEXT, q INTEGER, deadline INTEGER)'),
   ...learningTables(sql),
   sql('CREATE TABLE IF NOT EXISTS reviews(name TEXT, q INTEGER, level INTEGER, due INTEGER, PRIMARY KEY(name,q))'),
   sql('CREATE TABLE IF NOT EXISTS cases(prompt TEXT PRIMARY KEY, content TEXT NOT NULL)'),
   sql('CREATE TABLE IF NOT EXISTS bank_editions(version INTEGER PRIMARY KEY,original INTEGER)'),
   sql('INSERT OR IGNORE INTO bank_editions SELECT 1,min(448,count(*)) FROM cases'),
   ...studioSchema(sql),...applicationTables(sql),
   sql('CREATE TABLE IF NOT EXISTS identities(uid TEXT PRIMARY KEY, name TEXT UNIQUE)'),
   sql('CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,name TEXT NOT NULL,total INTEGER,expiry INTEGER,code TEXT,paid INTEGER,tx TEXT UNIQUE)'),
   sql('CREATE INDEX IF NOT EXISTS owner_expiry ON orders(name,expiry)'),
   sql('CREATE TABLE IF NOT EXISTS actions(name TEXT,action TEXT,stamp INTEGER)'),
   sql('CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY, n INTEGER, expires INTEGER)')
  ])
  ready=true
 }
 const now=Date.now(),path=url.pathname
 if(path==='/api/guide')return error(401,'请刷新页面并登录后使用真题自测')
 if(path==='/api/feedback')return submit({b,req,sql,now,hash,reply,error})
 if(path.startsWith('/api/admin/'))return manage({b,path,env,now,hash,sql,reply,error,req,db})
 const embedded=req.headers.get('X-Study-Panel')==='1'
 const loginReply=(data,token)=>embedded?reply({...data,sessionToken:token}):reply(data,200,cookie(token))
 const cookie=v=>({'Set-Cookie':'__Host-zhiyu='+v+'; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age='+(v?604800:0)})
 if(path==='/api/register'||path==='/api/login'){
  const name=String(b.name||'').trim().toLowerCase()
  if(!/^[a-z0-9_-]{3,32}$/.test(name))return error(400,'用户名需 3–32 位英文、数字、下划线或短横线')
  const register=path==='/api/register'
  const bucket=await hash((req.headers.get('CF-Connecting-IP')||'local')+path+Math.floor(now/600000))
  const rate=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket,now+600000).first()
  if(rate.n===1)await sql('DELETE FROM limits WHERE expires<?',now).run()
  if(rate.n>(register?10:30))return error(429,'请在十分钟后再试')
  const key=register?random():String(b.password||'').trim()
  const credential=await hash(name+':'+key)
  const token=random(),session=await hash(token)
  if(register){
   const result=await sql('INSERT OR IGNORE INTO learners(name,credential,session,expires) VALUES(?,?,?,?)',name,credential,session,now+7*day).run()
   if(!result.meta.changes)return error(409,'用户名已被使用，请换一个')
   await metric(sql,now,'signup').run().catch(()=>{})
   return loginReply({name,until:0,key},token)
  }
  const user=await sql('UPDATE learners SET session=?,expires=?,ticket=NULL WHERE name=? AND credential=? RETURNING name,until',session,now+7*day,name,credential).first()
  return user?loginReply(user,token):error(401,'用户名或登录码有误')
 }
 const raw=embedded?req.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{40})$/)?.[1]:req.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-zhiyu=([a-f0-9]{40})(?:;|$)/)?.[1]
 const sid=raw?await hash(raw):null
 const user=sid?await sql('SELECT name,until FROM learners WHERE (session=? AND expires>?) OR name=(SELECT name FROM devices WHERE session=? AND expires>?)',sid,now,sid,now).first():null
 if(path.startsWith('/api/email/'))return emailAuth({sid,req,path,b,user,sql,db,hash,random,loginReply,now,reply,error})
 if(path==='/api/me'&&b.visit===true)await metric(sql,now,'visit',b.first===true).run().catch(()=>{})
 const catalog=path==='/api/me'&&b.catalog===true?await sql('SELECT count(*) AS imported,(SELECT original FROM bank_editions WHERE version=1) AS original FROM private_bank WHERE state=\'live\'').first():null
 const profile=user&&catalog?await sql('SELECT hint FROM local_logins WHERE name=?',user.name).first():null
 if(path==='/api/me')return reply({...user,...(user&&catalog?{application:await latest(sql,user.name)||null}:{}),...(catalog?{catalog:{total:bankSize(catalog.imported,catalog.original),imported:catalog.imported,exam:40}}:{}),...(configured(env,url.origin)?{wx:true}:{}),...(catalog?{emailEnabled:true,bound:!!profile,emailHint:profile?.hint}:{})})
 if(path==='/api/logout'){
  if(sid)await db.batch([sql('UPDATE learners SET session=NULL,ticket=NULL WHERE session=?',sid),sql('DELETE FROM devices WHERE session=?',sid)])
  return embedded?reply({}):reply({},200,cookie(''))
 }
 if(!user)return error(401,'请先登录')
 if(path==='/api/learning')return learning({sql,user,now,b,hash,error,reply})
 if(path==='/api/membership')return apply({sql,user,now,b,hash,reply,error})
 if(path==='/api/allowance'){
  if(!['status','review','quiz','compare'].includes(b.kind))return error(400,'未知练习类型')
  if(b.ids!==undefined){
   const data=b.kind==='quiz'&&roundData(b.ids)
   if(!data)return error(400,'本轮题目无效')
   if(!await within(sql,hash,now,'guides:'+user.name,20))return error(429,'取题太快，请稍后重试')
   const state=await allowance(sql,user,now,b.kind)
   return reply(state.allowed?{...state,data}:state)
  }
  const status=await allowance(sql,user,now,b.kind)
  if(b.kind==='status')status.owner=await hash('learning:'+user.name)
  return reply(status)
 }
 if(path==='/api/redeem')return redeem({sql,user,b,hash,now,db,reply,error})
 if(path.startsWith('/api/wx/'))return payment({env,user,path,sql,reply,error,b,now,url})
 if(user.until<=now)return error(403,'此功能需要有效会员')
 const {name}=user
 if(!['/api/next','/api/answer'].includes(path))return error(404,'未知请求')
 if(!await within(sql,hash,now,path+':'+name,path==='/api/next'?30:60))return error(429,'请求过于频繁，请一分钟后继续。会员没有每日题量限制。')
 const questions=bank([],(await sql('SELECT original FROM bank_editions WHERE version=1').first()).original)
 async function getQuestion(q){
  if(q<=privateOffset)return questions.get(q)
  const item=await sql("SELECT content,revision FROM private_bank WHERE id=? AND state='live'",q-privateOffset).first()
  return item?Object.assign(JSON.parse(item.content),{revision:item.revision}):null
 }
 if(path==='/api/next'){
  const {results:active}=await sql("SELECT id FROM private_bank WHERE state='live'").all()
  for(const item of active)questions.set(item.id+privateOffset,[])
  const {results:history}=await sql('SELECT q,level,due FROM reviews WHERE name=? ORDER BY level,due',name).all()
  const pool=b.curated===true&&!b.review?active.map(item=>item.id+privateOffset):selectPool(questions,b.review,b.exam)
  if(!pool.length)return error(400,b.curated?'暂无已发布的精选题，请返回账户刷新':'未找到该年份的题目')
  const seen=new Set(history.map(r=>r.q))
  const current=history.filter(r=>questions.has(r.q))
  const due=current.filter(r=>r.due<=now)
  if(b.review&&!due.length)return reply({next:current.length?Math.min(...current.map(r=>r.due)):null})
  const unseen=pool.filter(i=>!seen.has(i))
  const q=b.review?due[0].q:unseen.length?unseen[Math.floor(Math.random()*unseen.length)]:pool[Math.floor(Math.random()*pool.length)]
  const row=await getQuestion(q)
  if(!row)return error(409,'题目已下架，请重新取题')
  const prompt=row[1],options=row.slice(2,5)
  for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]]}
  const ticket=random()
  const issued=await sql(`UPDATE learners SET q=?,ticket=?,deadline=? WHERE name=? AND until>?
   AND (?<=11 OR EXISTS(SELECT 1 FROM private_bank WHERE id=? AND revision=? AND state='live')) RETURNING q`,q,await hash(sid+':'+ticket),now+900000,name,now,q,q-privateOffset,row.revision??0).first()
  if(!issued)return error(403,'登录或会员状态已变化，请重新进入账户')
  return reply({ticket,prompt,options,due:due.length,studied:pool.length-unseen.length,total:pool.length,source:sourceOf(q,row)})
 }
 if(path==='/api/answer'){
  if(typeof b.ticket!=='string'||!/^[a-f0-9]{40}$/.test(b.ticket)||typeof b.choice!=='string')return error(409,'题目已失效，请重新取题')
  // Bind the last result to this session, ticket and exact choice. A new question replaces it.
  const bound=await hash(sid+':'+b.ticket)
  const receipt='done:'+await hash(bound+':'+b.choice)
  const t=await sql('SELECT q,ticket FROM learners WHERE name=? AND ticket IN (?,?) AND deadline>? AND until>?',name,bound,b.retry===true?receipt:bound,now,now).first()
  if(!t)return error(409,'题目已失效，请重新取题')
  const q=t.q,row=await getQuestion(q)
  if(!row)return error(409,'此题已下架，请重新取题')
  const [term,,answer,,,reason]=row
  if(!row.slice(2,5).includes(b.choice))return error(400,'选项无效')
  const correct=b.choice===answer
  const old=await sql('SELECT level,due FROM reviews WHERE name=? AND q=?',name,q).first()
  const result={correct,source:sourceOf(q,row),term,answer,reason,id:ids[q]||row[6]}
  if(t.ticket===receipt)return old?reply({...result,due:old.due}):error(409,'请重新取题')
  const level=correct?Math.min(5,(old?.level||0)+1):0
  const due=now+[600000,day,3*day,7*day,14*day,30*day][level]
  const [used]=await db.batch([
   sql('UPDATE learners SET ticket=? WHERE name=? AND ticket=? AND deadline>? AND until>?',receipt,name,bound,now,now),
   sql('INSERT OR REPLACE INTO reviews SELECT ?,?,?,? WHERE changes()=1',name,q,level,due)
  ])
  if(!used.meta.changes)return error(409,'题目已更新，请重新取题')
  await metric(sql,now,'answer',correct).run().catch(()=>{})
  return reply({...result,due})
 }
 return error(404,'未知请求')
}
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(['/api/feedback','/api/guide'].includes(url.pathname)&&req.headers.get('origin')==='https://milliet0712.github.io'){
  const origin='https://milliet0712.github.io'
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin','Cache-Control':'no-store'}
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
  const res=await api(req,env.DB,url,env,origin).catch(()=>error(503,'服务暂时不可用，请稍后重试'))
  return new Response(res.body,{status:res.status,headers:{...headers,'Content-Type':'application/json'}})
 }
 if(url.pathname==='/api/portal'&&req.method==='GET')return portal()
 if(url.pathname==='/api/wx/notify')return notify(req,env)
 if(!url.pathname.startsWith('/api/'))return env.ASSETS.fetch(req)
 try{return await api(req,env.DB,url,env)}catch{return error(503,'账户服务暂不可用，请稍后再试')}
}}
