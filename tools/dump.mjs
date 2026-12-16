import { SEED } from '../js/seed.js';
import { RICH } from '../js/seed/rich.js';
const groups = {};
for (const e of SEED.entries) {
  if (RICH[e.id]) continue;
  (groups[e.type] ||= []).push(e);
}
const want = process.argv[2] ? process.argv[2].split(',') : ['方法','著作','学者','概念','理论','学科分支','问题域','流派'];
for (const t of want) {
  const list = groups[t] || [];
  console.log(`\n===== ${t} (${list.length}) =====`);
  for (const e of list) console.log(`${e.id}\t${e.name}\t${(e.body||'').replace(/\s+/g,' ').slice(0,70)}`);
}
