import {h} from './ui.js'
async function request(data){
 const host=location.origin==='https://milliet0712.github.io'?'https://zhiyu-study.milliet073.workers.dev':''
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),12000)
 try{
  const res=await fetch(host+'/api/feedback',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,
   headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
  const result=await res.json()
  if(!res.ok)return {error:result.error||'服务暂不可用'}
  if(result.id&&result.state)return result
 }catch{}finally{clearTimeout(timer)}
 return {error:'无法确认提交状态，请检查网络后重试。可先复制内容保存。'}
}
export function feedback(entry){
 const box=h('details',{class:'card feedback',id:'feedback'},h('summary',{},'反馈与纠错'))
 const kind=h('select',{class:'input'},...['内容纠错','补充文献','功能建议','其他反馈'].map(x=>h('option',{},x)))
 const note=h('textarea',{class:'input',rows:4,required:true,minlength:5,maxlength:600,placeholder:'请指出原文位置、问题和建议改法，或说明想增加的功能。'})
 const source=h('textarea',{class:'input',rows:2,maxlength:250,placeholder:'作者、年份、书名与页码，或论文 DOI、链接'})
 const msg=h('p',{role:'status',class:'subtle'})
 const send=h('button',{class:'go'},'提交反馈')
 const copy=h('button',{class:'lightBtn',type:'button',onclick:async()=>{
  const text=[entry.name,kind.value,note.value,source.value,location.href].join('\n')
  try{await navigator.clipboard.writeText(text);msg.textContent='已复制到剪贴板'}catch{prompt('请复制反馈内容',text)}
 }},'复制内容')
 const history=h('div',{class:'actions'})
 const key='zhiyu-feedback-'+entry.id
 function receiptLine(ticket){
  const label=h('span',{},'上次反馈 #'+ticket.id+' · '+ticket.state)
  const check=h('button',{type:'button',class:'keyword',onclick:async()=>{
   check.disabled=true
   const result=await request({action:'status',receipt:ticket.receipt})
   check.disabled=false
   if(result.error){msg.textContent='暂时无法查询，请稍后再试。';return}
   msg.textContent=''
   receiptLine({...ticket,...result})
  }},'查询进度')
  history.replaceChildren(label,check)
  try{localStorage.setItem(key,JSON.stringify(ticket))}catch{}
 }
 try{const last=JSON.parse(localStorage.getItem(key));if(last?.receipt)receiptLine(last)}catch{}
 const hint=h('span',{},'参考来源（选填）')
 kind.onchange=()=>{
  source.required=kind.value==='补充文献'
  hint.textContent=source.required?'参考来源（必填）':'参考来源（选填）'
 }
 let receipt,lastBody
 const form=h('form',{},h('label',{},'反馈类型',kind),h('label',{},'建议内容（5–600 字）',note),h('label',{},hint,source),h('div',{class:'actions'},send,copy))
 form.onsubmit=async ev=>{
  ev.preventDefault()
  if(send.disabled)return
  const data={entry:entry.id,kind:kind.value,note:note.value.trim(),source:source.value.trim()}
  if(data.note.length<5||source.required&&!data.source){msg.textContent='请填写至少 5 字的建议，补充文献时请注明出处。';return}
  const body=JSON.stringify(data)
  if(lastBody!==body){receipt=crypto.randomUUID();lastBody=body}
  send.disabled=kind.disabled=note.disabled=source.disabled=true
  msg.textContent='正在提交…'
  const result=await request({...data,receipt})
  send.disabled=kind.disabled=note.disabled=source.disabled=false
  if(result.error){msg.textContent=result.error;return}
  receiptLine({...result,receipt})
  lastBody=null
  form.reset();kind.onchange()
  msg.textContent='已收到，感谢帮助完善「'+entry.name+'」。可在本浏览器回到此处查询最近一次进度。'
 }
 box.append(h('p',{class:'subtle'},'关于「'+entry.name+'」的建议仅供站长审核。无需登录，请勿填写个人信息。'),history,form,msg)
 return box
}
