'use strict';
/* Piste 4 : fractions et partage (lien entre partie coloriée et écriture en fraction) */
const COLO={orange:'#ff9f45',vert:'#6cc282',violet:'#a98af0',jaune:'#ffd84d'};
const frH=(n,d)=>`<span class="fr"><b>${n}</b><b>${d}</b></span>`;
/* fractions à compléter : une case pour le numérateur, une pour le dénominateur ; toute fraction égale est acceptée */
function casesFrac(L,z){
  const C=new Cases(L.flatMap(()=>[{type:'frac',max:3},{type:'frac',max:3}]),z);
  C.bonne=i=>{const p=i>>1,n=+C.v[2*p],d=+C.v[2*p+1];return d>0&&n*L[p][1]===d*L[p][0];};
  C.fr=L.map((_,p)=>{C.el[2*p].setAttribute('aria-label',`Fraction ${p+1}, numérateur`);C.el[2*p+1].setAttribute('aria-label',`Fraction ${p+1}, dénominateur`);return h('span',{class:'saisie'},C.el[2*p],h('u'),C.el[2*p+1]);});
  const v=C.verifie.bind(C);C.verifie=(api,o={})=>{const f=L.filter((_,p)=>!C.bonne(2*p)).length;return v(api,{...o,ko:o.ko||(f<2?'Une fraction est à revoir.':f+' fractions sont à revoir.')});};
  return C;
}

