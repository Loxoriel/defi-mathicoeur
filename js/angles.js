'use strict';
/* Piste 3 : l'île aux angles (5 missions, un code secret, un jeu bonus)
   D'après « Les angles » de Jeu Set et Maths, exercices redessinés. */
const CODE=['4','7','2','9','5'];
const ch=t=>`<span style="white-space:nowrap">${t}</span>`;
const chapeau=n=>`<span style="display:inline-block;position:relative;padding-top:.16em"><svg viewBox="0 0 100 20" preserveAspectRatio="none" style="position:absolute;top:-.12em;left:0;width:100%;height:.36em"><path d="M4 18L50 3L96 18" fill="none" stroke="currentColor" stroke-width="5" vector-effect="non-scaling-stroke" style="stroke-width:2.5px"/></svg>${n}</span>`;

function figVocab(S,a,b,m1,m2,coul){ /* S sommet, a et b points des côtés */
  const O=[330,m1===180?235:52],A=pol(...O,190,m2),B=pol(...O,190,m1);
  return svg(660,290,secteur(...O,44,Math.min(m1,m2),Math.max(m1,m2),coul,'#1b2a24',2)+seg(O,A)+seg(O,B)+
    txt(O[0]+(m1===180?14:0),O[1]+(m1===180?34:-18),S,{s:32})+txt(...pol(O[0],O[1]+10,218,m2),a,{s:32})+txt(...pol(O[0],O[1]+10,218,m1),b,{s:32}),'style="max-height:230px"');
}
function etapeVocab(fig,S,cotes,noms,nature,pts,demi){
  return{t:'Le vocabulaire des angles',c:'Glisse les étiquettes au bon endroit.',b(corps,api){
    const T=()=>h('span',{class:'trou'}),t=[T(),T(),T(),T(),T(),T()];
    const fam=(titre,k)=>{const z=h('div',{class:'reserve'});return{z,el:h('div',{class:'famille f-'+k},h('h3',{},titre),z)};};
    const N=fam('Noms de l’angle','noms'),P=fam('Points','points'),D=fam('Demi-droites','demi'),A=fam('Natures','nat');
    corps.append(h('div',{class:'vocab'},N.el,h('div',{class:'milieu'},h('div',{class:'papier',html:fig}),h('div',{class:'enonce'},h('div',{},'Son sommet est ',t[0]),h('div',{},'Ses côtés sont ',t[1],' et ',t[2]),h('div',{},'Son nom est ',t[3],' ou ',t[4]),h('div',{},'Sa nature : c’est un angle ',t[5]))),h('div',{class:'cote'},P.el,D.el,A.el)));
    const deux=(L,k)=>({el:t[k],bon:id=>L.includes(id)&&t[k===1?2:k===2?1:k===3?4:3].firstElementChild?.dataset.id!==id});
    const E=[...pts.map(x=>({id:x})),...noms.map(x=>({id:x,html:chapeau(x),nom:'angle '+x})),...demi.map(x=>({id:x})),{id:'aigu'},{id:'obtus'}];
    poser(E,[{el:t[0],bon:x=>x===S},deux(cotes,1),deux(cotes,2),deux(noms.slice(0,2),3),deux(noms.slice(0,2),4),{el:t[5],bon:x=>x===nature}],P.z,api,{ok:'Parfait ! Le sommet est toujours la lettre du milieu.',rangs:id=>noms.includes(id)?N.z:pts.includes(id)?P.z:demi.includes(id)?D.z:A.z});
  }};
}
/* figure EJSHTAUM */
const inter=(a,b,c,d)=>{const D=(a[0]-b[0])*(c[1]-d[1])-(a[1]-b[1])*(c[0]-d[0]),p=a[0]*b[1]-a[1]*b[0],q=c[0]*d[1]-c[1]*d[0];return[(p*(c[0]-d[0])-(a[0]-b[0])*q)/D,(p*(c[1]-d[1])-(a[1]-b[1])*q)/D];};
const MT=(()=>{const E=[165,85],T=[850,213],J=[55,295],S=[368,358],M=[610,45];const U=inter(E,T,J,M),A=inter(E,T,S,M);
  const k=((A[0]-S[0])*(T[0]-S[0])+(A[1]-S[1])*(T[1]-S[1]))/((T[0]-S[0])**2+(T[1]-S[1])**2);return{E,T,J,S,M,U,A,H:[S[0]+k*(T[0]-S[0]),S[1]+k*(T[1]-S[1])]};})();
const dirA=(o,p)=>(Math.atan2(o[1]-p[1],p[0]-o[0])*180/Math.PI+360)%360;
function arcEntre(P,o,p,r,c){let a=dirA(o,p),b=dirA(o,P);if((b-a+360)%360>180)[a,b]=[b,a];return secteur(...o,r,a,b,'#ffd16688',c||'#e07f22',4);}
function figMaths(arcs){const P=MT;const L=(a,b)=>seg(P[a],P[b],'#2b7a5b',4);
  return svg(900,400,arcs.map(([a,s,b])=>arcEntre(P[a],P[s],P[b],s==='U'?24:32)).join('')+L('E','T')+L('J','M')+L('S','M')+L('S','T')+L('E','J')+L('J','S')+L('A','H')+
    Object.entries({E:[0,-16],J:[-24,8],U:[-6,-20],M:[22,2],A:[24,-12],T:[24,8],H:[10,34],S:[0,36]}).map(([k,[x,y]])=>`<circle cx="${P[k][0]}" cy="${P[k][1]}" r="6" fill="#e07f22"/>`+txt(P[k][0]+x,P[k][1]+y,k,{s:30})).join(''),'style="max-height:300px"');}

