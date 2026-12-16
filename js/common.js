// 各视图共用的小组件与查询
import { h, typeChip, fmtYear } from './ui.js';
import { store, getEntry, edgesOut, edgesIn } from './store.js';
import { entityType, edgeType } from './schema.js';
import { favButton } from './fav.js';

export const href = (id) => `#/e/${encodeURIComponent(id)}`;

// 可点击的条目胶囊
export function entryChip(e, { small = false, showType = true } = {}) {
  if (!e) return h('span', { class: 'chip missing' }, '（已删除）');
  return h(
    'a',
    { class: 'chip chip-entry' + (small ? ' small' : ''), href: href(e.id), style: `--c:${typeColor(e.type)}` },
    showType ? h('span', { class: 'dot' }) : null,
    e.name
  );
}

export function typeColor(type) {
  const t = entityType(store.schema, type);
  return t ? t.color : '#888';
}

export function entryRow(e, { fav = true } = {}) {
  return h(
    'div',
    { class: 'row-item' },
    h(
      'a',
      { class: 'row-link', href: href(e.id) },
      h('div', { class: 'row-main' }, h('span', { class: 'row-name' }, e.name), typeChip(e.type, store.schema, { small: true })),
      h('div', { class: 'row-sub' }, [fmtYear(e) ? h('span', { class: 'muted' }, fmtYear(e)) : null, h('span', { class: 'muted clamp' }, e.summary || '')])
    ),
    fav ? favButton(e.id) : null
  );
}

export function resolveByName(name) {
  const s = (name || '').trim();
  return (
    store.entries.find((e) => e.name === s) ||
    store.entries.find((e) => (e.aliases || []).some((a) => a === s)) ||
    null
  );
}

// 从 id 出发、沿某关系类型走一步得到的条目
export function step(id, edgeTypeId, dir = 'out') {
  const list = dir === 'out' ? edgesOut(id) : edgesIn(id);
  return list
    .filter((e) => e.type === edgeTypeId)
    .map((e) => getEntry(dir === 'out' ? e.to : e.from))
    .filter(Boolean);
}

// 反向：谁通过 edgeTypeId 指向了 targetId
export function pointingTo(targetId, edgeTypeId) {
  return edgesIn(targetId)
    .filter((e) => e.type === edgeTypeId)
    .map((e) => getEntry(e.from))
    .filter(Boolean);
}

export function card(title, ...children) {
  return h('section', { class: 'card' }, title ? h('h2', { class: 'card-title' }, title) : null, ...children);
}

export function sectionTitle(text, sub) {
  return h('div', { class: 'sec-head' }, h('h2', {}, text), sub ? h('span', { class: 'muted' }, sub) : null);
}

export function emptyBox(text) {
  return h('div', { class: 'empty' }, text);
}

export function edgeKindLabel(kind) {
  return { relation: '关系', hierarchy: '层级归属', association: '辅助关联' }[kind] || kind;
}

export function edgeStyle(et) {
  if (!et) return { color: '#999', dash: '' };
  const dash = et.kind === 'hierarchy' ? '6 4' : et.kind === 'association' ? '2 4' : '';
  return { color: et.color, dash };
}

export { edgeType, entityType };