/* dessins : chaque fonction rend {svg(couleurs,cliquable)}, une part = data-i */
const part=(i,d,c,x='')=>`<path data-i="${i}" d="${d}" fill="${c||'#fffdf6'}" ${x}/>`;
const DESSIN={
  tartiflette(C,n=12){const O=[210,210];let s=`<circle cx="210" cy="210" r="204" fill="#7a3f1d"/><circle cx="210" cy="210" r="194" fill="#9c5528"/><rect x="-6" y="190" width="26" height="40" rx="10" fill="#7a3f1d"/><rect x="400" y="190" width="26" height="40" rx="10" fill="#7a3f1d"/>`;
    for(let i=0;i<n;i++){const a=90-i*360/n,b=a-360/n,p=pol(...O,180,a),q=pol(...O,180,b),m=(a+b)/2;s+=part(i,`M210 210L${p.map(f1)}A180 180 0 0 1 ${q.map(f1)}Z`,C[i]||'#f7dfa0','stroke="#9c5528" stroke-width="4" stroke-linejoin="round"');
      if(!C[i]){const k=(r,d)=>pol(...O,r,m+d).map(f1);const[a1,b1]=k(140,5),[a2,b2]=k(98,-6),[a3,b3]=k(162,-7);s+=`<g pointer-events="none"><ellipse cx="${a1}" cy="${b1}" rx="17" ry="11" fill="#fff3cf" transform="rotate(${-m} ${a1} ${b1})"/><rect x="${a2-9}" y="${b2-5}" width="18" height="10" rx="3" fill="#d9805f" transform="rotate(${30-m} ${a2} ${b2})"/><circle cx="${a3}" cy="${b3}" r="6" fill="#e8b45a"/></g>`;}}
    return svg(420,420,s);},
  chalet(C){let s=`<rect x="70" y="196" width="560" height="260" fill="#a9683a"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M70 ${230+i*34}H630" stroke="#8a5029" stroke-width="4"/>`).join('')}<path d="M350 14L30 204H670Z" fill="#8a5029"/><path d="M350 44L110 190H590Z" fill="#a9683a"/><path d="M350 0L6 206q-6 20 22 18L350 38 672 224q28 2 22-18Z" fill="#fff"/><path d="M0 456q180-24 350-8t350-6v28H0Z" fill="#fff"/>`;
    const P=[];[[2,96,265],[7,212,87],[7,320,87]].forEach(([n,y,x0])=>{for(let k=0;k<n;k++)P.push([x0+(n===2?k*110:k*79),y]);});
    P.forEach(([x,y],i)=>{const c=C[i]||'#fffdf6';s+=`<g data-i="${i}"><rect x="${x-3}" y="${y-3}" width="62" height="80" rx="7" fill="#5b3512"/><rect x="${x+3}" y="${y+3}" width="50" height="68" rx="4" fill="${c}"/><path d="M${x+28} ${y+3}v68M${x+3} ${y+37}h50" stroke="#5b3512" stroke-width="4"/><path d="M${x-5} ${y+77}h66" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;});
    return svg(700,472,s);},
  cabines(C,n=8){let s=`<path d="M0 26Q450 58 900 26" fill="none" stroke="#1b2a24" stroke-width="5"/>`;
    for(let i=0;i<n;i++){const x=56+i*112.5,y=31+14*(1-((x-450)/450)**2);s+=`<g data-i="${i}"><path d="M${x} ${y}v34" stroke="#1b2a24" stroke-width="6"/><rect x="${x-43}" y="${y+32}" width="86" height="96" rx="20" fill="${C[i]||'#fffdf6'}" stroke="#1b2a24" stroke-width="5"/><rect x="${x-33}" y="${y+46}" width="30" height="36" rx="6" fill="#dff2f2" stroke="#1b2a24" stroke-width="3"/><rect x="${x+3}" y="${y+46}" width="30" height="36" rx="6" fill="#dff2f2" stroke="#1b2a24" stroke-width="3"/></g>`;}
    return svg(900,190,s);},
  flocon(C,n=6){let s='';for(let i=0;i<n;i++)s+=`<g data-i="${i}" transform="translate(200 200) rotate(${i*360/n})"><path d="M0-22L-46-104 0-186 46-104Z" fill="${C[i]||'#fffdf6'}" stroke="#1b2a24" stroke-width="5" stroke-linejoin="round"/><path d="M0-62L-20-104 0-148 20-104Z" stroke="#1b2a24" stroke-width="4" fill="#ffffff88" stroke-linejoin="round"/></g>`;
    return svg(400,400,s+'<circle cx="200" cy="200" r="24" fill="#1b2a24"/>');},
  chocolat(C,L=6,H=4){let s=`<rect x="0" y="0" width="${L*82+24}" height="${H*66+24}" rx="16" fill="#4a2814"/>`;for(let i=0;i<L*H;i++){const x=12+i%L*82,y=12+Math.floor(i/L)*66;s+=`<g data-i="${i}"><rect x="${x+3}" y="${y+3}" width="76" height="60" rx="9" fill="${C[i]||'#8a5330'}"/><rect x="${x+13}" y="${y+12}" width="56" height="42" rx="6" fill="none" stroke="#00000030" stroke-width="4"/></g>`;}
    return svg(L*82+24,H*66+24,s);},
  piste(C,n=5){let s='';for(let i=0;i<n;i++)s+=`<path data-i="${i}" d="M${i*120+30} ${60+i*22}l120 22v70l-120-22z" fill="${C[i]||'#fffdf6'}" stroke="#1b2a24" stroke-width="5" stroke-linejoin="round"/>`;return svg(n*120+60,250,s);}
};
/* colorier : couleurs=[{nom,c,n,txt}], n = nombre de parts attendu */
function etapeColorie({t,c,dessin,total,couleurs,aide,ok,h:haut='46vh'}){
  return{t,c,b(corps,api){
    const E=Array(total).fill(null);let act=0;const g=h('div',{class:'papier haut dessin',style:`--h:${haut}`}),B=couleurs.map((k,i)=>h('button',{class:'crayon','aria-pressed':String(!i),onclick:()=>{son('tap');act=i;B.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));}},h('i',{style:`background:${COLO[k.c]}`}),h('span',{html:k.txt}),h('b',{})));
    const d=()=>{g.innerHTML=dessin(E.map(x=>x==null?null:COLO[couleurs[x].c]));couleurs.forEach((k,i)=>{B[i].lastChild.textContent=E.filter(x=>x===i).length;});};
    let peint=null;const pose=e=>{const q=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-i]');if(!q||!g.contains(q)||api.moi.fini)return;const i=+q.dataset.i;if(peint===undefined||peint===null)peint=E[i]===act?'vide':'met';const v=peint==='met'?act:null;if(E[i]!==v&&(v!==null||E[i]===act)){E[i]=v;son('tap');d();}};
    g.addEventListener('pointerdown',e=>{peint=null;pose(e);e.preventDefault();});g.addEventListener('pointermove',e=>{if(peint)pose(e);});['pointerup','pointercancel','pointerleave'].forEach(k=>g.addEventListener(k,()=>{peint=null;}));
    corps.append(h('div',{class:'deux colo'},g,h('div',{class:'crayons'},h('p',{class:'centre',style:'font-weight:800;margin:0'},couleurs.length>1?'Choisis une couleur, puis touche les parts.':'Touche les parts pour les colorier.'),B)));d();
    if(aide)api.aide(aide);
    api.valider(()=>{const f=couleurs.findIndex((k,i)=>E.filter(x=>x===i).length!==k.n);if(f<0){api.moi.fini=true;return api.ok(ok);}const n=E.filter(x=>x===f).length,k=couleurs[f];api.ko(`${k.nom} : il y a ${n?'trop '+(n>k.n?'de':'peu de'):'encore zéro'} part${n?'s coloriées':' coloriée'}.`);});}};
}
function etapeEcrit({t,c,fig,L,aide,ok,ko}){return{t,c,b(corps,api){const z=h('div'),C=casesFrac(L.map(x=>x.f),z);
  corps.append(h('div',{class:'deux colo'},h('div',{class:'papier haut dessin',style:'--h:40vh',html:fig}),h('div',{},h('div',{class:'lignes deuxcol'},L.map((x,i)=>h('div',{},x.c&&h('i',{style:`background:${COLO[x.c]}`}),h('span',{html:x.txt}),C.fr[i]))),z)));C.debut();
  api.aide(aide||'<p>Le nombre du bas (dénominateur) dit en combien de parts égales on a partagé.</p><p>Le nombre du haut (numérateur) dit combien de parts on prend.</p>');api.valider(()=>C.verifie(api,{ok,ko}));}};}

