import assert from 'node:assert/strict'
import {searchEntries,comparison,extract,schedule} from '../js/learn-core.js'
import {init,store} from '../js/store.js'
await init()
const es=store.entries
assert.equal(es.length,827)
assert.equal(store.edges.length,2663)
assert.deepEqual(searchEntries(es,'sla').map(x=>x.name),['第二语言习得'])
assert.equal(searchEntries(es,'i+1').length,2)
assert.equal(searchEntries(es,'Krashen')[0].name,'克拉申')
assert.deepEqual(comparison(es,'输入假说和输出假说有什么区别').map(e=>e.name),['输入假说','输出假说'])
assert.equal(extract(es,'translation').some(x=>x.name==='第二语言习得'),false)
assert.equal(schedule(null,0,0).due,600000)
assert.equal(schedule({days:4},2,0).days,8)
assert.equal(new Set(es.map(x=>x.id)).size,827)
console.log('通过数据、检索、对比、复习调度断言')

assert.equal(searchEntries(es,'WTC')[0].name,'二语交际意愿')
import {topics} from '../js/topics.js'
import {references} from '../js/references.js'
assert.equal(topics.length,30)
for(const t of topics){
 assert(t.terms.length>=5)
 for(const term of t.terms)assert(es.some(e=>e.name===term),term)
}
let extra=0
for(const e of es){
 const refs=references(e,store)
 assert(refs.length&&refs.every(r=>r.text&&r.url.startsWith('https://')),e.name)
 if(refs[0].kind.includes('延伸')){extra++;assert.notEqual(e.type,'理论',e.name)}
}
console.log('仅提供延伸阅读',extra)

import {citation} from '../js/references.js'
import {readingList} from '../js/reading-list.js'
const targeted=es.filter(e=>readingList(e.id).length)
assert(targeted.length>=713)
assert(targeted.filter(e=>readingList(e.id).some(r=>r.location)).length>=473)
for(const e of es){
 const refs=references(e,store)
 assert(!refs.some(r=>/模块参考|延伸阅读/.test(r.kind)),e.name)
 assert.equal(new Set(refs.map(citation)).size,refs.length,e.name)
 for(const r of readingList(e.id)){
  assert(r.scope&&r.access&&r.text,e.name)
  assert.equal(new URL(r.url).protocol,'https:')
 }
}
const firstRef=id=>references(es.find(e=>e.id===id),store)[0]
assert.match(citation(firstRef('th-input-hypothesis')),/第 20 页.*#page=27/)
assert.match(firstRef('cp-textuality').text,/de Beaugrande.*Dressler/)
assert.match(firstRef('sc-ross').text,/Constraints on Variables/)
assert.match(firstRef('sc-shu').text,/什么是语义学/)
console.log('通过百科书目、定位与复制内容断言')
