// 用 Chrome DevTools Protocol 截图并收集 JS 报错。
// 用法：node tools/shot.mjs <url> <out.png> [width] [height] [full]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const [, , url, out, w = '430', h = '900', full = 'full'] = process.argv;
const port = 9333;

const profile = mkdtempSync(join(tmpdir(), 'kb-chrome-'));
let chrome = null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function tryJson(path, method = 'GET') {
  try {
    const r = await fetch(`http://127.0.0.1:${port}${path}`, { method });
    if (r.ok) return await r.json();
  } catch (e) {}
  return null;
}

async function ensureChrome() {
  if (await tryJson('/json/version')) return; // 已有实例，直接复用
  chrome = spawn(
    CHROME,
    [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
      '--no-first-run', '--no-default-browser-check',
    ],
    { stdio: 'ignore' }
  );
  for (let i = 0; i < 60; i++) {
    if (await tryJson('/json/version')) return;
    await sleep(250);
  }
  throw new Error('chrome 没起来');
}

const errors = [];
try {
  await ensureChrome();
  let target = (await tryJson('/json/list') || []).find((t) => t.type === 'page');
  if (!target) target = await tryJson('/json/new?about:blank', 'PUT');
  if (!target) throw new Error('拿不到页面目标');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method) {
      events.push(msg);
      if (msg.method === 'Runtime.exceptionThrown') {
        const d = msg.params.exceptionDetails;
        errors.push('EXCEPTION: ' + (d.exception && d.exception.description ? d.exception.description : d.text));
      }
      if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        errors.push('console.error: ' + msg.params.args.map((a) => a.value || a.description || '').join(' '));
      }
      if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
        errors.push('LOG: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
      }
    }
  };
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = ++id;
      pending.set(i, res);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  // 清掉旧的 Service Worker 与缓存，确保测的是最新代码
  await send('Page.navigate', { url: new URL('./', url).href });
  await sleep(1500);
  await send('Runtime.evaluate', {
    expression: `Promise.all([
      navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))),
      caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    ]).then(() => 'cleared')`,
    awaitPromise: true,
    returnByValue: true,
  });
  await sleep(300);
  await send('Emulation.setDeviceMetricsOverride', {
    width: Number(w), height: Number(h), deviceScaleFactor: 2, mobile: Number(w) < 700,
  });
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(300);
  await send('Page.navigate', { url });
  await sleep(2500);

  // 等数据渲染完成（最多 6 秒）
  for (let i = 0; i < 24; i++) {
    const r = await send('Runtime.evaluate', {
      expression: `!!document.querySelector('.hero, .detail-head, .list-head, .card')`,
      returnByValue: true,
    });
    if (r.result && r.result.result && r.result.result.value === true) break;
    await sleep(250);
  }
  await sleep(600);

  let clip;
  if (full === 'full') {
    const m = await send('Page.getLayoutMetrics');
    const cs = m.result.cssContentSize || m.result.contentSize;
    clip = { x: 0, y: 0, width: cs.width, height: Math.min(cs.height, 6000), scale: 1 };
  }
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: full === 'full',
    ...(clip ? { clip } : {}),
  });
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'));

  const info = await send('Runtime.evaluate', {
    expression: `JSON.stringify({title: document.title, cards: document.querySelectorAll('.card').length, nodes: document.querySelectorAll('svg.graph .node').length, chips: document.querySelectorAll('.chip').length, tabs: document.querySelectorAll('.tab').length, text: document.body.innerText.slice(0,160)})`,
    returnByValue: true,
  });
  console.log('INFO', info.result.result.value);
  const sw = await send('Runtime.evaluate', {
    expression: `navigator.serviceWorker.getRegistrations().then(r => r.length)`,
    awaitPromise: true,
    returnByValue: true,
  });
  const mf = await send('Runtime.evaluate', {
    expression: `fetch('manifest.webmanifest').then(r=>r.json()).then(j=>j.short_name+' / 图标'+j.icons.length+'个 / '+j.display)`,
    awaitPromise: true,
    returnByValue: true,
  });
  console.log('SW 注册数:', sw.result.result.value, '| manifest:', mf.result.result.value);
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'NO JS ERRORS');
  ws.close();
} catch (e) {
  console.log('FAILED', e.message);
} finally {
  if (chrome) chrome.kill();
  process.exit(0);
}
