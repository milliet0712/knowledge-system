import {moderate} from './applications.mjs'
import {studio} from './studio.mjs'
import {review} from './feedback.mjs'
import {issue,report} from './growth.mjs'
export async function manage({b,path,env,now,hash,sql,reply,error,req,db}){
 if(!env.ADMIN_KEY||env.ADMIN_KEY.trim().length<32)return error(503,'后台已锁定。请站长先在 Cloudflare 设置 ADMIN_KEY 密钥。')
 const ip=req.headers.get('cf-connecting-ip')||'local'
 const bucket=await hash('admin:'+ip+Math.floor(now/600000))
 const supplied=req.headers.get('X-Admin-Key')||''
 if((await sql('SELECT n FROM limits WHERE bucket=?',bucket).first())?.n>=6)return error(429,'尝试过多，请十分钟后再试')
 const [x,y]=await Promise.all([hash(supplied),hash(env.ADMIN_KEY)])
 let diff=0
 for(let i=0;i<x.length;i++)diff|=x.charCodeAt(i)^y.charCodeAt(i)
 if(diff){
  await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1',bucket,now+600000).run()
  return error(401,'密钥不正确')
 }
 if(path==='/api/admin/applications')return moderate({db,sql,b,now,reply,error})
 if(path==='/api/admin/feedback')return review({sql,b,reply,error,db})
 if(path==='/api/admin/issue')return issue({b,sql,now,db,hash,reply,error})
 if(path==='/api/admin/revoke-code'){
  const result=await sql('UPDATE vouchers SET revoked=? WHERE id=? AND used IS NULL AND revoked IS NULL AND expiry>?',now,String(b.id),now).run()
  return result.meta.changes?reply({ok:true}):error(409,'兑换码状态已变更，请刷新')
 }
 if(path==='/api/admin/import'||path==='/api/admin/studio')return studio({b,path,sql,db,reply,error,now})
 if(path==='/api/admin/members'){
  const filter=String(b.filter||'').trim().toLowerCase().slice(0,100)
  const offset=Math.max(0,Math.min(10000000,Number(b.offset)||0))
  const [summary,people,logs]=await db.batch([
   sql('SELECT (SELECT count(*) FROM private_bank WHERE state=\'live\') AS extra,500+(SELECT count(*) FROM private_bank WHERE state=\'live\')-(SELECT original FROM bank_editions WHERE version=1) AS bankSize,count(*) AS total, count(CASE WHEN until>? THEN 1 END) AS paid FROM learners',now),
   sql('SELECT name,until FROM learners WHERE instr(name,?)>0 AND (?=0 OR until>?) AND (?=0 OR until<=?) ORDER BY rowid DESC LIMIT 21 OFFSET ?',filter,b.paid||b.ending?1:0,now,b.ending?1:0,now+7*86400000,offset),
   sql('SELECT name,action,stamp FROM actions ORDER BY rowid DESC LIMIT 8')
  ])
  return reply({emailConfigured:!!env.FIREBASE_API_KEY,growth:await report(sql,now,db),...summary.results[0],members:people.results.slice(0,20),more:people.results.length>20,logs:logs.results})
 }
 if(path==='/api/admin/change'){
  const {name,action,until}=b
  if(typeof name!=='string'||!Number.isSafeInteger(until)||!['grant','revoke'].includes(action))return error(400,'参数有误')
  const [change]=await db.batch([
   sql('UPDATE learners SET until=?,ticket=NULL WHERE name=? AND until=?',action==='grant'?Math.max(now,until)+30*86400000:0,name,until),
   sql('INSERT INTO actions(name,action,stamp) SELECT ?,?,? WHERE changes()=1',name,action,now),
   sql("UPDATE applications SET status='approved',decided=? WHERE name=? AND status='pending' AND ?='grant' AND changes()=1",now,name,action)
  ])
  return change.meta.changes?reply({ok:true}):error(409,'记录已变化，请刷新后再操作')
 }
 return error(404,'未知操作')
}
