import {within} from './protection.mjs'
export const learningTables=sql=>[
 sql('CREATE TABLE IF NOT EXISTS learning_state(name TEXT PRIMARY KEY,revision INTEGER NOT NULL,body TEXT NOT NULL)'),
 sql('CREATE TABLE IF NOT EXISTS devices(session TEXT PRIMARY KEY,name TEXT NOT NULL,expires INTEGER NOT NULL)'),
 sql('CREATE INDEX IF NOT EXISTS device_owner ON devices(name,expires)'),
 sql(`CREATE TRIGGER IF NOT EXISTS retain_device BEFORE UPDATE OF session ON learners
 WHEN NEW.session IS NOT NULL AND OLD.session IS NOT NULL AND OLD.session<>NEW.session
 BEGIN
 INSERT OR REPLACE INTO devices VALUES(OLD.session,OLD.name,OLD.expires);
 DELETE FROM devices WHERE session IN (SELECT session FROM devices WHERE name=OLD.name ORDER BY expires DESC,rowid DESC LIMIT -1 OFFSET 4);
 END`)
]
const plain=v=>v&&typeof v==='object'&&!Array.isArray(v)
const num=v=>Number.isSafeInteger(v)&&v>=0
const id=v=>typeof v==='string'&&v.length<=160&&v!== 'constructor'&&v!=='prototype'&&/^[\p{L}\p{N}][\p{L}\p{N}_.:·()–-]*$/u.test(v)
const map=(v,test)=>plain(v)&&Object.entries(v).every(([k,x])=>id(k)&&test(x))
const list=v=>Array.isArray(v)&&v.every(id)
const fields=(o,names)=>plain(o)&&Object.keys(o).every(k=>names.includes(k))
function valid(v){
 if(!fields(v,['study','fav','marks','log']))return false
 const {study:s,log:l}=v
 return fields(s,['notes','cards','days','material','errors'])&&map(s.notes,x=>typeof x==='string')&&
 map(s.cards,c=>fields(c,['due','count','days','grade'])&&num(c.due)&&Object.values(c).every(num))&&
 map(s.days,num)&&list(s.material)&&list(s.errors)&&map(v.fav,num)&&map(v.marks,x=>['again','done'].includes(x))&&
 fields(l,['goal','recent','days'])&&num(l.goal)&&l.goal>0&&l.goal<=100&&list(l.recent)&&
 map(l.days,d=>fields(d,['quiz','past','correct'])&&[d.quiz,d.past,d.correct].every(num))
}
export async function learning({sql,user,now,b,hash,error,reply}){
 const owner=await hash('learning:'+user.name)
 if(b.owner!==owner)return error(403,'账户已切换，请重新登录')
 if(!await within(sql,hash,now,'learning:'+owner,90))return error(429,'同步较频繁，请稍后重试')
 const read=()=>sql('SELECT revision,body FROM learning_state WHERE name=?',user.name).first()
 if(b.action==='read'){
  const row=await read()
  return reply(row?{revision:row.revision,state:JSON.parse(row.body)}:{revision:0,state:null})
 }
 if(b.action!=='save'||!num(b.revision)||!valid(b.state))return error(400,'学习记录格式有误')
 const body=JSON.stringify(b.state)
 const result=b.revision===0?
  await sql('INSERT OR IGNORE INTO learning_state VALUES(?,1,?)',user.name,body).run():
  await sql('UPDATE learning_state SET revision=revision+1,body=? WHERE name=? AND revision=?',body,user.name,b.revision).run()
 if(result.meta.changes)return reply({revision:b.revision+1})
 const row=await read()
 if(row?.body===body)return reply({revision:row.revision})
 return reply({conflict:true,revision:row.revision,state:JSON.parse(row.body)})
}
