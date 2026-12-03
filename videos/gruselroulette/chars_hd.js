// Detaillierte Monster (HD): Verläufe, Schatten, Haarsträhnen, Hauttextur. Gleiche Maße wie chars.js
// (Füße bei (0,0), Kopf-Mitte bei (0,-600), Kopf-Radius ~152), damit sie in alle Szenen passen.
const _R=seed=>()=>(seed=(seed*16807)%2147483647)/2147483647;
const HD_DEFS=`<defs>
 <radialGradient id="jfSkin" cx=".46" cy=".36" r=".72"><stop offset="0" stop-color="#fdfcf8"/><stop offset=".5" stop-color="#ecebe5"/><stop offset=".8" stop-color="#c4c7ce"/><stop offset="1" stop-color="#8d929e"/></radialGradient>
 <radialGradient id="jfSock" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0d0404"/><stop offset=".62" stop-color="#1c0606"/><stop offset=".8" stop-color="#4a1612"/><stop offset=".92" stop-color="#7a3a30" stop-opacity=".55"/><stop offset="1" stop-color="#7a3a30" stop-opacity="0"/></radialGradient>
 <radialGradient id="jfEye" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3efe6"/><stop offset=".85" stop-color="#dcc6bc"/><stop offset="1" stop-color="#b88a80"/></radialGradient>
 <radialGradient id="jfIris" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#050505"/><stop offset=".42" stop-color="#050505"/><stop offset=".46" stop-color="#2e3b45"/><stop offset=".78" stop-color="#8aa0b0"/><stop offset="1" stop-color="#1d272f"/></radialGradient>
 <linearGradient id="jfMouth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120202"/><stop offset=".6" stop-color="#2e0606"/><stop offset="1" stop-color="#4a0d0b"/></linearGradient>
 <linearGradient id="jfTooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8e2"/><stop offset="1" stop-color="#cdbf94"/></linearGradient>
 <linearGradient id="jfHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1c20"/><stop offset="1" stop-color="#030304"/></linearGradient>
 <linearGradient id="jfHood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9a8a2"/><stop offset=".3" stop-color="#ecebe5"/><stop offset=".65" stop-color="#f6f5f0"/><stop offset="1" stop-color="#b3b2ac"/></linearGradient>
 <radialGradient id="jfShade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5a5f6e" stop-opacity=".5"/><stop offset="1" stop-color="#5a5f6e" stop-opacity="0"/></radialGradient>
 <filter id="jfBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
 <filter id="jfGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .33  0 0 0 0 .32  0 0 0 -1.6 1.05"/></filter>
 <clipPath id="jfFaceClip"><path d="M-138 -640 Q-150 -780 0 -790 Q150 -780 138 -640 Q140 -520 96 -470 Q52 -428 0 -426 Q-52 -428 -96 -470 Q-140 -520 -138 -640Z"/></clipPath>
</defs>`;
function hairStrands(rnd,n,x0,x1,y0,len,col,w){let s='';
  for(let i=0;i<n;i++){const x=x0+(x1-x0)*rnd(), l=len*(.6+.6*rnd()), b=(rnd()-.5)*60;
    s+=`<path d="M${x.toFixed(1)} ${y0} q${(b*.5).toFixed(1)} ${(l*.5).toFixed(1)} ${b.toFixed(1)} ${l.toFixed(1)}" stroke="${col}" stroke-width="${(w*(.5+rnd())).toFixed(1)}" fill="none" stroke-linecap="round"/>`}
  return s}
