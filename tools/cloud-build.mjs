import './create-bank.mjs'
import {existsSync,cpSync,rmSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
rmSync('dist/js/past-guides.js',{force:true})
mkdirSync('dist',{recursive:true})
for(const path of ['admin','move.js','icons','css','entry','js','manifest.webmanifest','sw.js'])
 cpSync(path,'dist/'+path,{recursive:true})
const html=readFileSync('index.html','utf8')
 .replace('<script type="module" src="./js/portal.js"></script>', '')
 .replace('语言学术语索引</a>', '语言学术语索引</a> 或 <a style="color:#2858d7" href="https://milliet0712.github.io/knowledge-system/?legacy=1#/">学习主站</a>')
 .replace('<body>','<body data-cloud="free">')
 .replace('</body>','<script type="module" src="/js/member.js"></script></body>')
writeFileSync('dist/index.html',html)
writeFileSync('dist/_headers','/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: same-origin\n')
cpSync('node_modules/qrcode-generator/dist/qrcode.mjs','dist/js/qr.js')

// Fail closed if a future edit accidentally republishes a server bundle.
for(const path of ['server','tools','js/past-guides.js','js/guide-data.mjs','js/.bank.mjs']){
 if(existsSync('dist/'+path))throw Error('公开目录中含有不应发布的文件 '+path)
}
