// 通过 GitHub REST API 发布到 GitHub Pages（全程只访问 api.github.com）。
//
// 为什么不用 git push：本机网络里 github.com 不可达，但 api.github.com 直连可用，
// 所以这里用 Git Data API 把所有文件打包成一次提交推上去。
//
// 用法：
//   node tools/publish-github.mjs <token> [仓库名] [公开|私有]
//   或设置环境变量 GITHUB_TOKEN 后直接 node tools/publish-github.mjs
//
// 例：
//   node tools/publish-github.mjs ghp_xxxx knowledge-system public
//
// token 需要 repo 权限（经典 PAT 勾选 repo，或细粒度 PAT 给目标仓库的 Contents 读写 + Pages 读写）。
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// 强制开启证书校验（当前环境默认把它关掉了，发布时不该带着这个降级）。
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '1';

const token = process.argv[2] || process.env.GITHUB_TOKEN;
const repoName = process.argv[3] || 'knowledge-system';
const isPrivate = (process.argv[4] || 'public').toLowerCase() === 'private';

if (!token) {
  console.error('缺少 token。用法：node tools/publish-github.mjs <token> [仓库名] [public|private]');
  process.exit(1);
}

const API = 'https://api.github.com';
const headers = {
  authorization: `Bearer ${token}`,
  accept: 'application/vnd.github+json',
  'x-github-api-version': '2022-11-28',
  'user-agent': 'kb-publish-script',
};