function jeffHeadHD(o={}){const pr=o.pr===undefined?9:o.pr, dx=o.dx||0, dy=o.dy||0, rnd=_R(37);let s=HD_DEFS;
  // Haare hinten: lange, zottelige Masse bis zu den Schultern
  s+=`<path d="M-170 -700 Q-240 -560 -228 -360 L-205 -400 L-198 -330 L-176 -392 L-160 -320 L-142 -410 Q-150 -560 -140 -640Z M170 -700 Q240 -560 228 -360 L205 -400 L198 -330 L176 -392 L160 -320 L142 -410 Q150 -560 140 -640Z" fill="url(#jfHair)" stroke="#000" stroke-width="5"/>`;
  s+=`<path d="M-200 -560 q-12 90 -4 170 M-178 -600 q-10 120 0 230 M200 -560 q12 90 4 170 M178 -600 q10 120 0 230" stroke="#34343b" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  // Gesicht: hageres Oval, kreideweiß mit Schatten + Hauttextur
  s+=`<path d="M-138 -640 Q-150 -780 0 -790 Q150 -780 138 -640 Q140 -520 96 -470 Q52 -428 0 -426 Q-52 -428 -96 -470 Q-140 -520 -138 -640Z" fill="url(#jfSkin)" stroke="#121212" stroke-width="6"/>`;
  s+=`<g clip-path="url(#jfFaceClip)"><rect x="-160" y="-800" width="320" height="380" filter="url(#jfGrain)" opacity=".55"/>
     <ellipse cx="-104" cy="-520" rx="34" ry="62" fill="url(#jfShade)"/><ellipse cx="104" cy="-520" rx="34" ry="62" fill="url(#jfShade)"/>
     <ellipse cx="0" cy="-445" rx="80" ry="26" fill="url(#jfShade)"/><ellipse cx="0" cy="-760" rx="130" ry="40" fill="url(#jfShade)" opacity=".7"/></g>`;
  // Augenhöhlen: verbrannte Lider, dunkler Ring
  for(const sx of [-1,1]){const cx=sx*60, cy=-606;
    s+=`<ellipse cx="${cx}" cy="${cy}" rx="74" ry="66" fill="url(#jfSock)" filter="url(#jfBlur)"/>`;
    s+=`<ellipse cx="${cx}" cy="${cy}" rx="53" ry="50" fill="#160505" filter="url(#jfBlur)"/>`;
    s+=`<ellipse cx="${cx}" cy="${cy}" rx="47" ry="45" fill="url(#jfEye)" stroke="#2a0b0b" stroke-width="3"/>`;
    // Äderchen
    for(let k=0;k<9;k++){const a=rnd()*Math.PI*2, r0=46, r1=22+rnd()*8;
      const x0=cx+Math.cos(a)*r0, y0=cy+Math.sin(a)*r0, x1=cx+Math.cos(a+.25)*r1, y1=cy+Math.sin(a+.25)*r1;
      const mx=(x0+x1)/2+(rnd()-.5)*10, my=(y0+y1)/2+(rnd()-.5)*10;
      s+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#b3241f" stroke-width="${(1.2+rnd()*1.6).toFixed(1)}" fill="none" opacity=".85"/>`;
      if(rnd()>.5) s+=`<path d="M${mx.toFixed(1)} ${my.toFixed(1)} l${((rnd()-.5)*14).toFixed(1)} ${((rnd()-.5)*14).toFixed(1)}" stroke="#c43a34" stroke-width="1" fill="none"/>`;}
    const ir=Math.max(10,pr*2.1);
    s+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="${ir}" fill="url(#jfIris)"/><circle cx="${cx+dx}" cy="${cy+dy}" r="${Math.max(3,pr*.9)}" fill="#000"/>`;
    s+=`<ellipse cx="${cx+dx-ir*.4}" cy="${cy+dy-ir*.45}" rx="${ir*.32}" ry="${ir*.22}" fill="#fff" opacity=".9"/><circle cx="${cx-22}" cy="${cy-24}" r="6" fill="#fff" opacity=".8"/>`;
  }
  // Nase: nur Nasenlöcher + Schatten
  s+=`<path d="M-8 -548 Q-16 -532 -20 -526 M8 -548 Q16 -532 20 -526" stroke="#a4a6ae" stroke-width="3" fill="none"/><ellipse cx="-12" cy="-524" rx="6" ry="3.5" fill="#2a2a2e"/><ellipse cx="12" cy="-524" rx="6" ry="3.5" fill="#2a2a2e"/>`;
  // Eingeschnittenes Grinsen bis zu den Ohren
  const M='M-135 -565 Q-120 -525 -95 -512 Q-50 -497 0 -496 Q50 -497 95 -512 Q120 -525 135 -565 Q118 -490 90 -470 Q48 -440 0 -438 Q-48 -440 -90 -470 Q-118 -490 -135 -565Z';
  s+=`<path d="${M}" fill="url(#jfMouth)" stroke="#3a0808" stroke-width="5"/>`;
  // Zähne oben + unten
  let up='', lo='';
  for(let i=-8;i<=8;i++){const x=i*11, yT=-496-(i/8)*(i/8)*16, h=14+rnd()*8, w=10;
    up+=`<path d="M${x-w/2} ${yT-2} L${x+w/2} ${yT-2} L${x+w*.35} ${yT+h} Q${x} ${yT+h+3} ${x-w*.35} ${yT+h}Z" fill="url(#jfTooth)" stroke="#3a2a14" stroke-width="1.5"/>`;
    const yB=-440-(x/90)*(x/90)*30, hb=11+rnd()*7;
    if(Math.abs(i)<8) lo+=`<path d="M${x-w/2} ${yB+2} L${x+w/2} ${yB+2} L${x+w*.3} ${yB-hb} Q${x} ${yB-hb-2} ${x-w*.3} ${yB-hb}Z" fill="url(#jfTooth)" stroke="#3a2a14" stroke-width="1.5"/>`;}
  s+=up+lo;
  // Schnittränder: gezackt, dunkelrot (kein tropfendes Blut)
  s+=`<path d="M-140 -560 l-8 -10 l6 -2 l-8 -12 M140 -560 l8 -10 l-6 -2 l8 -12" stroke="#5e1410" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M-133 -560 Q-120 -525 -95 -512 M133 -560 Q120 -525 95 -512" stroke="#7a1d18" stroke-width="3" fill="none" opacity=".8"/>`;
  for(const sx of [-1,1]) for(let k=0;k<5;k++){const x=sx*(110+k*6), y=-525-k*7; s+=`<path d="M${x} ${y} l${sx*7} -3" stroke="#3a0c0a" stroke-width="3" stroke-linecap="round"/>`}
  // Pony: viele Strähnen über der Stirn
  s+=`<path d="M-160 -640 Q-172 -812 0 -818 Q172 -812 160 -640 Q150 -720 116 -742 L124 -660 Q96 -730 60 -752 L66 -676 Q36 -748 4 -756 L-6 -672 Q-30 -750 -60 -750 L-72 -668 Q-96 -735 -120 -728 L-126 -640 Q-140 -700 -160 -640Z" fill="url(#jfHair)" stroke="#000" stroke-width="5"/>`;
  s+=`<path d="M-140 -700 Q-120 -770 -40 -796 M-60 -740 Q-20 -790 40 -800 M30 -720 Q70 -780 120 -770 M90 -700 Q130 -740 146 -690" stroke="#3a3a42" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M-128 -700 q-14 60 -6 120 M132 -700 q16 60 4 130 M-40 -740 q-6 40 2 70" stroke="#0a0a0c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return s}
function JEFFHD(o={}){let s='';const SK='#efeee8', rnd=_R(9);
  s+=`<path d="M-92 -175 L-18 -175 L-22 -12 L-96 -12Z M18 -175 L92 -175 L96 -12 L22 -12Z" fill="#17171c" stroke="#000" stroke-width="6"/><path d="M-60 -170 L-64 -20 M58 -170 L62 -20" stroke="#2c2c34" stroke-width="5"/>`;
  s+=`<path d="M-128 -4 Q-128 -38 -62 -36 Q4 -34 4 -4Z M128 -4 Q128 -38 62 -36 Q-4 -34 -4 -4Z" fill="#cfcdc5" stroke="#000" stroke-width="6"/><path d="M-124 -10 H0 M124 -10 H0" stroke="#7a776e" stroke-width="5"/>`;
  s+=`<ellipse cx="0" cy="-440" rx="160" ry="70" fill="#bdbcb5" stroke="#000" stroke-width="6"/>`;
  const R=o.knife?'M150 -400 Q245 -470 240 -600':'M150 -400 Q205 -300 190 -205';
  const armHD=d=>`<path d="${d}" stroke="#000" stroke-width="72" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#dcdbd5" stroke-width="58" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#f4f3ee" stroke-width="26" stroke-linecap="round" fill="none" opacity=".8"/>`;
  s+=armHD('M-150 -400 Q-205 -300 -190 -205')+armHD(R);
  s+=`<path d="M-152 -425 Q-168 -300 -146 -160 L146 -160 Q168 -300 152 -425 Q0 -475 -152 -425Z" fill="url(#jfHood)" stroke="#000" stroke-width="6"/>`;
  s+=`<path d="M-110 -400 Q-120 -300 -100 -180 M110 -400 Q124 -300 102 -180 M-40 -300 q20 30 0 60 M60 -360 q-14 40 6 80" stroke="#b9b8b1" stroke-width="5" fill="none"/>`;
  s+=`<path d="M-82 -272 L82 -272 L98 -188 L-98 -188Z" fill="#d6d5cf" stroke="#000" stroke-width="5"/><path d="M-82 -272 L-98 -188 M82 -272 L98 -188" stroke="#9e9d96" stroke-width="7"/>`;
  s+=`<path d="M-30 -424 Q-40 -370 -34 -318 M30 -424 Q42 -370 36 -318" stroke="#8d8b84" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-40" y="-322" width="12" height="20" rx="4" fill="#5a5850"/><rect x="30" y="-322" width="12" height="20" rx="4" fill="#5a5850"/>`;
  for(let k=0;k<7;k++){const x=-120+rnd()*240, y=-400+rnd()*220; s+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(6+rnd()*12).toFixed(0)}" ry="${(4+rnd()*6).toFixed(0)}" fill="#8f8a7e" opacity=".45"/>`}
  const handHD=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="34" ry="38" fill="${SK}" stroke="#000" stroke-width="6"/>`+[-18,-6,6,18].map(d=>`<path d="M${x+d} ${y+20} l${d*.15} 26" stroke="#000" stroke-width="15" stroke-linecap="round"/><path d="M${x+d} ${y+20} l${d*.15} 26" stroke="${SK}" stroke-width="9" stroke-linecap="round"/>`).join('');
  s+=handHD(-190,-205);
  if(o.knife) s+=`<path d="M232 -665 L252 -665 L250 -588 L234 -588Z" fill="#3a2418" stroke="#000" stroke-width="5"/><path d="M226 -665 L258 -665 L256 -905 Q246 -935 232 -890Z" fill="#cfd6de" stroke="#000" stroke-width="6"/><path d="M246 -680 L244 -880" stroke="#fff" stroke-width="5" opacity=".8"/><path d="M232 -700 L232 -880" stroke="#8d96a0" stroke-width="4"/>`+handHD(242,-600);
  else s+=handHD(190,-205);
  s+=`<path d="M-34 -470 L34 -470 L30 -420 L-30 -420Z" fill="#d9d8d2" stroke="#000" stroke-width="6"/>`;
  s+=jeffHeadHD(o);
  return `<g>${s}</g>`}

// ---------- gemeinsame HD-Helfer ----------
const HD2_DEFS=`<defs>
 <linearGradient id="mtl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8792"/><stop offset=".45" stop-color="#f4f7fa"/><stop offset=".6" stop-color="#c9d1d9"/><stop offset="1" stop-color="#6d7680"/></linearGradient>
 <radialGradient id="gloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <radialGradient id="shadeB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <linearGradient id="sideShade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>
 <filter id="hdGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .18  0 0 0 0 .16  0 0 0 -1.7 1.05"/></filter>
 <filter id="hdBlotch" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .1  0 0 0 0 .07  0 0 0 -3 1.6"/></filter>
 <filter id="hdSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`;
