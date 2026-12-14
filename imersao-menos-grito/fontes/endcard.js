function END(t,a){const e=$('#end');e.style.opacity=t<a?0:prog(t,a,.25);if(t<a)return;
 const el=(id,d,dy=40)=>{const p=ease(prog(t,a+d,.45));const x=$(id);x.style.opacity=p;x.style.transform=`translateY(${(1-p)*dy}px)`};
 el('#e1',.1);
 [...document.querySelectorAll('#e2 div')].forEach((x,i)=>{const p=back(prog(t,a+.25+i*.25,.5));x.style.opacity=cl(p);x.style.transform=`translateX(${(1-p)*-120}px)`});
 const b=$('#e3');b.style.width=220*ease(prog(t,a+.8,.5))+'px';
 el('#e4',.95);
 [...document.querySelectorAll('.li')].forEach((x,i)=>{const p=ease(prog(t,a+1.4+i*.18,.4));x.style.opacity=p;x.style.transform=`translateX(${(1-p)*60}px)`});
 el('#e5',2.3);
 const c=$('#e6');const p=back(prog(t,a+2.6,.5));c.style.opacity=cl(p*2);c.style.transform=`scale(${.6+.4*p*(1+.03*Math.sin((t-a)*6)*(t>a+3.2))})`;
 el('#e7',2.8,0);}
