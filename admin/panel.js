import {questionStudio} from './studio.js?v=19'
const $=id=>document.getElementById(id)
const el=(tag,text,cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n}
let key='',offset=0,timer,epoch=0,working=false
const studio=questionStudio(api,load)
function lock(){
 studio.reset()
 appsSerial++;appStart=0;$('appFilter').selectedIndex=0
 $('ending').checked=$('paid').checked=false
 queueStart=0;queueRequest++;$('queueState').selectedIndex=0
 clearCodes();clearTimeout(timer);key='';epoch++;offset=0
 for(const id of ['appList','appStats','appMessage','appPage','emailStatus','queue','queueMsg','queueCount','queuePage','stats','people','logs','msg','count','trend','issued','totals'])$(id).replaceChildren()
 $('bank').value=$('key').value=$('filter').value=''
 $('board').hidden=$('leave').hidden=true
 $('gate').hidden=false
}
$('leave').onclick=lock
window.addEventListener('pagehide',lock)
async function api(route,data){
 const id=epoch
 clearTimeout(timer);timer=setTimeout(lock,600000)
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),18000)
 let r,obj
 try{
 r=await fetch('/api/admin/'+route,{signal:controller.signal,method:'POST',headers:{'Content-Type':'application/json','X-Admin-Key':key},body:JSON.stringify(data)})
 obj=await r.json()
 }catch{throw Error('连接中断，请重试。若已提交更改，请先刷新核对。')}
 finally{clearTimeout(timeout)}
 if(id!==epoch)throw Error('后台已锁定')
 if(!r.ok){if(r.status===401)lock();throw Error(obj.error)}
 return obj
}
async function load(change){
 if(working)return
 working=true
 $('msg').textContent='处理中…'
 try{
  if(change)await api('change',change)
  const d=await api('members',{filter:$('filter').value,paid:$('paid').checked,ending:$('ending').checked,offset})
  $('gate').hidden=true
  $('leave').hidden=$('board').hidden=false
  $('count').textContent='当前共 '+(d.bankSize??500)+' 题 · 含 40 道考研专项题、'+d.extra+' 道私有题'
  $('emailStatus').textContent=d.emailConfigured?'已设置 Firebase 密钥。实际收发邮件请在前台验证。':'尚未配置 Firebase，当前可以通过用户名和登录码使用会员服务。'
  renderSummary(d)
  loadApps()
  loadQueue()
  $('people').replaceChildren()
  if(!d.members.length)$('people').append(el('p','暂无匹配用户'))
  for(const {name,until} of d.members){
   const row=el('div','','item row spread'),who=el('div',name),buttons=el('div','','row')
   who.append(el('small',until?(until>Date.now()?'有效至 ':'已过期 ')+new Date(until).toLocaleString('zh-CN'):'免费账户'))
   for(const [action,title] of [['grant',until>Date.now()?'续期 30 天':'开通 30 天'],['revoke','取消会员']]){
    if(action==='revoke'&&until<=Date.now())continue
    const button=el('button',title,action==='grant'?'main':'danger')
    button.onclick=()=>{if(confirm('确认给账户「'+name+'」'+title+'？'))load({name,action,until})}
    buttons.append(button)
   }
   row.append(who,buttons);$('people').append(row)
  }
  $('logs').replaceChildren(...d.logs.map(x=>el('p',new Date(x.stamp).toLocaleString('zh-CN')+' · '+x.name+' · '+({approval:'审核通过 · 增加 30 天',grant:'增加 30 天',revoke:'取消会员',code7:'兑换 7 天体验',code30:'兑换 30 天会员'}[x.action]||x.action))))
  if(!d.logs.length)$('logs').textContent='暂无操作'
  $('prev').disabled=!offset;$('next').disabled=!d.more;$('page').textContent='第 '+(offset/20+1)+' 页'
  $('msg').textContent=change?'会员状态已更新':''
 }catch(e){$('msg').textContent=e.message}
 finally{working=false}
}
$('login').onsubmit=e=>{e.preventDefault();key=$('key').value.trim();$('key').value='';load()}
$('search').onsubmit=e=>{e.preventDefault();offset=0;load()}
$('prev').onclick=()=>{offset-=20;load()}
$('next').onclick=()=>{offset+=20;load()}

$('upload').onsubmit=async e=>{
 e.preventDefault()
 const file=$('bank').files[0]
 if(!file||file.size>128000)return $('msg').textContent='请选择 128 KB 以内的题库'
 try{
  const rows=JSON.parse(await file.text())
  if(!Array.isArray(rows))throw Error('请选择正确的题库')
  if(!confirm('导入 '+rows.length+' 道题，重复题干将被跳过？'))return
  const result=await api('import',{rows})
  $('bank').value=''
  await load()
  studio.refresh()
  alert('新增 '+result.added+' 题')
 }catch(e){alert(e.message)}
}