const TORSO='M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z';
function limb(d,col,w=56){return `<path d="${d}" stroke="#000" stroke-width="${w+12}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#fff" stroke-width="${w*.3}" stroke-linecap="round" fill="none" opacity=".16" transform="translate(-8 -4)"/>`}
function torsoShade(){return `<path d="${TORSO}" fill="url(#sideShade)"/>`}
function legs(col,shoe){return `<path d="M-92 -175 L-18 -175 L-22 -12 L-96 -12Z M18 -175 L92 -175 L96 -12 L22 -12Z" fill="${col}" stroke="#000" stroke-width="6"/><path d="M-92 -175 L-18 -175 L-22 -12 L-96 -12Z M18 -175 L92 -175 L96 -12 L22 -12Z" fill="url(#sideShade)"/>
  <path d="M-128 -4 Q-128 -40 -60 -38 Q4 -36 4 -4Z M128 -4 Q128 -40 60 -38 Q-4 -36 -4 -4Z" fill="${shoe}" stroke="#000" stroke-width="6"/><path d="M-110 -30 q20 -6 40 -4 M110 -30 q-20 -6 -40 -4" stroke="#fff" stroke-width="5" opacity=".3" fill="none"/>`}
function hand5(x,y,sk,r=34){return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.1}" fill="${sk}" stroke="#000" stroke-width="6"/>`+[-.52,-.18,.18,.52].map(d=>`<path d="M${x+d*r} ${y+r*.6} l${d*6} ${r*.75}" stroke="#000" stroke-width="${r*.44}" stroke-linecap="round"/><path d="M${x+d*r} ${y+r*.6} l${d*6} ${r*.75}" stroke="${sk}" stroke-width="${r*.27}" stroke-linecap="round"/>`).join('')+`<ellipse cx="${x-r*.3}" cy="${y-r*.35}" rx="${r*.35}" ry="${r*.22}" fill="#fff" opacity=".25"/>`}
function headGrain(cx,cy,r,op=.5){return `<clipPath id="hc${cx}${cy}${r}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><g clip-path="url(#hc${cx}${cy}${r})"><rect x="${cx-r}" y="${cy-r}" width="${2*r}" height="${2*r}" filter="url(#hdGrain)" opacity="${op}"/><circle cx="${cx+r*.35}" cy="${cy+r*.35}" r="${r*1.05}" fill="url(#shadeB)"/></g>`}
function eyeHD(cx,cy,r,o={}){const ir=o.ir||r*.45, ic=o.iris||'#3a6fd0', pr=o.pr||ir*.45;
  let s=`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*(o.sq||1)}" fill="${o.white||'#fbf8ef'}" stroke="#111" stroke-width="5"/><ellipse cx="${cx}" cy="${cy+r*.15}" rx="${r}" ry="${r*(o.sq||1)}" fill="url(#shadeB)" opacity=".6"/>`;
  s+=`<circle cx="${cx+(o.dx||0)}" cy="${cy+(o.dy||0)}" r="${ir}" fill="${ic}" stroke="#000" stroke-width="2"/><circle cx="${cx+(o.dx||0)}" cy="${cy+(o.dy||0)}" r="${ir}" fill="url(#shadeB)"/><circle cx="${cx+(o.dx||0)}" cy="${cy+(o.dy||0)}" r="${pr}" fill="#050505"/>`;
  s+=`<ellipse cx="${cx+(o.dx||0)-ir*.4}" cy="${cy+(o.dy||0)-ir*.45}" rx="${ir*.3}" ry="${ir*.22}" fill="#fff"/>`;
  if(o.veins){const rnd=_R(cx*7+101|0);for(let k=0;k<6;k++){const a=rnd()*6.28;s+=`<path d="M${cx+Math.cos(a)*r*.95} ${cy+Math.sin(a)*r*.95} Q${cx+Math.cos(a+.3)*r*.7} ${cy+Math.sin(a+.3)*r*.7} ${cx+Math.cos(a+.15)*ir*1.2} ${cy+Math.sin(a+.15)*ir*1.2}" stroke="#c0332c" stroke-width="1.6" fill="none"/>`}}
  return s}

