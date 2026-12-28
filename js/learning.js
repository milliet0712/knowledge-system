// Private records live in memory only. Legacy browser keys are read solely for opt-in migration.
import {h,toast} from './ui.js'
const blank=()=>({study:{notes:{},days:{},cards:{},errors:[],material:[]},log:{days:{},goal:10,recent:[]},marks:{},fav:{}})
export let records=blank(),study=records.study
function reset(next){records=next;study=records.study}
const clone=x=>JSON.parse(JSON.stringify(x))
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const union=(a,b)=>[...new Set([...a,...b])]
const changedKeys=(a,b)=>union(Object.keys(a),Object.keys(b)).filter(k=>!same(a[k],b[k]))
const combine=(a,b)=>a&&b&&a!==b&&!a.includes(b)?a+'\n\n【另一版本】\n'+b:a||b
// Rebase only local edits. Counters are deltas, sets include explicit removals.
export function merge(base,mine,remote){
 const out=clone(remote)
 for(const key of ['fav','marks','notes','cards']){
  const section=x=>x[key]||x.study[key]
  const a=section(base),b=section(mine),c=section(out)
  for(const k of changedKeys(a,b)){
   if(same(c[k],b[k]))continue
   if(key==='notes'&&!same(a[k],c[k])&&c[k])c[k]=combine(c[k],b[k])
   else if(!Object.hasOwn(b,k))delete c[k]
   else c[k]=b[k]
  }
 }
 for(const k of changedKeys(base.study.days,mine.study.days))
  out.study.days[k]=(out.study.days[k]||0)+(mine.study.days[k]||0)-(base.study.days[k]||0)
 for(const k of changedKeys(base.log.days,mine.log.days)){
  const day=out.log.days[k]??={}
  for(const n of ['quiz','past','correct'])day[n]=(day[n]||0)+(mine.log.days[k]?.[n]||0)-(base.log.days[k]?.[n]||0)
 }
 out.study.errors=union(out.study.errors.filter(id=>!base.study.errors.includes(id)||mine.study.errors.includes(id)),mine.study.errors.filter(id=>!base.study.errors.includes(id)))
 if(!same(base.study.material,mine.study.material))out.study.material=mine.study.material
 for(const k of ['recent','goal'])if(!same(base.log[k],mine.log[k]))out.log[k]=mine.log[k]
 return out
}
let transport,current,serial=0
export function configureLearning(send){transport=send}
function replace(next){
 for(const k of Object.keys(records)){
  for(const field of Object.keys(records[k]))delete records[k][field]
  Object.assign(records[k],next[k])
 }
}
function status(text){
 for(const node of document.querySelectorAll('[data-learning-status]'))node.textContent=text
}
const redraw=()=>window.dispatchEvent(new window.Event('learning-ready'))
export async function connect(value,commit){
 if(!value||!transport){
  if(current){clearTimeout(current.timer);current=null;reset(blank());serial++}
  commit(value)
  return
 }
 if(!value.owner)return
 if(current?.owner===value.owner&&current.loaded){commit(value);return}
 const seq=++serial
 if(current)clearTimeout(current.timer)
 reset(blank())
 commit(null)
 const ctx=current={owner:value.owner,loaded:false}
 try{
  const r=await transport({action:'read',owner:ctx.owner})
  if(seq!==serial||current!==ctx)return
  if(!Number.isInteger(r?.revision))throw Error()
  ctx.base=r.state||blank()
  ctx.revision=r.revision
  reset(clone(ctx.base))
  ctx.loaded=true
  ctx.checked=Date.now()
  commit(value)
 }catch{
  if(current===ctx)toast('学习记录加载失败，请重新打开账户重试。','err')
 }
}
function record(ctx,r){
 ctx.base=r.state||blank()
 ctx.revision=r.revision
}
export function save(){
 const ctx=current
 if(!ctx?.loaded)return
 ctx.dirty=true
 status('正在同步…')
 clearTimeout(ctx.timer)
 ctx.timer=setTimeout(flush,100)
}
export async function flush(){
 const ctx=current
 if(!ctx?.loaded)return true
 if(ctx.running)return ctx.running
 if(!ctx.dirty)return true
 clearTimeout(ctx.timer)
 ctx.running=Promise.resolve().then(async()=>{
  try{
   let conflicts=0
   while(ctx===current&&ctx.dirty){
    const state=clone(records)
    if(same(ctx.base,state)){ctx.dirty=false;break}
    const payload={action:'save',owner:ctx.owner,revision:ctx.revision,state}
    if(new TextEncoder().encode(JSON.stringify(payload)).length>524288)throw Error('记录超过 512 KiB，请缩短笔记')
    const r=await transport(payload)
    if(ctx!==current)return false
    if(!Number.isInteger(r?.revision))throw Error(r?.error)
    if(r.conflict){
     replace(merge(ctx.base,records,r.state))
     record(ctx,r)
     if(++conflicts>3)throw Error()
     continue
    }
    ctx.revision=r.revision
    ctx.base=state
    ctx.dirty=!same(state,records)
   }
   if(ctx===current){
    status('已同步至云端')
    if(conflicts){toast('已合并其他设备的修改，请在学习中心查看。');if(location.hash==='#/center')redraw()}
   }
   return true
  }catch(e){
   if(ctx===current){
    status('尚未同步，请重试')
    toast((e.message||'同步中断')+'，请在「我的」重试，暂勿关闭页面。','err')
   }
   return false
  }finally{ctx.running=null}
 })
 return ctx.running
}
export async function refresh(){
 const ctx=current
 if(!ctx?.loaded||!await flush()||ctx!==current)return
 try{
  const r=await transport({action:'read',owner:ctx.owner})
  if(ctx!==current||ctx.dirty||ctx.running)return
  if(!Number.isInteger(r?.revision))throw Error()
  ctx.checked=Date.now()
  if(r.revision>ctx.revision){
   record(ctx,r)
   replace(clone(ctx.base))
   if(location.hash==='#/center')redraw()
  }
  status('已同步至云端')
 }catch{if(ctx===current)status('暂时无法连接，请重试')}
}
if(typeof window!=='undefined'){
 window.addEventListener('online',()=>flush())
 window.addEventListener('beforeunload',e=>{if(current?.dirty){e.preventDefault();e.returnValue=''}})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
}
const migrated='zhiyu-legacy-imported-v1'
function legacy(){
 try{
  if(localStorage.getItem(migrated))return
  const get=k=>JSON.parse(localStorage.getItem(k))
  const old=blank()
  const study=get('lingua-study-1')||{}
  for(const key of Object.keys(old.study))if(study[key]!=null)old.study[key]=study[key]
  Object.assign(old.log,get('zhiyu-activity-v1')||{})
  old.marks=get('zhiyu-past-progress-v1')||{}
  old.fav=Object.fromEntries((get('kb-favorites')||[]).map(x=>[x.id,x.at||0]))
  if(!same(old,blank()))return old
 }catch{}
}
export function syncPanel(){
 const ctx=current
 if(!ctx?.loaded)return null
 if(!ctx.dirty&&Date.now()-(ctx.checked||0)>15000){
  ctx.checked=Date.now()
  queueMicrotask(()=>{if(ctx===current)refresh()})
 }
 const btn=(text,onclick)=>h('button',{class:'lightBtn',type:'button',onclick},text)
 const box=h('section',{class:'card'},h('div',{class:'actions'},h('strong',{role:'status',dataset:{learningStatus:'yes'}},ctx.dirty?'等待同步':'已同步至云端'),btn('立即同步',refresh)))
 const old=legacy()
 if(old){
  const count=x=>Object.keys(x).length
  const check=h('input',{type:'checkbox'})
  const details=h('details',{},h('summary',{},'导入本机旧记录'),
   h('p',{},'检测到 '+count(old.study.notes)+' 条笔记、'+count(old.fav)+' 条收藏、'+count(old.study.cards)+' 张卡片。仅在本人专用设备上操作，旧记录可能来自多个用户。'),
   h('p',{},'将合并笔记、收藏、错题、复习进度和学习统计，保留本机原件。相同日期的统计取较大值。'),
   h('label',{},check,' 我确认这些记录属于我，并同意导入当前账户。'))
  const upload=btn('确认导入',async()=>{
   if(!check.checked||ctx!==current||!details.isConnected)return
   upload.disabled=true
   if(!await flush()||ctx!==current){upload.disabled=false;return}
   const next=merge(blank(),old,records)
   Object.assign(next.study.cards,records.study.cards)
   Object.assign(next.marks,records.marks)
   for(const [d,n] of Object.entries(records.study.days))next.study.days[d]=Math.max(n,old.study.days[d]||0)
   for(const [d,day] of Object.entries(records.log.days))for(const k of Object.keys(day))next.log.days[d][k]=Math.max(day[k],old.log.days[d]?.[k]||0)
   next.log.recent=union(records.log.recent,old.log.recent).slice(0,5)
   if(records.log.goal!==10)next.log.goal=records.log.goal
   next.study.material=union(records.study.material,old.study.material)
   if(new TextEncoder().encode(JSON.stringify(next)).length>524000){
    toast('旧记录合并后超过同步上限，原记录已保留。','err')
    upload.disabled=false
    return
   }
   replace(next)
   save()
   if(!await flush()||ctx!==current){upload.disabled=false;return}
   try{localStorage.setItem(migrated,'1')}catch{}
   toast('旧记录已合并到当前账户')
   redraw()
  })
  details.append(upload)
  box.append(details)
 }
 return box
}
