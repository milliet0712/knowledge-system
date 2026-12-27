import {entryNames} from './.bank.mjs'
const names=new Map(entryNames)
const kinds=['内容纠错','补充文献','功能建议','其他反馈']
const states=['待审核','已采纳','已修正','暂不采纳']
export const feedbackTables=sql=>[
 sql('CREATE TABLE IF NOT EXISTS feedback(id INTEGER PRIMARY KEY, receipt TEXT NOT NULL UNIQUE, entry TEXT NOT NULL, kind TEXT NOT NULL, note TEXT NOT NULL, source TEXT NOT NULL, created INTEGER NOT NULL, state TEXT NOT NULL, revision INTEGER DEFAULT 0)'),
 sql('CREATE INDEX IF NOT EXISTS feedback_queue ON feedback(state,id)')
]
export async function submit({b,req,sql,now,hash,reply,error}){
 if(typeof b.receipt!=='string'||!/^([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/.test(b.receipt))return error(400,'回执格式有误')
 const receipt=await hash(b.receipt)
 const read=b.action==='status'
 if(!read){
  if(!names.has(b.entry)||!kinds.includes(b.kind))return error(400,'请选择有效条目和反馈类型')
  if(typeof b.note!=='string'||b.note.trim().length<5||b.note.length>600||typeof b.source!=='string'||b.source.length>250)return error(400,'请填写 5–600 字的建议，来源限 250 字')
  if(b.kind==='补充文献'&&!b.source.trim())return error(400,'请填写文献出处')
 }
 const bucket=await hash('feedback/'+read+'/'+(req.headers.get('cf-connecting-ip')||'local')+'/'+Math.floor(now/600000))
 const rate=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket,now+600000).first()
 if(rate.n>(read?60:10))return error(429,'操作较频繁，请十分钟后重试')
 if(rate.n===1)await sql('DELETE FROM limits WHERE expires<?',now).run()
 if(!read)await sql('INSERT INTO feedback(receipt,entry,kind,note,source,created,state) VALUES(?,?,?,?,?,?,?) ON CONFLICT(receipt) DO NOTHING',receipt,b.entry,b.kind,b.note.trim(),b.source.trim(),now,states[0]).run()
 const row=await sql('SELECT id,state FROM feedback WHERE receipt=?',receipt).first()
 return row?reply(row):error(404,'未找到回执')
}
export async function review({sql,b,reply,error,db}){
 if(b.action==='change'){
  if(!Number.isSafeInteger(b.id)||!Number.isSafeInteger(b.revision)||!states.includes(b.state))return error(400,'无效审核操作')
  const row=await sql('UPDATE feedback SET state=?,revision=revision+1 WHERE id=? AND revision=? RETURNING id',b.state,b.id,b.revision).first()
  return row?reply(row):error(409,'这条反馈已更新，请刷新后再操作')
 }
 if(!states.includes(b.state))return error(400,'请选择审核状态')
 const offset=Number.isSafeInteger(b.offset)&&b.offset>0?b.offset:0
 const [counts,list]=await db.batch([
  sql('SELECT state,count(*) AS n FROM feedback GROUP BY state'),
  sql('SELECT id,entry,kind,note,source,created,state,revision FROM feedback WHERE state=? ORDER BY id DESC LIMIT 11 OFFSET ?',b.state,offset)
 ])
 return reply({counts:counts.results,more:list.results.length>10,items:list.results.slice(0,10).map(x=>({...x,title:names.get(x.entry)||x.entry}))})
}
