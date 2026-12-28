import {signedIn,requireLogin} from './access.js'
import {records,save} from './learning.js'
const listeners=new Set()
function write(){
 save()
 listeners.forEach(fn=>fn())
}
export function isFav(id) {
  return signedIn()&&Object.hasOwn(records.fav,id);
}

export function toggleFav(id) {
  if(!requireLogin())return false;
  const m=records.fav;
  if (Object.hasOwn(m,id)) delete m[id];
  else m[id]=Date.now();
  write();
  return Object.hasOwn(m,id);
}

export function favCount() {
  return signedIn()?Object.keys(records.fav).length:0;
}

// 按收藏时间倒序（最近收藏的在前）
export function favIds() {
  return Object.entries(records.fav).sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

export function favTime(id) {
  return records.fav[id] || 0;
}

export function clearFavs() {
  records.fav={};
  write();
}

export function subscribeFav(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// 收藏按钮：点一下切换，自身状态跟着变，不需要整页重绘
export function favButton(id, { label = false } = {}) {
  const btn = document.createElement('button');
  const sync = () => {
    const on = isFav(id);
    btn.className = 'fav-btn' + (on ? ' on' : '') + (label ? ' with-label' : '');
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = on ? '取消收藏' : '收藏';
    btn.textContent = on ? '★' : '☆';
    if (label) btn.appendChild(document.createTextNode(on ? ' 已收藏' : ' 收藏'));
  };
  btn.addEventListener('click', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    toggleFav(id);
    sync();
  });
  sync();
  return btn;
}
