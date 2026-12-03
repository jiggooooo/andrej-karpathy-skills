// Cartoon-Figuren (eigener Stil). Alle: Füße bei (0,0), Kopf-Mitte bei (0,-600).
const OUT='#151515', SW=7;
function eyePair(y,gap,r,pr,o={}){let s='';for(const sx of [-1,1]){const cx=sx*gap;
  s+=`<circle cx="${cx}" cy="${y}" r="${r}" fill="${o.white||'#fff'}" stroke="${OUT}" stroke-width="${SW}"/>`;
  if(pr>0){s+=`<circle cx="${cx+(o.dx||0)}" cy="${y+(o.dy||0)}" r="${pr}" fill="${o.pupil||'#111'}"/>`;
    if(o.shine!==false) s+=`<circle cx="${cx+(o.dx||0)-pr*.35}" cy="${y+(o.dy||0)-pr*.4}" r="${Math.max(3,pr*.28)}" fill="#fff"/>`;}}
  return s}
function brows(y,gap,kind){if(!kind)return'';const m={worried:[8,-16],angry:[-14,10],up:[-22,-28]}[kind];
  return [-1,1].map(sx=>`<path d="M${sx*(gap+38)} ${y+m[0]} L${sx*(gap-30)} ${y+m[1]}" stroke="${OUT}" stroke-width="11" stroke-linecap="round"/>`).join('')}
function mouthSVG(kind,y,w=70,open=1){
  switch(kind){
    case 'o': return `<ellipse cx="0" cy="${y}" rx="${w*.26}" ry="${w*.34*open}" fill="#4a1414" stroke="${OUT}" stroke-width="6"/>`;
    case 'scream': return `<ellipse cx="0" cy="${y+8}" rx="${w*.36}" ry="${w*.55}" fill="#3a0e0e" stroke="${OUT}" stroke-width="6"/><ellipse cx="0" cy="${y+28}" rx="${w*.2}" ry="${w*.18}" fill="#c4505a"/>`;
    case 'smile': return `<path d="M${-w/2} ${y-6} Q0 ${y+w*.45} ${w/2} ${y-6}" stroke="${OUT}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    case 'talk': return `<path d="M${-w/2} ${y-4} Q0 ${y+w*.2+w*.45*open} ${w/2} ${y-4} Q0 ${y+8} ${-w/2} ${y-4}Z" fill="#4a1414" stroke="${OUT}" stroke-width="6"/>`;
    case 'creepy': return `<path d="M${-w*.85} ${y-22} Q0 ${y+w*.75} ${w*.85} ${y-22} Q0 ${y+w*.25} ${-w*.85} ${y-22}Z" fill="#1a0505" stroke="${OUT}" stroke-width="6"/><path d="M${-w*.6} ${y-4} Q0 ${y+w*.32} ${w*.6} ${y-4}" stroke="#f2f2f2" stroke-width="7" fill="none"/>`;
    case 'frown': return `<path d="M${-w/2} ${y+12} Q0 ${y-w*.3} ${w/2} ${y+12}" stroke="${OUT}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    case 'wavy': return `<path d="M${-w/2} ${y} q${w/6} -12 ${w/3} 0 t${w/3} 0 t${w/3} 0" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    default: return `<path d="M${-w/2.5} ${y} L${w/2.5} ${y}" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>`;
  }}
