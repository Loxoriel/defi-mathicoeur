'use strict';
/* Figures géométriques (SVG) et décors dessinés */
const rad=d=>d*Math.PI/180;
const pol=(x,y,r,d)=>[x+r*Math.cos(rad(d)),y-r*Math.sin(rad(d))];
const f1=n=>+n.toFixed(2);
/* secteur de l'angle d1 à d2 (sens direct) */
function secteur(x,y,r,d1,d2,plein,trait='#e07f22',ep=4){
  const a=pol(x,y,r,d1),b=pol(x,y,r,d2),g=((d2-d1+360)%360)>180?1:0;
  return(plein?`<path d="M${f1(x)} ${f1(y)}L${f1(a[0])} ${f1(a[1])}A${r} ${r} 0 ${g} 0 ${f1(b[0])} ${f1(b[1])}Z" fill="${plein}"/>`:'')+
  `<path d="M${f1(a[0])} ${f1(a[1])}A${r} ${r} 0 ${g} 0 ${f1(b[0])} ${f1(b[1])}" fill="none" stroke="${trait}" stroke-width="${ep}"/>`;
}
const seg=(a,b,c='#1b2a24',e=4,x='')=>`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="${c}" stroke-width="${e}" stroke-linecap="round" fill="none" ${x}/>`;
const txt=(x,y,t,o={})=>`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.a||'middle'}" font-size="${o.s||26}" fill="${o.c||'#1b2a24'}" ${o.x||''}>${t}</text>`;
const svg=(w,ht,c,o='')=>`<svg class="fig" viewBox="0 0 ${w} ${ht}" ${o}>${c}</svg>`;
/* petite figure d'angle, centrée automatiquement */
function figAngle(m,rot=0,{w=170,ht=120,coul='#86d99a',L=78,equerre=false}={}){
  const P=[[0,0],pol(0,0,L,rot),pol(0,0,L,rot+m),pol(0,0,L*.45,rot+m/2)];
  const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);
  const ox=w/2-(Math.min(...xs)+Math.max(...xs))/2,oy=ht/2-(Math.min(...ys)+Math.max(...ys))/2;
  let e='';
  if(equerre){const t=pol(ox,oy,62,rot+90),b=pol(ox,oy,36,rot);e=`<path d="M${ox} ${oy}L${t}L${b}Z" fill="#b79bff66" stroke="#5a4a88" stroke-width="2.5" stroke-linejoin="round"/>`;}
  return svg(w,ht,secteur(ox,oy,L*.42,rot,rot+m,coul,'#1b2a24',2)+e+seg([ox,oy],pol(ox,oy,L,rot))+seg([ox,oy],pol(ox,oy,L,rot+m)),`width="${w}" height="${ht}"`);
}
/* rapporteur à double graduation, centre (0,0) */
function rapporteur(R=230,fond='#ffffffb8'){
  let s=`<path d="M${-R} 0A${R} ${R} 0 0 1 ${R} 0V${R*.1}H${-R}Z M${-R*.56} 0A${R*.56} ${R*.56} 0 0 1 ${R*.56} 0Z" fill="${fond}" fill-rule="evenodd" stroke="#1b2a24" stroke-width="2"/>`;
  for(let d=0;d<=180;d++){const l=d%10?d%5?.045:.07:.1;const a=pol(0,0,R,d),b=pol(0,0,R*(1-l),d);s+=`<path d="M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}" stroke="#1b2a24" stroke-width="${d%10?1:2}"/>`;}
  for(let d=0;d<=180;d+=10){const a=pol(0,0,R*.835,d),b=pol(0,0,R*.69,d),q=90-d;
    s+=`<g transform="translate(${f1(a[0])} ${f1(a[1])}) rotate(${q})"><text text-anchor="middle" y="${R*.02}" font-size="${R*.068}" fill="#1b2a24">${180-d}</text></g><g transform="translate(${f1(b[0])} ${f1(b[1])}) rotate(${q})"><text text-anchor="middle" y="${R*.02}" font-size="${R*.06}" fill="#b0560a">${d}</text></g>`;}
  return s+`<path d="M${-R} 0H${R}M0 ${-R*.07}V${R*.05}" stroke="#1b2a24" stroke-width="1.5"/><circle r="3.5" fill="#e07f22"/>`;
}
/* décors : images en haute définition */
const nuage=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#fff" opacity=".93"><ellipse rx="80" ry="26" cy="16"/><circle cx="-32" r="30"/><circle cx="8" cy="-14" r="40"/><circle cx="46" cy="2" r="26"/></g>`;
const decor=n=>`<image href="img/bg-${n}.webp" width="1200" height="800" preserveAspectRatio="xMidYMid slice"/>`;
const DECOR={ile:decor('ile'),traces:decor('traces')};
