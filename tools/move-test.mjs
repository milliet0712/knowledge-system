import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const old='https://milliet0712.github.io/knowledge-system/',site='https://zhiyu-study.milliet073.workers.dev/'
for(const [url,target] of [[old,site+'#/'],[old+'#/study?topic=29',site+'#/study?topic=29'],[old+'entry/cp-wtc.html',site+'#/e/cp-wtc'],[old+'?legacy=1#/notes',null],[site,null],[old+'?url=other#//evil',site+'#//evil']]){
 let actual=null
 const location=new URL(url)
 location.replace=t=>actual=t
 runInNewContext(readFileSync('move.js','utf8'),{location,URLSearchParams})
 assert.equal(actual,target)
}
console.log('PASS old links, no loop, legacy access')