function clearCodes(){
 $('codes').value=''
 $('fresh').hidden=true
 $('copy').textContent='复制全部'
}
$('clear').onclick=clearCodes
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('codes').value);$('copy').textContent='已复制'}
 catch{$('codes').select();$('copy').textContent='请手动复制选中内容'}
}
$('refresh').onclick=()=>load()
$('generate').onsubmit=async e=>{
 e.preventDefault()
 const button=e.currentTarget.querySelector('button')
 if(button.disabled)return
 if($('codes').value&&!confirm('上批兑换码将无法再次查看，已保存了吗？'))return
 button.disabled=true
 try{
  const days=Number($('days').value)
  const {codes,expiry}=await api('issue',{days,count:Number($('quantity').value)})
  clearCodes()
  $('codes').value=codes.join('\n')
  $('codes').rows=Math.min(codes.length,8)
  $('expiry').textContent=days+' 天 · 请在 '+new Date(expiry).toLocaleString('zh-CN')+' 前兑换。完整码只展示本次，请立即复制保存。'
  $('fresh').hidden=false
  await load()
 }catch(e){alert(e.message)}finally{button.disabled=false}
}
function renderSummary(d){
 const {week,codes,totals,now}=d.growth
 const last=week[week.length-1]
 const ratio=r=>r.attempts?Math.round(100*r.correct/r.attempts)+'%':'—'
 const cards=[['今日访客（估算）',last.browsers],['今日打开',last.visits],['今日注册',last.signups],['今日兑换',last.redeemed],['累计注册',d.total],['有效会员（含体验）',d.paid],['今日进阶答题',last.attempts],['今日正确率',ratio(last)]]
 $('stats').replaceChildren(...cards.map(([title,value])=>{
  const card=el('div','')
  card.append(el('small',title),el('strong',value||0))
  return card
 }))
 const max=Math.max(1,...week.map(r=>r.browsers||0))
 const table=el('table',''),head=table.createTHead().insertRow(),body=table.createTBody()
 for(const title of ['日期','访客','打开','注册','兑换','进阶答题','正确率'])head.append(el('th',title))
 for(const r of week.slice().reverse()){
  const row=body.insertRow()
  const values=[r.d.slice(5),r.browsers,r.visits,r.signups,r.redeemed,r.attempts,ratio(r)]
  values.forEach((v,i)=>{
   const cell=row.insertCell()
   cell.textContent=v??'—'
   if(i===1&&v){cell.className='bar';cell.style.setProperty('--size',100*v/max+'%')}
  })
 }
 $('trend').replaceChildren(table)
 $('totals').textContent='累计生成 '+totals.issued+' 个 · 可用 '+totals.available+' 个 · 已兑换 '+totals.used+' 个'
 $('issued').replaceChildren(...codes.map(c=>{
  const row=el('div','','row spread item')
  const label=el('div',c.days+' 天 · 尾号 '+c.suffix)
  const status=c.used?'已兑换 · '+c.owner:c.revoked?'已作废':c.expiry<=now?'已过期':'可用'
  label.append(el('small',status+' · '+new Date(c.used||c.revoked||c.expiry).toLocaleString('zh-CN')+(status==='可用'?' 到期':'')))
  row.append(label)
  if(status==='可用'){
   const cancel=el('button','作废','danger')
   cancel.onclick=async()=>{
    if(!confirm('作废尾号 '+c.suffix+' 的兑换码？此操作无法撤销。'))return
    try{await api('revoke-code',{id:c.id});const field=$('codes')
     field.value=field.value.split('\n').filter(code=>!code.endsWith(c.suffix)).join('\n')
     if(!field.value)clearCodes()
     await load()}catch(e){alert(e.message)}
   }
   row.append(cancel)
  }
  return row
 }))
}

