import {syncPanel} from './learning.js'
import {h,toast} from './ui.js'
import {store,getEntry} from './store.js'
import {href} from './common.js'
import {favIds} from './fav.js'
import {meter,isMember} from './access.js'
import {questions,fields} from './past-data.js'
import {pastMarks} from './past.js'
import {activity,summary,setGoal,clearRecent} from './progress.js'

const box=(cls,...kids)=>h('div',{class:cls},...kids)
const link=(label,url,cls='txtLink')=>h('a',{class:cls,href:url},label)
const small=text=>h('p',{class:'subtle'},text)
const title=text=>h('h2',{},text)
const strong=text=>h('strong',{},text)
const btn=(text,onclick,cls='lightBtn')=>h('button',{type:'button',class:cls,onclick},text)
const row=(...kids)=>box('lcRow',...kids)
const panel=(...kids)=>h('section',{class:'card lcCard'},...kids)
const bar=(name,n,max)=>h('progress',{value:Math.min(n,max),max,'aria-label':name})
const sum=(days,k)=>days.reduce((v,d)=>v+d[k],0)
function chart(week){
 const high=Math.max(1,...week.map(d=>d.total))
 const selected=small('')
 const graph=box('lcGraph')
 function pick(i){
  const d=week[i]
  Array.from(graph.children).forEach((c,j)=>c.setAttribute('aria-pressed',String(i===j)))
  selected.textContent=d.date.slice(5).replace('-','/')+'　复习 '+d.review+' 次 · 随堂 '+d.quiz+' 题 · 真题 '+d.past+' 题'
 }
 week.forEach((d,i)=>{
  const col=h('button',{type:'button','aria-label':d.date+' 完成 '+d.total+' 项',onclick:()=>pick(i)},
   strong(d.total),box('lcTrack',h('span',{style:'height:'+d.total/high*100+'%'})),i===6?'今天':d.date.slice(5).replace('-','/'))
  graph.append(col)
 })
 selected.setAttribute('aria-live','polite')
 pick(6)
 const n=sum(week,'quiz'),correct=sum(week,'correct')
 return panel(row(title('近 7 天'),strong('共 '+sum(week,'total')+' 项')),graph,selected,
  box('lcLine',strong('随堂自测正确率'),n?Math.round(correct/n*100)+'%（答对 '+correct+' / '+n+'）':'暂无答题记录'),
  small('点日期查看当天明细。正确率只统计随堂选择题，真题自评单独记录。'))
}
function goalCard(log,today,pending,errors,retry){
 const current=strong(''),goalbar=bar('今日练习进度',0,log.goal)
 const input=h('input',{type:'number',min:1,max:100,step:1,required:true,value:log.goal,'aria-label':'每日目标项数'})
 const form=h('form',{class:'lcForm',hidden:true,onsubmit:e=>{
  e.preventDefault()
  if(!setGoal(input.valueAsNumber)){toast('目标未保存，请检查输入','err');return}
  show(input.valueAsNumber)
  form.hidden=true
 }},h('label',{},'每天 ',input,' 项'),h('button',{class:'go'},'保存目标'),btn('取消',()=>{form.hidden=true}))
 function show(goal){
  current.textContent=today.total+' / '+goal+' 项'+(today.total>=goal?' · 已达标':'')
  goalbar.max=goal
  goalbar.value=Math.min(today.total,goal)
 }
 show(log.goal)
 const action=pending.length?['复习到期卡片 · '+pending.length,'#/study?due=1']:errors.length?['重练随堂错题 · '+errors.length,'#/quiz?errors=1']:retry?['重练真题',retry]:['开始随堂自测','#/quiz']
 return h('section',{class:'lcHero'},row(title('今日目标'),btn('调整目标',()=>{
  form.hidden=!form.hidden
  if(!form.hidden){input.value=goalbar.max;input.focus()}
 },'keyword')),form,current,goalbar,
 small('复习 '+today.review+' 次　随堂 '+today.quiz+' 题　真题 '+today.past+' 题'),
 box('actions',link(...action,'go'),link('查看复习计划','#/study','lightBtn')),
 small('每完成一次卡片回忆、随堂答题或真题自评计 1 项。目标不改变免费额度。'))
}
function examPanel(marks,groups){
 const total=questions.length
 const done=questions.filter(q=>marks[q.id]==='done').length
 const again=groups.reduce((n,x)=>n+x.n,0)
 const section=panel(row(title('真题进度'),link('全部真题','#/quiz?past=cn')),
  strong('已自评 '+(done+again)+' / '+total+' 题'),bar('真题自评进度',done+again,total),
  small('已掌握 '+done+' · 待重练 '+again+' · 未作答 '+(total-done-again)))
 if(groups.length)section.append(strong('按分支重练'),...groups.map(g=>link(g.name+' · '+g.n+' 题 →',g.url,'lcItem')))
 else section.append(small('自评时选「待重练」，这里会按分支列出对应题目。'))
 section.append(box('actions',link('大陆考研','#/quiz?past=cn','lightBtn'),link('台湾高校拓展','#/quiz?past=tw','lightBtn')))
 return section
}
export function learningCenter(root,data,pending){
 const log=activity()
 const {week,today,days,streak}=summary(data.days,log.days)
 const marks=pastMarks(),groups=[]
 for(const region of ['cn','tw'])for(const [branch,name] of Object.entries(fields)){
  const n=questions.filter(q=>q.branch===branch&&q.paper.extension===(region==='tw')&&marks[q.id]==='again').length
  if(n)groups.push({n,name:(region==='cn'?'大陆考研':'台湾高校')+' · '+name,url:'#/quiz?past='+region+'&branch='+encodeURIComponent(branch)+'&again=1'})
 }
 groups.sort((a,b)=>b.n-a.n)
 const cards=store.entries.filter(e=>data.cards[e.id]),practiced=cards.filter(e=>data.cards[e.id].count>0)
 const errors=data.errors.map(getEntry).filter(Boolean),notes=store.entries.filter(e=>data.notes[e.id]?.trim())
 const recent=log.recent.map(getEntry).filter(Boolean)
 const reading=panel(row(title('最近阅读'),recent.length?btn('清空最近阅读',()=>{
  if(!confirm('只清空最近阅读列表？笔记、收藏与练习进度都会保留。'))return
  if(!clearRecent()){toast('无法更新学习记录','err');return}
  reading.replaceChildren(title('最近阅读'),link('浏览百科','#/list'))
 },'keyword'):null),...(recent.length?recent.map(e=>link(e.name+' · '+e.type,href(e.id),'lcItem')):[link('浏览百科，开始第一篇阅读 →','#/list')]))
 const member=document.querySelector('[data-member-entry]')
 const stat=(name,value,url)=>h('a',{href:url},strong(value),name)
 root.append(box('learningCenter',
  row(h('h1',{},'个人学习中心'),h('span',{class:'lcDate'},today.date+' · 北京时间')),
  syncPanel(),
  box('lcStats',stat('到期卡片',pending.length,'#/study'),stat('随堂错题',errors.length,'#/quiz'),stat('我的笔记',notes.length,'#/notes'),stat('我的收藏',favIds().filter(getEntry).length,'#/fav')),
  box('lcGrid',goalCard(log,today,pending,errors,groups[0]?.url),chart(week)),
  box('lcGrid',panel(row(title('复习与错题'),link('选择专题','#/topics')),
   strong('已练 '+practiced.length+' / '+cards.length+' 张卡片'),bar('已练卡片',practiced.length,Math.max(1,cards.length)),
   small('连续练习 '+streak+' 天'+(streak&&!today.total?'（截至昨天）':'')+' · 累计练习 '+days+' 天'),
   box('actions',link(pending.length?'开始复习':'复习中心',pending.length?'#/study?due=1':'#/study','lightBtn'),link('随堂自测','#/quiz','lightBtn')),
   errors.length?box('lcWrong',link('重练错题 · '+errors.length,'#/quiz?errors=1','txtLink'),...errors.slice(-4).reverse().map(e=>link(e.name,href(e.id),'lcItem'))):small('暂无随堂错题。答错后会加入复习计划。')),
   examPanel(marks,groups)),
  box('lcGrid',reading,panel(row(title('学习额度'),member?btn(isMember()?'会员中心':'查看账户',()=>member.click()):null),
   meter('review'),meter('quiz'),small('会员进阶练习随账户保存，可在账户中查看。'))),
  small('笔记、收藏、学习目标、最近阅读和练习进度随账户同步。原始课件和作答草稿不上传。')))
}
