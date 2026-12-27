import base from './questions.mjs'
import edition from './.bank.mjs'
// Preserve IDs 0–11 and every existing D1 upload. Negative IDs belong to this edition.
export function bank(extra,originalUploads){
 const all=new Map(base.concat(extra).map((r,i)=>[i,r]))
 edition.slice(0,edition.length-originalUploads).forEach((row,i)=>all.set(-1-i,row))
 return all
}
export function sourceOf(q,row){
 return row[7]||{kind:q<base.length?'知语原创 · 情境题':'站长导入 · 未提供原卷出处'}
}
export function selectPool(all,review,year){
 if(review||!year)return [...all.keys()]
 return [...all.keys()].filter(q=>all.get(q)[7]?.year&&(year==='all'||all.get(q)[7].year===year))
}

export const bankSize=(imported,original)=>base.length+edition.length-original+imported
