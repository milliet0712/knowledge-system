// 种子数据构造器：各 seed 模块往这里追加条目与关系。
// 约定：
//   1. 关系只写一次、一条边，正向反向都由查询得到（"只写一次"铁律）。
//   2. 每个条目在 E() 里顺手声明归属（br 分支 / sc 流派 / dm 问题域 / by 提出者），
//      避免"写完条目再回头补一堆边"漏连。
//   3. 正文里的 [[名称]] 必须能在库里解析（tools/check.mjs 会查断链）。

export const entries = [];
export const edges = [];

export function E(type, id, name, o = {}) {
  entries.push({
    id,
    type,
    name,
    aliases: o.a || [],
    year: o.y == null ? null : o.y,
    period: o.p || '',
    summary: o.s || '',
    question: o.q || '',
    body: o.b || '',
  });
  if (o.br) R('branch', id, o.br);
  if (o.sc) R('school', id, o.sc);
  if (o.dm || o.dm2) R('domain', id, [o.dm, o.dm2].flat().filter(Boolean));
  if (o.by) R('propose', id, o.by);
  if (o.cn) R('concept', id, o.cn);
  if (o.ct) R('contain', id, o.ct);
  if (o.up) R('inherit', id, o.up);
  if (o.cr) R('critique', id, o.cr);
  if (o.rv) R('rival', id, o.rv);
  if (o.cp) R('complement', id, o.cp);
  if (o.ig) R('influence', id, o.ig);
  if (o.cg) R('cognate', id, o.cg);
  if (o.ap) R('apply', id, o.ap);
  if (o.mt) R('method', id, o.mt);
  if (o.wk) R('work', id, o.wk);
  return id;
}

// R('branch', 'th-tg', 'br-syntax', 'br-formal') —— 目标可以是多个
export function R(type, from, ...tos) {
  for (const to of tos.flat()) edges.push([type, from, to]);
}

export const B = (id, name, o) => E('学科分支', id, name, o); // 分支
export const T = (id, name, o) => E('理论', id, name, o);
export const S = (id, name, o) => E('学者', id, name, o);
export const C = (id, name, o) => E('概念', id, name, o);
export const G = (id, name, o) => E('流派', id, name, o);
export const D = (id, name, o) => E('问题域', id, name, o);
export const W = (id, name, o) => E('著作', id, name, o);
export const M = (id, name, o) => E('方法', id, name, o);
