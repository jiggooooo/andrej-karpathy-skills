// Gruselroulette-Intro – wiederverwendbare Komponente.
// Nutzung: Intro.build(svgGroup, {monster:'GHOSTFACE'}, TIMING); dann pro Bild Intro.set(t) -> {sc,tx,ty,flash,red,dim,sub}
// TIMING kommt aus timing.json (gleiche Datei erzeugt die Klick-Töne -> Bild und Ton immer synchron).
(function(){
const MONSTERS={PENNYWISE:PENNY,JASON:JASON,FREDDY:FREDDY,CHUCKY:CHUCKY,GHOSTFACE:GHOST,JEFF:JEFF,JACK:JACK};
const ORDER=['PENNYWISE','JASON','FREDDY','CHUCKY','GHOSTFACE','JEFF','JACK'];
const PITCH=360;
let T,TGT,G,knots;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ramp=(t,a,b)=>cl((t-a)/(b-a));
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function slotSVG(i,name){
  return `<g id="iSlot${i}">
   <g class="aura" opacity="0"><ellipse cx="0" cy="1080" rx="330" ry="560" fill="url(#iAura)"/></g>
   <g class="card">
    <rect class="frame" x="-168" y="640" width="336" height="880" rx="26" fill="#170707" stroke="#4a1010" stroke-width="9"/>
    <path d="M-40 650 L40 650 L150 1500 L-150 1500Z" fill="url(#iCone)" opacity=".55"/><ellipse cx="0" cy="1480" rx="140" ry="26" fill="#3a1010"/>
    <g transform="translate(0 1478) scale(.66)">${MONSTERS[name]({knife:true})}</g>
    <rect x="-130" y="662" width="260" height="58" rx="10" fill="#000" stroke="#fff" stroke-width="4"/>
    <text x="0" y="704" text-anchor="middle" font-size="34" fill="#fff">${name}</text>
    <rect class="shade" x="-172" y="636" width="344" height="888" rx="28" fill="#000" opacity="0"/>
   </g></g>`;
}
// Position des Streifens: Kartengrenze passiert den Zeiger genau bei jedem Klick (p = k+0.5).
function pos(t){
  if(t>=T.lock){const d=t-T.lock; return TGT+0.07*Math.sin(Math.min(d,.25)/.25*Math.PI)*Math.exp(-d*6);}  // Einrasten mit kleinem Nachfedern
  for(let i=1;i<knots.length;i++){const [a,pa]=knots[i-1],[b,pb]=knots[i];
    if(t<b){let x=(t-a)/(b-a); if(i===knots.length-1) x=Math.pow(x,2.2); return pa+(pb-pa)*x;}}
  return TGT;
}
window.Intro={
  build(root,cfg,timing){
    T=timing; TGT=T.target; G=root;
    const ti=ORDER.indexOf(cfg.monster); if(ti<0) throw new Error('Unbekanntes Monster '+cfg.monster);
    const c0=T.clicks[0], c1=T.clicks[1];
    knots=[[0,0.5-c0/(c1-c0)],...T.clicks.map((c,k)=>[c,k+0.5]),[T.lock,TGT]];
    let s=`<defs><radialGradient id="iAura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff1a1a" stop-opacity=".85"/><stop offset=".6" stop-color="#c00000" stop-opacity=".35"/><stop offset="1" stop-color="#900" stop-opacity="0"/></radialGradient>
      <linearGradient id="iCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c8" stop-opacity=".45"/><stop offset="1" stop-color="#fff1c8" stop-opacity="0"/></linearGradient>
      <linearGradient id="iBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0505"/><stop offset=".5" stop-color="#0c0303"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
      <rect x="-600" y="-600" width="2280" height="3120" fill="url(#iBg)"/>
      <ellipse cx="540" cy="1520" rx="700" ry="90" fill="#2a0808" opacity=".7"/><ellipse id="iSiren" cx="540" cy="200" rx="900" ry="700" fill="url(#iAura)" opacity="0"/><filter id="iMb" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur id="iMbV" stdDeviation="0 0"/></filter><g id="iStrip" filter="url(#iMb)">`;
    for(let i=0;i<=TGT+2;i++){ const name=ORDER[((i-TGT+ti)%ORDER.length+ORDER.length)%ORDER.length]; s+=slotSVG(i,name); }
    s+=`</g><g id="iPtr"><rect x="532" y="600" width="16" height="940" fill="#ffd21f" opacity=".85"/><path d="M490 560 L590 560 L540 625Z" fill="#ffd21f" stroke="#000" stroke-width="7"/></g>
      <text x="540" y="365" text-anchor="middle" font-size="150" fill="#fff" stroke="#000" stroke-width="16" paint-order="stroke">GRUSEL</text>
      <text x="540" y="505" text-anchor="middle" font-size="150" fill="#ff2626" stroke="#000" stroke-width="16" paint-order="stroke">ROULETTE</text>`;
    root.innerHTML=s; this.cfg=cfg;
  },
  set(t){
    const p=pos(t), L=T.lock, locked=t>=L;
    const sel=ease(ramp(t,L,L+.28));
    const v=Math.abs(pos(t+1/60)-pos(t-1/60))*30*PITCH;    // px/s -> Bewegungsunschaerfe
    document.getElementById('iMbV').setAttribute('stdDeviation',`${Math.min(38,v*.007).toFixed(1)} 0`);
    {const S=T.siren; const c=.5-.5*Math.cos(2*Math.PI*t/S.period); document.getElementById('iSiren').setAttribute('opacity',t<S.stop? (.15+.45*c)*Math.min(1,t/.12):0);}
    document.getElementById('iPtr').setAttribute('opacity',1-ramp(t,L+.05,L+.3));                       // 3,2–3,5 s: Auswahl hervorheben
    for(let i=0;i<=TGT+2;i++){
      const g=document.getElementById('iSlot'+i), x=540+(i-p)*PITCH;
      g.style.display=(x<-320||x>1400)?'none':''; g.setAttribute('transform',`translate(${x} 0)`);
      const isT=i===TGT, card=g.querySelector('.card');
      if(isT){ const k=1+.25*sel; card.setAttribute('transform',`translate(0 1080) scale(${k}) translate(0 -1080)`);
        g.querySelector('.aura').setAttribute('opacity',sel*(.85+.15*Math.sin(t*9)));
        g.querySelector('.frame').setAttribute('stroke',locked?'#ff2626':'#4a1010'); }
      else card.removeAttribute('transform');
      g.querySelector('.shade').setAttribute('opacity', locked? (isT?0:.78*sel) : (Math.abs(i-p)<.5?0:.5));
      if(isT) g.parentNode.appendChild(g);                   // ausgewählte Karte nach vorn
    }
    // Kamera: Herzschlag-Puls, Einrasten-Wackler, am Ende Zoom ins Monster
    let sc=1, fy=1060, py=1060;
    for(const b of T.beats){const d=t-b; if(d>=0&&d<.4) sc+=.012*Math.exp(-d*12)+(d>.17?.008*Math.exp(-(d-.17)*14):0);}
    sc+=.08*ease(ramp(t,L,L+.3));
    const push=ease(ramp(t,4.45,T.intro)); sc+=push*1.6; fy=1060-push*30;
    let sx=0,sy=0,sr=0; {const d=t-L; if(d>=0&&d<.6){const k=1.4*Math.exp(-d*7)*28; sx=k*Math.sin(d*90); sy=k*Math.cos(d*77); sr=k*.04*Math.sin(d*60);}}
    const flash=t>=L?Math.min(.6,.42*Math.exp(-(t-L)*10)):0;
    const red=t>=L?.75*Math.exp(-(t-L)*2.2):0;
    const dim=ramp(t,4.55,T.intro)*.95;
    const dip=t<L?ramp(t,2.55,3.0)*.6:0;                   // Spannung: Bild dunkler kurz vor dem Einrasten
    return {sc,tx:540-540*sc+sx,ty:py-fy*sc+sy,rot:sr,flash,red,dim,dip};
  }
};
})();
