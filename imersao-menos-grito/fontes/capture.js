// node capture.js <reel.html> <outdir> [fps] [onlyTimes,comma]
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [f,out,fpsA,only]=process.argv.slice(2);const fps=+fpsA||30;fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve(f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const dur=await p.evaluate(()=>DUR);
const times=only?only.split(',').map(Number):[...Array(Math.round(dur*fps)).keys()].map(i=>i/fps);
let i=0;for(const t of times){await p.evaluate(t=>R(t),t);
 await p.screenshot({path:path.join(out,only?`t_${t}.jpg`:`f_${String(i).padStart(5,'0')}.jpg`),type:'jpeg',quality:92});i++;}
await b.close();console.log('frames',i);})();
