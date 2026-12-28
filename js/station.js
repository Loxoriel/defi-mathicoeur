'use strict';
/* La station : accueil, plan des pistes, plan de travail, défi final, télécabines */
const POS=[,[352,268],[262,370],[243,478],[566,140],[672,190],[575,285],[450,385],[665,430],[805,570],[905,205],[768,338],[885,385],[918,510],[1008,585]];
const OEUFS=[[71,173],[129,168],[184,163],[234,155],[281,145],[328,139],[379,128],[433,114]];

function majBarre(){
  const b=$('#barre'),r=location.hash.slice(1)||'accueil',m=r.match(/^piste-(\d+)/),c=/^cabine/.test(r),plan=r==='menu';b.innerHTML='';
  if(!plan&&r!=='accueil')b.append(h('button',{class:'pilule','aria-label':'Retour au plan des pistes',onclick:()=>{son('tap');va('menu');}},h('img',{src:c?'img/cabine.webp':'img/chalet.webp',alt:''}),'Plan'));
  if(m)b.append(h('div',{class:'pilule',style:`background:${COUL[couleurPiste(+m[1])]};flex:0 1 auto`},h('span',{class:'titrepiste'},`${m[1]} · ${NOMS[m[1]]}`)));
  b.append(h('span',{class:'pousse'}));
  if(r!=='accueil')b.append(h('button',{class:'pilule',onclick:()=>{son('tap');planTravail();},'aria-label':'Ma progression'},ico('menu'),h('small',{},`${nbFaites()+(fini(14)?1:0)} / 14`)));
  b.append(h('button',{class:'rond','aria-label':Etat.son?'Couper le son':'Remettre le son',onclick:()=>{Etat.son=!Etat.son;garde();son('tap');majBarre();}},ico(Etat.son?'son':'muet')));
}
function ouvrePiste(n){
  if(n===14&&!ouverte14()){son('ko');const r=Array.from({length:13},(_,i)=>i+1).filter(k=>!fini(k));return dis('La piste 14 est fermée',`Tu dois finir les 13 premières pistes avant de pouvoir accéder au défi final. Il te reste : ${r.join(', ')}.`);}
  glisse(()=>va('piste-'+n));
}
function grille(){return h('div',{class:'plan'},Array.from({length:14},(_,i)=>i+1).map(n=>{const s=Etat.score[n],T={1:15,2:30,5:20,12:15}[n];
  return h('button',{onclick:()=>{son('tap');$('#fenetres').innerHTML='';ouvrePiste(n);}},h('span',{class:'num',style:`background:${COUL[couleurPiste(n)]}`},n),h('span',{},NOMS[n],T&&h('small',{},s!=null?`Score : ${s} / ${T}`:`Score : … / ${T}`)),h('span',{class:'coche'},fini(n)?ico('ok'):n===14&&!ouverte14()?ico('cadenas'):null));}));}
function planTravail(){
  const f=dis('Ma progression',grille(),h('div',{class:'actions'},bouton('Revoir les consignes',()=>{f.ferme();va('accueil');},'sec'),bouton('Crédits',credits,'sec'),bouton('Tout effacer',()=>{const g=fenetre([h('h2',{},'Tout effacer ?'),h('p',{},'Les pistes terminées et les scores de cet iPad seront perdus.'),h('div',{class:'actions'},bouton('Garder',()=>g.ferme(),'ok'),bouton('Effacer',()=>{for(const k of['fait','score','etape','rep'])Etat[k]={};delete Etat.prof;garde();$('#fenetres').innerHTML='';va('accueil');route();},'sec'))]);},'sec')));
  f.querySelector('.panneau').style.width='min(1000px,100%)';f.querySelector('.panneau').style.maxWidth='1000px';
}
function credits(){dis('Crédits',h('ul',{},h('li',{},'Création pédagogique : Gaëlle Grenat'),h('li',{},'Relecture, corrections et finitions : Axelle Blondel'),h('li',{},'Illustrations : images générées par intelligence artificielle'),h('li',{},'Vidéos : « Les problèmes DUDU », Arnaud et Julien Durand, mathix.org (CC BY-NC-SA 3.0)'),h('li',{},'Exercices sur les angles, les droites graduées et la piste 11 : d’après Jeu Set et Maths (jeusetetmaths.com)'),h('li',{},'Modèles de calcul mental : d’après MathsMentales (Sébastien Cogez, licence Apache 2.0)'),h('li',{},'Idée des chèques : d’après mathix.org')));}

