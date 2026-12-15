// Renderiza as peças HTML em PNG. Uso: node render.js [pasta=pecas] [saida=png]
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=path.join(__dirname,process.argv[2]||'pecas');const out=path.join(__dirname,process.argv[3]||'png');
fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html'))){
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);
 const el=await p.$('.peca');await el.screenshot({path:path.join(out,f.replace('.html','.png'))});await p.close();}
await b.close();})();
