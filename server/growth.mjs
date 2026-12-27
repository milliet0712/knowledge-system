const day=86400000
const date=ms=>new Date(ms+8*3600000).toISOString().slice(0,10)
export function tables(sql){
 return [
  sql('CREATE TABLE IF NOT EXISTS daily(d TEXT PRIMARY KEY, visits INTEGER DEFAULT 0, browsers INTEGER DEFAULT 0, signups INTEGER DEFAULT 0, attempts INTEGER DEFAULT 0, correct INTEGER DEFAULT 0, redeemed INTEGER DEFAULT 0)'),
  sql('CREATE TABLE IF NOT EXISTS vouchers(id TEXT PRIMARY KEY, digest TEXT UNIQUE NOT NULL, suffix TEXT, days INTEGER, issued INTEGER, expiry INTEGER, revoked INTEGER, owner TEXT, used INTEGER, claim TEXT)'),
  sql('CREATE INDEX IF NOT EXISTS voucher_owner ON vouchers(owner,days)')
 ]
}
// Columns are static constants supplied by server code only.
export function metric(sql,now,kind,second=0){
 const pair={visit:['visits','browsers'],signup:['signups'],answer:['attempts','correct'],redeem:['redeemed']}[kind]
 const extra=pair[1]?', '+pair[1]:''
 const increments=pair.map(c=>c+'='+c+'+excluded.'+c).join(',')
 return sql('INSERT INTO daily(d,'+pair[0]+extra+') VALUES(?,1'+(extra?',?':'')+') ON CONFLICT(d) DO UPDATE SET '+increments,date(now),...(extra?[Number(!!second)]:[]))
}
export async function report(sql,now,db){
 const week=Array.from({length:7},(_,i)=>date(now-(6-i)*day))
 const [stats,totals,recent]=await db.batch([
  sql('SELECT * FROM daily WHERE d>=? ORDER BY d',week[0]),
  sql('SELECT count(*) AS issued,count(used) AS used,count(CASE WHEN used IS NULL AND revoked IS NULL AND expiry>? THEN 1 END) AS available FROM vouchers',now),
  sql('SELECT id,suffix,days,issued,expiry,revoked,owner,used FROM vouchers ORDER BY rowid DESC LIMIT 30')
 ])
 return {week:week.map(d=>stats.results.find(s=>s.d===d)||{d}),codes:recent.results,totals:totals.results[0],now}
}
function makeCode(){
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 const code=Array.from(crypto.getRandomValues(new Uint8Array(20)),n=>alphabet[n%32]).join('')
 return code.match(/.{5}/g).join('-')
}
export async function issue({b,sql,now,db,hash,reply,error}){
 if(![7,30].includes(b.days)||!Number.isInteger(b.count)||b.count<1||b.count>20)return error(400,'每次生成 1 至 20 个兑换码')
 const expiry=now+30*day
 const codes=Array.from({length:b.count},makeCode)
 await db.batch(await Promise.all(codes.map(async code=>sql('INSERT INTO vouchers(id,digest,suffix,days,issued,expiry) VALUES(?,?,?,?,?,?)',crypto.randomUUID(),await hash(code.replaceAll('-','')),code.slice(-5),b.days,now,expiry))))
 return reply({codes,expiry})
}
export async function redeem({sql,user,b,hash,now,db,reply,error}){
 const code=String(b.code||'').toUpperCase().replace(/[\s-]/g,'')
 if(!/^[A-HJ-NP-Z2-9]{20}$/.test(code))return error(400,'请填写完整的 20 位兑换码')
 const name=user.name
 const bucket=await hash('redeem:'+name+':'+Math.floor(now/600000))
 const rate=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket,now+600000).first()
 if(rate.n>12)return error(429,'尝试过多，请十分钟后再试')
 const claim=crypto.randomUUID()
 const digest=await hash(code)
 // The unique claim ties every write to this attempt. D1 rolls back the whole batch on failure.
 const [taken,member]=await db.batch([
  sql('UPDATE vouchers SET owner=?,used=?,claim=? WHERE digest=? AND used IS NULL AND revoked IS NULL AND expiry>? AND (days<>7 OR NOT EXISTS(SELECT 1 FROM vouchers WHERE owner=? AND days=7)) RETURNING days',name,now,claim,digest,now,name),
  sql('UPDATE learners SET until=max(until,?)+(SELECT days FROM vouchers WHERE digest=?)*? WHERE name=? AND EXISTS(SELECT 1 FROM vouchers WHERE digest=? AND claim=?) RETURNING name,until',now,digest,day,name,digest,claim),
  sql("INSERT INTO actions(name,action,stamp) SELECT owner,'code'||days,used FROM vouchers WHERE digest=? AND claim=?",digest,claim),
  sql('INSERT INTO daily(d,redeemed) SELECT ?,1 FROM vouchers WHERE digest=? AND claim=? ON CONFLICT(d) DO UPDATE SET redeemed=redeemed+1',date(now),digest,claim)
 ])
 if(!taken.results.length)return error(409,'此码无效、已使用或过期。每个账户只能使用一次 7 天体验码。')
 return reply({...member.results[0],days:taken.results[0].days})
}
