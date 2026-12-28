'use strict';
/* Socle : outils, progression, sons, fenêtres, animations */
const $=(s,r=document)=>r.querySelector(s);
function h(tag,attrs,...enf){
  const e=document.createElement(tag);
  for(const[k,v]of Object.entries(attrs||{})){
    if(v==null||v===false)continue;
    if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
    else if(k==='html')e.innerHTML=v;
    else if(k==='style')e.style.cssText=v;
    else e.setAttribute(k,v===true?'':v);
  }
  for(const c of enf.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(String(c).replace(/ ([!?;:»€])/g,'\u00a0$1').replace(/« /g,'«\u00a0')));
  return e;
}
const frag=s=>{const t=document.createElement('template');t.innerHTML=s.trim();return t.content.firstChild;};
const alea=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pioche=t=>t[alea(0,t.length-1)];
const melange=t=>{t=[...t];for(let i=t.length-1;i>0;i--){const j=alea(0,i);[t[i],t[j]]=[t[j],t[i]];}return t;};
const attends=ms=>new Promise(r=>setTimeout(r,ms));
/* nombre -> écriture française : 12 345,6 */
function fr(n,dec){
  let s=dec==null?String(+(+n).toFixed(9)):(+n).toFixed(dec);
  let[a,b]=s.split('.');a=a.replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
  return b?a+','+b:a;
}
/* forme canonique d'une réponse numérique */
function canon(s){
  s=String(s).replace(/[\s\u202f\u00a0]/g,'').replace('.',',').toLowerCase();
  const m=s.match(/^(\d*)(?:,(\d*))?(°|€)?$/);
  if(!m||(!m[1]&&!m[2]))return s;
  const e=(m[1]||'0').replace(/^0+(?=\d)/,''),d=(m[2]||'').replace(/0+$/,'');
  return e+(d?','+d:'')+(m[3]||'');
}

const ICO={
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M3.5 6l1 1 2-2.4M3.5 12l1 1 2-2.4M3.5 18l1 1 2-2.4"/></svg>',
  son:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/></svg>',
  muet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg>',
  croix:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  ok:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#86d99a"/><path d="M9 16.5l5 5 9.5-11" fill="none" stroke="#0c2a14" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ko:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#ffd166"/><path d="M16 7.5v11M16 24v.2" fill="none" stroke="#3a2900" stroke-width="4.2" stroke-linecap="round"/></svg>',
  suite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  cadenas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  casque:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="2" fill="currentColor"/><rect x="16.5" y="14" width="4.5" height="7" rx="2" fill="currentColor"/></svg>',
  efface:'⌫'
};
const ico=n=>frag(ICO[n]);

/* ---- progression (gardée sur l'iPad) ---- */
const CLE='mathicoeur-v1';
const Etat={fait:{},score:{},etape:{},rep:{},son:true,debut:false};
try{Object.assign(Etat,JSON.parse(localStorage.getItem(CLE)||'{}'));}catch(e){}
function garde(){try{localStorage.setItem(CLE,JSON.stringify(Etat));}catch(e){}}
const fini=n=>!!Etat.fait[n];
const nbFaites=()=>Array.from({length:13},(_,i)=>i+1).filter(fini).length;
const ouverte14=()=>nbFaites()===13||Etat.prof||fini(14);

/* ---- sons ---- */
let ctxA=null;
function note(f,t,d,type='sine',v=.13){
  const o=ctxA.createOscillator(),g=ctxA.createGain();o.type=type;o.frequency.value=f;
  const q=ctxA.currentTime+t;g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(v,q+.015);g.gain.exponentialRampToValueAtTime(.0001,q+d);
  o.connect(g).connect(ctxA.destination);o.start(q);o.stop(q+d+.02);
}
function son(n){
  if(!Etat.son)return;
  try{
    ctxA=ctxA||new(window.AudioContext||window.webkitAudioContext)();if(ctxA.state==='suspended')ctxA.resume();
    if(n==='tap')note(520,0,.07,'triangle',.07);
    if(n==='ok'){note(660,0,.16,'triangle');note(880,.1,.26,'triangle');}
    if(n==='ko'){note(240,0,.2,'triangle');note(200,.13,.28,'triangle');}
    if(n==='bravo')[523,659,784,1047,1319].forEach((f,i)=>note(f,i*.1,.4,'triangle'));
    if(n==='glisse'){const b=ctxA.createBuffer(1,ctxA.sampleRate*.9,ctxA.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/c.length);
      const s=ctxA.createBufferSource(),l=ctxA.createBiquadFilter(),g=ctxA.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=2600;g.gain.value=.12;s.connect(l).connect(g).connect(ctxA.destination);s.start();}
  }catch(e){}
}

