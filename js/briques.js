'use strict';
/* Briques communes aux exercices */
let Cours=null; /* étape active : permet d'arrêter chronos et boucles quand on quitte */
function vueNettoyee(){if(Cours){Cours.vivant=false;Cours=null;}const v=$('#vue');v.innerHTML='';document.querySelectorAll('.perso').forEach(p=>p.remove());return v;}
function perso(nom,cote='d'){document.body.append(h('img',{class:'perso '+cote,src:`img/${nom}.webp`,alt:''}));}

/* Enchaînement d'étapes. etapes: [{t,c,b(corps,api)}]. L'avancement est repris là où l'élève s'est arrêté. */
function atelier({cle,etapes,fin,reprise=true}){
  let i=reprise?Math.min(Etat.etape[cle]||0,etapes.length-1):0;
  function montre(){
    const v=vueNettoyee(),E=etapes[i];
    const moi=Cours={vivant:true};
    const corps=h('div',{class:'corps'}),ret=h('div',{class:'retour',role:'status','aria-live':'polite'}),bt=h('div',{class:'actions',style:'margin:0'});
    const pts=h('div',{class:'points','aria-label':`Étape ${i+1} sur ${etapes.length}`},etapes.map((_,k)=>h('i',{class:k<i?'fait':k===i?'ici':''})));
    const boite=h('section',{class:'panneau atelier'},h('div',{class:'tete'},h('div',{},h('h2',{},E.t),E.c&&h('p',{html:E.c})),etapes.length>1&&pts),corps,h('div',{class:'pied'},ret,bt));
    let gagne=false;
    const api={
      moi,ret,
      dit(t,k=''){ret.className='retour '+k;ret.innerHTML='';if(k)ret.append(ico(k));ret.append(h('span',{html:t}));},
      ko(t='Pas encore… regarde bien et réessaie !'){son('ko');api.dit(t,'ko');boite.classList.remove('secoue');void boite.offsetWidth;boite.classList.add('secoue');},
      boutons(...b){bt.replaceChildren(...b.filter(Boolean));},
      valider(f,t='Valider'){const b=h('button',{class:'btn',onclick:()=>{son('tap');f();}},t);bt.append(b);return b;},
      aide(t){const b=h('button',{class:'btn sec',onclick:()=>{son('tap');dis('Un coup de pouce',h('div',{html:t}));}},'Aide');bt.prepend(b);},
      ok(t='Bravo, c’est juste !',{fete=false}={}){
        if(gagne)return;gagne=true;son(fete||i===etapes.length-1?'bravo':'ok');api.dit(t,'ok');confettis(fete||i===etapes.length-1?170:60);
        const der=i===etapes.length-1;
        const n=h('button',{class:'btn ok',onclick:()=>{son('tap');i++;if(i>=etapes.length){Etat.etape[cle]=0;garde();fin();}else{Etat.etape[cle]=i;garde();montre();}}},der?'Terminer':'Continuer',ico('suite'));
        bt.replaceChildren(n);n.focus({preventScroll:true});
      },
      saute(){i++;Etat.etape[cle]=i;garde();montre();}
    };
    v.append(boite);
    if(i>0)bt.append(h('button',{class:'btn sec','aria-label':'Étape précédente',onclick:()=>{son('tap');i--;montre();}},'Retour'));
    E.b(corps,api);
  }
  montre();
}

