import {feedback} from '../feedback.js'
import {references,refNotice,sourceLabel,citation} from '../references.js'
// 详情页：卡片 + 局部关系图 + 关系分组（正反两侧自动合并）+ 路径探索
import { h, typeChip, edgeChip, renderBody, toast, fmtYear } from '../ui.js';
import { CONFIG } from '../config.js';
import { store, getEntry, relationsOf, pathBetween, edgesOut, edgesIn } from '../store.js';
import { edgeType } from '../schema.js';
import { card, entryChip, href, resolveByName, edgeKindLabel, edgeStyle, emptyBox } from '../common.js';
import { renderGraph } from '../graph.js';
import { favButton } from '../fav.js';
import { openEntryEditor, openRelationSheet, deleteEdgeWithConfirm } from '../editor.js';

const depthState = { depth: 1 };

export function renderDetail(root, id) {
  const e = getEntry(id);
  root.innerHTML = '';
  if (!e) {
    root.appendChild(emptyBox('这个条目不存在或已被删除'));
    root.appendChild(h('a', { class: 'btn', href: '#/' }, '回到总览'));
    return;
  }

  // ── 头部 ──
  const head = h(
    'header',
    { class: 'detail-head' },
    h(
      'div',
      { class: 'detail-top' },
      typeChip(e.type, store.schema),
      h('span', { class: 'muted' }, fmtYear(e)),
      h('span', { class: 'spacer' }),
      favButton(e.id, { label: true }),
      CONFIG.allowEdit
        ? h('button', { class: 'ghost', onclick: () => openEntryEditor(e, { onSaved: () => renderDetail(root, e.id), onDeleted: () => (location.hash = '#/') }) }, '编辑')
        : null,
      CONFIG.allowEdit
        ? h('button', { class: 'primary', onclick: () => openRelationSheet(e.id, { onDone: () => renderDetail(root, e.id) }) }, '＋ 加关系')
        : null
    ),
    h('h1', {}, e.name),
    e.aliases && e.aliases.length ? h('p', { class: 'aliases' }, e.aliases.join(' · ')) : null,
    e.summary ? h('p', { class: 'summary' }, e.summary) : null,
    e.question ? h('p', { class: 'question big' }, e.question) : null
  );
  root.appendChild(head);
  detailTools(root,e);
  // ── 正文 ──
  if (e.body) {
    root.appendChild(
      card(
        '知识详解',
        renderBody(e.body, {
          resolve: resolveByName,
          onLink: (name) => {
            if (!CONFIG.allowEdit) {
              toast(`库里还没有「${name}」这个条目`, 'info');
              return;
            }
            if (confirm(`库里还没有「${name}」，现在创建吗？`)) {
              openEntryEditor({ type: '概念', name, aliases: [], year: null, period: '', summary: '', question: '', body: '' }, { onSaved: (s) => (location.hash = href(s.id)) });
            }
          },
        })
      )
    );
  }



  const refs=references(e,store)
  async function copyRefs(items){
    const text=items.map(citation).join('\n\n')
    try{await navigator.clipboard.writeText(text);toast('书目信息已复制')}catch{prompt('复制书目信息',text)}
  }
  const citations=refs.map(r=>h('li',{},
    h('div',{class:'refHeading'},h('span',{class:'refTag'},r.kind),r.scope&&h('strong',{},r.scope)),
    h('p',{},r.text),
    r.location&&h('div',{class:'refLocation'},'查阅位置 · '+r.location),
    h('div',{class:'actions'},
      r.id&&r.id!==e.id?h('a',{class:'txtLink',href:href(r.id)},'阅读书目'):null,
      h('a',{class:'txtLink',target:'_blank',rel:'noopener noreferrer',href:r.url},sourceLabel(r)+' ↗'),
      h('button',{class:'keyword',onclick:()=>copyRefs([r])},'复制书目'))))
  root.append(h('section',{id:'references',class:'card refs'},
    h('div',{class:'refHeading'},h('h2',{},'参考文献'),
      refs.length>1&&h('button',{class:'keyword',onclick:()=>copyRefs(refs)},'复制全部书目')),
    h('p',{class:'subtle'},refNotice(refs)),h('ol',{},citations)))
  root.append(feedback(e))
  // ── 局部关系图 ──
  const graphHost = h('div', { class: 'graph-host' });
  const toggle = h(
    'div',
    { class: 'seg' },
    h('button', { class: depthState.depth === 1 ? 'on' : '', onclick: () => ((depthState.depth = 1), draw()) }, '1 跳'),
    h('button', { class: depthState.depth === 2 ? 'on' : '', onclick: () => ((depthState.depth = 2), draw()) }, '2 跳')
  );
  function draw() {
    for (const b of toggle.children) b.className = b.textContent.startsWith(String(depthState.depth)) ? 'on' : '';
    const { nodes, edges } = subgraph(e.id, depthState.depth);
    renderGraphInto(graphHost, nodes, edges, e.id, (nid) => (location.hash = href(nid)), {
      showEdgeLabels: nodes.length <= 12,
      height: nodes.length > 14 ? 460 : 400,
    });
  }
  root.appendChild(
    card(
      h('div', { class: 'card-title-row' }, h('h2', {}, '局部关系图'), toggle),
      graphHost,
      h('div', { class: 'legend' }, legend(e.id))
    )
  );
  draw();

  // ── 关系分组 ──
  const groups = relationsOf(e.id);
  const relBox = h('div', { class: 'rel-groups' });
  if (!groups.length) relBox.appendChild(emptyBox(CONFIG.allowEdit ? '还没有任何关系。点右上角「＋ 加关系」。' : '这个条目还没有任何关系。'));
  // 按 关系 / 层级归属 / 辅助关联 分大组
  const order = ['relation', 'hierarchy', 'association'];
  for (const kind of order) {
    const gs = [];
    for (const g of groups) {
      const bySide = new Map();
      for (const it of g.items) {
        const k = it.side;
        if (!bySide.has(k)) bySide.set(k, { label: it.label, items: [] });
        bySide.get(k).items.push(it);
      }
      for (const [side, grp] of bySide) gs.push({ et: g.et, kind: it_kind(g.et), side, ...grp });
    }
    const mine = gs.filter((g) => g.kind === kind);
    if (!mine.length) continue;
    relBox.appendChild(h('h3', { class: 'rel-kind' }, edgeKindLabel(kind)));
    for (const g of mine) {
      relBox.appendChild(
        h(
          'div',
          { class: 'rel-group' },
          h('div', { class: 'rel-group-head' }, edgeChip(g.et, g.label), h('span', { class: 'muted' }, g.et ? g.et.desc : '')),
          h(
            'div',
            { class: 'rel-items' },
            g.items.map((it) =>
              h(
                'span',
                { class: 'rel-item' },
                entryChip(it.other),
                CONFIG.allowEdit
                  ? h(
                      'button',
                      {
                        class: 'x',
                        title: '删除这条关系',
                        onclick: async () => {
                          const ok = await deleteEdgeWithConfirm(it.edge, `${e.name} ${it.label} ${it.other ? it.other.name : ''}`);
                          if (ok) renderDetail(root, e.id);
                        },
                      },
                      '✕'
                    )
                  : null
              )
            )
          )
        )
      );
    }
  }
  root.appendChild(card('关系', h('p', { class: 'card-note' }, '选择相关条目，继续探索。'), relBox));

  // ── 路径探索 ──
  const pathHost = h('div', { class: 'path-host' });
  const targetSel = h('select', { class: 'input' }, h('option', { value: '' }, '选择目标条目…'));
  for (const t of store.schema.entityTypes) {
    const og = h('optgroup', { label: t.label });
    store.entries
      .filter((x) => x.type === t.id && x.id !== e.id)
      .sort((a, b) => (a.year || 9999) - (b.year || 9999))
      .forEach((x) => og.appendChild(h('option', { value: x.id }, x.name)));
    targetSel.appendChild(og);
  }
  const kindBoxes = ['relation', 'hierarchy', 'association'].map((k) =>
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, dataset: { kind: k } }), edgeKindLabel(k))
  );
  root.appendChild(
    card(
      '从这里到…',
      h('p', { class: 'card-note' }, '多跳路径查询：看两个条目之间最短的关系链，每一步都标出关系类型。'),
      h('div', { class: 'path-form' }, targetSel, h('div', { class: 'checks' }, kindBoxes), h('button', { class: 'primary', onclick: run }, '找路径')),
      pathHost
    )
  );
  function run() {
    const target = targetSel.value;
    pathHost.innerHTML = '';
    if (!target) return toast('先选一个目标', 'err');
    const kinds = kindBoxes.filter((b) => b.querySelector('input').checked).map((b) => b.querySelector('input').dataset.kind);
    const steps = pathBetween(e.id, target, { kinds });
    if (!steps) {
      pathHost.appendChild(emptyBox('按当前选中的关系类别，' + `「${e.name}」与「${getEntry(target).name}」之间没有连通路径。`));
      return;
    }
    pathHost.appendChild(renderPathSteps(steps));
  }
}

