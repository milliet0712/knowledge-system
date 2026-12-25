import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {randomBytes,randomInt,scrypt,timingSafeEqual,createHash} from 'node:crypto'
import {promisify} from 'node:util'
import {mkdirSync,readFileSync} from 'node:fs'
import {homedir} from 'node:os'
import {resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import questions from './questions.mjs'
import {SEED} from '../js/seed.js'

process.umask(0o077)
const root=fileURLToPath(new URL('../',import.meta.url))
const dir=resolve(process.env.DATA_DIR||homedir()+'/.zhiyu')
if((dir+sep).startsWith(root))throw Error('数据库必须放在项目目录外')
mkdirSync(dir,{recursive:true,mode:0o700})
const db=new DatabaseSync(dir+'/accounts.sqlite')
db.exec(`PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,salt TEXT,hash BLOB,until INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,name TEXT,expires INTEGER);
CREATE TABLE IF NOT EXISTS reviews(name TEXT,q INTEGER,level INTEGER,due INTEGER,PRIMARY KEY(name,q));
CREATE TABLE IF NOT EXISTS tickets(id TEXT PRIMARY KEY,name TEXT,q INTEGER,expires INTEGER);`)
const run=(sql,...args)=>db.prepare(sql).run(...args)
const get=(sql,...args)=>db.prepare(sql).get(...args)
const day=86400000
if(['grant','revoke'].includes(process.argv[2])){
 const name=process.argv[3]?.toLowerCase()
 if(!name||!get('SELECT name FROM users WHERE name=?',name))throw Error('账户不存在')
 if(process.argv[2]==='grant')run('UPDATE users SET until=max(until,?)+? WHERE name=?',Date.now(),30*day,name)
 else run('UPDATE users SET until=0 WHERE name=?',name)
 console.log(name,new Date(get('SELECT until FROM users WHERE name=?',name).until).toISOString())
 process.exit(0)
}
const port=Number(process.env.PORT||8787)
const origin=process.env.ORIGIN||'http://127.0.0.1:'+port
const secure=origin.startsWith('https://')
if(new URL(origin).origin!==origin||(!secure&&origin!=='http://127.0.0.1:'+port))throw Error('ORIGIN 应为 HTTPS 站点根地址，不含末尾斜线')
const token=()=>randomBytes(32).toString('hex')
const digest=s=>createHash('sha256').update(s).digest('hex')
const derive=(password,salt)=>promisify(scrypt)(password,salt,64,{N:131072,maxmem:192*1024*1024})
const ids=questions.map(([term])=>SEED.entries.find(e=>e.name===term).id)
const attempts=new Map()
let busy=0
const cookieName=secure?'__Host-zhiyu':'zhiyu'
function limit(key,max){
 let a=attempts.get(key)
 if(!a||a.end<Date.now())attempts.set(key,a={n:0,end:Date.now()+600000})
 return ++a.n>max
}
setInterval(()=>{
 for(const [key,a] of attempts)if(a.end<Date.now())attempts.delete(key)
 for(const t of ['sessions','tickets'])run('DELETE FROM '+t+' WHERE expires<=?',Date.now())
},60000).unref()
function staticFile(path,res){
 if(path==='/')path='/index.html'
 const mime={html:'text/html',css:'text/css',js:'text/javascript',png:'image/png',webmanifest:'application/manifest+json',xml:'application/xml'}
 const type=mime[path.split('.').pop()]
 if(!type||!/^\/(index\.html|manifest\.webmanifest|sw\.js|sitemap\.xml|(?:js|css|icons|entry)\/[\w./-]+)$/.test(path)||path.includes('..'))return res.writeHead(404).end()
 let data
 try{data=readFileSync(root+path.slice(1))}catch{return res.writeHead(404).end()}
 if(path==='/index.html')data=data.toString().replace('</body>','<script type="module" src="/js/member.js"></script></body>')
 res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'}).end(data)
}
createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 const send=(value,status=200)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(value))
 const fail=(status,error)=>send({error},status)
 try{
 const path=new URL(req.url,origin).pathname
 if(!path.startsWith('/api/'))return staticFile(path,res)
 if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return fail(403,'请求来源不符')
 let raw=''
 req.setEncoding('utf8')
 for await(const part of req){raw+=part;if(raw.length>4096)return fail(413,'请求过长')}
 const b=JSON.parse(raw)||{}
 const sid=digest((req.headers.cookie||'').split('; ').find(c=>c.startsWith(cookieName+'='))?.split('=')[1]||'')
 const setCookie=value=>res.setHeader('Set-Cookie',cookieName+'='+value+'; HttpOnly; SameSite=Lax; Path=/; Max-Age='+(value?604800:0)+(secure?'; Secure':''))
 const now=Date.now()
 if(path==='/api/logout'){run('DELETE FROM sessions WHERE id=?',sid);setCookie('');return send({})}
 if(['/api/login','/api/register'].includes(path)){
  const name=String(b.name||'').toLowerCase(),pw=b.password
  if(!/^[a-z0-9_-]{3,32}$/.test(name)||typeof pw!=='string'||pw.length<12||pw.length>128)return fail(400,'用户名需 3–32 位英文、数字、下划线或短横线，密码需 12–128 位')
  if(busy>=2||limit('ip:'+req.socket.remoteAddress,60)||limit('name:'+name,10))return fail(429,'操作频繁，请稍后再试')
  const u=get('SELECT * FROM users WHERE name=?',name)
  const salt=u?.salt||token()
  let hash
  busy++
  try{hash=await derive(pw,salt)}finally{busy--}
  if(path.endsWith('/register')){
   if(!run('INSERT OR IGNORE INTO users(name,salt,hash) VALUES(?,?,?)',name,salt,hash).changes)return fail(409,'用户名不可用')
  }else if(!u||!timingSafeEqual(hash,u.hash))return fail(401,'用户名或密码有误')
  const id=token()
  run('DELETE FROM sessions WHERE id=?',sid)
  run('INSERT INTO sessions VALUES(?,?,?)',digest(id),name,now+7*day)
  setCookie(id)
  return send(get('SELECT name,until FROM users WHERE name=?',name))
 }
 const user=get('SELECT u.name,u.until FROM sessions s JOIN users u ON s.name=u.name WHERE s.id=? AND s.expires>?',sid,now)
 if(path==='/api/me')return send(user||{})
 if(!user)return fail(401,'请先登录')
 if(user.until<=now)return fail(403,'此功能需要有效会员')
 const name=user.name
 if(path==='/api/next'){
  const history=db.prepare('SELECT * FROM reviews WHERE name=? ORDER BY level,due').all(name)
  const due=history.filter(r=>r.due<=now)
  const unseen=questions.map((_,i)=>i).filter(i=>!history.some(r=>r.q===i))
  if(b.review&&!due.length)return send({next:history.length?Math.min(...history.map(r=>r.due)):null})
  const q=b.review?due[0].q:unseen.length?unseen[randomInt(unseen.length)]:randomInt(questions.length)
  const [term,prompt,...rest]=questions[q],options=rest.slice(0,3)
  for(let i=2;i>0;i--){const j=randomInt(i+1);[options[i],options[j]]=[options[j],options[i]]}
  const ticket=token()
  run('DELETE FROM tickets WHERE name=?',name)
  run('INSERT INTO tickets VALUES(?,?,?,?)',ticket,name,q,now+900000)
  return send({prompt,options,ticket,due:due.length,studied:history.length,total:questions.length})
 }
 if(path==='/api/answer'){
  const t=get('SELECT q FROM tickets WHERE id=? AND name=? AND expires>?',String(b.ticket),name,now)
  if(!t)return fail(409,'题目已失效，请重新取题')
  const q=t.q,[term,,answer,,,reason]=questions[q]
  if(!questions[q].slice(2,5).includes(b.choice))return fail(400,'请选择一个答案')
  run('DELETE FROM tickets WHERE id=?',b.ticket)
  const correct=answer===b.choice
  const level=correct?Math.min(5,(get('SELECT level FROM reviews WHERE name=? AND q=?',name,q)?.level||0)+1):0
  const due=now+[600000,day,3*day,7*day,14*day,30*day][level]
  run('INSERT OR REPLACE INTO reviews VALUES(?,?,?,?)',name,q,level,due)
  return send({correct,term,answer,reason,id:ids[q],due})
 }
 fail(404,'接口不存在')
 }catch(e){if(e instanceof SyntaxError)return fail(400,'请求格式有误');console.error(e.message);fail(500,'服务暂时不可用')}
}).listen(port,'127.0.0.1',()=>console.log(origin))
