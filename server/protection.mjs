import {guides,locations,works,hints} from './guide-data.mjs'
import {studyDate,limits} from '../js/limits.js'

// Only disclose the requested round, including only its cited works.
export function roundData(ids){
 if(!Array.isArray(ids)||!ids.length||ids.length>5||new Set(ids).size!==ids.length||
   ids.some(id=>typeof id!=='string'||!Object.hasOwn(guides,id)))return null
 const sections=[...new Set(ids.flatMap(id=>guides[id][0]))]
 const books=[...new Set(sections.map(k=>locations[k][0]))]
 const pick=(source,keys)=>Object.fromEntries(keys.map(k=>[k,source[k]]))
 return {guides:pick(guides,ids),hints:pick(hints,ids),locations:pick(locations,sections),works:pick(works,books)}
}

// Counters are shared across sessions of the same account. Expired windows are pruned.
export async function within(sql,hash,now,key,max,ms=60000){
 const bucket=await hash('study:'+key+':'+Math.floor(now/ms))
 const r=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 WHERE n<? RETURNING n',bucket,now+ms,max).first()
 if(r?.n===1)await sql('DELETE FROM limits WHERE expires<?',now).run()
 return !!r
}
export async function guestRound({sql,req,hash,b,now,reply,error}){
 const data=roundData(b.ids)
 if(!data||typeof b.guest!=='string'||!/^[a-f0-9-]{36}$/.test(b.guest))return error(400,'请选择本轮的 1–5 道真题')
 if(!await within(sql,hash,now,'shared:'+(req.headers.get('cf-connecting-ip')||'local'),90))return error(429,'请求过于频繁，请稍后重试')
 const bucket=await hash('guide:'+studyDate(now)+':'+b.guest)
 const used=await sql('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 WHERE n<? RETURNING n',bucket,now+86400000,limits.quiz).first()
 return used?reply({allowed:true,data,quiz:used.n}):reply({allowed:false,quiz:limits.quiz})
}