// ---------- PENNYWISE ----------
function PENNYHD(){let s=HD2_DEFS;const W='#e9e7e3', rnd=_R(5);
  s+=`<path d="M-30 -440 Q-70 -700 -70 -900" stroke="#ddd" stroke-width="3" fill="none"/><ellipse cx="-80" cy="-990" rx="92" ry="104" fill="#c8121d" stroke="#000" stroke-width="6"/><ellipse cx="-80" cy="-990" rx="92" ry="104" fill="url(#gloss)"/><ellipse cx="-80" cy="-960" rx="92" ry="104" fill="url(#shadeB)" opacity=".7"/><path d="M-88 -884 l8 14 l8 -14Z" fill="#a50f18" stroke="#000" stroke-width="4"/>`;
  s+=legs('#d8d6d0','#c41f24');
  for(const x of [-60,60]) s+=`<path d="M${x-50} -26 q50 -30 100 0" stroke="#d8d6d0" stroke-width="18" fill="none"/>`;
  s+=limb('M-150 -400 Q-215 -300 -190 -205','#dedcd6',66)+limb('M150 -400 Q215 -300 190 -205','#dedcd6',66);
  for(const x of [-190,190]) s+=`<path d="M${x-46} -240 Q${x} -215 ${x+46} -240 Q${x} -200 ${x-46} -240Z" fill="#f4f3ef" stroke="#000" stroke-width="4"/>`;
  s+=`<path d="${TORSO}" fill="${W}" stroke="#000" stroke-width="6"/>${torsoShade()}<path d="M-100 -400 Q-110 -300 -90 -180 M100 -400 Q112 -300 92 -180 M0 -420 V-170" stroke="#bdbab2" stroke-width="5" fill="none"/>`;
  for(const y of [-380,-300,-220]) s+=`<circle cx="0" cy="${y}" r="22" fill="#e86a2a" stroke="#000" stroke-width="5"/>`+[0,1,2,3,4,5].map(k=>`<path d="M0 ${y} l${Math.cos(k)*22} ${Math.sin(k)*22}" stroke="#b8431a" stroke-width="3"/>`).join('')+`<circle cx="-6" cy="${y-7}" r="7" fill="#ffb27a"/>`;
  s+=hand5(-190,-205,'#f6f5f1')+hand5(190,-205,'#f6f5f1');
  // Halskrause: drei Lagen
  for(const [dy,c] of [[18,'#cfcdc6'],[6,'#e6e4de'],[-6,'#f7f6f2']]){let p='M-215 '+(-440+dy);for(let k=0;k<10;k++){const x=-215+k*43;p+=` Q${x+21} ${-400+dy} ${x+43} ${-440+dy}`}p+=` Q0 ${-505+dy} -215 ${-440+dy}Z`;s+=`<path d="${p}" fill="${c}" stroke="#000" stroke-width="4"/>`}
  // Haare: orange Büschel mit Strähnen
  const tuft=sx=>{let p='';for(let k=0;k<7;k++){const a=-1.1+k*.32, L=95+rnd()*35;p+=`<path d="M${sx*150} -620 q${sx*Math.cos(a)*L*.6} ${Math.sin(a)*L*.4} ${sx*Math.cos(a)*L} ${Math.sin(a)*L}" stroke="#c4421c" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M${sx*150} -620 q${sx*Math.cos(a)*L*.6} ${Math.sin(a)*L*.4} ${sx*Math.cos(a)*L} ${Math.sin(a)*L}" stroke="#ef7a3a" stroke-width="10" stroke-linecap="round" fill="none"/>`}return p};
  s+=tuft(-1)+tuft(1);
  // Kopf: riesige Stirn, eingefallene Wangen, Grusel-Augen, Haifischgrinsen
  const PW='M-150 -590 Q-166 -850 0 -858 Q166 -850 150 -590 Q146 -500 96 -462 Q50 -428 0 -426 Q-50 -428 -96 -462 Q-146 -500 -150 -590Z';
  s+=UNDER+gauntFace('#f4f2ec',{id:'pw',path:PW,grain:.5});
  s+=`<path d="M-70 -735 Q-30 -760 0 -745 Q30 -760 70 -735" stroke="#c9c6bc" stroke-width="5" fill="none"/><path d="M-40 -800 q40 -16 80 0" stroke="#d6d3ca" stroke-width="4" fill="none"/>`;
  s+=sunkenEye(-58,-622,{r:40,ir:16,iris:'#e2701c',white:'#efcf47',dx:-6,dy:2,seed:2})+sunkenEye(58,-622,{r:40,ir:16,iris:'#e2701c',white:'#efcf47',dx:9,dy:-4,seed:5});
  s+=`<path d="M-108 -690 Q-66 -706 -24 -660 M108 -690 Q66 -706 24 -660" stroke="#5a1410" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M-62 -680 Q-84 -600 -88 -520 Q-92 -480 -106 -462 M62 -680 Q84 -600 88 -520 Q92 -480 106 -462" stroke="#b0101a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  s+=`<ellipse cx="0" cy="-560" rx="24" ry="20" fill="#b0101a" stroke="#000" stroke-width="4"/><ellipse cx="0" cy="-560" rx="24" ry="20" fill="url(#gloss)"/>`;
  s+=sharpGrin({w:118,y:-482,h:48,n:8,lip:'#b0101a',seed:11});
  s+=`<path d="M-122 -515 Q0 -428 122 -515" stroke="#b0101a" stroke-width="7" fill="none" opacity=".8"/>`;
  return `<g>${s}</g>`}

// ---------- JASON ----------
function JASONHD(){let s=HD2_DEFS;const J='#4f5a43';
  s+=legs('#2c3127','#3a2a1e');
  s+=limb('M-155 -410 Q-215 -300 -195 -200',J,64)+limb('M155 -410 Q230 -330 235 -230',J,64);
  s+=`<path d="M-165 -430 Q-182 -300 -150 -160 L150 -160 Q182 -300 165 -430 Q0 -482 -165 -430Z" fill="${J}" stroke="#000" stroke-width="6"/><path d="M-165 -430 Q-182 -300 -150 -160 L150 -160 Q182 -300 165 -430 Q0 -482 -165 -430Z" fill="url(#sideShade)"/>`;
  s+=`<clipPath id="jsT"><path d="M-165 -430 Q-182 -300 -150 -160 L150 -160 Q182 -300 165 -430 Q0 -482 -165 -430Z"/></clipPath><g clip-path="url(#jsT)"><rect x="-190" y="-490" width="380" height="340" filter="url(#hdGrain)" opacity=".7"/><ellipse cx="-60" cy="-260" rx="50" ry="30" fill="#2e3426" opacity=".6"/><ellipse cx="80" cy="-340" rx="40" ry="24" fill="#2e3426" opacity=".5"/></g>`;
  s+=`<path d="M-80 -450 L0 -380 L80 -450 L60 -470 L0 -420 L-60 -470Z" fill="#3a4231" stroke="#000" stroke-width="5"/><path d="M0 -380 V-170" stroke="#2a3022" stroke-width="5"/>`+[-330,-270,-210].map(y=>`<circle cx="-14" cy="${y}" r="7" fill="#1a1d16"/>`).join('');
  s+=hand5(-195,-200,'#b99583');
  // Machete
  s+=`<path d="M218 -250 L218 -585 Q232 -640 268 -600 L262 -250Z" fill="url(#mtl)" stroke="#000" stroke-width="6"/><path d="M226 -270 L226 -570" stroke="#fff" stroke-width="4" opacity=".7"/><path d="M262 -300 l-6 -10 l6 -10 M262 -420 l-6 -8 l6 -8" stroke="#555" stroke-width="3" fill="none"/>`;
  s+=`<rect x="206" y="-260" width="66" height="100" rx="12" fill="#3a2418" stroke="#000" stroke-width="5"/>`+[-245,-215,-185].map(y=>`<circle cx="239" cy="${y}" r="5" fill="#c9a86a"/>`).join('')+hand5(240,-215,'#b99583');
  // kahler, vernarbter Kopf hinter der Maske
  s+=`<circle cx="0" cy="-610" r="150" fill="#a8897a" stroke="#000" stroke-width="6"/>${headGrain(0,-610,150,.7)}<path d="M-120 -700 q30 -20 60 -10 M90 -720 q20 10 30 40" stroke="#7a5a4c" stroke-width="6" fill="none"/>`;
  // Hockeymaske
  const MK='M-128 -610 Q-134 -790 0 -795 Q134 -790 128 -610 Q124 -470 0 -452 Q-124 -470 -128 -610Z';
  s+=`<path d="${MK}" fill="#ece5d2" stroke="#000" stroke-width="6"/><clipPath id="jsM"><path d="${MK}"/></clipPath><g clip-path="url(#jsM)"><rect x="-140" y="-800" width="280" height="350" filter="url(#hdGrain)" opacity=".5"/><ellipse cx="-30" cy="-740" rx="80" ry="40" fill="#fff" opacity=".55"/><ellipse cx="70" cy="-520" rx="140" ry="120" fill="url(#shadeB)" opacity=".7"/>
    <path d="M-90 -560 l40 20 l-10 30 M60 -770 l-10 40 l20 20 l-6 30 M-40 -500 l20 -10" stroke="#8a7d62" stroke-width="3" fill="none"/></g>`;
  s+=`<path d="M-22 -785 L0 -742 L22 -785Z M-98 -705 L-62 -684 L-98 -662Z M98 -705 L62 -684 L98 -662Z M-86 -548 L-50 -536 L-78 -508Z M86 -548 L50 -536 L78 -508Z" fill="#b5121b" stroke="#5a0a0a" stroke-width="2"/>`;
  for(const sx of [-1,1]) s+=`<path d="M${sx*25} -635 Q${sx*55} -652 ${sx*86} -630 Q${sx*80} -598 ${sx*55} -594 Q${sx*30} -598 ${sx*25} -635Z" fill="#0a0806" stroke="#4a3e2a" stroke-width="3"/><ellipse cx="${sx*56}" cy="-616" rx="20" ry="13" fill="#c9b9a8" opacity=".8"/><path d="M${sx*40} -618 l8 2 M${sx*72} -612 l-8 -2" stroke="#b3241f" stroke-width="2"/><circle cx="${sx*54}" cy="-616" r="8" fill="#3a4a3a"/><circle cx="${sx*54}" cy="-616" r="4" fill="#000"/><circle cx="${sx*51}" cy="-619" r="2" fill="#fff"/><path d="M${sx*25} -635 Q${sx*55} -652 ${sx*86} -630 L${sx*80} -612 Q${sx*55} -628 ${sx*30} -620Z" fill="#0a0806" opacity=".85"/>`;
  for(const [x,y] of [[-26,-560],[0,-562],[26,-560],[-13,-528],[13,-528],[0,-496],[-40,-690],[40,-690],[0,-710],[-60,-575],[60,-575]]) s+=`<circle cx="${x}" cy="${y}" r="7" fill="#100c08"/><path d="M${x-5} ${y-5} a7 7 0 0 1 10 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`;
  s+=`<path d="M-128 -640 h-20 M128 -640 h20 M-120 -540 h-24 M120 -540 h24" stroke="#222" stroke-width="8"/>`;
  return `<g>${s}</g>`}

