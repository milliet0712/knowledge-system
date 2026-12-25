# 知语站长操作指南

当前线上版使用 Cloudflare Workers 和 D1。原 GitHub Pages 的首页和词条会跳转到线上版。两个网址的浏览器数据互相隔离。[原站笔记](https://milliet0712.github.io/knowledge-system/?legacy=1#/notes) 与 [原站收藏](https://milliet0712.github.io/knowledge-system/?legacy=1#/fav) 仍可访问。

## 第一次进入后台

1. 在 [Cloudflare 控制台](https://dash.cloudflare.com/) 找到 Workers & Pages → zhiyu-study → Settings → Variables and Secrets → Add。
2. 选择 Secret。名称填写 ADMIN_KEY，值使用密码管理器生成的至少 32 位随机英文字母与数字。密钥即站长凭证，请私下保存，不要截图、发送或提交到 GitHub。
3. 点击 Deploy，完成后打开 [站长后台](https://zhiyu-study.milliet073.workers.dev/admin/)。输入刚才保存的密钥。闲置 10 分钟或离开页面后需重新输入。如需更换密钥，编辑同一个 Secret 后重新部署。
4. 在「会员题库」选择私下交付的 zhiyu-cases-30.json，点「导入题库」。导入后应显示 42 题。重复题干会跳过，新增题保存在 D1。公开仓库只保留 12 道示例。
5. 可用自己的普通学习账户做首次测试。按用户名搜索，点击「开通 30 天」，再次打开学习站的账户面板核对有效期。手动开通不涉及收款。取消会员会立即清空剩余有效期，不会发起退款。

统计按账户计算，含测试账号。普通注册、会员付费都不能获得站长权限。浏览器本地的笔记、收藏和基础复习不上传后台。

## 启用邮箱登录（可选）

在 [Firebase 控制台](https://console.firebase.google.com/) 创建单独的免费 Spark 项目，在 Authentication → Sign-in method 启用 Email/Password，按需调整验证及重置邮件模板。在项目设置中取得 Web API Key。在 Cloudflare 为同一 Worker 增加 Secret，名称为 FIREBASE_API_KEY。部署后通过「邮箱注册」注册测试邮箱，检查邮箱验证、登录、重置邮件。若使用限制 API 的密钥，请保证可访问 Identity Toolkit API。真实用户上线前应说明使用 Firebase 处理邮箱和密码及相应隐私条款。

原账户请先用登录码登录，再选择「绑定邮箱」。按提示完成邮箱注册和验证，回到原账户点「绑定邮箱」提交邮箱和密码。在绑定前不要直接用新邮箱登录以免生成独立账户。一个邮箱仅支持一个账户。密码重置由 Firebase 托管。邮箱会话有效期 1 小时，重置密码后旧站点会话可能保留至到期，成功重新登录可替换旧会话。原登录码请妥善保存。

## 微信支付准备清单（默认关闭）

本项目采用普通商户 Native 电脑网页扫码，单次 12.90 元人民币，到账后增加 30 天。没有自动续费、自动退款、主动查单补单或财务对账功能。不要提前上线收款。

先阅读 [微信商户 Native 申请指引](https://pay.wechatpay.cn/doc/v3/merchant/4012791875)。申请经营主体需符合要求，准备真实经营资料、结算账户、已完成 ICP 备案的 PC 网站域名。备案与申请主体不同时按官方要求提供授权函。取得商户号、开通 Native 权限并绑定可用的 AppID 后，使用微信支付公钥模式。

仅在 Cloudflare 生产环境配置以下变量。不要在聊天、GitHub 或前端代码中放入真实凭证。

| 名称 | 值 |
|---|---|
| WX_APPID | 已绑定的应用 AppID |
| WX_MCHID | 普通商户号 |
| WX_SERIAL | 商户 API 证书序列号 |
| WX_PRIVATE_KEY | 商户 API 私钥，PKCS#8 PEM，使用 Secret |
| WX_PUBLIC_KEY_ID | 微信支付公钥 ID |
| WX_PUBLIC_KEY | 对应微信支付公钥，SPKI PEM |
| WX_API_V3_KEY | 商户 APIv3 密钥，32 字节，使用 Secret |
| WX_ORIGIN | 已审核的 HTTPS 站点根地址，不带末尾斜线 |
| WX_ENABLED | 默认留空。值为 1 才会允许真实下单 |

支付通知地址为站点根地址加 /api/wx/notify。请确认该路径允许微信支付通知访问。启用前应先配置预发布环境、售后与退款规则、隐私条款，核对订单和通知，按商户平台指引完成联调。未收到成功通知时不要让用户重复付款，需由站长核对商户平台的交易记录。当前测试为本地模拟，不代表通过真实商户验收。