/* --- pavé tactile + cases à remplir --- */
const TOUCHES={
  num:'1234567890,'.split(''),
  entier:'1234567890'.split(''),
  angle:'1234567890°'.split(''),
  euro:'1234567890,€'.split(''),
  frac:'1234567890'.split('')
};
function pave(touches,frappe,suivant){
  const num=touches.includes('7');
  return h('div',{class:'pave'+(num?' num':''),style:num?`--col:${Math.ceil((touches.length+1+(suivant?1:0))/2)}`:''},
    [...touches,'⌫'].map(k=>h('button',{type:'button','aria-label':k==='⌫'?'Effacer':k,onclick:()=>{son('tap');frappe(k);}},k)),suivant&&h('button',{type:'button',class:'suite','aria-label':'Case suivante',onclick:()=>{son('tap');suivant();}},'→'));
}
/* cases = [{rep:'3,6' | [..], type:'num'|'angle'|'frac'|'choix'|'lettres', opts, max}] */
class Cases{
  constructor(defs,zonePave,{surFin}={}){
    this.d=defs;this.z=zonePave;this.surFin=surFin;this.i=0;
    this.el=defs.map((d,i)=>h('button',{type:'button',class:'case vide','aria-label':'Réponse '+(i+1),onclick:()=>{son('tap');this.active(i);}}));
    this.v=defs.map(()=>'');
    this.clav=e=>{if(!document.contains(this.el[0])){removeEventListener('keydown',this.clav);return;}if($('#fenetres').lastChild)return;
      const D=this.d[this.i],T=D.type==='lettres'?D.opts:TOUCHES[D.type||'num'];if(!T)return;
      if(e.key==='Backspace'){this.frappe('⌫');e.preventDefault();return;}
      let k=e.key==='.'?',':e.key;if(D.type==='lettres')k=k.toUpperCase();if(T.includes(k)){this.frappe(k);}};
    addEventListener('keydown',this.clav);
  }
  debut(){this.active(0);return this;}
  active(i){
    this.i=i;this.el.forEach((e,k)=>e.classList.toggle('active',k===i));const D=this.d[i];
    if(D.type==='choix')this.z.replaceChildren(h('div',{class:'pave'},D.opts.map(o=>h('button',{type:'button',onclick:()=>{son('tap');this.met(i,o);this.suiv();}},o))));
    else this.z.replaceChildren(pave(D.type==='lettres'?D.opts:TOUCHES[D.type||'num'],k=>this.frappe(k),D.type==='frac'?()=>this.active((this.i+1)%this.d.length):null));
  }
  met(i,t){this.v[i]=t;this.el[i].textContent=t;this.el[i].classList.toggle('vide',!t);this.el[i].classList.remove('faux','juste');}
  frappe(k){const i=this.i,m=this.d[i].max||9;let t=this.v[i];t=k==='⌫'?t.slice(0,-1):t.length<m?t+k:t;this.met(i,t);
    if(this.d[i].type==='lettres'&&t.length===m&&k!=='⌫')this.suiv();}
  suiv(){const n=this.v.findIndex((x,k)=>!x&&k>this.i);if(n>=0)this.active(n);}
  bonne(i){const D=this.d[i],R=[].concat(D.rep);
    return R.some(r=>D.type==='choix'||D.type==='lettres'?String(r)===this.v[i].trim():canon(r)===canon(this.v[i]));}
  verifie(api,{ok,ko}={}){
    const vide=this.v.findIndex(x=>!x);if(vide>=0){this.active(vide);api.dit('Il reste une case à compléter.','ko');son('ko');return false;}
    let f=0,u=false;
    this.el.forEach((e,i)=>{const b=this.bonne(i);e.classList.toggle('juste',b);e.classList.toggle('faux',!b);if(!b){f++;if([].concat(this.d[i].rep).some(r=>/[°€]$/.test(r)&&canon(r).slice(0,-1)===canon(this.v[i])))u=true;}});
    if(f){this.active(this.el.findIndex(e=>e.classList.contains('faux')));api.ko(u?'Presque ! N’oublie pas l’unité.':ko||(f===1?'Une réponse est à revoir.':f+' réponses sont à revoir.'));return false;}
    api.ok(ok);return true;
  }
}
/* phrase avec trous : 'La somme est [0] donc…' */
function phrase(modele,cases){
  return h('div',{class:'phrase'},modele.split(/(\[\d+\])/).map(m=>{const n=m.match(/^\[(\d+)\]$/);return n?cases.el[+n[1]]:h('span',{html:m});}));
}
/* étape type : figure + phrase + pavé */
function etapeCases({t,c,fig,modele,defs,ok,aide,ko}){
  return{t,c,b(corps,api){const z=h('div'),C=new Cases(defs,z);
    corps.append(h('div',{},fig&&h('div',{class:'papier',style:'margin-bottom:10px',html:fig}),phrase(modele,C),z));C.debut();
    if(aide)api.aide(aide);api.valider(()=>C.verifie(api,{ok,ko}));}};
}
/* étape QCM */
function etapeQcm({t,c,haut,opts,rep,ok,ko,ordre=true}){
  return{t,c,b(corps,api){let choisi=null;const L=(ordre?melange(opts):opts);
    const B=L.map(o=>h('button',{onclick:e=>{son('tap');choisi=o;B.forEach(b=>b.className='');e.currentTarget.className='pris';},html:String(o)}));
    corps.append(h('div',{},haut&&h('div',{html:haut}),h('div',{class:'choix'},B)));
    api.valider(()=>{if(choisi==null)return api.dit('Choisis d’abord une réponse.','ko');const k=L.indexOf(choisi);
      if(choisi===rep){B[k].className='juste';api.ok(ok);}else{B[k].className='faux';api.ko(typeof ko==='function'?ko(choisi):ko);}});}};
}
/* étiquettes à glisser (ou toucher l'étiquette puis l'emplacement)
   etiq=[{id,html}] ; trous=[{el, bon:id=>bool, multi}] */
