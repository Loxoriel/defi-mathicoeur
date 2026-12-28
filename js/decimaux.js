'use strict';
/* Piste 7 : demi-droites graduées (sur la trace des animaux) — Piste 11 : le facteur des neiges
   D'après deux activités de Jeu Set et Maths, exercices adaptés. */
const ANIM=['renard','bouquetin','aigle','lievre'];
/* droite graduée : de a, pas p, n graduations, repères nommés, marques */
function droite(a,p,n,noms,marques,{w=1000,ht=130,pins=false,dec=3}={}){
  const x0=36,L=(w-80)/n,X=v=>x0+(v-a)/p*L;let s=seg([x0-14,80],[w-14,80],'#1b2a24',3)+`<path d="M${w-14} 80l-14-8v16z" fill="#1b2a24"/>`;
  for(let i=0;i<=n;i++){const v=a+i*p,nm=noms.find(z=>Math.abs((z.v??z)-v)<p/9);s+=seg([X(v),nm!=null?62:69],[X(v),nm!=null?98:91],nm!=null?'#c2590c':'#1b2a24',nm!=null?5:3);if(nm!=null)s+=txt(X(v),124,nm.t??fr(nm),{s:25,c:'#8a3d05'});}
  marques.forEach((m,i)=>{const x=X(m);if(pins)s+=seg([x,80],[x,40],'#4b9a5f',4)+`<circle cx="${x}" cy="26" r="17" fill="#86d99a" stroke="#1b2a24" stroke-width="2.5"/>`+txt(x,34,pins[i],{s:22});
    else s+=seg([x,64],[x,96],'#4b9a5f',6)+`<image href="img/${ANIM[i]}.webp" x="${x-(marques.some((q,j)=>j!==i&&Math.abs(X(q)-x)<56)?24:27)}" y="6" width="${marques.some((q,j)=>j!==i&&Math.abs(X(q)-x)<56)?48:54}" height="${marques.some((q,j)=>j!==i&&Math.abs(X(q)-x)<56)?48:54}"/>`;});
  return svg(w,ht,s);
}
function trou(n,a,p,noms,mq,unit,mot,aide,bravo){
  return{t:`Trace n° ${n}`,c:`${unit} est partagé${unit==='L’unité'?'e':''} en 10 parts égales. Trouve l’abscisse du renard, du bouquetin, de l’aigle et du lièvre. Tu as 2 minutes !`,b(corps,api){
    const z=h('div'),C=new Cases([{type:'choix',opts:['dixième','centième','millième'],rep:mot},...mq.map(m=>({rep:fr(m).replace(/\s/g,''),type:'num'}))],z);
    const bar=h('i'),ch=h('div',{class:'chrono',style:'margin-bottom:10px'},bar);
    corps.append(h('div',{},ch,h('div',{class:'papier',html:droite(a,p,19,noms,mq)}),phrase(`Il y a donc un [0] entre 2 graduations.`,C),phrase(mq.map((_,i)=>`<img src="img/${ANIM[i]}.webp" alt="${['renard','bouquetin','aigle','lièvre'][i]}" style="width:54px;vertical-align:middle"> [${i+1}]`).join(' &nbsp; '),C),z));C.debut();
    if(aide)api.aide(aide);
    let an,id;const depart=()=>{an=bar.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:120000,fill:'forwards'});clearTimeout(id);id=setTimeout(()=>{if(!api.moi.vivant||api.moi.fini)return;son('ko');api.dit('Temps écoulé… Recommence, tu vas y arriver !','ko');C.v.forEach((_,i)=>C.met(i,''));C.active(0);depart();},120000);};depart();
    api.valider(()=>{if(C.verifie(api,{ok:bravo})){api.moi.fini=true;an.pause();}});}};
}
const zoomDe=(x,y)=>`<p>Tu peux remplacer <b>${x}</b> par <b>${x}0</b> !</p><p>Tu compteras ainsi de ${y} en ${y}.</p>`;
function etapesTraces(){
  const def=(k,a,p,noms,mq)=>({t:'Trace n° 7 : les empreintes dans la neige',c:`Droite ${k} sur 3. Donne l’abscisse de chaque empreinte.`,b(corps,api){
    const z=h('div'),L='ABCDEFGH'.split(''),C=new Cases(mq.map(m=>({rep:fr(m),type:'num'})),z);
    corps.append(h('div',{},h('div',{class:'papier',html:droite(a,p,46,noms,mq,{pins:L})}),h('div',{class:'phrase',style:'line-height:2.3;margin-top:6px'},C.el.map((e,i)=>h('span',{class:'serre'},L[i],e))),z));C.debut();
    api.aide('<p>Pense à ajouter des zéros inutiles, ils seront très utiles !</p>'+(k===2?'<p>Tu peux remplacer 22,1 par 22,10 et 22 par 22,00.</p>':''));api.valider(()=>C.verifie(api));}});
  const FR=[[2,[[1,2],[4,2],[5,2]]],[3,[[2,3],[7,3],[9,3]]],[4,[[3,4],[11,4]]],[6,[[5,6],[13,6]]],[12,[[7,12],[25,12]]]];
  const frac=(R,k)=>({t:'Trace n° 8 : le défi des fractions',c:`Donne l’abscisse de chaque empreinte sous forme de fraction. (Partie ${k} sur 2)`,b(corps,api){
    const z=h('div'),A='ABCDEFGH'.split('');let j=0;const defs=[],html=R.map(([d,Q])=>{const l=Q.map(()=>A[j++]);defs.push(...Q);return droite(0,1/d,3*d,[0,1,2,3],Q.map(([n,m])=>n/m),{pins:l,ht:130});}).join('');
    const C=casesFrac(defs,z);corps.append(h('div',{},h('div',{class:'papier',style:'padding:6px '+(R.length>2?'19%':'12px'),html}),h('div',{class:'phrase',style:'line-height:2.1;margin-top:6px'},C.fr.map((e,i)=>h('span',{class:'serre2'},A[i],e))),z));C.debut();
    api.aide(R.map(([d])=>`<p>Quand l’unité est partagée en <b>${d}</b>, la première graduation est ${fd(1,d)}, et 2 = ${fd(2*d,d)}.</p>`).join(''));api.valider(()=>C.verifie(api));}});
  return[
   {t:'Avant de commencer',c:'Connais-tu le nom des nombres que l’on place sous une droite graduée ? Trouve ses lettres.',b(corps,api){
     const M='ABSCISSE',V=new Set();let e=0;const mot=h('div',{class:'grand',style:'letter-spacing:.15em'}),k=h('div',{class:'pave'});const d=()=>{mot.textContent=[...M].map(c=>V.has(c)?c:'_').join(' ');};
     'AZERTYUIOPQSDFGHJKLMWXCVBN'.split('').forEach(l=>k.append(h('button',{onclick:ev=>{const b=ev.currentTarget;if(b.disabled)return;b.disabled=true;if(M.includes(l)){V.add(l);son('ok');b.className='juste';d();if([...M].every(c=>V.has(c)))api.ok('Oui ! On les appelle les abscisses.');}else{son('ko');b.style.opacity=.3;e++;api.dit(e>=5?'Indice : le mot commence par A et finit par E.':'Cette lettre n’y est pas.','ko');}}},l)));
     corps.append(h('div',{},mot,k));d();}},
   trou(1,3,.1,[3,4],[3.6,3.7,4.2,4.7],'L’unité','dixième',null,'Parfait ! Trace n° 1 trouvée.'),
   trou(2,3.6,.01,[3.6,3.7],[3.63,3.64,3.73,3.75],'Le dixième','centième',zoomDe('3,6','centième'),'Génial ! Trace n° 2 trouvée.'),
   trou(3,3.63,.001,[3.63,3.64],[3.635,3.636,3.643,3.647],'Le centième','millième',zoomDe('3,63','millième'),'Chouette ! Trace n° 3 trouvée.'),
   trou(4,9,.1,[9,10],[9.8,9.9,10.2,10.65],'L’unité','dixième','<p>Le lièvre est entre 10,6 et 10,7, soit entre 10,60 et 10,70 !</p><p>On regarde ici les centièmes.</p>','Bien joué ! Trace n° 4 trouvée.'),
   trou(5,9.8,.01,[9.8,9.9],[9.84,9.85,9.94,9.985],'Le dixième','centième',zoomDe('9,8','centième')+'<p>Le lièvre est entre deux graduations : regarde les millièmes, en remplaçant 9,98 par 9,980.</p>','Super ! Trace n° 5 trouvée.'),
   trou(6,9.84,.001,[9.84,9.85],[9.846,9.847,9.852,9.856],'Le centième','millième',zoomDe('9,84','millième'),'Bravo ! Trace n° 6 trouvée.'),
   def(1,12,.1,[12,13,14,15,16],[12.4,12.7,13.3,13.9,14.6,15.5,15.9,16.1]),
   def(2,22,.01,[22,22.1,22.2,22.3,22.4],[22.05,22.08,22.14,22.17,22.23,22.29,22.32,22.45]),
   def(3,4.2,.01,[4.2,4.3,4.4,4.5,4.6],[4.26,4.31,4.36,4.44,4.48,4.54,4.59,4.65]),
   frac(FR.slice(0,3),1),frac(FR.slice(3),2)];
}

