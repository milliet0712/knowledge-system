import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {window:w}=new JSDOM(readFileSync(new URL('../index.html',import.meta.url),'utf8'),{url:'https://example.test/',pretendToBeVisual:true})
for(const k of ['document','history','location','localStorage','requestAnimationFrame','Node','HTMLElement','Event','window','getComputedStyle'])globalThis[k]=w[k]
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
await import('../js/app.js')
await pause()
assert(q('.atlasSearch'),root.textContent.slice(0,100))
q('.atlasSearch input').value='输入假说和输出假说有什么区别'
q('.atlasSearch').dispatchEvent(new w.Event('submit',{cancelable:true}))
await pause()
assert.equal(root.querySelectorAll('thead a').length,2)
await click('加入复习')
await visit('#/study','待复习 2 张')
await click('开始复习');await click('显示答案');await click('记住了');await click('显示答案');await click('忘记')
assert(root.textContent.includes('完成 2 张'))
await visit('#/e/th-input-hypothesis','知识详解')
assert(q('.graph-host svg'))
q('textarea').value='测试笔记';await click('保存笔记')
await visit('#/notes','测试笔记')
q('textarea').value='输入假说和输出假说';await click('提取知识点')
assert(root.textContent.includes('最近匹配 · 2'))
await visit('#/books','关联导读')
await visit('#/quiz','错题本');await click('理论自测')
for(let i=0;i<5;i++){q('.answer').click();await click(i<4?'下一题':'查看成绩')}
assert(root.textContent.includes('答对'))
await visit('#/list?q=SLA','匹配 1 条')
for(let p of ['map','lineage','path','matrix','fav','data'])await visit('#/'+p,({map:'宏观语言学',lineage:'时间线',path:'路径',matrix:'矩阵',fav:'收藏',data:'词表'})[p])
assert(!/备份与恢复|导出 JSON|导入 JSON|恢复初始数据/.test(root.textContent))
assert(!root.querySelector('input[type=file],a[download]'))
assert(!('exportAll' in await import('../js/store.js')))
await visit('#/notes','测试笔记')
await visit("#/topics","共 30 个专题")
await visit("#/study?topic=29","专题自测")
await click("专题自测");assert(q(".answer"))
await visit("#/e/th-input-hypothesis","Krashen, S. D.")
w.close()
