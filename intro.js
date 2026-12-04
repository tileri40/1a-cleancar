(()=>{
const hero=document.querySelector('.image-hero'),overlay=document.getElementById('location-intro'),replay=document.getElementById('intro-replay'),skip=document.getElementById('intro-skip'),image=hero.querySelector('.hero-image');
const place=document.getElementById('intro-place'),address=document.getElementById('intro-address'),kicker=document.getElementById('intro-kicker'),video=document.getElementById('intro-video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let timers=[],run=0;
function later(fn,ms){timers.push(setTimeout(fn,ms));}
function clear(){run++;timers.forEach(clearTimeout);timers=[];video.pause();}
function finish(photos=true){clear();overlay.hidden=true;hero.classList.remove('intro-playing');skip.hidden=true;replay.textContent='Standort-Intro wiederholen';if(photos&&!reduced.matches){image.src='atelier-3.jpeg';image.alt='Einblick in die Fahrzeugpflegehalle von 1a Clean Car';later(()=>{image.src='wa-7.webp';image.alt='Gepflegter Mercedes vor 1a Clean Car bei Nacht';},7500);}}
function play(){clear();const current=run;
 const src='intro/intro-'+(innerWidth/innerHeight<1?'mobil':'desktop')+'.mp4';
 if(!video.src.endsWith(src)){video.src=src;}
 overlay.hidden=false;overlay.classList.remove('arrived');hero.classList.add('intro-playing');skip.hidden=false;replay.textContent='Neu starten';
 place.textContent='Deutschland';kicker.textContent='UNSER NEUES KAPITEL';address.textContent='Von hier zu Ihrem nächsten Glanzmoment.';
 let started=false;
 function begin(){if(started||current!==run)return;started=true;
  later(()=>{kicker.textContent='WILLKOMMEN IN';place.textContent='Walldorf';address.textContent='Kleinfeldweg 40 · 69190 Walldorf';},1200);
  later(()=>{overlay.classList.add('arrived');kicker.textContent='HIER FINDEN SIE UNS';place.textContent='1a Clean Car';},6400);
  later(()=>finish(),8800);}
 video.currentTime=0;video.addEventListener('playing',begin,{once:true});
 const p=video.play();if(p&&p.catch)p.catch(()=>{if(current===run)finish(false);});
 later(()=>{if(!started)finish(false);},6000);}
replay.addEventListener('click',play);skip.addEventListener('click',()=>finish(false));document.addEventListener('visibilitychange',()=>{if(document.hidden&&!overlay.hidden)finish(false);});
if(!reduced.matches){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();play();}},{threshold:.25});observer.observe(hero);}
})();
