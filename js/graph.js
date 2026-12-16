// 极简力导向布局 + SVG 渲染。不依赖任何库，离线可用。
// 节点多了会慢，但学科知识库规模（几十到几千条目）足够。

const SVG = 'http://www.w3.org/2000/svg';

function el(name, attrs = {}, text) {
  const n = document.createElementNS(SVG, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (text != null) n.textContent = text;
  return n;
}

function layout(nodes, edges, { iterations = 320, width = 800, height = 600 } = {}) {
  const n = nodes.length;
  if (!n) return;
  const idx = new Map(nodes.map((d, i) => [d.id, i]));
  const cx = width / 2;
  const cy = height / 2;
  const pos = nodes.map((d, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = Math.min(width, height) * (d.center ? 0 : 0.32);
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, vx: 0, vy: 0 };
  });
  const links = edges
    .map((e) => ({ s: idx.get(e.source), t: idx.get(e.target) }))
    .filter((l) => l.s != null && l.t != null);

  const k = Math.sqrt((width * height) / Math.max(n, 1)) * 0.85;
  let temp = Math.min(width, height) / 6;

  for (let it = 0; it < iterations; it++) {
    for (const p of pos) {
      p.vx = 0;
      p.vy = 0;
    }
    // 斥力
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let dx = pos[i].x - pos[j].x;
        let dy = pos[i].y - pos[j].y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 0.01) {
          dx = (Math.random() - 0.5) * 2;
          dy = (Math.random() - 0.5) * 2;
          d2 = dx * dx + dy * dy + 0.01;
        }
        const d = Math.sqrt(d2);
        const f = (k * k) / d;
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        pos[i].vx += fx;
        pos[i].vy += fy;
        pos[j].vx -= fx;
        pos[j].vy -= fy;
      }
    }
    // 引力（弹簧）
    for (const l of links) {
      const a = pos[l.s];
      const b = pos[l.t];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      const f = (d * d) / k;
      const fx = (dx / d) * f;
      const fy = (dy / d) * f;
      a.vx += fx;
      a.vy += fy;
      b.vx -= fx;
      b.vy -= fy;
    }
    // 向心力
    for (const p of pos) {
      p.vx += (cx - p.x) * 0.03;
      p.vy += (cy - p.y) * 0.03;
    }
    // 降温位移
    for (const p of pos) {
      const v = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 0.01;
      const step = Math.min(v, temp);
      p.x += (p.vx / v) * step;
      p.y += (p.vy / v) * step;
    }
    temp *= 0.97;
  }
  nodes.forEach((d, i) => {
    d.x = pos[i].x;
    d.y = pos[i].y;
  });
}

function truncate(s, max = 9) {
  return s.length > max ? s.slice(0, max) + '…' : s;
}

/**
 * @param {HTMLElement} host
 * @param {{nodes:Array,edges:Array,centerId?:string,onNode?:Function,showEdgeLabels?:boolean,height?:number}} opts
 */
