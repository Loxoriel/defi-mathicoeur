'use strict';
/* Les 13 premières pistes */
const NOMS=[,'Additions et soustractions','Trouver le bon nombre','Les angles','Fractions gourmandes','Calculs avec des décimaux','Achat à la boulangerie','La demi-droite graduée','Payer par chèque','Le défi de l’angle de 22°','Le défi Scratch','Les nombres décimaux','Les tables de 2 à 10','Le défi GeoGebra','Le défi final'];

/* ---- fabriques de questions (mêmes réglages que les diaporamas d'origine) ---- */
const repartis=(n,opts)=>melange(Array.from({length:n},(_,i)=>opts[i%opts.length]));
const Q1=()=>[...repartis(10,[0,1,2]).map(o=>{const a=alea(0,20),b=alea(0,20),c=a+b;
    return o===0?{s:25,long:1,q:`Quelle est la somme de ${a} et de ${b} ?`,rep:''+c,txt:`${a} + ${b} = #`}:o===1?{s:25,long:1,q:`Quel nombre ajouter à ${a} pour obtenir ${c} ?`,rep:''+b,txt:`${a} + # = ${c}`}:{s:25,q:`${a} + ${b}`,rep:''+c,txt:`${a} + ${b} = #`};}),
  ...repartis(5,[0,1]).map(o=>{const a=o?alea(11,99):alea(0,9),b=o?alea(a,100):alea(a,10);return{s:25,q:`${b} − ${a}`,rep:''+(b-a),txt:`${b} − ${a} = #`};})];
const RANG=['centaines de millions','dizaines de millions','unités de millions','centaines de mille','dizaines de mille','unités de mille','centaines','dizaines','unités','dixièmes','centièmes','millièmes','dix-millièmes','cent-millièmes','millionièmes'];
const esp=s=>s.replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
function chiffreDe(ent,dec){ /* nombre dont le chiffre cherché n'apparaît qu'une fois */
  const N=ent+dec;let b,t;do{b=alea(0,N-1);const n=alea(0,9);t=Array.from({length:N},()=>{let x;do x=alea(0,9);while(x===n);return x;});t[b]=n;}while(t[0]===0||(dec&&t[N-1]===0));
  const nb=esp(t.slice(0,ent).join(''))+(dec?','+t.slice(ent).join(''):''),r=RANG[9-ent+b];
  return{s:25,long:1,q:`Quel est le <b style="color:var(--ambre)">chiffre</b> des ${r} de<br><span style="white-space:nowrap;font-size:1.25em">${nb}</span> ?`,rep:''+t[b],txt:`${nb} : chiffre des ${r} → #`};}
function nombreDe(ent,dec){
  const N=ent+dec;let t;do t=Array.from({length:N},()=>alea(0,9));while(t[0]===0||t[N-1]===0);const b=alea(0,N-1),r=RANG[9-ent+b],nb=esp(t.slice(0,ent).join(''))+','+t.slice(ent).join(''),rep=t.slice(0,b+1).join('');
  return{s:25,long:1,q:`Quel est le <b style="color:var(--ambre)">nombre</b> ${r.startsWith('u')?'d’':'de '}${r} de<br><span style="white-space:nowrap;font-size:1.25em">${nb}</span> ?`,rep,txt:`${nb} : nombre ${r.startsWith('u')?'d’':'de '}${r} → #`};}
/* on mélange, sans jamais enchaîner deux questions du même type */
function alterne(L){const G={};melange(L).forEach(q=>(G[q.k]=G[q.k]||[]).push(q));const R=[];let d=null;while(R.length<L.length){const K=Object.keys(G).filter(k=>G[k].length&&k!==d),max=Math.max(...K.map(k=>G[k].length)),reste=L.length-R.length;const k=max*2>=reste?K.find(x=>G[x].length===max):pioche(K);if(!k){R.push(...Object.values(G).flat());break;}R.push(G[k].pop());d=k;}return R;}
const Q2=()=>alterne([...repartis(10,[0,1]).map(o=>{const n=o?alea(100,1000):alea(21,99);return{s:25,long:1,q:`Écris en chiffres le nombre<br><b style="color:var(--ambre)">${lettres(n)}</b>`,rep:''+n,txt:`${lettres(n)} : #`};}),
  ...repartis(6,[3,6,9,9]).map(e=>chiffreDe(e,0)),...repartis(14,[0,1,2,3,4,5]).map(o=>[()=>chiffreDe(3,3),()=>chiffreDe(6,3),()=>chiffreDe(9,6),()=>nombreDe(3,3),()=>nombreDe(6,3),()=>nombreDe(9,6)][o]())].map(q=>({...q,k:/Écris/.test(q.q)?'e':/chiffre<\/b>/.test(q.q)?'c':'n'})));
