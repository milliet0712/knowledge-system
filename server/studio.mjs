import {entryNames} from './.bank.mjs'
const terms=new Map(entryNames)
export const privateOffset=11 // 0–11 are built in. The first uploaded question has ID 12.
export function studioSchema(sql){
 return [
  sql("CREATE TABLE IF NOT EXISTS private_bank(id INTEGER PRIMARY KEY,prompt TEXT UNIQUE NOT NULL,content TEXT NOT NULL,state TEXT NOT NULL DEFAULT 'live',revision INTEGER NOT NULL DEFAULT 0,stamp INTEGER NOT NULL DEFAULT 0)"),
  sql("CREATE INDEX IF NOT EXISTS bank_state ON private_bank(state,id)"),
  // The legacy list was numbered in ascending rowid order. Keep the old table intact.
  sql("INSERT INTO private_bank(id,prompt,content) SELECT row_number() OVER (ORDER BY rowid),prompt,content FROM cases WHERE NOT EXISTS(SELECT 1 FROM bank_editions WHERE version=2)"),
  sql('INSERT OR IGNORE INTO bank_editions VALUES(2,0)'),
  sql(`CREATE TRIGGER IF NOT EXISTS retire_ticket AFTER UPDATE ON private_bank
   WHEN old.state='live' BEGIN UPDATE learners SET ticket=NULL WHERE q=old.id+11 AND ticket IS NOT NULL; END`)
 ]
}
function validate(row){
 if(!Array.isArray(row)||row.length!==7||row.some(v=>typeof v!=='string'||!v.trim()||v.length>800))return '请填全题目，每栏最多 800 字'
 if(!terms.has(row[6]))return '请关联有效的百科知识点'
 if(new Set(row.slice(2,5).map(x=>x.trim())).size!==3)return '三个选项不能重复'
}
export async function studio({b,path,sql,db,reply,error,now}){
 if(path==='/api/admin/import'){
  if(!Array.isArray(b.rows)||!b.rows.length||b.rows.length>60)return error(400,'每次可导入 1–60 题')
  for(const [i,row] of b.rows.entries()){
   const problem=validate(row)
   if(problem)return error(400,'第 '+(i+1)+' 题 · '+problem)
  }
  const changes=await db.batch(b.rows.map(row=>sql('INSERT OR IGNORE INTO private_bank(prompt,content,stamp) VALUES(?,?,?)',row[1].trim(),JSON.stringify(row.map(x=>x.trim())),now)))
  return reply({added:changes.reduce((sum,x)=>sum+x.meta.changes,0)})
 }
 if(b.action==='list'){
  const state=['live','draft','off'].includes(b.state)?b.state:''
  const query=String(b.query||'').trim().slice(0,100)
  const start=Number.isSafeInteger(b.start)&&b.start>0?b.start:0
  const [totals,items]=await db.batch([
   sql('SELECT state,count(*) AS n FROM private_bank GROUP BY state'),
   sql("SELECT id,prompt,state,revision FROM private_bank WHERE (?='' OR state=?) AND instr(content,?)>0 ORDER BY stamp DESC,id DESC LIMIT 11 OFFSET ?",state,state,query,start)
  ])
  return reply({totals:totals.results,items:items.results.slice(0,10),more:items.results.length>10,terms:b.terms?entryNames:undefined})
 }
 if(b.id!==undefined&&(!Number.isSafeInteger(b.id)||b.id<1))return error(400,'题号有误')
 const old=b.id?await sql('SELECT * FROM private_bank WHERE id=?',b.id).first():null
 if(b.id&&!old)return error(404,'找不到该题')
 if(b.action==='read'&&old)return reply({id:old.id,state:old.state,revision:old.revision,row:JSON.parse(old.content)})
 if(old&&b.revision!==old.revision)return error(409,'题目已更新，请重新打开核对')
 let changed
 if(b.action==='save'){
  if(old?.state==='live')return error(409,'请先下架，再编辑')
  const problem=validate(b.row)
  if(problem)return error(400,problem)
  if(typeof b.source!=='string'||!b.source.trim()||b.source.length>250)return error(400,'请填写题目来源，最多 250 字')
  const row=b.row.map(x=>x.trim())
  row[0]=terms.get(row[6])
  row.push({kind:b.source.trim()})
  const content=JSON.stringify(row)
  changed=old?await sql("UPDATE OR IGNORE private_bank SET prompt=?,content=?,stamp=?,state='draft',revision=revision+1 WHERE id=? AND revision=? RETURNING id,revision,state",row[1],content,now,old.id,old.revision).first()
   :await sql("INSERT OR IGNORE INTO private_bank(prompt,content,state,stamp) VALUES(?,?,'draft',?) RETURNING id,revision,state",row[1],content,now).first()
 }else if(old&&((b.action==='publish'&&old.state!=='live')||(b.action==='withdraw'&&old.state==='live'))){
  changed=await sql('UPDATE private_bank SET state=?,stamp=?,revision=revision+1 WHERE id=? AND revision=? RETURNING id,revision,state',b.action==='publish'?'live':'off',now,old.id,old.revision).first()
 }else return error(400,'当前题目状态不支持这个操作')
 return changed?reply(changed):error(409,'题干重复或题目已更新，请检查列表')
}
