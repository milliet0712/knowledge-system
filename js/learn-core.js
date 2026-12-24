export const clean=s=>(s||'').replace(/\[\[|\]\]|\*\*/g,'')
export const norm=s=>s.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ')
const names=e=>[e.name,...e.aliases||[]].map(norm)
export function searchEntries(list,query){
 const q=norm(query).replace(/^(什么是|请问|解释一下)/,'').replace(/(是什么|[？?])+$/,'').trim()
 if(!q)return list
 const exact=list.filter(e=>names(e).includes(q))
 if(exact.length&&/^[a-z]{2,6}$/.test(q))return exact
 const terms=q.split(/\s+/)
 return list.map(e=>{
  let a=names(e), desc=norm(e.summary||''),body=norm(e.body||'')
  let score=a.includes(q)?100:a.some(x=>x.startsWith(q))?50:a.some(x=>x.includes(q))?30:desc.includes(q)?10:body.includes(q)?5:terms.every(t=>[...a,desc,body].some(x=>x.includes(t)))?1:0
  return {e,score}
 }).filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.e)
}
export function extract(list,text){
 const s=norm(text)
 const hits=[]
 for(const e of list)for(const key of names(e)){
  if(key.length<2)continue
  let i=s.indexOf(key)
  while(i>=0){
   if(!(/^[a-z]/.test(key)&&/[a-z]/.test(s[i-1]||''))&&!(/[a-z]$/.test(key)&&/[a-z]/.test(s[i+key.length]||''))){
    hits.push({i,end:i+key.length,e});break
   }
   i=s.indexOf(key,i+1)
  }
 }
 let end=0,found=new Set()
 for(const x of hits.sort((a,b)=>a.i-b.i||b.end-a.end))if(x.i>=end){found.add(x.e);end=x.end}
 return [...found]
}
export function comparison(list,q){
 return /对比|比较|区别|差异|异同|不同|联系|vs\.?\s/i.test(q)?extract(list,q).slice(0,5):[]
}
export function schedule(prev,grade,now){
 const days=grade===0?0:Math.min(180,Math.max([0,1,2,4][grade],Math.ceil((prev?.days||0)*[0,1.2,2,3][grade])))
 return {days,due:now+(days*86400000||600000),grade,count:(prev?.count||0)+1}
}