const Q5=()=>[...repartis(10,[0,1,2]).map(o=>{let d1,d2,e1,e2;if(o===0){d1=alea(1,8);d2=alea(1,9-d1);e1=alea(1,8);e2=alea(1,9-e1);}else if(o===1){d1=alea(1,9);d2=10-d1;e1=alea(1,8);e2=alea(1,10-e1);}else{d1=alea(2,9);d2=alea(11-d1,9);e1=alea(2,9);e2=alea(11-e1,9);}
    const a=e1*10+d1,b=e2*10+d2;return{s:25,q:`${fr(a/10)} + ${fr(b/10)}`,rep:fr((a+b)/10),txt:`${fr(a/10)} + ${fr(b/10)} = #`};}),
  ...repartis(10,[0,1,2,4]).map(o=>{let a,b,k;const A=alea;if(o===0){const p=A(0,9),d=A(1,9);a=p*10+d;b=A(0,p)*10+A(1,d);k=10;}else if(o===1){const p=A(1,9),d=A(1,8);a=p*10+d;b=A(0,p-1)*10+A(d+1,9);k=10;}
    else if(o===2){const p=A(0,9),x=A(0,9),c=A(1,9);a=p*100+x*10+c;b=A(0,p)*100+A(0,x)*10+A(1,c);k=100;}else{const p=A(0,9),x=A(1,9),c=A(1,8);a=p*100+x*10+c;b=A(0,p)*100+A(0,x-1)*10+A(c+1,9);k=100;}
    return{s:40,q:`${fr(a/k)} − ${fr(b/k)}`,rep:fr((a-b)/k),txt:`${fr(a/k)} − ${fr(b/k)} = #`};})];
const Q12=()=>{const L=[];for(let a=2;a<=10;a++)for(let b=a;b<=10;b++)L.push(Math.random()<.5?[a,b]:[b,a]);return melange(L).slice(0,15).map(([x,y])=>({s:15,q:`${x} × ${y}`,rep:''+x*y,txt:`${x} × ${y} = #`}));};

/* ---- morceaux d'écran ---- */
function recit(n,{fond,qui,cote='d',titre},...contenu){
  scene(fond,n);Neige(true);const v=vueNettoyee();if(qui){perso(qui,cote);if(fond==='p2'||fond==='p4')document.querySelector('.perso').classList.add('petit');}
  const e=h('section',{class:'panneau recit'+(cote==='g'?' droite':cote==='c'?' centre basse':'')+(fond==='p1'?' bas':'')},h('h1',{},titre||NOMS[n]),...contenu);v.append(e);return e;
}
const bouton=(t,f,k='')=>h('button',{class:'btn '+k,onclick:()=>{son('tap');f();}},t,k?null:ico('suite'));
function finir(n){Etat.fait[n]=true;garde();majBarre();son('bravo');confettis(170);
  const f=fenetre(h('div',{class:'centre'},h('h2',{},`Piste ${n} terminée !`),h('p',{},'Bravo, quelle descente !'),h('div',{class:'actions',style:'justify-content:center'},bouton('Retour au plan',()=>{f.ferme();va('menu');}))));}
