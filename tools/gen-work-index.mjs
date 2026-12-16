import { SEED } from '../js/seed.js';
import { readFileSync, writeFileSync } from 'node:fs';

const byWk = {};
for (const e of SEED.edges) { if (e.type !== 'work') continue; (byWk[e.to] ||= []).push(e.from); }
const map = new Map(SEED.entries.map((e) => [e.id, e]));

const lines = ['// 21 本"什么是…"分册的"本书已收录知识点"清单。',
  '// 由 tools/gen-work-index.mjs 生成：把每本书关联的知识点回写进著作正文，',
  '// 让著作条目页直接列出本库从该书吸收了哪些概念，而不是只写一句简介。',
  "import { entries } from './kit.js';",
  '',
  'const INDEX = {'];
for (const w of SEED.entries.filter((x) => x.type === '著作' && /^wk-shenme/.test(x.id))) {
  const from = (byWk[w.id] || []).filter((f) => !/^br-/.test(f)).map((f) => map.get(f)).filter(Boolean);
  lines.push(`  '${w.id}': [`);
  for (const e of from) lines.push(`    ['${e.name}', '${e.id}'],`);
  lines.push('  ],');
}
lines.push('};');
lines.push(`
for (const e of entries) {
  const list = INDEX[e.id];
  if (!list) continue;
  const names = list.map(([n]) => n).join('、');
  const links = list.map(([n, id]) => \`[[\${n}]]\`).join('、');
  e.body = \`\${e.body}\\n\\n【本书收录】本库已从该书吸收 \${list.length} 个知识点：\${links}。\\n\\n【检索提示】想按书查阅，点上方任一知识点即可进入；也可在「条目」页按分支筛选，看该分支下由本书贡献的全部内容。\`;
}
`);
writeFileSync(new URL('../js/seed/22-shenme-index.js', import.meta.url), lines.join('\n'), 'utf8');
console.log('已生成 js/seed/22-shenme-index.js');
