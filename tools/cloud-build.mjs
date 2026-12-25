import {cpSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
mkdirSync('dist',{recursive:true})
for(const path of ['admin','move.js','icons','css','entry','js','manifest.webmanifest','sw.js'])
 cpSync(path,'dist/'+path,{recursive:true})
const html=readFileSync('index.html','utf8')
 .replace('<body>','<body data-cloud="free">')
 .replace('</body>','<script type="module" src="/js/member.js"></script></body>')
writeFileSync('dist/index.html',html)
writeFileSync('dist/_headers','/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: same-origin\n')