// ---------- FREDDY ----------
function FREDDYHD(){let s=HD2_DEFS;const sk='#b5604c';
  s+=legs('#4a3a2c','#2a1e16');
  s+=limb('M-150 -400 Q-205 -300 -190 -205','#9d1f29',58)+limb('M150 -400 Q230 -330 240 -250','#9d1f29',58);
  s+=`<path d="M-176 -330 q8 -18 26 -14 M-200 -270 q10 -10 22 -4 M200 -340 q10 -10 22 0" stroke="#2d5a32" stroke-width="12" fill="none"/>`;
  s+=`<clipPath id="frT"><path d="${TORSO}"/></clipPath><path d="${TORSO}" fill="#a5222c" stroke="#000" stroke-width="6"/>`;
  s+=`<g clip-path="url(#frT)">${[-420,-350,-280,-210].map(y=>`<path d="M-170 ${y} Q0 ${y+12} 170 ${y} V${y+34} Q0 ${y+46} -170 ${y+34}Z" fill="#2d5a32"/>`).join('')}<rect x="-170" y="-440" width="340" height="290" filter="url(#hdGrain)" opacity=".75"/>${torsoShade()}
    <path d="M-60 -250 q20 -14 36 4 q-12 22 -36 -4Z M70 -330 q14 -10 28 2 q-10 14 -28 -2Z" fill="#2a0d0d"/><path d="M-100 -170 l10 -20 l10 20 l10 -16 l10 16" stroke="#6a141a" stroke-width="4" fill="none"/></g><path d="${TORSO}" fill="none" stroke="#000" stroke-width="6"/>`;
  s+=hand5(-190,-205,sk);
  // Klingenhandschuh
  s+=`<g transform="translate(245 -255)">${[-36,-12,12,36].map(a=>`<g transform="rotate(${a})"><path d="M-6 -20 L6 -20 L4 -165 Q0 -178 -4 -165Z" fill="url(#mtl)" stroke="#000" stroke-width="4"/><rect x="-9" y="-40" width="18" height="24" rx="4" fill="#b08a3a" stroke="#000" stroke-width="3"/></g>`).join('')}<ellipse rx="42" ry="40" fill="#5a3d26" stroke="#000" stroke-width="6"/><path d="M-30 -10 q30 -20 60 0" stroke="#7a5638" stroke-width="5" fill="none"/><ellipse cx="-12" cy="-14" rx="14" ry="8" fill="#fff" opacity=".2"/></g>`;
  // verbrannter, eingefallener Kopf
  s+=UNDER+gauntFace('#b1604b',{id:'fr',blotch:true,grain:.75});
  s+=`<path d="M-120 -580 q20 -10 30 6 M-30 -500 q14 -6 22 6 M80 -680 q16 -8 26 6 M110 -560 q12 -6 18 8 M-90 -660 q10 -10 20 0 M20 -720 q10 -8 20 2 M-60 -760 q16 6 30 -4" stroke="#4a1410" stroke-width="5" fill="none"/>`;
  s+=`<path d="M-110 -610 q10 -12 22 -2 M40 -560 q12 -14 26 0 M-20 -700 q10 -10 22 0" stroke="#e48c72" stroke-width="4" fill="none" opacity=".8"/>`;
  s+=sunkenEye(-58,-610,{r:36,ir:13,iris:'#5a7a3a',white:'#e6d9ae',seed:3})+sunkenEye(58,-610,{r:36,ir:13,iris:'#5a7a3a',white:'#e6d9ae',seed:7});
  s+=`<path d="M-6 -575 L-18 -530 L8 -524" stroke="#3a0f0c" stroke-width="5" fill="none"/>`;
  s+=sharpGrin({w:92,y:-478,h:40,n:6,lip:'#3a0f0c',seed:17});
  // Hut
  s+=`<ellipse cx="0" cy="-705" rx="250" ry="48" fill="#4e331e" stroke="#000" stroke-width="6"/><ellipse cx="0" cy="-712" rx="230" ry="30" fill="#5b3a22"/>`;
  s+=`<path d="M-135 -712 Q-150 -880 -40 -872 Q0 -850 40 -872 Q150 -880 135 -712Z" fill="#6b4529" stroke="#000" stroke-width="6"/><path d="M-135 -712 Q-150 -880 -40 -872 Q0 -850 40 -872 Q150 -880 135 -712Z" fill="url(#sideShade)"/><path d="M-40 -872 Q0 -820 40 -872" stroke="#3a2414" stroke-width="5" fill="none"/>`;
  s+=`<path d="M-133 -745 Q0 -735 133 -745 L134 -718 Q0 -708 -134 -718Z" fill="#241610"/><ellipse cx="-60" cy="-840" rx="40" ry="14" fill="#fff" opacity=".15"/>`;
  return `<g>${s}</g>`}

