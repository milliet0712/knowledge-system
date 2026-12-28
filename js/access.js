import {limits,studyDate} from './limits.js'
import {h} from './ui.js'
const guestKey='zhiyu-daily-practice'
let memory={},account=null,remote=null,revision=0
function guest(){
 let v=memory
 try{v=JSON.parse(localStorage.getItem(guestKey))||v}catch{}
 return v.d===studyDate()?v:{d:studyDate(),review:0,quiz:0}
}
export function configureAccess(request){remote=request}
export function updateAccess(value){
 const changed=!!account!==!!value||account?.until!==value?.until
 if(changed)revision++
 account=value
 for(const node of document.querySelectorAll('[data-allowance]'))node.textContent=description(node.dataset.allowance)
 if(changed)window.dispatchEvent(new window.Event('study-access'))
}
export const isMember=()=>account?.until>Date.now()
function description(kind){
 const label=kind==='review'?'复习':'自测',unit=kind==='review'?'张':'轮'
 if(isMember())return '会员 · '+label+'不限次数'
 const status=account||guest()
 const used=status.d===studyDate()?status[kind]||0:0
 return '今日'+label+'剩余 '+Math.max(0,limits[kind]-used)+' / '+limits[kind]+' '+unit+' · 北京时间零点重置'
}
export const meter=kind=>h('p',{class:'subtle',dataset:{allowance:kind},role:'status'},description(kind))
export function promptFor(kind,failed=false){
 const text=kind==='compare'?'同时对比 3–5 条需要会员':kind==='quiz'?'今天的 5 轮免费自测已用完':'今天的 20 张免费复习已用完'
 return h('section',{class:'card',role:'status'},h('h2',{},failed?'暂时无法核对会员额度':text),
  h('p',{class:'subtle'},failed?'请检查网络后重试，其他免费内容仍可浏览。':(kind==='compare'?'可继续免费对比两条。':'北京时间零点恢复免费次数。')+'会员可同时对比 5 条，复习和自测不限次数。'),
  h('button',{class:'go',onclick:()=>document.querySelector('[data-member-entry]')?.click()},account?'查看会员权益':'登录或查看会员权益'))
}
export async function consume(kind,ids){
 if(account&&remote){
  const current=revision
  try{
   const state=await remote(kind,ids)
   if(current!==revision)return 'error'
   if(!state){updateAccess(null);return 'error'}
   const {data,...status}=state
   updateAccess(status)
   if(!status.allowed)return 'limit'
   return ids?(data||'error'):'ok'
  }catch{return 'error'}
 }
 const spend=async()=>{
  if(account)return 'error'
  if(kind==='compare')return 'limit'
  const v=guest()
  if(v[kind]>=limits[kind])return 'limit'
  let round
  if(ids){
   try{
    if(!v.guest){
     v.guest=crypto.randomUUID()
     memory=v
     try{localStorage.setItem(guestKey,JSON.stringify(v))}catch{}
    }
    const host=location.origin==='https://milliet0712.github.io'?'https://zhiyu-study.milliet073.workers.dev':''
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),15000)
    let res
    try{
     res=await fetch(host+'/api/guide',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,
      headers:{'Content-Type':'application/json'},body:JSON.stringify({guest:v.guest,ids})})
    }finally{clearTimeout(timer)}
    if(!res.ok)return res.status===429?'busy':'error'
    round=await res.json()
    if(account||studyDate()!==v.d)return 'error'
    if(round.allowed&&!round.data?.guides)return 'error'
   }catch{return 'error'}
  }
  v[kind]=Math.max(v[kind]+1,round?.quiz||0)
  memory=v
  try{localStorage.setItem(guestKey,JSON.stringify(v))}catch{}
  updateAccess(null)
  return ids?(round.allowed?round.data:'limit'):'ok'
 }
 if(!window.navigator.locks)return spend()
 try{return await window.navigator.locks.request(guestKey,spend)}catch{return spend()}
}
