import {comparison,searchEntries,clean} from '../learn-core.js'
// 总览：问题域地图 + 阵营概览
import { h, typeChip } from '../ui.js';
import { CONFIG } from '../config.js';
import { store, stats } from '../store.js';
import { card, entryChip, entryRow, pointingTo, step, sectionTitle, emptyBox, href } from '../common.js';

export function renderHome(root) {
  const s = stats();
  root.innerHTML = '';

  root.appendChild(
    h(
      'div',
      { class: 'hero' },
      h('h1', {}, `${store.schema.name}知识体系`),
      h('p', { class: 'muted' }, '按学科、问题或流派浏览，选择条目查看关联知识。'),
      h(
        'div',
        { class: 'stat-row' },
        h('div', { class: 'stat' }, h('b', {}, s.entries), h('span', {}, '条目')),
        h('div', { class: 'stat' }, h('b', {}, s.edges), h('span', {}, '关系')),
        h('div', { class: 'stat' }, h('b', {}, Object.keys(s.byType).length), h('span', {}, '实体类型')),
        h('div', { class: 'stat' }, h('b', {}, store.schema.edgeTypes.filter((e) => e.kind === 'relation').length), h('span', {}, '关系类型'))
      )
    )
  );

  // ── 学科分支地图 ──
  if (store.schema.entityTypes.some((t) => t.id === '学科分支')) {
    const branches = store.entries.filter((e) => e.type === '学科分支');
    const roots = branches.filter((b) => !step(b.id, 'branchof', 'in').length);
    const mapBox = h('div', { class: 'branch-map' });
    if (!roots.length) mapBox.appendChild(emptyBox('还没有学科分支条目'));
    for (const r of roots) {
      const plates = step(r.id, 'branchof', 'out');
      mapBox.appendChild(
        h(
          'section',
          { class: 'branch-root' },
          h('a', { class: 'branch-root-head', href: href(r.id) }, h('span', { class: 'branch-icon' }, '❖'), h('h2', {}, r.name)),
          h('p', { class: 'card-note' }, r.summary || ''),
          h('div', { class: 'branch-map' }, plates.map((p) => branchPlate(p)))
        )
      );
    }
    root.appendChild(
      card(
        '学科分支地图',
        h('p', { class: 'card-note' }, '整张学科地图：四大板块 → 各分支 → 分支下的条目数。点任何一个分支，看它下辖的理论、概念、学者与著作。'),
        mapBox
      )
    );
  }

  // ── 问题域地图 ──
  const domains = store.entries.filter((e) => e.type === '问题域').sort((a, b) => (a.year || 0) - (b.year || 0));
  const mapBox = h('div', { class: 'domain-map' });
  if (!domains.length) mapBox.appendChild(emptyBox('还没有问题域条目'));
  for (const d of domains) {
    const theories = pointingTo(d.id, 'domain').filter((e) => e.type === '理论');
    const others = pointingTo(d.id, 'domain').filter((e) => e.type !== '理论');
    const bySchool = new Map();
    for (const t of theories) {
      const schools = step(t.id, 'school');
      const key = schools.length ? schools.map((x) => x.id).join('|') : '__none__';
      if (!bySchool.has(key)) bySchool.set(key, { schools, items: [] });
      bySchool.get(key).items.push(t);
    }
    const body = h('div', { class: 'domain-body' });
    if (!theories.length) body.appendChild(h('p', { class: 'muted' }, '暂无理论挂在这个问题域下'));
    for (const g of bySchool.values()) {
      body.appendChild(
        h(
          'div',
          { class: 'domain-group' },
          h(
            'div',
            { class: 'domain-group-head' },
            g.schools.length ? g.schools.map((x) => h('a', { class: 'school-tag', href: href(x.id), style: `--c:${colorOf(x)}` }, x.name)) : h('span', { class: 'school-tag none' }, '其他理论')
          ),
          h('div', { class: 'chip-wrap' }, g.items.map((t) => entryChip(t)))
        )
      );
    }
    if (others.length) {
      body.appendChild(
        h(
          'details',
          { class: 'more' },
          h('summary', {}, `相关学者、概念、方法 ${others.length} 项`),
          h('div', { class: 'chip-wrap' }, others.map((x) => entryChip(x, { small: true })))
        )
      );
    }
    mapBox.appendChild(
      h(
        'article',
        { class: 'domain-card' },
        h('a', { class: 'domain-head', href: href(d.id) }, h('span', { class: 'domain-icon' }, '✦'), h('h3', {}, d.name)),
        h('p', { class: 'question' }, d.question || d.summary || ''),
        body
      )
    );
  }
  root.appendChild(card('问题域地图', h('p', { class: 'card-note' }, '选择你感兴趣的问题，比较不同流派的解释。'), mapBox));

  // ── 阵营概览 ──
  const schools = store.entries.filter((e) => e.type === '流派').sort((a, b) => (a.year || 0) - (b.year || 0));
  const schoolBox = h('div', { class: 'school-grid' });
  for (const sc of schools) {
    const members = pointingTo(sc.id, 'school');
    const theories = members.filter((e) => e.type === '理论');
    const scholars = members.filter((e) => e.type === '学者');
    const rivals = store.edges
      .filter((e) => e.type === 'rival' && (e.from === sc.id || e.to === sc.id))
      .map((e) => getEntrySafe(e.from === sc.id ? e.to : e.from))
      .filter(Boolean);
    schoolBox.appendChild(
      h(
        'article',
        { class: 'school-card', style: `--c:${colorOf(sc)}` },
        h('a', { class: 'school-head', href: href(sc.id) }, h('h3', {}, sc.name), h('span', { class: 'muted' }, sc.period || '')),
        h('p', { class: 'clamp' }, clean(sc.summary)),
        h('div', { class: 'kv' }, h('span', { class: 'k' }, '理论'), h('div', { class: 'chip-wrap' }, theories.length ? theories.map((t) => entryChip(t, { small: true })) : h('span', { class: 'muted' }, '—'))),
        h('div', { class: 'kv' }, h('span', { class: 'k' }, '学者'), h('div', { class: 'chip-wrap' }, scholars.length ? scholars.map((t) => entryChip(t, { small: true })) : h('span', { class: 'muted' }, '—'))),
        rivals.length
          ? h('div', { class: 'kv' }, h('span', { class: 'k' }, '对立'), h('div', { class: 'chip-wrap' }, rivals.map((t) => entryChip(t, { small: true }))))
          : null
      )
    );
  }
  root.appendChild(card('阵营概览', schoolBox));

  // ── 最近 / 全部入口 ──
  const quick = h('div', { class: 'quick-links' });
  for (const t of store.schema.entityTypes) {
    const n = s.byType[t.id] || 0;
    quick.appendChild(
      h('a', { class: 'quick', href: `#/list?type=${encodeURIComponent(t.id)}`, style: `--c:${t.color}` }, h('span', { class: 'quick-icon' }, t.icon), h('span', {}, t.label), h('b', {}, n))
    );
  }
  root.appendChild(card('按类型浏览', quick));
}

