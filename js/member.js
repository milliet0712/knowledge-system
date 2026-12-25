import {h} from './ui.js'
const label=h('button',{class:'icon-btn',onclick:open},'登录')
document.querySelector('.top-actions').prepend(label)
const panel=h('div'),notice=h('p',{role:'alert'})
const box=h('dialog',{class:'membership'},h('button',{class:'lightBtn',style:'float:right',onclick:()=>box.close()},'关闭'),panel,notice)
document.body.append(box)
const p=s=>h('p',{},s),heading=s=>h('h2',{},s)
const button=(s,fn,primary=false)=>h('button',{type:'button',class:primary?'go':'lightBtn',onclick:fn},s)
const date=ms=>new Date(ms).toLocaleString('zh-CN')
const cloud=document.body.dataset.cloud==='free'
function registered(user){
 if(!user.key)return home(user)
 label.textContent='账户'
 const code=h('input',{class:'input',readonly:true,value:user.key,'aria-label':'专属登录码',onclick:e=>e.target.select()})
 panel.replaceChildren(heading('请保存登录码'),p('用户名 · '+user.name),p('只显示一次。换设备登录时需要用户名和登录码，遗失后暂时无法找回。请保存到密码管理器，切勿转发。'),code,
 button('复制登录码',async()=>{try{await navigator.clipboard.writeText(user.key);notice.textContent='已复制，请妥善保存'}catch{code.select();notice.textContent='请手动复制'}}),
 button('已保存，进入账户',()=>{notice.textContent='';home({name:user.name,until:0})},true))
}
let active=false
async function call(path,body,done){
 if(active)return
 active=true
 notice.textContent='正在加载…'
 try{
  const r=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  const data=await r.json()
  if(!r.ok){if(r.status===401)home({});notice.textContent=data.error;return}
  notice.textContent=''
  done(data)
 }catch{notice.textContent='连接失败，请检查网络后重试。'}
 finally{active=false}
}
function open(){
 if(active)return
 panel.replaceChildren()
 box.showModal()
 call('me',{},home)
}
async function checkout(){
 if(!confirm('确认生成微信支付二维码？支付 ¥12.90 后增加 30 天会员，不自动续费。'))return
 const {default:qr}=await import('/js/qr.js')
 call('wx/create',{},order=>{
  const image=qr(0,'M');image.addData(order.code);image.make()
  const status=p('扫码后请点击下方按钮查询，付款后请勿重复支付。')
  panel.replaceChildren(heading('微信扫码 · ¥12.90'),p('知语会员 30 天 · 不自动续费'),
   h('img',{alt:'微信支付二维码',src:image.createDataURL(6),style:'max-width:100%'}),p('有效至 '+date(order.expiry)),p('订单号 '+order.id),status,
   button('查询支付结果',()=>call('wx/status',{id:order.id},r=>{
    if(r.paid){setTimeout(()=>call('me',{},home),0);return}
    status.textContent=r.expiry<Date.now()?'二维码已过期。如已付款请勿重复支付，请凭订单号联系站长。':'暂未收到付款确认，请稍后再查。'
   }),true),button('返回账户',()=>call('me',{},home)))
 })
}
let mail=false,wx=false
function emailForm(mode,owner){
 notice.textContent=''
 const reg=mode==='register',reset=mode==='reset',bind=mode==='bind'
 const email=h('input',{class:'input',type:'email',required:true,autocomplete:'email',placeholder:'邮箱地址'})
 const password=h('input',{class:'input',type:'password',required:true,minlength:reg?12:1,maxlength:128,autocomplete:reg?'new-password':'current-password',placeholder:reg?'至少 12 位':'输入密码'})
 const title=({register:'邮箱注册',login:'邮箱登录',reset:'找回密码',bind:'绑定已验证邮箱'})[mode]
 panel.replaceChildren(heading(title),p('使用 Google Firebase 验证邮箱和管理密码。请勿使用其他网站的密码。'),
  h('form',{onsubmit:e=>{
   e.preventDefault()
   call('email/'+mode,{email:email.value,password:password.value},r=>{
    if(!r.message){home(r);return}
    if(owner)home({...owner,bound:bind&&r.message.startsWith('绑定完成')})
    else emailForm('login')
    notice.textContent=r.message
   })
  }},h('label',{},'邮箱',email),reset?null:h('label',{},'密码',password),h('button',{class:'go',type:'submit'},reset?'发送重置链接':title),
  mode==='login'?button('忘记密码',()=>emailForm('reset')):null,
  !reg&&!reset?button('注册新邮箱',()=>emailForm('register',owner)):null,
  button('返回',()=>home(owner||{}))),
  p(owner?'先注册并验证邮箱，再在原账户中选择绑定。':'已有登录码？请先用登录码进入原账户，再绑定邮箱，避免建立两个账号。'))
}
function home(user){
 if(user.emailEnabled)mail=true
 if(user.wx)wx=true
 label.textContent=user.name?'账户':'登录'
 const perks=p('百科、参考文献和专题自测免费。会员可用进阶情境题和个性化复习，¥12.90 / 30 天。')
 const local=p('会员练习随账户保存。普通笔记、收藏与基础复习仅保存在当前浏览器，共用设备时请留意。')
 if(!user.name){
  function form(reg){
   notice.textContent=''
   const name=h('input',{class:'input',required:true,autocomplete:'username',placeholder:'3–32 位英文、数字、_ 或 -'})
   const pass=h('input',{class:'input',type:'password',autocomplete:reg?'new-password':'current-password',required:true,minlength:12,maxlength:128,placeholder:cloud?'注册时生成的 40 位登录码':'12–128 位'})
   panel.replaceChildren(heading(reg?'创建账户':'登录知语'),perks,
    h('form',{onsubmit:e=>{e.preventDefault();call(reg?'register':'login',{name:name.value.trim(),password:pass.value},registered)}},
     h('label',{},'用户名',name),cloud&&reg?p('注册后自动生成专属登录码，请保存。无需填写邮箱或银行卡。'):h('label',{},cloud?'登录码':'密码',pass),h('button',{class:'go',type:'submit'},reg?'注册并登录':'登录'),
     button(reg?'已有账户，登录':'免费注册',()=>form(!reg))),mail?button(reg?'邮箱注册':'邮箱登录',()=>emailForm(reg?'register':'login')):null,local)
  }
  return form(false)
 }
 const paid=user.until>Date.now()
 panel.replaceChildren(heading(user.name),p(paid?'会员有效至 '+date(user.until):user.until?'会员已到期':'免费账户'),perks,
 ...(paid?[button('进阶练习',()=>next(false),true),button('个性化复习',()=>next(true))]:wx?[]:[p('暂未开放在线支付。测试期间由管理员为账户开通会员。')]),
 wx?button(paid?'微信续期 30 天':'微信开通 30 天',checkout,true):null,mail&&!user.bound&&!user.name.startsWith('u.')?button('绑定邮箱',()=>emailForm('bind',user)):null,local,button('退出登录',()=>call('logout',{},home)))
}
function next(review){
 const back=button('返回账户',()=>call('me',{},home))
 call('next',{review},q=>{
  panel.replaceChildren(heading(review?'个性化复习':'进阶练习'))
  if(!q.ticket){panel.append(p(q.next?'已完成到期复习。下一次在 '+date(q.next):'先完成一道进阶练习，生成你的复习计划。'),button('进阶练习',()=>next(false),true),back);return}
  panel.append(p('已练 '+q.studied+' / '+q.total+' · 待复习 '+q.due),h('h3',{},q.prompt))
  for(const choice of q.options)panel.append(button(choice,()=>call('answer',{ticket:q.ticket,choice},a=>{
   panel.replaceChildren(heading(a.correct?'回答正确':'再想一想'),p('你的选择 · '+choice),p('正确答案 · '+a.answer),p(a.reason),
    h('a',{href:'#/e/'+a.id,onclick:()=>box.close()},'查阅「'+a.term+'」及文献'),p('下次复习 · '+date(a.due)),button('继续',()=>next(review),true),back)
  })))
  panel.append(back)
 })
}
box.addEventListener('close',()=>panel.replaceChildren())
call('me',{},u=>{label.textContent=u.name?'账户':'登录'})
