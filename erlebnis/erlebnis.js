(()=>{
const R=document.getElementById('erlebnis');if(!R)return;
const $=id=>document.getElementById('e-'+id);
const clean=$('clean'),dirty=$('dirty'),wipe=$('wipe'),bar=$('bar'),hint=$('hint'),turn=$('turn'),idirty=$('idirty'),iclean=$('iclean');
const caps=[1,2,3,4,5].map(i=>$('c'+i));
const tctx=turn.getContext('2d'),NF=96,ND=82,B='/erlebnis/',CX=[0.643, 0.643, 0.643, 0.6422, 0.6422, 0.6418, 0.641, 0.6402, 0.6387, 0.6375, 0.6355, 0.6344, 0.6316, 0.6297, 0.6273, 0.6254, 0.6227, 0.6199, 0.6172, 0.6145, 0.6117, 0.6102, 0.607, 0.6039, 0.6, 0.5949, 0.5891, 0.5836, 0.5789, 0.5738, 0.5691, 0.5648, 0.5602, 0.5555, 0.55, 0.5438, 0.5375, 0.5332, 0.5301, 0.5262, 0.523, 0.5215, 0.5203, 0.518, 0.5152, 0.5137, 0.5117, 0.5098, 0.5074, 0.5059, 0.5055, 0.5039, 0.5023, 0.5016, 0.5004, 0.4996, 0.4984, 0.4973, 0.5016, 0.4984, 0.4938, 0.491, 0.4883, 0.4855, 0.4824, 0.4797, 0.4766, 0.4738, 0.4711, 0.468, 0.4656, 0.4637, 0.4602, 0.457, 0.4551, 0.4551, 0.4535, 0.4527, 0.4512, 0.45, 0.4496, 0.4508, 0.4512, 0.4527, 0.452, 0.4535, 0.4539, 0.4543, 0.4555, 0.4559, 0.4562, 0.4578, 0.4594, 0.4605, 0.4625, 0.4637];
const FR=[];let loaded=false,lastF=-1,lastPos=-1,drewOk=false;
const SM=innerWidth<=760,HD=!SM&&innerWidth*Math.min(devicePixelRatio||1,2)>1700,SUF=SM?'-m':HD?'-hd':'',FW=SM?960:HD?1920:1280,FH=FW*9/16;
const ok=im=>im&&im.complete&&im.naturalWidth>0;
// Standbilder sofort und mit Vorrang laden
[dirty,clean,idirty,iclean].forEach((im,i)=>{im.loading='lazy';if(i<2)im.fetchPriority='high';if(!im.getAttribute('src'))im.src=HD?im.dataset.src.replace('.webp','-2560.webp'):im.dataset.src});
function load(){if(loaded)return;loaded=true;
  const all=[];for(let i=0;i<NF;i++)all.push(['dreh',i,i]);for(let i=0;i<ND;i++)all.push(['tuer',i,NF+i]);
  // grob nach fein: erst jedes 16., dann 8., 4., 2., 1. Bild
  const order=[],seen=new Set();for(const st of [16,8,4,2,1])for(let k=0;k<all.length;k+=st)if(!seen.has(k)){seen.add(k);order.push(all[k])}
  let next=0;const run=()=>{if(next>=order.length)return;const [dir,i,idx]=order[next++];const im=new Image();im.decoding='async';
    im.onload=im.onerror=()=>{if(Math.abs(idx-lastF)<20)drawTurn(lastF,lastPos,true);run()};im.src=B+dir+SUF+'/'+String(i).padStart(3,'0')+'.webp';FR[idx]=im};
  for(let c=0;c<6;c++)run();}
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();load()}},{rootMargin:'200% 0px'});io.observe(R);
function drawTurn(i,pos,force){
  if(!loaded)return;
  const d=Math.min(devicePixelRatio||1,2),W=turn.clientWidth*d|0,H=turn.clientHeight*d|0;
  if(turn.width!==W||turn.height!==H){turn.width=W;turn.height=H;force=true}
  if(!force&&i===lastF&&pos===lastPos)return;
  lastF=i;lastPos=pos;
  const lo=i>=NF?NF:0,hi=i>=NF?NF+ND-1:NF-1;let im=null;
  for(let r=0;r<=hi-lo;r++){if(i-r>=lo&&ok(FR[i-r])){im=FR[i-r];break}if(i+r<=hi&&ok(FR[i+r])){im=FR[i+r];break}}
  if(!im){drewOk=false;return}
  const s=Math.max(W/FW,H/FH),dw=FW*s,dh=FH*s,my=innerWidth<=760?.5:.55;
  tctx.drawImage(im,(W-dw)*pos/100,(H-dh)*my,dw,dh);drewOk=true;
}
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const fade=(p,a,b,c,d)=>clamp(Math.min((p-a)/(b-a),(d-p)/(d-c)));
function frame(){
  const r=R.getBoundingClientRect(),vh=innerHeight;
  if(r.bottom<-50||r.top>vh+50)return;
  const p=clamp(-r.top/(r.height-vh));
  const w=ease(clamp((p-.03)/.21));
  clean.style.clipPath=`inset(0 ${(1-w)*100}% 0 0)`;
  const w2=ease(clamp((p-.79)/.16));
  iclean.style.clipPath=`inset(0 ${(1-w2)*100}% 0 0)`;
  idirty.style.opacity=p>=.742?1:0;
  const ww=(w>0.002&&w<.998)?w:((w2>0.002&&w2<.998)?w2:-1);
  wipe.style.transform=`translateX(${Math.max(ww,0)*R.clientWidth}px)`;
  wipe.style.opacity=ww>=0?1:0;
  
  let fi,c;
  if(p<.53){const u=clamp((p-.27)/.25)*2;const f=u<=1?u:2-u;fi=Math.round(f*(NF-1));c=CX[fi];}
  else{const d=clamp((p-.54)/.20);fi=NF+Math.round(d*(ND-1));c=CX[0]+(.5-CX[0])*d;}
  if(innerWidth<=760){const box=turn.clientWidth/turn.clientHeight,fr=Math.min(1,box/(16/9)),P=x=>clamp((x-fr/2)/(1-fr))*100;
    dirty.style.objectPosition=clean.style.objectPosition=`${P(CX[0])}% 50%`;idirty.style.objectPosition=iclean.style.objectPosition=`${P(.5)}% 50%`;drawTurn(fi,P(c));}
  else{dirty.style.objectPosition=clean.style.objectPosition=idirty.style.objectPosition=iclean.style.objectPosition='';drawTurn(fi,15);}
  turn.style.opacity=(p>.255&&drewOk)?1:0;
  caps[0].style.opacity=fade(p,-1,0,.025,.05);
  caps[1].style.opacity=fade(p,.035,.06,.22,.25);
  caps[2].style.opacity=fade(p,.29,.33,.48,.52);
  caps[3].style.opacity=fade(p,.66,.70,.84,.87);
  const o5=fade(p,.92,.95,2,3)*clamp((r.bottom-vh*.55)/(vh*.45));
  caps[4].style.opacity=o5;caps[4].style.pointerEvents=o5>.5?'auto':'none';
  hint.style.opacity=p<.03?1:0;
  bar.style.width=(p*100)+'%';
}
let tk=false;
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{frame();tk=false})}},{passive:true});
addEventListener('resize',()=>{lastF=-1;frame()});frame();
})();
