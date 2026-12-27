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
