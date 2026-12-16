// 入口：路由 + 导航 + 启动
import { h, toast } from './ui.js';
import { CONFIG } from './config.js';
import { init, subscribe, store } from './store.js';
import { renderHome, renderList } from './views/home.js';
import { renderDetail } from './views/detail.js';
import { renderLineage, renderMatrix, renderPathView } from './views/explore.js';
import { renderData } from './views/data.js';
import { renderFavorites } from './views/favorites.js';
import { openEntryEditor } from './editor.js';
import { trackPageView, currentPath } from './analytics.js';

const TABS = [
  { id: 'home', label: '总览', icon: '◎', hash: '#/' },
  { id: 'list', label: '条目', icon: '☰', hash: '#/list' },
  { id: 'lineage', label: '谱系', icon: '⟲', hash: '#/lineage' },
  { id: 'matrix', label: '矩阵', icon: '▦', hash: '#/matrix' },
  { id: 'path', label: '路径', icon: '⇶', hash: '#/path' },
  { id: 'fav', label: '收藏', icon: '★', hash: '#/fav' },
  { id: 'data', label: '数据', icon: '⚙', hash: '#/data' },
];

const view = document.getElementById('view');
const nav = document.getElementById('nav');
const titleEl = document.getElementById('app-title');

function buildNav() {
  nav.innerHTML = '';
  for (const t of TABS) {
    nav.appendChild(
      h(
        'a',
        { class: 'tab', href: t.hash, dataset: { id: t.id } },
        h('span', { class: 'tab-icon' }, t.icon),
        h('span', { class: 'tab-label' }, t.label)
      )
    );
  }
}

function parseHash() {
  const raw = location.hash || '#/';
  const [path, query] = raw.slice(1).split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '/', params };
}

function route() {
  const { path, params } = parseHash();
  const seg = path.split('/').filter(Boolean);
  let active = 'home';
  view.innerHTML = '';

  if (seg[0] === 'e' && seg[1]) {
    renderDetail(view, decodeURIComponent(seg[1]));
    active = 'list';
  } else if (seg[0] === 'list') {
    renderList(view, { type: params.get('type') || '', q: params.get('q') || '' });
    active = 'list';
  } else if (seg[0] === 'lineage') {
    renderLineage(view);
    active = 'lineage';
  } else if (seg[0] === 'matrix') {
    renderMatrix(view);
    active = 'matrix';
  } else if (seg[0] === 'path') {
    renderPathView(view);
    active = 'path';
  } else if (seg[0] === 'data') {
    renderData(view);
    active = 'data';
  } else if (seg[0] === 'fav') {
    renderFavorites(view);
    active = 'fav';
  } else if (seg[0] === 'new') {
    if (!CONFIG.allowEdit) {
      toast('当前为只读模式，无法新建条目', 'err');
      location.hash = '#/list';
      return;
    }
    openEntryEditor(null, { onSaved: (e) => (location.hash = `#/e/${encodeURIComponent(e.id)}`) });
    location.hash = '#/list';
    return;
  } else {
    renderHome(view);
  }

  for (const a of nav.children) a.classList.toggle('on', a.dataset.id === active);
  view.scrollTop = 0;
  window.scrollTo(0, 0);
}

function boot() {
  buildNav();
  view.innerHTML = '<div class="loading">正在打开知识库…</div>';
  init()
    .then(() => {
      titleEl.textContent = `${store.schema.name}知识体系`;
      document.title = `${store.schema.name}知识体系`;
      route();
      window.addEventListener('hashchange', () => {
        route();
        // 首屏浏览由统计脚本自己上报，这里只补报切换后的路由，避免重复计数。
        trackPageView(currentPath());
      });
      subscribe(() => {
        // 数据变化后由各视图自己重绘；这里只负责标题
        titleEl.textContent = `${store.schema.name}知识体系`;
      });
    })
    .catch((err) => {
      view.innerHTML = '';
      view.appendChild(h('div', { class: 'empty' }, '启动失败：' + (err && err.message ? err.message : err)));
    });

  // 全局搜索入口：跳到列表页并把焦点放进搜索框。
  // hashchange 是异步派发的，单次 rAF 可能早于列表渲染完，所以要重试几次。
  document.getElementById('btn-search').addEventListener('click', () => {
    const focusSearch = () => {
      const input = document.querySelector('input[type=search]');
      if (!input) return false;
      input.focus();
      try {
        input.select();
      } catch (e) {}
      return true;
    };
    if (location.hash !== '#/list') location.hash = '#/list';
    let tries = 0;
    const tick = () => {
      if (!focusSearch() && tries++ < 30) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const btnNew = document.getElementById('btn-new');
  btnNew.addEventListener('click', () => {
    if (!CONFIG.allowEdit) {
      toast('当前为只读模式，无法新建条目', 'err');
      return;
    }
    openEntryEditor(null, { onSaved: (e) => (location.hash = `#/e/${encodeURIComponent(e.id)}`) });
  });
  if (!CONFIG.allowEdit) {
    // 只读模式：按钮直接隐藏，页面上不留入口
    btnNew.hidden = true;
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

boot();
