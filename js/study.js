import {recordAttempt,remember} from './progress.js'
import {learningCenter} from './center.js'
import {past,pastIntro} from './past.js'
import {signedIn,requireLogin,loginPanel,meter,promptFor,isMember,consume} from './access.js'
import {studyDate as today} from './limits.js'
import {h,toast} from './ui.js'
import {store,getEntry,relationsOf} from './store.js'
import {entryRow,href,resolveByName as find} from './common.js'
import {isFav} from './fav.js'
import {clean,extract,comparison,searchEntries,schedule} from './learn-core.js'

const div=(cl,...kids)=>h('div',{class:cl},...kids)
const link=(label,url,cl='lightBtn')=>h('a',{href:url,class:cl},label)
const btn=(label,fn,cl='lightBtn')=>h('button',{class:cl,onclick:fn},label)
const title=s=>h('h1',{},s),sub=s=>h('p',{class:'subtle'},s)
const heading=(s,...extra)=>div('sectionHead',h('h2',{},s),...extra)
const row=(...kids)=>div('actions',...kids)
const key='lingua-study-1'
let data={cards:{},notes:{},errors:[],days:{},material:[]}
try{Object.assign(data,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{toast('存储不可用，请导出学习记录','err')}}

const due=()=>store.entries.filter(e=>data.cards[e.id]?.due<=Date.now()).sort((a,b)=>data.cards[a.id].due-data.cards[b.id].due)
const byNames=names=>names.map(find).filter(Boolean)
const trio=['输入假说','输出假说','互动假说']
const compareURL=es=>'#/compare?ids='+es.map(e=>e.id).join(',')
const related=e=>relationsOf(e.id).flatMap(g=>g.items).filter(x=>x.other)
const english=e=>(e.aliases||[]).find(x=>/[a-zA-Z]/.test(x))
import {topics} from './topics.js'
function topicGrid(list){
 return div('tri',...list.map(({i,name,question,terms,group})=>{
  const es=byNames(terms), n=es.filter(e=>data.cards[e.id]?.count).length
  return h('a',{href:'#/study?topic='+i,class:'topic c'+i%3},div('stripe'),div('eyebrow',group),div('topicName',name),sub(question),
   h('progress',{max:es.length,value:n,'aria-label':name+'练习进度'}),row(div('subtle','已练 '+n+' / '+es.length),div('txtLink',n?'继续研读':'进入专题')))
 }))
}
export function catalog(root,params){
 const input=h('input',{type:'search',class:'input','aria-label':'搜索专题',placeholder:'搜索专题、问题或术语，例如 交际意愿、Krashen'})
 const tags=row(),out=div('topicResults')
 let group='全部'
 function draw(){
  const q=input.value.trim().toLowerCase()
  tags.replaceChildren(...['全部',...new Set(topics.map(t=>t.group))].map(g=>btn(g,()=>{group=g;draw()},group===g?'go':'lightBtn')))
  const list=topics.filter(t=>(group==='全部'||t.group===group)&&[t.name,t.question,t.task,...t.terms,...byNames(t.terms).flatMap(e=>e.aliases)].join(' ').toLowerCase().includes(q))
  out.replaceChildren(sub('共 '+list.length+' 个专题'),list.length?topicGrid(list):sub('试试其他关键词或切换至全部分类。'))
 }
 input.oninput=draw
 root.append(title('专题研读'),sub('每个专题从一个具体问题出发，读懂核心概念，再用任务和自测检验理解。'),input,tags,out)
 draw()
}
function stash(es){
 if(!requireLogin())return
 let count=0
 for(const e of es)if(!data.cards[e.id]){data.cards[e.id]={due:0,count:0};count++}
 save();toast(count?'新增 '+count+' 张复习卡':'已在复习计划中')
}
function saveFile(filename,content,type='text/plain'){
 const url=URL.createObjectURL(new Blob([content],{type})),a=h('a',{href:url,download:filename})
 a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
const studySource=e=>'知语 · https://milliet0712.github.io/knowledge-system/#/e/'+encodeURIComponent(e.id)
function exportDeck(es){
 if(!requireLogin())return
 const cell=x=>clean(x).replace(/[\r\n\t]+/g,' ').replace(/^[=+@-]/,"'$&")
 saveFile('知语-记忆卡.tsv',es.map(e=>[e.name,[e.aliases.join(' / '),e.summary,studySource(e)].join(' · ')].map(cell).join('\t')).join('\n'),'text/tab-separated-values')
}
async function share(){
 try{await navigator.clipboard.writeText(location.href);toast('链接已复制')}catch{prompt('复制下方链接',location.href)}
}
function art(){
 const box=div('illustration')
 box.setAttribute('aria-hidden','true')
 box.innerHTML=`<svg viewBox="0 0 380 246" fill="none">
 <defs><linearGradient id="sky" x2="1" y2="1"><stop stop-color="#e9f7ff"/><stop offset="1" stop-color="#759cfa"/></linearGradient></defs>
 <g transform="rotate(-22 185 124)" stroke="#9db9ff" stroke-width="1.1"><ellipse cx="185" cy="124" rx="179" ry="83"/><ellipse cx="185" cy="124" rx="152" ry="63" stroke-dasharray="3 5"/><ellipse cx="185" cy="124" rx="107" ry="107" opacity=".65"/></g>
 <circle cx="190" cy="120" r="86" fill="#c3dcff" fill-opacity=".65"/>
 <g stroke="#253f94" stroke-width="2" stroke-linejoin="round">
 <path d="M62 147L174 105L319 143L319 154L208 205L62 157Z" fill="#284ac3"/>
 <path d="M70 143L70 153L205 195L311 149V136" fill="white"/>
 <path d="M62 142L169 96L319 135L206 185Z" fill="#517aee"/>
 <path d="M73 131Q116 95 174 107Q231 72 300 117L305 132L204 179Z" fill="white"/>
 <path d="M205 174Q144 122 76 125L160 76Q232 82 246 117Z" fill="url(#sky)"/>
 <path d="M205 174Q222 114 298 119L253 74Q187 58 205 174Z" fill="#fff"/>
 <path d="M205 174Q209 100 257 78L234 56Q187 70 205 174Z" fill="#c1d8ff"/>
 <path d="M205 174Q185 100 110 98L162 66Q202 78 205 174Z" fill="#fff"/>
 </g><g fill="#203d99" font-family="Georgia,serif" font-size="32" font-style="italic"><text x="104" y="70" transform="rotate(-14 104 70)">ə</text><text x="169" y="50">Aa</text><text x="264" y="86">ʃ</text></g>
 <g fill="#f9ad40"><path d="M78 54l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/><circle cx="338" cy="67" r="7"/><circle cx="104" cy="203" r="6"/></g><g fill="#3059d3"><circle cx="42" cy="137" r="5"/><circle cx="286" cy="184" r="5"/><circle cx="135" cy="24" r="4"/></g></svg>`
 return box
}
export function center(root){
 learningCenter(root,data,due())
}
export function dashboard(root){
 const input=h('input',{type:'search','aria-label':'搜索知识库',placeholder:'搜术语、学者，或输入「输入假说和输出假说的区别」'})
 function go(q){
  if(!q.trim()){input.focus();return}
  const pair=comparison(store.entries,q)
  location.hash=pair.length>=2?compareURL(pair):'#/list?q='+encodeURIComponent(q)
 }
 const form=h('form',{class:'atlasSearch',onsubmit:ev=>{ev.preventDefault();go(input.value)}},input,h('button',{class:'go'},'搜索'))
 const tasks=signedIn()?due().length:0
 root.append(div('cover',div('intro',div('eyebrow','LINGUISTICS   /   知识图谱'),title('探索语言学的脉络'),
 sub(store.entries.length+' 个知识条目，'+store.edges.length.toLocaleString()+' 条关联。从一个问题开始，串起理论与学者。'),
 form,row(...['二语习得','乔姆斯基','i+1','语义学和语用学的区别'].map(q=>btn(q,()=>go(q),'keyword')))),art()),
 heading('学习工作台',link('个人学习中心 →','#/center','txtLink')),
 div('tri',...[
 ['▤','今日复习',!signedIn()?'登录后每天免费复习 20 张':tasks?tasks+' 张到期 · 今日已练 '+(data.days[today()]||0)+' 次':data.days[today()]?'今日已练 '+data.days[today()]+' 次':'选一个专题，开始记忆','#/study'],
 ['◫','理论对比','从不同角度并排读懂理论','#/compare'],
 ['✓','快速自测','用 5 道题检查掌握情况','#/quiz']
 ].map(([i,a,b,url],n)=>h('a',{class:'work c'+n,href:url},div('glyph',i),div('',h('strong',{},a),sub(b))))),
 heading('专题研读',link('全部 '+topics.length+' 个专题','#/topics','txtLink')),
 topicGrid([0,1,2,13,23,26].map(i=>topics[i])),heading('探索知识库',link('学科地图','#/map','txtLink')),
 div('shelf',...store.schema.entityTypes.map(t=>link(t.id+'  '+store.entries.filter(x=>x.type===t.id).length,'#/list?type='+encodeURIComponent(t.id),'shelfLink'))),
 row(link('我的收藏','#/fav'),link('资料提取','#/notes'),link('学术谱系','#/lineage'),link('流派矩阵','#/matrix'),link('关系路径','#/path'),link('数据管理','#/data')))
}
function field(e,key){
 return clean(e.body).split('\n').find(x=>x.startsWith('【'+key+'】'))?.slice(key.length+2)
}
function picture(es){
 const canvas=h('canvas'),ctx=canvas.getContext('2d')
 const width=1080
 const lines=(s,n)=>Array.from(s).reduce((ls,c)=>{if(ctx.measureText(ls.at(-1)+c).width>n)ls.push('');ls[ls.length-1]+=c;return ls},[''])
 ctx.font='32px sans-serif'
 const sets=es.map(e=>[lines(e.name,620),lines(clean(e.summary),920)])
 canvas.width=width;canvas.height=240+sets.reduce((n,[a,b])=>n+100+60*a.length+51*b.length,0)
 ctx.fillStyle='#eef4ff';ctx.fillRect(0,0,width,canvas.height)
 function print(s,y,size,color){ctx.fillStyle=color;ctx.font=size+'px sans-serif';ctx.fillText(s,75,y,930)}
 print('知语    /    语言学知识体系',98,34,'#284ed0')
 let y=150
 sets.forEach(([a,b],i)=>{print(es[i].type,y+=42,26,'#4061af');a.forEach(x=>print(x,y+=60,48,'#142955'));b.forEach(x=>print(x,y+=51,32,'#364665'));y+=58})
 print('milliet0712.github.io/knowledge-system/',canvas.height-32,24,'#4061af')
 canvas.toBlob(blob=>saveFile('知语-知识卡.png',blob))
}
export function detailTools(root,e){
 if(signedIn())remember(e.id)
 const note=h('textarea',{class:'input',rows:4,placeholder:'写下例句、疑问或阅读出处…','aria-label':'个人笔记'})
 note.value=signedIn()?data.notes[e.id]||'':''
 root.append(div('tools',row(btn('参考文献',()=>document.getElementById('references')?.scrollIntoView({block:'start'})),btn(signedIn()&&data.cards[e.id]?'查看复习计划':'加入复习',()=>{if(!requireLogin())return;stash([e]);location.hash='#/study'},'go'),
 link('加入对比',compareURL([e])),btn('反馈纠错',()=>{const box=document.getElementById('feedback');if(box){box.open=true;box.scrollIntoView({block:'start'});box.querySelector('select').focus({preventScroll:true})}}),btn('保存图片',()=>requireLogin()&&picture([e])),btn('复制链接',share),btn('打印 / PDF',()=>requireLogin()&&window.print())),
 !signedIn()?btn('登录写笔记',requireLogin):h('details',{},h('summary',{},note.value?'查看我的笔记':'写笔记'),note,btn('保存笔记',()=>{data.notes[e.id]=note.value.trim();save();toast('笔记已更新')}))))
}
export function compare(root,params,verified=false){
 const es=params.has('ids')?[...new Set(params.get('ids').split(','))].map(getEntry).filter(Boolean).slice(0,5):byNames(trio).slice(0,2)
 function change(list){location.hash=compareURL(list)}
 const box=div('suggest'),input=h('input',{class:'input',type:'search','aria-label':'添加对比条目',placeholder:'输入中文、英文或缩写，选择要对比的条目'})
 input.oninput=()=>{
  const results=searchEntries(store.entries,input.value).filter(e=>!es.includes(e)).slice(0,8)
  box.replaceChildren(...(input.value.trim()?results.length?results.map(e=>btn(e.name+' · '+e.type,()=>change([...es,e]))):[sub('没有匹配的其他条目')]:[]))
 }
 root.append(title('知识对比'),sub(isMember()?'会员可同时对比 2–5 条。':'免费同时对比 2 条，会员可对比 3–5 条。'),
 div('card controls',row(...es.map(e=>btn(e.name+'  ×',()=>change(es.filter(x=>x!==e))))),es.length<5?input:null,box,
 row(...[trio,['语义学','语用学'],['结构主义','功能主义']].map(a=>link(a.join(' / '),compareURL(byNames(a)),'txtLink')))))
 if(es.length>2&&isMember()&&!verified){
  const busy=sub('正在核对会员状态…')
  root.append(busy)
  consume('compare').then(result=>{
   if(!busy.isConnected)return
   if(result==='error'){
    busy.replaceWith(promptFor('compare',true),link('免费对比前两条',compareURL(es.slice(0,2))))
    return
   }
   root.replaceChildren()
   compare(root,params,true)
  })
  return
 }
 if(es.length>2&&!isMember()){
  root.append(promptFor('compare'),link('免费对比前两条',compareURL(es.slice(0,2))))
  return
 }
 if(es.length<2)return
 const columns=[['类别',e=>e.type],['英文与别名',e=>e.aliases.join(' · ')],['时期',e=>e.period],['核心解释',e=>clean(e.summary)],
 ['关联学者',e=>related(e).filter(x=>x.other.type==='学者').map(x=>x.other.name).join('、')],
 ...['核心主张','研究对象','例','意义','局限'].map(k=>[k,e=>field(e,k)]),
 ['相互关系',e=>related(e).filter(x=>es.includes(x.other)).map(x=>x.label+' · '+x.other.name).join('；')]]
 const rows=columns.map(([k,f])=>[k,...es.map(f)]).filter(r=>r.slice(1).some(Boolean))
 root.append(div('scrollTable',h('table',{class:'cmp'},h('thead',{},h('tr',{},h('th',{},'比较维度'),...es.map(e=>h('th',{},link(e.name,href(e.id),'txtLink'))))),h('tbody',{},...rows.map(r=>h('tr',{},...r.map(x=>h('td',{},x||'—'))))))),
 row(btn('加入复习',()=>stash(es),'go'),btn('复制链接',share),btn('保存摘要图',()=>picture(es)),btn('打印 / PDF',()=>requireLogin()&&window.print()),btn('导出表格',()=>saveFile('理论对比.tsv','\ufeff'+[['维度',...es.map(e=>e.name)],...rows,['来源',...es.map(studySource)]].map(r=>r.join('\t')).join('\n')))))
}

function collection(root,es){
 if(!es.length){root.append(sub('还没有条目，可从百科详情页添加。'));return}
 root.append(row(btn('全部加入复习',()=>stash(es),'go'),btn('立即练习',()=>train(root,es)),btn('导出 Anki TSV',()=>exportDeck(es)),btn('打印 / PDF',()=>requireLogin()&&window.print())),
 ...es.map(e=>entryRow(e)))
}
export function review(root,params){
 const planned=store.entries.filter(e=>data.cards[e.id]),pending=due()
 if(signedIn()&&params.has('due')&&pending.length)return train(root,pending.slice(0,30))
 const i=params.get('topic')
 if(i!==null&&/^\d+$/.test(i)&&topics[i]){
  const {name,question,terms,task,group}=topics[i], es=byNames(terms)
  root.append(link('全部专题','#/topics','txtLink'),div('card',div('eyebrow',group),title(name),h('h2',{},question),sub(task),
   row(link('对比前两项',compareURL(es.slice(0,2))),link('对比前三项',compareURL(es.slice(0,3))),link('专题自测','#/quiz?topic='+i,'go'),link('复习中心','#/study'))),
   heading('研读顺序',signedIn()&&div('subtle','已练 '+es.filter(e=>data.cards[e.id]?.count).length+' / '+es.length)))
  collection(root,es);return
 }
 if(!signedIn())return root.append(loginPanel('复习'))
 root.append(title('复习中心'),meter('review'),sub('根据回忆难度调整下次复习时间。学习记录和笔记保存在当前浏览器。'),
 div('card',heading('待复习 '+pending.length+' 张',div('subtle','今日已练 '+(data.days[today()]||0)+' 次')),
 row(pending.length?btn('开始复习',()=>train(root,pending.slice(0,30)),'go'):null,planned.length?btn('加练 10 张',()=>train(root,shuffle(planned).slice(0,10))):null,link('随堂自测','#/quiz'),link('从教材选卡','#/books'))),
 heading('选择专题'),row(link('浏览全部专题','#/topics'),btn('使用收藏',()=>{const es=store.entries.filter(x=>isFav(x.id));if(!es.length)return toast('先在百科中收藏条目');stash(es);refresh()})),
 heading('我的卡片 · '+planned.length,planned.length?btn('导出 Anki TSV',()=>exportDeck(planned)):null))
 function refresh(){root.replaceChildren();review(root,params)}
 if(!planned.length)root.append(div('card',sub('从「输入、输出与互动」开始，体验间隔复习。'),btn('加入二语习得专题',()=>{stash(byNames(topics[0].terms));refresh()},'go')))
 for(const e of planned.sort((a,b)=>data.cards[a.id].due-data.cards[b.id].due)){
  const d=data.cards[e.id]
  root.append(div('planRow',link(e.name,href(e.id),'txtLink'),div('subtle',d.due<=Date.now()?'待复习':'下次 '+new Date(d.due).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'})),btn('移出',()=>{if(confirm('移出「'+e.name+'」并清除该卡的复习进度？')){delete data.cards[e.id];save();refresh()}},'keyword')))
 }
}
function backReview(root){root.replaceChildren();location.hash='#/study';review(root,new URLSearchParams())}
function train(root,es){
 if(!requireLogin())return
 let index=0
 function draw(){
  window.scrollTo(0,0)
  if(index===es.length){root.replaceChildren(title('完成 '+index+' 张复习卡'),sub('下次复习时间已按你的反馈更新。'),btn('返回复习中心',()=>backReview(root),'go'),link('个人学习中心','#/center'));return}
  const e=es[index],card=div('flash',div('eyebrow',e.type+'   /   '+(index+1)+' of '+es.length),title(english(e)||e.name),sub('回忆这个术语的含义，试着给出一个例子。'))
  root.replaceChildren(heading('主动回忆',btn('结束练习',()=>backReview(root))),meter('review'),h('progress',{max:es.length,value:index}),card)
  const show=btn('显示答案',async()=>{
   if(show.disabled)return
   show.disabled=true
   const result=await consume('review')
   if(!card.isConnected)return
   card.querySelector('section')?.remove()
   if(result!=='ok'){
    show.disabled=false
    card.append(promptFor('review',result==='error'))
    return
   }
   show.remove()
   card.append(h('h2',{},e.name),h('p',{},clean(e.summary)),sub(field(e,'例')||field(e,'核心主张')||''),row(...related(e).slice(0,3).map(x=>btn('＋ '+x.other.name,()=>stash([x.other]),'keyword'))),sub('这次回忆有多难？'),
   row(...['忘记 · 10 分钟','困难','记住了','很熟悉'].map((text,g)=>{
    const next=schedule(data.cards[e.id],g,Date.now())
    return btn(text+(g?' · '+next.days+' 天':''),()=>{
     data.cards[e.id]=schedule(data.cards[e.id],g,Date.now())
     data.days[today()]=(data.days[today()]||0)+1;save();index++;draw()
    },g===2?'go':'lightBtn')
   })))
  },'go')
  card.append(show)
 }
 draw()
}
function shuffle(es){
 const copy=es.slice()
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
export function quiz(root,params=new URLSearchParams()){
 if(params.has('past'))return past(root,params)
 const errors=data.errors.map(getEntry).filter(Boolean)
 root.append(title('随堂自测'),meter('quiz'),sub('每轮最多 5 题，首次答题计 1 轮。答错的条目会进入错题本和复习计划。'),
 pastIntro(),
 row(...['理论','概念','学者','方法'].map(t=>btn(t+'自测',()=>start(store.entries.filter(e=>e.type===t)),'go'))),
 div('card',heading('语言学专业题库'),sub('会员进阶练习 · 含考研原题节选与改编。答题时可查原卷。'),btn('进入会员题库',()=>document.querySelector('[data-member-entry]')?.click())),
 heading('错题本 · '+errors.length,errors.length?btn('重练错题',()=>start(errors)):null),...errors.map(e=>entryRow(e)))
 if(!errors.length)root.append(sub('还没有错题。'))
 if(params.has('errors')&&errors.length)return start(errors)
 const index=params.get('topic')
 if(index!==null&&/^\d+$/.test(index)&&topics[index])start(byNames(topics[index].terms))
 function start(es){
  const qs=shuffle(es).slice(0,5)
  let i=0,score=0
  function draw(){
   let e=qs[i]
   if(!e){root.replaceChildren(title('答对 '+score+' / '+qs.length+' 题'),topics[index]?.terms?link('返回专题','#/study?topic='+index):'',btn('查看错题本',()=>{root.replaceChildren();quiz(root)},'go'),link('复习中心','#/study'),link('个人学习中心','#/center'));return}
   const choices=shuffle([e,...shuffle(store.entries.filter(x=>x.type===e.type&&x.name!==e.name)).slice(0,3)])
   const card=div('flash',div('eyebrow',e.type+'   /   '+(i+1)+' of '+qs.length),sub('题目来源 · 知语百科 · '+e.type+'条目释义编题'),h('h2',{},clean(e.summary).replaceAll(e.name,'____')))
   root.replaceChildren(title('根据释义选择正确条目'),meter('quiz'),card)
   for(const x of choices)card.append(btn(x.name,async()=>{
    if(card.dataset.busy)return
    card.dataset.busy='1'
    if(i===0){
     for(const b of card.querySelectorAll('.answer'))b.disabled=true
     const result=await consume('quiz')
     if(!card.isConnected)return
     card.querySelector('section')?.remove()
     if(result!=='ok'){
      delete card.dataset.busy
      for(const b of card.querySelectorAll('.answer'))b.disabled=false
      card.append(promptFor('quiz',result==='error'))
      return
     }
    }
    for(const b of card.querySelectorAll('button')){b.disabled=true;if(b.textContent===e.name)b.classList.add('correct');else if(b.textContent===x.name)b.classList.add('incorrect')}
    data.errors=data.errors.filter(id=>id!==e.id)
    recordAttempt('quiz',e===x)
    if(e===x)score++
    else {data.errors.push(e.id);data.cards[e.id]={...data.cards[e.id],due:0}}
    save()
    card.append(link('来源条目 · '+e.name+' 与参考文献',href(e.id),'txtLink'),h('p',{},e===x?'答对了！':'正确答案是 '+e.name),sub(field(e,'例')||field(e,'核心主张')||e.aliases.join(' · ')),btn(i+1===qs.length?'查看成绩':'下一题',()=>{i++;draw()},'go'))
   },'answer'))
  }draw()
 }
}
export function books(root){
 const list=store.entries.filter(e=>e.type==='著作'),select=h('select',{class:'input','aria-label':'选择著作'},...list.map(e=>h('option',{value:e.id},e.name)))
 select.value=find('语言学教程').id
 const out=div('bookContent')
 root.append(title('教材与著作'),sub('从知识库的著作关联和正文中提取术语，供选读参考。请按手中版本核对章节。'),select,out)
 select.onchange=()=>{
  const book=getEntry(select.value)
  const es=[...new Set([...related(book).map(x=>x.other),...extract(store.entries,book.body)])].filter(x=>x!==book)
  out.replaceChildren(heading(book.name,link('查看原条目',href(book.id),'txtLink')),sub(clean(book.summary)),heading('关联导读 · '+es.length))
  collection(out,es)
 };select.onchange()
}
export function notebook(root){
 const input=h('textarea',{class:'input',rows:5,placeholder:'粘贴课程提纲或课堂笔记，例如「克拉申的输入假说和斯温的输出假说」','aria-label':'课程材料',maxlength:60000})
 const file=h('input',{type:'file',accept:'.txt,.md','aria-label':'导入文本文件'})
 file.onchange=async()=>{let f=file.files[0];if(!f)return;if(f.size>250000)return toast('请导入 250 KB 以内的文本');input.value=await f.text()}
 const out=div('result')
 function render(){
  const es=data.material.map(getEntry).filter(Boolean)
  out.replaceChildren(heading('最近匹配 · '+es.length))
  if(!es.length){out.append(sub('暂未匹配到术语。试试包含具体理论名的段落。'));return}
  const links=es.flatMap(e=>related(e).filter(x=>es.includes(x.other)&&x.edge.from===e.id).map(x=>e.name+' · '+x.label+' · '+x.other.name))
  if(links.length)out.append(h('details',{open:true},h('summary',{},'材料内关联 · '+links.length),...links.slice(0,30).map(l=>sub(l))))
  collection(out,es)
 }
 root.append(title('课程资料与笔记'),sub('导入 TXT 或 Markdown，匹配库内名称与别名。原文只在本页处理，仅保存匹配到的条目编号。'),
 div('card',input,row(file,btn('提取知识点',()=>{if(!input.value.trim())return toast('请先添加材料');data.material=extract(store.entries,input.value).map(x=>x.id);save();render()},'go'))),out,heading('我的笔记',btn('导出学习记录',()=>saveFile('知语-学习记录.json',JSON.stringify(data,null,2),'application/json'))))
 if(data.material.length)render()
 const notes=store.entries.filter(e=>data.notes[e.id])
 root.append(...notes.map(e=>div('card',link(e.name,href(e.id),'txtLink'),div('noteText',data.notes[e.id]))))
 if(!notes.length)root.append(sub('打开百科条目，点击「写笔记」保存自己的理解。'))
}
