// 页面浏览补报。
//
// 统计脚本（百度统计）静态写在 index.html 的 <head> 里，首屏浏览由它自己上报。
// 这个模块只负责一件事：单页应用切换路由时手动补报一次页面浏览 ——
// 否则访客翻了十几个词条，后台也只会看到一条「首页」记录。
//
// 页面里没有统计脚本时（把 index.html 里那段 <script> 删了），
// window._hmt 不存在，这里什么都不做，不影响任何功能。
//
// 换别的统计服务时，只需要改 trackPageView 里的实现，调用方（app.js）不用动。

/**
 * 上报一次页面浏览。
 * @param {string} path 要上报的路径，例如 /knowledge-system/#/e/语音学
 */
export function trackPageView(path) {
  if (!path) return;
  const hmt = typeof window !== 'undefined' ? window._hmt : null;
  if (!Array.isArray(hmt)) return;
  try {
    hmt.push(['_trackPageview', path]);
  } catch (e) {
    // 统计失败不能影响浏览，静默忽略
  }
}

/** 当前路由对应的上报路径：路径 + hash，hash 里带着词条 id 和筛选条件。 */
export function currentPath() {
  return location.pathname + (location.hash || '#/');
}