function badges(suiv,inerte){return POS.map((p,n)=>{const[x,y]=p,f=fini(n),v14=n===14&&!ouverte14();
    return`<g class="badge ${n===suiv&&!v14?'invite':''}" data-${inerte?'q':'p'}="${n}" ${inerte?'':'role="button" tabindex="0"'} aria-label="Piste ${n} : ${NOMS[n]}${f?', terminée':v14?', fermée':''}"><circle cx="${x}" cy="${y}" r="44" fill="transparent"/><g class="corpsb"><circle cx="${x}" cy="${y+4}" r="33" fill="#0a1a1a55"/><circle cx="${x}" cy="${y}" r="33" fill="${COUL[couleurPiste(n)]}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y+13}" text-anchor="middle" font-family="Baloo 2,Avenir Next,sans-serif" font-size="37" font-weight="800" fill="#fff">${n}</text>${f?`<g transform="translate(${x+13} ${y-39}) scale(.85)">${ICO.ok.replace(/<\/?svg[^>]*>/g,'')}</g>`:v14?`<g transform="translate(${x+12} ${y-38})"><circle cx="13" cy="13" r="15" fill="#ffd166"/><g transform="translate(2 1.5) scale(.9)" fill="none" stroke="#3a2900" stroke-width="2.6">${ICO.cadenas.replace(/<\/?svg[^>]*>/g,'')}</g></g>`:''}</g></g>`;}).slice(1).join('');}

/* ---- accueil ---- */
function accueil(k=0){
  scene('carte',0,'xMinYMid');Neige(true);const v=vueNettoyee();
  const E=[
   ['skieuse3','g','Bienvenue dans le domaine skiable Mathicœur !',['Tu vas partir à la découverte de 14 pistes !','Les pistes sont remplies de défis pour revoir différentes notions déjà travaillées en cours.','Vas-tu arriver au bout du domaine skiable avant la fin de la semaine ?']],
   ['skieuse1','d','Avant de partir',['Si tu as un doute, ton cahier de cours est autorisé : il est là pour t’aider, comme un panneau de direction sur les pistes.','Si un exercice contient une vidéo, tu dois avoir des écouteurs. Un petit casque te préviendra. Pas d’écouteurs aujourd’hui ? Tu passeras cette piste et tu la feras un autre jour.']],
   ['skieuse2','d','Le mode d’emploi',['Pour accéder à un exercice, il te suffit de toucher la piste directement sur le plan du domaine skiable.','Touche le chalet pour revenir au plan. Bonne descente !']]][k];
  const S=$('#scene svg'),vise=innerWidth>innerHeight?8:2;S.insertAdjacentHTML('beforeend',badges(k===2?vise:0,true));
  if(k===2)montre(vise);else perso(E[0],E[1]);
  v.append(h('section',{class:'panneau recit'+(E[1]==='g'?' droite':'')},h('h1',{},E[2]),E[3].map(t=>h('p',{},t)),h('div',{class:'actions'},k<2?bouton('Suivant',()=>accueil(k+1)):bouton('C’est parti !',()=>{Etat.debut=true;garde();glisse(()=>va('menu'));}),Etat.debut&&k<2&&bouton('Aller au plan',()=>va('menu'),'sec'))));
}

/* la monitrice se place pour que son doigt touche la piste n du plan */
function montre(n){
  perso('skieuse2','d');const p=document.querySelector('.perso'),S=$('#scene svg');p.classList.add('montre');
  const cale=()=>{if(!p.isConnected){removeEventListener('resize',cale);return;}const m=S.getScreenCTM(),x=POS[n][0]*m.a+m.e,y=POS[n][1]*m.d+m.f,r=33*m.a,H=Math.max(innerHeight-y+innerHeight*.13,innerHeight*.5);
    p.style.cssText=`height:${H}px;width:${H*584/738}px;max-width:none;left:${x+r*1.05}px;top:${y-H*.215}px;right:auto;bottom:auto`;};
  cale();addEventListener('resize',cale);
  S.insertAdjacentHTML('beforeend',`<g pointer-events="none" fill="none" stroke="#ff9f45" stroke-width="7"><circle class="onde" cx="${POS[n][0]}" cy="${POS[n][1]}" r="40"/><circle class="onde deux2" cx="${POS[n][0]}" cy="${POS[n][1]}" r="40"/></g>`);
}