function poser(etiq,trous,reserve,api,{ok,ko,surOk,complet=true,rangs}={}){
  const maison=id=>rangs?rangs(id):reserve,zones=rangs?[...new Set(etiq.map(o=>rangs(o.id)))]:[reserve];
  let prise=null;const E={};
  const libre=()=>{if(prise){prise.classList.remove('pris');prise=null;}};
  const met=(e,cible)=>{
    const tr=trous.find(x=>x.el===cible);
    if(tr&&!tr.multi&&cible.firstElementChild&&cible.firstElementChild!==e)maison(cible.firstElementChild.dataset.id).append(cible.firstElementChild);
    (zones.includes(cible)?maison(e.dataset.id):cible).append(e);trous.forEach(x=>x.el.classList.remove('faux','juste'));son('tap');
  };
  const cibleA=(x,y)=>{for(const n of document.elementsFromPoint(x,y)){const t=trous.find(q=>q.el===n||q.el.contains(n));if(t)return t.el;const r=zones.find(q=>q===n||q.contains(n));if(r)return r;}return null;};
  etiq.forEach(o=>{
    const e=E[o.id]=h('div',{class:'etiq',tabindex:0,role:'button','data-id':o.id,html:o.html??o.id,'aria-label':o.nom});
    let vol=null,dep=null;
    e.addEventListener('pointerdown',ev=>{dep=[ev.clientX,ev.clientY];try{e.setPointerCapture(ev.pointerId);}catch(_){}ev.stopPropagation();});
    e.addEventListener('pointermove',ev=>{if(!dep)return;
      if(!vol&&Math.hypot(ev.clientX-dep[0],ev.clientY-dep[1])>9){vol=e.cloneNode(true);vol.classList.add('vol');vol.style.width=e.offsetWidth+'px';document.body.append(vol);e.style.opacity=.25;libre();}
      if(vol){vol.style.left=ev.clientX+'px';vol.style.top=ev.clientY+'px';const c=cibleA(ev.clientX,ev.clientY);trous.forEach(t=>t.el.classList.toggle('survol',t.el===c));}});
    const lache=ev=>{if(!dep)return;dep=null;trous.forEach(t=>t.el.classList.remove('survol'));
      if(vol){vol.remove();vol=null;e.style.opacity='';const c=ev.type==='pointerup'&&cibleA(ev.clientX,ev.clientY);if(c)met(e,c);}
      else if(ev.type==='pointerup'){const p=trous.find(t=>t.el.contains(e));
        if(prise&&prise!==e&&p){const x=prise;libre();met(x,p.el);}
        else if(prise===e)libre();else{libre();prise=e;e.classList.add('pris');son('tap');}}};
    e.addEventListener('pointerup',lache);e.addEventListener('pointercancel',lache);
    e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();libre();prise=e;e.classList.add('pris');}});
  });
  [...trous.map(t=>t.el),...zones].forEach(z=>z.addEventListener('click',ev=>{if(prise&&!ev.target.closest('.etiq')){const x=prise;libre();met(x,z);}}));
  (rangs?etiq:melange(etiq)).forEach(o=>maison(o.id).append(E[o.id]));
  api.valider(()=>{
    libre();
    if(complet&&(trous.some(t=>!t.multi&&!t.vide&&!t.el.firstElementChild)||(trous.some(t=>t.multi||t.vide)&&reserve.firstElementChild)))return api.dit('Il reste des étiquettes à placer.','ko');
    let f=0;trous.forEach(t=>{const L=[...t.el.children].filter(x=>x.dataset.id),b=L.length&&L.every(x=>t.bon(x.dataset.id));
      if(t.multi)L.forEach(x=>{if(!t.bon(x.dataset.id)){f++;reserve.append(x);}});
      else if(t.vide&&!L.length)return;else{t.el.classList.toggle('juste',!!b);t.el.classList.toggle('faux',!b);if(!b)f++;}});
    if(f)api.ko(ko||(f===1?'Une étiquette est mal placée.':f+' étiquettes sont mal placées.'));else{api.ok(ok);surOk&&surOk();}
  });
  return E;
}

/* --- série chronométrée (calcul mental) ---
   questions=[{q:html,rep:'12',txt,s:secondes,type}] */
