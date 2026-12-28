import {recordAttempt} from './progress.js'
import {h} from './ui.js'
import {questions,fields} from './past-data.js'
import {meter,consume,promptFor} from './access.js'

const box=(cls,...kids)=>h('div',{class:cls},...kids)
const row=(...kids)=>box('actions',...kids)
const note=text=>h('p',{class:'subtle'},text)
const link=(text,href,cls='lightBtn')=>h('a',{href,class:cls},text)
const button=(text,onclick,cls='lightBtn')=>h('button',{class:cls,onclick},text)
const unique=(set,key)=>[...new Set(set.map(x=>x.paper[key]))]
const cn=questions.filter(x=>!x.paper.extension),tw=questions.filter(x=>x.paper.extension)
const base='#/quiz?past='
const key='zhiyu-past-progress-v1'
export function pastIntro(){
 return box('card pastIntro',box('',h('h2',{},'历年考研真题'),note(cn.length+' 条大陆考研题目 · '+tw.length+' 条拓展练习 · 按分支、院校和年份选题')),link('真题自测',base+'cn','go'))
}
function source(q){
 const {school,year,subject,url,extension}=q.paper
 const page={侨15:22,侨16:16}[q.code]
 return box('pastSource',h('span',{},school+' · '+year+' 年'+(extension?'（'+(Number(year)-1911)+' 学年度）':'')+' · '+subject+' · 题号 '+q.num),
 h('a',{href:url+(page?'#page='+page:''),target:'_blank',rel:'noopener noreferrer',class:'txtLink'},'校方原卷 ↗'))
}
export function answerGuide(q,{guides,locations,works,hints}){
 const [keys,analysis,first,second,caveat]=guides[q.id]
 const bibliography=keys.map(k=>{
  const [id,section,pdfPage]=locations[k]
  const [title,url]=works[id]
  const catalog=['h1','dd','y5','wa','w2','sx'].includes(id)
  const label=pdfPage?'教材 PDF（约 153 MB）':catalog?'查阅目录':'查看资料'
  return h('li',{},h('span',{},title),section?box('pastLocation',section):null,
   h('a',{href:url+(pdfPage?'#page='+pdfPage:''),class:'txtLink',target:'_blank',rel:'noopener noreferrer'},label+' ↗'))
 })
 return h('section',{class:'pastGuide','aria-label':'参考答案与依据'},
  h('h3',{},'参考答案'),note('知语 · AI 辅助编写。未采用院校标准答案或官方评分细则。'),
  h('p',{},hints[q.id]),h('p',{},analysis),
  caveat?box('pastCaveat',h('strong',{},'分析口径'),h('p',{},caveat)):null,
  h('h3',{},'建议采分点'),note('勾选自己答到的内容，再决定是否需要重练。'),
  ...[first,second].map(point=>h('label',{class:'pastCheck'},h('input',{type:'checkbox'}),point)),
  h('h3',{},'理论依据与参考文献'),
  note('以下资料供核对概念与分析方法。例句分析由知语整理。部分链接仅提供目录，可按书名和章节查阅。'),
  h('ol',{},...bibliography))
}
function sample(pool){
 const a=pool.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a.slice(0,5)
}
function select(title,options,onchange){
 return h('select',{'aria-label':title,onchange,class:'input'},h('option',{value:''},title),...options.map(v=>h('option',{value:v},v)))
}
export function pastMarks(){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
export function past(root,params){
 const ext=params.get('past')==='tw',pool=ext?tw:cn,url=base+(ext?'tw':'cn')
 const branch=params.get('branch'),set=pool.filter(q=>q.branch===branch)
 const panel=box('pastPanel')
 root.append(panel)
 const marks=pastMarks()
 const tabs=()=>row(link('大陆考研 · '+cn.length,base+'cn',ext?'lightBtn':'go'),link('台湾高校拓展 · '+tw.length,base+'tw',ext?'go':'lightBtn'))
 const info=note('按校方原卷题号整理，题干有节选或转述。参考答案由知语借助 AI 编写，附自评建议与参考文献，原题全文、图表、语料和分值请查看原卷。若链接暂时打不开，可按院校、年份和科目在学校研招网查找。')
 const header=()=>[link('← 返回自测','#/quiz','txtLink'),h('h1',{},'真题自测'),tabs(),meter('quiz'),info]
 if(!set.length){
  const grid=box('pastGrid')
  for(const [id,title] of Object.entries(fields)){
   const group=pool.filter(q=>q.branch===id)
   if(!group.length)continue
   const todo=group.filter(q=>marks[q.id]==='again').length
   grid.append(h('a',{class:'pastBranch',href:url+'&branch='+encodeURIComponent(id)},h('strong',{},title),
    h('span',{},group.length+' 题 · '+unique(group,'school').length+' 所院校'+(todo?' · '+todo+' 待重练':''))))
  }
  panel.append(...header(),h('h2',{},'选择语言学分支'),note(unique(pool,'school').length+' 所院校 · '+unique(pool,'url').length+' 份试卷 · 相同考点按不同试卷题号分别收录'),grid)
  return
 }
 const list=box('pastList')
 const school=select('全部院校',unique(set,'school'),filter)
 const year=select('全部年份',unique(set,'year').sort().reverse(),filter)
 const search=h('input',{type:'search',class:'input',placeholder:'搜索题干或术语','aria-label':'搜索题干或术语',oninput:filter})
 const state=select('全部进度',['未作答','待重练','已掌握'],filter)
 if(params.has('again'))state.value='待重练'
 const status=q=>marks[q.id]==='again'?'待重练':marks[q.id]==='done'?'已掌握':'未作答'
 function filter(){
  const result=set.filter(q=>(!school.value||school.value===q.paper.school)&&(!year.value||year.value===q.paper.year)&&
   (!state.value||status(q)===state.value)&&q.prompt.toLowerCase().includes(search.value.trim().toLowerCase()))
   .sort((a,b)=>b.paper.year-a.paper.year)
  list.replaceChildren(row(h('strong',{},result.length+' 题'),result.length?button('随机练习 · '+Math.min(5,result.length)+' 题',()=>start(sample(result)),'go'):null,
   button('重置筛选',()=>{for(const el of [school,year,search,state])el.value='';filter()})))
  if(!result.length)list.append(note('没有符合条件的题目，请调整筛选。'))
  result.forEach(q=>list.append(h('article',{class:'card'},h('strong',{},q.prompt),source(q),
   row(button('练这道题',()=>start([q,...sample(result.filter(x=>x!==q)).slice(0,4)])),h('span',{class:'subtle'},status(q))))))
 }
 function browse(){
  panel.replaceChildren(link('← 全部分支',url,'txtLink'),h('h1',{},fields[branch]),meter('quiz'),info,
   note('每轮最多 5 题，首次联网查看要点计 1 轮，与随堂自测共用额度。仅提交本轮题号和额度核验信息，草稿与自评留在本浏览器。'),
   box('pastFilters',school,year,state,search),list)
  filter()
 }
 browse()
 function top(){panel.scrollIntoView({block:'start'})}
 function back(){browse();top()}
 function start(batch){
  let index=0,guide
  const missed=[]
  function render(){
   const q=batch[index]
   const card=box('card')
   panel.replaceChildren(button('← 返回选题',back),meter('quiz'),card)
   top()
   if(!q){
    card.append(h('h2',{},'本轮自评 · 掌握 '+(batch.length-missed.length)+' / '+batch.length),
     ...missed.map(x=>box('pastMiss',x.prompt,source(x))),row(button('继续选题',back,'go'),link('个人学习中心','#/center')))
    return
   }
   const answer=h('textarea',{class:'input',rows:5,placeholder:'写下思路，也可以在纸上作答。草稿不上传，切题后清空。','aria-label':'作答草稿'})
   const feedback=box('')
   const reveal=button('查看作答要点与出处',async()=>{
    if(reveal.disabled)return
    reveal.disabled=true
    if(!guide){
     feedback.replaceChildren(note('正在读取本轮解析…'))
     const result=await consume('quiz',batch.map(x=>x.id))
     if(!reveal.isConnected)return
     if(typeof result==='string'){
      feedback.replaceChildren(result==='limit'?promptFor('quiz'):note(result==='busy'?'取题较快，请稍后重试。':'暂时无法获取解析。请检查网络后重试，草稿还在，也可以先查看校方原卷。'))
      reveal.disabled=false
      return
     }
     guide=result
    }
    reveal.remove()
    feedback.replaceChildren(answerGuide(q,guide),row(button('待重练',()=>grade(false)),button('已掌握',()=>grade(true),'go')))
    feedback.scrollIntoView({block:'nearest'})
   },'go')
   function grade(done){
    recordAttempt('past')
    if(!done)missed.push(q)
    marks[q.id]=done?'done':'again'
    try{localStorage.setItem(key,JSON.stringify(marks))}catch{}
    index++
    render()
   }
   card.append(note(fields[q.branch]+' · 第 '+(index+1)+' / '+batch.length+' 题'),h('h2',{},q.prompt),source(q),answer,reveal,feedback)
  }
  render()
 }
}