/* ---- neige et confettis ---- */
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Neige=(()=>{
  const c=$('#neige'),x=c.getContext('2d');let F=[],on=false;
  const taille=()=>{c.width=innerWidth;c.height=innerHeight;F=Array.from({length:Math.round(innerWidth/16)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:1+Math.random()*2.8,v:.3+Math.random()*.9,p:Math.random()*7}));};
  function tour(t){if(!on)return;x.clearRect(0,0,c.width,c.height);x.fillStyle='#fff';
    for(const f of F){f.y+=f.v;f.x+=Math.sin(t/1400+f.p)*.35;if(f.y>c.height+4){f.y=-4;f.x=Math.random()*c.width;}x.globalAlpha=.55+f.r/8;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill();}
    requestAnimationFrame(tour);}
  addEventListener('resize',taille);taille();
  return b=>{b=b&&!calme;c.hidden=!b;if(b&&!on){on=true;requestAnimationFrame(tour);}else if(!b)on=false;};
})();
function confettis(n=120){
  if(calme)return;const c=$('#confettis'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
  const K=['#ff9f45','#ffd166','#86d99a','#fdf5e4','#b79bff','#f7a8c4'];
  const P=Array.from({length:n},()=>({x:c.width/2+(Math.random()-.5)*c.width*.3,y:c.height*.55,vx:(Math.random()-.5)*15,vy:-8-Math.random()*13,a:Math.random()*6,k:pioche(K),t:6+Math.random()*9}));
  const id=(confettis.id=(confettis.id||0)+1);let i=0;
  (function f(){if(id!==confettis.id)return;x.clearRect(0,0,c.width,c.height);if(i++>150)return;
    for(const p of P){p.vy+=.42;p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.a+=.16;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.k;x.fillRect(-p.t/2,-p.t/3,p.t,p.t*.6*Math.abs(Math.cos(p.a)));x.restore();}
    requestAnimationFrame(f);})();
}

/* ---- fenêtres ---- */
function fenetre(contenu,{image=false,fermable=true}={}){
  const v=h('div',{class:'voile'+(image?' image':''),role:'dialog','aria-modal':'true'});
  const ferme=()=>{v.querySelectorAll('video').forEach(x=>x.pause());v.remove();};
  const x=fermable&&h('button',{class:'rond fermer','aria-label':'Fermer',onclick:()=>{son('tap');ferme();}},ico('croix'));
  const p=h('div',{class:image?'papier':'panneau'},contenu);
  if(image){v.append(p);if(x){x.style.cssText='position:fixed;top:calc(14px + env(safe-area-inset-top,0px));right:14px;z-index:2;background:#14231d';v.append(x);}}
  else{if(x)p.append(x);v.append(p);}
  if(fermable)v.addEventListener('click',e=>{if(e.target===v)ferme();});
  $('#fenetres').append(v);if(x)x.focus({preventScroll:true});v.ferme=ferme;return v;
}
const zoomImage=(src,alt)=>fenetre(h('img',{src,alt}),{image:true});
function dis(titre,...c){return fenetre([h('h2',{},titre),...c.map(t=>typeof t==='string'?h('p',{},t):t)]);}
addEventListener('keydown',e=>{if(e.key==='Escape')$('#fenetres').lastChild?.ferme?.();});

/* ---- scène de fond : image 1200 x 800 + panneau de piste net ---- */
const COUL={verte:'#3f7a24',bleue:'#1c5f86',rouge:'#8e2420',noire:'#22252b'};
const couleurPiste=n=>n<4?'verte':n<10?'bleue':n<14?'rouge':'noire';
const PANN={p1:[220,220,56],p2:[909,241,106],p3:[257,212,98],p4:[931,199,90]};
function scene(fond,num,ancre='xMidYMid'){
  const s=$('#scene');s.className='';
  if(!fond){s.innerHTML='';return;}
  let b='';const p=PANN[fond];
  if(p&&num){const[x,y,r]=p;b=`<circle cx="${x}" cy="${y}" r="${r}" fill="#f7faf6"/><circle cx="${x}" cy="${y}" r="${r*.88}" fill="${COUL[couleurPiste(num)]}"/><text x="${x}" y="${y+r*.37}" text-anchor="middle" font-size="${r*1.08}" font-weight="800" fill="#fff" font-family="Baloo 2,Avenir Next,sans-serif">${num}</text>`;}
  const img=fond.startsWith('<')?fond:`<image href="img/bg-${fond}.webp" width="1200" height="800" preserveAspectRatio="none"/>`;
  s.innerHTML=`<svg viewBox="0 0 1200 800" preserveAspectRatio="${ancre} slice" aria-hidden="true">${img}${b}</svg>`;
}
async function glisse(action){
  son('glisse');const g=$('#glisse');
  if(calme){action();return;}
  g.classList.remove('va');void g.offsetWidth;g.classList.add('va');
  await attends(700);action();await attends(1020);g.classList.remove('va');
}
