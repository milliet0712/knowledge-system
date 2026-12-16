// 搜索框回归测试：逐字输入时输入框不能被重建（否则中文输入法会断、点不动）。
// 用法：node tools/searchtest.mjs
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://127.0.0.1:8765/';
const port = 9335;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), 'kb-search-'));
let chrome = null;
const errors = [];
const log = [];
let failed = 0;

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

function check(name, ok, extra = '') {
  if (!ok) failed++;
  log.push(`${ok ? '✓' : '✗'} ${name}${extra ? ' — ' + extra : ''}`);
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

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: BASE + '#/list' });
  await sleep(2500);

  // 记录输入框节点，之后每一步都核对它没被换掉
  await ev(`window.__inp = document.querySelector('input[type=search]'); window.__inp.focus(); window.__same = () => document.querySelector('input[type=search]') === window.__inp; window.__focused = () => document.activeElement === window.__inp; window.__rows = () => document.querySelectorAll('.row-item').length; window.__type = (t) => { window.__inp.value += t; window.__inp.dispatchEvent(new Event('input', { bubbles: true })); }; true`);
  const all = await ev(`window.__rows()`);
  check('初始列表有内容', all > 100, `${all} 条`);

  // 1) 逐字母输入（ASCII）
  for (const ch of ['y', 'u']) {
    await ev(`window.__type(${JSON.stringify(ch)})`);
    await sleep(120);
  }
  const same1 = await ev(`window.__same()`);
  const focused1 = await ev(`window.__focused()`);
  const val1 = await ev(`window.__inp.value`);
  const rows1 = await ev(`window.__rows()`);
  const hash1 = await ev(`location.hash`);
  check('逐字母输入后输入框没被重建', same1);
  check('输入框仍持有焦点', focused1);
  check('输入内容累积', val1 === 'yu', `value="${val1}"`);
  check('结果随输入刷新', rows1 !== all, `${all} → ${rows1}`);
  check('地址栏同步（不触发整页重绘）', hash1.includes('q=yu'), hash1);

  // 2) 中文输入法：composition 期间不刷新，结束后刷新
  await ev(`window.__inp.value = ''; window.__inp.dispatchEvent(new Event('input', { bubbles: true })); true`);
  await sleep(120);
  const rowsEmpty = await ev(`window.__rows()`);
  await ev(`window.__inp.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true })); window.__inp.value = 'y'; window.__inp.dispatchEvent(new Event('input', { bubbles: true })); true`);
  await sleep(120);
  const rowsDuring = await ev(`window.__rows()`);
  const sameDuring = await ev(`window.__same()`);
  await ev(`window.__inp.value = '语'; window.__inp.dispatchEvent(new Event('input', { bubbles: true })); window.__inp.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '语' })); true`);
  await sleep(200);
  const rowsAfter = await ev(`window.__rows()`);
  const same2 = await ev(`window.__same()`);
  const focused2 = await ev(`window.__focused()`);
  check('拼音输入过程中不刷新结果', rowsDuring === rowsEmpty, `${rowsEmpty} → ${rowsDuring}`);
  check('拼音过程中输入框没被重建', sameDuring);
  check('上屏后结果刷新', rowsAfter > 0 && rowsAfter !== rowsEmpty, `${rowsEmpty} → ${rowsAfter}`);
  check('上屏后输入框仍在且有焦点', same2 && focused2);

  // 3) 结果可点击
  const name = await ev(`(document.querySelector('.row-item .row-name')||{}).textContent||''`);
  await ev(`document.querySelector('.row-item a.row-link').click()`);
  await sleep(700);
  const title = await ev(`(document.querySelector('.detail-head h1')||{}).textContent||''`);
  check('点击搜索结果能进详情', title === name && !!title, `点了「${name}」→ 详情「${title}」`);

  // 4) 顶部搜索按钮能把焦点送进搜索框
  await send('Page.navigate', { url: BASE + '#/' });
  await sleep(2000);
  await ev(`document.getElementById('btn-search').click()`);
  await sleep(900);
  const focused3 = await ev(`document.activeElement && document.activeElement.type === 'search'`);
  check('右上角搜索按钮聚焦到搜索框', !!focused3);

  console.log(log.join('\n'));
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'NO JS ERRORS');
  console.log(failed ? `\n${failed} 项未通过` : '\n全部通过');
  ws.close();
} catch (e) {
  console.log('FAILED', e.message, '\n' + log.join('\n'));
} finally {
  if (chrome) chrome.kill();
  process.exit(0);
}
