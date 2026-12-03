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