/* ---- plan des pistes ---- */
function carte(){
  scene('carte',0,'xMinYMid');Neige(true);const v=vueNettoyee(),S=$('#scene svg');$('#scene').className='carte';
  const suiv=Array.from({length:14},(_,i)=>i+1).find(n=>!fini(n)),tele=fini(14)||Etat.prof;S.removeAttribute('aria-hidden');
  let s=`<text x="757" y="62" class="marque" text-anchor="middle">Mathicœur</text>`;
  s+=`<g class="${tele?'dispo':''}">`+OEUFS.map(([x,y],i)=>`<g ${tele?`data-c="${i+1}" role="button" tabindex="0" aria-label="Télécabine ${i+1}"`:''}><g class="oeuf" style="animation-delay:${-i*.7}s"><rect x="${x-32}" y="${y-40}" width="64" height="86" fill="transparent"/>${tele?`<circle cx="${x}" cy="${y+8}" r="15" fill="#ffd166" stroke="#20362d" stroke-width="2.5"/><text x="${x}" y="${y+15}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="21" fill="#20362d">${i+1}</text>`:''}</g></g>`).join('')+'</g>';
  s+=badges(suiv);
  S.insertAdjacentHTML('beforeend',s);
  /* écran bas et large : le haut du plan est rogné, le titre descend pour rester visible */
  const titre=()=>{const t=$('.marque',S);if(!t||!S.isConnected){removeEventListener('resize',titre);return;}const m=S.getScreenCTM(),b=S.getBoundingClientRect();t.setAttribute('y',Math.max(62,(b.top-m.f)/m.d+54));};titre();addEventListener('resize',titre);
  const act=e=>{const p=e.target.closest('[data-p]'),c=e.target.closest('[data-c]');if(p){if(act.long){act.long=false;return;}ouvrePiste(+p.dataset.p);}else if(c)glisse(()=>va('cabine-'+c.dataset.c));};
  S.addEventListener('click',act);S.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act(e);}});
  /* accès enseignante : appui long (3 s) sur la piste 14 */
  let id;const q=$('[data-p="14"]',S);q.addEventListener('pointerdown',()=>{id=setTimeout(()=>{act.long=true;Etat.prof=!Etat.prof;garde();carte();dis(Etat.prof?'Accès enseignante activé':'Accès enseignante désactivé',Etat.prof?'La piste 14 et les télécabines sont ouvertes.':'La piste 14 s’ouvrira après les 13 premières.');},3000);});['pointerup','pointerleave','pointercancel'].forEach(t=>q.addEventListener(t,()=>clearTimeout(id)));
  $('#vue').append(h('section',{class:'panneau listeportrait',style:'width:100%;margin-bottom:auto'},grille()));
}

