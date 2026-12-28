import {within} from './protection.mjs'
const day=86400000
export function applicationTables(sql){
 return [
  sql(`CREATE TABLE IF NOT EXISTS applications(
   id INTEGER PRIMARY KEY, name TEXT NOT NULL, created INTEGER NOT NULL, renewal INTEGER NOT NULL,
   status TEXT NOT NULL DEFAULT 'pending', decided INTEGER, note TEXT NOT NULL DEFAULT '')`),
  sql("CREATE UNIQUE INDEX IF NOT EXISTS pending_application ON applications(name) WHERE status='pending'"),
  sql('CREATE INDEX IF NOT EXISTS application_owner ON applications(name,id)'),
  sql('CREATE INDEX IF NOT EXISTS application_queue ON applications(status,id)'),
  sql('CREATE INDEX IF NOT EXISTS application_date ON applications(created)')
 ]
}
export function latest(sql,name){
 return sql('SELECT id,created,renewal,status,decided,note FROM applications WHERE name=? ORDER BY id DESC LIMIT 1',name).first()
}
export async function apply({sql,user,now,b,hash,reply,error}){
 const {name}=user
 if(b.action==='submit'){
  if(!await within(sql,hash,now,'apply:'+name,6,3600000))return error(429,'申请次数过多，请稍后再试')
  if(!Number.isSafeInteger(b.until))return error(400,'请刷新账户状态')
  await sql('INSERT OR IGNORE INTO applications(name,created,renewal) SELECT name,?,until>? FROM learners WHERE name=? AND until=?',now,now,name,b.until).run()
 }else if(b.action==='cancel'){
  if(!Number.isSafeInteger(b.id))return error(400,'申请编号无效')
  await sql("UPDATE applications SET status='cancelled',decided=? WHERE name=? AND id=? AND status='pending'",now,name,b.id).run()
 }else if(b.action!=='status')return error(400,'未知申请操作')
 const account=await sql('SELECT name,until FROM learners WHERE name=?',name).first()
 const application=await latest(sql,name)
 if(b.action==='submit'&&account.until!==b.until&&application?.status!=='pending')return error(409,'会员有效期已变化，请刷新后核对')
 return reply({...account,application:application||null})
}
export async function moderate({db,sql,b,now,reply,error}){
 if(b.action==='list'){
  const status=['pending','approved','declined','cancelled'].includes(b.status)?b.status:'pending'
  const start=Number.isSafeInteger(b.start)&&b.start>0?b.start:0
  const [items,stats,active]=await db.batch([
   sql('SELECT a.*,l.until FROM applications a JOIN learners l ON l.name=a.name WHERE a.status=? ORDER BY a.id DESC LIMIT 11 OFFSET ?',status,start),
   sql("SELECT count(*) AS submitted,count(CASE WHEN status='approved' THEN 1 END) AS approved,count(CASE WHEN status='approved' AND renewal=1 THEN 1 END) AS renewed FROM applications WHERE created>=?",now-30*day),
   sql("SELECT (SELECT count(*) FROM applications WHERE status='pending') AS pending,count(*) AS ending FROM learners WHERE until>? AND until<=?",now,now+7*day)
  ])
  return reply({items:items.results.slice(0,10),more:items.results.length>10,...stats.results[0],...active.results[0]})
 }
 const {id,action,until}=b
 const note=typeof b.note==='string'?b.note.trim():''
 if(!Number.isSafeInteger(id)||!['approve','decline'].includes(action)||note.length>160)return error(400,'请核对编号和回复内容')
 const stale=()=>error(409,'申请或会员状态已更新，请先刷新再处理')
 if(action==='decline'){
  const r=await sql("UPDATE applications SET status='declined',decided=?,note=? WHERE id=? AND status='pending'",now,note,id).run()
  return r.meta.changes?reply({ok:true}):stale()
 }
 if(!Number.isSafeInteger(until))return error(400,'缺少会员有效期')
 const expiry=Math.max(now,until)+30*day
 // A single transaction checks both the application state and the observed expiry.
 const [changed]=await db.batch([
  sql("UPDATE learners SET until=? WHERE until=? AND name=(SELECT name FROM applications WHERE id=? AND status='pending')",expiry,until,id),
  sql("UPDATE applications SET status='approved',decided=?,note=? WHERE id=? AND changes()=1",now,note,id),
  sql("INSERT INTO actions(name,action,stamp) SELECT name,'approval',? FROM applications WHERE id=? AND changes()=1",now,id)
 ])
 return changed.meta.changes?reply({ok:true,until:expiry}):stale()
}
