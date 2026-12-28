// 收藏：只存在本机浏览器里（localStorage），不上传服务器。
// 每台设备、每个浏览器各存各的，所以「我的收藏」是每个人自己的记录。
// 与知识库数据（IndexedDB）分开存：恢复初始数据、重新发布都不会动到收藏。

import {signedIn,requireLogin} from './access.js'
const KEY = 'kb-favorites';

let mem = null; // localStorage 不可用时退回内存
const listeners = new Set();

function read() {
  if (mem) return mem;
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    mem = new Map((Array.isArray(arr) ? arr : []).map((f) => [f.id, f.at || 0]));
  } catch (e) {
    mem = new Map();
  }
  return mem;
}

function write() {
  const list = [...read().entries()].map(([id, at]) => ({ id, at }));
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    /* 隐私模式等场景写不进去，本次会话内仍可用 */
  }
  listeners.forEach((fn) => fn());
}

export function isFav(id) {
  return signedIn()&&read().has(id);
}

export function toggleFav(id) {
  if(!requireLogin())return false;
  const m = read();
  if (m.has(id)) m.delete(id);
  else m.set(id, Date.now());
  write();
  return m.has(id);
}

export function favCount() {
  return signedIn()?read().size:0;
}

// 按收藏时间倒序（最近收藏的在前）
export function favIds() {
  return [...read().entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

export function favTime(id) {
  return read().get(id) || 0;
}

export function clearFavs() {
  read().clear();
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