function branchPlate(b) {
  const kids = step(b.id, 'branchof', 'out');
  const seen = new Set(), ids = new Set()
  function visit(branch){
    if(seen.has(branch.id))return
    seen.add(branch.id)
    pointingTo(branch.id,'branch').forEach(e=>ids.add(e.id))
    step(branch.id,'branchof','out').forEach(visit)
  }
  visit(b)
  const n=ids.size
  return h(
    'article',
    { class: 'branch-plate', style: `--c:${colorOf(b)}` },
    h(
      'a',
      { class: 'branch-plate-head', href: href(b.id) },
      h('span', { class: 'branch-icon' }, '❖'),
      h('h3', {}, b.name),
      h('span', { class: 'muted' }, `含下级 ${n} 条目`)
    ),
    b.summary ? h('p', { class: 'clamp muted' }, b.summary) : null,
    kids.length ? h('div', { class: 'branch-grid' }, kids.map((k) => branchChip(k))) : null
  );
}

function branchChip(b) {
  const kids = step(b.id, 'branchof', 'out');
  const n = pointingTo(b.id, 'branch').length;
  return h(
    'div',
    { class: 'branch-cell' },
    h('a', { class: 'branch-chip', href: href(b.id), style: `--c:${colorOf(b)}` }, h('span', {}, b.name), h('b', {}, n)),
    kids.length ? h('div', { class: 'branch-sub' }, kids.map((k) => branchChip(k))) : null
  );
}

