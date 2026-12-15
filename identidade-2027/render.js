// Renderiza as peças HTML em PNG (1080 px de largura). Uso: node render.js [scale]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const scale=+(process.argv[2]||1);const b=await chromium.launch();
const dir=path.join(__dirname,'pecas');const out=path.join(__dirname,'png');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:scale});
 await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);
 const el=await p.$('.peca');await el.screenshot({path:path.join(out,f.replace('.html','.png'))});await p.close();}
await b.close();})();
