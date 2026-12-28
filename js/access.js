import {limits,studyDate} from './limits.js'
import {h} from './ui.js'
let account=null,remote=null,revision=0
export const signedIn=()=>!!account
export function requireLogin(){
 if(account)return true
 document.querySelector('[data-member-entry]')?.click()
 return false
}
export function loginPanel(title){
 return h('section',{class:'card',role:'status'},
  h('h1',{},title),h('h2',{},'登录后即可使用'),
  h('p',{},'免费账户可保存笔记和收藏、同时对比 2 条知识，每天复习 20 张卡片、自测 5 轮。'),
  h('p',{class:'subtle'},'登录后会自动返回这里。笔记、收藏和学习记录保存在当前浏览器。'),
  h('div',{class:'actions'},h('button',{class:'go',onclick:requireLogin},'登录 / 免费注册'),
   h('a',{class:'lightBtn',href:'#/list'},'浏览百科'),h('a',{class:'lightBtn',href:'#/topics'},'阅读专题')))
}
export function configureAccess(request){remote=request}
export function updateAccess(value){
 const sessionChanged=!!account!==!!value
 const changed=sessionChanged||account?.until!==value?.until
 if(changed)revision++
 account=value
 for(const node of document.querySelectorAll('[data-allowance]'))node.textContent=description(node.dataset.allowance)
 if(changed)window.dispatchEvent(new window.CustomEvent('study-access',{detail:{sessionChanged}}))
}
export const isMember=()=>account?.until>Date.now()
function description(kind){
 const label=kind==='review'?'复习':'自测',unit=kind==='review'?'张':'轮'
 if(isMember())return '会员 · '+label+'不限次数'
 if(!account)return '登录后开始'+label
 const status=account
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
 return 'error'
}