function getEntrySafe(id) {
  return store.byId.get(id) || null;
}
function colorOf(e) {
  const t = store.schema.entityTypes.find((x) => x.id === e.type);
  return t ? t.color : '#888';
}

export function renderList(root, { type = '', q = '' } = {}) {
  root.innerHTML = '';
  const s = stats();
  const state = { type, q };

  const filters = h('div', { class: 'filter-row' });
  const box = h('div', { class: 'list' });

  const input = h('input', {
    class: 'input',
    type: 'search',
    placeholder: '搜索名称、别名、定义、正文…',
    value: q,
    autocomplete: 'off',
    spellcheck: 'false',
  });

  // 只刷新筛选条与结果列表；输入框本身不重建，
  // 否则每敲一个字就整页重绘，中文输入法会被打断、点不动。
  function refresh() {
    const { type: t, q: query } = state;
    filters.innerHTML = '';
    const qs = query ? '?q=' + encodeURIComponent(query) : '';
    filters.appendChild(h('a', { class: 'filter' + (!t ? ' on' : ''), href: `#/list${qs}` }, `全部 ${s.entries}`));
    for (const et of store.schema.entityTypes) {
      filters.appendChild(
        h(
          'a',
          {
            class: 'filter' + (t === et.id ? ' on' : ''),
            style: `--c:${et.color}`,
            href: `#/list?type=${encodeURIComponent(et.id)}${query ? '&q=' + encodeURIComponent(query) : ''}`,
          },
          `${et.icon} ${et.label} ${s.byType[et.id] || 0}`
        )
      );
    }

    let items = store.entries;
    if (t) items = items.filter((e) => e.type === t);
    if (query) {
      const pair=comparison(items,query)
      items=pair.length>1?pair:searchEntries(items,query)
    } else {
      items = items.slice().sort((a, b) => (a.year || 9999) - (b.year || 9999) || a.name.localeCompare(b.name, 'zh'));
    }

    box.innerHTML = '';
    if(query&&items.length>1&&comparison(items,query).length>1)box.append(h('a',{class:'go',href:'#/compare?ids='+items.map(e=>e.id).join(',')},'并排对比这些条目'))

    if (!items.length) {
      box.appendChild(emptyBox(query ? `没有匹配「${query}」的条目` : '没有匹配的条目'));
    } else {
      if (query) box.appendChild(h('p', { class: 'muted note' }, `匹配 ${items.length} 条`));
      for (const e of items) box.appendChild(entryRow(e));
    }
  }

  let composing = false;
  function apply() {
    state.q = input.value;
    const params = new URLSearchParams();
    if (state.type) params.set('type', state.type);
    if (state.q) params.set('q', state.q);
    // replaceState 不会触发 hashchange，所以不会整页重绘
    history.replaceState(null, '', '#/list' + (params.toString() ? '?' + params.toString() : ''));
    refresh();
  }
  input.addEventListener('compositionstart', () => (composing = true));
  input.addEventListener('compositionend', () => {
    composing = false;
    apply();
  });
  input.addEventListener('input', () => {
    if (!composing) apply();
  });

  root.appendChild(
    h(
      'div',
      { class: 'list-head' },
      h('h1', {}, type ? type : '全部条目'),
      CONFIG.allowEdit ? h('a', { class: 'btn', href: '#/new' }, '＋ 新建条目') : null
    )
  );
  root.appendChild(h('div', { class: 'search-box' }, input));
  root.appendChild(filters);
  root.appendChild(box);
  refresh();
  if (q) requestAnimationFrame(() => input.focus());
}
