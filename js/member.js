import {configureLearning,connect,flush} from './learning.js'
import {configureAccess,updateAccess} from './access.js'
import {h} from './ui.js'
const label=h('button',{class:'icon-btn',onclick:open},'登录')
label.dataset.memberEntry='yes'
document.querySelector('.top-actions').prepend(label)
const panel=h('div'),notice=h('p',{role:'alert'})
const render=(...nodes)=>panel.replaceChildren(...nodes.filter(n=>n!=null))
const box=h('dialog',{class:'membership'},h('button',{class:'lightBtn',style:'float:right',onclick:()=>box.close()},'关闭'),panel,notice)
document.body.append(box)
const p=s=>h('p',{},s),heading=s=>h('h2',{},s)
const button=(s,fn,primary=false)=>h('button',{type:'button',class:primary?'go':'lightBtn',onclick:fn},s)
const date=ms=>new Date(ms).toLocaleString('zh-CN')
const cloud=document.body.dataset.cloud==='free'
const embedded=document.body.dataset.portal==='yes'
const host='https://milliet0712.github.io'
const tell=(type,data={})=>{if(embedded)window.parent.postMessage({type,...data},host)}
let token=''
if(embedded)try{token=sessionStorage.getItem('study-panel')||''}catch{}
function remember(value){
 token=value
 try{if(value)sessionStorage.setItem('study-panel',value);else sessionStorage.removeItem('study-panel')}catch{}
 tell('account',{signed:!!value})
}
async function quota(kind,ids){
 const requestSequence=sequence
 const headers={'Content-Type':'application/json'}
 if(embedded){
  if(!token)return null
  headers['X-Study-Panel']='1'
  headers.Authorization='Bearer '+token
 }
 const r=await fetch('/api/allowance',{method:'POST',credentials:embedded?'omit':'same-origin',headers,body:JSON.stringify({kind,ids})})
 if(requestSequence!==sequence)throw Error('账户状态已更新')
 if(r.status===401){if(embedded)remember('');label.textContent='登录';publish(null);return null}
 if(!r.ok)throw Error('会员服务未连接')
 return r.json()
}
function publish(value){
 if(embedded)tell('access',{value})
 else connect(value,updateAccess)
}
let sequence=0
async function syncAccess(user){
 const id=++sequence
 if(user&&!user.name){publish(null);return}

 try{
  const value=await quota('status')
  if(sequence!==id)return
  if(!value){
   if(embedded)remember('')
   label.textContent='登录'
  }
  publish(value)
 }catch{if(user)notice.textContent='未能加载学习记录，请重新打开账户。'}
}
async function learning(payload){
 const headers={'Content-Type':'application/json'}
 if(embedded){
  if(!token)throw Error()
  headers['X-Study-Panel']='1'
  headers.Authorization='Bearer '+token
 }
 const id=sequence
 const res=await fetch('/api/learning',{method:'POST',headers,credentials:embedded?'omit':'same-origin',body:JSON.stringify(payload),signal:AbortSignal.timeout(11000)})
 if(id!==sequence&&res.status===401)throw Error()
 if(res.status===401||res.status===403){
  if(embedded)remember('')
  publish(null)
  throw Error()
 }
 return res.json()
}
if(!embedded&&cloud){configureAccess(quota);configureLearning(learning)}
let pendingLogout
function finishLogout(ok){
 clearTimeout(pendingLogout)
 pendingLogout=null
 if(ok||confirm('有学习记录尚未同步。仍要退出并放弃未同步的修改吗？'))call('logout',{},home)
}
async function logout(){
 if(embedded){
  if(pendingLogout)return
  pendingLogout=setTimeout(()=>finishLogout(false),15000)
  tell('before-logout')
 }
 else finishLogout(await flush())
}
if(cloud)document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&!active&&(embedded?token:label.textContent==='账户'))syncAccess()
})
function registered(user){
 if(!user.key)return setTimeout(()=>call('me',{catalog:true},home),0)
 label.textContent='账户'
 const code=h('input',{class:'input',readonly:true,value:user.key,'aria-label':'专属登录码',onclick:e=>e.target.select()})
 render(heading('请保存登录码'),p('用户名 · '+user.name),p('只显示一次。换设备登录时需要用户名和登录码，遗失后暂时无法找回。请保存到密码管理器，切勿转发。'),code,
 button('复制登录码',async()=>{try{await navigator.clipboard.writeText(user.key);notice.textContent='已复制，请妥善保存'}catch{code.select();notice.textContent='请手动复制'}}),
 button('已保存，进入账户',()=>{notice.textContent='';home({name:user.name,until:0})},true))
}
let active=false
function reconnect(path,body,done){
 notice.textContent='连接中断，请检查网络后重试。'
 if(path==='answer'){
  notice.replaceChildren(p('暂时无法确认判分结果。请在取题后 15 分钟内重试原选项。'),
   button('重试本次作答',()=>call(path,{...body,retry:true},done),true))
 }else if(embedded&&!panel.childElementCount)render(button('重试',open,true))
}
async function call(path,body,done){
 if(active)return
 active=true
 notice.textContent='正在加载…'
 try{
  const headers={'Content-Type':'application/json'}
  if(embedded){
   headers['X-Study-Panel']='1'
   if(token)headers.Authorization='Bearer '+token
  }
  const controller=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),18000)
  let r
  try{r=await fetch('/api/'+path,{method:'POST',headers,credentials:embedded?'omit':'same-origin',body:JSON.stringify(body),signal:controller.signal})}
  finally{clearTimeout(timeout)}
  const data=await r.json()
  if(embedded){
   if(data.sessionToken)remember(data.sessionToken)
   if(r.status===401||path==='logout'||(r.ok&&path==='me'&&!data.name))remember('')
  }
  if(!r.ok&&r.status>=500&&path==='answer'){reconnect(path,body,done);return}
  if(!r.ok){if(r.status===401){publish(null);home({})};notice.textContent=data.error;return}
  notice.textContent=''
  if(cloud&&['login','register','me','logout','redeem','email/login','email/register','email/bind','email/change','email/recover','membership'].includes(path))syncAccess(data)
  done(data)
 }catch{reconnect(path,body,done)}
 finally{active=false}
}
function open(){
 if(active)return
 render()
 box.showModal()
 call('me',{catalog:true},home)
}
async function checkout(){
 if(!confirm('确认生成微信支付二维码？支付 ¥9.90 后增加 30 天会员，不自动续费。'))return
 const {default:qr}=await import('/js/qr.js')
 call('wx/create',{},order=>{
  const image=qr(0,'M');image.addData(order.code);image.make()
  const status=p('扫码后请点击下方按钮查询，付款后请勿重复支付。')
  render(heading('微信扫码 · ¥9.90'),p('知语会员 30 天 · 不自动续费'),
   h('img',{alt:'微信支付二维码',src:image.createDataURL(6),style:'max-width:100%'}),p('有效至 '+date(order.expiry)),p('订单号 '+order.id),status,
   button('查询支付结果',()=>call('wx/status',{id:order.id},r=>{
    if(r.paid){setTimeout(()=>call('me',{catalog:true},home),0);return}
    status.textContent=r.expiry<Date.now()?'二维码已过期。如已付款请勿重复支付，请凭订单号联系站长。':'暂未收到付款确认，请稍后再查。'
   }),true),button('返回账户',()=>call('me',{catalog:true},home)))
 })
}
let mail=false,wx=false
async function proof(email,password){
 const encode=s=>new TextEncoder().encode(s)
 const key=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveBits'])
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:encode('zhiyu:email:v1:'+email)},key,256)
 return Array.from(new Uint8Array(bits),n=>n.toString(16).padStart(2,'0')).join('')
}
function receipt(data){
 label.textContent='账户'
 const code=h('input',{class:'input',readonly:true,value:data.recoveryCode,'aria-label':'一次性恢复码',onclick:e=>e.target.select()})
 render(heading('保存一次性恢复码'),p('账户编号 · '+data.name),p('忘记密码时需要邮箱和这串恢复码。仅显示一次，请保存在密码管理器中，切勿发给他人。旧恢复码已失效。'),code,
 button('复制恢复码',async()=>{try{await navigator.clipboard.writeText(code.value);notice.textContent='已复制'}catch{code.select();notice.textContent='请手动复制'}}),
 button('已保存，进入账户',()=>call('me',{catalog:true},home),true))
}
function emailForm(mode,owner){
 notice.textContent=''
 const login=mode==='login',change=mode==='change',bind=mode==='bind',recover=mode==='recover'
 const title={login:'邮箱登录',register:'邮箱注册',change:'修改密码',bind:'绑定邮箱',recover:'找回密码'}[mode]
 const email=h('input',{class:'input',type:'email',required:true,autocomplete:'username',maxlength:254,placeholder:'邮箱地址'})
 const secret=(placeholder,autocomplete='off')=>h('input',{class:'input',type:'password',required:true,autocomplete,maxlength:128,placeholder})
 const extra=secret(bind?'注册时保存的 40 位登录码':recover?'已保存的 40 位恢复码':'当前密码',change?'current-password':'off')
 const password=secret(login?'请输入密码':'15–128 个字符',login?'current-password':'new-password')
 const confirm=secret('请再次输入密码','new-password')
 const field=(label,input)=>h('label',{},label,input)
 const submit=h('button',{class:'go',type:'submit'},login?'登录':recover?'重设密码':title)
 const form=h('form',{onsubmit:async e=>{
  e.preventDefault()
  if(active||submit.disabled)return
  const address=email.value.trim().toLowerCase()
  if(!login&&(password.value.length<15||!password.value.trim())){notice.textContent='密码至少需要 15 个字符，建议使用长短语。';return}
  if(!login&&password.value!==confirm.value){notice.textContent='两次密码不一致';return}
  submit.disabled=true
  notice.textContent='正在保护密码…'
  try{
   const payload={email:address}
   if(change)payload.currentProof=await proof(address,extra.value)
   if(bind)payload.loginCode=extra.value
   if(recover)payload.recoveryCode=extra.value
   payload.proof=await proof(address,password.value)
   if(form.isConnected&&box.open)await call('email/'+mode,payload,login?registered:receipt)
  }catch{notice.textContent='无法处理密码，请用新版浏览器通过 HTTPS 打开网站。'}
  finally{submit.disabled=false}
 }},field('邮箱',email),bind||recover||change?field(bind?'原登录码':recover?'一次性恢复码':'当前密码',extra):null,
 field(login?'密码':'设置新密码',password),login?null:field('确认密码',confirm),submit)
 render(heading(title),p('邮箱未验证，仅用作登录名。暂不发送验证或找回邮件。'),
 bind?p('将绑定到账户 '+owner.name+'，保留原会员权益和登录码。'):recover?p('重设后会生成新恢复码。绑定过旧账户的用户也可用原登录码登录。'):change?p('修改后将生成新的恢复码。'):p('已有登录码？请先用登录码登录，再绑定邮箱，以保留会员权益。'),
 form,login?button('免费注册',()=>emailForm('register')):null,login?button('忘记密码',()=>emailForm('recover')):null,
 login?button('使用用户名和登录码',()=>home({},true)):button('返回',()=>home(owner||{})))
}
function redeemForm(user){
 const input=h('input',{class:'input',required:true,autocapitalize:'characters',autocomplete:'off',spellcheck:'false',maxlength:48,placeholder:'XXXXX-XXXXX-XXXXX-XXXXX'})
 notice.textContent=''
 render(heading('兑换会员'),p('兑换账户 · '+user.name),p('每个账号限领一次 7 天体验。30 天会员码可叠加。兑换无需付款。'),
  h('form',{onsubmit:e=>{
   e.preventDefault()
   call('redeem',{code:input.value},result=>{
    home({...user,until:result.until})
    notice.textContent='已增加 '+result.days+' 天会员。'
   })
  }},h('label',{},'兑换码',input),h('button',{class:'go',type:'submit'},'确认兑换'),button('返回账户',()=>{notice.textContent='';home(user)})))
 input.focus()
}
const day=86400000
function renewalNotice(user){
 const left=user.until-Date.now()
 if(!user.until||left>7*day)return null
 return h('div',{class:'renewalNotice',role:'status'},left>0?
  '会员将在 '+Math.ceil(left/day)+' 天内到期。提前续费会从现有到期时间顺延。':
  '会员已到期，学习记录仍保留。续费后可继续进阶练习。')
}
function applicationInfo(a){
 if(!a)return null
 const label={pending:'等待站长审核',approved:'已通过',declined:'未通过',cancelled:'已撤回'}[a.status]
 return h('div',{class:'requestInfo'},
  h('strong',{},(a.renewal?'续费':'开通')+'申请 #'+a.id+' · '+label),
  h('div',{},'提交于 '+date(a.created)),
  a.note?h('p',{},'站长回复 · '+a.note):null)
}
function application(user,action='status'){
 const body={action,until:user.until,id:user.application?.id}
 call('membership',body,result=>{
  const updated={...user,...result},a=result.application
  const pending=a?.status==='pending',paid=result.until>Date.now()
  const back=button('返回账户',()=>call('me',{catalog:true},home))
  render(heading('会员申请'),p('账户 · '+result.name),
   h('div',{class:'planBox'},h('strong',{},'¥9.90 / 30 天'),h('div',{},'不限每日练习次数 · 进阶题库 · 多项对比')),
   renewalNotice(updated),applicationInfo(a),
   p(pending?'请等待站长核对。可回到账户查看处理结果，提交申请不会扣款。':
     '由站长人工审核，提交不会扣款，也不会自动续费。'+(paid?'获批后顺延 30 天。':'获批后开通 30 天。')),
   pending?button('刷新进度',()=>application(updated),true):
    button(paid?'确认申请续费':'确认申请开通',()=>application(updated,'submit'),true),
   pending?button('撤回申请',()=>{
    render(heading('撤回申请 #'+a.id+'？'),p('撤回后可以重新申请，现有会员有效期保持不变。'),
     button('确认撤回',()=>application(updated,'cancel'),true),button('保留申请',()=>application(updated)))
   }):null,back)
  box.scrollTop=0
 })
}
let catalog
function home(user,legacy=false){
 if(user.catalog)catalog=user.catalog
 if(user.emailEnabled)mail=true
 if(!embedded&&user.wx)wx=true
 label.textContent=user.name?'账户':'登录'
 const perks=p((user.catalog?'专业题库 '+user.catalog.total+' 道，含考研专项 '+user.catalog.exam+' 道。':'')+'免费对比 2 条，每天复习 20 张、自测 5 轮。会员可同时对比 3–5 条，复习与自测不限次数。'+'试运营价 ¥9.90 / 月（30 天），不自动续费。')
 const local=p('笔记、收藏和学习进度随账户同步。请在「我的」查看同步状态或导入旧记录。')
 if(!user.name){
  if(mail&&!legacy)return emailForm("login")
  function form(reg){
   notice.textContent=''
   const name=h('input',{class:'input',required:true,autocomplete:'username',placeholder:'3–32 位英文、数字、_ 或 -'})
   const pass=h('input',{class:'input',type:'password',autocomplete:reg?'new-password':'current-password',required:true,minlength:12,maxlength:128,placeholder:cloud?'注册时生成的 40 位登录码':'12–128 位'})
   render(heading(reg?'创建账户':'登录知语'),perks,
    h('form',{onsubmit:e=>{e.preventDefault();call(reg?'register':'login',{name:name.value.trim(),password:pass.value},registered)}},
     h('label',{},'用户名',name),cloud&&reg?p('注册后自动生成专属登录码，请保存。无需填写邮箱或银行卡。'):h('label',{},cloud?'登录码':'密码',pass),h('button',{class:'go',type:'submit'},reg?'注册并登录':'登录'),
     button(reg?'已有账户，登录':'免费注册',()=>form(!reg))),mail?button(reg?'邮箱注册':'邮箱登录',()=>emailForm(reg?'register':'login')):null,local)
  }
  return form(false)
 }
 const paid=user.until>Date.now()
 render(heading(user.name),p(paid?'会员有效至 '+date(user.until):user.until?'会员已到期':'免费账户'),renewalNotice(user),perks,
 cloud?applicationInfo(user.application):null,
 cloud?button(user.application?.status==='pending'?'查看申请进度':paid?'申请续费':'申请开通会员',()=>application(user),!paid):null,
 ...(paid?[button('进阶练习',()=>next(false),true),cloud&&catalog?.imported?button('站长精选 · '+catalog.imported+' 题',()=>next(false,undefined,true)):null,cloud?button('考研真题专项',papers):null,button('个性化复习',()=>next(true))]:wx?[]:[p('暂未开放在线支付。也可以使用站长发放的会员码。')]),
 cloud?button('兑换会员码',()=>redeemForm(user),!paid):null,wx?button(paid?'微信续期 30 天':'微信开通 30 天',checkout,true):null,mail&&user.bound?h('div',{},p('登录邮箱 · '+user.emailHint+'（未验证）'),button('修改密码与恢复码',()=>emailForm('change',user))):mail&&!user.name.startsWith('u.')?button('绑定邮箱',()=>emailForm('bind',user)):null,local,button('退出登录',logout))
}
function questionSource(source){
 const s=source||{kind:'知语原创 · 情境题'}
 const label=s.year?[s.school,s.year+' 年',s.subject,'第 '+s.number+' 题'].join(' · '):[s.type,s.mode,s.field].filter(Boolean).join(' · ')
 return h('aside',{style:'border-left:3px solid #3871d3;padding:8px 12px;background:#f1f6ff;color:#234576;font-size:14px;margin:12px 0;line-height:1.6'},
  h('strong',{},'题目来源 · '+s.kind),label?h('div',{},label):null,
  s.url?h('a',{target:'_blank',rel:'noopener noreferrer',href:s.url},'查看学校原卷 ↗'):null,
  s.year?h('div',{},'解析由知语编写，非官方答案。'):null,
  s.year===2024?h('small',{},'若原卷受限，请在暨南大学研招网查找 2024 年 808 B 卷。'):null)
}
function papers(){
 render(heading('考研真题专项'),p('40 道练习，含 12 道原题节选和 28 道改编。原卷中的主观题配有自编选项。'),
  button('全部年份混练',()=>next(false,'all'),true),
  ...[[2019,8],[2020,7],[2021,7],[2024,18]].map(([year,n])=>button(year+' · '+(year===2024?'暨南大学 808':'中国海洋大学 964')+' · '+n+' 题',()=>next(false,year))),
  button('返回账户',()=>call('me',{catalog:true},home)))
}
function next(review,exam,curated=false){
 const back=button('返回账户',()=>call('me',{catalog:true},home))
 call('next',{review,exam,curated},q=>{
  render(heading(curated?'站长精选':review?'个性化复习':exam?'考研真题专项':'进阶练习'))
  if(!q.ticket){panel.append(p(q.next?'已完成到期复习。下一次在 '+date(q.next):'先完成一道进阶练习，生成你的复习计划。'),button('进阶练习',()=>next(false),true),back);return}
  panel.append(p('已练 '+q.studied+' / '+q.total+(exam||curated?'':' · 待复习 '+q.due)),questionSource(q.source),h('h3',{style:'white-space:pre-line'},q.prompt))
  for(const choice of q.options)panel.append(button(choice,()=>call('answer',{ticket:q.ticket,choice},a=>{
   render(heading(a.correct?'回答正确':'再想一想'),questionSource(a.source||q.source),p('你的选择 · '+choice),p('正确答案 · '+a.answer),p(a.reason),
    h('a',{href:'#/e/'+a.id,onclick:e=>{if(embedded){e.preventDefault();tell('term',{id:a.id})}box.close()}},'查阅「'+a.term+'」及文献'),p('下次复习 · '+date(a.due)),button('继续',()=>next(review,exam,curated),true),exam?button('选择年份',papers):null,back)
  })))
  if(exam)panel.append(button('选择年份',papers))
  panel.append(back)
 })
}
box.addEventListener('close',()=>{render();tell('close')})
if(embedded){
 window.addEventListener('message',e=>{
  if(e.origin!==host||e.source!==window.parent)return
  if(e.data?.type==='open')open()
  if(e.data?.type==='quota'&&['review','quiz','compare'].includes(e.data.kind)){
   const id=e.data.id
   quota(e.data.kind,e.data.ids).then(value=>tell('quota-result',{id,value})).catch(()=>tell('quota-result',{id,failed:true}))
  }
  if(e.data?.type==='learning'){
   const {id,payload}=e.data
   learning(payload).then(value=>tell('quota-result',{id,value})).catch(()=>tell('quota-result',{id,failed:true}))
  }
  if(e.data?.type==='can-logout'&&pendingLogout)finishLogout(e.data.ok)
  if(e.data?.type==='dismiss')box.close()
  if(e.data?.type==='visit')fetch('/api/me',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json','X-Study-Panel':'1'},body:JSON.stringify({visit:true,first:e.data.first===true})}).then(r=>{if(r.ok)tell('counted')}).catch(()=>{})
 })
 tell('ready')
 tell('account',{signed:!!token})
 if(token)syncAccess()
}else{

// Only send counts, never the local marker or an identifier.
const visit={}
let mark=''
if(cloud){
 const footer=h('footer')
 box.append(footer)
 try{
  const key='zhiyu-visit-day'
  mark=new Date(Date.now()+8*3600000).toISOString().slice(0,10)
  const optedOut=localStorage.getItem('zhiyu-no-stats')==='yes'
  if(!optedOut&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl){
   visit.visit=true
   visit.first=localStorage.getItem(key)!==mark
  }
  if(navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl){
   const toggle=h('button',{class:'lightBtn',type:'button',onclick:()=>{
    const off=localStorage.getItem('zhiyu-no-stats')!=='yes'
    localStorage.setItem('zhiyu-no-stats',off?'yes':'no')
    toggle.textContent=off?'已关闭访问统计 · 恢复':'关闭访问统计'
   }},optedOut?'已关闭访问统计 · 恢复':'关闭访问统计')
   footer.append(h('div',{},'按日统计打开次数与估算访客数，不影响账户学习记录同步。',toggle))
  }
 }catch{}
}
call('me',visit,u=>{
 label.textContent=u.name?'账户':'登录'
 if(visit.visit)try{localStorage.setItem('zhiyu-visit-day',mark)}catch{}
})

}