/* ---- le facteur des neiges ---- */
const colis=(c='#d99a5b')=>`<svg width="38" height="36" viewBox="0 0 38 36"><rect x="2" y="7" width="34" height="27" rx="4" fill="${c}"/><path d="M2 14h34" stroke="#00000022" stroke-width="3"/><path d="M19 7v27" stroke="#2b7a5b" stroke-width="5"/><path d="M19 7C10-3 5 5 19 7 33 5 28-3 19 7Z" fill="#2b7a5b"/></svg>`;
const ab=html=>`<span style="display:flex;align-items:center;gap:8px">${colis()}<span>${html}</span></span>`;
const indice=t=>`<span style="display:flex;align-items:center;gap:10px"><svg width="40" height="40" viewBox="0 0 40 40"><path d="M4 22a16 16 0 0132 0z" fill="#ff9f45"/><rect x="4" y="19" width="32" height="8" rx="4" fill="#fff"/><circle cx="20" cy="6" r="5" fill="#fff"/><rect x="9" y="25" width="22" height="13" rx="6" fill="#f0c9a0"/></svg>${t}</span>`;
const fd=(a,b)=>`<span class="fr"><b>${a}</b><b>${b}</b></span>`;
const NID={
 d:[['98,7','98,71','98,72','99,02','99,5','99,6','99,7','99,71'],['98,8','98,10','99,01','99,4','99,35','99,4','99,8','99,72'],['98,81','98,9','99','100','99,3','99,25','99,91','99,9'],['98,91','98,10','99,1','99,2','98,15','98,16','99,99','100'],['98,20','98,11','98,12','98,13','98,14','98,17','98,18','98,19']],
 c:[['98,7','98,71','98,81','99,02','99,5','99,8','98,7','99,71'],['98,8','98,72','99,74','99,4','98,79','98,8','99,2','99,72'],['98,81','98,9','98,73','99,78','98,78','99,79','98,81','99,82'],['98,85','98,74','98,83','98,77','98,8','98,79','98,82','98,83'],['98,20','98,5','98,75','98,76','98,7','98,17','98,18','98,19']],
 o:[['8,43','8,21','8,81','9,02','9,81','8,82','9,7','10,71'],['8,8','8,72','9,01','9,6','9,9','9,24','10,28','10,7'],['8,71','9,1','9,12','9,53','8,78','10','10,99','10,92'],['8,85','9,54','9,4','9,61','10,24','10,8','10,82','10,9'],['9,2','9,54','8,75','9,33','9,7','10,07','10,9','11']]};