/* ---- défi final ---- */
function final(k=0){
  Neige(true);
  const ecran=(fond,titre,...c)=>{scene(fond);const v=vueNettoyee();v.append(h('section',{class:'panneau recit',style:'width:min(620px,56%)'},h('h1',{},titre),...c));};
  const enigme=(fond,n,titre,...c)=>ecran(fond,titre,...c);
  const quiz=(L,rep,suite,aide)=>h('div',{class:'choix',style:'justify-content:flex-start'},melange(L).map(o=>h('button',{onclick:e=>{const b=e.currentTarget;if(o===rep){b.className='juste';son('bravo');confettis();setTimeout(()=>final(suite),1100);}else{b.className='faux';son('ko');m.textContent=aide;m.classList.remove('secoue');void m.offsetWidth;m.classList.add('secoue');}}},o)));
  const m=h('p',{role:'status',style:'min-height:1.5em;font-weight:800;color:var(--ambre);margin-top:14px'});
  [()=>ecran('f1','Catastrophe !',h('p',{},'En arrivant en bas de la piste, tu t’aperçois que ton forfait de ski a disparu ! Impossible de remonter sans lui !'),h('p',{},'Pour le retrouver, tu vas devoir résoudre des énigmes mathématiques… À toi de jouer !'),h('div',{class:'actions'},bouton('Première énigme',()=>final(1)))),
   ()=>{const z=h('div'),C=new Cases([{rep:'53€',type:'euro',max:8}],z);enigme('f2',1,'Énigme n° 1',h('p',{},'À la caisse, tu vois les tarifs suivants :'),h('ul',{},['Forfait journée : 32 €','Location casque : 6 €','Location luge : 8 €','Location de ski : 15 €'].map(x=>h('li',{},x))),h('p',{},'Combien cela coûte-t-il par personne pour faire du ski en toute sécurité ? N’oublie pas l’unité !'),
      h('div',{style:'display:flex;gap:14px;align-items:center'},C.el[0],h('button',{class:'btn',onclick:()=>{if(!C.v[0])return;if(C.bonne(0)){C.el[0].classList.add('juste');son('bravo');confettis();setTimeout(()=>final(2),1100);}else{son('ko');C.el[0].classList.add('faux');m.textContent=canon(C.v[0])==='53'?'Presque ! N’oublie pas l’unité.':'Ce n’est pas ça. De quoi as-tu vraiment besoin pour skier en sécurité ?';}}},'Valider')),m,z);C.debut();},
   ()=>ecran('f3','Bien joué !',h('p',{},'Une première étape réussie : tu te rapproches du but, et de ton forfait perdu !'),h('div',{class:'actions'},bouton('Énigme n° 2',()=>final(3)))),
   ()=>enigme('f4',2,'Énigme n° 2',h('p',{},'En regardant le plan des pistes, tu te souviens avoir pris une piste avec un virage très large !'),h('ul',{},['Sur la piste verte, le virage forme un angle de 120°.','Sur la piste bleue, le virage forme un angle de 85°.','Sur la piste rouge, le virage forme un angle de 30°.'].map(x=>h('li',{},x))),h('p',{},h('b',{},'Quelle piste dois-tu choisir pour prendre un virage qui forme un angle obtus ?')),quiz(['Piste bleue','Piste verte','Piste rouge'],'Piste verte',4,'Non : un angle obtus mesure plus de 90°.'),m),
   ()=>ecran('f5','Bien joué !',h('p',{},'Tu te rapproches de la fin !'),h('div',{class:'actions'},bouton('Énigme n° 3',()=>final(5)))),
   ()=>enigme('f6',3,'Énigme n° 3',h('ul',{},['Je suis un nombre décimal.','Mon chiffre des unités est 3.','Mon chiffre des dixièmes est le double du chiffre des unités.','Mon chiffre des millièmes est 8.','Mon chiffre des dizaines est la moitié du chiffre des millièmes.'].map(x=>h('li',{},x))),h('p',{},h('b',{},'Qui suis-je ?')),quiz(['43,68','436,08','4,368','40,638','43,608','63,408'],'43,608',6,'Pas encore… Relis chaque indice, un par un.'),m),
   ()=>ecran('f7','Bravo, mission réussie !',h('p',{},'Tu as résolu toutes les énigmes du domaine skiable… et grâce à toi, ton pass a enfin été retrouvé !'),h('p',{},'Il se trouve dans la zone ',h('b',{style:'color:var(--ambre)'},'C2'),' de la station. Ouvre la carte et touche la bonne zone pour aller le récupérer !'),h('div',{class:'actions'},bouton('Ouvrir la carte',()=>final(7)))),
   ()=>{scene('neige');const v=vueNettoyee();let s=`<image href="img/plan14.webp" width="1145" height="759"/>`;
     'ABCDE'.split('').forEach((L,c)=>{s+=txt(168+c*201,54,L,{s:44,x:'font-weight="800" paint-order="stroke" stroke="#fff" stroke-width="7"'});for(let r=0;r<3;r++)s+=`<rect data-z="${L}${r+1}" role="button" tabindex="0" aria-label="Zone ${L}${r+1}" x="${69+c*200.5}" y="${60+r*201}" width="199" height="199" fill="transparent" style="cursor:pointer"/>`;});
     [1,2,3].forEach(r=>{s+=txt(35,172+(r-1)*201,r,{s:44,x:'font-weight="800" paint-order="stroke" stroke="#fff" stroke-width="7"'});});
     const g=h('div',{style:'margin:auto;height:100%;width:100%;display:grid;place-items:center',html:`<svg class="fig" viewBox="0 0 1145 759" style="width:100%;height:100%">${s}</svg>`});v.append(g);
     const f=e=>{const r=e.target.closest('[data-z]');if(!r)return;if(r.dataset.z==='C2'){r.setAttribute('fill','#86d99a99');son('bravo');confettis(220);Etat.fait[14]=true;garde();majBarre();setTimeout(()=>final(8),1300);}else{son('ko');r.setAttribute('fill','#ffd16688');setTimeout(()=>r.setAttribute('fill','transparent'),700);}};
     g.addEventListener('click',f);g.addEventListener('keydown',e=>{if(e.key==='Enter')f(e);});},
   ()=>{scene('neige');const v=vueNettoyee();perso('skieuse4','g');confettis(220);v.append(h('section',{class:'panneau recit droite',style:'width:min(700px,62%)'},h('h1',{},'Félicitations !'),h('p',{},'Bravo, tu as terminé ton aventure dans le domaine skiable Mathicœur !'),h('p',{},'Tu as parcouru toutes les pistes, relevé chaque défi et même résolu l’énigme finale pour retrouver ton pass. Tu peux être fier/fière de toi : tu t’es dépassé(e) tout au long de cette aventure mathématique.'),h('p',{},'Nous espérons que ce voyage dans le domaine de Mathicœur t’a plu, et que tu as pris autant de plaisir à skier parmi les maths que nous à te préparer ce parcours.'),h('div',{class:'actions'},bouton('Poursuivre l’aventure',()=>{va('menu');setTimeout(()=>dis('De nouveaux défis t’attendent !','Les télécabines sont ouvertes. Touche une cabine sur le plan et continue l’aventure !'),350);}))));}
  ][k]();
}

