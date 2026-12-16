// 数据层完整性自检：node tools/check.mjs
// 自检要验证写入与升版逻辑，所以先把只读开关临时打开（只影响本次进程）。
import { CONFIG } from '../js/config.js';
CONFIG.allowEdit = true;
import {
  init, store, stats, pathBetween, relationsOf, search,
  validateEdge, exportAll, saveEdge, removeEdge, saveEntry, removeEntry,
} from '../js/store.js';
import { db } from '../js/db.js';
import { edgeType, canBeSide } from '../js/schema.js';
import { SEED } from '../js/seed.js';
import { RICH } from '../js/seed/rich.js';
const SEED_VERSION = SEED.version;

await init();
const problems = [];
const warn = [];
const P = (m) => problems.push(m);
const W = (m) => warn.push(m);

const ids = new Set();
const names = new Set();
for (const e of store.entries) {
  if (ids.has(e.id)) P(`重复 id: ${e.id}`);
  ids.add(e.id);
  if (names.has(e.name)) P(`重复名称: ${e.name}`);
  names.add(e.name);
  if (!store.schema.entityTypes.some((t) => t.id === e.type)) P(`未知类型: ${e.id} → ${e.type}`);
  if (!e.summary) W(`缺一句话定义: ${e.id}`);
  // 教材与丛书分册有些确实查不到首版年份，不算问题
  if (!e.year && e.type !== '著作') W(`缺年份: ${e.id}`);
  if (e.type === '问题域' && !e.question) P(`问题域缺核心问题: ${e.id}`);
}

// 边
const seen = new Set();
for (const ed of store.edges) {
  const et = edgeType(store.schema, ed.type);
  const a = store.byId.get(ed.from);
  const b = store.byId.get(ed.to);
  if (!et) { P(`未知关系类型: ${ed.type}`); continue; }
  if (!a) { P(`边起点不存在: ${ed.id} ${ed.from}`); continue; }
  if (!b) { P(`边终点不存在: ${ed.id} ${ed.to}`); continue; }
  if (a === b) P(`自环: ${ed.id}`);
  if (!canBeSide(et, 'from', a.type)) P(`端点类型不合法(起点): ${ed.id} ${a.type} -${et.label}-> ${b.type}`);
  if (!canBeSide(et, 'to', b.type)) P(`端点类型不合法(终点): ${ed.id} ${a.type} -${et.label}-> ${b.type}`);
  const key1 = `${ed.type}|${ed.from}|${ed.to}`;
  const key2 = et.symmetric ? `${ed.type}|${ed.to}|${ed.from}` : null;
  if (seen.has(key1) || (key2 && seen.has(key2))) P(`重复边: ${ed.id} ${a.name} -${et.label}-> ${b.name}`);
  seen.add(key1);
}

// 正文内部链接
for (const e of store.entries) {
  const links = [...(e.body || '').matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1]);
  for (const name of links) {
    const hit = store.entries.find((x) => x.name === name || (x.aliases || []).includes(name));
    if (!hit) P(`正文断链: ${e.name} → [[${name}]]`);
  }
}

// 孤立条目
for (const e of store.entries) {
  const n = (store.out.get(e.id) || []).length + (store.inc.get(e.id) || []).length;
  if (!n) W(`孤立条目（没有任何关系）: ${e.name}`);
}

// 每个分支要么有上级分支，要么下面挂着条目；根分支必须有子分支
for (const b of store.entries.filter((e) => e.type === '学科分支')) {
  const parent = (store.inc.get(b.id) || []).some((e) => e.type === 'branchof');
  const children = (store.out.get(b.id) || []).some((e) => e.type === 'branchof');
  const items = (store.inc.get(b.id) || []).filter((e) => e.type === 'branch').length;
  if (!parent && !children) P(`分支悬空（既无上级也无下级）: ${b.name}`);
  if (!children && !items) W(`分支下没有任何条目: ${b.name}`);
}

// 每个问题域至少一个理论；每个流派至少一个理论
for (const d of store.entries.filter((e) => e.type === '问题域')) {
  const th = (store.inc.get(d.id) || []).filter((e) => e.type === 'domain').map((e) => store.byId.get(e.from)).filter((x) => x && x.type === '理论');
  if (!th.length) W(`问题域下没有理论: ${d.name}`);
}
for (const s of store.entries.filter((e) => e.type === '流派')) {
  const th = (store.inc.get(s.id) || []).filter((e) => e.type === 'school').map((e) => store.byId.get(e.from)).filter((x) => x && x.type === '理论');
  if (!th.length) W(`流派下没有理论: ${s.name}`);
}

console.log('== 统计 ==');
const s = stats();
console.log(`条目 ${s.entries} / 关系 ${s.edges}`);
console.log('按类型:', JSON.stringify(s.byType));
console.log('按关系:', JSON.stringify(s.byEdge));

