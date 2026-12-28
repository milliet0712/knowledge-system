// The parent can open the panel but never receives credentials or practice data.
export function portal(){
 return new Response(`<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>知语会员中心</title>
<link rel="stylesheet" href="/css/app.css"><link rel="stylesheet" href="/css/study.css?v=20">
<style>.top-actions{display:none}body{background:white}.membership{width:100%;max-width:100%;height:100%;max-height:100%;margin:0;border-radius:0;padding:18px}.membership::backdrop{background:white}</style>
<body data-cloud="free" data-portal="yes"><div class="top-actions" hidden></div>
<script type="module" src="/js/member.js?v=20"></script></body></html>`,{headers:{
  'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
  'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors https://milliet0712.github.io; base-uri 'none'; form-action 'none'",
  'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'
 }})
}
