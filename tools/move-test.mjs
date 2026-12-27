import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const old='https://milliet0712.github.io/knowledge-system/',site='https://zhiyu-study.milliet073.workers.dev/'
const script=readFileSync('move.js','utf8')
for(const [url,target] of [[old,site+'#/'],[old+'#/study?topic=29',site+'#/study?topic=29'],[old+'entry/cp-wtc.html',site+'#/e/cp-wtc'],[old+'?legacy=1#/notes',null],[site,null],[old+'?url=other#//evil',site+'#//evil']]){
 for(const outcome of ['success','error','timeout','typing']){
  let actual=null,img,timeout
  const location=new URL(url),dataset={},events={}
  location.replace=t=>actual=t
  runInNewContext(script,{location,URLSearchParams,Image:class {constructor(){img=this}},document:{documentElement:{dataset}},
   window:{addEventListener:(key,f)=>events[key]=f},setTimeout:f=>{timeout=f},clearTimeout(){}})
  if(target){
   assert(img.src.startsWith(site+'icons/'))
   if(outcome==='error')img.onerror()
   if(outcome==='timeout')timeout()
   if(outcome==='typing')events.keydown()
   img.onload()
   if(['error','timeout'].includes(outcome))assert.equal(dataset.localMode,'true')
  }else assert(!img)
  assert.equal(actual,outcome==='success'?target:null)
 }
}
console.log('PASS bookmarks, offline, timeout, interaction and legacy links')