let queueStart=0,queueRequest=0
async function loadQueue(){
 const serial=++queueRequest,state=$('queueState').value
 $('queueMsg').textContent='正在读取…'
 $('queue').replaceChildren()
 $('older').disabled=$('newer').disabled=true
 try{
  const data=await api('feedback',{state,offset:queueStart})
  if(serial!==queueRequest)return
  if(!data.items.length&&queueStart){queueStart-=10;return loadQueue()}
  $('queueCount').textContent=Array.from($('queueState').options,o=>o.value+' '+(data.counts.find(x=>x.state===o.value)?.n||0)).join(' · ')
  $('queueMsg').textContent=data.items.length?'':'暂无此类反馈'
  $('queuePage').textContent='第 '+(queueStart/10+1)+' 页'
  $('older').disabled=!queueStart
  $('newer').disabled=!data.more
  for(const item of data.items){
   const card=el('article','','item')
   const link=el('a',item.title+' ↗')
   link.href='https://milliet0712.github.io/knowledge-system/#/e/'+encodeURIComponent(item.entry)
   link.target='_blank';link.rel='noopener noreferrer'
   const heading=el('div','','row spread')
   heading.append(link,el('small','#'+item.id+' · '+item.kind+' · '+new Date(item.created).toLocaleString('zh-CN')))
   card.append(heading,el('p',item.note))
   if(item.source)card.append(el('p','参考来源　'+item.source))
   const row=el('div','','row')
   for(const option of $('queueState').options){
    const next=option.value
    if(next===state)continue
    const button=el('button',next==='待审核'?'重新审核':'标为'+next)
    button.onclick=async()=>{
     if(!confirm('将反馈 #'+item.id+' 标记为「'+next+'」？'))return
     button.disabled=true
     try{
      await api('feedback',{action:'change',id:item.id,revision:item.revision,state:next})
      if(key)loadQueue()
     }catch(e){if(serial===queueRequest){button.disabled=false;$('queueMsg').textContent=e.message}}
    }
    row.append(button)
   }
   card.append(row);$('queue').append(card)
  }
 }catch(e){if(serial===queueRequest)$('queueMsg').textContent=e.message}
}
$('queueState').onchange=$('reloadQueue').onclick=()=>{queueStart=0;loadQueue()}
$('older').onclick=()=>{queueStart-=10;loadQueue()}
$('newer').onclick=()=>{queueStart+=10;loadQueue()}

let appsSerial=0,appStart=0
const appState={pending:'待审核',approved:'已通过',declined:'未通过',cancelled:'已撤回'}
async function loadApps(){
 const serial=++appsSerial
 const status=$('appFilter').value,host=$('appList'),message=$('appMessage')
 message.textContent='正在读取申请…';host.replaceChildren()
 $('appPrev').disabled=$('appNext').disabled=true
 try{
  const data=await api('applications',{action:'list',status,start:appStart})
  if(serial!==appsSerial)return
  if(!data.items.length&&appStart){appStart-=10;return loadApps()}
  const rate=data.submitted?Math.round(data.approved/data.submitted*1000)/10+'%':'—'
  const metrics=[['待审核',data.pending],['7 天内到期',data.ending],['近 30 天申请',data.submitted],['其中通过',data.approved],['其中续费通过',data.renewed],['申请通过率',rate]]
  $('appStats').replaceChildren(...metrics.map(([label,value])=>{
   const tile=el('div','');tile.append(el('small',label),el('strong',String(value)));return tile
  }))
  message.textContent=data.items.length?'':'暂无'+appState[status]+'的申请'
  $('appPage').textContent='第 '+(1+appStart/10)+' 页'
  $('appPrev').disabled=!appStart;$('appNext').disabled=!data.more
  for(const item of data.items){
   const card=el('article','')
   const expires=item.until?new Date(item.until).toLocaleString('zh-CN'):'无'
   card.append(el('b','#'+item.id+' · '+item.name+' · '+(item.renewal?'续费':'开通')+' · ¥9.90 / 30 天'),
    el('small','申请于 '+new Date(item.created).toLocaleString('zh-CN')+' · 当前到期时间 '+expires))
   if(item.status==='pending'){
    const input=el('textarea','')
    input.placeholder='回复申请人（选填，最多 160 字）。请勿索取密码、验证码或登录码。'
    input.maxLength=160;input.setAttribute('aria-label','回复申请 #'+item.id)
    const row=el('div','','row')
    for(const [action,title] of [['approve','通过并增加 30 天'],['decline','不通过']]){
     const button=el('button',title,action==='approve'?'main':'danger')
     button.onclick=async()=>{
      const effect=action==='approve'?'会员有效期将增加 30 天，不会自动收款。':'会员有效期不变。'
      if(!confirm('确认对「'+item.name+'」的申请 #'+item.id+' 执行「'+title+'」？'+effect))return
      for(const node of row.children)node.disabled=true
      try{
       await api('applications',{id:item.id,action,until:item.until,note:input.value})
       if(serial===appsSerial)await load()
      }catch(e){
       if(serial===appsSerial){message.textContent=e.message;for(const node of row.children)node.disabled=false}
      }
     }
     row.append(button)
    }
    card.append(input,row)
   }else card.append(el('p',appState[item.status]+' · '+new Date(item.decided).toLocaleString('zh-CN')+(item.note?' · '+item.note:'')))
   host.append(card)
  }
 }catch(e){if(serial===appsSerial)message.textContent=e.message}
}
$('appFilter').onchange=$('refreshApps').onclick=()=>{appStart=0;loadApps()}
$('appPrev').onclick=()=>{appStart=Math.max(0,appStart-10);loadApps()}
$('appNext').onclick=()=>{appStart+=10;loadApps()}
$('showEnding').onclick=()=>{
 $('ending').checked=true;$('paid').checked=false;$('filter').value='';offset=0
 load();$('search').scrollIntoView({block:'start'})
}