const ROUTE={d:[[0,0],[1,0],[2,1],[2,2],[3,2],[3,3],[2,4],[1,3],[0,4],[0,5],[0,6],[1,6],[2,7],[3,7]],c:[[0,0],[0,1],[1,1],[2,2],[3,1],[4,2],[4,3],[3,3],[2,4],[1,4],[1,5],[2,6],[3,6],[3,7]],o:[[0,0],[1,0],[2,1],[2,2],[3,2],[2,3],[1,3],[0,4],[1,4],[2,5],[3,4],[3,5],[3,6],[3,7]]};
const etapeNid=(k,t,c,aide)=>({t,c,b(corps,api){
  const G=NID[k],R=ROUTE[k].map(String),S=new Set([R[0]]);const g=h('div',{class:'papier haut'});corps.append(g);
  const XY=(r,q)=>[165+q*96+(r%2?48:0),58+r*83],hx=(x,y)=>[30,90,150,210,270,330].map(a=>pol(x,y,53,a).map(f1).join(' ')).join('L');
  const d=(F=new Set(),J=false)=>{let s=`<image href="img/ecureuil.webp" x="0" y="0" width="112" height="115"/><image href="img/chalet.webp" x="905" y="222" width="150" height="110"/>`;
    G.forEach((L,r)=>L.forEach((v,q)=>{const[x,y]=XY(r,q),id=r+','+q,on=S.has(id);s+=`<g data-c="${id}" role="button" aria-label="${v}" style="cursor:pointer"><path d="M${hx(x,y)}Z" fill="${F.has(id)?'#ffd166':on?(J?'#86d99a':'#ff9f45'):'#ffffff'}" stroke="#8fb3b8" stroke-width="3"/>${txt(x,y+9,v,{s:26})}</g>`;}));
    g.innerHTML=svg(1060,450,s,'style="max-height:58vh"');};d();
  g.addEventListener('click',e=>{const q=e.target.closest('[data-c]');if(!q||api.moi.fini)return;const id=q.dataset.c;if(id===R[0])return;son('tap');S.has(id)?S.delete(id):S.add(id);d();});
  api.aide(aide);api.valider(()=>{const F=new Set([...S].filter(x=>!R.includes(x)));if(F.size){d(F);api.ko(F.size===1?'Une case ne fait pas partie du chemin.':F.size+' cases ne font pas partie du chemin.');F.forEach(x=>S.delete(x));setTimeout(()=>api.moi.vivant&&!api.moi.fini&&d(),1600);return;}
    if(S.size<R.length)return api.ko('Le chemin est juste jusqu’ici, mais il n’arrive pas encore au chalet.');api.moi.fini=true;d(undefined,true);api.ok('L’écureuil est arrivé au chalet !',{fete:true});});}});