/* pistes faites sur le cahier ou une autre application : l'élève déclare qu'il a terminé */
const jaiFini=n=>fini(n)?h('span',{class:'retour ok',style:'flex:none'},ico('ok'),'Piste terminée'):h('button',{class:'btn sec',onclick:()=>{son('tap');finir(n);}},'J’ai terminé');
const DRIVE={'angles.mp4':'1_1mDqLXmNvI7RwwpjM2bPCdcUDHgz5xA','boulangerie.mp4':'1P5aBKN7kuiGWXYF1JFvuEb8f98acf45i'};
function video(src,credit){
  const v=h('video',{src:'video/'+src,controls:true,playsinline:true,preload:'metadata'}),m=h('p',{role:'status',style:'margin-top:8px'});let essai=0;
  /* certains hébergements ne savent pas envoyer une vidéo par morceaux à l'iPad : on la charge alors en entier */
  v.addEventListener('error',async()=>{if(essai++){m.replaceChildren('La vidéo ne se charge pas. ',h('a',{class:'lien',target:'_blank',rel:'noopener',href:`https://drive.google.com/file/d/${DRIVE[src]}/view`},'Ouvrir la vidéo dans Drive'));return;}
    m.textContent='Chargement de la vidéo…';try{const r=await fetch('video/'+src);if(!r.ok)throw 1;v.src=URL.createObjectURL(await r.blob());m.textContent='';}catch(e){essai=1;v.dispatchEvent(new Event('error'));}});
  return h('div',{},v,m,h('p',{style:'font-size:16px;color:var(--doux);margin-top:8px'},credit||'Vidéo « Les problèmes DUDU », mathix.org (CC BY-NC-SA).'));}
function demandeCasque(ouvre){const f=fenetre([h('h2',{},'As-tu bien tes écouteurs ?'),h('p',{},'Attention, pas de vidéo sans écouteurs !'),h('div',{class:'actions'},bouton('Oui',()=>{f.ferme();ouvre();},'ok'),bouton('Non',()=>{f.ferme();dis('Pas de souci…','Mais tu ne peux pas faire cette piste sans eux. Retourne au plan et passe à l’exercice suivant.','N’oublie pas tes écouteurs demain ! Tu pourras revenir sur cette piste dès que tu les auras.');},'sec'))]);}
const casque=t=>h('div',{class:'note',style:'display:flex;gap:12px;align-items:center'},ico('casque'),h('span',{},t));

