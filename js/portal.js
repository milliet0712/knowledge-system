import {configureLearning,connect as syncAccount,flush} from './learning.js'
import {configureAccess,updateAccess} from './access.js'
import {h} from './ui.js'
if(location.origin==='https://milliet0712.github.io') setup()
function setup(){
 const origin='https://zhiyu-study.milliet073.workers.dev'
 const label=h('button',{class:'icon-btn',onclick:open},'登录')
 label.dataset.memberEntry='yes'
 document.querySelector('.top-actions').prepend(label)
 let serial=0
 const requests=new Map()
 function rpc(type,body){return new Promise((resolve,reject)=>{
  const id=++serial
  const timeout=setTimeout(()=>{requests.delete(id);reject()},12000)
  requests.set(id,data=>{
   clearTimeout(timeout)
   requests.delete(id)
   if(data.failed)reject()
   else resolve(data.value)
  })
  send(type,{...body,id})
 })}
 configureAccess((kind,ids)=>rpc('quota',{kind,ids}))
 configureLearning(payload=>rpc('learning',{payload}))
 const status=h('div',{role:'status',style:'padding:24px'})
 const close=h('button',{type:'button',class:'lightBtn',onclick:()=>box.close()},'关闭')
 const box=h('dialog',{class:'membership',style:'padding:0;max-height:94dvh'},status)
 document.body.append(box)
 let frame,ready=false,timer
 function connect(){
  ready=false
  clearTimeout(timer)
  status.hidden=false
  status.replaceChildren(h('p',{},'正在连接会员服务…'),close)
  frame?.remove()
  frame=h('iframe',{title:'知语会员中心',src:origin+'/api/portal',referrerpolicy:'no-referrer',allow:'clipboard-write',style:'border:0;width:100%;height:80vh;height:min(84dvh,710px);display:block'})
  frame.style.display='none'
  box.append(frame)
  timer=setTimeout(()=>{
   status.replaceChildren(h('h2',{},'暂时无法连接会员服务'),h('p',{},'百科、专题和教材仍可阅读。登录和练习需要联网，请切换网络后重试。'),h('button',{class:'go',onclick:connect},'重新连接'),close)
  },12000)
 }
 function send(type,data={}){frame.contentWindow.postMessage({type,...data},origin)}
 function open(){
  box.showModal()
  if(ready)send('open')
  else if(!frame)connect()
 }
 window.addEventListener('message',e=>{
  if(e.origin!==origin||!frame||e.source!==frame.contentWindow)return
  const type=e.data?.type
  if(type==='ready'){
   clearTimeout(timer)
   ready=true
   frame.style.display='block'
   status.hidden=true
   if(box.open)send('open')
   const mark=new Date(Date.now()+28800000).toISOString().slice(0,10)
   try{
    if(navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl&&localStorage.getItem('zhiyu-no-stats')!=='yes')
     send('visit',{first:localStorage.getItem('zhiyu-visit-day')!==mark})
   }catch{}
  }
  if(type==='counted')try{localStorage.setItem('zhiyu-visit-day',new Date(Date.now()+28800000).toISOString().slice(0,10))}catch{}
  if(type==='access'){
   const value=e.data.value
   syncAccount(value,updateAccess)
   const days=Math.ceil((value?.until-Date.now())/86400000)
   if(value)label.textContent=days>0&&days<=7?'账户 · 即将到期':'账户'
   else label.textContent='登录'
  }
  if(type==='before-logout')flush().then(ok=>send('can-logout',{ok}))
  if(type==='quota-result')requests.get(e.data.id)?.(e.data)
  if(type==='account')label.textContent=e.data.signed?'账户':'登录'
  if(type==='close')box.close()
  if(type==='term'&&/^[a-z0-9-]+$/.test(e.data.id)){box.close();location.hash='#/e/'+e.data.id}
 })
 box.addEventListener('cancel',e=>{if(ready){e.preventDefault();send('dismiss')}})
 const toggle=h('button',{class:'lightBtn',onclick:()=>{
  const off=localStorage.getItem('zhiyu-no-stats')!=='yes'
  localStorage.setItem('zhiyu-no-stats',off?'yes':'no')
  toggle.textContent=off?'已关闭访问统计 · 恢复':'关闭访问统计'
 }},'关闭访问统计')
 try{
  if(localStorage.getItem('zhiyu-no-stats')==='yes')toggle.textContent='已关闭访问统计 · 恢复'
  if(navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl)box.append(toggle)
 }catch{}
 connect()
}
