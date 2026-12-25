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
