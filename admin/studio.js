const $=id=>document.getElementById(id)
const labels={draft:'草稿',live:'已发布',off:'已下架'}
const element=(tag,text,cls='')=>{const node=document.createElement(tag);node.className=cls;node.textContent=text;return node}
const button=(text,fn,cls)=>{const node=element('button',text,cls);node.type='button';node.onclick=fn;return node}
export function questionStudio(api,reload){
 const form=$('composeForm'),preview=$('inspect'),list=$('itemList'),lib=$('library'),msg=$('itemMsg')
 const fields=['stem','right','wrong1','wrong2','why']
 let start=0,serial=0,terms=new Map(),dirty=false,editing=null,busy=false
 function close(){
  form.reset();form.hidden=preview.hidden=true
  preview.replaceChildren();editing=null;dirty=false
 }
 function reset(){
  serial++;busy=false;close();lib.open=false;start=0
  $('locate').reset();$('concepts').replaceChildren();terms.clear()
  for(const id of ['inventory','itemList','itemPage','itemMsg','itemTitle'])$(id).replaceChildren()
  for(const node of $('studio').querySelectorAll('button,input,textarea,select'))node.disabled=false
 }
 async function run(task){
  if(busy)return
  const id=serial
  busy=true;msg.textContent='处理中…'
  const nodes=[...$('studio').querySelectorAll('button:not(:disabled),input,textarea,select')]
  for(const node of nodes)node.disabled=true
  try{await task()}
  catch(e){if(id===serial)msg.textContent=e.message}
  finally{
   if(id===serial){
    busy=false
    for(const node of nodes)if(!['beforeItems','afterItems'].includes(node.id))node.disabled=false
    $('beforeItems').disabled=start===0
    $('afterItems').disabled=list.dataset.more!=='true'
   }
  }
 }
 const send=payload=>api('studio',payload)
 async function refresh(){
  const r=await send({action:'list',query:$('findItem').value,state:$('itemState').value,start,terms:!terms.size})
  if(r.terms){
   terms=new Map(r.terms.map(([id,name])=>[name+' · '+id,id]))
   $('concepts').replaceChildren(...Array.from(terms.keys(),key=>new Option(key,key)))
  }
  if(!r.items.length&&start){start-=10;return refresh()}
  $('inventory').textContent=Object.entries(labels).map(([k,v])=>v+' '+(r.totals.find(t=>t.state===k)?.n||0)).join('　')
  list.replaceChildren()
  for(const item of r.items){
   const row=element('div','','row item')
   row.append(element('span',labels[item.state],'status '+item.state),
    button('#'+item.id+'　'+item.prompt.slice(0,90)+(item.prompt.length>90?'…':''),()=>openItem(item.id)))
   list.append(row)
  }
  if(!r.items.length)list.textContent='暂无匹配题目'
  list.dataset.more=String(r.more)
  $('itemPage').textContent='第 '+(start/10+1)+' 页'
  msg.textContent=''
 }
 function search(){start=0;run(refresh)}
 lib.ontoggle=()=>{if(lib.open)search()}
 $('locate').onsubmit=e=>{e.preventDefault();search()}
 $('itemState').onchange=search
 $('beforeItems').onclick=()=>{start=Math.max(0,start-10);run(refresh)}
 $('afterItems').onclick=()=>{start+=10;run(refresh)}
 function discard(){return !dirty||confirm('放弃尚未保存的修改？')}
 function edit(item){
  close();editing=item
  $('itemTitle').textContent=item?'编辑题目 #'+item.id:'新建单选题'
  if(item){
   const row=item.row
   $('concept').value=Array.from(terms).find(([,id])=>id===row[6])?.[0]||''
   fields.forEach((id,i)=>$(id).value=row[i+1])
   $('citation').value=row[7]?.kind||''
  }
  form.hidden=false;msg.textContent=''
  form.scrollIntoView({block:'nearest'})
 }
 $('compose').onclick=()=>{if(discard())run(async()=>{if(!terms.size)await refresh();edit(null)})}
 form.oninput=()=>{dirty=true}
 $('cancelEdit').onclick=()=>{if(discard()){close();msg.textContent=''}}
 function inspect(item){
  close()
  const [term,prompt,right,a,b,why,,source]=item.row
  const live=item.state==='live'
  preview.hidden=false
  const controls=element('div','','row')
  controls.append(button(live?'下架题目':'确认发布',()=>change(item,live?'withdraw':'publish'),live?'danger':'main'))
  if(!live)controls.append(button('编辑',()=>edit(item)))
  controls.append(button('关闭',close))
  preview.append(element('h3',labels[item.state]+' · #'+item.id+' · '+term),
   element('p',prompt),element('p','来源　'+(source?.kind||'此前导入，未标注出处')),
   element('p','正确答案　'+right,'solution'),element('p','干扰项　'+a+' / '+b),
   element('p','解析　'+why),controls)
  preview.scrollIntoView({block:'nearest'})
 }
 function openItem(id){
  if(discard())run(async()=>{const item=await send({action:'read',id});inspect(item);msg.textContent=''})
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const concept=$('concept').value.trim()
  const id=terms.get(concept)||Array.from(terms).find(([k])=>k.split(' · ')[0]===concept)?.[1]
  if(!id){msg.textContent='请从列表选择关联知识点';return}
  const row=[concept,...fields.map(k=>$(k).value.trim()),id],source=$('citation').value.trim()
  run(async()=>{
   const saved=await send({action:'save',id:editing?.id,revision:editing?.revision,row,source})
   row[0]=Array.from(terms).find(([,key])=>key===id)[0].slice(0,-id.length-3)
   inspect({...saved,row:[...row,{kind:source}]})
   await refresh()
   msg.textContent='已保存为草稿，请核对答案和出处后发布。'
  })
 }
 function change(item,action){
  if(!confirm(action==='publish'?'确认发布给会员？':'确认下架？正在作答的会员需要重新取题。'))return
  run(async()=>{
   const saved=await send({action,id:item.id,revision:item.revision})
   inspect({...saved,row:item.row})
   await refresh()
   msg.textContent='题目'+labels[saved.state]
   await reload()
  })
 }
 return {reset,refresh:()=>run(refresh)}
}
