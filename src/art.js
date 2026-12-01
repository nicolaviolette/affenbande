/* ===== Zeichnungen (SVG) ===== */
const ICO = {
 book:'M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 17h9M8 8h6',
 bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
 peak:'M2 20l7-12 4 6 3-4 6 10zM9 8l2 3',
 flag:'M5 21V4M5 4h11l-2 4 2 4H5',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
 shoe:'M3 16c0-3 1-6 3-8l3 3c2 0 4-2 5-2 3 2 7 4 7 7v1H3z',
 fire:'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z',
 tent:'M12 4L2 20h20zM12 4v16M8 20l4-7 4 7',
 star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
 crown:'M3 8l4 4 5-7 5 7 4-4-2 11H5zM5 19h14',
 medal:'M8 3h8l-2 6h-4zM12 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 12v4',
 rope:'M6 3c6 3-6 6 0 9s-6 6 0 9M18 3c-6 3 6 6 0 9s6 6 0 9',
 swap:'M4 8h14l-4-4M20 16H6l4 4',
 cards:'M7 3h10v14H7zM4 6v14h10',
 heart:'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',
 shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
 home:'M3 11l9-7 9 7v9h-6v-6H9v6H3z',
 cal:'M4 6h16v14H4zM4 10h16M9 3v5M15 3v5',
 map:'M3 19l5-14 4 8 3-5 6 11z',
 target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
 pen:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
 lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
 plus:'M12 5v14M5 12h14',
 x:'M6 6l12 12M18 6L6 18',
 check:'M4 12l5 5L20 6',
 back:'M15 5l-7 7 7 7',
 users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 0 0 0-6M22 20c0-3-2-5-5-5',
 chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',
 bolt:'M13 2L4 14h7l-1 8 9-12h-7z',
 gift:'M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z'
};
const ic=(n,s=20,sw=2)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[n]||ICO.star}"/></svg>`;

let _seed=7;const rnd=()=>(_seed=_seed*16807%2147483647)/2147483647;
const HOLDC=['#ff7a1a','#1f8fd0','#e63946','#ffc93c','#2f9e6a','#8a5cd6','#ff6fb5','#20c3b0'];

/* Affe (hängend, für Szene) */
const MONKEY_SYM=`<symbol id="mk" viewBox="-40 -10 80 130"><path d="M-6 30 C-10 10 -14 0 -8 -6" stroke="#7a4a2b" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-8" cy="-6" r="5" fill="#7a4a2b"/><path d="M8 32 C22 36 26 50 20 60" stroke="#7a4a2b" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="58" rx="16" ry="20" fill="#8a5a3b"/><ellipse cx="0" cy="62" rx="9" ry="12" fill="#f2d2b0"/><path d="M-10 74 C-16 88 -12 96 -6 100M10 74 C18 86 14 96 8 98" stroke="#7a4a2b" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M4 76 C30 90 34 112 20 116" stroke="#7a4a2b" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-15" cy="28" r="7" fill="#8a5a3b"/><circle cx="15" cy="28" r="7" fill="#8a5a3b"/><circle cx="-15" cy="28" r="3.5" fill="#f2d2b0"/><circle cx="15" cy="28" r="3.5" fill="#f2d2b0"/><circle cx="0" cy="30" r="15" fill="#8a5a3b"/><ellipse cx="0" cy="34" rx="10" ry="9" fill="#f2d2b0"/><circle cx="-5" cy="28" r="5.5" fill="#f2d2b0"/><circle cx="5" cy="28" r="5.5" fill="#f2d2b0"/><circle cx="-5" cy="29" r="2" fill="#222"/><circle cx="5" cy="29" r="2" fill="#222"/><path d="M-4 37 Q0 40 4 37" stroke="#5a3520" stroke-width="1.6" fill="none" stroke-linecap="round"/></symbol>`;

