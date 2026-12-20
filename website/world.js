'use strict';
// Procedural pixel landscape, rendered at low resolution.
const canvas=document.querySelector('#world'), ctx=canvas.getContext('2d'), toggle=document.querySelector('#time');
const still=matchMedia('(prefers-reduced-motion: reduce)');
let dawn=false, timer;
function landscape(){
 clearInterval(timer);
 const w=canvas.width=Math.max(120,Math.round(canvas.clientWidth/3)), h=canvas.height=Math.max(96,Math.round(canvas.clientHeight/3));
 const small=innerWidth<=800, x=Math.floor(w*(small?.64:.766)), y=Math.floor(h*.295), water=Math.floor(h*.71), unit=Math.max(1,Math.round(h/180));
 let seed=73;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function rect(a,b,c,d,color){ctx.fillStyle=color;ctx.fillRect(Math.floor(a),Math.floor(b),Math.ceil(c),Math.ceil(d))}
 const sky=ctx.createLinearGradient(0,0,0,water);
 [dawn?'#35334f':'#07181d',dawn?'#bc7771':'#12514c',dawn?'#ffd195':'#91ddb0'].forEach((c,i)=>sky.addColorStop(i/2,c));rect(0,0,w,h,sky);
 const r=Math.round(h*.074), halo=ctx.createRadialGradient(x,y,r,x,y,r*5);
 halo.addColorStop(0,dawn?'#ffda8ada':'#bdffd396');halo.addColorStop(1,'#ffffff00');rect(0,0,w,h,halo);
 if(!dawn)for(let i=0;i<w*.42;i++){let a=rand()*w,b=rand()*water*.72;rect(a,b,1,1,rand()>.5?'#b7fae5':'#81b4ac')}
 rect(x-r,y-r,r*2,r*2,dawn?'#fff7c4':'#ddffdf');
 for(let i=0;i<24;i++){let a=rand()*w,b=rand()*h*.3+h*.17;rect(a,b,rand()*h*.32,1+rand()*2,'#e0ffe911');rect(a+6,b-2,rand()*h*.14,2,'#e0ffe911')}
 function pine(a,b,s,c){rect(a-1,b-s,2,s,c);for(let j=0;j<4;j++){const width=1+Math.floor(s*(.04+j*.034));rect(a-width,b-s+j*s*.18,width*2+1,s*.23,c)}}
 const colors=dawn?['#b77366','#874f54','#513848','#292635']:['#438677','#285f59','#17433f','#0c2c2b'];
 colors.forEach((color,k)=>{let prev=0;for(let a=0;a<w;a+=2){let t=(a-x)/h;let b=water-h*(.25-.053*k+.08*Math.sin(t*10+k*3-1)+.04*Math.cos(t*23+k)+.017*Math.sin(t*51)+Math.min(.13,Math.abs(t)*.15))+rand()*2;b=Math.round(b/2)*2;rect(a,b,2,water-b,color);if(k>1&&rand()<.35)pine(a,b+1,(rand()+.32)*h*(k===3?.092:.05),color);prev=b}});
 const ground=dawn?'#251f2b':'#0a2120';
 for(let a=0;a<w;a+=3){const b=water-Math.max(0,Math.floor((a-x-h*.12)*.26+rand()*2));rect(a,b,3,water-b+1,ground);if(a>x+h*.21&&rand()<.4)pine(a,b+1,h*(.14+rand()*.21),ground)}
 // A log cabin on the far bank.
 const u=unit, cx=x-Math.round(h*.2), base=water-3*u;
 function tile(a,b,c,d,col){rect(cx+a*u,base+b*u,c*u,d*u,col)}
 tile(-12,0,30,2,ground);tile(-18,2,42,2,ground);tile(-9,-10,23,10,'#432c24');tile(-8,-10,12,10,'#75432c');
 for(let j=0;j<4;j++)tile(-8,-9+2*j,22,1,'#211b2066');
 tile(8,-20,3,10,'#282129');for(let j=0;j<7;j++){tile(-11+j,-10-j,27-2*j,1,'#172328');tile(-11+j,-10-j,2,1,'#458071')}
 tile(-6,-7,4,5,'#ffaf52');tile(-5,-6,2,3,'#fff19a');tile(0,-7,3,7,'#2a1b1b');tile(7,-6,4,4,'#ffa044');
 pine(cx-16*u,water,35*u,ground);pine(cx-25*u,water,23*u,ground);
 for(let b=1;b<h-water;b++){let drift=Math.round((rand()-.5)*(2+b*.12));ctx.drawImage(canvas,0,water-b,w,1,drift,water+b,w,1);rect(0,water+b,w,1,dawn?'#281b335e':'#06272d75');if(rand()<.68)rect(x-r+rand()*r*2-4,water+b,rand()*r,1,dawn?'#ffdd9277':'#baffe677');if(b<23)rect(cx-6*u+rand()*5,water+b,rand()*6,1,'#ffa34299')}
 for(let i=0;i<w;i++)rect(rand()*w,water+rand()*(h-water),rand()*12,1,'#061a222e');
 for(let a=0;a<w;a+=3){const edge=Math.min(a,w-a)/h;if(edge<.4){let b=h-(.4-edge)*h*.55-rand()*2;rect(a,b,3,h-b,'#081516');if(rand()<.3)pine(a,b+2,(.41-edge)*h*(.5+rand()),'#081516')}}
 const baseImage=ctx.getImageData(0,0,w,h), motes=Array.from({length:32},()=>[rand()*w,rand()*h*.38,rand()*6]);
 if(!still.matches)timer=setInterval(()=>{if(document.hidden)return;ctx.putImageData(baseImage,0,0);const t=performance.now()/1300;for(const [a,b,f] of motes){ctx.globalAlpha=.45+.43*Math.sin(t+f);rect(a+Math.sin(t+f)*3,h*.58+b+Math.cos(t*.6+f)*4,1,1,'#fff6a0')}ctx.globalAlpha=1},100);
}
if(ctx){landscape();toggle.hidden=false;toggle.onclick=()=>{dawn=!dawn;toggle.querySelector('span').textContent=dawn?'Включить ночь':'Включить рассвет';landscape()};new ResizeObserver(landscape).observe(canvas);still.addEventListener('change',landscape)}