export function renderGraph(host, opts) {
  const {
    nodes,
    edges,
    centerId = null,
    onNode = null,
    showEdgeLabels = false,
    height = 420,
  } = opts;

  host.innerHTML = '';
  if (!nodes.length) {
    host.innerHTML = '<div class="empty">没有可画的节点</div>';
    return;
  }

  const W = 800;
  const H = 600;
  layout(nodes, edges, { width: W, height: H });

  // 视图范围
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const d of nodes) {
    minX = Math.min(minX, d.x);
    maxX = Math.max(maxX, d.x);
    minY = Math.min(minY, d.y);
    maxY = Math.max(maxY, d.y);
  }
  const pad = 70;
  const vb = { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2 };

  const svg = el('svg', {
    class: 'graph',
    viewBox: `${vb.x} ${vb.y} ${vb.w} ${vb.h}`,
    preserveAspectRatio: 'xMidYMid meet',
    style: `height:${height}px`,
  });

  // 箭头
  const defs = el('defs');
  const seen = new Set();
  for (const e of edges) {
    if (!e.arrow || seen.has(e.color)) continue;
    seen.add(e.color);
    const m = el('marker', {
      id: 'arrow-' + e.color.replace('#', ''),
      viewBox: '0 0 10 10',
      refX: '9',
      refY: '5',
      markerWidth: '6',
      markerHeight: '6',
      orient: 'auto-start-reverse',
    });
    m.appendChild(el('path', { d: 'M0,0 L10,5 L0,10 z', fill: e.color }));
    defs.appendChild(m);
  }
  svg.appendChild(defs);

  const gEdges = el('g');
  const gLabels = el('g');
  const gNodes = el('g');
  svg.appendChild(gEdges);
  svg.appendChild(gLabels);
  svg.appendChild(gNodes);

  const byId = new Map(nodes.map((d) => [d.id, d]));
  for (const e of edges) {
    const s = byId.get(e.source);
    const t = byId.get(e.target);
    if (!s || !t) continue;
    const line = el('line', {
      x1: s.x,
      y1: s.y,
      x2: t.x,
      y2: t.y,
      stroke: e.color,
      'stroke-width': e.width || 1.6,
      'stroke-dasharray': e.dash || '',
      'stroke-opacity': e.opacity || 0.75,
      'marker-end': e.arrow ? `url(#arrow-${e.color.replace('#', '')})` : '',
      class: 'edge',
    });
    const title = el('title', {}, e.label || '');
    line.appendChild(title);
    gEdges.appendChild(line);
    if (showEdgeLabels && e.label) {
      gLabels.appendChild(
        el(
          'text',
          {
            x: (s.x + t.x) / 2,
            y: (s.y + t.y) / 2 - 4,
            'text-anchor': 'middle',
            class: 'edge-label',
            fill: e.color,
          },
          e.label
        )
      );
    }
  }

  for (const d of nodes) {
    const g = el('g', { class: 'node' + (d.id === centerId ? ' is-center' : '') });
    const r = d.r || 14;
    const circle = el('circle', {
      cx: d.x,
      cy: d.y,
      r,
      fill: d.color,
      'fill-opacity': d.dim ? 0.35 : 0.92,
      stroke: d.id === centerId ? '#111827' : '#fff',
      'stroke-width': d.id === centerId ? 3 : 1.5,
    });
    g.appendChild(circle);
    g.appendChild(
      el(
        'text',
        {
          x: d.x,
          y: d.y + r + 14,
          'text-anchor': 'middle',
          class: 'node-label',
        },
        truncate(d.label, d.id === centerId ? 14 : 9)
      )
    );
    const t = el('title', {}, `${d.label}（${d.typeLabel || ''}）`);
    g.appendChild(t);
    g.addEventListener('click', () => onNode && onNode(d.id));
    gNodes.appendChild(g);
  }

  // 缩放 / 拖动
  const state = { ...vb };
  const apply = () =>
    svg.setAttribute('viewBox', `${state.x} ${state.y} ${state.w} ${state.h}`);
  let drag = null;
  svg.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('.node')) return;
    drag = { x: ev.clientX, y: ev.clientY, sx: state.x, sy: state.y };
    svg.setPointerCapture(ev.pointerId);
  });
  svg.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    const rect = svg.getBoundingClientRect();
    const kx = state.w / rect.width;
    const ky = state.h / rect.height;
    state.x = drag.sx - (ev.clientX - drag.x) * kx;
    state.y = drag.sy - (ev.clientY - drag.y) * ky;
    apply();
  });
  const end = () => (drag = null);
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);

  const zoom = (f) => {
    const cx = state.x + state.w / 2;
    const cy = state.y + state.h / 2;
    state.w *= f;
    state.h *= f;
    state.x = cx - state.w / 2;
    state.y = cy - state.h / 2;
    apply();
  };

  host.appendChild(svg);
  const bar = document.createElement('div');
  bar.className = 'graph-bar';
  bar.innerHTML = `
    <button class="ghost" data-a="in" title="放大">＋</button>
    <button class="ghost" data-a="out" title="缩小">－</button>
    <button class="ghost" data-a="reset" title="复位">复位</button>
    <span class="hint">拖动平移 · 点节点跳转</span>`;
  bar.addEventListener('click', (ev) => {
    const a = ev.target.dataset && ev.target.dataset.a;
    if (a === 'in') zoom(0.8);
    else if (a === 'out') zoom(1.25);
    else if (a === 'reset') {
      Object.assign(state, vb);
      apply();
    }
  });
  host.appendChild(bar);
}