function heroScene(small){
  _seed=11;
  let holds='';
  for(let i=0;i<70;i++){const x=rnd()*1200,y=330+rnd()*130;const r=5+rnd()*9;const c=HOLDC[i%8];
    holds+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(1)}" ry="${(r*.75).toFixed(1)}" fill="${c}"/><ellipse cx="${(x-r*.3).toFixed(0)}" cy="${(y-r*.3).toFixed(0)}" rx="${(r*.35).toFixed(1)}" ry="${(r*.2).toFixed(1)}" fill="#fff" opacity=".45"/>`}
  let tall='';
  for(let i=0;i<26;i++){const y=40+i*11+rnd()*8,x=960+rnd()*220;const r=5+rnd()*8;tall+=`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(1)}" ry="${(r*.8).toFixed(1)}" fill="${HOLDC[(i*3)%8]}"/>`}
  const rope=(x,len,cls,delay,scale)=>`<g class="swing ${cls}" style="transform-origin:${x}px 0px;animation-delay:${delay}s"><line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="var(--rope)" stroke-width="4"/><use href="#mk" x="${x-40*scale}" y="${len-12*scale}" width="${80*scale}" height="${130*scale}"/></g>`;
  const birds=[0,1,2].map(i=>`<path class="bird b${i}" d="M0 0q8 -7 16 0q8 -7 16 0" stroke="var(--birdc)" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
  return `<svg class="hero-svg" viewBox="0 0 1200 460" preserveAspectRatio="${small?'xMidYMin slice':'xMidYMax slice'}" aria-hidden="true">
  <defs>${MONKEY_SYM}<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--wall1)"/><stop offset="1" style="stop-color:var(--wall2)"/></linearGradient></defs>
  <rect width="1200" height="460" fill="url(#sky)"/>
  <circle cx="1040" cy="80" r="34" fill="var(--sun)"/>
  <path d="M0 260 L120 150 L200 210 L330 90 L430 190 L520 130 L640 230 L760 120 L880 210 L1000 140 L1200 250 V460 H0Z" fill="var(--mt3)"/>
  <path d="M290 128 L330 90 L372 132 L350 124 L330 140 L312 126Z M720 158 L760 120 L798 156 L778 150 L760 164 L742 150Z" fill="var(--snow)"/>
  <path d="M0 300 L160 200 L260 260 L400 170 L560 280 L700 200 L860 290 L1000 210 L1200 300 V460 H0Z" fill="var(--mt2)"/>
  <path d="M370 196 L400 170 L432 200 L414 194 L400 206 L386 196Z M670 222 L700 200 L728 222 L712 218 L700 228 L688 220Z" fill="var(--snow)" opacity=".9"/>
  <path d="M0 330 Q200 270 380 320 T760 310 T1200 320 V460 H0Z" fill="var(--mt1)"/>
  <g stroke="var(--frame)" stroke-width="10">${[0,1,2,3,4,5,6].map(i=>`<line x1="${i*200}" y1="0" x2="${i*200}" y2="320"/>`).join('')}<line x1="0" y1="160" x2="1200" y2="160" stroke-width="6"/></g>
  ${birds}
  <path d="M0 316 H1200 V460 H0Z" fill="url(#wood)"/>
  <g stroke="var(--seam)" stroke-width="2">${[1,2,3,4,5].map(i=>`<line x1="${i*200}" y1="316" x2="${i*200}" y2="460"/>`).join('')}<line x1="0" y1="390" x2="1200" y2="390"/></g>
  <path d="M940 0 H1200 V460 H900 L960 316Z" fill="url(#wood)"/><path d="M940 0 L900 460" stroke="var(--seam)" stroke-width="3"/>
  ${holds}${tall}
  <rect x="0" y="0" width="1200" height="14" fill="var(--frame)"/>
  ${rope(690,150,'s1',0,1.0)}${rope(830,110,'s2',-1.2,.85)}${rope(1080,210,'s3',-.6,1.1)}
  </svg>`;
}

/* ---- Tierzeichner für Karten & Avatare (Box 200×160) ---- */
function drawMonkey(c,o={}){
  const f=c[0],s=c[1];
  let fur=o.fur?`<path d="M58 78 l-8 -6 l8 -4 l-6 -9 l10 0 l-2 -10 l10 4 l2 -10 l8 6 l6 -9 l6 9 l8 -6 l2 10 l10 -4 l-2 10 l10 0 l-6 9 l8 4 l-8 6z" fill="${f}"/>`:'';
  let face=`<ellipse cx="100" cy="88" rx="27" ry="23" fill="${s}"/><circle cx="88" cy="75" r="14" fill="${s}"/><circle cx="112" cy="75" r="14" fill="${s}"/>`;
  if(o.face==='mandrill')face+=`<path d="M100 66 V96" stroke="#d94a3a" stroke-width="9" stroke-linecap="round"/><path d="M84 82 q-4 10 2 16M116 82 q4 10 -2 16" stroke="#4a7fd1" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(o.face==='snow')face=`<ellipse cx="100" cy="86" rx="25" ry="23" fill="${s}"/>`;
  const gold=o.gold?`<g fill="#fff6c9">${[[40,40],[160,50],[150,130],[48,128]].map(([x,y])=>`<path d="M${x} ${y-9}l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>`).join('')}</g>`:'';
  return `${gold}<path d="M82 128 C66 110 58 70 50 34" stroke="${f}" stroke-width="13" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="30" rx="15" ry="10" fill="#ffc93c"/><circle cx="50" cy="34" r="8" fill="${f}"/>
  <path d="M118 128 C140 128 150 150 168 146" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="100" cy="142" rx="30" ry="26" fill="${f}"/><ellipse cx="100" cy="146" rx="17" ry="18" fill="${s}" opacity=".9"/>
  <circle cx="62" cy="74" r="13" fill="${f}"/><circle cx="138" cy="74" r="13" fill="${f}"/><circle cx="62" cy="74" r="7" fill="${s}"/><circle cx="138" cy="74" r="7" fill="${s}"/>
  ${fur}<circle cx="100" cy="78" r="37" fill="${f}"/>${face}
  <circle cx="89" cy="77" r="4.6" fill="#1b1b1b"/><circle cx="111" cy="77" r="4.6" fill="#1b1b1b"/><circle cx="90.5" cy="75.5" r="1.5" fill="#fff"/><circle cx="112.5" cy="75.5" r="1.5" fill="#fff"/>
  <ellipse cx="96" cy="90" rx="2" ry="1.4" fill="#5a3520"/><ellipse cx="104" cy="90" rx="2" ry="1.4" fill="#5a3520"/>
  <path d="M90 98 Q100 106 110 98" stroke="#5a3520" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}
function drawGoat(c,o={}){
  const f=c[0],s=c[1];let horns='';
  if(o.horn==='big')horns=`<path d="M86 52 C70 20 50 14 34 24" stroke="#6b5a44" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M114 52 C130 20 150 14 166 24" stroke="#6b5a44" stroke-width="12" fill="none" stroke-linecap="round"/>${[0,1,2,3].map(i=>`<path d="M${74-i*9} ${36-i*4} l8 6M${126+i*9} ${36-i*4} l-8 6" stroke="#4e4030" stroke-width="2.4"/>`).join('')}`;
  if(o.horn==='hook')horns=`<path d="M88 52 V24 q0 -10 -10 -8" stroke="#2b2420" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M112 52 V24 q0 -10 10 -8" stroke="#2b2420" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if(o.horn==='wide')horns=`<path d="M80 56 C56 50 40 38 44 22" stroke="#e9e1d3" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M120 56 C144 50 160 38 156 22" stroke="#e9e1d3" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const crown=o.crown?`<path d="M80 22 l6 -14 8 10 6 -14 6 14 8 -10 6 14z" fill="#ffc93c" stroke="#b8860b" stroke-width="2"/>`:'';
  const fur=o.fur?`<path d="M64 110 q-6 26 10 40 q14 -6 26 2 q12 -8 26 -2 q16 -14 10 -40z" fill="${f}"/>`:'';
  return `<ellipse cx="100" cy="146" rx="46" ry="24" fill="${f}"/>${fur}${horns}${crown}
  <path d="M60 66 q-22 -4 -26 6 q14 8 30 4z" fill="${f}"/><path d="M140 66 q22 -4 26 6 q-14 8 -30 4z" fill="${f}"/>
  <path d="M70 60 Q100 40 130 60 L124 112 Q100 132 76 112Z" fill="${f}"/>
  <path d="M84 98 Q100 92 116 98 L114 118 Q100 128 86 118Z" fill="${s}"/>
  ${o.horn==='hook'?`<path d="M84 62 L90 100 M116 62 L110 100" stroke="#2b2420" stroke-width="6" opacity=".8"/>`:''}
  <circle cx="86" cy="76" r="5" fill="#1b1b1b"/><circle cx="114" cy="76" r="5" fill="#1b1b1b"/><circle cx="87.5" cy="74.5" r="1.6" fill="#fff"/><circle cx="115.5" cy="74.5" r="1.6" fill="#fff"/>
  <ellipse cx="94" cy="108" rx="2.5" ry="2" fill="#3a2a20"/><ellipse cx="106" cy="108" rx="2.5" ry="2" fill="#3a2a20"/>
  ${o.horn==='big'?`<path d="M94 124 q6 20 12 0" fill="${f}" stroke="#4e4030" stroke-width="1.5"/>`:''}`;
}
function drawRodent(c,o={}){
  const f=c[0],s=c[1];
  const ears=o.ears==='long'?`<ellipse cx="82" cy="34" rx="10" ry="30" fill="${f}" transform="rotate(-12 82 34)"/><ellipse cx="118" cy="34" rx="10" ry="30" fill="${f}" transform="rotate(12 118 34)"/><ellipse cx="82" cy="36" rx="5" ry="22" fill="#f6c6cf" transform="rotate(-12 82 36)"/><ellipse cx="118" cy="36" rx="5" ry="22" fill="#f6c6cf" transform="rotate(12 118 36)"/>`:`<circle cx="74" cy="60" r="10" fill="${f}"/><circle cx="126" cy="60" r="10" fill="${f}"/><circle cx="74" cy="60" r="5" fill="${s}"/><circle cx="126" cy="60" r="5" fill="${s}"/>`;
  const glasses=o.glasses?`<circle cx="88" cy="82" r="9" fill="none" stroke="#333" stroke-width="2.5"/><circle cx="112" cy="82" r="9" fill="none" stroke="#333" stroke-width="2.5"/><path d="M97 82 h6" stroke="#333" stroke-width="2.5"/>`:'';
  const stroke=o.ears==='long'?'stroke="#cfd8e3" stroke-width="2"':'';
  return `<ellipse cx="100" cy="134" rx="44" ry="32" fill="${f}" ${stroke}/><ellipse cx="100" cy="140" rx="26" ry="22" fill="${s}"/>
  ${ears}<ellipse cx="100" cy="86" rx="34" ry="30" fill="${f}" ${stroke}/><ellipse cx="100" cy="98" rx="18" ry="13" fill="${s}"/>
  <circle cx="88" cy="82" r="4.5" fill="#1b1b1b"/><circle cx="112" cy="82" r="4.5" fill="#1b1b1b"/><circle cx="89.3" cy="80.5" r="1.4" fill="#fff"/><circle cx="113.3" cy="80.5" r="1.4" fill="#fff"/>${glasses}
  <ellipse cx="100" cy="94" rx="4.5" ry="3" fill="#5a3a2a"/>${o.ears==='long'?'':`<rect x="95" y="100" width="10" height="9" rx="2" fill="#fff" stroke="#c9b28f"/>`}
  <ellipse cx="80" cy="150" rx="9" ry="6" fill="${f}"/><ellipse cx="120" cy="150" rx="9" ry="6" fill="${f}"/>`;
}
function drawBird(c){
  const f=c[0],s=c[1];
  return `<path d="M36 150 L70 110 L110 120 Z" fill="${f}" opacity=".9"/><ellipse cx="96" cy="108" rx="42" ry="30" fill="${f}"/>
  <path d="M70 96 Q100 70 140 100 Q110 120 70 116Z" fill="${f}" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
  <path d="M74 100 q24 -16 52 2" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none"/>
  <circle cx="132" cy="70" r="24" fill="${f}"/><path d="M152 66 L182 76 L152 82Z" fill="${s}"/>
  <circle cx="138" cy="66" r="6" fill="#fff"/><circle cx="140" cy="66" r="3.4" fill="#111"/>
  <path d="M92 136 v14 M104 136 v14" stroke="${s}" stroke-width="4" stroke-linecap="round"/><path d="M86 152 h12 M98 152 h12" stroke="${s}" stroke-width="4" stroke-linecap="round"/>`;
}
function drawCat(c,o={}){
  const f=c[0],s=c[1];
  const tufts=o.tufts?`<path d="M64 36 l-4 -16 M136 36 l4 -16" stroke="#2b2420" stroke-width="4" stroke-linecap="round"/>`:'';
  const spots=o.spots?`<g fill="#8a8f96">${[[80,70],[120,68],[70,94],[130,96],[90,140],[116,146],[76,132],[126,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#8a8f96" stroke-width="2.5"/>`).join('')}</g>`:'';
  return `<path d="M140 150 C176 150 182 120 168 104" stroke="${f}" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="138" rx="42" ry="28" fill="${f}"/>
  <path d="M62 64 L66 30 L90 52Z M138 64 L134 30 L110 52Z" fill="${f}"/>${tufts}<path d="M68 56 L70 40 L82 52Z M132 56 L130 40 L118 52Z" fill="#f2a7b5"/>
  <ellipse cx="100" cy="82" rx="42" ry="36" fill="${f}"/><ellipse cx="100" cy="98" rx="22" ry="15" fill="${s}"/>${spots}
  <ellipse cx="85" cy="80" rx="6" ry="7" fill="#c5e86c"/><ellipse cx="115" cy="80" rx="6" ry="7" fill="#c5e86c"/><ellipse cx="85" cy="80" rx="2" ry="6" fill="#111"/><ellipse cx="115" cy="80" rx="2" ry="6" fill="#111"/>
  <path d="M96 92 h8 l-4 5z" fill="#d86b7d"/><path d="M100 97 q-5 6 -10 3 M100 97 q5 6 10 3" stroke="#5a3a2a" stroke-width="2" fill="none"/>
  <path d="M74 96 h-22 M74 100 l-20 4 M126 96 h22 M126 100 l20 4" stroke="#fff" stroke-width="1.5" opacity=".8"/>`;
}
function drawLizard(c){
  const f=c[0],s=c[1];
  return `<g transform="rotate(-28 100 90)"><path d="M100 128 C100 150 80 160 70 150" stroke="${f}" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M82 74 l-26 -14 M118 74 l26 -14 M84 116 l-26 14 M116 116 l26 14" stroke="${f}" stroke-width="9" stroke-linecap="round"/>
  ${[[56,60],[144,60],[58,130],[142,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${f}"/>`).join('')}
  <ellipse cx="100" cy="96" rx="22" ry="40" fill="${f}"/><ellipse cx="100" cy="46" rx="18" ry="20" fill="${f}"/>
  ${[[94,84],[106,100],[96,114],[104,72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${s}"/>`).join('')}
  <circle cx="90" cy="40" r="5" fill="#fff"/><circle cx="110" cy="40" r="5" fill="#fff"/><circle cx="90" cy="40" r="2.6" fill="#111"/><circle cx="110" cy="40" r="2.6" fill="#111"/>
  <path d="M92 54 q8 5 16 0" stroke="#111" stroke-width="2" fill="none"/></g>`;
}
function drawSpider(c){
  const f=c[0],s=c[1];let legs='';
  [[-1,0],[1,0]].forEach(([d])=>{[[-30,-34],[-40,-10],[-40,16],[-30,40]].forEach(([x,y],i)=>{legs+=`<path d="M100 ${98+i*6} q${d*-x*0.6} ${y-10} ${d*-x*1.4} ${y+4}" stroke="${f}" stroke-width="6" fill="none" stroke-linecap="round"/>`})});
  return `${legs}<ellipse cx="100" cy="126" rx="30" ry="26" fill="${f}"/><path d="M84 120 q16 -10 32 0 M86 134 q14 -8 28 0" stroke="${s}" stroke-width="4" fill="none"/>
  <ellipse cx="100" cy="84" rx="30" ry="24" fill="${f}"/><circle cx="88" cy="84" r="11" fill="#111"/><circle cx="112" cy="84" r="11" fill="#111"/><circle cx="91" cy="80" r="3.5" fill="#fff"/><circle cx="115" cy="80" r="3.5" fill="#fff"/>
  <circle cx="74" cy="76" r="4" fill="#111"/><circle cx="126" cy="76" r="4" fill="#111"/><path d="M84 66 q16 -8 32 0" stroke="${s}" stroke-width="4" fill="none"/>`;
}
function drawYeti(c){
  const f=c[0],s=c[1];
  return `<path d="M52 140 C30 110 30 60 50 34 M148 140 C170 110 170 60 150 34" stroke="${f}" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M50 160 C40 100 60 40 100 36 C140 40 160 100 150 160Z" fill="${f}" stroke="#c9d9ea" stroke-width="3"/>
  ${[60,76,92,108,124,140].map(x=>`<path d="M${x} 160 l8 -14 l8 14" fill="${f}" stroke="#c9d9ea" stroke-width="2"/>`).join('')}
  <path d="M70 64 Q100 50 130 64 L126 104 Q100 118 74 104Z" fill="${s}"/>
  <circle cx="88" cy="78" r="6" fill="#1b2a44"/><circle cx="112" cy="78" r="6" fill="#1b2a44"/><circle cx="90" cy="76" r="2" fill="#fff"/><circle cx="114" cy="76" r="2" fill="#fff"/>
  <path d="M86 96 Q100 108 114 96" stroke="#1b2a44" stroke-width="3" fill="#fff"/><path d="M93 98 v5 M107 98 v5" stroke="#1b2a44" stroke-width="2"/>
  <circle cx="44" cy="30" r="12" fill="${f}"/><circle cx="156" cy="30" r="12" fill="${f}"/>`;
}
const DRAW={monkey:drawMonkey,goat:drawGoat,rodent:drawRodent,bird:drawBird,cat:drawCat,lizard:drawLizard,spider:drawSpider,yeti:drawYeti};

function cardBg(t,id){
  const T=TYPES[t];_seed=id.split('').reduce((a,ch)=>a+ch.charCodeAt(0),0)*97;
  let m='';
  if(t==='B'){for(let i=0;i<14;i++)m+=`<ellipse cx="${(rnd()*200).toFixed(0)}" cy="${(rnd()*160).toFixed(0)}" rx="${(6+rnd()*8).toFixed(0)}" ry="${(5+rnd()*5).toFixed(0)}" fill="#fff" opacity=".22"/>`}
  if(t==='L'){m=`<path d="M30 0 C40 50 20 100 34 160" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/>`+[30,80,130].map(y=>`<rect x="22" y="${y}" width="10" height="20" rx="4" fill="none" stroke="#fff" stroke-width="2.5" opacity=".4"/>`).join('')}
  if(t==='S'){m=[0,1,2,3].map(i=>`<rect x="${i*52}" y="0" width="48" height="160" fill="#fff" opacity="${i%2?.08:.14}"/>`).join('')+[[20,30],[70,80],[130,40],[170,110],[40,130]].map(([x,y])=>`<path d="M${x} ${y} l10 -12 l10 12 z" fill="#fff" opacity=".3"/>`).join('')}
  if(t==='A'){m=`<path d="M0 120 L40 70 L70 100 L110 50 L150 96 L200 60 V160 H0Z" fill="#fff" opacity=".25"/><path d="M100 60 L110 50 L120 60 L110 58Z" fill="#fff" opacity=".6"/>`}
  return `<defs><linearGradient id="cg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.bg[0]}"/><stop offset="1" stop-color="${T.bg[1]}"/></linearGradient></defs><rect width="200" height="160" fill="url(#cg${id})"/>${m}`;
}
function cardArt(cd){return `<svg viewBox="0 0 200 160" class="card-art" aria-hidden="true">${cardBg(cd.t,cd.id)}<g>${DRAW[cd.a](cd.col,cd)}</g></svg>`}

function cardHTML(cd,o={}){
  const T=TYPES[cd.t];const cnt=o.count||0;
  if(o.locked)return `<div class="card locked" data-r="${cd.r}"><div class="card-in"><div class="card-q">?</div><div class="card-n">${'★'.repeat(cd.r)}</div></div></div>`;
  return `<button class="card" data-r="${cd.r}" data-card="${cd.id}" style="--tc:${T.c}" type="button"><div class="card-in">
  <div class="card-top"><span class="card-name">${cd.n}</span><span class="card-type">${T.n}</span></div>
  ${cardArt(cd)}
  <div class="card-move">${ic('bolt',14)} ${cd.m}</div>
  <div class="card-stats">${cd.st.map((v,i)=>`<span><i>${STATN[i]}</i><b>${v}</b></span>`).join('')}</div>
  <div class="card-foot"><span class="stars">${'★'.repeat(cd.r)}</span><span>${RAR[cd.r].n}</span>${cnt>1?`<span class="dup">×${cnt}</span>`:''}</div></div></button>`;
}

/* Avatare der Kinder */
const AVATARS=[
 {id:'monkey',n:'Affe',a:'monkey',col:['#8a5a3b','#f2d2b0']},{id:'gibbon',n:'Gibbon',a:'monkey',col:['#4a3b30','#e8d5bf']},
 {id:'murmel',n:'Murmeltier',a:'rodent',col:['#9b7a52','#e9d6b5']},{id:'hase',n:'Schneehase',a:'rodent',col:['#e9eef3','#ffffff'],ears:'long'},
 {id:'bock',n:'Steinbock',a:'goat',col:['#8b7355','#d8c7a8'],horn:'big'},{id:'gams',n:'Gämse',a:'goat',col:['#7b5a3a','#f1e3cc'],horn:'hook'},
 {id:'dohle',n:'Alpendohle',a:'bird',col:['#1d1d24','#ffd23f']},{id:'luchs',n:'Luchs',a:'cat',col:['#c8915a','#f3dcc0'],tufts:1},
 {id:'gecko',n:'Gecko',a:'lizard',col:['#4caf50','#c8f08f']},{id:'leo',n:'Schneeleopard',a:'cat',col:['#d7d9dc','#ffffff'],spots:1}
];
const KID_COLORS=['#ff7a1a','#1f8fd0','#e63946','#2f9e6a','#8a5cd6','#ffc93c','#ff6fb5','#20c3b0'];
function avatar(av,color,size=56){
  const A=AVATARS.find(x=>x.id===av)||AVATARS[0];
  return `<span class="av" style="width:${size}px;height:${size}px;background:${color||'#ffc93c'}"><svg viewBox="20 20 160 150" aria-hidden="true">${DRAW[A.a](A.col,A)}</svg></span>`;
}

/* Stimmungs-Affen 1–5 */
function moodFace(n,size=40){
  const mouths=['M88 104 Q100 92 112 104','M90 100 H110','M90 98 Q100 104 110 98','M88 96 Q100 110 112 96','M86 94 Q100 116 114 94 Z'];
  const brows=n===1?'<path d="M82 66 l12 4 M118 66 l-12 4" stroke="#5a3520" stroke-width="3" stroke-linecap="round"/>':'';
  const fill=n===5?'#fff':'none';
  return `<svg width="${size}" height="${size}" viewBox="56 40 88 80" aria-hidden="true"><circle cx="62" cy="74" r="11" fill="#8a5a3b"/><circle cx="138" cy="74" r="11" fill="#8a5a3b"/><circle cx="100" cy="78" r="36" fill="#8a5a3b"/><ellipse cx="100" cy="88" rx="26" ry="22" fill="#f2d2b0"/><circle cx="88" cy="75" r="13" fill="#f2d2b0"/><circle cx="112" cy="75" r="13" fill="#f2d2b0"/>${brows}<circle cx="89" cy="77" r="4.5" fill="#1b1b1b"/><circle cx="111" cy="77" r="4.5" fill="#1b1b1b"/><path d="${mouths[n-1]}" stroke="#5a3520" stroke-width="3" fill="${fill}" stroke-linecap="round"/>${n===5?'<path d="M66 50 l3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2z M134 50 l3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2z" fill="#ffc93c"/>':''}</svg>`;
}
const MOODN=['Mies','Naja','Okay','Gut','Super'];

/* Hüttenstempel */
const STAMP_COL={Tagebuch:'#1f8fd0',Ziele:'#e8731c',Training:'#2f9e6a',Gipfelpfad:'#7b5cd6',Technik:'#d63a4a',Wettkampf:'#b8860b',Freunde:'#ff6fb5',Karten:'#20a39e',Trainerin:'#c2185b',Challenge:'#5b6fd6'};
function stampSVG(st,earned,size=96){
  const col=earned?(STAMP_COL[st.k]||'#555'):'var(--muted)';const uid='sp'+st.id.replace(/[^a-z0-9]/gi,'')+(earned?'e':'n');
  const rot=earned?((st.id.charCodeAt(0)*7+st.id.length*13)%24-12):0;
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" class="stamp ${earned?'on':'off'}" style="transform:rotate(${rot}deg)" aria-hidden="true">
  <defs><path id="${uid}" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0"/></defs>
  <circle cx="60" cy="60" r="56" fill="none" stroke="${col}" stroke-width="4" ${earned?'':'stroke-dasharray="6 6"'}/>
  <circle cx="60" cy="60" r="33" fill="none" stroke="${col}" stroke-width="2.5"/>
  <text font-size="11" font-weight="800" fill="${col}" letter-spacing="1"><textPath href="#${uid}" startOffset="${earned?'2%':'2%'}">${esc(st.n.toUpperCase())} · ${esc((st.k||'').toUpperCase())}</textPath></text>
  <g transform="translate(42 42) scale(1.5)" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[st.ico]||ICO.star}"/></g></svg>`;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
