'use strict';
/* Le voyage en avion vers l'île (et le retour) */
const AVION=`<g><path d="M-190 6C-150-34-60-40 60-38 130-36 186-22 200 2 190 26 120 34 40 34H-120C-160 32-186 24-190 6Z" fill="#fffdf6"/><path d="M-186 14C-150 34-60 34 40 34 120 34 190 26 200 2 150 14-60 20-186 14Z" fill="#cfdcd6"/><path d="M-182 0L-226-86h40L-120-28Z" fill="#ff9f45"/><path d="M-168 6L-232-10h34l66 12Z" fill="#e07f22"/><path d="M150-24Q180-18 188-4L150-6Z" fill="#2f4c40"/>${[-110,-80,-50,-20,10,40,70,100].map(x=>`<rect x="${x}" y="-17" width="14" height="17" rx="6" fill="#2f4c40"/>`).join('')}<path d="M-40 8L40 8-50 112h-40Z" fill="#e8efe9"/><path d="M-40 8L40 8 30 20-48 20Z" fill="#b9c9c0"/><rect x="-34" y="42" width="58" height="24" rx="12" fill="#ff9f45"/><text x="-128" y="24" font-size="17" font-weight="800" fill="#2f4c40" font-family="Baloo 2,sans-serif">MATHICŒUR</text></g>`;
const nuages=(n,w,y0,y1)=>Array.from({length:n},(_,i)=>nuage(i*w/n+alea(0,60),alea(y0,y1),.5+Math.random()*.9)).join('');
async function vol(retour,fin){
  const v=vueNettoyee(),moi=Cours={vivant:true};Neige(false);scene('');$('#barre').style.visibility='hidden';
  const F=h('div',{class:'voyage'});document.body.append(F);let clos=false;
  const finir2=()=>{if(clos)return;clos=true;$('#barre').style.visibility='';F.classList.add('part');fin();setTimeout(()=>F.remove(),600);};
  const passer=h('button',{class:'btn sec passer',onclick:finir2},'Passer');
  addEventListener('hashchange',()=>{if(!clos){clos=true;F.remove();$('#barre').style.visibility='';}},{once:true});
  const dep=retour?'Île aux angles':'Mathicœur',arr=retour?'Mathicœur':'Île aux angles';
  const etape=(...c)=>F.replaceChildren(...c,passer);
  /* 1. embarquement */
  if(!retour)await new Promise(r=>etape(h('div',{class:'hall'},h('div',{class:'billet'},h('div',{class:'gros'},h('small',{},'Carte d’embarquement'),h('div',{class:'trajet'},h('div',{},h('small',{},'Départ'),h('b',{},'MAT'),h('span',{},dep)),h('div',{html:'<svg viewBox="-240 -100 460 230" width="110">'+AVION+'</svg>'}),h('div',{},h('small',{},'Arrivée'),h('b',{},'ANG'),h('span',{},arr))),h('div',{class:'infos'},[['Vol','MC 180'],['Porte','22'],['Siège','45A'],['Embarquement','Maintenant']].map(([a,b])=>h('div',{},h('small',{},a),h('b',{},b))))),h('div',{class:'talon'},h('small',{},'Passager'),h('b',{},'Toi !'),h('div',{class:'barres'}))),h('button',{class:'btn',onclick:()=>{son('ok');r();}},'Monter à bord',ico('suite')))));
  if(clos)return;
  /* 2. le hublot */
  const sol=retour?DECOR.ile:'<image href="img/bg-carte.webp" width="1200" height="800" preserveAspectRatio="xMidYMid slice"/>',but=retour?'<image href="img/bg-carte.webp" width="1200" height="800" preserveAspectRatio="xMidYMid slice"/>':DECOR.ile;
  const m=h('p',{class:'annonce',role:'status'},'Ici le commandant de bord. Attache ta ceinture, nous décollons !');
  etape(h('div',{class:'cabine'},h('div',{class:'hublot'},h('div',{class:'dehors'},h('div',{class:'sol',html:`<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">${sol}</svg>`}),h('div',{class:'nuees',html:`<svg viewBox="0 0 2400 800" preserveAspectRatio="none">${nuages(16,2400,80,760)}</svg>`}),h('div',{class:'aile',html:'<svg viewBox="0 0 600 300"><path d="M600 300L600 190 120 92 60 96Z" fill="#e8efe9"/><path d="M600 300L60 96 62 104 560 300Z" fill="#b9c9c0"/><path d="M60 96L84 28 112 24 122 93Z" fill="#ff9f45"/></svg>'})),h('div',{class:'vitre'}))),m);
  son('glisse');await attends(calme?1200:4200);if(clos||!moi.vivant)return finir2();
  /* 3. la traversée */
  m.textContent=retour?'Voilà les montagnes ! Prépare tes skis, tes amis t’attendent.':'Nous survolons la mer. Température à l’arrivée : 28 degrés. Regarde, l’île !';
  etape(h('div',{class:'traversee'},h('div',{class:'arrivee',html:`<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">${but}</svg>`}),h('div',{class:'nuees lent',html:`<svg viewBox="0 0 2400 800" preserveAspectRatio="none">${nuages(12,2400,60,720)}</svg>`}),h('div',{class:'zinc'+(retour?' versneige':''),html:`<svg viewBox="-240 -100 460 230"><g ${retour?'transform="scale(-1 1) translate(20 0)"':''}>${AVION.replace(/<text.*?<\/text>/,retour?'':'$&')}</g></svg>`})),m);
  son('glisse');await attends(calme?1200:4600);if(!clos)son('ok');finir2();
}
