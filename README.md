# 知语 · 语言学知识体系学习版
[站长后台、私有题库、邮箱与微信支付配置](server/cloud.md)

基于 milliet0712/knowledge-system 的公开快照 4925f97783c0a384aa0678261b15cf5c6b0f2e6c 修改，保留原有 hash 链接与数据结构。新增 WTC、首页、条目对比、知识卡、间隔复习、错题、教材导读和本地文本提取。副本不加载原网站的第三方统计脚本。重新公开前确认数据、代码、教材内容的授权与统计配置。静态站免费提供 30 个专题、专题自测和参考文献。登录和会员版需独立运行，见 [部署说明](server/README.md)。尚未接入支付。

## 运行

解压后在有 index.html 的目录执行 python -m http.server 8765，再打开 http://localhost:8765/ 。请勿双击 HTML 打开 ES 模块。主站不需要 npm 依赖。静态服务器发布时将 index.html、entry、js、css、icons、manifest.webmanifest、sw.js 和 .nojekyll 放在同一站点根目录。可部署到子目录。保留备份，审核后合并，不要删除上游未包含在此包的文件。

## 数据与验证

修改内置内容后递增 js/seed.js 和 sw.js 的版本。Node 22+ 下运行 node tools/check.mjs 和 node tools/study-test.mjs。页面流程测试另需 npm install --no-save jsdom@26 再运行 node tools/flow-test.mjs。其他历史测试脚本沿用上游界面选择器，未适配新导航。
运行 node tools/pages.mjs 生成独立 HTML。指定公开根地址如 node tools/pages.mjs https://example.org/knowledge-system/ 会额外生成 sitemap.xml。私有站不会自动被搜索引擎收录。

## 使用边界

搜索框试试「输入假说和输出假说的区别」或 SLA。笔记页匹配 TXT、Markdown 中的已知名称及别名。导出的 TSV 可按两列导入 Anki。教材页按关联和术语匹配，仅作导读。自测从释义生成选择题，非真题。复习使用简化的间隔规则，非 FSRS。自测答错会加入待复习，错题本重练答对后移除错题。笔记页导出 JSON 是记录快照，不提供一键恢复。数据限当前浏览器与域名，勿清除站点数据。敏感内容不建议在共享设备输入。

## 免费试用部署

[用自己的 Cloudflare Free 账号部署知语](https://deploy.workers.cloudflare.com/?url=https://github.com/milliet0712/knowledge-system)

选择自己的 GitHub 账户，为副本使用未占用的新仓库名，例如 zhiyu-study。保留 D1 数据库绑定 DB 与默认构建配置。只使用免费方案，遇到付费提示先停下。部署完成后打开分配的 workers.dev 地址。此副本与原站独立更新，当前原站已配置跳转到 zhiyu-study.milliet073.workers.dev。域名变化后本地笔记与收藏不自动迁移。

点击登录、免费注册，输入用户名，保存仅显示一次的登录码。不要将登录码发给别人。暂不支持找回，重新登录将使之前的会话失效。账户只保存会员练习数据。免费注册不自动开通会员，无收款功能。测试样题源码公开。

站主可在自己的 Cloudflare D1 数据库控制台为已注册用户手动添加 30 天体验期。将 demo 换为实际用户名（小写）。每次执行会累加时间。

```sql
UPDATE learners SET until = max(until, unixepoch()*1000) + 2592000000 WHERE name = 'demo';
```

撤销体验权限可执行以下命令。

```sql
UPDATE learners SET until = 0 WHERE name = 'demo';
```

本地测试可运行 node tools/cloud-test.mjs（Node 24，临时 SQLite 模拟 D1 接口）。云端版与自托管 Node 版使用不同的账户数据库和登录方式。
