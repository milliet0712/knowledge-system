// Run only during build or tests. No answer bundle is copied to the public assets.
import {SEED} from '../js/seed.js'
import {clean} from '../js/learn-core.js'
import {items} from '../server/papers.mjs'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const entries=SEED.entries
const index=new Map(entries.map(e=>[e.id,e]))
const field=(e,k)=>clean(e.body.split('【'+k+'】')[1]?.split(/\n|【/)[0]?.trim()||'')
const branches=new Map(SEED.edges.filter(x=>x.type==='branch').map(x=>[x.from,x.to]))
const related=(e,x)=>branches.has(e.id)&&branches.get(e.id)===branches.get(x.id)
const sections={'概念':'定义','理论':'核心主张','方法':'做法','学者':'主要贡献','学科分支':'研究对象','著作':'核心内容','流派':'核心主张'}
const counts={'概念':244,'理论':68,'方法':21,'学者':58,'学科分支':28,'著作':22,'流派':7}
const hash=s=>[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261)
const pool=entries.map((e,i)=>({...e,i,summary:clean(e.summary),example:field(e,'例'),detail:field(e,sections[e.type])}))
 .filter(e=>sections[e.type]&&e.summary.length>=10&&e.detail.length>=12&&!e.name.startsWith('什么是')&&!['蕴涵','儿童语言'].includes(e.name))
const rows=items.map(([id,...rest])=>[index.get(id).name,...rest.slice(0,5),id,rest[5]])
const initial=rows.length
const used=new Set()
for(const [type,count] of Object.entries(counts)){
 const group=pool.filter(e=>e.type===type)
 const start=rows.length
 for(const e of [...group].sort((x,y)=>hash(x.id)-hash(y.id))){
  if(rows.length-start===count)break
  const n=rows.length-start
  const example=e.example.length>=15&&e.example.length<=145&&!e.example.includes(e.name)&&!e.example.includes('蕴涵')&&['理论','概念','方法'].includes(type)&&n%3!==0
  const reverse=!example&&(n%2===0||e.summary.includes(e.name)||e.summary.length<15)
  let prompt,mode,answer,why
  if(example){
   mode='实例分析'
   prompt='结合下列材料，判断它最适合说明哪一'+({'方法':'研究方法','理论':'理论','概念':'概念'}[type]||'术语')+'。\n'+e.example
   answer=e.name
   why=e.detail
  }else if(reverse){
   mode={'学者':'学术贡献','著作':'著作导读','理论':'理论辨析','流派':'流派辨析','方法':'研究设计','学科分支':'研究对象'}[type]||'概念辨析'
   prompt=({学者:'哪项学术贡献与'+e.name+'相符？',著作:'哪一项概括了《'+e.name+'》的核心内容？',方法:'采用“'+e.name+'”时，哪项操作最符合该方法？',学科分支:e.name+'主要研究什么？'}[type]||'下列哪项最符合“'+e.name+'”的含义或主张？')
   answer=e.summary
   why=e.example&&e.example.length<155?'例证：'+e.example:e.detail
  }else{
   mode={'学者':'学术贡献','著作':'著作导读','方法':'研究设计','学科分支':'研究对象'}[type]||'术语识别'
   prompt=({学者:'下列贡献对应哪位学者？',著作:'下列简介对应哪部著作？',方法:'这段描述对应哪一种研究方法？',学科分支:'这段描述界定了哪一学科分支？'}[type]||'根据下列线索，选择最贴切的'+type+'。')+'\n'+e.summary
   answer=e.name
   why=e.detail
  }
  if(used.has(prompt)||why===answer||why===prompt.split('\n')[1]||prompt.includes('undefined')||why.includes('不蕴涵"他买了狗"'))continue
  const near=group.filter(x=>x!==e&&!x.name.includes(e.name)&&!e.name.includes(x.name)&&x.summary!==e.summary&&!prompt.includes(x.name)&&(!reverse||(!x.summary.includes(e.name)&&!x.summary.includes(x.name))))
  const distance=x=>(related(x,e)?0:500)+Math.abs(e.i-x.i)+(reverse?Math.abs(e.summary.length-x.summary.length)/3:0)
  near.sort((x,y)=>distance(x)-distance(y))
  if(near.length<2)continue
  const opts=near.filter((x,i)=>!i||x.summary!==near[0].summary).slice(0,2).map(x=>reverse?x.summary:x.name)
  if(opts.length!==2)continue
  used.add(prompt)
  rows.push([e.name,prompt,answer,...opts,why,e.id,{kind:'知语百科编题',mode,type,field:example?'例':reverse?'条目摘要':'释义'}])
 }
 const made=rows.length-start
 if(made!==count)console.log(type,made,count,group.length)
}
assert.equal(initial,40)
assert.equal(rows.length,488)
assert.equal(new Set(rows.map(r=>r[1])).size,488)
for(const r of rows){
 assert(r.slice(0,7).every(x=>typeof x==='string'&&x.trim()),r[1])
 assert.equal(new Set(r.slice(2,5)).size,3)
 assert.equal(index.get(r[6]).name,r[0])
}
const exams=rows.splice(0,initial)
rows.sort((x,y)=>hash(x[1])-hash(y[1]))
console.log('试卷题',initial,'题词或题干节选',exams.filter(x=>x[7].excerpt).length,'百科编题',rows.length)
writeFileSync(new URL('../server/.bank.mjs',import.meta.url),'export default '+JSON.stringify([...exams,...rows])+'\nexport const entryNames='+JSON.stringify(entries.map(e=>[e.id,e.name])))
