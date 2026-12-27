// Keep the free site usable when the visitor cannot reach the member domain.
if(location.origin==='https://milliet0712.github.io' && location.pathname.startsWith('/knowledge-system/') && !new URLSearchParams(location.search).has('legacy')){
 const entry=location.pathname.match(/\/entry\/([\w-]+)\.html$/)?.[1]
 const route=entry&&entry!=='index'?'#/e/'+entry:location.hash.startsWith('#/')?location.hash:'#/'
 const base='https://zhiyu-study.milliet073.workers.dev/'
 const probe=new Image()
 const initial=location.href
 let done=false
 function finish(reachable){
  if(done)return
  done=true
  clearTimeout(timer)
  if(reachable&&initial===location.href){
   location.replace(base+route)
   return
  }
  if(!reachable)document.documentElement.dataset.localMode='true'
 }
 const timer=setTimeout(()=>finish(false),4500)
 probe.onload=()=>finish(true)
 probe.onerror=()=>finish(false)
 probe.referrerPolicy='no-referrer'
 probe.src=base+'icons/icon-192.png?reach='+Date.now()
 // Don't interrupt somebody who has started interacting with the free site.
 for(const type of ['pointerdown','keydown','pagehide'])window.addEventListener(type,()=>{done=true;clearTimeout(timer)},{once:true})
}
