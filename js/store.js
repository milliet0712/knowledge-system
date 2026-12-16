// 内存索引 + 查询引擎 + 写入。数据量在万级以内，全量放内存最省事，也最快。
import { db } from './db.js';
import { CONFIG } from './config.js';
import { DEFAULT_SCHEMA, edgeType, edgeLabel, canBeSide } from './schema.js';
import { SEED } from './seed.js';

const listeners = new Set();

export const store = {
  schema: DEFAULT_SCHEMA,
  entries: [],
  edges: [],
  byId: new Map(),
  out: new Map(),
  inc: new Map(),
  ready: false,
};

const clone = (o) => JSON.parse(JSON.stringify(o));

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit() {
  listeners.forEach((fn) => fn());
}

export const uid = (p = 'x') =>
  p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function reindex() {
  store.byId = new Map(store.entries.map((e) => [e.id, e]));
  store.out = new Map();
  store.inc = new Map();
  for (const e of store.edges) {
    if (!store.out.has(e.from)) store.out.set(e.from, []);
    if (!store.inc.has(e.to)) store.inc.set(e.to, []);
    store.out.get(e.from).push(e);
    store.inc.get(e.to).push(e);
  }
}

// ───────── 初始化 ─────────
// 内置数据的 id 是稳定的；用户自建的条目 id 由 uid() 生成，两者不会撞。
// 内置关系的 id 形如 e1/e2/…（种子生成），用户自建关系的 id 形如 e<时间戳>，据此区分。
const SEED_EDGE_ID = /^e\d{1,6}$/;

function edgeKey(e) {
  const et = edgeType(DEFAULT_SCHEMA, e.type);
  return et && et.symmetric
    ? `${e.type}|${[e.from, e.to].sort().join('|')}`
    : `${e.type}|${e.from}|${e.to}`;
}

async function writeSeed() {
  await db.clear('entries');
  await db.clear('edges');
  await db.putMany('entries', SEED.entries);
  await db.putMany('edges', SEED.edges);
  await db.put('meta', {
    key: 'seeded',
    value: true,
    schemaId: SEED.schemaId,
    version: SEED.version,
  });
}

// 内置数据升版：内置条目与关系整体换成新版，用户自建的条目和关系保留。
// 刷新前会把旧数据整份备份到 meta 里（key: backup-v<旧版本号>），万一不对还能找回。
async function migrateSeed(entries, edges, oldVersion) {
  const seedIds = new Set(SEED.entries.map((e) => e.id));
  const dropped = new Set(SEED.dropped || []);
  const customEntries = entries.filter((e) => !seedIds.has(e.id) && !dropped.has(e.id));
  const keepIds = new Set([...seedIds, ...customEntries.map((e) => e.id)]);
  const seedEdgeKeys = new Set(SEED.edges.map(edgeKey));
  const customEdges = edges.filter(
    (e) =>
      !SEED_EDGE_ID.test(e.id) &&
      keepIds.has(e.from) &&
      keepIds.has(e.to) &&
      !seedEdgeKeys.has(edgeKey(e))
  );

  await db.put('meta', {
    key: 'backup-v' + oldVersion,
    value: { entries, edges },
    at: new Date().toISOString(),
  });
  await writeSeed();
  if (customEntries.length) await db.putMany('entries', customEntries);
  if (customEdges.length) await db.putMany('edges', customEdges);
  return { customEntries, customEdges };
}

export async function init() {
  const [entries, edges, meta] = await Promise.all([
    db.getAll('entries'),
    db.getAll('edges'),
    db.getAll('meta'),
  ]);
  const seeded = meta.find((m) => m.key === 'seeded');
  if (!entries.length || !seeded) {
    await writeSeed();
    store.entries = clone(SEED.entries);
    store.edges = clone(SEED.edges);
  } else if ((seeded.version || 1) !== SEED.version) {
    const { customEntries, customEdges } = await migrateSeed(
      entries,
      edges,
      seeded.version || 1
    );
    store.entries = [...clone(SEED.entries), ...customEntries];
    store.edges = [...clone(SEED.edges), ...customEdges];
  } else {
    store.entries = entries;
    store.edges = edges;
  }
  const custom = meta.find((m) => m.key === 'schema');
  store.schema = custom ? custom.value : DEFAULT_SCHEMA;
  reindex();
  store.ready = true;
  emit();
}

// ───────── 读取 ─────────
export const getEntry = (id) => store.byId.get(id) || null;
export const listByType = (type) =>
  store.entries.filter((e) => e.type === type).sort(byYearThenName);

