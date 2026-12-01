(()=>{
// Handy-Menü
const h=document.querySelector('header'),t=h&&h.querySelector('.nav-toggle'),n=document.getElementById('hauptnav');
if(t&&n){t.addEventListener('click',()=>{const o=h.classList.toggle('menu-open');t.setAttribute('aria-expanded',o);t.lastChild.textContent=o?'Schließen':'Menü'});
 n.addEventListener('click',e=>{if(e.target.closest('a')){h.classList.remove('menu-open');t.setAttribute('aria-expanded','false');t.lastChild.textContent='Menü'}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('menu-open')){t.click();t.focus()}});}
// Schnellkontakt erst nach dem ersten Bildschirm einblenden
const bar=document.querySelector('.mobile-cta');
if(bar){const f=()=>bar.classList.toggle('zeigen',scrollY>innerHeight*.8);addEventListener('scroll',f,{passive:true});f();}
// Jetzt geöffnet (Zeit in Walldorf)
const Z={1:[8,18],2:[8,18],3:[8,18],4:[8,18],5:[8,18],6:[9,16]},T=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
function status(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Berlin',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.find(x=>x.type==='weekday').value),hh=+p.find(x=>x.type==='hour').value,mm=+p.find(x=>x.type==='minute').value,now=hh+mm/60;
 const z=Z[wd];if(z&&now>=z[0]&&now<z[1])return[true,`Jetzt geöffnet · bis ${z[1]}:00 Uhr`];
 if(z&&now<z[0])return[false,`Geschlossen · öffnet heute um ${String(z[0]).padStart(2,'0')}:00 Uhr`];
 for(let i=1;i<=7;i++){const d=(wd+i)%7;if(Z[d])return[false,`Geschlossen · öffnet ${i===1?'morgen':T[d]} um ${String(Z[d][0]).padStart(2,'0')}:00 Uhr`]}}
function upd(){const[o,txt]=status();document.querySelectorAll('[data-open-now]').forEach(e=>{e.textContent=txt;e.classList.toggle('zu',!o);e.hidden=false})}
upd();setInterval(upd,60000);
})();
