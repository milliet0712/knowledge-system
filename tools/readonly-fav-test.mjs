// 只读模式 + 收藏功能回归测试：node tools/readonly-fav-test.mjs
// 验证：① 写入入口全部不可见 ② 数据层拒绝写入 ③ 收藏可加可删、刷新后仍在 ④ 收藏页正确显示
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://127.0.0.1:8765/';
const port = 9336;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'kb-ro-'));
let chrome = null;
let failed = 0;
const lines = [];

async function tryJson(path, method = 'GET') {
  try {
    const r = await fetch(`http://127.0.0.1:${port}${path}`, { method });
    if (r.ok) return await r.json();
  } catch (e) {}
  return null;
}
async function ensureChrome() {
  if (await tryJson('/json/version')) return;
  chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--no-first-run'], { stdio: 'ignore' });
  for (let i = 0; i < 60; i++) {
    if (await tryJson('/json/version')) return;
    await sleep(250);
  }
  throw new Error('chrome 没起来');
}

function check(name, ok, detail = '') {
  if (!ok) failed++;
  lines.push(`${ok ? '✓' : '✗'} ${name}${detail ? '  — ' + detail : ''}`);
}

try {
  await ensureChrome();
  const target = (await tryJson('/json/list') || []).find((t) => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push('console.error: ' + m.params.args.map((a) => a.value || a.description || '').join(' '));
    }
  };
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.result && r.result.exceptionDetails) errors.push('EVAL: ' + JSON.stringify(r.result.exceptionDetails).slice(0, 300));
    return r.result && r.result.result ? r.result.result.value : undefined;
  };
  const go = async (hash) => {
    await send('Page.navigate', { url: 'about:blank' });
    await sleep(250);
    await send('Page.navigate', { url: BASE + hash });
    await sleep(2200);
  };

  await send('Page.enable');
  await send('Runtime.enable');

  // ── 1. 只读：顶栏与列表页没有新建入口 ──
  await go('#/list');
  const btnNewHidden = await ev(`(() => { const b = document.getElementById('btn-new'); return !b || b.hidden; })()`);
  check('顶栏「＋」新建按钮不可见', btnNewHidden);
  const listNewBtn = await ev(`!document.querySelector('.list-head a[href="#/new"]')`);
  check('列表页没有「＋ 新建条目」', listNewBtn);

  // ── 2. 只读：详情页没有编辑 / 加关系 / 删除关系 ──
  await go('#/e/th-tg');
  const detailBtns = await ev(`document.querySelector('.detail-top').innerText`);
  check('详情页没有「编辑」', !/编辑/.test(detailBtns || ''), (detailBtns || '').replace(/\s+/g, ' '));
  check('详情页没有「加关系」', !/加关系/.test(detailBtns || ''));
  const hasX = await ev(`!!document.querySelector('.rel-item .x')`);
  check('关系项没有删除 ✕', !hasX);

  // ── 3. 数据层拒绝写入 ──
  const writeBlocked = await ev(`import('/js/store.js').then(async (m) => {
    const out = {};
    try { await m.saveEntry({ type: '概念', name: '__越权__', aliases: [], year: 2000, summary: 'x' }); out.entry = false; }
    catch (e) { out.entry = /只读/.test(e.message); }
    try { await m.saveEdge({ type: 'apply', from: 'mt-discourse', to: 'br-stylistics' }); out.edge = false; }
    catch (e) { out.edge = /只读/.test(e.message); }
    try { await m.removeEdge('e1'); out.remove = false; }
    catch (e) { out.remove = /只读/.test(e.message); }
    try { await m.resetSeed(); out.reset = false; }
    catch (e) { out.reset = /只读/.test(e.message); }
    try { await m.importAll({ entries: [], edges: [] }); out.import = false; }
    catch (e) { out.import = /只读/.test(e.message); }
    return out;
  })`);
  check('saveEntry 被拒绝', writeBlocked && writeBlocked.entry === true);
  check('saveEdge 被拒绝', writeBlocked && writeBlocked.edge === true);
  check('removeEdge 被拒绝', writeBlocked && writeBlocked.remove === true);
  check('resetSeed 被拒绝', writeBlocked && writeBlocked.reset === true);
  check('importAll 被拒绝', writeBlocked && writeBlocked.import === true);

  // ── 4. #/new 路由被拦 ──
  await go('#/new');
  const newRoute = await ev(`location.hash`);
  check('#/new 被重定向', newRoute !== '#/new', `当前 hash=${newRoute}`);

  // ── 5. 数据页不提供整库导出 ──
  await go('#/data');
  const dataText = await ev(`document.body.innerText`);
  check('数据页没有「导入 JSON」', !/导入 JSON/.test(dataText || ''));
  check('数据页没有「恢复初始数据」', !/恢复初始数据/.test(dataText || ''));
  check('数据页没有「导出 JSON」', !/导出 JSON/.test(dataText || ''));

  // ── 6. 收藏：详情页按钮 ──
  await go('#/e/th-tg');
  await ev(`localStorage.removeItem('kb-favorites')`);
  await ev(`window.dispatchEvent(new HashChangeEvent('hashchange'))`);
  await sleep(400);
  const favBtn = await ev(`!!document.querySelector('.detail-top .fav-btn')`);
  check('详情页有收藏按钮', favBtn);
  const before = await ev(`document.querySelector('.detail-top .fav-btn').textContent`);
  await ev(`document.querySelector('.detail-top .fav-btn').click()`);
  await sleep(300);
  const after = await ev(`document.querySelector('.detail-top .fav-btn').textContent`);
  check('点一下变成已收藏', /已收藏/.test(before) === false && /已收藏/.test(after) === true, `${before.trim()} → ${after.trim()}`);
  const stored = await ev(`localStorage.getItem('kb-favorites')`);
  check('收藏写进 localStorage', /th-tg/.test(stored || ''), stored);

  // ── 7. 列表行也能收藏 ──
  await go('#/list');
  const rowFav = await ev(`!!document.querySelector('.row-item .fav-btn')`);
  check('列表行有收藏按钮', rowFav);
  const rowLinkOk = await ev(`!!document.querySelector('.row-item a.row-link')`);
  check('列表行主体仍是可点链接', rowLinkOk);

  // ── 8. 收藏页 ──
  await go('#/fav');
  const favCount = await ev(`document.querySelectorAll('.row-fav').length`);
  check('收藏页显示 1 条', favCount === 1, `实际 ${favCount}`);
  const favName = await ev(`(document.querySelector('.row-fav .row-name')||{}).textContent||''`);
  check('收藏页条目名正确', favName === '转换生成语法', favName);

  // ── 9. 刷新后收藏仍在 ──
  await go('#/fav');
  const afterReload = await ev(`document.querySelectorAll('.row-fav').length`);
  check('刷新后收藏仍在', afterReload === 1, `实际 ${afterReload}`);

  // ── 10. 取消收藏 ──
  await ev(`document.querySelector('.row-fav .ghost').click()`);
  await sleep(400);
  const afterRemove = await ev(`document.querySelectorAll('.row-fav').length`);
  check('取消收藏后列表清空', afterRemove === 0, `实际 ${afterRemove}`);

  // ── 11. 导航有收藏 tab ──
  await go('#/');
  const tabCount = await ev(`[...document.querySelectorAll('.tab')].map(a => a.textContent.trim()).join('|')`);
  check('底部导航有「收藏」', /收藏/.test(tabCount || ''), tabCount);

  console.log(lines.join('\n'));
  console.log(errors.length ? 'JS ERRORS:\n' + errors.join('\n') : 'NO JS ERRORS');
  console.log(failed ? `\n✗ ${failed} 项失败` : '\n✓ 全部通过');
  ws.close();
} catch (e) {
  console.log('FAILED', e.message, '\n' + lines.join('\n'));
} finally {
  if (chrome) chrome.kill();
  process.exit(0);
}