function byYearThenName(a, b) {
  const ya = a.year || 9999;
  const yb = b.year || 9999;
  if (ya !== yb) return ya - yb;
  return a.name.localeCompare(b.name, 'zh');
}
export { byYearThenName };

export const edgesOut = (id) => store.out.get(id) || [];
export const edgesIn = (id) => store.inc.get(id) || [];

// 某条边在"以 id 为视角"时的显示：对方是谁、什么关系、属于哪类
export function describeEdge(edge, perspectiveId) {
  const et = edgeType(store.schema, edge.type);
  const isFrom = edge.from === perspectiveId;
  const otherId = isFrom ? edge.to : edge.from;
  const other = getEntry(otherId);
  const self = getEntry(perspectiveId);
  return {
    edge,
    et,
    kind: et ? et.kind : 'relation',
    other,
    side: isFrom ? 'from' : 'to',
    label: et ? edgeLabel(et, isFrom ? 'from' : 'to', self ? self.type : '') : edge.type,
  };
}

// 一个条目的全部关系，按关系类型分组
export function relationsOf(id, { kinds } = {}) {
  const all = [...edgesOut(id), ...edgesIn(id)].map((e) => describeEdge(e, id));
  const filtered = kinds ? all.filter((r) => kinds.includes(r.kind)) : all;
  const groups = new Map();
  for (const r of filtered) {
    const key = r.et ? r.et.id : r.edge.type;
    if (!groups.has(key)) groups.set(key, { et: r.et, items: [] });
    groups.get(key).items.push(r);
  }
  return Array.from(groups.values());
}

// 无向邻接（用于路径搜索和图谱布局）
export function adjacency({ kinds } = {}) {
  const adj = new Map();
  for (const e of store.edges) {
    const et = edgeType(store.schema, e.type);
    if (kinds && et && !kinds.includes(et.kind)) continue;
    if (!adj.has(e.from)) adj.set(e.from, []);
    if (!adj.has(e.to)) adj.set(e.to, []);
    adj.get(e.from).push(e);
    adj.get(e.to).push(e);
  }
  return adj;
}

// 多跳路径：BFS 找最短关系链，返回带关系说明的步骤
export function pathBetween(fromId, toId, { kinds, maxHops = 6 } = {}) {
  if (!getEntry(fromId) || !getEntry(toId)) return null;
  if (fromId === toId) return [];
  const adj = adjacency({ kinds });
  const prev = new Map([[fromId, null]]);
  const queue = [fromId];
  while (queue.length) {
    const cur = queue.shift();
    const depth = depthOf(prev, cur);
    if (depth >= maxHops) continue;
    for (const e of adj.get(cur) || []) {
      const nxt = e.from === cur ? e.to : e.from;
      if (prev.has(nxt)) continue;
      prev.set(nxt, { from: cur, edge: e });
      if (nxt === toId) return buildPath(prev, fromId, toId);
      queue.push(nxt);
    }
  }
  return null;
}
function depthOf(prev, id) {
  let d = 0;
  let cur = id;
  while (prev.get(cur)) {
    d++;
    cur = prev.get(cur).from;
  }
  return d;
}
function buildPath(prev, fromId, toId) {
  const steps = [];
  let cur = toId;
  while (cur !== fromId) {
    const step = prev.get(cur);
    steps.unshift({
      from: getEntry(step.from),
      to: getEntry(cur),
      edge: step.edge,
      et: edgeType(store.schema, step.edge.type),
    });
    cur = step.from;
  }
  return steps;
}

export function search(q) {
  const s = (q || '').trim().toLowerCase();
  if (!s) return [];
  const hits = [];
  for (const e of store.entries) {
    let score = 0;
    if (e.name.toLowerCase().includes(s)) score += 10;
    if ((e.aliases || []).some((a) => a.toLowerCase().includes(s))) score += 6;
    if ((e.summary || '').toLowerCase().includes(s)) score += 3;
    if ((e.question || '').toLowerCase().includes(s)) score += 3;
    if ((e.body || '').toLowerCase().includes(s)) score += 1;
    if (score) hits.push({ entry: e, score });
  }
  return hits.sort((a, b) => b.score - a.score || byYearThenName(a.entry, b.entry)).map((h) => h.entry);
}

// ───────── 写入 ─────────
// 只读模式下（CONFIG.allowEdit === false）所有写入入口一律拒绝。
// 这是最后一道闸：即使有人绕过界面直接调函数，也改不动知识库数据。
function assertWritable() {
  if (!CONFIG.allowEdit) throw new Error('当前为只读模式，无法修改知识库');
}

