// 谱系时间线 / 阵营对比矩阵 / 路径探索
import { h, typeChip, edgeChip, toast } from '../ui.js';
import { store, getEntry, pathBetween } from '../store.js';
import { edgeType } from '../schema.js';
import { card, entryChip, entryRow, href, step, pointingTo, emptyBox, edgeKindLabel, edgeStyle } from '../common.js';
import { renderGraphInto, renderPathSteps } from './detail.js';

const typesOn = new Set(['理论', '概念', '著作', '方法', '学者']);

// ───────── 谱系 ─────────
export function renderLineage(root) {
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'list-head' }, h('h1', {}, '谱系与时间线')));

  // 继承链图
  const inheritEdges = store.edges.filter((e) => e.type === 'inherit');
  const ids = new Set();
  for (const e of inheritEdges) {
    ids.add(e.from);
    ids.add(e.to);
  }
  const entries = [...ids].map(getEntry).filter(Boolean);
  const graphHost = h('div', { class: 'graph-host' });
  root.appendChild(
    card(
      '继承链',
      h('p', { class: 'card-note' }, '只画「继承/发展」这一种关系，所以是清晰的时间链，不会变成毛球。'),
      graphHost
    )
  );
  if (!entries.length) graphHost.appendChild(emptyBox('还没有继承关系'));
  else renderGraphInto(graphHost, entries, inheritEdges, null, (id) => (location.hash = href(id)), { showEdgeLabels: false, height: 380 });

  // 时间线
  const filters = h('div', { class: 'filter-row' });
  for (const t of store.schema.entityTypes) {
    filters.appendChild(
      h(
        'button',
        {
          class: 'filter' + (typesOn.has(t.id) ? ' on' : ''),
          style: `--c:${t.color}`,
          onclick: (ev) => {
            if (typesOn.has(t.id)) typesOn.delete(t.id);
            else typesOn.add(t.id);
            ev.target.classList.toggle('on');
            draw();
          },
        },
        `${t.icon} ${t.label}`
      )
    );
  }
  const tl = h('div', { class: 'timeline' });
  root.appendChild(card(h('div', { class: 'card-title-row' }, h('h2', {}, '时间线'), filters), tl));

  function draw() {
    tl.innerHTML = '';
    const items = store.entries
      .filter((e) => typesOn.has(e.type) && e.year)
      .sort((a, b) => a.year - b.year);
    if (!items.length) return tl.appendChild(emptyBox('没有带年份的条目'));
    let decade = null;
    for (const e of items) {
      const d = Math.floor(e.year / 10) * 10;
      if (d !== decade) {
        decade = d;
        tl.appendChild(h('div', { class: 'tl-decade' }, `${d}s`));
      }
      const schools = step(e.id, 'school');
      tl.appendChild(
        h(
          'a',
          { class: 'tl-item', href: href(e.id) },
          h('span', { class: 'tl-year' }, String(e.year)),
          h('span', { class: 'tl-dot', style: `--c:${colorOf(e)}` }),
          h(
            'span',
            { class: 'tl-main' },
            h('span', { class: 'tl-name' }, e.name),
            typeChip(e.type, store.schema, { small: true }),
            schools.length ? h('span', { class: 'muted' }, schools.map((s) => s.name).join('、')) : null,
            h('span', { class: 'muted clamp' }, e.summary || '')
          )
        )
      );
    }
  }
  draw();
}