const PISTES={
 1(){recit(1,{fond:'p1',qui:'skieuse4',titre:'L’échauffement'},h('p',{},'Avant de skier, il est important de s’échauffer ! Tu vas donc commencer par du calcul mental.'),h('p',{},'15 questions, 25 secondes pour chacune. À la fin, ton score sera affiché.'),
   h('p',{},'Es-tu prêt(e) ?'),h('div',{class:'actions'},bouton('C’est parti !',()=>serie({n:1,titre:'Piste 1 · Calcul mental',fabrique:Q1})),bouton('Pas encore',()=>dis('Oups, petite chute avant même le départ ?','Allez, relève-toi quand tu es prêt(e) et je t’attends au début de la piste !'),'sec')));},
 2(){recit(2,{fond:'p2',qui:'skieuse1',cote:'d'},h('p',{},'Sur cette piste, tu vas travailler la numération : écrire un nombre, trouver le chiffre des…, le nombre de…'),h('p',{},'30 questions, 25 secondes pour chacune.'),
   h('div',{class:'actions'},bouton('C’est parti !',()=>serie({n:2,titre:'Piste 2 · Numération',fabrique:Q2})),bouton('Pas encore',()=>dis('Un petit brouillard dans la tête ?','N’oublie pas que tu peux reprendre ton cahier si tu en as besoin !','Quand la visibilité sera meilleure, reviens au départ de la piste.'),'sec')));},
 3(){recit(3,{fond:'p3',cote:'g',titre:'Une mission t’attend…'},h('p',{},'Pour la mener à bien, tu dois prendre l’avion, direction une île en plein soleil ! Tu y trouveras plusieurs exercices sur les angles.'),h('p',{},'Mais attention : tes amis t’attendent sur le domaine skiable. Tu devras réussir toute ta mission sur l’île pour pouvoir revenir skier avec eux !'),h('p',{},'Bonne chance… et profite du soleil pendant que tu y es !'),h('div',{class:'actions'},bouton('Prendre l’avion',()=>vol(false,vueIle)),(Etat.rep.ile||[]).some(Boolean)&&bouton('Aller directement sur l’île',vueIle,'sec')));},
 4(){recit(4,{fond:'p4',qui:'skieuse3',titre:'Fractions gourmandes'},h('p',{},'Une tartiflette à partager, des skieurs sur la piste, un chalet à repeindre… Sur cette piste, tout se partage !'),h('p',{},'Tu vas colorier des parts et écrire les fractions qui correspondent.'),
   h('div',{class:'actions'},bouton(Etat.etape.frac?'Reprendre':'C’est parti !',()=>glisse(()=>{scene('neige');atelier({cle:'frac',etapes:etapesFractions(),fin(){va('piste-4');finir(4);}});}))));},
 5(){recit(5,{fond:'p1',qui:'skieuse4'},h('p',{},'Sur cette piste, tu vas devoir garder ton équilibre numérique : place à un nouveau calcul mental, avec des nombres décimaux !'),h('p',{},'10 additions (25 secondes chacune), puis 10 soustractions (40 secondes chacune).'),h('div',{class:'actions'},bouton('C’est parti !',()=>serie({n:5,titre:'Piste 5 · Nombres décimaux',fabrique:Q5}))));},
 6(){recit(6,{fond:'p2',cote:'d'},casque('Cette piste contient une vidéo : écouteurs obligatoires.'),
   h('div',{class:'plan',style:'grid-template-columns:1fr'},[['1','Reproduis le tableau dans Excel',etape6a],['2','Regarde la vidéo et complète les cellules grises',()=>demandeCasque(()=>fenetre([h('h2',{},'À la boulangerie'),video('boulangerie.mp4'),h('p',{},'Complète les cellules grises de ton tableau avec les informations de la vidéo !')]))],['3','Écris les formules et aide Arnaud et Julien',etape6c]].map(([n,t,f])=>h('button',{onclick:()=>{son('tap');f();}},h('span',{class:'num',style:'background:var(--bleue)'},n),t))),
   h('div',{class:'actions'},jaiFini(6)));},
 7(){recit(7,{fond:'traces',cote:'c',titre:'Sur la trace des animaux'},h('p',{},'Un renard, un bouquetin, un aigle et un lièvre ont laissé leurs traces dans la neige ! Retrouve leur position sur des demi-droites graduées, avec des nombres décimaux et des fractions.'),h('p',{},'Lis bien chaque énoncé et observe attentivement les graduations. Tu peux utiliser ton cahier d’exercices si tu veux faire un brouillon.'),h('p',{},'Es-tu prêt(e) ?'),
   h('div',{class:'actions'},bouton(Etat.etape.golf?'Reprendre la piste':'C’est parti !',()=>glisse(()=>{scene(DECOR.traces);Neige(false);atelier({cle:'golf',etapes:etapesTraces(),fin(){va('piste-7');finir(7);}});})),bouton('Pas encore',()=>dis('Respire un coup…','et reviens quand tu seras prêt(e) à dompter les fractions et les décimaux !'),'sec')));},
 8(){recit(8,{fond:'p4',qui:'skieuse1',cote:'d',titre:'Le ski, ça coûte cher…'},h('p',{},'Il est temps de payer ! Tu vas devoir compléter 5 chèques sans erreur pour passer à la suite.'),h('p',{},'Écris chaque somme en toutes lettres, sans oublier le mot « euros ».'),h('p',{},'Bonne chance !'),h('div',{class:'actions'},bouton(Etat.etape.cheque?'Reprendre':'Payer mon séjour',()=>atelier({cle:'cheque',etapes:etapesCheque(),fin(){va('piste-8');finir(8);}}))));},
 9(){recit(9,{fond:'p1',qui:'renne'},casque('Un défi spécial t’attend. Écouteurs obligatoires !'),h('p',{},'Regarde attentivement la vidéo : elle t’expliquera ta mission du jour. Tu dois y répondre sur ton cahier d’exercices.'),
   h('div',{class:'actions'},bouton('Voir la vidéo',()=>demandeCasque(()=>fenetre([h('h2',{},'Le défi de l’angle'),video('angles.mp4')]))),bouton('Essayer les coudes',coudes,'sec'),bouton('Un indice',indices9,'sec'),jaiFini(9)));},
 10(){recit(10,{fond:'p2',qui:'chat'},h('p',{},'Tu vas devoir m’aider à sortir du labyrinthe dans lequel je suis coincé, pour que je puisse venir skier avec toi !'),
   h('ol',{},h('li',{},'Télécharge le fichier Scratch et enregistre-le dans tes fichiers.'),h('li',{},'Ouvre l’application CodePM sur ton iPad.'),h('li',{},'Dans Fichier, choisis « Importer depuis votre ordinateur ».'),h('li',{},'Sélectionne le document que tu viens de télécharger.')),h('p',{},'Reste sur le lutin « chat » et ne touche pas aux autres. Fais valider les 3 niveaux par ton enseignante.'),
   h('div',{class:'actions'},h('a',{class:'btn',target:'_blank',rel:'noopener',href:'https://drive.google.com/file/d/1RXT-RgilQa4bRC5gTjH2h3Glk6koFj0V/view?usp=sharing'},'Télécharger le défi'),jaiFini(10)));},
 11(){recit(11,{fond:'p3',cote:'g',titre:'Le facteur des neiges'},h('p',{},'Aujourd’hui, tu aides l’écureuil, le facteur de la station ! Il doit livrer ses colis et retrouver son chalet avant la nuit.'),h('p',{},'Pour l’aider, tu vas résoudre plusieurs défis avec des nombres décimaux. Lis bien chaque question.'),h('p',{},'Bonne tournée !'),h('div',{class:'actions'},bouton(Etat.etape.ab?'Reprendre':'C’est parti !',()=>glisse(()=>{scene('village');Neige(true);atelier({cle:'ab',etapes:etapesFacteur(),fin(){va('piste-11');finir(11);}});}))));},
 12(){recit(12,{fond:'p4',qui:'skieuse4'},h('p',{},'Il est temps de travailler ta vitesse de réaction ! Tu vas t’entraîner sur les tables de multiplication.'),h('p',{},'15 questions, 15 secondes pour chacune. À toi de jouer !'),h('div',{class:'actions'},bouton('C’est parti !',()=>serie({n:12,titre:'Piste 12 · Les tables',fabrique:Q12}))));},
 13(){scene('p1',0);Neige(false);const v=vueNettoyee(),H={outils:false,grille:false,trace:false},st=h('div',{class:'papier geo'}),ou=h('div',{class:'outils',hidden:true},OUTILS.map(([t,d])=>h('span',{html:`<svg width="30" height="30" viewBox="0 0 40 40">${d}</svg>${t}`})));
   /* les trois images sont calées les unes sur les autres : les indices se posent sur la figure */
   st.innerHTML=`<svg viewBox="-20 0 1160 640" role="img" aria-label="Un paysage : une maison avec une fenêtre ronde, une montagne, un soleil et deux télécabines sur un câble"><image href="img/geo-figure.webp" width="1122" height="635"/><image class="k" data-k="grille" href="img/geo-grille.webp" x="43" y="-2" width="1079" height="588"/><image class="k" data-k="trace" href="img/geo-construction.webp" x="-35" y="8" width="1149" height="614"/></svg>`;st.append(ou);
   const maj=()=>{ou.hidden=!H.outils;st.querySelectorAll('.k').forEach(i=>i.classList.toggle('vu',H[i.dataset.k]));B.forEach(b=>{b.className='btn '+(H[b.dataset.k]?'ok':'sec');b.setAttribute('aria-pressed',H[b.dataset.k]);});};
   const B=[['grille','Indice 1 : le quadrillage'],['outils','Indice 2 : les outils'],['trace','Indice 3 : la construction']].map(([k,t])=>h('button',{class:'btn sec','data-k':k,onclick:()=>{son('tap');H[k]=!H[k];if(k==='grille'&&H.grille)H.trace=false;if(k==='trace'&&H.trace)H.grille=false;maj();}},t));
   v.append(h('section',{class:'panneau atelier geogebra'},h('div',{class:'tete'},h('div',{},h('h2',{},'Le défi GeoGebra'),h('p',{},'Ouvre GeoGebra Classic sur ton iPad et reproduis entièrement cette figure avec les bons outils. Tous les points doivent être en forme de « X », taille 3.'))),h('div',{class:'corps'},st),h('div',{class:'pied'},h('div',{class:'actions',style:'margin:0;flex:1'},B),jaiFini(13))));maj();}
};
const OUTILS=(()=>{
  const p=(x,y,c='#2b7a5b')=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/>`,l=(a,b,c,d,k='#1b2a24')=>`<path d="M${a} ${b}L${c} ${d}" stroke="${k}" stroke-width="2.5"/>`;
  return[['Point',p(20,20)],['Milieu ou centre',p(8,32)+p(20,20,'#e07f22')+p(32,8)],['Droite',l(2,34,38,6)+p(12,26)+p(28,14)],['Segment',l(9,31,31,9)+p(9,31)+p(31,9)],['Demi-droite',l(9,31,38,4)+p(9,31)+p(26,15)],['Polygone',`<path d="M10 8L33 20 12 33Z" fill="#ff9f4555" stroke="#1b2a24" stroke-width="2"/>`+p(10,8)+p(33,20)+p(12,33)],['Perpendiculaire',l(4,28,36,20)+l(15,4,25,37,'#e07f22')+p(18,13)],['Parallèle',l(4,34,36,24)+l(4,18,36,8,'#e07f22')+p(20,13)],['Cercle (centre-point)','<circle cx="20" cy="20" r="14" fill="none" stroke="#1b2a24" stroke-width="2.5"/>'+p(20,20)+p(30,10)],['Cercle (centre-rayon)','<circle cx="20" cy="20" r="14" fill="none" stroke="#1b2a24" stroke-width="2.5"/>'+l(20,20,30,10)+p(20,20)],['Stylo','<path d="M8 32l3-9L27 7l6 6-16 16z" fill="#1b2a24"/>']];
})();
/* ---- piste 6 ---- */
function tableHTML(V={},sel,clic){
  const T=[['A','B','C','D','E'],['','Baguette','Pain au chocolat','Croissant',''],['Prix unitaire'],['Quantité'],['Prix total']],t=h('table',{class:'tab'});
  T.forEach((l,r)=>t.append(h('tr',{},h('th',{},r||''),['A','B','C','D','E'].map((c,k)=>{if(!r)return h('th',{},c);const id=c+r,fixe=k===0||r===1,gris=(r===2&&k>0&&k<4)||id==='B3',ja=id==='E4',hors=k===4&&r<4;
    return h('td',{class:(gris?'gris ':'')+(ja?'jaune ':'')+(sel===id?'sel':''),style:hors?'border:1px solid #b9c4b8':'','data-id':id,onclick:clic&&!fixe&&!hors?()=>clic(id):null},fixe?l[k]||'':V[id]??'');}))));
  return h('div',{style:'overflow:auto;padding:4px'},t);
}
const etape6a=()=>dis('Étape 1 : reproduis le tableau','Ouvre l’application Excel et reproduis ce tableau. Attention à respecter la mise en forme !',tableHTML({C3:'1',D3:'1'}),h('p',{style:'margin-top:14px'},'Les cellules grises seront à compléter avec la vidéo. Fais valider ton tableau à ton enseignante avant de passer à la suite.'));
function etape6c(){const c=h('div',{hidden:true},tableHTML({B2:'1,1',C2:'0,9',D2:'0,85',B3:'1',C3:'1',D3:'1'}));
  dis('Étape 3 : les formules',h('ol',{},h('li',{},'Vérifie ton tableau à l’aide de la correction de l’étape 2.'),h('li',{},'Complète la cellule B4 à l’aide d’une formule pour obtenir le prix payé pour les baguettes.'),h('li',{},'De la même façon, complète les cellules C4 et D4.'),h('li',{},'Quelle formule peux-tu entrer dans la cellule E4 pour connaître le prix total payé par Arnaud et Julien ?')),h('p',{},h('b',{},'À toi de tester : '),'modifie les valeurs en C3 et D3 pour aider Arnaud et Julien à dépenser 14 € pile !'),
    h('div',{class:'actions',style:'margin:6px 0 14px'},h('button',{class:'btn sec',onclick:e=>{son('tap');c.hidden=!c.hidden;e.currentTarget.textContent=c.hidden?'Correction de l’étape 2':'Cacher la correction';}},'Correction de l’étape 2')),c,h('p',{style:'margin-top:12px'},'Fais valider à ton enseignante quand tu as terminé !'));}
/* ---- piste 8 ---- */
function etapesCheque(){
  const B=[[21,69],[70,99],[100,999],[1001,9999],[10001,99999]];
  return B.map(([a,b],i)=>({t:`Chèque ${i+1} sur 5`,c:'Écris la somme en toutes lettres.',b(corps,api){
    const n=alea(a,b),t=h('textarea',{id:'cheque',autocomplete:'off',autocorrect:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Somme en toutes lettres',placeholder:'Touche ici pour écrire la somme…'});
    const jour=new Date().toLocaleDateString('fr-FR'),no=String(alea(1000000,9999999));
    corps.append(h('div',{class:'cheque'},h('div',{class:'ch-haut'},h('div',{class:'ch-banque'},h('span',{class:'logo',html:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="#1f5a48"/><path d="M6 34L19 14l8 12 5-7 11 15Z" fill="#fff"/><path d="M19 14l-4 6 4 2 3-3Z" fill="#ff9f45"/></svg>'}),h('div',{},h('b',{},'Banque des Neiges'),h('small',{},'Agence du Domaine skiable'))),h('div',{class:'ch-somme'},h('i',{},'€'),h('span',{},esp(''+n)))),
      h('label',{class:'ch-lettres',for:'cheque'},h('span',{},'Payez contre ce chèque, en toutes lettres'),t),
      h('div',{class:'ch-ordre'},h('span',{},'à'),h('em',{},'Domaine skiable Mathicœur')),
      h('div',{class:'ch-bas'},h('div',{class:'ch-adr'},h('small',{},'Payable en France'),h('small',{},'12, place du Téléphérique'),h('small',{},'Compte n° 0 022 180 045 A')),h('div',{class:'ch-lieu'},h('div',{},h('span',{},'à'),h('em',{},'Mathicœur')),h('div',{},h('span',{},'le'),h('em',{},jour)),h('div',{class:'ch-sign',html:'<small>Signature</small><svg viewBox="0 0 200 60"><path d="M8 42C30 4 44 6 38 34S60 50 74 24s14 26 30 14 12-24 26-10 8 20 60-6M30 52c50-8 100-6 150-2" fill="none" stroke="#23405f" stroke-width="3" stroke-linecap="round"/></svg>'}))),
      h('div',{class:'ch-code'},`⑈${no}⑈  ⑆045022180⑆  067045020087⑈`),h('div',{class:'ch-spec'},'Spécimen')));
    api.aide('<p>À partir de 1990, on peut relier tous les mots d’un nombre par des traits d’union : <b>cent-vingt-et-un</b>.</p><p><b>Vingt</b> et <b>cent</b> prennent un « s » quand ils sont multipliés et que rien ne les suit : quatre-vingt<b>s</b>, deux-cent<b>s</b>, mais deux-cent-trois.</p><p><b>Mille</b> est invariable.</p>');
    api.valider(()=>{const s=normLettres(t.value);if(!s)return api.dit('Écris d’abord la somme en lettres.','ko');if(!/ ?euros$/.test(s))return api.ko(/euro/.test(s)?'Vérifie l’écriture du mot « euros », à la fin.':'N’oublie pas le mot « euros » à la fin.');
      const x=s.replace(/ ?euros$/,''),v=normLettres(lettres(n));if(x===v){t.blur();return api.ok(`${lettres(n)} euros : chèque accepté !`);}
      const y=x.split(' '),w=v.split(' '),k=w.findIndex((m,j)=>m!==y[j]);api.ko(k<0?'Il y a un mot en trop.':y[k]==null?'Il manque un mot à la fin du nombre.':`Regarde bien le mot « ${y[k].replace(/[<>&]/g,'')} ».`);});}}));
}
/* ---- piste 9 : assembler les coudes ---- */
function coudes(){
  atelier({cle:'coudes',reprise:false,etapes:[{t:'Assemble les coudes pour obtenir 22°',c:'Tu as 3 exemplaires de chaque coude. Dans un sens tu ajoutes (+), dans l’autre tu soustrais (−).',b(corps,api){
    const K=[87,67,45,20],P=[];const g=h('div',{class:'papier'}),L=h('div',{class:'phrase',style:'line-height:1.5;min-height:1.6em'}),bx=h('div',{style:'display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:12px'});
    corps.append(h('div',{},g,L,bx));
    const d=()=>{const t=P.reduce((a,b)=>a+b,0);let x=0,y=0,a=0,X=[[0,0]];const av=()=>{x+=46*Math.cos(rad(a));y-=46*Math.sin(rad(a));X.push([x,y]);};av();P.forEach(p=>{a+=p;av();});
      const xs=X.map(p=>p[0]),ys=X.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs)+70,q=Math.max(...ys)-Math.min(...ys)+70,W=Math.max(w,q*3,420),Hh=W/3;
      const pt=X.map(p=>p.map(f1).join(' ')).join('L');
      g.innerHTML=`<svg class="fig" viewBox="${Math.min(...xs)+w/2-35-W/2} ${Math.min(...ys)+q/2-35-Hh/2} ${W} ${Hh}" style="max-height:32vh;width:100%"><path d="M${pt}" fill="none" stroke="#55695d" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/><path d="M${pt}" fill="none" stroke="#c9d8cc" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>${X.slice(1,-1).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#e07f22"/>`).join('')}</svg>`;
      L.innerHTML=P.length?P.map((p,i)=>(i?(p<0?' − ':' + '):(p<0?'− ':''))+Math.abs(p)).join('')+` = <b style="color:var(--ambre);font-size:1.3em">${t}°</b>`:'Pose ton premier coude.';
      bx.replaceChildren(...K.map(k=>{const r=3-P.filter(p=>Math.abs(p)===k).length;return h('div',{class:'bac',style:'min-height:0;text-align:center'},h('h3',{style:'margin:0'},k+'°'),h('div',{style:'font-size:16px;color:var(--doux);margin-bottom:7px'},r?`reste ${r}`:'épuisé'),h('div',{style:'display:flex;gap:8px;justify-content:center'},[1,-1].map(s=>h('button',{class:'btn '+(s>0?'':'sec'),style:'min-width:56px;padding:4px;font-size:28px;flex:1',disabled:!r,'aria-label':(s>0?'Ajouter ':'Soustraire ')+k,onclick:()=>{son('tap');P.push(s*k);d();if(P.reduce((a,b)=>a+b,0)===22)api.ok('22° ! Écris ton calcul sur ton cahier. Il existe d’autres solutions…');}},s>0?'+':'−'))));}));};d();
    api.boutons(h('button',{class:'btn sec',onclick:()=>{son('tap');PISTES[9]();}},'Quitter'),h('button',{class:'btn sec',onclick:()=>{son('tap');P.length=0;d();}},'Vider'),h('button',{class:'btn sec',onclick:()=>{son('tap');P.pop();d();}},'Annuler'));
  }}],fin(){va('piste-9');finir(9);}});
}
function indices9(){
  const I=['<p>Tu as 3 exemplaires de chaque coude, donc tu peux utiliser les nombres :</p><p><b>87 ; 87 ; 87 ; 67 ; 67 ; 67 ; 45 ; 45 ; 45 ; 20 ; 20 ; 20</b></p><p>Tu dois en combiner en effectuant des additions et des soustractions jusqu’à obtenir un angle de 22°. Chaque coude s’utilise soit dans un sens (+), soit dans l’autre (−), comme si tu le retournais.</p>',
   '<p>22° est un petit angle. Tu ne pourras pas l’obtenir en ne combinant que des petits angles : il faudra composer un angle plus grand, puis en enlever une partie avec les coudes orientés dans l’autre sens.</p><p>Certains coudes vont donc s’additionner, d’autres vont servir à retirer un morceau.</p>',
   '<p>Commence par additionner tous les angles différents dans le même sens (+), c’est-à-dire 87° + 67° + 45° + 20°. Tu obtiens une grande valeur de départ.</p><p>Maintenant, tu dois retirer certains coudes, mis dans l’autre sens (−), pour arriver exactement à 22°.</p>'];
  const z=h('div',{class:'note',style:'min-height:190px'},'Choisis un indice. Essaie d’abord de chercher sans aide !');dis('Besoin d’un indice ?',h('div',{class:'actions',style:'margin:0 0 12px'},I.map((t,i)=>h('button',{class:'btn sec',onclick:()=>{son('tap');z.innerHTML=t;}},'Indice '+(i+1)))),z);
}