function etapesFractions(){
  const T=DESSIN.tartiflette;
  const fen=[...Array(8).fill('orange'),...Array(4).fill('violet'),...Array(2).fill('vert'),...Array(2).fill('jaune')].map(k=>COLO[k]);
  const SK=[['Léa',1,4,'#ff9f45'],['Tom',2,3,'#6cc282'],['Lucas',5,6,'#a98af0'],['Alice',1,2,'#ffd84d']];
  const skieur=(c,n)=>`<span style="display:flex;flex-direction:column;align-items:center;line-height:1"><svg width="46" height="46" viewBox="0 0 46 46"><path d="M4 42L40 34" stroke="#1b2a24" stroke-width="4" stroke-linecap="round"/><path d="M20 36l-2-11 9-8 5 9" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="29" cy="9" r="7" fill="${c}" stroke="#1b2a24" stroke-width="2"/><path d="M33 23L41 31" stroke="#1b2a24" stroke-width="3" stroke-linecap="round"/></svg><b style="font-size:17px">${n}</b></span>`;
  const pente=()=>{const X=i=>50+i*75,Y=i=>70+i*17;let s=`<path d="M0 60L50 70 950 274 1000 280V340H0Z" fill="#eaf4f2"/><path d="M50 70L950 274" stroke="#1b2a24" stroke-width="7" stroke-linecap="round"/>`;for(let i=0;i<=12;i++)s+=seg([X(i),Y(i)-(i%12?11:20)],[X(i),Y(i)+(i%12?13:20)],i%12?'#1b2a24':'#c2590c',i%12?4:7);return svg(1000,340,s+txt(58,122,'Départ',{s:26,c:'#8a3d05'})+txt(935,326,'Arrivée',{s:26,c:'#8a3d05'}),'style="width:100%"');};
  const place=()=>`<div class="papier haut" style="position:relative;padding:0!important;max-width:min(1000px,120vh);margin:0 auto 14px">${pente()}${SK.map(([n,a,d,c])=>{const i=a*12/d;return`<span class="trou cran fige" style="left:${(50+i*75)/10}%;top:${(70+i*17)/3.4}%"><span class="etiq">${skieur(c,n)}</span></span>`;}).join('')}</div>`;
  return[
   etapeColorie({t:'Une tartiflette bien méritée !',c:'Après le ski, quatre amis se partagent une tartiflette découpée en 12 parts égales. Colorie les parts de chacun.',dessin:T,total:12,ok:'Miam ! Toute la tartiflette est partagée.',aide:'<p>Il y a 12 parts en tout. Pour un quart, partage les 12 parts en 4 groupes égaux ; pour un sixième, en 6 groupes ; pour un tiers, en 3 groupes.</p><p>Manon mange toutes les parts qui restent.</p>',
     couleurs:[{nom:'Léo',c:'orange',n:3,txt:`Léo mange ${frH(1,4)}`},{nom:'Emma',c:'vert',n:2,txt:`Emma mange ${frH(1,6)}`},{nom:'Jules',c:'violet',n:4,txt:`Jules mange ${frH(1,3)}`},{nom:'Manon',c:'jaune',n:3,txt:'Manon mange le reste'}]}),
   {t:'Sur les pistes !',c:'La piste est divisée en 12 portions de même longueur. Place chaque skieur à l’endroit où il est arrivé.',b(corps,api){
     const b=h('div',{class:'papier haut',style:'position:relative;padding:0!important;max-width:min(1040px,150vh);margin:auto',html:pente()}),r=h('div',{class:'reserve',style:'margin-top:8px'}),T2=[];
     for(let i=1;i<12;i++){const t=h('span',{class:'trou cran','aria-label':'Graduation '+i,style:`left:${(50+i*75)/10}%;top:${(70+i*17)/3.4}%`});b.append(t);T2.push({el:t,vide:1,i,bon:n=>{const k=SK.find(s=>s[0]===n);return k[1]*12===i*k[2];}});}
     corps.append(h('div',{},h('div',{class:'legende',style:'margin-bottom:8px;font-size:21px'},SK.map(([n,a,d,c])=>h('span',{html:`<i style="background:${c}"></i>${n} a parcouru ${frH(a,d)}`}))),b,r));
     poser(SK.map(([n,,,c])=>({id:n,html:skieur(c,n),nom:n})),T2,r,api,{ok:'Tous les skieurs sont à leur place !',ko:'Un skieur au moins est mal placé. Combien de portions pour lui ?'});
     api.aide(`<p>La piste entière, c’est 12 portions.</p><p>Pour ${frH(1,4)}, partage les 12 portions en 4 groupes égaux et prends 1 groupe.</p><p>Pour ${frH(2,3)}, partage-les en 3 groupes et prends 2 groupes.</p>`);}},
   etapeQcm({t:'Qui est le plus proche de l’arrivée ?',c:'Compare les distances parcourues.',haut:place()+`<div class="legende" style="justify-content:center;font-size:22px;margin:0">${SK.map(([n,a,d,c])=>`<span><i style="background:${c}"></i>${n} ${frH(a,d)}</span>`).join('')}</div>`,opts:SK.map(s=>s[0]),ordre:false,rep:'Lucas',ko:'Pense aux 12 portions : combien chacun en a-t-il parcouru ?',ok:'Lucas a parcouru 10 portions sur 12 : il arrive presque !'}),
   etapeEcrit({t:'Et ce qu’il reste ?',c:'Quelle fraction de la piste chacun doit-il encore parcourir ?',fig:(()=>{let s='';SK.forEach(([n,a,d,c],j)=>{const y=20+j*62;s+=txt(80,y+31,n,{s:28,a:'end'});for(let i=0;i<12;i++)s+=`<rect x="${100+i*44}" y="${y}" width="44" height="42" fill="${i<a*12/d?c:'#fffdf6'}" stroke="#1b2a24" stroke-width="3"/>`;});return svg(645,270,s);})(),L:[{txt:'Alice',f:[1,2]},{txt:'Lucas',f:[1,6]},{txt:'Tom',f:[1,3]},{txt:'Léa',f:[3,4]}],ok:'Très bien ! Distance parcourue + distance restante = la piste entière.'}),
   etapeColorie({t:'Un chalet haut en couleur',c:'Le chalet a 16 fenêtres à repeindre. Suis les consignes du propriétaire.',dessin:DESSIN.chalet,total:16,ok:'Quel beau chalet !',aide:'<p>La moitié de 16, c’est 16 ÷ 2. Un quart, c’est 16 ÷ 4. Un huitième, c’est 16 ÷ 8.</p>',
     couleurs:[{nom:'Orange',c:'orange',n:8,txt:'La moitié en orange'},{nom:'Violet',c:'violet',n:4,txt:'Un quart en violet'},{nom:'Vert',c:'vert',n:2,txt:'Un huitième en vert'},{nom:'Jaune',c:'jaune',n:2,txt:'Le reste en jaune'}]}),
   etapeEcrit({t:'Les fenêtres en fractions',c:'Écris la fraction des fenêtres pour chaque couleur.',fig:DESSIN.chalet(fen),L:[{c:'orange',txt:'Orange',f:[8,16]},{c:'violet',txt:'Violet',f:[4,16]},{c:'vert',txt:'Vert',f:[2,16]},{c:'jaune',txt:'Jaune',f:[2,16]}],ok:`Parfait ! ${frH(2,16)} ou ${frH(1,8)}, c’est la même chose.`}),
   {t:'Lis la fraction coloriée',c:'Quelle fraction de chaque dessin est coloriée ?',b(corps,api){const o=COLO.orange,m=(n,N)=>Array.from({length:N},(_,i)=>i<n?o:null),D=[[DESSIN.flocon(m(5,6)),[5,6]],[DESSIN.cabines(m(3,8)),[3,8]],[DESSIN.piste(m(2,5)),[2,5]],[DESSIN.chocolat(m(7,12),4,3),[7,12]]],z=h('div'),C=casesFrac(D.map(x=>x[1]),z);
     corps.append(h('div',{},h('div',{class:'quatre'},D.map((x,i)=>h('div',{class:'centre'},h('div',{class:'papier',html:x[0]}),C.fr[i]))),z));C.debut();api.aide('<p>Compte d’abord toutes les parts égales : c’est le nombre du bas. Compte ensuite les parts coloriées : c’est le nombre du haut.</p>');api.valider(()=>C.verifie(api,{ok:'Tu lis les fractions comme un champion !'}));}},
   etapeColorie({t:'À toi de colorier : le téléphérique',c:`Colorie ${frH(3,4)} des cabines.`,dessin:DESSIN.cabines,total:8,couleurs:[{nom:'Cabines',c:'vert',n:6,txt:`${frH(3,4)} des cabines`}],ok:'Trois quarts de 8 cabines, cela fait 6 cabines.',aide:'<p>Partage les 8 cabines en 4 groupes égaux, puis colorie 3 groupes.</p>'}),
   etapeColorie({t:'À toi de colorier : le flocon',c:`Colorie ${frH(2,3)} du flocon.`,dessin:DESSIN.flocon,total:6,couleurs:[{nom:'Flocon',c:'violet',n:4,txt:`${frH(2,3)} du flocon`}],ok:'Deux tiers de 6 branches, cela fait 4 branches.',aide:'<p>Partage les 6 branches en 3 groupes égaux, puis colorie 2 groupes.</p>'}),
   etapeColorie({t:'Le goûter au chalet',c:`Dernier défi : colorie ${frH(3,8)} de la tablette de chocolat.`,dessin:DESSIN.chocolat,total:24,couleurs:[{nom:'Carrés',c:'orange',n:9,txt:`${frH(3,8)} de la tablette`}],ok:'Bravo ! Trois huitièmes de 24 carrés, cela fait 9 carrés.',aide:'<p>La tablette a 24 carrés. Un huitième de 24, c’est 24 ÷ 8.</p>'})
  ];
}