/* ---- télécabines : constructions géométriques ---- */
const figB=(vb,c,t)=>({html:`<svg viewBox="${vb}" role="img" aria-label="${t}">${c}</svg>`});
const cod=(x,y)=>seg([x-3,y+7],[x+3,y-7],'#1b2a24',2);
const F11=figB('-10 -10 360 360',`<g transform="translate(170 170)"><circle r="160" fill="#bfe8a4" stroke="#1b2a24" stroke-width="2"/><circle cx="-120" r="40" fill="#f4fbea" stroke="#1b2a24" stroke-width="2"/><circle cx="-40" r="40" fill="#f4fbea" stroke="#1b2a24" stroke-width="2"/><circle cx="80" r="80" fill="#f4fbea" stroke="#1b2a24" stroke-width="2"/>${seg([-160,0],[160,0],'#1b2a24',2)}${[-140,-100,-60,-20,20,60,100,140].map(x=>cod(x,0)).join('')}${[-120,-80,-40,0,40,80,120].map(x=>seg([x,-5],[x,5],'#1b2a24',2)).join('')}${seg([124,18],[156,18],'#1b2a24',2)}${txt(140,42,'2 cm',{s:20})}</g>`,'Un grand disque contenant trois cercles alignés sur son diamètre ; chaque graduation mesure 2 cm');
const F12=figB('-10 -20 360 330',`<path d="M10 170A160 160 0 01330 170A80 80 0 01170 170A80 80 0 0010 170Z" fill="#f7c3d4" stroke="#1b2a24" stroke-width="2"/>${seg([10,170],[330,170],'#1b2a24',2)}${cod(90,170)}${cod(250,170)}${seg([14,190],[166,190],'#1b2a24',2)}${txt(90,216,'4,6 cm',{s:22})}`,'Un demi-disque avec un demi-cercle retiré et un demi-cercle ajouté ; les deux moitiés du diamètre mesurent 4,6 cm');
const F51=figB('-155 -155 310 310',`<circle r="141" fill="#fff" stroke="#1b2a24" stroke-width="2.5"/><circle r="47" fill="none" stroke="#1b2a24" stroke-width="2.5"/>${[71,161,251,341].map(a=>{const p=pol(0,0,94,a);return`<circle cx="${p[0]}" cy="${p[1]}" r="47" fill="none" stroke="#1b2a24" stroke-width="2.5"/>`;}).join('')}`,'Un grand cercle contenant cinq petits cercles de même rayon');
const F52=figB('-182 -182 364 364',`<rect x="-180" y="-180" width="360" height="360" fill="#fff"/>${Array.from({length:19},(_,i)=>`<path d="M${i*20-180}-180V180M-180 ${i*20-180}H180" stroke="#b9c4b8" stroke-width="1.5"/>`).join('')}<circle r="160" fill="none" stroke="#1b2a24" stroke-width="2.5"/><path d="M-160 0A160 160 0 01160 0A80 80 0 010 0A80 80 0 00-160 0Z" fill="#1b2a24"/><circle cx="-80" r="20" fill="#1b2a24"/><circle cx="80" r="20" fill="#fff"/>`,'Le symbole du yin et du yang sur un quadrillage');
const vig=L=>h('div',{class:'vignettes'},L.map(o=>h('button',{'aria-label':'Agrandir la figure',onclick:()=>{son('tap');fenetre(h('div',{html:o.html.replace('<svg','<svg style="width:min(80vw,86vh);height:auto"')}),{image:true});},html:o.html})));
const vigI=(s,a,f)=>h('div',{class:'vignettes'},h('button',{'aria-label':a,onclick:()=>{son('tap');f();}},h('img',{src:`img/${s}.webp`,alt:a})));
function cabine(k){
  Neige(false);const c=(fond,cote,titre,...x)=>{scene(fond);const v=vueNettoyee();v.append(h('section',{class:'panneau recit'+(cote==='g'?' droite':''),style:'width:min(640px,58%)'},h('h1',{},titre),...x,h('div',{class:'actions'},k<8?bouton('Prochaine télécabine',()=>va('cabine-'+(k+1))):bouton('Retour au plan',()=>va('menu')))));};
  const note='Travaille sur ton cahier d’exercices, au crayon de bois. Une fois terminé, appelle ton enseignante pour faire valider ta construction.';
  [,()=>{c('gare','g','Bienvenue dans la gare L’Altigéo !',h('p',{},'L’Altigéo est la télécabine qui t’emmène vers les défis de constructions géométriques.'),h('p',{},'Avant d’embarquer, vérifie que tu as bien avec toi :'),h('ul',{},h('li',{},'ton cahier d’exercices (partie géométrie) ;'),h('li',{},'tous tes instruments de géométrie.')),h('p',{},h('b',{},'Une télécabine = un défi géométrique.'),' Reproduis soigneusement les constructions sur ton cahier, au crayon de bois, en utilisant les instruments adaptés.'),h('p',{},'Une fois ton travail terminé, appelle ton enseignante pour faire valider ta construction. Tu pourras alors embarquer vers le prochain défi !'));perso('moniteur','g');},
   ()=>c('t1','g','Voici ton premier défi !',h('p',{},'Reproduis ces 2 figures sur ton cahier en vraie grandeur. Touche une figure pour l’agrandir.'),vig([F11,F12]),h('p',{class:'note'},note)),
   ()=>c('t2','g','La constellation d’Orion',h('p',{},'J’ai observé la constellation d’Orion au télescope et j’ai réalisé quelques mesures, que j’ai notées à main levée. Touche la constellation pour faire apparaître mes mesures.'),vigI('orion','La constellation d’Orion : voir les mesures',()=>zoomImage('img/orion-mesures.webp','Schéma à main levée d’Orion avec les longueurs et les angles')),h('p',{class:'note'},note)),
   ()=>c('t3','g','Un losange tout en triangles',h('p',{},'Reproduis la figure, puis colorie-la ! Touche l’image pour l’agrandir.'),vigI('losange','Le losange noir et blanc',()=>zoomImage('img/losange.webp','Un losange découpé en triangles noirs et blancs')),
     h('div',{class:'actions',style:'margin-top:0'},bouton('Indice',()=>{const f=fenetre([h('h2',{},'Programme de construction'),h('div',{class:'deux'},h('ul',{style:'padding-left:1.1em;margin:0'},['Trace deux droites perpendiculaires (xy) et (uv) sécantes en O.','Sur la droite (xy), place les points A et C situés à 6 cm du point O et, sur la droite (uv), place les points B et D situés à 10 cm du point O. Trace le losange ABCD.','Trace la perpendiculaire à (AB) passant par O : elle coupe [AB] en H. Puis trace la perpendiculaire à (BC) passant par O : elle coupe [BC] en K. Trace le segment [HK], qui coupe [OB] en I.','Refais les mêmes constructions en traçant les perpendiculaires passant par I.','Refais les mêmes constructions dans le triangle ACD.'].map(x=>h('li',{style:'margin-bottom:.5em'},x))),h('img',{class:'papier',src:'img/losange-indice.webp',alt:'Le losange ABCD avec les étapes de construction',style:'width:100%'}))]);f.querySelector('.panneau').style.width='900px';},'sec')),h('p',{class:'note'},note)),
   ()=>c('t4','g','Deux figures à reproduire',h('p',{},'Reproduis ces 2 figures sur ton cahier. Touche une figure pour l’agrandir.'),vig([F51,F52]),h('p',{class:'note'},note)),
   ()=>c('t5','g','La rose des vents',h('p',{},'Un nouveau défi t’attend… Touche l’image pour en savoir plus !'),vigI('rose','La rose des vents : voir le programme',()=>{const f=fenetre([h('h2',{},'Construis cette étoile'),h('div',{class:'deux'},h('ol',{type:'a',style:'padding-left:1.3em;margin:0',html:`<li>Construis un cercle de centre O et de rayon 6 cm.</li><li>Construis deux diamètres [AB] et [CD] perpendiculaires.</li><li>Trace les bissectrices des angles droits ${['AOC','COB','BOD'].map(chapeau).join(', ')} et ${chapeau('DOA')}. Elles coupent le cercle respectivement en E, F, G et H.</li><li>Trace le cercle de centre O et de rayon 3 cm.</li><li>Trace les bissectrices des angles ${['AOE','EOC','COF','FOB','BOG','GOD','DOH'].map(chapeau).join(', ')} et ${chapeau('HOA')}. Elles coupent le petit cercle respectivement en I, J, K, L, M, N, P et R.</li><li>Trace le polygone AIEJCKFLBMGNDPHR. Colorie la figure obtenue.</li>`}),h('img',{class:'papier',src:'img/rose.webp',alt:'Étoile à huit branches dans un cercle',style:'width:100%'}))]);f.querySelector('.panneau').style.width='900px';}),h('p',{class:'note'},note)),
   ()=>c('t6','g','La Grande Ourse',h('p',{},'J’ai de nouveau observé les étoiles au télescope et, cette fois-ci, j’ai étudié la constellation de la Grande Ourse. J’ai réalisé quelques mesures, que j’ai notées à main levée. Touche la constellation pour faire apparaître mon schéma.'),vigI('ourse','La Grande Ourse : voir les mesures',()=>zoomImage('img/ourse-mesures.webp','Schéma à main levée de la Grande Ourse avec les longueurs et les angles')),h('p',{class:'note'},note)),
   ()=>{scene('fin');const v=vueNettoyee();confettis(200);son('bravo');v.append(h('section',{class:'panneau recit centre',style:'margin-bottom:0;text-align:center'},h('h1',{},'À bientôt pour de nouvelles aventures !'),h('div',{class:'actions',style:'justify-content:center'},bouton('Retour au plan',()=>va('menu')))));}
  ][k]();
}

/* ---- navigation ---- */
function va(r){if(location.hash==='#'+r)route();else location.hash=r;}
function route(){
  const r=location.hash.slice(1),p=r.match(/^piste-(\d+)$/),c=r.match(/^cabine-([1-8])$/);$('#fenetres').innerHTML='';
  if(p&&PISTES[+p[1]])PISTES[+p[1]]();else if(p&&+p[1]===14&&ouverte14())final(0);else if(c&&(fini(14)||Etat.prof))cabine(+c[1]);
  else if(r==='menu'||p||c||(!r&&Etat.debut)){if(r!=='menu'){history.replaceState(null,'','#menu');}carte();}else accueil();
  majBarre();$('#vue').focus({preventScroll:true});
}
addEventListener('hashchange',route);
document.addEventListener('gesturestart',e=>{if(!e.target.closest('.papier'))e.preventDefault();});
route();