function etapesFacteur(){
  const suite=(t,haut,opts,rep,aide)=>etapeQcm({t:'Préparons-nous à la prochaine étape',c:t,haut:`<div class="grand" style="margin-bottom:12px">${haut}</div>`,opts,rep,ko:'Tu n’as pas assez réfléchi… '+aide});
  return[
   {t:'Mission 1 : les fractions décimales',c:'Glisse chaque colis devant le bon chalet. L’étiquette et l’adresse doivent représenter le même nombre.',b(corps,api){
     const K={'0,28':[['a','28 centièmes'],['b',fd(2,10)+'+'+fd(8,100)]],'2,08':[['c','208 centièmes'],['d','2 +'+fd(8,100)]],'20,8':[['e','208 dixièmes'],['f','20 +'+fd(8,10)]],'2,8':[['g','28 dixièmes'],['h','2 +'+fd(8,10)]]};
     const r=h('div',{class:'reserve'}),T=[],B=h('div',{class:'bacs',style:'--n:4'},melange(Object.keys(K)).map(k=>{const t=h('div',{class:'trou'});T.push({el:t,multi:1,bon:x=>K[k].some(q=>q[0]===x)});return h('div',{class:'bac'},h('div',{class:'centre',html:`<img src="img/chalet.webp" alt="" style="height:74px">`}),h('h3',{},k),t);}));
     corps.append(h('div',{},B,h('div',{style:'height:14px'}),r));poser(Object.values(K).flat().map(([id,t])=>({id,html:ab(t),nom:t.replace(/<[^>]+>/g,' ')})),T,r,api,{ko:'Oups ! Certains colis reviennent : ce n’était pas la bonne adresse.'});corps.querySelectorAll('.etiq').forEach(e=>{e.style.fontSize='19px';e.style.padding='4px 10px';});
     api.aide(`<p>Observe cet exemple : 37,254 = 37 + ${fd(2,10)} + ${fd(5,100)} + ${fd(4,1000)}.</p><p>C’est aussi ${fd('37 254','1 000')}, ou 37 254 millièmes.</p>`);}},
   suite('Nous allons compter de dixième en dixième. Quel nombre complète cette suite ?','4,3 &nbsp;4,4 &nbsp;4,5 &nbsp;4,6 &nbsp;4,7 &nbsp;4,8 &nbsp;4,9 &nbsp;…',['5','4,10','5,9'],'5','Après 9 dixièmes, 10 dixièmes font une unité.'),
   etapeNid('d','Mission 2 : les dixièmes','Aide l’écureuil à rejoindre son chalet en comptant de dixième en dixième. Les cases du chemin se touchent.','<p>4,3 &nbsp;4,4 &nbsp;4,5 &nbsp;4,6 &nbsp;4,7 &nbsp;4,8 &nbsp;4,9…</p><p>4,10 ? Oh non : la suite est 5 !</p>'),
   suite('Nous allons compter de centième en centième. Quel nombre complète cette suite ?','4,53 &nbsp;4,54 &nbsp;4,55 &nbsp;4,56 &nbsp;4,57 &nbsp;4,58 &nbsp;4,59 &nbsp;…',['4,6','4,69','5,69','5,59'],'4,6','Pense que 4,60 s’écrit aussi 4,6.'),
   etapeNid('c','Mission 3 : les centièmes','Aide l’écureuil à rejoindre son chalet en comptant de centième en centième. Les cases du chemin se touchent.','<p>4,53 &nbsp;4,54 &nbsp;4,55 &nbsp;4,56 &nbsp;4,57 &nbsp;4,58 &nbsp;4,59…</p><p>puis 4,60, ou 4,6 !</p>'),
   suite('Touche le nombre décimal supérieur le plus proche de :','4,57',['4,56','4,6','5','5,58'],'4,6','Compare 4,57 et 4,60.'),
   etapeNid('o','Mission 4 : l’ordre croissant','Pour avancer, touche la case voisine qui contient le nombre décimal supérieur le plus proche.','<p>4,53 &gt; 4,6 ? Oh non !</p><p>4,53 &lt; 4,60</p>'),
   {t:'La pause chocolat chaud',c:'La tournée est finie ! Chaque skieur te donne un indice pour retrouver sa tasse.',b(corps,api){
     const K=[['8 dizaines','4583,2'],['8 dixièmes','53,82'],['5 centaines','532,42'],['2 unités','32,53'],['4 millièmes','5,384'],['5 centièmes','32,45']],r=h('div',{class:'reserve'}),T=[];
     corps.append(h('div',{},h('div',{class:'bacs',style:'--n:3;gap:10px'},K.map(([i,n])=>{const t=h('span',{class:'trou',style:'min-width:136px'});T.push({el:t,bon:x=>x===n});return h('div',{class:'bac',style:'min-height:0;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font:800 22px var(--titre)',},h('span',{html:indice(i)}),t);})),h('div',{style:'height:16px'}),r));
     poser(K.map(([,n])=>({id:n,html:`<span style="display:flex;gap:7px;align-items:center"><svg width="36" height="34" viewBox="0 0 36 34"><path d="M3 9h23v14a8 8 0 01-8 8h-7a8 8 0 01-8-8z" fill="#e07f22"/><path d="M26 13h3a4.500 4.500 0 010 9h-3" fill="none" stroke="#e07f22" stroke-width="3.500"/><ellipse cx="14.500" cy="9" rx="11.500" ry="4" fill="#5b3218"/><rect x="9" y="5" width="6" height="5" rx="2" fill="#fff"/><rect x="16" y="6" width="5" height="4" rx="2" fill="#fff"/></svg>${n==='4583,2'?'4 583,2':n}</span>`})),T,r,api,{ok:'Un délice ! Chacun a retrouvé sa tasse.'});
     api.aide('<p>Un indice peut convenir à plusieurs nombres : commence par ceux qui n’ont qu’une seule solution.</p>');}},
   {t:'Le dessin caché',c:'Pour finir, un jeu de logique. Noircis les bonnes cases.',b(corps,api){
     const L=[[1,1],[2,2],[3],[2],[2]],K=[[2,2],[4],[1],[2],[2]],G=Array.from({length:5},()=>Array(5).fill(0));
     const g=h('div',{style:'display:grid;grid-template-columns:78px repeat(5,minmax(44px,66px));gap:4px;justify-content:center'});
     const groupes=a=>a.join('').split('0').filter(Boolean).map(x=>x.length).join();
     g.append(h('i'),...K.map(k=>h('div',{class:'centre',style:'font:800 24px/1.1 var(--titre);align-self:end'},k.map(x=>h('div',{},x)))));
     G.forEach((l,i)=>g.append(h('div',{style:'font:800 24px var(--titre);align-self:center;text-align:right;padding-right:10px;letter-spacing:.3em'},L[i].join('')),...l.map((_,j)=>h('button',{'aria-label':`Ligne ${i+1}, colonne ${j+1}`,style:'aspect-ratio:1;border-radius:10px;background:#fffdf6',onclick:e=>{son('tap');G[i][j]^=1;e.currentTarget.style.background=G[i][j]?'#e07f22':'#fffdf6';}}))));
     corps.append(h('div',{class:'deux',style:'grid-template-columns:1fr 1fr'},g,h('div',{class:'note',html:'<p>Les nombres indiquent les groupes de cases noircies qui se suivent.</p><p><b>3</b> : 3 cases qui se suivent.</p><p><b>2 2</b> : un groupe de 2 cases, puis plus loin un autre groupe de 2.</p><p>Deux groupes sont séparés par au moins une case vide.</p>'})));
     api.valider(()=>{const f=L.filter((l,i)=>groupes(G[i])!==l.join()).length+K.filter((k,j)=>groupes(G.map(l=>l[j]))!==k.join()).length;f?api.ko(f===1?'Une ligne ou une colonne ne va pas.':f+' lignes ou colonnes ne vont pas encore.'):api.ok('Bravo, quelle logique !');});}}
  ];
}
