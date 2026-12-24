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
