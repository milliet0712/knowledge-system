import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync('index.html','utf8')
assert(!html.includes('move.js'))
assert(html.includes('./js/portal.js'))
for(const path of ['#/','#/study?topic=29','entry/cp-wtc.html','?legacy=1#/notes']){
 const location=new URL('https://milliet0712.github.io/knowledge-system/'+path)
 const before=location.href
 runInNewContext(readFileSync('move.js','utf8'),{location})
 assert.equal(location.href,before)
}
console.log('PASS home, bookmarks and static entries stay on Pages')
