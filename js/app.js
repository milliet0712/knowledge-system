// 入口：路由 + 导航 + 启动
import { h, toast } from './ui.js';
import {signedIn,loginPanel} from './access.js'
import { CONFIG } from './config.js';
import { init, subscribe, store } from './store.js';
import { renderHome, renderList } from './views/home.js';
import { renderDetail } from './views/detail.js';
import { renderLineage, renderMatrix, renderPathView } from './views/explore.js';
import { renderData } from './views/data.js';
import { renderFavorites } from './views/favorites.js';
import { openEntryEditor } from './editor.js';


import {center,dashboard,catalog,compare,review,notebook,quiz,books} from './study.js'
const TABS = [
 ['home','首页','⌂'],['list','百科','☰'],['compare','对比','◫'],['study','复习','▤'],['notes','笔记','✎'],
 ['center','我的','◉'],['topics','专题','▧'],['quiz','自测','✓'],['books','教材','▥'],['map','地图','◎'],['lineage','谱系','⟲'],['matrix','矩阵','▦'],['path','路径','⇶'],['fav','收藏','☆'],['data','数据','⚙']
].map(([id,label,icon])=>({id,label,icon,hash:id==='home'?'#/':'#/'+id}))
const pages=new Map(Object.entries({center,topics:catalog,compare,study:review,notes:notebook,quiz,books,map:renderHome}))
const brand=document.querySelector('.brand')
brand.onclick=()=>location.hash='#/'
brand.onkeydown=e=>{if(e.key==='Enter')brand.click()}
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

  const tab=TABS.find(t=>t.id===seg[0])
  const restricted=['compare','quiz','center','notes','fav'].includes(seg[0])||
    (seg[0]==='study'&&(!params.has('topic')||params.has('due')))
  if(restricted&&!signedIn()){
    active=tab.id
    view.append(loginPanel(tab.label))
  } else if(pages.has(seg[0])){active=seg[0];pages.get(active)(view,params)} else if (seg[0] === 'e' && seg[1]) {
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
    dashboard(view);
  }

  document.title=(view.querySelector('h1')?.textContent||'语言学知识体系')+' · 知语'
  for (const a of nav.children) a.classList.toggle('on', a.dataset.id === active);
  const current=nav.querySelector('.on')
  if(current) current.scrollIntoView({inline:'nearest',block:'nearest'})
  if(window.innerWidth<900)nav.scrollLeft=0
  view.scrollTop = 0;
  window.scrollTo(0, 0);
}

function boot() {
  buildNav();
  const menu=h('dialog',{class:'navdialog'},h('button',{class:'lightBtn',onclick:()=>menu.close()},'关闭'),h('h2',{},'全部功能'),...TABS.map(t=>h('a',{href:t.hash,onclick:()=>menu.close()},t.label)))
  document.body.append(menu)
  document.querySelector('.top-actions').prepend(h('button',{class:'icon-btn menuBtn',onclick:()=>menu.showModal()},'菜单'))
  view.innerHTML = '<div class="loading">正在打开知识库…</div>';
  init()
    .then(() => {
      titleEl.textContent = `${store.schema.name}知识体系`;
      document.title = `${store.schema.name}知识体系`;
      route();
      window.addEventListener('hashchange', () => {
        route();
        // 首屏浏览由统计脚本自己上报，这里只补报切换后的路由，避免重复计数。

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

window.addEventListener('study-access',event=>{
 if(store.ready&&(event.detail?.sessionChanged||['/compare','/center'].includes(parseHash().path)))route()
})

window.addEventListener('learning-ready',()=>{if(store.ready&&location.hash==='#/center')route()})
