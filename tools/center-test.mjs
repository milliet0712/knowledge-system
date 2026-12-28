import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {window:w}=new JSDOM(readFileSync(new URL('../index.html',import.meta.url),'utf8'),{url:'https://example.test/',pretendToBeVisual:true})
for(const k of ['document','history','location','localStorage','requestAnimationFrame','Node','HTMLElement','Event','window','getComputedStyle'])globalThis[k]=w[k]
import {roundData} from '../server/protection.mjs'
let calls=0
import {configureAccess,updateAccess} from '../js/access.js'
import {studyDate as currentDay} from '../js/limits.js'
import {connect,configureLearning,flush,records,merge,save} from '../js/learning.js'
const users=new Map()
configureLearning(async b=>{
 const saved=users.get(b.owner)||{revision:0,state:null}
 if(b.action==='read')return saved
 assert.equal(b.revision,saved.revision)
 const next={revision:b.revision+1,state:b.state}
 users.set(b.owner,next)
 return next
})
const login=owner=>connect({owner,until:0},updateAccess)
await login('first')
configureAccess(async(kind,ids)=>{
 if(ids)calls++
 return {until:0,d:currentDay(),quiz:Math.min(calls,5),allowed:calls<=5,data:ids&&calls<=5?roundData(ids):undefined}
})
w.scrollTo=()=>{}
w.Element.prototype.scrollIntoView=()=>{}
const pause=()=>new Promise(r=>setTimeout(r,60))
const q=s=>document.querySelector(s)
const root=q('#view')
const click=async s=>{const el=[...root.querySelectorAll('a,button')].find(x=>x.textContent.startsWith(s));assert(el,s);el.click();await pause()}
async function visit(hash,match){
 location.hash=hash;await pause()
 assert(root.textContent.includes(match),hash+' '+root.textContent.slice(0,60));console.log('OK',hash)
}
import {activity,summary} from '../js/progress.js'
import {studyDate} from '../js/limits.js'
import {questions} from '../js/past-data.js'
const now=Date.parse('2026-01-01T16:01Z')
const stats=summary({'2025-12-31':2},{'2026-01-01':{quiz:2,correct:1}},now)
assert.equal(stats.today.date,'2026-01-02')
assert.equal(stats.streak,2)
assert.equal(stats.days,2)
assert.equal(stats.week[5].total,2)
const tid='th-input-hypothesis'
const old={notes:{[tid]:'我的笔记'},days:{[studyDate()]:2},cards:{[tid]:{count:1,due:0}},errors:[tid],material:[]}
localStorage.setItem('lingua-study-1',JSON.stringify(old))
localStorage.setItem('kb-favorites',JSON.stringify([{id:tid,at:1}]))
localStorage.setItem('zhiyu-past-progress-v1',JSON.stringify({[questions[0].id]:'again'}))
await import('../js/app.js')
await pause()
await visit('#/center','导入本机旧记录')
assert.equal(records.study.notes[tid],undefined)
assert.equal(users.size,0)
q('details input[type=checkbox]').click()
await click('确认导入')
assert.equal(users.get('first').state.study.notes[tid],'我的笔记')
await visit('#/e/'+tid,'知识详解')
await visit('#/center','个人学习中心')
assert.deepEqual([...root.querySelectorAll('.lcStats strong')].map(n=>n.textContent),['1','1','1','1'])
assert(q('.lcItem[href="#/e/'+tid+'"]'))
assert(q('.lcHero').textContent.includes('2 / 10'))
await click('调整目标')
q('.lcForm input').value='3'
await click('保存目标')
assert.equal(activity().goal,3)
await click('复习到期卡片')
await click('显示答案')
await click('记住了')
await visit('#/center','已达标')
await click('重练随堂错题')
q('.answer').click();await pause()
assert.equal(activity().days[studyDate()].quiz,1)
await visit('#/center','答对')
q('a[href*="again=1"]').click();await pause()
assert.equal(root.querySelectorAll('.pastList article').length,1)
await click('练这道题')
await click('查看作答要点')
await click('已掌握')
await visit('#/center','已掌握 1')
assert.equal(activity().days[studyDate()].past,1)
assert.equal(q('.lcHero progress').value,3)
assert(!root.querySelector('a[href*="again=1"]'))
assert.equal(JSON.parse(localStorage.getItem('lingua-study-1')).notes[tid],'我的笔记')
await flush()
await connect(null,updateAccess)
assert(!records.study.notes[tid])
await login('second')
assert(!records.study.notes[tid]&&!records.fav[tid]&&!records.marks[questions[0].id])
assert(!root.textContent.includes('导入本机旧记录'))
await login('first')
assert.equal(records.log.goal,3)
save()
await flush()
records.study.notes[tid]='更新笔记'
save()
await flush()
assert.equal(users.get('first').state.study.notes[tid],'更新笔记')
assert.equal(records.marks[questions[0].id],'done')
const base=structuredClone(records),mine=structuredClone(records),other=structuredClone(records)
mine.study.notes[tid]='手机'
other.study.notes[tid]='电脑'
mine.log.days[studyDate()].quiz++
other.log.days[studyDate()].quiz++
const merged=merge(base,mine,other)
assert(merged.study.notes[tid].includes('手机')&&merged.study.notes[tid].includes('电脑'))
assert.equal(merged.log.days[studyDate()].quiz,3)
console.log('PASS personal learning center, old progress, time zone, review, quiz, past re-practice')
w.close()
