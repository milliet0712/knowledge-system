import {guides,locations,works,hints} from './guide-data.mjs'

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