function serie({n,titre,fabrique,total}){
  const v=vueNettoyee(),moi=Cours={vivant:true},Q=fabrique();let i=0,juste=0;const bil=[];
  const corps=h('div',{class:'corps'}),pied=h('div',{class:'pied'});
  const cpt=h('div',{class:'pilule',style:'box-shadow:none;background:var(--sapin2)'});
  v.append(h('section',{class:'panneau atelier'},h('div',{class:'tete'},h('div',{},h('h2',{},titre)),cpt),corps,pied));
  (async()=>{
    for(const k of['3','2','1']){if(!moi.vivant)return;son('tap');corps.replaceChildren(h('div',{class:'compte'},k));await attends(calme?300:750);}
    while(i<Q.length&&moi.vivant){await question(Q[i]);i++;}
    if(moi.vivant)bilan();
  })();
  function question(q){return new Promise(fin=>{
    cpt.textContent=`${i+1} / ${Q.length}`;
    const barre=h('i'),z=h('div'),C=new Cases([{rep:q.rep,type:'num',max:14}],z);
    corps.replaceChildren(h('div',{},h('div',{class:'chrono'},barre),h('div',{class:'grand',style:q.long?'font-size:clamp(25px,3.7vw,38px)':'',html:q.q}),h('div',{class:'centre',style:'margin-top:16px'},C.el[0]),z));
    C.el[0].style.cssText='min-width:220px;height:66px;font-size:34px';C.debut();
    const t0=performance.now();let clos=false;
    const a=barre.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:q.s*1000,fill:'forwards'});
    const clavier=e=>{if(e.key==='Enter')clot();};addEventListener('keydown',clavier);
    const go=h('button',{class:'btn',onclick:()=>clot()},'Valider',ico('suite'));
    pied.replaceChildren(h('div',{class:'retour'}),h('button',{class:'btn sec',onclick:()=>clot(true)},'Je passe'),go);
    const id=setInterval(()=>{if(!moi.vivant){clearInterval(id);removeEventListener('keydown',clavier);a.cancel();return;}if(performance.now()-t0>q.s*1000)clot(true);},150);
    async function clot(force){
      if(clos)return;if(!C.v[0]&&!force)return;clos=true;clearInterval(id);removeEventListener('keydown',clavier);a.pause();
      const b=C.v[0]&&C.bonne(0);if(b)juste++;son(b?'ok':'ko');C.el[0].classList.add(b?'juste':'faux');
      bil.push({q,b,v:C.v[0]});
      pied.replaceChildren(h('div',{class:'retour '+(b?'ok':'ko')},ico(b?'ok':'ko'),b?'Juste !':h('span',{html:'La réponse était '+q.rep})));
      await attends(b?550:1500);fin();
    }
  });}
  function bilan(){
    const avant=Etat.score[n];Etat.score[n]=Math.max(avant||0,juste);Etat.fait[n]=true;garde();majBarre();
    son('bravo');if(juste>=Q.length/2)confettis(180);cpt.textContent='Résultat';
    corps.replaceChildren(h('div',{},h('div',{class:'score'},`${juste} / ${Q.length}`),h('p',{class:'centre',style:'font-size:21px;margin-top:8px'},avant!=null&&avant>juste?`Ton meilleur score reste ${avant}.`:juste===Q.length?'Sans-faute, bravo !':juste>=Q.length*.7?'Très belle descente !':'Tu peux recommencer pour améliorer ton score.'),
      h('div',{class:'bilan'},bil.map(x=>h('div',{},ico(x.b?'ok':'ko'),h('span',{html:x.q.txt.replace('#',`<b style="color:var(--ambre)">${x.q.rep}</b>`)}))))));
    pied.replaceChildren(h('div',{class:'retour'}),h('button',{class:'btn sec',onclick:()=>serie({n,titre,fabrique,total})},'Recommencer'),h('button',{class:'btn ok',onclick:()=>va('menu')},'Retour au plan',ico('suite')));
  }
}

/* nombre en lettres (orthographe de 1990) */
function lettres(n){
  const U='zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' '),D={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
  const c=(x,fin)=>{let r=[];const k=Math.floor(x/100),y=x%100;
    if(k){if(k>1)r.push(U[k]);r.push(k>1&&!y&&fin?'cents':'cent');}
    if(y){if(y<20)r.push(U[y]);else{let d=Math.floor(y/10),u=y%10;
      if(d<7){r.push(D[d]);if(u===1)r.push('et');if(u)r.push(U[u]);}
      else if(d===7){r.push('soixante');if(u===1)r.push('et');r.push(U[10+u]);}
      else{const w=y-80;r.push('quatre',w||!fin?'vingt':'vingts');if(w)r.push(U[w]);}}}
    return r;};
  if(n===0)return'zéro';let r=[];const m=Math.floor(n/1000),q=n%1000;
  if(m){if(m>1)r.push(...c(m,false));r.push('mille');}if(q)r.push(...c(q,true));
  return r.join('-');
}
const normLettres=s=>s.toLowerCase().normalize('NFC').replace(/[-‐‑–—\s]+/g,' ').replace(/[.!]/g,'').trim();
