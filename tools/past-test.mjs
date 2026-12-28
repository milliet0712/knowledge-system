import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {window:w}=new JSDOM(readFileSync(new URL('../index.html',import.meta.url),'utf8'),{url:'https://example.test/',pretendToBeVisual:true})
for(const k of ['document','history','location','localStorage','requestAnimationFrame','Node','HTMLElement','Event','window','getComputedStyle'])globalThis[k]=w[k]
import {roundData} from '../server/protection.mjs'
let calls=0
import {configureAccess,updateAccess} from '../js/access.js'
import {studyDate as currentDay} from '../js/limits.js'
updateAccess({until:0})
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
import {questions,papers,fields} from '../js/past-data.js'
import {answerGuide} from '../js/past.js'
import * as resources from '../server/guide-data.mjs'
assert.deepEqual(Object.keys(resources.guides).sort(),questions.map(x=>x.id).sort())
for(const x of questions){
 assert(!Object.hasOwn(x,'hint'))
 const single=roundData([x.id])
 assert.deepEqual(Object.keys(single.guides),[x.id])
 const panel=answerGuide(x,single)
 assert.equal(panel.querySelectorAll('input').length,2)
 assert(panel.textContent.includes(resources.hints[x.id])&&!panel.textContent.includes('undefined'))
 const refs=panel.querySelectorAll('li a')
 assert(refs.length,x.id)
 for(const a of refs)assert.equal(new URL(a.href).protocol,'https:')
}
assert.equal(new Set(questions.map(x=>x.id)).size,questions.length)
assert.equal(new Set(questions.map(x=>x.paper.url)).size,Object.keys(papers).length)
for(const x of questions){
 assert(fields[x.branch]&&resources.hints[x.id]&&x.num&&x.prompt&&x.paper.school&&x.paper.subject,x.id)
 assert.match(x.paper.year,/^20\d\d$/)
 assert.match(x.paper.url,/^https:\/\/[^/]+\.edu\.(cn|tw)\//)
}
await import('../js/app.js')
await pause()
await visit('#/quiz','真题自测')
await click('真题自测')
for(const ext of [true,false]){
 const p=ext?'tw':'cn'
 await visit('#/quiz?past='+p,'选择语言学分支')
 const links=[...root.querySelectorAll('.pastBranch')]
 for(const l of links){
  const id=new URLSearchParams(l.hash.split('?')[1]).get('branch')
  await visit(l.hash,fields[id])
  const items=questions.filter(x=>x.branch===id&&x.paper.extension===ext)
  const sources=[...root.querySelectorAll('.pastSource')]
  assert.equal(sources.length,items.length)
  for(const x of items)assert(sources.some(s=>s.textContent.includes(x.paper.school)&&s.textContent.includes(x.paper.year)&&s.textContent.includes(x.num)&&s.querySelector('a').href.startsWith(x.paper.url)),x.id)
 }
}
await visit('#/quiz?past=cn&branch=句','句法学')
await click('随机练习')
for(let i=0;i<5;i++){
 assert(!q('.pastGuide'))
 await click('查看作答要点')
 assert(q('.pastSource')&&q('.pastGuide li a'))
 q('.pastCheck input').click()
 assert(root.textContent.includes('剩余 4 / 5'))
 await click(i?'已掌握':'待重练')
}
assert.equal(calls,1)
assert(root.textContent.includes('掌握 4 / 5'))
await click('继续选题')
assert(root.textContent.includes('待重练'))
for(let i=0;i<4;i++){await click('练这道题');await click('查看作答要点');await click('← 返回选题')}
await click('练这道题')
await click('查看作答要点')
assert(root.textContent.includes('已用完')&&!q('.pastGuide'))
console.log('PASS',questions.length,'questions, source links, grading and limits')
w.close()
