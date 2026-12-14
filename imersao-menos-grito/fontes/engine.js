// timeline helpers: R(t) is called per frame with t in seconds
const $=s=>document.querySelector(s);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ease=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const prog=(t,a,d)=>cl((t-a)/d);
function vis(el,t,a,b,fi=.12,fo=.12){el.style.opacity= t<a||t>b?0:Math.min(fi?prog(t,a,fi):1, fo?1-prog(t,b-fo,fo):1);}
function shake(t,amp,f=38){return [Math.sin(t*f)*amp+Math.sin(t*f*1.7)*amp*.5, Math.cos(t*f*1.3)*amp*.7];}
function words(el,t,a,step){[...el.querySelectorAll('.w')].forEach((w,i)=>{const p=ease(prog(t,a+i*step,.25));w.style.opacity=p;w.style.transform=`translateY(${(1-p)*30}px)`;});}
function splitWords(el){const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(s=>{if(!s)return;if(/^\s+$/.test(s))fr.appendChild(document.createTextNode(' '));else{const sp=document.createElement('span');sp.className='w';sp.textContent=s;fr.appendChild(sp);}});c.replaceWith(fr);}else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};walk(el);}
document.querySelectorAll('[data-split]').forEach(splitWords);