/* ----- rapporteur manipulable ----- */
function planche(corps,{vue=[900,460],angle,sommet=[450,360],rot=0,mobile=false,surChange}){
  const D=h('div',{class:'papier'+(mobile?' haut':'')});D.innerHTML=svg(...vue,`<g class="c"></g><g class="b"></g><g class="r"></g>`,'style="max-height:'+(mobile?'54vh':'min(37vh,470px)')+';touch-action:none"');
  const s=$('svg',D),pt=ev=>{const m=s.getScreenCTM().inverse();return[ev.clientX*m.a+m.e,ev.clientY*m.d+m.f];};
  let m=mobile?90:angle;const O=sommet,R=235,rp={x:O[0]+(mobile?0:-150),y:O[1]-(mobile?0:-70),a:mobile?rot:0};
  const dess=()=>{$('.c',s).innerHTML=(mobile?secteur(...O,60,rot,rot+m,'#86d99a99','#1b2a24',2):secteur(...O,46,rot,rot+m,'#ffd166aa','#1b2a24',2))+seg(O,pol(...O,330,rot))+seg(O,pol(...O,330,rot+m));
    $('.b',s).innerHTML=mobile?`<circle cx="${pol(...O,290,rot+m)[0]}" cy="${pol(...O,290,rot+m)[1]}" r="25" fill="#e07f22" stroke="#fff" stroke-width="5" style="cursor:grab"/>`:'';};
  $('.r',s).innerHTML=rapporteur(R)+(mobile?'':`<circle class="po" cx="0" cy="${-R-24}" r="21" fill="#e07f22" stroke="#fff" stroke-width="4"/><path d="M-9 ${-R-24}a9 9 0 1 1 4 8M-11 ${-R-17}l6 1 1-6" fill="none" stroke="#fff" stroke-width="3" pointer-events="none"/>`);
  const place=()=>$('.r',s).setAttribute('transform',`translate(${rp.x} ${rp.y}) rotate(${-rp.a})`);
  dess();place();let act=null,d0;
  s.addEventListener('pointerdown',ev=>{const p=pt(ev);if(ev.target.closest('.b'))act='b';else if(ev.target.classList.contains('po'))act='rot';else if(ev.target.closest('.r')){act='dep';d0=[p[0]-rp.x,p[1]-rp.y];}else return;try{s.setPointerCapture(ev.pointerId);}catch(_){}ev.preventDefault();});
  s.addEventListener('pointermove',ev=>{if(!act)return;const p=pt(ev);
    if(act==='dep'){rp.x=p[0]-d0[0];rp.y=p[1]-d0[1];if(Math.hypot(rp.x-O[0],rp.y-O[1])<16){rp.x=O[0];rp.y=O[1];}}
    if(act==='rot'){let a=Math.atan2(rp.y-p[1],p[0]-rp.x)*180/Math.PI-90;for(const c of[rot,rot+m,rot+180,rot+m-180]){if(Math.abs(((a-c+540)%360)-180)<2.2)a=c;}rp.a=a;}
    if(act==='b'){let a=Math.atan2(O[1]-p[1],p[0]-O[0])*180/Math.PI-rot;a=((a+540)%360)-180;if(a<-90)a=180;m=Math.max(0,Math.min(180,Math.round(a*2)/2));dess();surChange&&surChange(m);}
    place();});
  const fin=()=>{act=null;};s.addEventListener('pointerup',fin);s.addEventListener('pointercancel',fin);
  corps.append(D);return{get m(){return m;}};
}
const etapeMesure=(k,angle,rot)=>({t:`Mesure l’angle (${k} sur 5)`,c:'Fais glisser le rapporteur sur le sommet et tourne-le avec la poignée orange.',b(corps,api){
  const d=h('div');corps.append(d);planche(d,{angle,rot,sommet:[rot>60?560:430,rot<0?230:350]});const z=h('div'),C=new Cases([{rep:angle+'°',type:'angle',max:4}],z);
  C.bonne=()=>/°$/.test(C.v[0])&&Math.abs(parseInt(C.v[0])-angle)<=2;d.append(h('div',{class:'phrase',style:'line-height:1.6;margin-top:8px'},'L’angle mesure ',C.el[0]),z);C.debut();
  api.aide('<p>Place le <b>centre</b> du rapporteur sur le sommet de l’angle, et un « 0 » sur un des côtés.</p><p>Lis ensuite la graduation qui part de ce 0.</p>');
  api.valider(()=>{if(/^\d+$/.test(C.v[0])){C.el[0].classList.add('faux');return api.ko('N’oublie pas l’unité : le degré (°).');}
    if(Math.abs(parseInt(C.v[0])-(180-angle))<=2&&angle!==90)return api.ko(`Tu as lu la mauvaise graduation : cet angle est ${angle<90?'aigu':'obtus'}.`);C.verifie(api,{ok:`Bien mesuré ! L’angle fait ${angle}°.`});});}});
const etapeConstruit=(k,angle,rot)=>({t:`Construis un angle de ${angle}° (${k} sur 5)`,c:'Fais glisser le point orange au bout de la demi-droite. Aide-toi du rapporteur.',b(corps,api){
  const d=h('div');corps.append(d);const P=planche(d,{mobile:true,rot,sommet:[450,rot<0?300:400]});
  api.aide('<p>Le rapporteur est déjà bien placé. Pars du « 0 » qui est sur la demi-droite fixe, puis compte jusqu’à la mesure demandée.</p><p>Vérifie : un angle aigu mesure moins de 90°, un angle obtus plus de 90°.</p>');
  api.valider(()=>{const e=Math.abs(P.m-angle);if(e<=2)api.ok(`Superbe construction de ${angle}° !`);else if(Math.abs(P.m-(180-angle))<=2)api.ko('Attention à la graduation : tu pars du mauvais « 0 ».');else api.ko(P.m<angle?'Ton angle est trop petit.':'Ton angle est trop grand.');});}});