export function validateEdge({ type, from, to }) {
  const et = edgeType(store.schema, type);
  if (!et) return '未知的关系类型';
  const a = getEntry(from);
  const b = getEntry(to);
  if (!a || !b) return '端点不存在';
  if (from === to) return '不能连到自己';
  if (!canBeSide(et, 'from', a.type)) return `「${et.label}」的起点不能是${a.type}`;
  if (!canBeSide(et, 'to', b.type)) return `「${et.label}」的终点不能是${b.type}`;
  const dup = store.edges.find(
    (e) =>
      e.type === type &&
      ((e.from === from && e.to === to) ||
        (et.symmetric && e.from === to && e.to === from))
  );
  if (dup) return '这条关系已经存在';
  return null;
}

export async function saveEntry(entry) {
  assertWritable();
  const clean = {
    id: entry.id || uid('n'),
    type: entry.type,
    name: (entry.name || '').trim(),
    aliases: (entry.aliases || []).filter(Boolean),
    year: entry.year ? Number(entry.year) : null,
    period: entry.period || '',
    summary: entry.summary || '',
    question: entry.question || '',
    body: entry.body || '',
  };
  if (!clean.name) throw new Error('名称不能为空');
  const i = store.entries.findIndex((e) => e.id === clean.id);
  if (i >= 0) store.entries[i] = clean;
  else store.entries.push(clean);
  await db.put('entries', clean);
  reindex();
  emit();
  return clean;
}

export async function removeEntry(id) {
  assertWritable();
  const related = [...edgesOut(id), ...edgesIn(id)];
  store.entries = store.entries.filter((e) => e.id !== id);
  store.edges = store.edges.filter((e) => e.from !== id && e.to !== id);
  await db.del('entries', id);
  for (const e of related) await db.del('edges', e.id);
  reindex();
  emit();
}

export async function saveEdge({ type, from, to }) {
  assertWritable();
  const err = validateEdge({ type, from, to });
  if (err) throw new Error(err);
  const edge = { id: uid('e'), type, from, to };
  store.edges.push(edge);
  await db.put('edges', edge);
  reindex();
  emit();
  return edge;
}

export async function removeEdge(id) {
  assertWritable();
  store.edges = store.edges.filter((e) => e.id !== id);
  await db.del('edges', id);
  reindex();
  emit();
}

// ───────── 导入导出 ─────────
export function exportAll() {
  return {
    app: 'kb-app',
    version: 1,
    exportedAt: new Date().toISOString(),
    schema: store.schema,
    entries: store.entries,
    edges: store.edges,
  };
}

export async function importAll(data, { mode = 'replace' } = {}) {
  assertWritable();
  if (!data || !Array.isArray(data.entries) || !Array.isArray(data.edges)) {
    throw new Error('文件格式不对：需要包含 entries 和 edges');
  }
  const schema = data.schema && data.schema.entityTypes ? data.schema : store.schema;
  if (mode === 'replace') {
    await db.clear('entries');
    await db.clear('edges');
    store.entries = [];
    store.edges = [];
  }
  const known = new Set(store.entries.map((e) => e.id));
  const newEntries = data.entries.filter((e) => e && e.id && e.name && !known.has(e.id));
  const ids = new Set([...known, ...newEntries.map((e) => e.id)]);
  const newEdges = data.edges.filter((e) => e && e.type && ids.has(e.from) && ids.has(e.to));
  await db.putMany('entries', newEntries);
  await db.putMany('edges', newEdges);
  store.entries.push(...newEntries);
  store.edges.push(...newEdges);
  store.schema = schema;
  await db.put('meta', { key: 'schema', value: schema });
  reindex();
  emit();
  return { entries: newEntries.length, edges: newEdges.length };
}

export async function resetSeed() {
  assertWritable();
  await writeSeed();
  await db.del('meta', 'schema');
  store.entries = clone(SEED.entries);
  store.edges = clone(SEED.edges);
  store.schema = DEFAULT_SCHEMA;
  reindex();
  emit();
}

export function stats() {
  const byType = {};
  for (const e of store.entries) byType[e.type] = (byType[e.type] || 0) + 1;
  const byEdge = {};
  for (const e of store.edges) byEdge[e.type] = (byEdge[e.type] || 0) + 1;
  return { entries: store.entries.length, edges: store.edges.length, byType, byEdge };
}