let calls = 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, { method = 'GET', body, retry = 5 } = {}) {
  for (let attempt = 0; ; attempt++) {
    calls++;
    let res;
    try {
      res = await fetch(API + path, {
        method,
        headers: { ...headers, ...(body ? { 'content-type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (err) {
      if (attempt >= retry) throw err;
      await sleep(800 * (attempt + 1));
      continue;
    }
    const text = await res.text();
    // 5xx 与限流同样重试
    if ((res.status >= 500 || res.status === 429) && attempt < retry) {
      await sleep(1200 * (attempt + 1));
      continue;
    }
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      /* 非 JSON 响应原样返回 */
    }
    return { status: res.status, ok: res.ok, json, text };
  }
}

function fail(msg, r) {
  console.error(`\n✗ ${msg}`);
  if (r) {
    console.error(`  HTTP ${r.status}: ${r.text.slice(0, 400)}`);
  }
  process.exit(1);
}

// ── 1. 确认账号 ─────────────────────────────────────────
const me = await api('/user');
if (!me.ok) fail('token 无效或已过期（GET /user 失败）', me);
const owner = me.json.login;
console.log(`✓ 账号：${owner}`);

// ── 2. 仓库不存在就创建 ─────────────────────────────────
let repo = await api(`/repos/${owner}/${repoName}`);
if (repo.status === 404) {
  const created = await api('/user/repos', {
    method: 'POST',
    body: {
      name: repoName,
      description: '语言学知识体系 PWA：632 条目 / 1915 关系，关系化知识库',
      private: isPrivate,
      auto_init: false,
      has_issues: true,
      has_wiki: false,
    },
  });
  if (!created.ok) fail(`创建仓库 ${repoName} 失败`, created);
  console.log(`✓ 已创建仓库：${owner}/${repoName}（${isPrivate ? '私有' : '公开'}）`);
} else if (!repo.ok) {
  fail('读取仓库信息失败', repo);
} else {
  console.log(`✓ 仓库已存在：${owner}/${repoName}`);
}

// ── 3. 引导：空仓库无法创建 blob，先放一个占位提交 ────────
const mainRef = await api(`/repos/${owner}/${repoName}/git/ref/heads/main`);
if (!mainRef.ok) {
  const boot = await api(`/repos/${owner}/${repoName}/contents/README.md`, {
    method: 'PUT',
    body: {
      message: '初始化仓库',
      content: Buffer.from(
        `# ${repoName}\n\n语言学知识体系 PWA：632 条目 / 1915 关系。\n`,
        'utf8',
      ).toString('base64'),
    },
  });
  if (!boot.ok) fail('初始化空仓库失败', boot);
  console.log('✓ 已初始化空仓库');
}

// ── 4. 收集要上传的文件 ─────────────────────────────────
let files;
try {
  files = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
} catch {
  console.error('✗ 读取 git 文件列表失败，请确认在 git 仓库内运行。');
  process.exit(1);
}
console.log(`✓ 待上传文件：${files.length} 个`);

// ── 5. 逐个创建 blob（base64，二进制也适用）─────────────
const tree = new Array(files.length);
let done = 0;
const CONCURRENCY = 4;
let cursor = 0;
async function worker() {
  while (cursor < files.length) {
    const i = cursor++;
    const path = files[i];
    const buf = readFileSync(join(ROOT, path));
    const r = await api(`/repos/${owner}/${repoName}/git/blobs`, {
      method: 'POST',
      body: { content: buf.toString('base64'), encoding: 'base64' },
    });
    if (!r.ok) fail(`上传 ${path} 失败`, r);
    tree[i] = { path, mode: '100644', type: 'blob', sha: r.json.sha };
    done++;
    if (done % 10 === 0 || done === files.length) {
      console.log(`  … 已上传 ${done}/${files.length}`);
    }
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log(`✓ 文件内容已上传（${tree.length} 个 blob）`);

// ── 6. 组装 tree ────────────────────────────────────────
const treeRes = await api(`/repos/${owner}/${repoName}/git/trees`, {
  method: 'POST',
  body: { tree },
});
if (!treeRes.ok) fail('创建 tree 失败', treeRes);

// ── 6. 提交 ─────────────────────────────────────────────
const refRes = await api(`/repos/${owner}/${repoName}/git/ref/heads/main`);
const parents = refRes.ok ? [refRes.json.object.sha] : [];

const commitRes = await api(`/repos/${owner}/${repoName}/git/commits`, {
  method: 'POST',
  body: {
    message: parents.length
      ? '更新知识体系内容'
      : '语言学知识体系 PWA：632 条目 / 1915 关系',
    tree: treeRes.json.sha,
    parents,
  },
});
if (!commitRes.ok) fail('创建提交失败', commitRes);
const commitSha = commitRes.json.sha;

// ── 7. 更新 main 分支 ───────────────────────────────────
const refUpdate = parents.length
  ? await api(`/repos/${owner}/${repoName}/git/refs/heads/main`, {
      method: 'PATCH',
      body: { sha: commitSha, force: false },
    })
  : await api(`/repos/${owner}/${repoName}/git/refs`, {
      method: 'POST',
      body: { ref: 'refs/heads/main', sha: commitSha },
    });
if (!refUpdate.ok) fail('更新 main 分支失败', refUpdate);
console.log(`✓ 已推送到 main：${commitSha.slice(0, 7)}`);

// ── 8. 开启 GitHub Pages ────────────────────────────────
const pagesCreate = await api(`/repos/${owner}/${repoName}/pages`, {
  method: 'POST',
  body: { source: { branch: 'main', path: '/' } },
});
if (pagesCreate.ok) {
  console.log('✓ GitHub Pages 已开启');
} else if (pagesCreate.status === 409) {
  const pagesUpdate = await api(`/repos/${owner}/${repoName}/pages`, {
    method: 'PUT',
    body: { source: { branch: 'main', path: '/' } },
  });
  console.log(pagesUpdate.ok ? '✓ GitHub Pages 配置已更新' : '⚠ Pages 已存在，配置更新失败（不影响访问）');
} else if (pagesCreate.status === 403) {
  console.log('⚠ 没有开启 Pages 的权限。请手动到仓库 Settings → Pages，Source 选 main / root。');
} else {
  console.log(`⚠ 开启 Pages 失败（HTTP ${pagesCreate.status}）。可手动到 Settings → Pages 设置。`);
}

// ── 9. 结果 ─────────────────────────────────────────────
const pages = await api(`/repos/${owner}/${repoName}/pages`);
const url = pages.ok ? pages.json.html_url : `https://${owner}.github.io/${repoName}/`;

console.log('');
console.log('════════════════════════════════════════');
console.log(`  仓库：https://github.com/${owner}/${repoName}`);
console.log(`  站点：${url}`);
console.log('════════════════════════════════════════');
console.log(`共发起 ${calls} 次 API 调用`);
console.log('提示：Pages 首次构建需要 1–2 分钟才会生效。');
console.log('发布完成后建议到 GitHub Settings → Developer settings → Tokens 撤销这个 token。');
