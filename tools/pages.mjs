import {references,refNotice,sourceLabel} from '../js/references.js'
import {SEED} from '../js/seed.js'
import {clean} from '../js/learn-core.js'
import {mkdirSync,writeFileSync} from 'node:fs'
const dir=new URL('../entry/',import.meta.url)
mkdirSync(dir,{recursive:true})
const esc=t=>clean(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const base=process.argv[2]?.replace(/\/?$/,'/')
const pages=SEED.entries
const a=e=>'<a href="./'+e.id+'.html">'+esc(e.name)+'</a>'
const layout=(name,desc,body)=>`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><script src="../move.js"></script><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)} · 语言学知识体系</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(name)}"><meta property="og:description" content="${esc(desc)}"><style>body{font:17px/1.9 system-ui;color:#192c52;background:#f5f8ff;padding:18px;margin:2% auto;max-width:800px}main{background:white;padding:5%;border-radius:20px}a{color:#214dc1;display:inline-block;margin:4px 12px 4px 0;text-decoration:none}a:hover{text-decoration:underline}strong{display:block;color:#294b93;margin-top:1em}h1{line-height:1.4}header{margin-bottom:15px}</style><header><a href="../">知语 · 语言学知识体系</a><a href="./index.html">术语索引</a></header><main>${body}</main></html>`
for(const e of pages){
 const ids=SEED.edges.filter(x=>x.from===e.id||x.to===e.id).map(x=>x.from===e.id?x.to:x.from)
 const name=e.name+' '+(e.aliases[0]||'')
 const refs=references(e,SEED)
 const bibliography='<h2>参考文献</h2><small>'+esc(refNotice(refs))+'</small><ol>'+refs.map(r=>'<li>'+esc(r.kind)+' · '+esc(r.text)+' <a rel="noreferrer" href="'+esc(r.url)+'">'+sourceLabel(r)+'</a></li>').join('')+'</ol>'
 const body='<small>'+esc(e.type)+'　'+esc(e.period)+'</small><h1>'+esc(name)+'</h1><p>'+esc(e.summary)+'</p><a href="../#/e/'+e.id+'">查看图谱、对比与复习</a><article>'+esc(e.body).replace(/【([^】]+)】/g,'<strong>$1</strong>').replaceAll('\n','<br>')+'</article>'+bibliography+'<h2>相关条目</h2>'+pages.filter(x=>ids.includes(x.id)).map(a).join(' ')
 writeFileSync(new URL(e.id+'.html',dir),layout(name,e.summary,body))
}
writeFileSync(new URL('index.html',dir),layout('语言学术语索引','按类型查看所有语言学条目',[...new Set(pages.map(e=>e.type))].map(type=>'<h2>'+esc(type)+'</h2>'+pages.filter(e=>e.type===type).map(a).join(' ')).join('')))
if(base)writeFileSync(new URL('../sitemap.xml',dir),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['','entry/index.html',...pages.map(e=>'entry/'+e.id+'.html')].map(path=>'<url><loc>'+esc(base+path)+'</loc></url>').join('')+'</urlset>')