function it_kind(et) {
  return et ? et.kind : 'relation';
}

// 取 n 跳子图
export function subgraph(centerId, depth = 1, { kinds } = {}) {
  const included = new Set([centerId]);
  let frontier = [centerId];
  for (let d = 0; d < depth; d++) {
    const next = [];
    for (const id of frontier) {
      for (const ed of [...edgesOut(id), ...edgesIn(id)]) {
        const et = edgeType(store.schema, ed.type);
        if (kinds && et && !kinds.includes(et.kind)) continue;
        const other = ed.from === id ? ed.to : ed.from;
        if (!included.has(other)) {
          included.add(other);
          next.push(other);
        }
      }
    }
    frontier = next;
  }
  const nodes = [...included].map((id) => getEntry(id)).filter(Boolean);
  const edges = store.edges.filter((ed) => included.has(ed.from) && included.has(ed.to));
  return { nodes, edges };
}

export function renderGraphInto(host, entries, edges, centerId, onNode, { showEdgeLabels = true, height = 420 } = {}) {
  const deg = new Map();
  for (const ed of edges) {
    deg.set(ed.from, (deg.get(ed.from) || 0) + 1);
    deg.set(ed.to, (deg.get(ed.to) || 0) + 1);
  }
  const nodes = entries.map((e) => {
    const t = store.schema.entityTypes.find((x) => x.id === e.type);
    return {
      id: e.id,
      label: e.name,
      typeLabel: e.type,
      color: t ? t.color : '#888',
      r: e.id === centerId ? 20 : 11 + Math.min(deg.get(e.id) || 0, 8) * 1.6,
    };
  });
  const es = edges.map((ed) => {
    const et = edgeType(store.schema, ed.type);
    const st = edgeStyle(et);
    return {
      source: ed.from,
      target: ed.to,
      color: st.color,
      dash: st.dash,
      arrow: et ? !et.symmetric : false,
      label: et ? et.label : ed.type,
      width: et && et.kind === 'relation' ? 2 : 1.3,
      opacity: et && et.kind === 'relation' ? 0.85 : 0.55,
    };
  });
  renderGraph(host, { nodes, edges: es, centerId, onNode, showEdgeLabels, height });
}