console.log('\n== 结构化正文覆盖 ==');
{
  const byType = {};
  for (const e of store.entries) {
    const t = (byType[e.type] = byType[e.type] || { n: 0, rich: 0 });
    t.n++;
    if (RICH[e.id]) t.rich++;
  }
  let tot = 0, cov = 0;
  for (const [t, v] of Object.entries(byType)) {
    tot += v.n; cov += v.rich;
    console.log(`  ${t}: ${v.rich}/${v.n}`);
  }
  console.log(`  合计: ${cov}/${tot}（${((cov / tot) * 100).toFixed(1)}%）`);
}

console.log('\n== 路径查询 ==');
for (const [a, b] of [['sc-firth', 'th-cda'], ['sc-malinowski', 'th-sfg'], ['sc-chomsky', 'th-cda'], ['sc-greenberg', 'cp-word-order'], ['wk-hu', 'cp-llm']]) {
  const steps = pathBetween(a, b);
  const A = store.byId.get(a), B = store.byId.get(b);
  if (!steps) { console.log(`✗ ${A.name} → ${B.name}: 不连通`); P(`路径不通: ${A.name}→${B.name}`); continue; }
  console.log(`✓ ${A.name} → ${B.name}（${steps.length} 跳）: ` + steps.map((x) => `[${x.et.label}] ${x.to.name}`).join(' → '));
}

console.log('\n== 学科分支树 ==');
const roots = store.entries.filter((e) => e.type === '学科分支' && !(store.inc.get(e.id) || []).some((x) => x.type === 'branchof'));
const walk = (id, depth) => {
  const b = store.byId.get(id);
  const kids = (store.out.get(id) || []).filter((e) => e.type === 'branchof').map((e) => e.to);
  const items = (store.inc.get(id) || []).filter((e) => e.type === 'branch').length;
  console.log(`${'  '.repeat(depth)}${b.name}（${items} 条目${kids.length ? `，${kids.length} 个子分支` : ''}）`);
  kids.forEach((k) => walk(k, depth + 1));
};
roots.forEach((r) => walk(r.id, 0));

console.log('\n== 只读关系查询 ==');
const rel = relationsOf('th-sfg');
for (const g of rel) console.log(`  ${g.et.label}: ${g.items.map((i) => `${i.label} ${i.other.name}`).join('；')}`);

console.log('\n== 写入与校验 ==');
const bad = validateEdge({ type: 'critique', from: 'cp-field', to: 'wk-ifg' });
console.log(`  非法边拦截: ${bad ? '✓ ' + bad : '✗ 没拦住'}`);
if (!bad) P('非法边没有被拦截');
const dup = validateEdge({ type: 'rival', from: 'th-tg', to: 'th-sfg' });
console.log(`  对称重复拦截: ${dup ? '✓ ' + dup : '✗ 没拦住'}`);
if (!dup) P('对称重复边没有被拦截');
const e1 = await saveEdge({ type: 'apply', from: 'mt-discourse', to: 'br-stylistics' });
console.log(`  新增边: ✓ ${e1.id}`);
await removeEdge(e1.id);
const tmp = await saveEntry({ type: '概念', name: '__自检临时__', aliases: [], year: 2000, summary: 'x' });
await removeEntry(tmp.id);
console.log('  条目增删: ✓');

const dump = exportAll();
console.log(`  导出: ✓ ${JSON.stringify(dump).length} 字符`);

console.log('\n== 搜索 ==');
for (const q of ['语域', 'register', '语境']) {
  console.log(`  "${q}": ${search(q).slice(0, 5).map((e) => e.name).join('、')}`);
}

console.log('\n== 内置数据升版（保留自建条目） ==');
{
  const mine = await saveEntry({ type: '概念', name: '__自建条目__', aliases: [], year: 2024, summary: '用户自建' });
  const myEdge = await saveEdge({ type: 'concept', from: 'th-sfg', to: mine.id });
  const before = store.entries.length;
  await db.put('meta', { key: 'seeded', value: true, schemaId: 'linguistics', version: SEED_VERSION - 1 });
  await init(); // 触发升版
  const kept = !!store.byId.get(mine.id);
  const edgeKept = store.edges.some((e) => e.id === myEdge.id);
  const backup = (await db.getAll('meta')).find((m) => m.key === 'backup-v' + (SEED_VERSION - 1));
  console.log(`  升版前 ${before} 条 → 升版后 ${store.entries.length} 条`);
  console.log(`  自建条目保留: ${kept ? '✓' : '✗'} / 自建关系保留: ${edgeKept ? '✓' : '✗'} / 旧数据备份: ${backup ? '✓' : '✗'}`);
  if (!kept) P('升版后自建条目丢了');
  if (!edgeKept) P('升版后自建关系丢了');
  if (!backup) P('升版前没有备份');
  await removeEntry(mine.id);
}

console.log('\n== 结论 ==');
if (problems.length) {
  console.log(`✗ ${problems.length} 个问题:`);
  problems.forEach((p) => console.log('  - ' + p));
} else console.log('✓ 无硬性问题');
if (warn.length) {
  console.log(`! ${warn.length} 个提醒:`);
  warn.forEach((p) => console.log('  - ' + p));
} else console.log('✓ 无提醒');
process.exit(problems.length ? 1 : 0);
