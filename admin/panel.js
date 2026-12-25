const $=id=>document.getElementById(id)
const el=(tag,text,cls='')=>{const n=document.createElement(tag);n.textContent=text;n.className=cls;return n}
let key='',offset=0,timer,epoch=0,working=false
function lock(){
 clearTimeout(timer);key='';epoch++;offset=0
 for(const id of ['stats','people','logs','msg','count'])$(id).replaceChildren()
 $('bank').value=$('key').value=$('filter').value=''
 $('board').hidden=$('leave').hidden=true
 $('gate').hidden=false
}
$('leave').onclick=lock
window.addEventListener('pagehide',lock)
async function api(route,data){
 const id=epoch
 clearTimeout(timer);timer=setTimeout(lock,600000)
 const r=await fetch('/api/admin/'+route,{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Key':key},body:JSON.stringify(data)})
 const obj=await r.json()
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
  const d=await api('members',{filter:$('filter').value,paid:$('paid').checked,offset})
  $('gate').hidden=true
  $('leave').hidden=$('board').hidden=false
  $('count').textContent='当前共 '+(12+d.extra)+' 题 · 含 '+d.extra+' 道私有题'
  $('stats').replaceChildren('注册账户',el('strong',d.total),'有效会员',el('strong',d.paid),'非会员',el('strong',d.total-d.paid))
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
  $('logs').replaceChildren(...d.logs.map(x=>el('p',new Date(x.stamp).toLocaleString('zh-CN')+' · '+x.name+' · '+(x.action==='grant'?'增加 30 天':'取消会员'))))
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
  alert('新增 '+result.added+' 题')
 }catch(e){alert(e.message)}
}