// ───────── 对比矩阵 ─────────
export function renderMatrix(root) {
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'list-head' }, h('h1', {}, '阵营对比矩阵')));

  const schools = store.entries.filter((e) => e.type === '流派');
  if (schools.length < 2) {
    root.appendChild(emptyBox('至少需要两个流派条目才能做对比'));
    return;
  }
  // 默认选有对立关系的一对阵营；没有就选理论最多的两个
  const rivalPair = store.edges.find((e) => {
    if (e.type !== 'rival') return false;
    const a = getEntry(e.from);
    const b = getEntry(e.to);
    return a && b && a.type === '流派' && b.type === '流派';
  });
  const ranked = schools
    .map((s) => ({ s, n: pointingTo(s.id, 'school').filter((e) => e.type === '理论').length }))
    .sort((a, b) => b.n - a.n);
  const state = rivalPair
    ? { a: rivalPair.from, b: rivalPair.to }
    : { a: ranked[0].s.id, b: (ranked[1] || ranked[0]).s.id };

  const selA = select(schools, state.a, (v) => ((state.a = v), draw()));
  const selB = select(schools, state.b, (v) => ((state.b = v), draw()));
  const host = h('div', {});
  root.appendChild(
    card(
      '选择两个阵营',
      h('div', { class: 'grid-2' }, h('label', { class: 'field' }, h('span', { class: 'field-label' }, '阵营 A'), selA), h('label', { class: 'field' }, h('span', { class: 'field-label' }, '阵营 B'), selB)),
      h('p', { class: 'card-note' }, '列是同一问题域下两条竞争路径，行是比较维度。同一问题域下并排看，比在全局图里看一条线信息量大得多。')
    )
  );
  root.appendChild(host);

  function draw() {
    host.innerHTML = '';
    const A = getEntry(state.a);
    const B = getEntry(state.b);
    if (!A || !B) return;
    const memA = pointingTo(A.id, 'school');
    const memB = pointingTo(B.id, 'school');
    const pick = (list, type) => list.filter((e) => e.type === type);

    // 阵营概览
    const rows = [
      ['代表理论', pick(memA, '理论'), pick(memB, '理论')],
      ['代表学者', pick(memA, '学者'), pick(memB, '学者')],
      ['核心概念', pick(memA, '概念'), pick(memB, '概念')],
      ['常用方法', pick(memA, '方法'), pick(memB, '方法')],
      ['关键著作', pick(memA, '著作'), pick(memB, '著作')],
    ];
    const table = h('table', { class: 'matrix' });
    table.appendChild(
      h('thead', {}, h('tr', {}, h('th', {}, '维度'), h('th', { style: `--c:${colorOf(A)}` }, A.name), h('th', { style: `--c:${colorOf(B)}` }, B.name)))
    );
    const tb = h('tbody');
    for (const [label, a, b] of rows) {
      tb.appendChild(
        h(
          'tr',
          {},
          h('th', {}, label),
          h('td', {}, a.length ? h('div', { class: 'chip-wrap' }, a.map((x) => entryChip(x, { small: true }))) : h('span', { class: 'muted' }, '—')),
          h('td', {}, b.length ? h('div', { class: 'chip-wrap' }, b.map((x) => entryChip(x, { small: true }))) : h('span', { class: 'muted' }, '—'))
        )
      );
    }
    table.appendChild(tb);
    host.appendChild(card('阵营概览', table));

    // 问题域 × 阵营
    const domains = store.entries.filter((e) => e.type === '问题域').sort((a, b) => (a.year || 0) - (b.year || 0));
    const t2 = h('table', { class: 'matrix' });
    t2.appendChild(
      h('thead', {}, h('tr', {}, h('th', {}, '问题域'), h('th', { style: `--c:${colorOf(A)}` }, A.name), h('th', { style: `--c:${colorOf(B)}` }, B.name)))
    );
    const tb2 = h('tbody');
    for (const d of domains) {
      const inDomain = new Set(pointingTo(d.id, 'domain').map((e) => e.id));
      const cell = (mem) => {
        const list = mem.filter((e) => e.type === '理论' && inDomain.has(e.id));
        return list.length ? h('div', { class: 'chip-wrap' }, list.map((x) => entryChip(x, { small: true }))) : h('span', { class: 'muted' }, '—');
      };
      tb2.appendChild(h('tr', {}, h('th', {}, h('a', { href: href(d.id) }, d.name), h('div', { class: 'muted clamp' }, d.question || '')), h('td', {}, cell(memA)), h('td', {}, cell(memB))));
    }
    t2.appendChild(tb2);
    host.appendChild(card('问题域 × 阵营', t2));

    // 两阵营之间的直接关系
    const between = store.edges.filter(
      (e) =>
        (e.from === A.id && e.to === B.id) ||
        (e.from === B.id && e.to === A.id) ||
        (e.type === 'rival' && ((e.from === A.id && e.to === B.id) || (e.from === B.id && e.to === A.id)))
    );
    if (between.length) {
      const box = h('div', { class: 'rel-items' });
      for (const e of between) {
        const et = edgeType(store.schema, e.type);
        box.appendChild(h('span', { class: 'rel-item' }, edgeChip(et, `${getEntry(e.from).name} ${et.forward} ${getEntry(e.to).name}`)));
      }
      host.appendChild(card('两阵营之间的直接关系', box));
    }
  }
  draw();
}

function select(entries, value, onChange) {
  return h(
    'select',
    { class: 'input', onchange: (ev) => onChange(ev.target.value) },
    entries.map((e) => h('option', { value: e.id, selected: e.id === value }, e.name))
  );
}

// ───────── 路径 ─────────
export function renderPathView(root) {
  root.innerHTML = '';
  root.appendChild(h('div', { class: 'list-head' }, h('h1', {}, '路径探索')));

  const all = store.entries.slice().sort((a, b) => (a.year || 9999) - (b.year || 9999));
  const mk = (ph) => {
    const s = h('select', { class: 'input' }, h('option', { value: '' }, ph));
    for (const t of store.schema.entityTypes) {
      const og = h('optgroup', { label: t.label });
      all.filter((x) => x.type === t.id).forEach((x) => og.appendChild(h('option', { value: x.id }, x.name)));
      s.appendChild(og);
    }
    return s;
  };
  const from = mk('起点…');
  const to = mk('终点…');
  const kinds = ['relation', 'hierarchy', 'association'].map((k) =>
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: true, dataset: { kind: k } }), edgeKindLabel(k))
  );
  const out = h('div', {});
  root.appendChild(
    card(
      '任意两个条目之间的关系链',
      h('div', { class: 'grid-2' }, from, to),
      h('div', { class: 'checks' }, kinds),
      h('button', {
        class: 'primary',
        onclick: () => {
          out.innerHTML = '';
          if (!from.value || !to.value) return toast('先选起点和终点', 'err');
          const ks = kinds.filter((b) => b.querySelector('input').checked).map((b) => b.querySelector('input').dataset.kind);
          const steps = pathBetween(from.value, to.value, { kinds: ks });
          if (!steps) return out.appendChild(emptyBox('按当前选中的关系类别，两者之间没有连通路径。'));
          out.appendChild(renderPathSteps(steps));
        },
      }, '找路径'),
      out
    )
  );

  // 常用示例
  const ex = h('div', { class: 'chip-wrap' });
  const presets = [
    ['sc-firth', 'th-cda'],
    ['th-situation', 'th-sfg'],
    ['sc-malinowski', 'th-cda'],
  ];
  for (const [a, b] of presets) {
    const A = getEntry(a);
    const B = getEntry(b);
    if (!A || !B) continue;
    ex.appendChild(
      h('button', {
        class: 'ghost',
        onclick: () => {
          from.value = a;
          to.value = b;
          root.querySelector('.primary').click();
        },
      }, `${A.name} → ${B.name}`)
    );
  }
  root.appendChild(card('试试这些', ex));
}

function colorOf(e) {
  const t = store.schema.entityTypes.find((x) => x.id === e.type);
  return t ? t.color : '#888';
}