/* ----- labyrinthe à la croix directionnelle ----- */
const etapeLaby={t:'Sors du labyrinthe !',c:'Utilise les flèches pour rejoindre le parasol.',b(corps,api){
  const W=11,H=7,c=46,M=Array.from({length:H},()=>Array.from({length:W},()=>({d:1,b:1,v:0})));
  (function va2(y,x){M[y][x].v=1;for(const[dy,dx]of melange([[0,1],[0,-1],[1,0],[-1,0]])){const Y=y+dy,X=x+dx;if(Y<0||X<0||Y>=H||X>=W||M[Y][X].v)continue;if(dx===1)M[y][x].d=0;if(dx===-1)M[Y][X].d=0;if(dy===1)M[y][x].b=0;if(dy===-1)M[Y][X].b=0;va2(Y,X);}})(0,0);
  let mur=`<path d="M6 6H${W*c+6}V${H*c+6}H6Z`;M.forEach((L,y)=>L.forEach((q,x)=>{const X=x*c+6,Y=y*c+6;if(q.d&&x<W-1)mur+=`M${X+c} ${Y}v${c}`;if(q.b&&y<H-1)mur+=`M${X} ${Y+c}h${c}`;}));
  const g=h('div',{class:'papier haut',style:'background:#f6d28f',html:svg(W*c+12,H*c+12,mur+`" stroke="#7a4a1e" stroke-width="6" stroke-linecap="round" fill="none"/><g transform="translate(${W*c-17} ${H*c-14})"><path d="M0 14V-14" stroke="#7a4a1e" stroke-width="4"/><path d="M-17-10A17 16 0 0117-10Z" fill="#e07f22"/></g><circle class="moi" r="13" cx="${6+c/2}" cy="${6+c/2}" fill="#2b7a5b" stroke="#fff" stroke-width="4" style="transition:cx .1s,cy .1s"/>`)});
  let x=0,y=0,fin=false;const bouge=(dx,dy)=>{if(fin)return;const a=M[y][x];if((dx===1&&a.d)||(dy===1&&a.b)||(dx===-1&&(x===0||M[y][x-1].d))||(dy===-1&&(y===0||M[y-1][x].b))){return;}
    x+=dx;y+=dy;if(x<0||y<0||x>=W||y>=H){x-=dx;y-=dy;return;}son('tap');const m=$('.moi',g);m.setAttribute('cx',x*c+6+c/2);m.setAttribute('cy',y*c+6+c/2);if(x===W-1&&y===H-1){fin=true;api.ok('Te voilà sorti du labyrinthe !');}};
  const fl=(r,dx,dy,n)=>{const b=frag(ICO.suite);b.style.transform=`rotate(${r}deg)`;let id;const stop=()=>clearInterval(id);
    return h('button',{'aria-label':n,onpointerdown:e=>{e.preventDefault();bouge(dx,dy);clearInterval(id);id=setInterval(()=>api.moi.vivant?bouge(dx,dy):stop(),190);},onpointerup:stop,onpointerleave:stop,onpointercancel:stop},b);};
  const cl=e=>{if(!api.moi.vivant){removeEventListener('keydown',cl);return;}const k={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(k){e.preventDefault();bouge(...k);}};addEventListener('keydown',cl);
  corps.append(h('div',{class:'deux'},g,h('div',{class:'dpad'},h('i'),fl(-90,0,-1,'Haut'),h('i'),fl(180,-1,0,'Gauche'),h('i'),fl(0,1,0,'Droite'),h('i'),fl(90,0,1,'Bas'),h('i'))));
  api.boutons(h('button',{class:'btn sec',onclick:()=>api.saute()},'Passer ce jeu'));
}};

/* ----- labyrinthe des rapporteurs ----- */
const NOEUDS={ /* colonne, ligne, demi-droite de base (0 droite, 180 gauche), mesure */
  a:[1,0,180,165],b:[2,0,180,46],c:[3,0,180,111],d:[0,1,0,13],e:[1,1,0,94],f:[2,1,180,152],g:[3,1,180,91],i:[0,2,180,18],j:[1,2,0,54],k:[2,2,180,103]};
const ARETES=[['a','b',165],['b','c',54],['a','e',94],['e','b',106],['b','f',134],['b','g',46],['c','g',111],['d','e',167],['e','f',168],['f','g',91],['d','i',13],['i','e',18],['e','j',86],['j','f',158],['f','k',152],['g','k',89],['i','j',22],['j','k',77],['g','z',90],['k','z',103]];
const CHEMIN=['d','i','e','a','b','g','f','k','z'];
const etapeLabyRap={t:'Le labyrinthe des rapporteurs',c:'À chaque rapporteur, lis la mesure de l’angle, puis suis le chemin qui porte cette mesure.',b(corps,api){
  let pos=0;const XY=k=>k==='z'?[690,590]:[110+NOEUDS[k][0]*205,75+NOEUDS[k][1]*205];
  const dN=(k,R)=>{const[,,b,m]=NOEUDS[k];return rapporteur(R,'#fff')+seg([0,0],[b?-R*1.09:R*1.09,0],'#c2590c',R>100?5:3)+seg([0,0],pol(0,0,R*1.09,b?180-m:m),'#c2590c',R>100?5:3);};
  const g=h('div',{class:'papier haut'}),z=h('div',{class:'papier'}),inf=h('p',{class:'centre',style:'font-size:20px;font-weight:800;margin-top:10px'});
  corps.append(h('div',{class:'deux'},g,h('div',{},z,inf)));
  function dess(){
    const ici=CHEMIN[pos-1];
    let s='';ARETES.forEach(([a,b,v],n)=>{const A=XY(a),B=XY(b),on=ici&&(a===ici||b===ici),fait=CHEMIN.slice(0,pos).some((q,x)=>x&&((q===a&&CHEMIN[x-1]===b)||(q===b&&CHEMIN[x-1]===a)));
      s+=seg(A,B,fait?'#4b9a5f':on?'#e07f22':'#c9cfc4',fait?10:7);});
    s+=Object.keys(NOEUDS).map(k=>{const[x,y]=XY(k),f=CHEMIN.slice(0,pos).includes(k);return`<g transform="translate(${x} ${y})"><circle r="${pos?25:44}" fill="${k===ici?'#e07f22':f?'#86d99a':'#fffdf6'}" stroke="#1b2a24" stroke-width="3" ${pos?'':`data-dep="${k}" style="cursor:pointer"`}/>${pos?'':`<g transform="translate(0 12) scale(.17)" pointer-events="none">${dN(k,200)}</g>`}</g>`;}).join('');
    s+=ARETES.map(([a,b,v],n)=>{const A=XY(a),B=XY(b),q=a==='e'&&b==='b'||a==='i'&&b==='e'||a==='j'&&b==='f'||a==='g'&&b==='k'||a==='b'&&b==='g'?.5:.5,on=ici&&(a===ici||b===ici),x=A[0]+(B[0]-A[0])*q,y=A[1]+(B[1]-A[1])*q;return`<g ${on?`data-ar="${n}" style="cursor:pointer"`:''}><rect x="${x-37}" y="${y-22}" width="74" height="44" rx="14" fill="${on?'#ffd166':'#eef0e6'}" stroke="${on?'#e07f22':'#b9c4b8'}" stroke-width="3"/>${txt(x,y+9,v+'°',{s:25,c:on?'#1b2a24':'#7d8a80'})}</g>`;}).join('');
    if(!pos)s=['a','d','e'].map(k=>seg([110,75],XY(k),'#e07f22',7)).join('')+s;s+=`<rect x="46" y="50" width="128" height="50" rx="16" fill="#2b7a5b"/>`+txt(110,84,'Départ',{s:27,c:'#fff'})+`<rect x="622" y="566" width="136" height="50" rx="16" fill="#2b7a5b"/>`+txt(690,600,'Arrivée',{s:27,c:'#fff'});g.innerHTML=svg(800,630,s,'style="max-height:56vh"');
    if(ici&&ici!=='z'){z.innerHTML=svg(500,275,`<g transform="translate(250 245)">${dN(ici,205)}</g>`);inf.textContent='Quelle est la mesure de cet angle ? Touche le bon chemin.';}
    else if(!pos){z.innerHTML=`<p class="centre" style="font-size:20px;font-weight:800;margin:0 0 6px">Départ : touche le rapporteur qui montre un angle <u>aigu</u>.</p>`+['e','d','a'].map(k=>`<button data-dep="${k}" aria-label="Rapporteur" style="display:block;width:100%;border-top:2px solid #dfe5dc;padding:6px">${svg(420,215,`<g transform="translate(210 190)">${dN(k,165)}</g>`,'style="max-height:15vh"')}</button>`).join('');inf.textContent='';}
  }
  z.parentNode.parentNode.addEventListener('click',e=>{const d=e.target.closest('[data-dep]'),a=e.target.closest('[data-ar]');
    if(d){const k=d.dataset.dep;if(!['a','d','e'].includes(k))return api.dit('Pars d’un des trois rapporteurs reliés au départ.');if(k==='d'){pos=1;son('ok');api.dit('Oui, cet angle est aigu.','ok');dess();}else api.ko('Cet angle est obtus : il mesure plus de 90°.');}
    if(a){const[p,q,v]=ARETES[+a.dataset.ar],ici=CHEMIN[pos-1];if(v===NOEUDS[ici][3]){pos++;son('ok');api.dit(`Oui, ${v}° !`,'ok');dess();if(CHEMIN[pos-1]==='z')api.ok('Tu es arrivé au bout du labyrinthe !');}
      else api.ko(Math.abs(v+NOEUDS[ici][3]-180)<=2?'Attention : tu lis la mauvaise graduation.':'Ce n’est pas la bonne mesure. Regarde encore le rapporteur.');}});
  api.aide('<p>Repère le côté posé sur la ligne du bas : il passe par un « 0 ». Lis l’autre côté sur <b>la même</b> graduation que ce 0.</p>');dess();
}};

/* ----- fusée : estimer un angle ----- */
const etapeFusee={t:'La fusée : estime l’angle',c:'Donne l’angle de tir pour toucher l’étoile. Tu as droit à 6° d’écart.',b(corps,api){
  const L=melange([35,60,115,145,80,20,160,130]).slice(0,5);let k=0;const g=h('div',{class:'papier',style:'background:#20362d'}),z=h('div'),C=new Cases([{rep:'0',type:'entier',max:3}],z),O=[400,300];
  corps.append(h('div',{class:'deux'},g,h('div',{},h('div',{class:'phrase',style:'line-height:1.6'},'Je tire à ',C.el[0],' °'),z)));C.debut();
  const dess=(t,p=0)=>{const E=pol(...O,250,L[k]);let s=`<path d="M60 300H740" stroke="#86d99a" stroke-width="5"/>`+seg(O,[690,300],'#fdf5e4',4)+txt(716,292,'0°',{c:'#fdf5e4'})+txt(84,292,'180°',{c:'#fdf5e4'});
    s+=`<path d="M0-24L7-8 24-7 11 5 15 22 0 12-15 22-11 5-24-7-7-8Z" fill="#ffd166" transform="translate(${E})"/>`;
    if(t!=null){const q=pol(...O,250*p,t);s+=seg(O,q,'#ff9f45',4,'stroke-dasharray="4 12"')+`<g transform="translate(${q}) rotate(${90-t})"><path d="M0-26Q15-8 10 14H-10Q-15-8 0-26" fill="#fdf5e4"/><path d="M-6 14L0 32 6 14Z" fill="#ff9f45"/></g>`;if(p>=1)s+=secteur(...O,60,0,t,null,'#ff9f45',4)+txt(...pol(O[0],O[1]+8,92,t/2),t+'°',{c:'#ffd166'});}
    g.innerHTML=svg(800,330,s);};
  dess();api.dit('Étoile 1 sur 5');
  api.valider(async()=>{if(!C.v[0])return api.dit('Choisis d’abord un angle.','ko');const t=+C.v[0];if(t>180)return api.dit('L’angle doit être compris entre 0° et 180°.','ko');son('glisse');
    if(api.moi.vol)return;api.moi.vol=true;for(let p=0;p<=1;p+=.05){dess(t,p);await attends(20);}dess(t,1);api.moi.vol=false;if(!api.moi.vivant)return;
    if(Math.abs(t-L[k])<=6){const v=L[k];k++;if(k>=5)return api.ok(`Touché ! L’étoile était à ${v}°. Tu as l’œil !`);son('ok');confettis(30);api.dit(`Touché ! Elle était à ${v}°. Étoile ${k+1} sur 5.`,'ok');await attends(1100);if(api.moi.vivant){C.met(0,'');C.active(0);dess();}}
    else{api.ko(t<L[k]?'Trop court : il faut un angle plus grand.':'Trop loin : il faut un angle plus petit.');C.met(0,'');}},'Tirer');
}};

/* ----- figures à main levée ----- */
const main=(a,b,e=4,c='#1b2a24')=>{const n=[a[1]-b[1],b[0]-a[0]],l=Math.hypot(...n)||1,k=6;return`<path d="M${f1(a[0])} ${f1(a[1])}C${f1(a[0]+(b[0]-a[0])/3+n[0]/l*k)} ${f1(a[1]+(b[1]-a[1])/3+n[1]/l*k)} ${f1(a[0]+(b[0]-a[0])*2/3-n[0]/l*k)} ${f1(a[1]+(b[1]-a[1])*2/3-n[1]/l*k)} ${f1(b[0])} ${f1(b[1])}" stroke="${c}" stroke-width="${e}" fill="none" stroke-linecap="round"/>`;};
function eventail(noms,O,angles,vals,{w=640,ht=250,codes=[]}={}){ /* angles = directions tracées ; vals = textes entre deux */
  const R=158;let s=angles.map((a,i)=>main(O,pol(...O,R+(a===0||a===180?92:0),a))+txt(...pol(O[0],O[1]+9,R+(a===0||a===180?120:28),a),noms[i],{s:28})).join('');
  vals.forEach((v,i)=>{const a=angles[i],b=angles[i+1],r=54+(i%2)*14;s+=secteur(...O,r,Math.min(a,b),Math.max(a,b),null,'#e07f22',3)+txt(...pol(O[0],O[1]+8,r+36,(a+b)/2),v,{s:23});if(codes[i]){const m=(a+b)/2;s+=seg(pol(...O,r-8,m),pol(...O,r+8,m),'#e07f22',4);}});
  return svg(w,ht,s+txt(O[0],O[1]+34,noms[angles.length],{s:28}),'style="max-height:240px"');
}
const fZ=()=>eventail(['u','t','x','y','z','O'],[320,205],[0,45,68,132,180],['45°','20°','50°','45°'],{codes:[1,0,0,1]});
const fJ=()=>{const O=[320,190];return svg(640,250,main(O,[80,128])+main(O,[570,168])+main(O,pol(...O,150,58))+secteur(...O,52,5,58,null,'#e07f22',3)+secteur(...O,66,58,165,null,'#e07f22',3)+txt(405,148,'57°')+txt(262,108,'123°')+txt(70,112,'J')+txt(584,150,'L')+txt(412,58,'M')+txt(320,228,'K'));};
const fF=()=>{const O=[320,60];return svg(640,250,main([70,60],[570,60])+main(O,[190,190])+main(O,[450,190])+secteur(...O,72,180,225,null,'#e07f22',3)+secteur(...O,72,315,360,null,'#e07f22',3)+seg(pol(...O,64,202),pol(...O,80,202),'#e07f22')+seg(pol(...O,64,338),pol(...O,80,338),'#e07f22')+`<path d="M302 78l18 18 18-18" fill="none" stroke="#e07f22" stroke-width="3"/>`+txt(446,112,'44,5°')+txt(90,44,'F')+txt(320,44,'I')+txt(550,44,'L')+txt(172,214,'T')+txt(470,214,'S'));};

const figEv=()=>{const O=[300,250];let s='';for(let a=0;a<180;a+=10){const p=pol(...O,190,a),q=pol(...O,190,a+10),m=pol(...O,216,a+5);s+=`<path d="M${O}L${p}Q${m} ${q}Z" fill="${a<60?'#86d99a':'#f7a8c4'}" stroke="#1b2a24" stroke-width="2"/>`;}
  const nm={A:20,B:45,C:60,D:120,E:150};s+=seg([60,250],[540,250]);Object.entries(nm).forEach(([k,a])=>{s+=seg(O,pol(...O,235,a),'#c2590c',5)+txt(...pol(O[0],O[1]+9,258,a),k,{s:28,c:'#8a3d05'});});
  return svg(600,290,s+txt(556,258,'x')+txt(44,258,'y')+txt(300,280,'O'),'style="max-height:270px"');};

const MISSIONS=[
 {nom:'Vocabulaire',etapes:()=>[
  etapeVocab(figVocab('B','A','C',180,57,'#f7a8c4'),'B',['[BA)','[BC)'],['ABC','CBA','BAC','ACB','CAB'],'obtus',['A','B','C'],['[AB)','[BC)','[BA)','[CB)','[CA)','[AC)']),
  etapeVocab(figVocab('V','w','u',217,262,'#f7a8c4'),'V',['[Vu)','[Vw)'],['uVw','wVu','Vuw','uwV'],'aigu',['u','V','w'],['[Vu)','[uV)','[Vw)','[wV)','[uw)','[wu)']),
  {t:'Nomme l’angle codé',c:'Pour chaque figure, touche le nom de l’angle marqué.',b(corps,api){
    const F=[[['E','F','G','H'],['EGF','HEG','GEF'],'EGF'],[['R','S','O','E'],['ROE','RSO','SRO'],'ROE'],[['A','B','C','D'],['BOC','ABO','AOB'],'BOC'],[['L','M','T','E'],['SUT','MLT','LSU'],'SUT']];
    const D=[()=>{const E=[30,90],F=[95,25],H=[190,150],G=inter(E,[230,92],F,H);return arcEntre(E,G,F,24)+[[E,F],[F,H],[H,E],[E,G]].map(q=>seg(...q,undefined,3)).join('')+txt(16,98,'E')+txt(104,20,'F')+txt(G[0]+18,G[1]-4,'G')+txt(208,160,'H');},
     ()=>{const R=[40,30],S=[210,30],O=[210,140],E=[40,140];return arcEntre(R,O,E,34)+[[R,S],[S,O],[O,E],[E,R],[R,O]].map(q=>seg(...q,undefined,3)).join('')+txt(24,30,'R')+txt(226,30,'S')+txt(226,152,'O')+txt(24,152,'E');},
     ()=>{const A=[60,30],B=[170,36],C=[215,150],E=[30,125],O=inter(A,C,B,E);return arcEntre(B,O,C,22)+[[A,B],[B,C],[C,E],[E,A],[A,C],[B,E]].map(q=>seg(...q,undefined,3)).join('')+txt(48,28,'A')+txt(184,30,'B')+txt(230,160,'C')+txt(16,138,'D')+txt(O[0]-4,O[1]+30,'O');},
     ()=>{const L=[80,30],M=[190,20],R=[20,130],E=[215,98],O=[95,175],T=inter(L,E,M,O),S=inter(L,O,R,E),U=inter(M,O,R,E);return arcEntre(S,U,T,20)+[[L,M],[L,E],[L,R],[L,O],[M,O],[R,E],[R,O]].map(q=>seg(...q,undefined,3)).join('')+txt(66,28,'L')+txt(206,22,'M')+txt(8,142,'R')+txt(230,108,'E')+txt(82,186,'O',{a:'end'})+txt(T[0]+16,T[1]-4,'T')+txt(S[0]-12,S[1]-7,'S',{s:22})+txt(U[0]+13,U[1]+20,'U',{s:22});}];
    const R=[null,null,null,null];
    corps.append(h('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px'},F.map((f,i)=>{const B=melange(f[1]).map(n=>h('button',{style:'min-width:0;padding:4px 12px;min-height:54px;font-size:22px',onclick:e=>{son('tap');R[i]=n;B.forEach(b=>b.className='');e.currentTarget.className='pris';},html:chapeau(n),'aria-label':n,'data-n':n}));
      return h('div',{class:'q'},h('div',{class:'papier',html:svg(245,195,D[i]())}),h('div',{class:'choix',style:'gap:8px;margin-top:9px'},B));})));
    api.valider(()=>{if(R.includes(null))return api.dit('Il reste une figure sans réponse.','ko');let n=0;F.forEach((f,i)=>{const ok=R[i]===f[2];if(!ok)n++;corps.querySelectorAll('.q')[i].querySelectorAll('button').forEach(b=>{if(b.dataset.n===R[i])b.className=ok?'juste':'faux';});});
      n?api.ko(n===1?'Un angle est mal nommé. Le sommet est la lettre du milieu.':n+' angles sont mal nommés. Le sommet est la lettre du milieu.'):api.ok();});}},
  (()=>{const A=[50,235],B=[300,110],E=[395,221],g=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];const C=g(A,B,1.5),D=g(A,E,1.5);
   const cer=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="14" fill="#fffdf6" stroke="#8a3d05" stroke-width="2.5"/>`+txt(x,y+7,n,{s:20,c:'#8a3d05'});
   const fig=svg(700,285,arcEntre(B,A,E,62)+arcEntre(C,B,E,34)+arcEntre(B,E,D,34)+seg(A,g(A,B,1.7))+seg(A,g(A,E,1.75))+seg(g(B,E,-.45),g(B,E,1.45))+txt(36,245,'A')+txt(302,84,'B')+txt(C[0]-8,C[1]-14,'C')+txt(388,257,'E',{a:'end'})+txt(D[0],D[1]+34,'D')+cer(134,215,1)+cer(362,121,2)+cer(425,165,3),'style="max-height:210px"');
   const N=(...r)=>({type:'lettres',opts:['A','B','C','D','E'],max:3,rep:r}),So=r=>({type:'lettres',opts:['A','B','C','D','E'],max:1,rep:r}),Na=r=>({type:'choix',opts:['aigu','droit','obtus'],rep:r});
   return{t:'Complète le tableau',c:'Observe les angles codés 1, 2 et 3.',b(corps,api){const z=h('div'),C=new Cases([So('A'),N('BAE','EAB','BAD','DAB','EAC','CAE','DAC','CAD'),Na('aigu'),So('B'),N('CBE','EBC'),Na('aigu'),So('E'),N('BED','DEB'),Na('obtus')],z);
    corps.append(h('div',{},h('div',{class:'papier',html:fig}),h('table',{style:'margin:10px auto;border-spacing:10px 2px;font-weight:800;text-align:center'},h('tr',{},['','Sommet','Nom','Nature'].map(x=>h('th',{},x))),[0,1,2].map(i=>h('tr',{},h('td',{},'Angle '+(i+1)),[0,1,2].map(j=>h('td',{},C.el[i*3+j]))))),z));C.debut();api.valider(()=>C.verifie(api));}};})()
 ]},
 {nom:'Angles particuliers',etapes:()=>[
  {t:'Aigu ou obtus ?',c:'Range chaque angle dans la bonne piscine.',b(corps,api){
    const D=[[42,1],[45,1],[72,0],[135,1],[27,0],[128,0],[130,1],[143,0],[48,0]],r=h('div',{class:'reserve'}),a=h('div',{class:'trou'}),o=h('div',{class:'trou'});
    corps.append(h('div',{},h('div',{class:'bacs'},h('div',{class:'bac'},h('h3',{},'Angles aigus'),a),h('div',{class:'bac'},h('h3',{},'Angles obtus'),o)),h('div',{style:'height:12px'}),r));
    poser(D.map(([m,e],i)=>({id:m+'-'+i,html:figAngle(m,i%2?0:m>90?0:pioche([0,20,60]),{w:112,ht:76,L:56,coul:pioche(['#ffd166','#86d99a','#f7a8c4','#b79bff'])}),nom:'Angle '+(i+1)})),[{el:a,multi:1,bon:x=>parseInt(x)<90},{el:o,multi:1,bon:x=>parseInt(x)>90}],r,api,{ko:'Certains angles sont revenus : compare-les à l’angle droit.',ok:'Oui ! Aigu : moins de 90°. Obtus : entre 90° et 180°.'});
    corps.querySelectorAll('.etiq').forEach(e=>e.style.padding='2px 6px');}},
  {t:'Du plus petit au plus grand',c:'Range les angles dans l’ordre croissant.',b(corps,api){
    const V=[20,42,60,90,114,148],r=h('div',{class:'reserve'}),T=V.map(()=>h('div',{class:'trou',style:'min-width:134px;min-height:104px;margin:0'}));
    corps.append(h('div',{},h('div',{style:'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font:800 30px var(--titre)'},T.map((t,i)=>[i?h('span',{},'<'):null,t])),h('div',{style:'height:18px'}),r));
    poser(V.map((m,i)=>({id:String(m),nom:'Angle',html:figAngle(m,[0,15,97,8,44,0][i],{w:116,ht:84,L:58,coul:['#86d99a','#f7a8c4','#a5e3e0','#ff9f45','#b79bff','#ffd166'][i]})})),V.map((m,i)=>({el:T[i],bon:x=>+x===m})),r,api);corps.querySelectorAll('.etiq').forEach(e=>e.style.padding='4px');}},
  {t:'Quelle est la nature de ces angles ?',c:'Observe les angles codés sur la figure et glisse chaque nom au bon endroit.',b(corps,api){
    const K={'angle droit':['AHT'],'angle plat':['MUJ'],'angle aigu':['UMA','UJS'],'angle obtus':['JST','JEU']},r=h('div',{class:'reserve'}),T=[];
    corps.append(h('div',{},h('div',{class:'papier',html:figMaths([['A','H','T'],['M','U','J'],['U','M','A'],['U','J','S'],['J','S','T'],['J','E','U']])}),h('div',{class:'bacs',style:'--n:4;margin-top:10px'},Object.keys(K).map(k=>{const t=h('div',{class:'trou',style:'min-height:76px'});T.push({el:t,multi:1,bon:x=>K[k].includes(x)});return h('div',{class:'bac',style:'min-height:0;padding:8px'},h('h3',{style:'font-size:19px;margin-bottom:5px'},k),t);})),h('div',{style:'height:10px'}),r));
    poser(Object.values(K).flat().map(x=>({id:x,html:chapeau(x),nom:'angle '+x})),T,r,api);}},
  etapeLaby]},
 {nom:'Mesurer',etapes:()=>[
  etapeCases({t:'L’éventail',c:'Chaque pli mesure 10° (le trait orange B est au milieu d’un pli). Trouve la mesure de chaque angle, sans oublier l’unité.',fig:figEv(),
    modele:['A','B','C','D','E'].map((k,i)=>`${ch(chapeau('xO'+k)+' = ['+i+']').replace(/<\/?span style="white-space:nowrap">/g,'')}`).join(' &nbsp; '),defs:['20°','45°','60°','120°','150°'].map(r=>({rep:r,type:'angle',max:4}))}),
  {t:'Choisis la bonne mesure',c:'Pour chaque angle, touche la mesure qui convient.',b(corps,api){
    const Q=[[20,0,[20,60,160]],[148,0,[32,148,98]],[42,15,[42,78,138]],[50,100,[20,50,130]],[108,44,[72,108,152]]],R=Q.map(()=>null);
    corps.append(h('div',{style:'display:grid;gap:9px'},Q.map(([m,r,o],i)=>{const B=o.map(v=>h('button',{'data-v':v,style:'min-width:112px;min-height:58px',onclick:e=>{son('tap');R[i]=v;B.forEach(b=>b.className='');e.currentTarget.className='pris';}},v+'°'));
      return h('div',{class:'q',style:'display:flex;gap:18px;justify-content:center;align-items:center'},h('div',{class:'papier',style:'padding:2px 10px',html:figAngle(m,r,{w:150,ht:78,L:68,coul:'#ffd166'})}),h('div',{class:'choix',style:'margin:0;flex-wrap:nowrap'},B));})));
    api.aide('<p>Demande-toi d’abord : l’angle est-il aigu ou obtus ? Cela élimine déjà des réponses.</p>');
    api.valider(()=>{if(R.includes(null))return api.dit('Il reste un angle sans réponse.','ko');let n=0;corps.querySelectorAll('.q').forEach((q,i)=>q.querySelectorAll('button').forEach(b=>{if(+b.dataset.v===R[i]){const k=R[i]===Q[i][0];b.className=k?'juste':'faux';if(!k)n++;}}));n?api.ko(n===1?'Une mesure est à revoir.':n+' mesures sont à revoir.'):api.ok();});}},
  {t:'Place les mesures sur la figure',c:'Glisse chaque étiquette près du bon angle.',b(corps,api){
    const K={E:['106°',12,41],U:['180°',44,45],M:['26°',74,17],A:['65°',70,47],J:['38°',19,64],S:['155°',42,71],H:['90°',68,88]},b=h('div',{class:'papier haut',style:'position:relative;padding:0!important;max-width:min(900px,116vh);margin:auto',html:figMaths([['J','E','U'],['J','U','A'],['U','M','A'],['T','A','H'],['U','J','S'],['J','S','H'],['A','H','T']]).replace('style="max-height:300px"','')}),r=h('div',{class:'reserve',style:'margin-top:12px'});
    const T=Object.values(K).map(([v,x,y])=>{const t=h('span',{class:'trou',style:`position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);min-width:84px;min-height:50px;margin:0;background:#fffdf6cc;border-color:#8a3d05`});b.append(t);return{el:t,bon:q=>q===v};});
    corps.append(h('div',{},b,r));poser(Object.values(K).map(k=>({id:k[0]})),T,r,api);corps.querySelectorAll('.etiq').forEach(e=>{e.style.minWidth='76px';e.style.minHeight='46px';e.style.padding='0 8px';});}},
  etapeCases({t:'Lis le rapporteur',c:'Trouve la valeur de chaque angle. N’oublie pas l’unité !',fig:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${[[180,77],[0,104]].map(([b,m])=>svg(500,275,`<g transform="translate(250 240)">${rapporteur(205)}${secteur(0,0,40,b?180-m:0,b?180:m,'#ffd166aa','#1b2a24',2)}${seg([0,0],[b?-240:240,0])}${seg([0,0],pol(0,0,238,b?180-m:m))}</g>`)).join('')}</div>`,modele:'à gauche : [0] &nbsp;&nbsp; à droite : [1]',defs:[{rep:'77°',type:'angle',max:4},{rep:'104°',type:'angle',max:4}],aide:'<p>Un des côtés est sur la ligne du bas, sur un « 0 ». Suis la graduation de <b>ce</b> 0 jusqu’à l’autre côté.</p>'}),
  ...[[50,0],[125,0],[72,25],[148,-20],[35,60]].map(([m,r],i)=>etapeMesure(i+1,m,r)),
  etapeLabyRap]},
 {nom:'Construire',etapes:()=>[...[[40,0],[110,0],[75,0],[152,0],[63,20]].map(([m,r],i)=>etapeConstruit(i+1,m,r)),etapeFusee]},
 {nom:'Calculer',etapes:()=>[
  etapeCases({t:'Trouve la valeur par le calcul',c:chapeau('xOz')+' est l’angle orange. N’oublie pas l’unité !',
   fig:`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[
    svg(300,200,secteur(70,160,52,58,90,'#ff9f4566')+secteur(70,160,64,0,58,null,'#1b2a24',2)+`<path d="M70 142h18v18" fill="none" stroke="#1b2a24" stroke-width="2"/>`+seg([70,160],[70,30])+seg([70,160],pol(70,160,150,58))+seg([70,160],[260,160])+txt(152,136,'58°')+txt(54,40,'z')+txt(168,38,'x')+txt(276,166,'y')+txt(56,180,'O')),
    svg(300,200,secteur(150,160,46,103,180,'#ff9f4566')+secteur(150,160,56,0,103,null,'#1b2a24',2)+seg([20,160],[280,160])+seg([150,160],pol(150,160,140,103))+txt(212,114,'103°')+txt(18,188,'z')+txt(104,32,'x')+txt(282,188,'y')+txt(150,190,'O')),
    svg(300,200,secteur(150,100,50,157.5,202.5,'#ff9f4566')+secteur(150,100,50,-22.5,22.5,null,'#1b2a24',2)+seg(pol(150,100,130,157.5),pol(150,100,130,-22.5))+seg(pol(150,100,130,202.5),pol(150,100,130,22.5))+txt(226,109,'45°')+txt(18,46,'x')+txt(18,172,'z')+txt(284,46,'u')+txt(284,172,'v')+txt(150,140,'O'))].join('')}</div>`,
   modele:['32','77','45'].map((_,i)=>chapeau('xOz')+` = [${i}]`).join(' &nbsp;&nbsp; '),defs:['32°','77°','45°'].map(r=>({rep:r,type:'angle',max:4})),
   aide:'<p>Un angle droit mesure 90°. Un angle plat mesure 180°.</p><p>Quand deux droites se croisent, les angles face à face ont la même mesure.</p>'}),
  etapeCases({t:'Des points alignés ?',c:'La figure est faite à main levée : seules les données comptent !',fig:eventail(['B','t','z','y','A','O'],[320,205],[0,45,65,135,180],['45°','20°','70°','45°']),
   modele:'La somme des 4 angles est [0], donc les points A, O et B [1].',defs:[{rep:'180°',type:'angle',max:4},{type:'choix',opts:['sont alignés','ne sont pas alignés'],rep:'sont alignés'}]}),
  etapeCases({t:'Trouve la valeur de chaque angle',c:'Ce sont des figures à main levée : seules les données comptent, pas ce que l’on voit !',fig:`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${fZ()+fJ()+fF()}</div>`,
   modele:`${chapeau('zOu')} = [0] &nbsp; ${chapeau('JKL')} = [1] &nbsp; ${chapeau('FIL')} = [2]`,defs:['160°','180°','179°'].map(r=>({rep:r,type:'angle',max:4})),aide:'<p>Additionne les angles. Deux angles qui portent le même codage ont la même mesure, et le petit carré indique un angle droit.</p>'}),
  {t:'Les trois points sont-ils alignés ?',c:'Élimine la ou les figures où les 3 points ne sont pas alignés.',b(corps,api){
    const F=[[fZ(),'z, O, u',0,'45 + 50 + 20 + 45 = 160, et non 180.'],[fJ(),'J, K, L',1,'123 + 57 = 180 : ces points sont bien alignés, garde cette figure.'],[fF(),'F, I, L',0,'44,5 + 90 + 44,5 = 179, et non 180.']];const S=[0,0,0];
    corps.append(h('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:14px'},F.map((f,i)=>h('button',{class:'papier',style:'transition:.2s','aria-pressed':'false',onclick:e=>{son('tap');S[i]^=1;const b=e.currentTarget;b.setAttribute('aria-pressed',!!S[i]);b.style.opacity=S[i]?.35:1;b.lastChild.textContent=S[i]?'Éliminée':f[1];}},h('div',{html:f[0]}),h('b',{style:'font-size:22px'},f[1])))));
    api.valider(()=>{const k=F.findIndex((f,i)=>S[i]===f[2]);if(k<0)api.ok('Exact : 160° et 179° ne font pas un angle plat.');else api.ko(F[k][2]?F[k][3]:'Une figure à éliminer est encore là. Fais les additions !');});}},
  etapeCases({t:'Un dernier calcul',c:'A, B et C sont alignés. Figure à main levée.',fig:(()=>{const O=[320,215],A=[70,215],C=[570,215],F=pol(...O,180,140),E=pol(...O,178,85),D=pol(...O,180,50);return svg(640,250,main(A,C)+main(O,F)+main(O,E)+main(O,D)+main(A,F)+main(F,E)+main(E,D)+main(D,C)+secteur(...O,56,140,180,null,'#e07f22',3)+secteur(...O,68,85,140,null,'#e07f22',3)+secteur(...O,56,50,85,null,'#e07f22',3)+secteur(...O,68,0,50,null,'#e07f22',3)+txt(224,196,'40°')+txt(274,122,'55°')+txt(362,130,'?')+txt(418,184,'50°')+txt(54,222,'A')+txt(320,246,'B')+txt(588,222,'C')+txt(F[0]-18,F[1]-4,'F')+txt(E[0]+2,E[1]-10,'E')+txt(D[0]+18,D[1]-2,'D'),'style="max-height:240px"');})(),
   modele:`L’angle ${chapeau('ABC')} mesure [0], donc l’angle ${chapeau('EBD')} mesure [1].`,defs:[{rep:'180°',type:'angle',max:4},{rep:'35°',type:'angle',max:4}]})
 ]}
];

/* ----- écran de l'île ----- */
function vueIle(){
  const v=vueNettoyee();scene(DECOR.ile);Neige(false);const F=Etat.rep.ile=Etat.rep.ile||[0,0,0,0,0],tout=F.every(Boolean);
  v.append(h('section',{class:'panneau recit centre',style:'width:min(860px,100%)'},h('h1',{},'L’île aux angles'),h('p',{},tout?'Toutes tes missions sont réussies. Ouvre le cadenas pour rentrer skier !':'Réussis les 5 missions. Chacune te donne un chiffre du code secret pour rentrer skier avec tes amis.'),
    h('div',{class:'plan'},MISSIONS.map((m,i)=>h('button',{onclick:()=>{son('tap');lanceMission(i);}},h('span',{class:'num',style:'background:#b0560a'},i+1),h('span',{},m.nom,F[i]?h('small',{},'Chiffre gagné : '+CODE[i]):Etat.etape['ile'+i]?h('small',{},'En cours'):null),F[i]?h('span',{class:'coche'},ico('ok')):null)),
      h('button',{onclick:()=>{son('tap');puzzleIle();}},h('span',{class:'num',style:'background:#2b7a5b'},'?'),h('span',{},'Puzzle de l’île',h('small',{},'Pour s’échauffer')))),
    h('div',{class:'actions'},h('button',{class:'btn'+(tout?' ok':''),disabled:!tout,onclick:cadenas},ico('cadenas'),'Ouvrir le cadenas'),fini(3)&&h('button',{class:'btn sec',onclick:dobble},'Rejouer au jeu des paires'))));
}
function lanceMission(i){atelier({cle:'ile'+i,etapes:MISSIONS[i].etapes(),fin(){Etat.rep.ile[i]=1;garde();vueIle();fenetre(h('div',{class:'centre'},h('h2',{},`Mission ${i+1} réussie !`),h('p',{},'Voici un chiffre du code secret :'),h('div',{class:'score'},CODE[i])));son('bravo');confettis();}});}
function cadenas(){
  const v=vueNettoyee();const z=h('div'),C=new Cases(CODE.map(c=>({rep:c,type:'entier',max:1})),z);const f0=C.frappe.bind(C);C.frappe=k=>{f0(k);if(k!=='⌫')C.suiv();};
  const m=h('p',{class:'centre',role:'status',style:'min-height:1.5em;font-weight:800'},'Entre les 5 chiffres, dans l’ordre des missions.');
  v.append(h('section',{class:'panneau recit centre'},h('h1',{class:'centre'},'Le cadenas'),m,h('div',{class:'centre'},C.el),z,h('div',{class:'actions',style:'justify-content:center'},h('button',{class:'btn sec',onclick:vueIle},'Retour'),h('button',{class:'btn',onclick:()=>{const t=C.v.join('');if(t===CODE.join('')){Etat.fait[3]=true;garde();majBarre();son('bravo');confettis(200);v.innerHTML='';
    v.append(h('section',{class:'panneau recit centre'},h('h1',{},'Mission accomplie !'),h('p',{},'Le cadenas s’ouvre : tu peux rejoindre tes amis sur les pistes. La piste 3 est validée !'),h('p',{},'Encore un peu de temps ? Joue au jeu des paires.'),h('div',{class:'actions'},h('button',{class:'btn ok',onclick:()=>vol(true,()=>va('menu'))},'Rentrer en avion',ico('suite')),h('button',{class:'btn sec',onclick:dobble},'Jeu des paires'))));
    }else{son('ko');m.textContent='Oh non, ce n’est pas le bon code…';C.v.forEach((_,i)=>C.met(i,''));C.active(0);}}},'Ouvrir'))));C.debut();
}
function puzzleIle(){
  atelier({cle:'puz',reprise:false,etapes:[{t:'Reconstitue l’île',c:'Touche deux morceaux pour les échanger.',b(corps,api){
    let O=melange([0,1,2,3,4,5,6,7,8]);while(O.every((x,i)=>x===i))O=melange(O);let s=null;const g=h('div',{style:'display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:min(690px,78vh);margin:auto'});corps.append(g);
    const d=()=>{const ok=O.every((x,i)=>x===i);g.style.gap=ok?'0':'4px';g.replaceChildren(...O.map((x,i)=>h('button',{'aria-label':'Morceau '+(i+1),style:`line-height:0;border-radius:${ok?0:10}px;overflow:hidden;outline:${s===i?'5px solid #ff9f45':'none'};outline-offset:-5px`,onclick:()=>{if(ok)return;son('tap');if(s==null)s=i;else{[O[s],O[i]]=[O[i],O[s]];s=null;}d();},html:`<svg viewBox="${x%3*400} ${Math.floor(x/3)*267} 400 267" style="width:100%;pointer-events:none">${DECOR.ile}</svg>`})));if(ok)api.ok('L’île est entière !');};d();
  }}],fin:vueIle});
}
function dobble(){
  const S=['⛷️','🏂','❄️','⛄','🏔️','🎿','🛷','🧣','🧤','🌴','🐚','⛱️','🐠','🦀','🐢','🥥','🍍','⛵','🐬','🌞'];
  atelier({cle:'dob',reprise:false,etapes:[{t:'Le jeu des paires',c:'Touche la seule image qui apparaît dans les deux bulles. 5 manches, 2 vies, 2 minutes !',b(corps,api){
    let m=1,vies=2,t=120;const g=h('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:820px'});corps.append(g);
    const inf=()=>api.dit(`Manche ${m} sur 5 · ${vies} vie${vies>1?'s':''} · ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`);
    const perd=x=>{clearInterval(id);g.replaceChildren(h('p',{class:'grand',style:'grid-column:1/3'},x));api.boutons(h('button',{class:'btn',onclick:dobble},'Recommencer'),h('button',{class:'btn sec',onclick:vueIle},'Quitter'));};
    const man=()=>{const k=melange(S),c=k[0],A=melange([c,...k.slice(1,8)]),B=melange([c,...k.slice(8,15)]);
      g.replaceChildren(...[A,B].map(L=>h('div',{style:'aspect-ratio:1;border-radius:50%;background:#fffdf6;position:relative'},L.map((x,i)=>{const p=i?pol(50,50,33,i*360/7+alea(-6,6)):[50,50];return h('button',{style:`position:absolute;left:${p[0]}%;top:${p[1]}%;width:80px;height:80px;margin:-40px;font-size:${alea(38,60)}px;line-height:80px;transform:rotate(${alea(-40,40)}deg)`,onclick:()=>{if(x===c){son('ok');m++;if(m>5){clearInterval(id);api.ok('Quel œil ! Tu as terminé le jeu.');}else{man();inf();}}else{son('ko');vies--;vies?inf():perd('Plus de vies… Recommence !');}}},x);}))));};
    const id=setInterval(()=>{if(!api.moi.vivant)return clearInterval(id);t--;inf();if(t<=0)perd('Temps écoulé !');},1000);man();inf();
  }}],fin:vueIle});
}