// ---------- CHUCKY ----------
function CHUCKYHD(o={}){let s=HD2_DEFS;const sk='#f4d3b8', rnd=_R(21);
  s+=legs('#3c6fb4','#e2e2e2');
  s+=`<path d="M-90 -120 h60 M30 -120 h60" stroke="#2a5a96" stroke-width="5"/>`;
  const R=o.knife?'M150 -400 Q245 -470 240 -600':'M150 -400 Q205 -300 190 -205';
  s+=limb('M-150 -400 Q-205 -300 -190 -205','#e9e9e9',56)+limb(R,'#e9e9e9',56);
  s+=`<clipPath id="chT"><path d="${TORSO}"/></clipPath><path d="${TORSO}" fill="#e9e9e9" stroke="#000" stroke-width="6"/>`;
  s+=`<g clip-path="url(#chT)">${[['#d8212b',-430],['#2a6fd1',-400],['#f2c230',-370],['#2e9a4a',-340]].map(([c,y])=>`<rect x="-170" y="${y}" width="340" height="20" fill="${c}"/>`).join('')}
    <path d="M-120 -330 L120 -330 L132 -150 L-132 -150Z" fill="#3c6fb4" stroke="#000" stroke-width="5"/><path d="M-110 -330 L-110 -400 M110 -330 L110 -400" stroke="#3c6fb4" stroke-width="26"/><circle cx="-110" cy="-335" r="9" fill="#d9c27a" stroke="#000" stroke-width="3"/><circle cx="110" cy="-335" r="9" fill="#d9c27a" stroke="#000" stroke-width="3"/>
    <rect x="-70" y="-310" width="140" height="80" rx="10" fill="#3466a8" stroke="#000" stroke-width="4"/><path d="M-60 -300 h120" stroke="#fff" stroke-width="3" stroke-dasharray="8 6" opacity=".6"/>
    <rect x="-170" y="-440" width="340" height="290" filter="url(#hdGrain)" opacity=".5"/>${torsoShade()}</g><path d="${TORSO}" fill="none" stroke="#000" stroke-width="6"/>`;
  s+=hand5(-190,-205,sk,30);
  if(o.knife) s+=`<path d="M226 -665 L256 -665 L252 -860 Q240 -885 228 -850Z" fill="url(#mtl)" stroke="#000" stroke-width="5"/><rect x="228" y="-665" width="26" height="70" rx="6" fill="#222" stroke="#000" stroke-width="4"/>`+hand5(240,-600,sk,30);
  else s+=hand5(190,-205,sk,30);
  // Puppenkopf: gesprungenes Plastik, tiefe Augen, böses Grinsen
  s+=UNDER+gauntFace('#eecbb0',{id:'ch',grain:.45});
  s+=`<ellipse cx="-50" cy="-700" rx="60" ry="30" fill="#fff" opacity=".25"/>`;
  for(let k=0;k<14;k++){const sx=k%2?1:-1; s+=`<circle cx="${(sx*(50+rnd()*50)).toFixed(0)}" cy="${(-560+rnd()*40).toFixed(0)}" r="${(2.5+rnd()*2).toFixed(1)}" fill="#a86a48" opacity=".85"/>`}
  s+=`<path d="M-118 -700 Q-80 -600 -40 -500" stroke="#5a1a14" stroke-width="6" fill="none"/>`+[0,1,2,3,4,5].map(k=>{const t=k/5,x=-118+78*t,y=-700+200*t;return `<path d="M${x-13} ${y-7} l26 12" stroke="#1a0a08" stroke-width="4"/>`}).join('');
  s+=`<path d="M50 -730 l70 46 M30 -520 l60 -20" stroke="#5a1a14" stroke-width="5"/>`+[0,1,2].map(k=>`<path d="M${62+k*22} ${-728+k*15} l-9 13" stroke="#1a0a08" stroke-width="4"/>`).join('');
  s+=sunkenEye(-56,-610,{r:38,ir:17,iris:'#2f62d0',seed:4})+sunkenEye(56,-610,{r:38,ir:17,iris:'#2f62d0',seed:8});
  s+=`<path d="M-104 -660 L-20 -630 M104 -660 L20 -630" stroke="#6e1c0e" stroke-width="13" stroke-linecap="round"/>`;
  s+=sharpGrin({w:84,y:-485,h:38,n:6,lip:'#3a0e0e',seed:23});
  // rote Haare mit Strähnen
  s+=`<path d="M-160 -630 Q-215 -700 -150 -765 Q-160 -830 -80 -805 Q-60 -870 0 -828 Q60 -875 92 -805 Q172 -826 152 -752 Q218 -700 160 -630 Q142 -700 82 -712 Q30 -752 -20 -717 Q-90 -742 -160 -630Z" fill="#b2341b" stroke="#000" stroke-width="6"/>`;
  for(let k=0;k<16;k++){const x=-140+k*18, y=-770+Math.abs(x)*.3; s+=`<path d="M${x} ${y} q${(rnd()-.5)*30} ${40+rnd()*30} ${(rnd()-.5)*20} ${60+rnd()*30}" stroke="${k%2?'#d9532b':'#7a1e10'}" stroke-width="5" fill="none" stroke-linecap="round"/>`}
  return `<g>${s}</g>`}

// ---------- GHOSTFACE ----------
function ghostMaskHD(x,y,sc,o={}){return `<g transform="translate(${x} ${y}) scale(${sc})">${HD2_DEFS}
  <defs><radialGradient id="gfM" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#ecebe5"/><stop offset=".85" stop-color="#bdbcb6"/><stop offset="1" stop-color="#8e8d88"/></radialGradient>
  <radialGradient id="gfH" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#050505"/><stop offset="1" stop-color="#2a2a2a"/></radialGradient></defs>
  <path d="M0 -190 C112 -190 142 -80 132 20 C122 122 72 202 0 212 C-72 202 -122 122 -132 20 C-142 -80 -112 -190 0 -190Z" fill="url(#gfM)" stroke="#111" stroke-width="7"/>
  <path d="M-30 -150 Q0 -165 30 -150 M-70 -120 Q-90 -40 -96 40 M70 -120 Q90 -40 96 40" stroke="#c9c7bd" stroke-width="5" fill="none"/>
  <path d="M-78 -62 C-42 -98 -8 -62 -18 -12 C-28 32 -72 34 -84 2 C-94 -28 -88 -50 -78 -62Z" fill="url(#gfH)" stroke="#555" stroke-width="2"/>
  <path d="M78 -62 C42 -98 8 -62 18 -12 C28 32 72 34 84 2 C94 -28 88 -50 78 -62Z" fill="url(#gfH)" stroke="#555" stroke-width="2"/>
  <ellipse cx="-50" cy="-28" rx="17" ry="12" fill="#bfb3a8" opacity=".55"/><circle cx="-48" cy="-28" r="6" fill="#000"/><ellipse cx="50" cy="-28" rx="17" ry="12" fill="#bfb3a8" opacity=".55"/><circle cx="52" cy="-28" r="6" fill="#000"/><path d="M-66 -30 l6 1 M66 -30 l-6 1" stroke="#b3241f" stroke-width="2"/>
  <path d="M-70 -64 C-46 -84 -22 -66 -24 -40" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/><path d="M70 -64 C46 -84 22 -66 24 -40" stroke="#fff" stroke-width="3" fill="none" opacity=".25"/>
  <path d="M-8 40 Q0 52 8 40" stroke="#111" stroke-width="5" fill="none"/><path d="M-26 30 Q0 64 26 30" stroke="#9e9d97" stroke-width="3" fill="none"/>
  <path d="M0 72 C30 72 38 110 34 150 C30 190 14 200 0 200 C-14 200 -30 190 -34 150 C-38 110 -30 72 0 72Z" fill="url(#gfH)" stroke="#555" stroke-width="2"/>
  <ellipse cx="-30" cy="-130" rx="50" ry="22" fill="#fff" opacity=".6"/>
  ${o.crack?'<path d="M40 -175 L28 -130 L46 -100 L30 -60" stroke="#555" stroke-width="5" fill="none"/>':''}</g>`}
function GHOSTHD(o={}){let s=HD2_DEFS;
  s+=`<defs><linearGradient id="gfRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050507"/><stop offset=".45" stop-color="#1c1c24"/><stop offset=".6" stop-color="#14141a"/><stop offset="1" stop-color="#040405"/></linearGradient></defs>`;
  s+=`<path d="M-175 -470 Q-250 -200 -240 0 L-195 -34 L-150 8 L-108 -28 L-64 12 L-20 -24 L22 12 L66 -28 L108 10 L150 -32 L195 8 L240 0 Q250 -200 175 -470 Q0 -545 -175 -470Z" fill="url(#gfRobe)" stroke="#000" stroke-width="8"/>`;
  s+=`<path d="M-90 -440 Q-120 -220 -110 -20 M60 -440 Q90 -220 80 -30 M-10 -460 Q-20 -250 -14 -10 M150 -400 Q190 -200 196 -20" stroke="#2c2c36" stroke-width="10" fill="none"/><path d="M-80 -430 Q-108 -220 -98 -30 M70 -430 Q98 -220 90 -40" stroke="#3a3a46" stroke-width="3" fill="none" opacity=".7"/>`;
  const R=o.knife?'M160 -420 Q260 -520 250 -640':'M160 -420 Q230 -300 210 -190';
  s+=limb('M-160 -420 Q-235 -300 -215 -190','#16161c',66)+limb(R,'#16161c',66);
  s+=`<ellipse cx="-215" cy="-190" rx="36" ry="40" fill="#0a0a0a" stroke="#000" stroke-width="6"/><ellipse cx="-225" cy="-200" rx="12" ry="8" fill="#fff" opacity=".12"/>`;
  if(o.knife) s+=`<rect x="236" y="-690" width="30" height="70" rx="8" fill="#2a2a2a" stroke="#000" stroke-width="5"/><path d="M234 -690 L268 -690 L262 -900 Q250 -935 238 -900Z" fill="url(#mtl)" stroke="#000" stroke-width="6"/><path d="M252 -700 L250 -890" stroke="#fff" stroke-width="4" opacity=".8"/><ellipse cx="250" cy="-640" rx="40" ry="42" fill="#0a0a0a" stroke="#000" stroke-width="6"/>`;
  else s+=`<ellipse cx="210" cy="-190" rx="36" ry="40" fill="#0a0a0a" stroke="#000" stroke-width="6"/>`;
  s+=`<path d="M-180 -600 Q-190 -880 0 -895 Q190 -880 180 -600 Q175 -480 120 -440 L-120 -440 Q-175 -480 -180 -600Z" fill="url(#gfRobe)" stroke="#000" stroke-width="8"/><path d="M-150 -700 Q-140 -840 0 -862" stroke="#30303a" stroke-width="6" fill="none"/>`;
  s+=`<path d="M-140 -610 Q-145 -820 0 -835 Q145 -820 140 -610 Q135 -500 0 -470 Q-135 -500 -140 -610Z" fill="#020203"/>`;
  s+=ghostMaskHD(0,-655,.82,o);
  return `<g>${s}</g>`}

