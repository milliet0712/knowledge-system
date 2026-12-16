// DOM 小工具 + 轻量正文渲染（支持 [[内部链接]] 和 **加粗**）

export function h(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (k === 'dataset') {
      Object.assign(node.dataset, v);
    } else node.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    node.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  return node;
}

export const esc = (s) =>
  String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export function typeChip(type, schema, { small = false } = {}) {
  const t = schema.entityTypes.find((x) => x.id === type);
  return h(
    'span',
    { class: 'chip chip-type' + (small ? ' small' : ''), style: `--c:${t ? t.color : '#888'}` },
    (t ? t.icon + ' ' : '') + type
  );
}

export function edgeChip(et, label) {
  if (!et) return h('span', { class: 'chip chip-edge' }, '未知关系');
  return h(
    'span',
    {
      class: `chip chip-edge kind-${et.kind}`,
      style: `--c:${et.color}`,
      title: et.desc || '',
    },
    label || et.label
  );
}

// 行内渲染：[[链接]] + **加粗**
export function renderInline(text, { resolve, onLink } = {}) {
  const frag = document.createDocumentFragment();
  const parts = String(text == null ? '' : text).split(/(\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (!part) continue;
    const m = part.match(/^\[\[([^\]]+)\]\]$/);
    if (m) {
      const name = m[1];
      const target = resolve ? resolve(name) : null;
      frag.appendChild(
        h(
          'a',
          {
            class: 'wikilink' + (target ? '' : ' missing'),
            href: target ? `#/e/${encodeURIComponent(target.id)}` : '#',
            title: target ? target.type : '库里还没有这个条目',
            onclick: (ev) => {
              if (!target) {
                ev.preventDefault();
                if (onLink) onLink(name, null);
              }
            },
          },
          name
        )
      );
    } else if (/^\*\*[^*]+\*\*$/.test(part)) {
      frag.appendChild(h('strong', {}, part.slice(2, -2)));
    } else {
      frag.appendChild(document.createTextNode(part));
    }
  }
  return frag;
}

// 正文渲染：段落 + [[链接]] + **加粗** + 【标签】结构化小节
// 形如「【定义】……」的行会渲染成 结构化条目（dt 标签 + dd 内容）。
export function renderBody(text, { resolve, onLink } = {}) {
  const box = h('div', { class: 'body' });
  if (!text) return box;
  const nodes = [];
  let spec = null;
  let para = null;
  const closePara = () => {
    if (para) {
      nodes.push(para);
      para = null;
    }
  };
  for (const block of String(text).split(/\n{2,}/)) {
    for (const line of block.split('\n')) {
      if (!line.trim()) continue;
      const m = line.match(/^【([^】]{1,10})】\s*(.*)$/);
      if (m) {
        closePara();
        if (!spec) {
          spec = h('dl', { class: 'spec' });
          nodes.push(spec);
        }
        const dd = h('dd');
        dd.appendChild(renderInline(m[2], { resolve, onLink }));
        spec.appendChild(h('div', { class: 'spec-row' }, h('dt', {}, m[1]), dd));
      } else {
        if (!para) para = h('p');
        para.appendChild(renderInline(line, { resolve, onLink }));
        spec = null;
      }
    }
    closePara();
    spec = null;
  }
  for (const n of nodes) box.appendChild(n);
  return box;
}

let toastTimer = null;
export function toast(msg, kind = 'info') {
  let t = document.getElementById('toast');
  if (!t) {
    t = h('div', { id: 'toast' });
    document.body.appendChild(t);
  }
  t.className = `show ${kind}`;
  t.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.className = ''), 2600);
}

// 弹层
export function openSheet(title, content, { onClose } = {}) {
  const back = h('div', { class: 'sheet-back' });
  const sheet = h('div', { class: 'sheet' });
  const head = h('div', { class: 'sheet-head' }, h('h3', {}, title), h('button', { class: 'ghost', onclick: close }, '✕'));
  const bodyEl = h('div', { class: 'sheet-body' }, content);
  sheet.appendChild(head);
  sheet.appendChild(bodyEl);
  back.appendChild(sheet);
  back.addEventListener('click', (ev) => {
    if (ev.target === back) close();
  });
  document.body.appendChild(back);
  function close() {
    back.remove();
    if (onClose) onClose();
  }
  return { close, body: bodyEl };
}

export function confirmDialog(title, message, okText = '确认删除') {
  return new Promise((resolve) => {
    const box = h(
      'div',
      { class: 'confirm' },
      h('p', {}, message),
      h(
        'div',
        { class: 'row end' },
        h('button', { class: 'ghost', onclick: () => { s.close(); resolve(false); } }, '取消'),
        h('button', { class: 'danger', onclick: () => { s.close(); resolve(true); } }, okText)
      )
    );
    const s = openSheet(title, box);
  });
}

export const fmtYear = (e) => e.period || (e.year ? String(e.year) : '');