function legend(centerId) {
  const used = new Set();
  for (const ed of [...edgesOut(centerId), ...edgesIn(centerId)]) {
    const a = getEntry(ed.from);
    const b = getEntry(ed.to);
    if (a) used.add(a.type);
    if (b) used.add(b.type);
  }
  const items = [];
  items.push(h('span', { class: 'legend-title' }, '节点'));
  for (const t of store.schema.entityTypes) {
    if (!used.has(t.id)) continue;
    items.push(h('span', { class: 'legend-item' }, h('i', { style: `background:${t.color}` }), t.label));
  }
  items.push(h('span', { class: 'legend-title' }, '连线'));
  items.push(h('span', { class: 'legend-item' }, h('i', { class: 'line solid' }), '关系'));
  items.push(h('span', { class: 'legend-item' }, h('i', { class: 'line dash' }), '层级归属'));
  items.push(h('span', { class: 'legend-item' }, h('i', { class: 'line dot' }), '辅助关联'));
  return items;
}

export function renderPathSteps(steps) {
  const box = h('div', { class: 'path-steps' });
  steps.forEach((s, i) => {
    if (i === 0) box.appendChild(h('div', { class: 'path-node' }, entryChip(s.from)));
    box.appendChild(
      h(
        'div',
        { class: 'path-step' },
        h('span', { class: 'path-arrow' }, '↓'),
        edgeChip(s.et, `${s.from.name} ${s.et ? (s.edge.from === s.from.id ? s.et.forward : s.et.inverse) : ''} ${s.to.name}`)
      )
    );
    box.appendChild(h('div', { class: 'path-node' }, entryChip(s.to)));
  });
  box.appendChild(h('p', { class: 'muted note' }, `共 ${steps.length} 跳`));
  return box;
}

import {detailTools} from '../study.js'