// HD-Versionen als Standard verwenden (chars.js zuerst laden, dann chars_hd.js)
PENNY=PENNYHD; JASON=JASONHD; FREDDY=FREDDYHD; CHUCKY=CHUCKYHD; GHOST=GHOSTHD; ghostMask=ghostMaskHD; JEFF=JEFFHD; jeffHead=jeffHeadHD;

// ---------- Grusel-Bausteine wie bei Jeff (eingefallen, tiefe Augenhöhlen, Äderchen, spitze Zähne) ----------
const GAUNT='M-138 -640 Q-150 -780 0 -790 Q150 -780 138 -640 Q140 -520 96 -470 Q52 -428 0 -426 Q-52 -428 -96 -470 Q-140 -520 -138 -640Z';
function gauntFace(fill,o={}){const id='gf'+(o.id||'x');
  return `${HD_DEFS}<path d="${o.path||GAUNT}" fill="${fill}" stroke="#111" stroke-width="6"/><clipPath id="${id}"><path d="${o.path||GAUNT}"/></clipPath><g clip-path="url(#${id})">
   ${o.blotch?'<rect x="-160" y="-850" width="320" height="430" filter="url(#hdBlotch)" opacity=".9"/>':''}<rect x="-160" y="-850" width="320" height="430" filter="url(#jfGrain)" opacity="${o.grain||.6}"/>
   <ellipse cx="-104" cy="-520" rx="36" ry="64" fill="url(#jfShade)"/><ellipse cx="104" cy="-520" rx="36" ry="64" fill="url(#jfShade)"/><ellipse cx="0" cy="-440" rx="90" ry="30" fill="url(#jfShade)"/>
   <rect x="-160" y="-850" width="320" height="430" fill="url(#underLight)"/></g>`}
