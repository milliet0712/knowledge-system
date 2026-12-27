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
 if(path==='/api/admin/feedback')return review({sql,b,reply,error,db})
 if(path==='/api/admin/issue')return issue({b,sql,now,db,hash,reply,error})
 if(path==='/api/admin/revoke-code'){
  const result=await sql('UPDATE vouchers SET revoked=? WHERE id=? AND used IS NULL AND revoked IS NULL AND expiry>?',now,String(b.id),now).run()
  return result.meta.changes?reply({ok:true}):error(409,'兑换码状态已变更，请刷新')
 }
 if(path==='/api/admin/import'){
  const rows=b.rows
  if(!Array.isArray(rows)||!rows.length||rows.length>60||rows.some(r=>!Array.isArray(r)||r.length!==7||r.some(v=>typeof v!=='string'||!v.trim()||v.length>800)||!/^[-a-z0-9_]+$/i.test(r[6])||new Set(r.slice(2,5)).size!==3))return error(400,'题库格式无效，每次最多 60 题')
  const changes=await db.batch(rows.map(row=>sql('INSERT OR IGNORE INTO cases VALUES(?,?)',row[1],JSON.stringify(row))))
  return reply({added:changes.reduce((sum,x)=>sum+x.meta.changes,0)})
 }
 if(path==='/api/admin/members'){
  const filter=String(b.filter||'').trim().toLowerCase().slice(0,100)
  const offset=Math.max(0,Math.min(10000000,Number(b.offset)||0))
  const [summary,people,logs]=await db.batch([
   sql('SELECT (SELECT count(*) FROM cases) AS extra,500+(SELECT count(*) FROM cases)-(SELECT original FROM bank_editions WHERE version=1) AS bankSize,count(*) AS total, count(CASE WHEN until>? THEN 1 END) AS paid FROM learners',now),
   sql('SELECT name,until FROM learners WHERE instr(name,?)>0 AND (?=0 OR until>?) ORDER BY rowid DESC LIMIT 21 OFFSET ?',filter,b.paid?1:0,now,offset),
   sql('SELECT name,action,stamp FROM actions ORDER BY rowid DESC LIMIT 8')
  ])
  return reply({growth:await report(sql,now,db),...summary.results[0],members:people.results.slice(0,20),more:people.results.length>20,logs:logs.results})
 }
 if(path==='/api/admin/change'){
  const {name,action,until}=b
  if(typeof name!=='string'||!Number.isSafeInteger(until)||!['grant','revoke'].includes(action))return error(400,'参数有误')
  const [change]=await db.batch([
   sql('UPDATE learners SET until=?,ticket=NULL WHERE name=? AND until=?',action==='grant'?Math.max(now,until)+30*86400000:0,name,until),
   sql('INSERT INTO actions(name,action,stamp) SELECT ?,?,? WHERE changes()=1',name,action,now)
  ])
  return change.meta.changes?reply({ok:true}):error(409,'记录已变化，请刷新后再操作')
 }
 return error(404,'未知操作')
}
