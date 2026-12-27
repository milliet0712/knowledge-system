import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const tick=()=>new Promise(r=>setTimeout(r,10))
const node=s=>document.querySelector(s)
function page(path){
 const {window}=new JSDOM(readFileSync(path,'utf8'),{url:'https://study.example/'})
 Object.assign(globalThis,{window,document:window.document,localStorage:window.localStorage})
 window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
}
const code='ABCDE-ABCDE-ABCDE-ABCDE'
const week=Array.from({length:7},()=>({d:'2026-12-27',browsers:12}))
globalThis.fetch=async path=>Response.json({
 '/api/admin/members':{members:[],logs:[],extra:30,growth:{week,codes:[],totals:{issued:0,used:0,available:0}}},
 '/api/admin/issue':{codes:[code],expiry:Date.now()+86400000},
 '/api/me':{name:'Learner',until:0},
 '/api/redeem':{days:7,until:Date.now()+7*86400000}
}[path])
page('admin/index.html')
await import('../admin/panel.js')
node("#key").value="test".repeat(10)
node('#login').requestSubmit()
await tick()
assert.equal(document.querySelectorAll('#trend tbody tr').length,7)
node('#generate').requestSubmit()
await tick()
assert.equal(node('#codes').value,code)
node('#leave').click()
assert.equal(node('#codes').value,'')
page('index.html')
document.body.dataset.cloud='free'
await import('../js/member.js')
await tick()
node('.top-actions button').click()
await tick()
const dialog=node('.membership')
assert.match(dialog.textContent,/9\.90/)
assert.doesNotMatch(dialog.textContent,/null/)
Array.from(dialog.querySelectorAll('button')).find(b=>b.textContent==='兑换会员码').click()
dialog.querySelector('input').value=code
dialog.querySelector('form').requestSubmit()
await tick()
assert.match(dialog.textContent,/已增加 7 天会员/)
dialog.querySelector('footer button').click()
assert.equal(localStorage.getItem('zhiyu-no-stats'),'yes')
console.log('PASS dashboard, generation, lock, redemption and opt-out')
const press=async text=>{
 const target=Array.from(dialog.querySelectorAll('button')).find(b=>b.textContent.startsWith(text))
 assert(target,text)
 target.click()
 await tick()
}
const {items}=await import('../server/papers.mjs')
const [id,prompt,answer,b,c,reason,source]=items[0]
globalThis.fetch=async(path,opts)=>{
 const data=JSON.parse(opts.body)
 if(path==='/api/next'){
  assert.equal(data.exam,2019)
  return Response.json({ticket:'one',prompt,options:[answer,b,c],source,studied:0,total:8})
 }
 assert.equal(data.ticket,'one')
 return Response.json({term:'词汇学',answer,reason,correct:true,source,id,due:Date.now()})
}
await press('考研真题专项')
await press('2019')
assert(dialog.textContent.includes('中国海洋大学'))
assert(dialog.textContent.includes('一·1'))
assert.equal(dialog.querySelector('aside a').href,source.url)
await press(answer)
assert(dialog.textContent.includes(reason))
assert(dialog.textContent.includes('题目来源'))
assert.equal(dialog.querySelector('aside a').href,source.url)
console.log('PASS paper selection and source before and after answer')