function sunkenEye(cx,cy,o={}){const rnd=_R((cx+500)*3+(o.seed||1)|0), r=o.r||44, ir=o.ir||17, dx=o.dx||0, dy=o.dy||0;
  let s=`<ellipse cx="${cx}" cy="${cy}" rx="${r*1.6}" ry="${r*1.45}" fill="url(#jfSock)" filter="url(#jfBlur)"/><ellipse cx="${cx}" cy="${cy}" rx="${r*1.18}" ry="${r*1.1}" fill="#160505" filter="url(#jfBlur)"/>`;
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*(o.sq||.95)}" fill="${o.white?o.white:'url(#jfEye)'}" stroke="#2a0b0b" stroke-width="3"/>`;
  if(o.white) s+=`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*(o.sq||.95)}" fill="url(#jfEye)" opacity=".35"/>`;
  for(let k=0;k<8;k++){const a=rnd()*6.28, x0=cx+Math.cos(a)*r*.97, y0=cy+Math.sin(a)*r*.9, x1=cx+Math.cos(a+.3)*(ir+6), y1=cy+Math.sin(a+.3)*(ir+6);
    s+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} Q${((x0+x1)/2+(rnd()-.5)*10).toFixed(1)} ${((y0+y1)/2+(rnd()-.5)*10).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#b3241f" stroke-width="${(1.2+rnd()*1.5).toFixed(1)}" fill="none" opacity=".9"/>`}
  s+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="${ir}" fill="${o.iris||'#6f8597'}"/><circle cx="${cx+dx}" cy="${cy+dy}" r="${ir}" fill="url(#shadeB)"/><circle cx="${cx+dx}" cy="${cy+dy}" r="${o.pr||5}" fill="#000"/>`;
  s+=`<ellipse cx="${cx+dx-ir*.4}" cy="${cy+dy-ir*.45}" rx="${ir*.3}" ry="${ir*.22}" fill="#fff" opacity=".9"/>`;
  if(o.lid) s+=`<path d="M${cx-r*1.1} ${cy-r*.55} Q${cx} ${cy-r*(o.lidAng||.2)} ${cx+r*1.1} ${cy-r*.75} L${cx+r*1.2} ${cy-r*1.3} L${cx-r*1.2} ${cy-r*1.3}Z" fill="${o.lid}" stroke="#111" stroke-width="4"/>`;
  return s}
function sharpGrin(o={}){const w=o.w||130, yc=o.y||-470, h=o.h||52, n=o.n||8, lip=o.lip||'#3a0808', rnd=_R(o.seed||3);
  const top=yc-h*.55, bot=yc+h*.45, cy=yc-h*1.25;
  let s=`<path d="M${-w} ${cy} Q${-w*.88} ${top+8} ${-w*.7} ${top} Q0 ${top-14} ${w*.7} ${top} Q${w*.88} ${top+8} ${w} ${cy} Q${w*.85} ${bot-10} ${w*.6} ${bot} Q0 ${bot+18} ${-w*.6} ${bot} Q${-w*.85} ${bot-10} ${-w} ${cy}Z" fill="url(#jfMouth)" stroke="${lip}" stroke-width="5"/>`;
  for(let i=-n;i<=n;i++){const t=i/n, x=t*w*.78, yT=top-14*(1-t*t)+8*t*t+2, len=(16+rnd()*12)*(1-.35*Math.abs(t)), ww=w*.78/n*.9;
    s+=`<path d="M${(x-ww/2).toFixed(1)} ${yT.toFixed(1)} L${(x+ww/2).toFixed(1)} ${yT.toFixed(1)} L${(x+rnd()*3-1.5).toFixed(1)} ${(yT+len).toFixed(1)}Z" fill="url(#jfTooth)" stroke="#3a2a14" stroke-width="1.5"/>`;
    const yB=bot+18*(1-t*t)-8*t*t-2, lb=(12+rnd()*10)*(1-.35*Math.abs(t));
    if(Math.abs(i)<n) s+=`<path d="M${(x-ww/2).toFixed(1)} ${yB.toFixed(1)} L${(x+ww/2).toFixed(1)} ${yB.toFixed(1)} L${(x+rnd()*3-1.5).toFixed(1)} ${(yB-lb).toFixed(1)}Z" fill="url(#jfTooth)" stroke="#3a2a14" stroke-width="1.5"/>`}
  if(o.cuts) s+=`<path d="M${-w} ${cy} l-10 -12 M${w} ${cy} l10 -12" stroke="#5e1410" stroke-width="4" stroke-linecap="round"/>`;
  return s}
const UNDER=`<defs><linearGradient id="underLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>`;

// ---------- JACK THE RIPPER ----------
// Gesicht im Schatten (niemand weiß, wie er aussah): Zylinder, Umhang mit rotem Futter, Arzttasche, Grusel-Augen
function JACKHD(o={}){let s=HD2_DEFS;const C='#16151a', CD='#0b0b0e';
  s+=`<defs><linearGradient id="jkHatSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".92"/><stop offset=".55" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>`;
  s+=legs('#1c1b20','#0d0d10');
  // Umhang hinten mit rotem Futter
  s+=`<path d="M-175 -430 Q-250 -200 -240 -30 L240 -30 Q250 -200 175 -430Z" fill="#6a0d14" stroke="#000" stroke-width="6"/><path d="M-175 -430 Q-250 -200 -240 -30 L240 -30 Q250 -200 175 -430Z" fill="url(#sideShade)"/>`;
  const R=o.knife?'M150 -400 Q245 -470 240 -600':'M150 -400 Q205 -300 190 -205';
  s+=limb('M-150 -400 Q-205 -300 -190 -205',C,58)+limb(R,C,58);
  // langer Mantel
  const COAT='M-160 -430 Q-178 -260 -170 -60 L170 -60 Q178 -260 160 -430 Q0 -480 -160 -430Z';
  s+=`<path d="${COAT}" fill="${C}" stroke="#000" stroke-width="6"/><clipPath id="jkC"><path d="${COAT}"/></clipPath><g clip-path="url(#jkC)"><rect x="-190" y="-490" width="380" height="440" filter="url(#hdGrain)" opacity=".5"/><path d="${COAT}" fill="url(#sideShade)"/></g>`;
  s+=`<path d="M0 -440 L0 -60" stroke="#000" stroke-width="5"/>`+[-380,-310,-240,-170].map(y=>`<circle cx="-24" cy="${y}" r="8" fill="#3a3a44" stroke="#000" stroke-width="3"/>`).join('');
  s+=`<path d="M-70 -445 L0 -360 L70 -445 L40 -470 L0 -420 L-40 -470Z" fill="${CD}" stroke="#000" stroke-width="5"/><path d="M-30 -440 L0 -400 L30 -440Z" fill="#e9e4da" stroke="#000" stroke-width="3"/>`;
  // Kragen des Umhangs
  s+=`<path d="M-175 -430 Q-200 -520 -150 -560 L-110 -470Z M175 -430 Q200 -520 150 -560 L110 -470Z" fill="#6a0d14" stroke="#000" stroke-width="5"/>`;
  s+=hand5(-190,-205,'#141317');
  // Arzttasche in der linken Hand
  s+=`<g transform="translate(-190 -205)"><path d="M-34 4 Q0 -22 34 4" stroke="#000" stroke-width="10" fill="none"/><rect x="-80" y="4" width="160" height="44" rx="14" fill="#2a1a12" stroke="#000" stroke-width="6"/><rect x="-80" y="4" width="160" height="16" rx="8" fill="#3a2418" stroke="#000" stroke-width="4"/><circle cx="0" cy="12" r="7" fill="#c9a86a" stroke="#000" stroke-width="3"/></g>`;
  if(o.knife) s+=`<path d="M232 -665 L252 -665 L250 -588 L234 -588Z" fill="#3a2418" stroke="#000" stroke-width="5"/><path d="M228 -665 L256 -665 L252 -905 Q244 -930 232 -890Z" fill="url(#mtl)" stroke="#000" stroke-width="6"/><path d="M244 -680 L242 -880" stroke="#fff" stroke-width="3" opacity=".6"/>`+hand5(240,-600,'#141317');
  else s+=hand5(190,-205,'#141317');
  // Gesicht: blass, eingefallen, im Schatten der Hutkrempe – nur Augen und Grinsen leuchten
  s+=UNDER+gauntFace('#cfc8bc',{id:'jk',grain:.7});
  s+=sunkenEye(-58,-618,{r:34,ir:13,iris:'#c9a23a',white:'#efe6c8',seed:4})+sunkenEye(58,-618,{r:34,ir:13,iris:'#c9a23a',white:'#efe6c8',seed:9});
  s+=`<path d="M-130 -760 L130 -760 L140 -560 L-140 -560Z" fill="url(#jkHatSh)"/>`;
  s+=sharpGrin({w:96,y:-480,h:40,n:7,lip:'#2a0606',seed:23});
  s+=`<path d="M-88 -540 Q-70 -500 -60 -470 M88 -540 Q70 -500 60 -470" stroke="#3a3530" stroke-width="5" fill="none" opacity=".7"/>`;
  // Zylinder
  s+=`<ellipse cx="0" cy="-748" rx="235" ry="40" fill="${C}" stroke="#000" stroke-width="6"/><ellipse cx="0" cy="-755" rx="215" ry="24" fill="#222128"/>`;
  s+=`<path d="M-128 -755 L-140 -1060 Q0 -1080 140 -1060 L128 -755Z" fill="${C}" stroke="#000" stroke-width="6"/><path d="M-128 -755 L-140 -1060 Q0 -1080 140 -1060 L128 -755Z" fill="url(#sideShade)"/>`;
  s+=`<path d="M-131 -800 L131 -800 L133 -840 L-133 -840Z" fill="#5a0a10" stroke="#000" stroke-width="4"/><ellipse cx="0" cy="-1062" rx="140" ry="22" fill="#222128" stroke="#000" stroke-width="5"/><path d="M-90 -1040 L-84 -860" stroke="#fff" stroke-width="8" opacity=".1"/>`;
  return `<g>${s}</g>`}

// ---------- Schlaksige Proportionen: Beine lang, Körper schmal, Kopf kleiner ----------
// Schneidet die Figur in Bänder (Originalkoordinaten, Füße bei y=0) und streckt jedes für sich:
// Schuhe bleiben, Beine x3, Rumpf x1.25, Kopf 0.8 breit / 0.85 hoch. Die Abbildung ist stetig, daher keine Lücken.
let _lk=0;
function lanky(svg){const id='lk'+(_lk++), W=2000, sx=.8;
  const band=(y0,y1,tf)=>`<clipPath id="${id}c${y0}"><rect x="${-W}" y="${y0}" width="${2*W}" height="${y1-y0}"/></clipPath><use href="#${id}" clip-path="url(#${id}c${y0})" transform="${tf}"/>`;
  return `<defs><g id="${id}">${svg}</g></defs>`+
    band(-46,400,`scale(${sx} 1)`)+                       // Schuhe:  [-45,0]   -> [-45,0]
    band(-159,-45,`matrix(${sx} 0 0 3 0 90)`)+            // Beine:   [-158,-45] -> [-384,-45]
    band(-441,-157.5,`matrix(${sx} 0 0 1.25 0 -186.5)`)+  // Rumpf:   [-440,-158] -> [-736,-384]
    band(-3000,-439.5,`matrix(${sx} 0 0 .85 0 -362)`);   // Kopf:    -440 -> -736 (gleiche Breite wie Rumpf: keine Kante am Hals)
}
const _lf=f=>o=>lanky(f(o));
PENNY=_lf(PENNYHD); JASON=_lf(JASONHD); FREDDY=_lf(FREDDYHD); CHUCKY=_lf(CHUCKYHD); GHOST=_lf(GHOSTHD); JEFF=_lf(JEFFHD); var JACK=_lf(JACKHD);
