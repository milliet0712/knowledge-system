// Native API v3, direct merchant / WeChat Pay public-key mode. No real requests by default.
const price=1290, period=30*86400000
const text=new TextEncoder()
const rsa={name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'}
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const pem=s=>bytes(s.replace(/-----[^-]+-----|\s/g,''))
const secrets=['WX_APPID','WX_MCHID','WX_SERIAL','WX_PRIVATE_KEY','WX_PUBLIC_KEY_ID','WX_PUBLIC_KEY','WX_API_V3_KEY']
export function configured(env,origin){
 return env.WX_ENABLED==='1'&&origin===env.WX_ORIGIN&&origin.startsWith('https://')&&secrets.every(k=>!!env[k])&&text.encode(env.WX_API_V3_KEY).length===32
}
async function verified(headers,body,env){
 const get=k=>headers.get('Wechatpay-'+k)
 const ts=get('Timestamp'),nonce=get('Nonce'),sig=get('Signature')
 if(get('Serial')!==env.WX_PUBLIC_KEY_ID||!nonce||!sig||!/^\d{10}$/.test(ts)||Math.abs(Date.now()/1000-Number(ts))>300)return false
 const key=await crypto.subtle.importKey('spki',pem(env.WX_PUBLIC_KEY),rsa,false,['verify'])
 return crypto.subtle.verify(rsa,key,bytes(sig),text.encode([ts,nonce,body,''].join('\n')))
}
async function native(env,id,expiry){
 const path='/v3/pay/transactions/native'
 const ts=Math.floor(Date.now()/1000),nonce=crypto.randomUUID().replaceAll('-','')
 const body=JSON.stringify({appid:env.WX_APPID,mchid:env.WX_MCHID,description:'知语会员 30 天',out_trade_no:id,
  time_expire:new Date(expiry).toISOString().slice(0,19)+'+00:00',notify_url:env.WX_ORIGIN+'/api/wx/notify',amount:{total:price,currency:'CNY'}})
 const key=await crypto.subtle.importKey('pkcs8',pem(env.WX_PRIVATE_KEY),rsa,false,['sign'])
 const signature=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign(rsa,key,text.encode(['POST',path,ts,nonce,body,''].join('\n'))))))
 const auth='WECHATPAY2-SHA256-RSA2048 mchid="'+env.WX_MCHID+'",nonce_str="'+nonce+'",timestamp="'+ts+'",serial_no="'+env.WX_SERIAL+'",signature="'+signature+'"'
 const res=await fetch('https://api.mch.weixin.qq.com'+path,{method:'POST',redirect:'error',headers:{Authorization:auth,Accept:'application/json','Content-Type':'application/json','Wechatpay-Serial':env.WX_PUBLIC_KEY_ID,'User-Agent':'Zhiyu/1.0'},body})
 const data=await res.text()
 if(!res.ok||!await verified(res.headers,data,env))throw Error('下单未确认')
 const code=JSON.parse(data).code_url
 if(!/^weixin:\/\/wxpay\//.test(code))throw Error('支付码无效')
 return code
}
export async function payment({env,user,path,sql,reply,error,b,now,url}){
 if(!configured(env,url.origin))return error(503,'微信支付尚未开通')
 if(path==='/api/wx/status'){
  const order=await sql('SELECT id,paid,expiry FROM orders WHERE id=? AND name=?',String(b.id),user.name).first()
  return order?reply(order):error(404,'未找到订单')
 }
 if(path!=='/api/wx/create')return error(404,'无此功能')
 const id=crypto.randomUUID().replaceAll('-',''),expiry=now+600000
 const result=await sql('INSERT INTO orders(id,name,total,expiry) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM orders WHERE name=? AND paid IS NULL AND expiry>?)',id,user.name,price,expiry,user.name,now).run()
 if(!result.meta.changes){
  const existing=await sql('SELECT id,code,expiry FROM orders WHERE name=? AND paid IS NULL AND expiry>?',user.name,now).first()
  return existing?.code?reply(existing):error(409,'订单确认中，请勿重复支付，请稍后查看会员状态')
 }
 const code=await native(env,id,expiry)
 await sql('UPDATE orders SET code=? WHERE id=? AND paid IS NULL',code,id).run()
 return reply({code,id,expiry})
}
export async function notify(req,env){
 const fail=()=>Response.json({code:'FAIL',message:'通知未通过校验'},{status:400})
 if(req.method!=='POST'||!configured(env,new URL(req.url).origin))return fail()
 try{
  if(Number(req.headers.get('content-length'))>32768)return fail()
  const raw=await req.text()
  if(raw.length>32768||!await verified(req.headers,raw,env))return fail()
  const {event_type,resource:r}=JSON.parse(raw)
  if(event_type!=='TRANSACTION.SUCCESS'||r.algorithm!=='AEAD_AES_256_GCM'||r.original_type!=='transaction')return fail()
  const key=await crypto.subtle.importKey('raw',text.encode(env.WX_API_V3_KEY),'AES-GCM',false,['decrypt'])
  const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:text.encode(r.nonce),additionalData:text.encode(r.associated_data||'')},key,bytes(r.ciphertext))
  const v=JSON.parse(new TextDecoder().decode(data))
  if(v.appid!==env.WX_APPID||v.mchid!==env.WX_MCHID||v.trade_state!=='SUCCESS'||v.trade_type!=='NATIVE'||v.amount?.currency!=='CNY'||v.amount.total!==price||!v.transaction_id)return fail()
  const db=env.DB,id=v.out_trade_no,now=Date.now()
  // D1 batch is atomic. Only a pending order can extend membership.
  await db.batch([
   db.prepare('UPDATE learners SET until=max(until,?)+? WHERE name=(SELECT name FROM orders WHERE id=? AND total=? AND paid IS NULL)').bind(now,period,id,price),
   db.prepare('UPDATE orders SET paid=?,tx=?,code=NULL WHERE id=? AND total=? AND paid IS NULL AND changes()=1').bind(now,v.transaction_id,id,price)
  ])
  const done=await db.prepare('SELECT tx FROM orders WHERE id=?').bind(id).first()
  if(done?.tx!==v.transaction_id)return fail()
  return new Response(null,{status:204})
 }catch{return fail()}
}