function arm(d,col,w=56){return `<path d="${d}" stroke="${OUT}" stroke-width="${w+14}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`}
function hand(x,y,skin,r=34){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${skin}" stroke="${OUT}" stroke-width="${SW}"/>`}
function hairSVG(kind,col){
  switch(kind){
    case 'messy': return [`<path d="M-160 -600 Q-175 -790 0 -785 Q175 -790 160 -600 Q140 -690 80 -668 Q50 -715 0 -680 Q-40 -718 -82 -670 Q-130 -700 -160 -600Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/>`,''];
    case 'short': return [`<path d="M-156 -610 Q-165 -775 0 -770 Q165 -775 156 -610 Q150 -700 60 -705 Q0 -690 -60 -706 Q-150 -700 -156 -610Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/>`,''];
    case 'long': return [`<path d="M-170 -620 Q-190 -790 0 -785 Q190 -790 170 -620 Q130 -700 0 -712 Q-50 -700 -110 -650 Q-150 -620 -170 -620Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/>`,
       `<path d="M-175 -640 Q-215 -470 -190 -380 L-120 -400 Q-150 -500 -140 -600Z M175 -640 Q215 -470 190 -380 L120 -400 Q150 -500 140 -600Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/>`];
    case 'bob': return [`<path d="M-165 -600 Q-180 -790 0 -790 Q180 -790 165 -600 Q120 -660 60 -655 L55 -700 Q0 -650 -70 -690 Q-120 -650 -165 -600Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/><rect x="70" y="-735" width="58" height="26" rx="10" fill="#e0303a" stroke="${OUT}" stroke-width="5" transform="rotate(-20 99 -722)"/>`,
       `<path d="M-185 -640 Q-205 -520 -175 -470 L-120 -480 L-140 -620Z M185 -640 Q205 -520 175 -470 L120 -480 L140 -620Z" fill="${col}" stroke="${OUT}" stroke-width="${SW}"/>`];
  } return ['',''];
}
// generische Person
function person(o={}){
  const skin=o.skin||'#f3c9a6', top=o.top||'#e87d2f', dark=o.topDark||'#c3611f', pants=o.pants||'#2c3e66';
  const [hairF,hairB]=hairSVG(o.hair||'messy',o.hairCol||'#5a3a24');
  let s='';
  s+=hairB;
  // Beine
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="${pants}" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="${pants}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="62" ry="26" fill="${o.shoe||'#eee'}" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="62" ry="26" fill="${o.shoe||'#eee'}" stroke="${OUT}" stroke-width="${SW}"/>`;
  if(o.hood) s+=`<ellipse cx="0" cy="-440" rx="160" ry="70" fill="${dark}" stroke="${OUT}" stroke-width="${SW}"/>`;
  // Arme hinten (unten hängend)
  const L=o.armL||'M-150 -400 Q-205 -300 -190 -205', R=o.armR||'M150 -400 Q205 -300 190 -205';
  s+=arm(L,top)+arm(R,top);
  // Rumpf
  s+=`<path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="${top}" stroke="${OUT}" stroke-width="${SW}"/>`;
  if(o.hood) s+=`<path d="M-80 -272 L80 -272 L96 -190 L-96 -190Z" fill="${dark}" stroke="${OUT}" stroke-width="5"/><path d="M-32 -425 L-36 -330 M32 -425 L36 -330" stroke="#f4f4f4" stroke-width="8" stroke-linecap="round"/>`;
  if(o.moons) for(const [x,y] of [[-90,-380],[40,-330],[-30,-230],[95,-250],[-100,-200]]) s+=`<path d="M${x} ${y} a20 20 0 1 0 20 22 a16 16 0 1 1 -20 -22Z" fill="#f6d55c"/>`;
  if(o.coat) s+=`<path d="M0 -440 L0 -160" stroke="${OUT}" stroke-width="5"/><circle cx="-22" cy="-360" r="7" fill="${OUT}"/><circle cx="-22" cy="-280" r="7" fill="${OUT}"/><path d="M-60 -445 L0 -380 L60 -445" stroke="${OUT}" stroke-width="6" fill="${dark}"/>`;
  // Hände
  const hl=o.handL||[-190,-205], hr=o.handR||[190,-205];
  s+=hand(hl[0],hl[1],skin)+hand(hr[0],hr[1],skin);
  if(o.thumb) s+=`<path d="M${hr[0]} ${hr[1]-30} l-10 -48" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/><path d="M${hr[0]} ${hr[1]-30} l-10 -48" stroke="${skin}" stroke-width="18" stroke-linecap="round"/>`;
  // Kopf
  s+=`<rect x="-36" y="-470" width="72" height="50" fill="${skin}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<circle cx="-150" cy="-590" r="30" fill="${skin}" stroke="${OUT}" stroke-width="${SW}"/><circle cx="150" cy="-590" r="30" fill="${skin}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<circle cx="0" cy="-600" r="152" fill="${skin}" stroke="${OUT}" stroke-width="${SW}"/>`;
  if(o.blush!==false) s+=`<ellipse cx="-92" cy="-528" rx="28" ry="14" fill="#f08a8a" opacity=".55"/><ellipse cx="92" cy="-528" rx="28" ry="14" fill="#f08a8a" opacity=".55"/>`;
  s+=hairF;
  const e=o.eye||{}; s+=eyePair(-590,58,e.r||46,e.pr===undefined?16:e.pr,e);
  if(o.glasses) s+=`<circle cx="-58" cy="-590" r="58" fill="none" stroke="#222" stroke-width="10"/><circle cx="58" cy="-590" r="58" fill="none" stroke="#222" stroke-width="10"/><path d="M0 -592 L0 -592" stroke="#222" stroke-width="10"/>`;
  s+=brows(-650,58,o.brow);
  if(o.beard) s+=`<path d="M-120 -560 Q-110 -440 0 -440 Q110 -440 120 -560 Q90 -500 0 -495 Q-90 -500 -120 -560Z" fill="${o.hairCol}" stroke="${OUT}" stroke-width="5"/>`;
  s+=mouthSVG(o.mouth||'flat',-505,o.mw||70,o.open===undefined?1:o.open);
  if(o.sweat) s+=`<path d="M120 -700 q-18 30 0 42 q18 -12 0 -42Z" fill="#9fd4ff" stroke="${OUT}" stroke-width="4"/>`;
  if(o.handMouth) s+=hand(0,-500,skin,52);
  return `<g>${s}</g>`;
}
const YOU=o=>person(Object.assign({hood:true,hair:'messy',hairCol:'#5a3a24',top:'#e87d2f',topDark:'#c3611f'},o));
const MIA=o=>person(Object.assign({hair:'bob',hairCol:'#f2c94c',top:'#ee8fb0',topDark:'#d6708f',pants:'#ee8fb0',shoe:'#f3c9a6',moons:true},o));
const MOM=o=>person(Object.assign({hair:'long',hairCol:'#3b2418',top:'#b8343a',topDark:'#8e2328',pants:'#262a33',shoe:'#3a2a22',coat:true},o));
const DAD=o=>person(Object.assign({hair:'short',hairCol:'#6b4a2e',top:'#c9b48a',topDark:'#a8936a',pants:'#30343c',shoe:'#3a2a22',coat:true,glasses:true,beard:true},o));

function ghostMask(x,y,s,o={}){
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 -190 C112 -190 142 -80 132 20 C122 122 72 202 0 212 C-72 202 -122 122 -132 20 C-142 -80 -112 -190 0 -190Z" fill="#f3f2ec" stroke="${OUT}" stroke-width="8"/>
  <path d="M-30 -150 Q0 -165 30 -150" stroke="#c9c7bd" stroke-width="6" fill="none"/>
  <path d="M-78 -62 C-42 -98 -8 -62 -18 -12 C-28 32 -72 34 -84 2 C-94 -28 -88 -50 -78 -62Z" fill="#0b0b0b"/>
  <path d="M78 -62 C42 -98 8 -62 18 -12 C28 32 72 34 84 2 C94 -28 88 -50 78 -62Z" fill="#0b0b0b"/>
  <path d="M-8 40 Q0 50 8 40" stroke="#0b0b0b" stroke-width="5" fill="none"/>
  <path d="M0 72 C30 72 38 110 34 150 C30 190 14 200 0 200 C-14 200 -30 190 -34 150 C-38 110 -30 72 0 72Z" fill="#0b0b0b"/>
  ${o.crack?'<path d="M40 -175 L28 -130 L46 -100 L30 -60" stroke="#555" stroke-width="5" fill="none"/>':''}
  </g>`}
function GHOST(o={}){
  let s='';
  s+=`<path d="M-175 -470 Q-250 -200 -240 0 L-195 -34 L-150 8 L-108 -28 L-64 12 L-20 -24 L22 12 L66 -28 L108 10 L150 -32 L195 8 L240 0 Q250 -200 175 -470 Q0 -545 -175 -470Z" fill="#0f0f13" stroke="#000" stroke-width="8"/>`;
  s+=`<path d="M-90 -440 Q-120 -220 -110 -20 M60 -440 Q90 -220 80 -30 M-10 -460 Q-20 -250 -14 -10" stroke="#26262f" stroke-width="10" fill="none"/>`;
  // Arme
  const R=o.knife?'M160 -420 Q260 -520 250 -640':'M160 -420 Q230 -300 210 -190';
  s+=`<path d="M-160 -420 Q-235 -300 -215 -190" stroke="#000" stroke-width="80" stroke-linecap="round" fill="none"/><path d="M-160 -420 Q-235 -300 -215 -190" stroke="#16161c" stroke-width="66" stroke-linecap="round" fill="none"/>`;
  s+=`<path d="${R}" stroke="#000" stroke-width="80" stroke-linecap="round" fill="none"/><path d="${R}" stroke="#16161c" stroke-width="66" stroke-linecap="round" fill="none"/>`;
  s+=`<circle cx="-215" cy="-190" r="36" fill="#0a0a0a" stroke="#000" stroke-width="6"/>`;
  if(o.knife){ s+=`<rect x="236" y="-690" width="30" height="70" rx="8" fill="#2a2a2a" stroke="#000" stroke-width="5"/><path d="M240 -690 L262 -690 L258 -900 Q250 -930 240 -900Z" fill="#cfd6de" stroke="#000" stroke-width="6"/><path d="M252 -700 L250 -890" stroke="#fff" stroke-width="4" opacity=".7"/><circle cx="250" cy="-640" r="40" fill="#0a0a0a" stroke="#000" stroke-width="6"/>`; }
  else s+=`<circle cx="210" cy="-190" r="36" fill="#0a0a0a" stroke="#000" stroke-width="6"/>`;
  // Kapuze
  s+=`<path d="M-180 -600 Q-190 -880 0 -895 Q190 -880 180 -600 Q175 -480 120 -440 L-120 -440 Q-175 -480 -180 -600Z" fill="#121216" stroke="#000" stroke-width="8"/>`;
  s+=`<path d="M-140 -610 Q-145 -820 0 -835 Q145 -820 140 -610 Q135 -500 0 -470 Q-135 -500 -140 -610Z" fill="#050507"/>`;
  s+=ghostMask(0,-655,.82,o);
  return `<g>${s}</g>`;
}
function PENNY(){let s='';
  s+=`<path d="M-30 -440 L-60 -900" stroke="#ddd" stroke-width="4"/><circle cx="-80" cy="-990" r="95" fill="#d8212b" stroke="${OUT}" stroke-width="7"/><path d="M-110 -1030 q20 -25 45 -20" stroke="#ff8a8a" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="#cfcfd6" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="#cfcfd6" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="66" ry="28" fill="#c22" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="66" ry="28" fill="#c22" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=arm('M-150 -400 Q-205 -300 -190 -205','#cfcfd6')+arm('M150 -400 Q205 -300 190 -205','#cfcfd6');
  s+=`<path d="M-152 -425 Q-170 -300 -142 -160 L142 -160 Q170 -300 152 -425 Q0 -475 -152 -425Z" fill="#d9d9e0" stroke="${OUT}" stroke-width="${SW}"/>`;
  for(const y of [-380,-300,-220]) s+=`<circle cx="0" cy="${y}" r="20" fill="#e0682a" stroke="${OUT}" stroke-width="5"/>`;
  s+=hand(-190,-205,'#fff')+hand(190,-205,'#fff');
  s+=`<path d="M-200 -440 Q-150 -400 -100 -440 Q-50 -400 0 -440 Q50 -400 100 -440 Q150 -400 200 -440 Q150 -490 100 -460 Q50 -500 0 -462 Q-50 -500 -100 -460 Q-150 -490 -200 -440Z" fill="#f1f1f1" stroke="${OUT}" stroke-width="6"/>`;
  s+=`<path d="M-160 -640 Q-230 -700 -250 -620 Q-215 -650 -205 -590 Q-235 -580 -230 -540 Q-190 -580 -150 -560Z" fill="#e0452a" stroke="${OUT}" stroke-width="6"/><path d="M160 -640 Q230 -700 250 -620 Q215 -650 205 -590 Q235 -580 230 -540 Q190 -580 150 -560Z" fill="#e0452a" stroke="${OUT}" stroke-width="6"/>`;
  s+=`<path d="M-150 -580 Q-160 -800 0 -805 Q160 -800 150 -580 Q140 -450 0 -445 Q-140 -450 -150 -580Z" fill="#f7f5f0" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<path d="M-70 -700 L-55 -560 M70 -700 L55 -560" stroke="#d8212b" stroke-width="6" opacity=".7"/>`;
  s+=eyePair(-610,56,40,14,{white:'#f3d34a',pupil:'#222'});
  s+=`<circle cx="0" cy="-555" r="26" fill="#d8212b" stroke="${OUT}" stroke-width="5"/>`;
  s+=`<path d="M-80 -505 Q0 -455 80 -505" stroke="#d8212b" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-80 -505 L-95 -600 M80 -505 L95 -600" stroke="#d8212b" stroke-width="7"/>`;
  return `<g>${s}</g>`}
function JASON(){let s='';
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="#2e3329" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="#2e3329" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="64" ry="27" fill="#3a2a1e" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="64" ry="27" fill="#3a2a1e" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=arm('M-155 -410 Q-215 -300 -195 -200','#4b5640',62)+arm('M155 -410 Q230 -330 235 -230','#4b5640',62);
  s+=`<path d="M-165 -430 Q-180 -300 -150 -160 L150 -160 Q180 -300 165 -430 Q0 -480 -165 -430Z" fill="#4b5640" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=hand(-195,-200,'#c79a86')+`<path d="M225 -240 L225 -560 Q240 -600 262 -570 L262 -240Z" fill="#b8c0c8" stroke="${OUT}" stroke-width="6"/><rect x="214" y="-250" width="56" height="90" rx="10" fill="#3a2a1e" stroke="${OUT}" stroke-width="5"/>`+hand(240,-215,'#c79a86');
  s+=`<path d="M-140 -600 Q-145 -790 0 -790 Q145 -790 140 -600 Q135 -455 0 -440 Q-135 -455 -140 -600Z" fill="#efe9d8" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<path d="M-20 -770 L0 -730 L20 -770Z M-90 -700 L-60 -680 L-90 -660Z M90 -700 L60 -680 L90 -660Z M-80 -540 L-50 -530 L-75 -505Z M80 -540 L50 -530 L75 -505Z" fill="#c8202a"/>`;
  s+=`<ellipse cx="-55" cy="-610" rx="30" ry="22" fill="#111"/><ellipse cx="55" cy="-610" rx="30" ry="22" fill="#111"/>`;
  for(const [x,y] of [[-25,-560],[0,-560],[25,-560],[-12,-520],[12,-520],[0,-485],[-40,-680],[40,-680],[0,-700]]) s+=`<circle cx="${x}" cy="${y}" r="7" fill="#111"/>`;
  return `<g>${s}</g>`}
function FREDDY(){let s='';const sk='#b85a48';
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="#4a3a2c" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="#4a3a2c" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="62" ry="26" fill="#2a1e16" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="62" ry="26" fill="#2a1e16" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=arm('M-150 -400 Q-205 -300 -190 -205','#a5222c')+arm('M150 -400 Q230 -330 240 -250','#a5222c');
  s+=`<clipPath id="fsw"><path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z"/></clipPath>`;
  s+=`<path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="#a5222c" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<g clip-path="url(#fsw)">${[-420,-350,-280,-210].map(y=>`<rect x="-170" y="${y}" width="340" height="34" fill="#2d5a32"/>`).join('')}</g><path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="none" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=hand(-190,-205,sk);
  s+=`<g transform="translate(245 -255)">${[-36,-12,12,36].map(a=>`<path d="M0 0 L${Math.sin(a*Math.PI/180)*30} -150" transform="rotate(${a})" stroke="#cfd6de" stroke-width="9" stroke-linecap="round"/>`).join('')}<circle r="38" fill="#5a3d26" stroke="${OUT}" stroke-width="6"/></g>`;
  s+=`<circle cx="0" cy="-600" r="148" fill="${sk}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<path d="M-90 -560 q20 -30 45 -5 q10 25 -20 30Z M60 -680 q30 -10 40 20 q-20 20 -40 -20Z M30 -520 q25 -5 30 20 q-25 10 -30 -20Z M-110 -650 q15 10 5 35Z" fill="#7a2e24"/>`;
  s+=eyePair(-600,56,36,12,{white:'#f0e6c8'});
  s+=`<path d="M-60 -505 Q0 -470 60 -505" stroke="${OUT}" stroke-width="9" fill="none"/><path d="M-40 -500 L-40 -488 M-15 -493 L-15 -480 M15 -493 L15 -480 M40 -500 L40 -488" stroke="#eee" stroke-width="6"/>`;
  s+=`<ellipse cx="0" cy="-705" rx="245" ry="46" fill="#5b3a22" stroke="${OUT}" stroke-width="${SW}"/><path d="M-135 -712 Q-150 -870 0 -870 Q150 -870 135 -712Z" fill="#6b4529" stroke="${OUT}" stroke-width="${SW}"/><path d="M-133 -740 L133 -740" stroke="#2a1a10" stroke-width="22"/>`;
  return `<g>${s}</g>`}
function CHUCKY(){let s='';const sk='#f2d0b4';
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="#3c6fb4" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="#3c6fb4" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="62" ry="26" fill="#ddd" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="62" ry="26" fill="#ddd" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=arm('M-150 -400 Q-205 -300 -190 -205','#e9e9e9')+arm('M150 -400 Q205 -300 190 -205','#e9e9e9');
  s+=`<clipPath id="csw"><path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z"/></clipPath>`;
  s+=`<path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="#e9e9e9" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<g clip-path="url(#csw)">${[['#d8212b',-430],['#2a6fd1',-400],['#f2c230',-370],['#2e9a4a',-340]].map(([c,y])=>`<rect x="-170" y="${y}" width="340" height="20" fill="${c}"/>`).join('')}<path d="M-120 -330 L120 -330 L130 -150 L-130 -150Z" fill="#3c6fb4"/><rect x="-80" y="-320" width="160" height="90" rx="10" fill="#3466a8" stroke="${OUT}" stroke-width="4"/></g><path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="none" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=hand(-190,-205,sk)+hand(190,-205,sk);
  s+=`<circle cx="0" cy="-600" r="148" fill="${sk}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<path d="M-165 -600 Q-210 -700 -150 -760 Q-160 -820 -80 -800 Q-60 -860 0 -820 Q60 -870 90 -800 Q170 -820 150 -750 Q215 -700 165 -600 Q140 -690 80 -700 Q30 -740 -20 -705 Q-90 -730 -165 -600Z" fill="#d6462a" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=eyePair(-600,56,40,15,{pupil:'#2a5fd0'});
  s+=brows(-655,56,'angry');
  s+=`<path d="M-100 -660 L-40 -520 M-95 -620 L-70 -630 M-80 -585 L-55 -595 M-65 -550 L-42 -560" stroke="#8a2a2a" stroke-width="5"/>`;
  for(const [x,y] of [[-70,-545],[-90,-535],[70,-545],[90,-535],[80,-555]]) s+=`<circle cx="${x}" cy="${y}" r="4" fill="#c27a50"/>`;
  s+=`<path d="M-55 -500 Q0 -470 55 -510" stroke="${OUT}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  return `<g>${s}</g>`}
// Jeff the Killer (eigener Cartoon-Stil): weißer Hoodie, schwarze Haare, kreideweißes Gesicht, keine Lider, eingeschnittenes Grinsen. Ohne Blut.
function jeffHead(o={}){let s='';const pr=o.pr===undefined?11:o.pr, dx=o.dx||0, dy=o.dy||0;
  s+=`<path d="M-175 -640 Q-230 -520 -205 -380 L-170 -430 L-150 -370 L-130 -440 Q-150 -560 -150 -620Z M175 -640 Q230 -520 205 -380 L170 -430 L150 -370 L130 -440 Q150 -560 150 -620Z" fill="#0b0b0d" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<circle cx="0" cy="-600" r="152" fill="#f4f3ee" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-80" cy="-520" rx="30" ry="12" fill="#d9d6cf"/><ellipse cx="80" cy="-520" rx="30" ry="12" fill="#d9d6cf"/>`;
  for(const sx of [-1,1]){const cx=sx*60;
    s+=`<circle cx="${cx}" cy="-600" r="58" fill="#141414"/><circle cx="${cx}" cy="-600" r="46" fill="#fbfbf6" stroke="#2a0d0d" stroke-width="4"/>`;
    s+=`<path d="M${cx-44} ${-592} l18 2 l8 -6 M${cx+42} ${-610} l-16 4 l-6 -8 M${cx-20} ${-560} l8 -12 M${cx+24} ${-562} l-6 -14" stroke="#c43a3a" stroke-width="3" fill="none"/>`;
    s+=`<circle cx="${cx+dx}" cy="${-600+dy}" r="${pr}" fill="#111"/>`; if(pr>4) s+=`<circle cx="${cx+dx-3}" cy="${-604+dy}" r="3" fill="#fff"/>`;}
  // Grinsen bis zu den Ohren
  s+=`<path d="M-138 -545 Q-120 -520 -100 -515 Q0 -440 100 -515 Q120 -520 138 -545 Q118 -500 100 -500 Q0 -405 -100 -500 Q-118 -500 -138 -545Z" fill="#2a0707" stroke="${OUT}" stroke-width="6"/>`;
  s+=`<path d="M-96 -505 L-80 -486 L-64 -496 L-48 -474 L-32 -486 L-16 -464 L0 -476 L16 -464 L32 -486 L48 -474 L64 -496 L80 -486 L96 -505" fill="none" stroke="#f2efe6" stroke-width="7" stroke-linejoin="round"/>`;
  s+=`<path d="M-138 -545 L-152 -560 M138 -545 L152 -560" stroke="#5a1414" stroke-width="6" stroke-linecap="round"/>`;
  s+=`<path d="M-160 -620 Q-170 -790 0 -790 Q170 -790 160 -620 Q150 -690 110 -700 L120 -640 Q80 -700 40 -715 L50 -660 Q10 -715 -30 -712 L-40 -650 Q-70 -710 -110 -700 L-120 -630 Q-140 -680 -160 -620Z" fill="#0b0b0d" stroke="${OUT}" stroke-width="${SW}"/>`;
  return s}
function JEFF(o={}){let s='';const HO='#ecebe6', HD='#c9c8c2', SK='#f4f3ee';
  s+=`<rect x="-95" y="-175" width="80" height="168" rx="22" fill="#1b1b20" stroke="${OUT}" stroke-width="${SW}"/><rect x="15" y="-175" width="80" height="168" rx="22" fill="#1b1b20" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="-62" cy="-6" rx="62" ry="26" fill="#d8d6d0" stroke="${OUT}" stroke-width="${SW}"/><ellipse cx="62" cy="-6" rx="62" ry="26" fill="#d8d6d0" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<ellipse cx="0" cy="-440" rx="160" ry="70" fill="${HD}" stroke="${OUT}" stroke-width="${SW}"/>`;
  const R=o.knife?'M150 -400 Q245 -470 240 -600':'M150 -400 Q205 -300 190 -205';
  s+=arm('M-150 -400 Q-205 -300 -190 -205',HO)+arm(R,HO);
  s+=`<path d="M-152 -425 Q-165 -300 -142 -160 L142 -160 Q165 -300 152 -425 Q0 -475 -152 -425Z" fill="${HO}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=`<path d="M-80 -272 L80 -272 L96 -190 L-96 -190Z" fill="${HD}" stroke="${OUT}" stroke-width="5"/><path d="M-32 -425 L-36 -330 M32 -425 L36 -330" stroke="#888" stroke-width="7" stroke-linecap="round"/>`;
  s+=`<path d="M-120 -360 q20 10 30 -6 M90 -230 q16 8 26 -4 M40 -400 q10 12 24 4" stroke="#9a948a" stroke-width="6" fill="none" opacity=".8"/>`;
  s+=hand(-190,-205,SK);
  if(o.knife) s+=`<rect x="226" y="-660" width="30" height="72" rx="8" fill="#2a2a2a" stroke="#000" stroke-width="5"/><path d="M230 -660 L254 -660 L250 -880 Q242 -910 230 -880Z" fill="#cfd6de" stroke="#000" stroke-width="6"/><path d="M243 -670 L241 -870" stroke="#fff" stroke-width="4" opacity=".7"/>`+hand(240,-600,SK);
  else s+=hand(190,-205,SK);
  s+=`<rect x="-36" y="-470" width="72" height="50" fill="${SK}" stroke="${OUT}" stroke-width="${SW}"/>`;
  s+=jeffHead(o);
  return `<g>${s}</g>`}
// Nebenfiguren Folge „Schlafsaal 4“
const BEN=o=>person(Object.assign({hair:'short',hairCol:'#e0b04a',top:'#3e8e5a',topDark:'#2e6c44'},o));
const MO=o=>person(Object.assign({hair:'short',hairCol:'#1d1410',skin:'#b07a52',top:'#7a5ad0',topDark:'#5c40a8'},o));
const LINA=o=>person(Object.assign({hair:'long',hairCol:'#2a1a12',top:'#e0577a',topDark:'#b83e5e'},o));
const TEACH=o=>person(Object.assign({hair:'short',hairCol:'#7a7a7a',top:'#4a5c78',topDark:'#38475e',pants:'#30343c',shoe:'#3a2a22',coat:true,glasses:true},o));
