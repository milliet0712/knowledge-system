// 浏览器端写入流程冒烟测试：加关系 → 删关系 → 新建条目 → 删条目。
// 用法：node tools/uitest.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://127.0.0.1:8765/';
const port = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'kb-chrome-'));
let chrome = null;
const errors = [];
const log = [];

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

try {
  await ensureChrome();
  const target = (await tryJson('/json/list') || []).find((t) => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      errors.push('EXCEPTION: ' + (d.exception && d.exception.description ? d.exception.description : d.text));
    }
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
    // 站点默认只读；这个测试要验证写入流程，所以临时打开开关并重绘
    await ev(`import('/js/config.js').then((m) => {
      m.CONFIG.allowEdit = true;
      const b = document.getElementById('btn-new');
      if (b) b.hidden = false;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    })`);
    await sleep(300);
  };

  await send('Page.enable');
  await send('Runtime.enable');

  // 1) 加关系
  await go('#/e/th-tg');
  const before = await ev(`document.querySelectorAll('.rel-item').length`);
  await ev(`document.querySelector('.detail-top .primary').click()`);
  await sleep(500);
  const sheetOpen = await ev(`!!document.querySelector('.sheet')`);
  await ev(`document.querySelector('.pick-list .pick').click()`);
  await sleep(300);
  const disabled = await ev(`document.querySelector('.sheet .primary').disabled`);
  await ev(`document.querySelector('.sheet .primary').click()`);
  await sleep(900);
  const after = await ev(`document.querySelectorAll('.rel-item').length`);
  const toast1 = await ev(`(document.getElementById('toast')||{}).textContent||''`);
  log.push(`加关系: 弹层=${sheetOpen} 按钮禁用=${disabled} 关系数 ${before} → ${after} 提示="${toast1}"`);

  // 2) 删关系（第一条关系的 ✕）
  await ev(`document.querySelector('.rel-item .x').click()`);
  await sleep(400);
  const confirmShown = await ev(`!!document.querySelector('.confirm')`);
  await ev(`document.querySelectorAll('.sheet .danger:not(.ghost)')[0].click()`);
  await sleep(900);
  const after2 = await ev(`document.querySelectorAll('.rel-item').length`);
  log.push(`删关系: 确认框=${confirmShown} 关系数 ${after} → ${after2}`);

  // 3) 新建条目
  await ev(`document.getElementById('btn-new').click()`);
  await sleep(500);
  await ev(`(() => {
    const inp = document.querySelector('.sheet input[placeholder="如：语域理论"]');
    inp.value = '__测试条目__';
    inp.dispatchEvent(new Event('input', {bubbles:true}));
    const s = document.querySelector('.sheet input[placeholder="1957"]');
    if (s) { s.value = '2001'; s.dispatchEvent(new Event('input', {bubbles:true})); }
  })()`);
  await sleep(200);
  await ev(`document.querySelector('.sheet .primary').click()`);
  await sleep(1200);
  const hash = await ev(`location.hash`);
  const title = await ev(`(document.querySelector('.detail-head h1')||{}).textContent||''`);
  log.push(`新建条目: 跳转=${hash} 标题="${title}"`);

  // 4) 删除刚建的条目
  await ev(`document.querySelector('.detail-top .ghost').click()`);
  await sleep(500);
  await ev(`document.querySelector('.sheet .danger.ghost').click()`);
  await sleep(400);
  await ev(`document.querySelectorAll('.sheet .danger:not(.ghost)')[0].click()`);
  await sleep(1000);
  const hash2 = await ev(`location.hash`);
  const exists = await ev(`document.body.innerText.includes('__测试条目__')`);
  log.push(`删条目: 跳转=${hash2} 页面仍含该条目=${exists}`);

  // 5) 搜索
  await go('#/list?q=%E8%AF%AD%E5%9F%9F');
  const rows = await ev(`document.querySelectorAll('.row-item').length`);
  log.push(`搜索"语域": ${rows} 条结果`);

  console.log(log.join('\n'));
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'NO JS ERRORS');
  ws.close();
} catch (e) {
  console.log('FAILED', e.message, '\n' + log.join('\n'));
} finally {
  if (chrome) chrome.kill();
  process.exit(0);
}
