// node render.js [names...] -> ../estaticos/<name>.png
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();
const names=process.argv.slice(2).length?process.argv.slice(2):fs.readdirSync(__dirname).filter(f=>/^\d\d-.*\.html$/.test(f)).map(f=>f.slice(0,-5));
for(const n of names){const story=n.endsWith('story');
 const p=await b.newPage({viewport:{width:1080,height:story?1920:1350}});
 await p.goto('file://'+path.join(__dirname,n+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
 await p.screenshot({path:path.join(__dirname,'..','estaticos',n+'.png')});await p.close();console.log('ok',n);}
await b.close();})();
