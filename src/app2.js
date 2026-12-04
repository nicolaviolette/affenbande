/* ===== Oberfläche: Grundgerüst & Kinderseiten ===== */
const KID_NAV=[['basis','Basislager','home'],['tagebuch','Tagebuch','pen'],['pfad','Gipfelpfad','map'],['kalender','Kalender','cal'],['ziele','Ziele','target'],['sammeln','Sammeln','cards']];
const COACH_NAV=[['gruppe','Gruppe','users'],['einheiten','Einheiten','check'],['wettkaempfe','Wettkämpfe','medal'],['challenges','Challenges','gift'],['pfad','Pfad','map'],['kalender','Kalender','cal'],['meinweg','Mein Weg','peak']];
const ACT={};
let renderT=0,pendingRender=false;
function schedule(){cancelAnimationFrame(renderT);renderT=requestAnimationFrame(render)}
function toast(msg,icon='check'){const t=$('#toast');t.innerHTML=`<div class="toast" role="status">${ic(icon)} <span>${esc(msg)}</span></div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>t.innerHTML='',3200)}
function sheet(html){$('#sheet').innerHTML=html?`<div class="sheet" data-act="sheetbg"><div role="dialog" aria-modal="true"><button class="close" data-act="close" aria-label="Schließen">${ic('x')}</button>${html}</div></div>`:'';if(html){const f=$('#sheet [autofocus]');if(f)f.focus()}}
ACT.close=()=>sheet('');ACT.sheetbg=(el,ev)=>{if(ev.target===el)sheet('')};
function celebrate(list){if(!Array.isArray(list))list=[list];const one=list.length===1,st=list[0];const pk=list.reduce((a,s)=>a+(s.p||1),0);sheet(`<div style="text-align:center"><h2>${one?'Neuer Stempel!':list.length+' neue Stempel!'}</h2><div class="row" style="justify-content:center">${list.map((s,i)=>`<div class="pop" style="animation-delay:${i*.15}s">${stampSVG(s,true,one?170:96)}</div>`).join('')}</div>${one?`<p><b>${esc(st.n)}</b><br>${esc(st.d||'')}</p>`:`<p>${list.map(s=>esc(s.n)).join(' · ')}</p>`}<p class="muted">+${pk} Kristalle für Kartenpäckchen</p><button class="btn gold" data-act="go" data-arg="sammeln">${ic('gift')} Zu meinen Päckchen</button></div>`)}

const me=()=>S.me&&S.me.role==='kid'?S.me.id:null;
const isCoach=()=>S.me&&S.me.role==='coach';
const kidName=id=>S.kids[id]?S.kids[id].name:'?';
const kidAv=(id,size)=>{const k=S.kids[id]||{};return avatar(k.av,k.color,size)};

function navHTML(){const items=isCoach()?COACH_NAV:KID_NAV;const r=S.route;
  return items.map(([id,n,i])=>`<button data-act="go" data-arg="${id}" ${r===id?'aria-current="page"':''}>${ic(i,18)} ${n}</button>`).join('')}
function topHTML(){
  if(!S.me)return `<div class="wrap"><button class="logo" data-act="go" data-arg="">${avatar('monkey','#ffc93c',38)} Affenbande</button>${S.demo?'<span class="chip" style="margin-left:auto">Demo</span>':''}</div>`;
  const who=isCoach()?`${ic('lock',18)} Trainerin`:esc(kidName(me()));
  return `<div class="wrap"><button class="logo" data-act="go" data-arg="${isCoach()?'gruppe':'basis'}">${isCoach()?avatar('monkey','#ffc93c',38):kidAv(me(),38)} <span class="lt">Affenbande</span></button><nav class="nav" aria-label="Hauptnavigation">${navHTML()}</nav><div class="who">${S.demo?'<span class="chip dm">Demo</span>':''}<button data-act="logout" title="Abmelden">${who} <span class="lo">· Abmelden</span></button></div></div>`;
}
function bnavHTML(){if(!S.me)return '';const items=isCoach()?COACH_NAV:KID_NAV;const SH={wettkaempfe:'Wettk.',einheiten:'Training',challenges:'Challenge',meinweg:'Mein Weg',gipfelpfad:'Pfad'};return items.map(([id,n,i])=>`<button data-act="go" data-arg="${id}" ${S.route===id?'aria-current="page"':''} aria-label="${n}">${ic(i,22)}<span>${SH[id]||n}</span></button>`).join('')}

function render(){
  const main=$('#main');const a=document.activeElement;
  if(a&&main.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!=='checkbox'&&a.type!=='range'){pendingRender=true;return}
  pendingRender=false;
  const y=window.scrollY;
  $('#top').innerHTML=topHTML();
  const bn=$('#bnav');bn.innerHTML=bnavHTML();bn.style.gridTemplateColumns=`repeat(${(isCoach()?COACH_NAV:KID_NAV).length},minmax(0,1fr))`;
  let html;
  if(!S.ready)html=loadingView();
  else if(!S.me)html=loginView();
  else{const v=VIEWS[S.route];html=v?v():VIEWS[isCoach()?'gruppe':'basis']()}
  main.innerHTML=html+`<footer><div class="wrap">Affenbande · Klettertagebuch der Leistungsgruppe · Training Mo 16:30 Bouldern · Mi 16:30 Klettern & Speed · keine Trainings in Hamburger Ferien und an Feiertagen</div></footer>`;
  window.scrollTo(0,y);
  afterRender.forEach(f=>f());afterRender.length=0;
}
const afterRender=[];
document.addEventListener('focusout',()=>{if(pendingRender)setTimeout(()=>{if(pendingRender)render()},50)});

function go(r){S.route=r;try{history.replaceState(null,'',r?'#'+r:location.pathname)}catch(e){}window.scrollTo(0,0);sheet('');render()}
ACT.go=el=>go(el.dataset.arg);
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h!==S.route){S.route=h;render()}});

function hero(title,sub,small){return `<section class="hero${small?' small':''}">${heroScene(small)}<div class="wrap"><h1>${title}</h1>${sub?`<div class="sub">${sub}</div>`:''}</div></section>`}
function loadingView(){
  if(!S.loadT)S.loadT=setTimeout(()=>{S.slow=true;schedule()},10000);
  return hero('Affenbande','Die Affen holen gerade die Daten …')+`<div class="wrap page"><div class="panel">${S.slow?'Die Daten sind gerade nicht erreichbar. Prüfe die Verbindung, die Seite versucht es weiter.':'Lade …'}</div></div>`}

/* ---------- Login ---------- */
function loginView(){
  let body;
  if(!S.cfg&&!S.demo){
    body=`<div class="grid g2"><div class="panel"><h2>Willkommen, Trainerin!</h2><p>Lege zuerst deine Trainer-PIN fest. Mit ihr öffnest du den Trainerbereich, siehst alle Einträge und legst die Kinder an.</p>
    <form data-form="setup"><label class="field"><span>Trainer-PIN (4–6 Ziffern)</span><input id="setup-pin" type="password" inputmode="numeric" pattern="[0-9]{4,6}" required autocomplete="new-password"></label>
    <label class="field"><span>PIN wiederholen</span><input id="setup-pin2" type="password" inputmode="numeric" pattern="[0-9]{4,6}" required autocomplete="new-password"></label>
    <button class="btn" type="submit">${ic('lock')} Einrichten</button></form></div>
    <div class="panel blue"><h3>${ic('eye')} Erst mal reinschauen?</h3><p>Die Demo zeigt die App mit 7 Beispielkindern, Tagebucheinträgen, Stempeln und Karten. In der Demo wird nichts gespeichert.</p><button class="btn ghost" data-act="demo">Demo ansehen</button>
    <h3 style="margin-top:18px">${ic('shield')} So funktioniert der Zugang</h3><p class="small">Kinder unter 18 können kein eigenes Claude-Konto haben. Darum läuft die App unter deinem Konto, zum Beispiel auf einem Hallen-Tablet: Jedes Kind wählt sein Tier und gibt seine 4-stellige PIN ein und sieht dann nur die eigenen Einträge. Du und Co-Trainer (als Bearbeiter freigegeben) seht alles.</p></div></div>`;
  }else{
    const ids=Object.keys(S.kids).sort((a,b)=>kidName(a).localeCompare(kidName(b)));
    body=`<div class="spread"><h2>Wer klettert heute?</h2><button class="btn ghost" data-act="pinCoach">${ic('lock')} Trainerin</button></div>
    ${S.demo?`<div class="okbox" style="margin-bottom:14px">Demo-Modus: Kinder-PIN <b>1234</b>, Trainer-PIN <b>0000</b>. Nichts wird gespeichert. <button class="btn sm ghost" data-act="exitDemo">Demo beenden</button></div>`:''}
    ${ids.length?`<div class="kids">${ids.map(id=>`<button class="kidbtn" data-act="pinKid" data-arg="${esc(id)}">${kidAv(id,84)}<span>${esc(kidName(id))}</span></button>`).join('')}</div>`:`<div class="empty">Noch keine Kinder angelegt. Melde dich als Trainerin an und lege die Gruppe unter „Gruppe“ an.</div>`}`;
  }
  return hero('Affenbande','Klettertagebuch der Leistungsgruppe · Saison 2026/27 · Bouldern, Lead & Speed')+`<div class="wrap page">${S.canWrite?'':'<div class="warnbox" style="margin-bottom:14px">Du hast für diese Seite nur Leserechte.</div>'}${body}</div>`;
}
ACT.demo=()=>startDemo();
ACT.exitDemo=()=>{location.hash='';location.reload()};
const FORMS={};
FORMS.setup=async f=>{const a=$('#setup-pin').value,b=$('#setup-pin2').value;if(!/^\d{4,6}$/.test(a))return toast('Bitte 4–6 Ziffern.','x');if(a!==b)return toast('Die PINs sind nicht gleich.','x');
  const salt=uid();await save('cfg/main',{trainerPin:await hashPin(a,salt),salt,at:Date.now()});S.me={role:'coach'};remember();toast('Eingerichtet! Lege jetzt die Kinder an.');go('gruppe')};
let pinBuf='',pinFor=null;
function pinSheet(){const isK=pinFor!=='coach';const k=isK?S.kids[pinFor]:null;
  sheet(`<div style="text-align:center"><div>${isK?kidAv(pinFor,96):avatar('monkey','#ffc93c',96)}</div><h2 style="margin-top:8px">${isK?'Hallo '+esc(k.name)+'!':'Trainerbereich'}</h2><p class="muted">${isK?'Gib deine Geheimzahl ein.':'Trainer-PIN eingeben'}</p>
  <div class="pindots" id="pd">${Array.from({length:isK?4:Math.max(4,pinBuf.length)},(_,i)=>`<i class="${i<pinBuf.length?'f':''}"></i>`).join('')}</div>
  <div class="pin">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-act="pk" data-arg="${n}">${n}</button>`).join('')}<button data-act="pk" data-arg="del" aria-label="Löschen">${ic('back',22)}</button><button data-act="pk" data-arg="0">0</button><button data-act="pk" data-arg="ok" aria-label="Bestätigen">${ic('check',22)}</button></div></div>`)}
ACT.pinKid=el=>{pinFor=el.dataset.arg;pinBuf='';pinSheet()};
ACT.pinCoach=()=>{pinFor='coach';pinBuf='';pinSheet()};
ACT.pk=async el=>{const v=el.dataset.arg;const isK=pinFor!=='coach';
  if(v==='del')pinBuf=pinBuf.slice(0,-1);else if(v!=='ok'&&pinBuf.length<6)pinBuf+=v;
  if((isK&&pinBuf.length===4)||(v==='ok'&&pinBuf.length>=4)){await checkPin();return}
  pinSheet()};
document.addEventListener('keydown',e=>{if(!$('#pd'))return;if(/^\d$/.test(e.key))ACT.pk({dataset:{arg:e.key}});else if(e.key==='Backspace')ACT.pk({dataset:{arg:'del'}});else if(e.key==='Enter')ACT.pk({dataset:{arg:'ok'}})});
async function checkPin(){
  let ok=false;
  if(pinFor==='coach'){ok=S.demo?pinBuf==='0000':S.cfg&&await hashPin(pinBuf,S.cfg.salt)===S.cfg.trainerPin}
  else{const k=S.kids[pinFor];ok=S.demo?pinBuf==='1234':k&&await hashPin(pinBuf,k.salt)===k.pin}
  if(!ok){pinBuf='';pinSheet();const d=$('#pd');if(d){d.classList.add('shake')}toast('Falsche PIN, probier es nochmal.','x');return}
  S.me=pinFor==='coach'?{role:'coach'}:{role:'kid',id:pinFor};remember();sheet('');go(isCoach()?'gruppe':'basis');
  if(!isCoach())setTimeout(()=>syncStamps(me(),true),600);
}
function remember(){try{sessionStorage.setItem('kt_me',JSON.stringify({...S.me,t:Date.now()}))}catch(e){}}
ACT.logout=()=>{S.me=null;try{sessionStorage.removeItem('kt_me')}catch(e){}go('')};

/* ---------- Basislager ---------- */
function typeChip(t){const m={'Belastung':'load','Entlastung':'easy','Wettkampfwoche':'comp','Letzte harte Woche':'hard','Ferien':'fer','Übergang':'easy'};return t?`<span class="chip ${m[t]||''}">${esc(t)}</span>`:''}
function rewardsBox(id,compact){const cl=crystalsLeft(id),packs=packsAvail(id),sp=specialAvail(id),wr=weekRun(id);const nx=nextStamps(id,compact?2:4);
  return `<div class="panel stampbook"><h3>${ic('gift')} So verdienst du Päckchen</h3>
  <div class="spread small"><b>Kristalle fürs nächste Päckchen</b><span>${cl} von ${PACK_COST}</span></div><div class="bar" style="margin:4px 0 10px"><i style="width:${cl/PACK_COST*100}%;background:var(--lead)"></i></div>
  <ul class="list small">${nx.map(x=>`<li style="align-items:center"><span style="flex:1"><b>${esc(x.s.n)}</b>: ${esc(x.txt)}</span><span class="chip">+${x.s.p} ${x.s.p===1?'Kristall':'Kristalle'}</span></li>`).join('')||'<li class="muted">Alle Meilensteine geschafft!</li>'}</ul>
  <h4 style="margin-top:14px">Gipfel-Booster: 4 Wochen am Stück</h4>
  <div class="row" style="gap:6px;margin:4px 0">${[0,1,2,3].map(i=>`<span title="Woche ${i+1}" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-weight:800;${i<wr.run?'background:var(--gold);color:#3a2a00':'border:2px dashed var(--line);color:var(--muted)'}">${i+1}</span>`).join('')}<span class="small" style="margin-left:6px">${wr.run} von 4 Wochen</span></div>
  <p class="small" style="margin:4px 0 0">Schreib in jeder Trainingswoche mindestens einen Eintrag. Nach 4 Wochen gibt es einen Gipfel-Booster mit viel höherer Chance auf 3-, 4- und 5-Sterne-Karten. Ferienwochen zählen nicht mit. ${wr.thisWeek?'<b>Diese Woche hast du schon.</b>':'<b>Diese Woche fehlt noch ein Eintrag.</b>'}</p>
  <div class="row" style="margin-top:12px">${packs>0?`<button class="btn gold" data-act="openPackUI">${ic('gift')} ${packs} Päckchen öffnen</button>`:''}${sp>0?`<button class="btn gold" data-act="openPackUI" data-arg="special" style="background:linear-gradient(135deg,#ffc93c,#ff6fb5,#8a5cd6);color:#fff;border-color:#8a5cd6">${ic('star')} ${sp} Gipfel-Booster öffnen</button>`:''}</div></div>`}
function viewBasis(){
  const id=me();const k=S.kids[id];if(!k)return '';
  const nt=nextTraining();const lt=lastTraining();const es=S.entries[id]||[];
  const needEntry=lt&&daysBetween(lt.d,TODAY())<=2&&!es.find(e=>e.date===lt.d);
  const nc=nextComp();const g=goalsOf(id);const gm=game(id);const defs=stampDefs(id);const earned=defs.filter(s=>gm.stamps[s.id]);
  const packs=packsAvail(id);
  const chs=Object.entries(S.challenges).filter(([,c])=>c.to>=TODAY()&&c.from<=TODAY());
  const reqs=S.friends.filter(f=>f.status==='pending'&&(f.a===id||f.b===id)&&f.from!==id);
  const trades=S.trades.filter(t=>t.status==='open'&&t.to===id);
  const notes=es.filter(e=>e.coach&&e.coach.text&&Date.now()-(e.coach.at||0)<14*864e5);
  const ph=nt&&nt.phase?phaseOf(nt.phase):null;const tech=nt&&TECH.find(t=>t.name===nt.tech);
  const prog=Math.max(0,Math.min(100,Math.round(daysBetween(SEASON_START,TODAY())/daysBetween(SEASON_START,'2027-11-19')*100)));
  return hero(`Moin ${esc(k.name)}!`,fmtL(TODAY()))+`<div class="wrap page">
  ${needEntry?`<div class="panel" style="background:#fff4cf;border-color:#f0d77a;color:#2a2000;margin-bottom:16px"><div class="spread"><div><h3 style="margin:0">${ic('pen')} Wie war ${lt.kind==='B'?'Bouldern':'Klettern'} am ${fmt(lt.d)}?</h3><span>Schreib es in dein Tagebuch, das gibt Stempel!</span></div><button class="btn" data-act="newEntry" data-arg="${lt.d}">Jetzt schreiben</button></div></div>`:''}
  <div class="grid g3">
   <div class="panel">${nt?`<h3>${ic('cal')} Nächstes Training</h3><div class="next"><div class="datebig"><span>${DN[P(nt.d).getDay()]}</span><b>${P(nt.d).getDate()}.</b><span>${MN[P(nt.d).getMonth()].slice(0,3)}</span></div><div><b>${nt.label}</b> · 16:30<br><span class="chip ${nt.kind}">${nt.kind==='B'?'Bouldern':'Seil & Speed'}</span> ${typeChip(nt.type)}</div></div>
     <p style="margin-top:10px">${esc(nt.content)}</p>${tech?`<button class="btn sm ghost" data-act="tech" data-arg="${tech.id}">${ic('bulb',16)} Technik der Woche: ${esc(tech.short)}</button>`:nt.tech?`<p class="small muted">Thema: ${esc(nt.tech)}</p>`:''}`:'<h3>Kein Training geplant</h3>'}</div>
   <div class="panel">${nc?`<h3>${ic('medal')} Nächster Wettkampf</h3><div class="count"><b>${Math.max(0,daysBetween(TODAY(),nc.start))}</b> Tage</div><p><b>${esc(nc.name)}</b><br>${nc.tentative?'voraussichtlich Woche ab '+fmtS(nc.start):fmtL(nc.start)}</p><div class="row">${(nc.disc||[]).map(d=>`<span class="chip ${d}">${DISC[d].n}</span>`).join('')}</div>`:'<h3>Kein Wettkampf geplant</h3>'}
     <button class="btn sm ghost" style="margin-top:10px" data-act="packliste">${ic('check',16)} Packliste</button></div>
   <div class="panel"><h3>${ic('target')} Mein Fokus</h3>${(g.focus||[]).length?(g.focus||[]).map(a=>{const ax=AXES.find(x=>x.id===a);const tp=TECH.find(t=>t.id===(AXIS_TIPS[a]||[])[0]);return `<div style="margin-bottom:10px"><b>${ax?ax.n:a}</b>${tp?`<br><span class="small">Übung: ${esc(tp.drills[0])}</span>`:''}</div>`}).join(''):`<p>Wähle 2 Dinge, die du besser machen willst.</p><button class="btn sm" data-act="go" data-arg="ziele">Fokus wählen</button>`}
     ${g.vision?`<p class="small muted" style="margin-top:8px">Mein Gipfel: „${esc(g.vision)}“</p>`:''}</div>
   <div class="panel"><h3>${ic('star')} Stempelheft</h3><p><b>${earned.length}</b> von ${defs.length} Stempeln</p><div class="row">${earned.slice(-3).map(s=>stampSVG(s,true,64)).join('')||'<span class="muted">Noch keine. Schreib deinen ersten Eintrag!</span>'}</div><button class="btn sm ghost" style="margin-top:10px" data-act="samTab" data-arg="stempel">Zum Stempelheft</button></div>
   ${rewardsBox(id,true)}
   <div class="panel"><h3>${ic('bolt')} Challenge</h3>${chs.length?chs.map(([cid,c])=>`<div style="margin-bottom:10px"><b>${esc(c.title)}</b><br><span class="small">${esc(c.desc)}</span><br><span class="small muted">bis ${fmt(c.to)}</span> ${(c.done||{})[id]?'<span class="chip easy">geschafft</span>':'<span class="chip">offen</span>'}</div>`).join(''):'<p class="muted">Gerade keine Challenge. Deine Trainerin denkt sich bestimmt bald eine aus!</p>'}</div>
   <div class="panel"><h3>${ic('rope')} Post für dich</h3>${notes.map(e=>`<div class="coachnote">${avatar('monkey','#ffc93c',36)}<div><b>Trainerin</b> zu ${fmt(e.date)}:<br>${esc(e.coach.text)}</div></div>`).join('')}
     ${reqs.map(f=>`<p>${kidAv(f.from,28)} <b>${esc(kidName(f.from))}</b> möchte mit dir befreundet sein. <button class="btn sm" data-act="friendOk" data-arg="${esc(f.id)}">Annehmen</button></p>`).join('')}
     ${trades.map(t=>`<p>${kidAv(t.from,28)} <b>${esc(kidName(t.from))}</b> will tauschen. <button class="btn sm" data-act="samTab" data-arg="freunde">Ansehen</button></p>`).join('')}
     ${!notes.length&&!reqs.length&&!trades.length?'<p class="muted">Keine neue Post.</p>':''}</div>
  </div>
  <div class="panel" style="margin-top:16px"><div class="spread"><h3>${ic('map')} Mein Gipfelpfad</h3><span class="chip">${ph?esc(ph.camp+' · '+ph.name):'Pause'}</span></div><div class="bar"><i style="width:${prog}%"></i></div><p class="small muted" style="margin-top:6px">${prog} % der Saison bis zur Norddeutschen. <a href="#pfad" data-act="go" data-arg="pfad">Zum Gipfelpfad</a></p></div>
  </div>`;
}
ACT.packliste=()=>sheet(`<h2>Wettkampf-Packliste</h2><ul class="list">${PACKLISTE.map(p=>`<li><span class="dot"></span>${esc(p)}</li>`).join('')}</ul><h3 style="margin-top:16px">Essen am Wettkampftag</h3><p>Am Vortag viele Kohlenhydrate (Nudeln, Reis), Frühstück 2 Stunden vorher, Snacks wie Banane, Haferriegel, Schorle.</p>`);
ACT.tech=el=>techSheet(el.dataset.arg);
function techSheet(tid){const t=TECH.find(x=>x.id===tid);if(!t)return;const lv=me()?techOf(me()).levels[tid]||0:null;
  sheet(`<h2>${esc(t.name)}</h2><p>${esc(t.kid)}</p>${lv!==null?`<p><b>Dein Stand:</b> ${TECH_LEVELS[lv]} <span class="lvl">${[1,2,3].map(i=>`<i class="${lv>=i?'f':''}"></i>`).join('')}</span></p>`:''}
  <h3>Darauf kommt es an</h3><ul class="list">${t.core.map(c=>`<li><span class="dot"></span>${esc(c)}</li>`).join('')}</ul>
  <h3 style="margin-top:14px">Übungen</h3><ul class="list">${t.drills.map(c=>`<li><span class="dot" style="background:var(--boulder)"></span>${esc(c)}</li>`).join('')}</ul>
  <h3 style="margin-top:14px">Wann üben wir das?</h3><p>${WEEKS.filter(w=>w.tech===t.name||(t.name.startsWith(w.tech)&&w.tech)).map(w=>'Woche ab '+fmtS(w.start)).join(' · ')||'Immer wieder zwischendurch.'}</p>`)}

/* ---------- Tagebuch ---------- */
function chipList(arr){return (arr||[]).length?`<div class="row" style="gap:6px;margin:2px 0">${arr.map(x=>`<span class="chip wrap">${esc(x)}</span>`).join('')}</div>`:''}
function entryHTML(e,kid,coachMode){
  const typ={training:'Training',comp:'Wettkampf',free:'Frei'}[e.type]||'Eintrag';
  const t=trainingOn(e.date);
  const fields=e.type==='comp'?[['Platz',e.place?`${e.place}${e.of?' von '+e.of:''}${e.wertung?' · Wertung '+e.wertung:''}${e.ak?' · '+e.ak:''}`:(e.wertung?'Wertung '+e.wertung:''),null],['Das hat gut geklappt',e.good,e.goodC],['Das mache ich nächstes Mal anders',e.change,e.changeC],['Was ich daraus gelernt habe',e.learned,e.learnC]]
    :[['Was wir gemacht haben',e.did,e.didC],['Das lief gut',e.good,e.goodC],['Schwierig oder nächstes Mal besser',e.hard,e.hardC],['Was ich daraus gelernt habe',e.learned,e.learnC]];
  return `<article class="entry"><div>${moodFace(e.mood||3,52)}</div><div>
  <div class="meta"><b>${fmtL(e.date)}</b><span class="chip">${typ}</span>${t&&e.type==='training'?`<span class="chip ${t.kind}">${t.kind==='B'?'Bouldern':'Seil & Speed'}</span>`:''}${e.type==='comp'?(e.disc||[]).map(d=>`<span class="chip ${d}">${DISC[d].n}</span>`).join(''):''}${e.compName?`<b>${esc(e.compName)}</b>`:''}</div>
  <dl>${fields.filter(f=>f[1]||(f[2]||[]).length).map(f=>`<div><dt>${f[0]}</dt><dd>${chipList(f[2])}${f[1]?esc(f[1]):''}</dd></div>`).join('')}</dl>
  <div class="row small muted" style="margin-top:6px">${e.boulders?`<span>${e.boulders} Boulder/Routen geschafft</span>`:''}${e.hardest?`<span>Schwerste: ${esc(e.hardest)}</span>`:''}${e.borg?`<span>Training insgesamt: ${e.borg}/10 (${BORG[e.borg]})</span>`:''}${e.nerv?`<span>Nervosität ${e.nerv}/5</span>`:''}</div>
  ${(e.pain||[]).length?`<p class="flag">${ic('heart',16)} Schmerzen: ${esc(e.pain.join(', '))}</p>`:''}
  ${e.coach&&e.coach.text?`<div class="coachnote">${avatar('monkey','#ffc93c',36)}<div><b>Trainerin:</b> ${esc(e.coach.text)}</div></div>`:''}
  <div class="row" style="margin-top:10px">${coachMode?`<button class="btn sm" data-act="comment" data-arg="${esc(kid)}|${esc(e.id)}">${ic('pen',16)} ${e.coach&&e.coach.text?'Kommentar ändern':'Kommentieren'}</button>`:`<button class="btn sm ghost" data-act="editEntry" data-arg="${esc(e.id)}">${ic('pen',16)} Bearbeiten</button><button class="btn sm ghost" data-act="delEntry" data-arg="${esc(e.id)}">${ic('x',16)} Löschen</button>`}</div>
  </div></article>`;
}
function viewTagebuch(){
  const id=me();let es=S.entries[id]||[];const f=S.tagFilter;if(f!=='alle')es=es.filter(e=>e.type===f);
  return hero('Mein Tagebuch','Was du aufschreibst, sehen nur du und deine Trainerin.',1)+`<div class="wrap page">
  <div class="spread" style="margin-bottom:14px"><div class="seg" role="group" aria-label="Filter">${[['alle','Alle'],['training','Training'],['comp','Wettkampf'],['free','Frei']].map(([k,n])=>`<button data-act="tagF" data-arg="${k}" aria-pressed="${f===k}">${n}</button>`).join('')}</div>
  <div class="row"><button class="btn" data-act="newEntry">${ic('plus')} Training</button><button class="btn ghost" data-act="newComp">${ic('medal')} Wettkampf</button><button class="btn ghost" data-act="newFree">${ic('pen')} Frei</button></div></div>
  <div class="grid">${es.length?es.map(e=>entryHTML(e,id)).join(''):`<div class="empty">Noch keine Einträge. Nach dem Training reichen ein paar Klicks.</div>`}</div></div>`;
}
ACT.tagF=el=>{S.tagFilter=el.dataset.arg;render()};
let draft=null;
function techOpts(date){const t=trainingOn(date);const tc=t&&TECH.find(x=>x.name===t.tech||(t.tech&&x.name.startsWith(t.tech)));return tc?tc.core.slice(0,3).map(c=>'Technik: '+c):[]}
function didOpts(date){const t=trainingOn(date);if(!t)return [];return t.content.split(/[·,]/).map(x=>x.replace(/^\s*(Speed|Seil):\s*/,'').trim()).filter(Boolean).concat(t.tech?['Technik der Woche: '+t.tech]:[])}
function optsFor(k){const d=draft.date;if(k==='did')return didOpts(d);if(k==='good')return [...techOpts(d),...OPT.good];if(k==='hard')return OPT.hard;if(k==='learn')return OPT.learn;if(k==='cgood')return OPT.cgood;if(k==='cchange')return OPT.cchange;if(k==='clearn')return OPT.clearn;return []}
const CHIPKEY={did:'didC',good:'goodC',hard:'hardC',learn:'learnC',cgood:'goodC',cchange:'changeC',clearn:'learnC'};
function chipsField(k,label,hint,txtId,txtVal){const opts=optsFor(k);const sel=draft[CHIPKEY[k]]||[];
  return `<div class="field"><span>${label}</span>${hint?`<small class="muted">${hint}</small>`:''}<div class="seg">${opts.map((o,i)=>`<button type="button" data-act="chip" data-arg="${k}|${i}" aria-pressed="${sel.includes(o)}">${esc(o)}</button>`).join('')}</div>
  <textarea id="${txtId}" rows="2" style="min-height:52px" placeholder="Eigene Worte (freiwillig)">${esc(txtVal||'')}</textarea></div>`}
function gradeSelect(kind,val){const opt=(arr,pre)=>arr.map(g=>{const v=pre+g;return `<option value="${esc(v)}" ${val===v?'selected':''}>${esc(g)}</option>`}).join('');
  const route=`<optgroup label="Route (UIAA)">${opt(GRADES_UIAA,'UIAA ')}</optgroup>`,boulder=`<optgroup label="Boulder (Fb)">${opt(GRADES_FB,'Fb ')}</optgroup><optgroup label="Boulder nach Hallenfarbe">${opt(HALL_COLORS,'Farbe ')}</optgroup>`;
  return `<select id="en-hardest"><option value="">weiß nicht</option>${kind==='B'?boulder:kind==='L'?route:route+boulder}</select>`}
function entrySheet(){
  const box=document.querySelector('#sheet .sheet>div');const sc=box?box.scrollTop:0;
  const e=draft;const recent=TRAININGS.filter(t=>t.d<=TODAY()&&daysBetween(t.d,TODAY())<=28).reverse();
  const t=trainingOn(e.date);const isC=e.type==='comp',isF=e.type==='free';const comps=allComps();
  sheet(`<h2>${isC?'Wettkampf-Eintrag':isF?'Freier Eintrag':'Training-Eintrag'}</h2><p class="small muted" style="margin-top:-4px">Tippe an, was passt. Mehrere Antworten sind möglich, eigene Worte sind freiwillig.</p><form data-form="entry">
  ${isC?`<label class="field"><span>Welcher Wettkampf?</span><select id="en-comp"><option value="">Anderer Wettkampf</option>${comps.map(c=>`<option value="${esc(c.id)}" ${e.compId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
   <label class="field"><span>Name (falls anderer)</span><input id="en-cname" type="text" value="${esc(e.compName||'')}"></label>
   <label class="field"><span>Datum</span><input id="en-date" type="date" value="${esc(e.date)}"></label>
   <div class="field"><span>Disziplin</span><div class="seg">${Object.entries(DISC).map(([k,d])=>`<button type="button" data-act="toggleDisc" data-arg="${k}" aria-pressed="${(e.disc||[]).includes(k)}">${d.n}</button>`).join('')}</div></div>
   <div class="grid g2"><div class="field"><span>Wertung</span><div class="seg">${['Mädchen und Jungen getrennt','gemischt'].map(w=>`<button type="button" data-act="wertung" data-arg="${w}" aria-pressed="${e.wertung===w}">${w}</button>`).join('')}</div></div>
   <label class="field"><span>Altersklasse</span><select id="en-ak"><option value="">–</option>${['U9','U11','U13','U15','U17'].map(a=>`<option ${e.ak===a?'selected':''}>${a}</option>`).join('')}</select></label></div>
   <div class="grid g2"><label class="field"><span>Mein Platz in meiner Wertung</span><input id="en-place" type="number" min="1" inputmode="numeric" value="${esc(e.place||'')}"></label><label class="field"><span>Teilnehmende in meiner Wertung</span><input id="en-of" type="number" min="1" inputmode="numeric" value="${esc(e.of||'')}"></label></div>`
  :isF?`<label class="field"><span>Datum</span><input id="en-date" type="date" value="${esc(e.date)}"></label>`
  :`<label class="field"><span>Welches Training?</span><select id="en-date">${recent.map(r=>`<option value="${r.d}" ${r.d===e.date?'selected':''}>${fmt(r.d)} · ${r.label}</option>`).join('')}</select></label>`}
  <div class="field"><span>Wie ging es dir ${isC?'beim Wettkampf':'heute'}?</span><div class="moods">${[1,2,3,4,5].map(n=>`<button type="button" data-act="mood" data-arg="${n}" aria-pressed="${e.mood===n}">${moodFace(n,44)}${MOODN[n-1]}</button>`).join('')}</div></div>
  ${isC?`<label class="field"><span>Wie aufgeregt warst du vorher? (${e.nerv||3}/5)</span><input id="en-nerv" type="range" min="1" max="5" value="${e.nerv||3}"></label>
   ${chipsField('cgood','Was hat gut geklappt?','','en-good',e.good)}
   ${chipsField('cchange','Was mache ich nächstes Mal anders?','Das ist kein Fehler, sondern dein nächster Trainingsschritt.','en-change',e.change)}
   ${chipsField('clearn','Was habe ich daraus gelernt?','','en-learned',e.learned)}`
  :`${isF?'':chipsField('did','Was haben wir gemacht?','Aus dem Trainingsplan für diesen Tag.','en-did',e.did)}
   ${chipsField('good','Was lief gut?','','en-good',e.good)}
   ${chipsField('hard','Was war schwierig oder kann ich nächstes Mal besser machen?','Schwierige Stellen zeigen dir, woran du als Nächstes arbeitest.','en-hard',e.hard)}
   ${chipsField('learn','Was habe ich daraus gelernt?','','en-learned',e.learned)}
   <div class="grid g2"><label class="field"><span>Wie viele Boulder oder Routen hast du geschafft?</span><input id="en-boulders" type="number" min="0" inputmode="numeric" value="${esc(e.boulders||'')}"></label><label class="field"><span>${t&&t.kind==='B'?'Schwerster geschaffter Boulder':t&&t.kind==='L'?'Schwerste geschaffte Route':'Schwerste geschaffte Route oder Boulder'}</span>${gradeSelect(isF?'':t&&t.kind,e.hardest)}</label></div>
   ${t&&t.kind==='L'?`<label class="field"><span>Meine beste Speed-Zeit bis Griff 15 (Sekunden, freiwillig)</span><small class="muted">Nur eintragen, wenn die Zeit gestoppt wurde, am besten direkt nach dem Lauf. Trägt deine Trainerin die Zeit ein, zählt ihre.</small><input id="en-speed15" type="text" inputmode="decimal" placeholder="z. B. 9,85" value="${esc(e.speed15?String(e.speed15).replace('.',','):'')}"></label>`:''}
   <label class="field"><span>Wie anstrengend war das ganze Training für dich? (${e.borg||5}/10: ${BORG[e.borg||5]})</span><input id="en-borg" type="range" min="1" max="10" value="${e.borg||5}"></label>`}
  <div class="field"><span>Tut irgendwas weh?</span><div class="seg">${['Finger','Schulter','Ellbogen','Haut','Knie','Fuß'].map(p=>`<button type="button" data-act="pain" data-arg="${p}" aria-pressed="${(e.pain||[]).includes(p)}">${p}</button>`).join('')}</div></div>
  ${(e.pain||[]).includes('Finger')?`<div class="warnbox" style="margin-bottom:14px">${ic('heart')} <span>Finger tun weh? Sag es sofort deiner Trainerin! Dann gibt es eine Woche Kletterpause, damit deine Wachstumsfugen heilen.</span></div>`:(e.pain||[]).length?`<div class="warnbox" style="margin-bottom:14px">${ic('heart')} <span>Sag deiner Trainerin Bescheid, wenn etwas wehtut.</span></div>`:''}
  <button class="btn" type="submit">${ic('check')} Speichern</button></form>`);
  const nb=document.querySelector('#sheet .sheet>div');if(nb&&sc)nb.scrollTop=sc;
}
function readDraft(){const v=id=>{const x=document.getElementById(id);return x?x.value:undefined};
  ['date','did','good','hard','learned','change','hardest','ak'].forEach(k=>{const x=v('en-'+k);if(x!==undefined)draft[k]=x});
  ['boulders','borg','place','of','nerv'].forEach(k=>{const x=v('en-'+k);if(x!==undefined)draft[k]=x===''?'':Number(x)});
  const sp=v('en-speed15');if(sp!==undefined){const n=parseFloat(sp.replace(',','.'));draft.speed15=n>0&&n<60?Math.round(n*100)/100:''}
  const c=v('en-comp');if(c!==undefined){draft.compId=c;const cc=allComps().find(x=>x.id===c);draft.compName=cc?cc.name:v('en-cname');if(cc&&!(draft.disc||[]).length)draft.disc=[...cc.disc];if(cc&&cc.wertung&&!draft.wertung)draft.wertung=cc.wertung}}
ACT.chip=el=>{const [k,i]=el.dataset.arg.split('|');const o=optsFor(k)[Number(i)];const key=CHIPKEY[k];const cur=draft[key]||[];draft[key]=cur.includes(o)?cur.filter(x=>x!==o):[...cur,o];el.setAttribute('aria-pressed',draft[key].includes(o))};
ACT.wertung=el=>{readDraft();draft.wertung=draft.wertung===el.dataset.arg?'':el.dataset.arg;entrySheet()};
ACT.newEntry=el=>{const lt=lastTraining();draft={type:'training',date:(el&&el.dataset.arg)||(lt?lt.d:TODAY()),mood:4,borg:5,pain:[],didC:[]};draft.didC=didOpts(draft.date);entrySheet()};
ACT.newComp=()=>{draft={type:'comp',date:TODAY(),mood:4,nerv:3,disc:[],pain:[],ak:(S.kids[me()]||{}).ak||''};entrySheet()};
ACT.newFree=()=>{draft={type:'free',date:TODAY(),mood:4,pain:[]};entrySheet()};
ACT.editEntry=el=>{const e=(S.entries[me()]||[]).find(x=>x.id===el.dataset.arg);if(!e)return;draft=clone(e);entrySheet()};
ACT.delEntry=el=>sheet(`<h2>Eintrag löschen?</h2><p>Der Eintrag ist dann weg.</p><div class="row"><button class="btn red" data-act="delEntryOk" data-arg="${esc(el.dataset.arg)}">Löschen</button><button class="btn ghost" data-act="close">Abbrechen</button></div>`);
ACT.delEntryOk=async el=>{sheet('');await del(`kids/${me()}/entries/${el.dataset.arg}`);toast('Gelöscht.')};
ACT.mood=el=>{readDraft();draft.mood=Number(el.dataset.arg);entrySheet()};
ACT.pain=el=>{readDraft();const p=el.dataset.arg;draft.pain=(draft.pain||[]).includes(p)?draft.pain.filter(x=>x!==p):[...(draft.pain||[]),p];entrySheet()};
ACT.toggleDisc=el=>{readDraft();const p=el.dataset.arg;draft.disc=(draft.disc||[]).includes(p)?draft.disc.filter(x=>x!==p):[...(draft.disc||[]),p];entrySheet()};
document.addEventListener('input',e=>{const t=e.target;if(t.type==='range'&&/^en-/.test(t.id)){const lab=t.closest('label').querySelector('span');const v=Number(t.value);
  if(t.id==='en-borg')lab.textContent=`Wie anstrengend war das ganze Training für dich? (${v}/10: ${BORG[v]})`;if(t.id==='en-nerv')lab.textContent=`Wie aufgeregt warst du vorher? (${v}/5)`}});
document.addEventListener('change',e=>{if(e.target.id==='en-date'&&draft&&draft.type==='training'){readDraft();draft.didC=didOpts(draft.date);draft.goodC=(draft.goodC||[]).filter(x=>!x.startsWith('Technik: '));entrySheet()}});
FORMS.entry=async()=>{readDraft();const id=me();const eid=draft.id||uid();const d={...draft};delete d.id;d.at=d.at||Date.now();d.upd=Date.now();
  if(d.type==='comp'&&!d.compName)return toast('Wie heißt der Wettkampf?','x');
  sheet('');await save(`kids/${id}/entries/${eid}`,d);toast(draft.id?'Gespeichert!':'Eingetragen! Super gemacht.');draft=null;setTimeout(()=>syncStamps(id,true),500)};

/* ---------- Gipfelpfad ---------- */
function mountainSVG(){
  const W=1000,H=430;const pts=[[70,390],[230,330],[380,300],[520,235],[650,190],[780,120],[900,52]];
  const today=TODAY();let cur=0;PHASES.forEach((p,i)=>{if(today>=p.from)cur=i});
  const ph=PHASES[cur];const inside=today<=ph.to;const frac=inside?Math.max(0,Math.min(1,daysBetween(ph.from,today)/Math.max(1,daysBetween(ph.from,ph.to)))):1;
  const a=pts[cur],b=pts[cur+1]||pts[cur];const mx=a[0]+(b[0]-a[0])*frac*.8,my=a[1]+(b[1]-a[1])*frac*.8;
  const path='M'+pts.map(p=>p.join(' ')).join(' L');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gipfelpfad mit 6 Lagern"><defs>${MONKEY_SYM}</defs>
  <path d="M0 430 L180 260 L300 300 L470 170 L600 230 L760 90 L900 20 L1000 120 V430Z" fill="var(--mt3)"/>
  <path d="M840 50 L900 20 L960 80 L930 72 L900 90 L870 70Z M720 120 L760 90 L800 120 L780 116 L760 128 L740 118Z" fill="var(--snow)"/>
  <path d="M0 430 L120 350 L260 380 L420 300 L560 340 L700 260 L860 320 L1000 270 V430Z" fill="var(--mt2)" opacity=".85"/>
  <path d="${path}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>
  <path d="${path}" fill="none" stroke="var(--rope)" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
  ${PHASES.map((p,i)=>{const [x,y]=pts[i+1]||pts[i];const done=today>p.to;return `<g class="camp" data-act="scrollPhase" data-arg="${p.id}" tabindex="0" role="button" aria-label="${p.camp}: ${p.name}">
    <path d="M${x-22} ${y} L${x} ${y-34} L${x+22} ${y}Z" fill="${p.color}" stroke="#fff" stroke-width="3"/><path d="M${x} ${y-34} V${y-58} L${x+20} ${y-50} L${x} ${y-44}" fill="${done?'#ffc93c':'#fff'}" stroke="#333" stroke-width="2"/>
    <text x="${x+(i%2?-30:28)}" y="${y+24}" text-anchor="${i%2?'end':'start'}">${p.camp} · ${p.name}</text></g>`}).join('')}
  <circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="9" fill="#fff" stroke="var(--brand)" stroke-width="4"/>
  <use href="#mk" x="${mx-26}" y="${my-80}" width="52" height="85"/>
  </svg>`;
}
ACT.scrollPhase=el=>{const t=document.getElementById('phase-'+el.dataset.arg);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})};
function weekRows(phId){const ws=WEEKS.filter(w=>w.phase===phId);const today=TODAY();
  return ws.map(w=>{const now=today>=w.start&&today<addD(w.start,7);const mo=w.start,mi=addD(w.start,2);const sm=S.sessions[mo],sw=S.sessions[mi];
    const tech=TECH.find(t=>t.name===w.tech||(w.tech&&t.name.startsWith(w.tech)));
    const st=s=>s?(s.status==='cancel'?'<span class="chip">ausgefallen</span>':'<span class="chip easy">'+ic('check',12)+' gemacht</span>'):'';
    return `<div class="week ${now?'now':''}"><div><div class="wd">ab ${fmtS(w.start)}</div><div class="small muted">KW ${w.kw}</div>${typeChip(w.type)}</div><div>
    ${w.tech?`<div><b>Technik:</b> ${tech?`<button class="btn sm ghost" data-act="tech" data-arg="${tech.id}">${esc(w.tech)}</button>`:esc(w.tech)}</div>`:''}
    <div style="margin-top:4px"><span class="unit" style="background:var(--boulder)">Mo</span> ${esc(w.mo)} ${st(sm)}</div>
    <div style="margin-top:4px"><span class="unit" style="background:var(--lead)">Mi</span> ${esc(w.mi)} ${st(sw)}</div>
    ${[sm,sw].filter(s=>s&&s.kids).map(s=>`<div class="coachnote small">${avatar('monkey','#ffc93c',28)}<div>${esc(s.kids)}</div></div>`).join('')}
    ${w.hint?`<div class="small" style="margin-top:4px"><b>${esc(w.hint)}</b></div>`:''}</div></div>`}).join('')}
function viewPfad(){
  const lv=me()?techOf(me()).levels:{};
  return `<div class="wrap page"><h1>Gipfelpfad 2026/27</h1><p class="muted">Sechs Etappen vom Basislager bis zum Gipfel. Tippe auf ein Lager, um zu sehen, was wir dort trainieren.</p>
  <div class="mtn">${mountainSVG()}</div>
  <div class="grid" style="margin-top:18px">${PHASES.map(p=>`<section class="panel phase" id="phase-${p.id}" style="--pc:${p.color}"><div class="spread"><h2 style="margin:0">${p.camp}: ${p.name}</h2><span class="chip">${fmtS(p.from)} – ${fmtS(p.to)}</span></div>
   <p style="margin-top:8px">${esc(p.kid)}</p><div class="grid g2"><div><span class="unit" style="background:var(--boulder)">Mo</span> <b>Bouldern:</b> ${esc(p.mo)}</div><div><span class="unit" style="background:var(--lead)">Mi</span> <b>Seil:</b> ${esc(p.mi)}</div></div>
   <details style="margin-top:12px" ${TODAY()>=p.from&&TODAY()<=p.to?'open':''}><summary><b>Alle Wochen dieser Etappe</b></summary>${weekRows(p.id)}</details></section>`).join('')}</div>
  <h2 style="margin-top:30px">Technik-Lexikon</h2><div class="grid g3">${TECH.map(t=>{const l=lv[t.id]||0;return `<button class="panel techcard" data-act="tech" data-arg="${t.id}"><h4>${esc(t.name)}</h4><p class="small">${esc(t.kid)}</p>${me()?`<div class="spread small"><span>${TECH_LEVELS[l]}</span><span class="lvl">${[1,2,3].map(i=>`<i class="${l>=i?'f':''}"></i>`).join('')}</span></div>`:''}</button>`}).join('')}</div>
  <h2 style="margin-top:30px">Kletterwissen</h2><div class="grid g2">${WISSEN.map(w=>`<div class="panel"><h3>${esc(w.t)}</h3><div class="scroll"><table><tbody>${w.rows.map(r=>`<tr><td class="nowrap"><b>${r[0]}</b></td><td><b>${esc(r[1])}</b><br><span class="small">${esc(r[2])}</span></td></tr>`).join('')}</tbody></table></div></div>`).join('')}
   <div class="panel"><h3>${ic('shield')} Sicher & gesund</h3><ul class="list">${SAFETY.map(s=>`<li><span class="dot" style="background:var(--bad)"></span>${esc(s)}</li>`).join('')}</ul></div>
   <div class="panel"><h3>${ic('book')} Wörter aus der Kletterhalle</h3><dl class="kv">${BEGRIFFE.map(b=>`<b>${esc(b[0])}</b><span>${esc(b[1])}</span>`).join('')}</dl></div>
   <div class="panel"><h3>${ic('bolt')} Speed im Wettkampf</h3><ul class="list"><li><span class="dot"></span>2 Probeläufe: erst die Wand kennenlernen, dann die genaue Beta.</li><li><span class="dot"></span>2 Qualiläufe: erst sicher, dann schnell.</li><li><span class="dot"></span>Danach K.-o.-Duelle. Ein Fehlstart heißt raus, darum üben wir die Startreaktion.</li><li><span class="dot"></span>Kids Masters: U11+ auf 10 m (5° überhängend), U13 auf der U15-Normroute in 10 m.</li></ul></div>
   <div class="panel"><h3>${ic('check')} Wettkampf-Packliste</h3><ul class="list">${PACKLISTE.map(p=>`<li><span class="dot"></span>${esc(p)}</li>`).join('')}</ul></div></div></div>`;
}

/* ---------- Kalender ---------- */
function calEvents(s){
  const ev=[];const t=trainingOn(s);const f=S.calFilter;
  if(t&&((t.kind==='B'&&f.B)||(t.kind==='L'&&f.L))){const ss=S.sessions[s];ev.push({c:t.kind,txt:t.kind==='B'?'Bouldern':'Seil & Speed',t,cancel:ss&&ss.status==='cancel'})}
  const sk=SKIPPED.find(x=>x.d===s);if(sk&&f.F&&!ferien(s))ev.push({c:'X',txt:'entfällt: '+sk.why});
  if(f.C)allComps().forEach(c=>{if(c.id==='jjq')return;if(c.tentative){if(s===c.start)ev.push({c:'T',txt:c.name+' (Woche)',comp:c})}else if(s>=c.start&&s<=c.end)ev.push({c:'C',txt:c.name,comp:c})});
  const fe=ferien(s);if(fe&&f.F)ev.push({c:'F',txt:fe});if(FEIER[s]&&f.F)ev.push({c:'F',txt:FEIER[s]});
  return ev;
}
function viewKalender(){
  const m=S.calMonth||TODAY().slice(0,7);const [y,mo]=m.split('-').map(Number);const first=new Date(y,mo-1,1,12);const startOff=(first.getDay()+6)%7;
  const days=new Date(y,mo,0).getDate();const cells=[];const start=iso(new Date(y,mo-1,1-startOff,12));
  const total=Math.ceil((startOff+days)/7)*7;for(let i=0;i<total;i++){const s=addD(start,i);cells.push(s)}
  const today=TODAY();const f=S.calFilter;
  const up=[];let s=today;for(let i=0;i<120&&up.length<8;i++){calEvents(s).filter(e=>e.c!=='F'&&e.c!=='X').forEach(e=>up.push([s,e]));s=addD(s,1)}
  const fer=HOLIDAYS.filter(h=>h[1]>=today).slice(0,3);
  return `<div class="wrap page"><div class="spread"><h1 style="margin:0">${MN[mo-1]} ${y}</h1><div class="row"><button class="btn ghost sm" data-act="calNav" data-arg="-1" aria-label="Voriger Monat">${ic('back',16)}</button><button class="btn ghost sm" data-act="calNav" data-arg="0">Heute</button><button class="btn ghost sm" data-act="calNav" data-arg="1" aria-label="Nächster Monat"><span style="display:inline-block;transform:scaleX(-1)">${ic('back',16)}</span></button></div></div>
  <div class="legend" style="margin:12px 0">${[['B','Montag Bouldern','var(--boulder)'],['L','Mittwoch Klettern & Speed','var(--lead)'],['C','Wettkämpfe','var(--speed)'],['F','Ferien & Feiertage','var(--muted)']].map(([k,n,c])=>`<button class="chip" data-act="calF" data-arg="${k}" aria-pressed="${!!f[k]}" style="${f[k]?'':'opacity:.45'}"><i style="background:${c}"></i>${n}</button>`).join('')}</div>
  <div class="grid" style="grid-template-columns:minmax(0,3fr) minmax(0,1.2fr)" id="calgrid">
  <div><div class="cal">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(d=>`<div class="h">${d}</div>`).join('')}
  ${cells.map(c=>{const ev=calEvents(c);const out=c.slice(0,7)!==m;return `<button class="day ${out?'out':''} ${ferien(c)?'fer':''} ${c===today?'today':''}" data-act="calDay" data-arg="${c}" aria-label="${fmtL(c)}"><span class="n">${P(c).getDate()}</span>${ev.map(e=>`<span class="ev ${e.c}" ${e.cancel?'style="text-decoration:line-through;opacity:.6"':''}>${esc(e.txt)}</span>`).join('')}</button>`}).join('')}</div></div>
  <div class="grid" style="align-content:start"><div class="panel"><h3>${ic('cal')} Demnächst</h3><ul class="list">${up.map(([d,e])=>`<li><span class="dot" style="background:${e.c==='B'?'var(--boulder)':e.c==='L'?'var(--lead)':'var(--speed)'}"></span><div><b>${fmt(d)}</b> ${esc(e.txt)}${e.t?`<br><span class="small muted">${esc(e.t.content)}</span>`:''}</div></li>`).join('')}</ul></div>
  <div class="panel blue"><h3>${ic('peak')} Nächste Ferien</h3><ul class="list">${fer.map(h=>`<li><span class="dot" style="background:var(--muted)"></span><div><b>${esc(h[2])}</b><br><span class="small">${fmtS(h[0])}${h[0]!==h[1]?' – '+fmtS(h[1]):''} · kein Training</span></div></li>`).join('')}</ul></div></div></div></div>`;
}
ACT.calNav=el=>{const v=Number(el.dataset.arg);if(!v){S.calMonth=null;return render()}const m=S.calMonth||TODAY().slice(0,7);const [y,mo]=m.split('-').map(Number);const d=new Date(y,mo-1+v,1,12);S.calMonth=iso(d).slice(0,7);render()};
ACT.calF=el=>{const k=el.dataset.arg;S.calFilter[k]=S.calFilter[k]?0:1;render()};
ACT.calDay=el=>{const s=el.dataset.arg;const ev=calEvents(s);const t=trainingOn(s);const ss=S.sessions[s];
  sheet(`<h2>${fmtL(s)}</h2>${ev.length?'':'<p class="muted">Kein Training an diesem Tag.</p>'}
  ${t?`<div class="panel" style="margin-bottom:12px"><h3><span class="unit" style="background:${t.kind==='B'?'var(--boulder)':'var(--lead)'}">${t.kind==='B'?'Mo':'Mi'}</span> ${t.label} · 16:30–19:00</h3>${t.phase&&phaseOf(t.phase)?`<p><span class="chip">${phaseOf(t.phase).camp}: ${phaseOf(t.phase).name}</span> ${typeChip(t.type)}</p>`:''}<p>${esc(t.content)}</p>${t.tech?`<p><b>Technik:</b> ${esc(t.tech)}</p>`:''}${ss?`<p>${ss.status==='cancel'?'<b>Ausgefallen</b>':'<span class="chip easy">gemacht</span>'}</p>${ss.kids?`<div class="coachnote">${avatar('monkey','#ffc93c',32)}<div>${esc(ss.kids)}</div></div>`:''}`:''}</div>`:''}
  ${ev.filter(e=>e.comp).map(e=>{const c=e.comp;return `<div class="panel" style="margin-bottom:12px"><h3>${ic('medal')} ${esc(c.name)}</h3><p>${c.tentative?'Termin noch offen: voraussichtlich Woche ab '+fmtS(c.start):fmtL(c.start)+(c.end!==c.start?' – '+fmtL(c.end):'')}</p><div class="row">${(c.disc||[]).map(d=>`<span class="chip ${d}">${DISC[d].n}</span>`).join('')}<span class="chip">${esc(c.rank||'')}</span></div>${c.place?`<p style="margin-top:8px"><b>Ort:</b> ${esc(c.place)}</p>`:''}${c.wertung?`<p><b>Wertung:</b> ${esc(c.wertung)}</p>`:''}${c.note?`<p>${esc(c.note)}</p>`:''}</div>`}).join('')}
  ${ev.filter(e=>e.c==='F'||e.c==='X').map(e=>`<p><b>${esc(e.txt)}</b>${e.c==='F'?' · kein Training':''}</p>`).join('')}`)};

/* ---------- Ziele ---------- */
function radarSVG(self,coach){
  const N=AXES.length,R=110,cx=170,cy=160;const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+Math.cos(a)*R*v/5,cy+Math.sin(a)*R*v/5]};
  const poly=(o,col,dash)=>`<polygon points="${AXES.map((a,i)=>pt(i,o[a.id]||0).join(',')).join(' ')}" fill="${col}" fill-opacity="${dash?0:.28}" stroke="${col}" stroke-width="3" ${dash?'stroke-dasharray="6 5"':''}/>`;
  return `<svg class="radar" viewBox="-50 0 440 320" role="img" aria-label="Stärken und Schwächen">${[1,2,3,4,5].map(l=>`<polygon points="${AXES.map((a,i)=>pt(i,l).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`).join('')}
  ${AXES.map((a,i)=>{const [x,y]=pt(i,5);const [lx,ly]=pt(i,6.1);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/><text x="${lx}" y="${ly+4}" text-anchor="${Math.abs(lx-cx)<10?'middle':lx>cx?'start':'end'}">${a.n}</text>`}).join('')}
  ${coach&&Object.keys(coach).length?poly(coach,'#1f8fd0',1):''}${poly(self,'#ff7a1a')}</svg>`;
}
function chipToggle(field,opts,sel){return `<div class="seg">${opts.map((o,i)=>`<button type="button" data-act="vchip" data-arg="${field}|${i}" aria-pressed="${(sel||[]).includes(o)}">${esc(o)}</button>`).join('')}</div>`}
function viewZiele(){
  const id=me();const g=goalsOf(id);const goals=g.goals||[];const mix=GOAL_KINDS.map(([k,d,c])=>({k,d,c,n:goals.filter(x=>(x.kind||'Lernen')===k).length}));
  const onlyResult=goals.length&&mix[3].n===goals.length;const ny=g.notYet||[];
  return hero('Mein Gipfel','Ein Gipfel ist mehr als ein Pokal: Wer willst du als Kletterin oder Kletterer sein, was willst du können, was erleben?',1)+`<div class="wrap page"><div class="grid g2">
  <div class="panel"><h3>${ic('peak')} Meine Vision</h3>
   <form data-form="vision"><label class="field"><span>Mein großer Traum</span><textarea id="vi-v" placeholder="Irgendwann will ich …">${esc(g.vision)}</textarea></label><label class="field"><span>Warum ist mir das wichtig?</span><textarea id="vi-w" placeholder="Weil …">${esc(g.why)}</textarea></label><button class="btn" type="submit">${ic('check')} Speichern</button></form>
   <h4 style="margin-top:16px">So will ich als Kletterer oder Kletterin sein</h4>${chipToggle('who',VISION.who,g.who)}
   <h4 style="margin-top:14px">Das will ich können</h4>${chipToggle('skills',VISION.skills,g.skills)}
   <h4 style="margin-top:14px">Das will ich erleben</h4>${chipToggle('live',VISION.live,g.live)}
   ${g.coachNote?`<div class="coachnote">${avatar('monkey','#ffc93c',36)}<div><b>Trainerin:</b> ${esc(g.coachNote)}</div></div>`:''}</div>
  <div class="grid" style="align-content:start">
  <div class="panel stampbook"><h3>${ic('bolt')} Kann ich noch nicht … aber bald!</h3><p class="small">Das kleine Wort <b>noch</b> macht den Unterschied. Schreib auf, was du noch nicht kannst. Wenn es klappt, hakst du es ab.</p>
   <ul class="list">${ny.map(x=>`<li style="align-items:center"><button class="tick" data-act="nyTick" data-arg="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="Kann ich jetzt">${x.done?ic('check',18,3):''}</button><span style="flex:1">${x.done?`<b>Kann ich jetzt:</b> ${esc(x.txt)} <span class="small muted">seit ${new Date(x.done).toLocaleDateString('de-DE')}</span>`:`Ich kann <b>noch</b> nicht: ${esc(x.txt)}`}</span><button class="btn sm ghost" data-act="nyDel" data-arg="${esc(x.id)}" aria-label="Löschen">${ic('x',14)}</button></li>`).join('')||'<li class="muted">Noch leer.</li>'}</ul>
   <form data-form="notyet" style="margin-top:10px" class="row"><input id="ny-t" type="text" placeholder="z. B. einen Heelhook halten" style="flex:1 1 200px"><button class="btn ghost" type="submit">${ic('plus')} Dazu</button></form></div>
  <div class="panel"><h3>${ic('flag')} Meine Ziele für die Saison</h3>
   <div class="row small" style="gap:6px;margin-bottom:8px">${mix.map(m=>`<span class="chip" style="border-color:${m.c}"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${m.c}"></i>${m.k}: ${m.n}</span>`).join('')}</div>
   <p class="small muted">${onlyResult?'Platzierungen hast du nicht ganz in der Hand. Nimm noch ein Lern- oder Kopf-&-Herz-Ziel dazu, das kannst du selbst schaffen.':'Gut ist eine Mischung: Lernziele und Kopf-&-Herz-Ziele hast du selbst in der Hand, Ergebnisse kommen dann oft von allein.'}</p>
   ${goals.map(x=>{const kk=GOAL_KINDS.find(k=>k[0]===(x.kind||'Lernen'))||GOAL_KINDS[0];return `<div class="goal ${x.done?'done':''}"><button class="tick" data-act="goalTick" data-arg="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="Erledigt">${x.done?ic('check',18,3):''}</button><div style="flex:1"><div class="gt"><b>${esc(x.txt)}</b></div><div class="row small"><span class="chip" style="border-color:${kk[2]}">${esc(kk[0])}</span>${x.disc?`<span class="chip ${x.disc}">${DISC[x.disc].n}</span>`:''}</div>${x.step?`<div class="small" style="margin-top:4px"><b>Mein nächster Schritt:</b> ${esc(x.step)}</div>`:''}</div><button class="btn sm ghost" data-act="goalDel" data-arg="${esc(x.id)}" aria-label="Ziel löschen">${ic('x',16)}</button></div>`}).join('')||'<p class="muted">Noch keine Ziele.</p>'}
   <form data-form="goal" style="margin-top:12px"><label class="field"><span>Neues Ziel</span><input id="go-t" type="text" placeholder="z. B. Heelhook sicher können"></label>
   <div class="grid g2"><label class="field"><span>Art</span><select id="go-k">${GOAL_KINDS.map(k=>`<option value="${k[0]}">${k[0]}: ${k[1]}</option>`).join('')}</select></label><label class="field"><span>Disziplin</span><select id="go-d"><option value="">Allgemein</option>${Object.entries(DISC).map(([k,d])=>`<option value="${k}">${d.n}</option>`).join('')}</select></label></div>
   <label class="field"><span>Mein nächster Schritt dafür (freiwillig)</span><input id="go-s" type="text" placeholder="z. B. jedes Training 3 Hooks üben"></label>
   <button class="btn ghost" type="submit">${ic('plus')} Ziel hinzufügen</button></form>
   <h4 style="margin-top:12px">Ideen zum Antippen</h4><div class="seg">${GOAL_KINDS.flatMap(([k])=>GOAL_IDEAS[k].map(t=>`<button type="button" data-act="goalIdea" data-arg="${esc(k)}|${esc(t)}">${esc(t)}</button>`)).join('')}</div></div></div></div>
  ${speedPanel(id)}
  <div class="panel" style="margin-top:16px"><h3>${ic('eye')} Stärken & Schwächen</h3><div class="grid g2"><div>
   <p class="small muted">Schätz dich ehrlich ein: 1 = übe ich noch, 5 = kann ich schon gut. Schwächen sind keine Fehler, sondern dein nächster Trainingsschritt.</p>
   ${AXES.map(a=>`<label class="rate"><b>${a.n}</b><input type="range" min="1" max="5" value="${g.self[a.id]||3}" data-rate="${a.id}" aria-label="${a.n}"></label>`).join('')}
   <h4 style="margin-top:14px">Mein Fokus (wähle 2)</h4><div class="seg">${AXES.map(a=>`<button data-act="focus" data-arg="${a.id}" aria-pressed="${(g.focus||[]).includes(a.id)}">${a.n}</button>`).join('')}</div></div>
   <div>${radarSVG(g.self,g.coachRate)}<div class="legend" style="justify-content:center"><span><i style="background:#ff7a1a"></i>Ich</span>${Object.keys(g.coachRate||{}).length?'<span><i style="background:#1f8fd0"></i>Trainerin</span>':''}</div>
   ${(g.focus||[]).length?`<div class="panel blue" style="margin-top:12px"><b>Übungen für deinen Fokus:</b><ul class="list" style="margin-top:6px">${g.focus.flatMap(a=>(AXIS_TIPS[a]||[]).slice(0,1).map(tid=>{const t=TECH.find(x=>x.id===tid);return `<li><span class="dot"></span><span><b>${esc(t.short)}:</b> ${esc(t.drills.slice(0,2).join(', '))} <button class="btn sm ghost" data-act="tech" data-arg="${t.id}">mehr</button></span></li>`})).join('')}</ul></div>`:''}</div></div></div></div>`;
}
const saveGoals=(id,g)=>save(`kids/${id}/state/goals`,g);
FORMS.vision=async()=>{const id=me();const g=goalsOf(id);await saveGoals(id,{...g,vision:$('#vi-v').value.trim(),why:$('#vi-w').value.trim()});toast('Vision gespeichert!');syncStamps(id,true)};
ACT.vchip=async el=>{const [f,i]=el.dataset.arg.split('|');const o=VISION[f][Number(i)];const id=me();const g=goalsOf(id);const cur=g[f]||[];const nx=cur.includes(o)?cur.filter(x=>x!==o):[...cur,o];el.setAttribute('aria-pressed',nx.includes(o));await saveGoals(id,{...g,[f]:nx})};
FORMS.notyet=async()=>{const t=$('#ny-t').value.trim();if(!t)return;const id=me();const g=goalsOf(id);await saveGoals(id,{...g,notYet:[...(g.notYet||[]),{id:uid(),txt:t,done:0}]})};
ACT.nyTick=async el=>{const id=me();const g=goalsOf(id);const ny=(g.notYet||[]).map(x=>x.id===el.dataset.arg?{...x,done:x.done?0:Date.now()}:x);await saveGoals(id,{...g,notYet:ny});if(ny.find(x=>x.id===el.dataset.arg).done)toast('Aus „noch nicht“ wurde „kann ich“! Stark.','star');setTimeout(()=>syncStamps(id,true),400)};
ACT.nyDel=async el=>{const id=me();const g=goalsOf(id);await saveGoals(id,{...g,notYet:(g.notYet||[]).filter(x=>x.id!==el.dataset.arg)})};
FORMS.goal=async()=>{const t=$('#go-t').value.trim();if(!t)return;const id=me();const g=goalsOf(id);await saveGoals(id,{...g,goals:[...(g.goals||[]),{id:uid(),txt:t,disc:$('#go-d').value,kind:$('#go-k').value,step:$('#go-s').value.trim(),done:false}]});toast('Ziel hinzugefügt!');setTimeout(()=>syncStamps(id,true),400)};
ACT.goalIdea=el=>{const [k,t]=el.dataset.arg.split('|');$('#go-t').value=t;$('#go-k').value=k;$('#go-s').focus()};
ACT.goalTick=async el=>{const id=me();const g=goalsOf(id);const goals=g.goals.map(x=>x.id===el.dataset.arg?{...x,done:!x.done,doneAt:!x.done?Date.now():null}:x);await saveGoals(id,{...g,goals});if(goals.find(x=>x.id===el.dataset.arg).done)toast('Ziel erreicht! Stark!','star');setTimeout(()=>syncStamps(id,true),400)};
ACT.goalDel=async el=>{const id=me();const g=goalsOf(id);await saveGoals(id,{...g,goals:g.goals.filter(x=>x.id!==el.dataset.arg)})};
ACT.focus=async el=>{const id=me();const g=goalsOf(id);let f=[...(g.focus||[])];const a=el.dataset.arg;f=f.includes(a)?f.filter(x=>x!==a):[...f,a].slice(-2);await saveGoals(id,{...g,focus:f});setTimeout(()=>syncStamps(id,true),400)};

/* ---------- Speed-Kurve ---------- */
const fmtT=t=>t.toFixed(2).replace('.',',');
function speedData(kid){const pts=[];Object.entries(S.sessions).forEach(([d,s])=>{const v=s.speed&&s.speed[kid];if(v&&v.t15>0)pts.push({d,t:v.t15,src:'coach'})});
  (S.entries[kid]||[]).forEach(e=>{if(e.speed15>0&&!pts.find(p=>p.d===e.date))pts.push({d:e.date,t:Number(e.speed15),src:'self'})});return pts.sort((a,b)=>a.d.localeCompare(b.d))}
function trendOf(pts){if(pts.length<3)return null;const x0=P(pts[0].d);const xs=pts.map(p=>(P(p.d)-x0)/864e5),ys=pts.map(p=>p.t);const n=xs.length,mx=xs.reduce((a,b)=>a+b)/n,my=ys.reduce((a,b)=>a+b)/n;
  let sxy=0,sxx=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)**2});const m=sxx?sxy/sxx:0;const b=my-m*mx;return{m,b,from:b,to:m*xs[n-1]+b}}
function speedPanel(kid,coachMode){const pts=speedData(kid);
  const best=pts.length?pts.reduce((a,p)=>p.t<a.t?p:a):null;const tr=trendOf(pts);
  const head=!pts.length?'Noch keine Speed-Zeiten':tr?(tr.to<tr.from?`Dein Trend: ${fmtT(tr.from-tr.to)} s schneller seit ${fmtS(pts[0].d)}`:'Dein Trend ist gerade flach. Dranbleiben lohnt sich!'):'Noch zu wenig Messungen für einen Trend';
  if(pts.length)afterRender.push(()=>{const el=document.getElementById('speedfig');if(el)drawSpeed(el,pts,tr)});
  return `<div class="panel" style="margin-top:16px"><div class="spread"><h3 style="margin:0">${ic('bolt')} ${coachMode?'Speed':'Meine Speed-Kurve'}: Zeit bis Griff 15</h3>${best?`<span class="chip S">Bestzeit ${fmtT(best.t)} s · ${fmtS(best.d)}</span>`:''}</div>
  <p style="margin:8px 0 0"><b>${head}</b></p>
  ${pts.length?`<div class="fig" style="min-height:260px;margin-top:8px"><svg id="speedfig" role="img" aria-label="Speed-Zeiten bis Griff 15 über die Saison"></svg><div id="speedtip" class="chip" style="position:absolute;display:none;pointer-events:none;background:var(--bg)"></div></div>
   <div class="legend small" style="margin-top:6px"><span><i style="background:var(--speed);border-radius:50%"></i>im Training gestoppt</span><span><i style="background:var(--bg);border:2px solid var(--speed);border-radius:50%"></i>selbst eingetragen</span><span><i style="background:var(--muted);height:3px"></i>Trend</span></div>
   <p class="small muted" style="margin-top:6px">Mal schneller, mal langsamer ist ganz normal: Müdigkeit, Tagesform, Aufwärmen. Wichtig ist die Linie über viele Wochen.</p>
   <details class="small"><summary>Alle Zeiten als Tabelle</summary><div class="scroll"><table><thead><tr><th>Datum</th><th style="text-align:right">Zeit</th><th>Quelle</th></tr></thead><tbody>${[...pts].reverse().map(p=>`<tr><td>${fmtS(p.d)}</td><td style="text-align:right" class="nowrap">${fmtT(p.t)} s</td><td>${p.src==='coach'?'Training':'selbst'}</td></tr>`).join('')}</tbody></table></div></details>`
  :`<p class="small muted">Mittwochs stoppt deine Trainerin die Zeit bis zum 15. Griff und trägt deine beste Zeit gleich ein. So entsteht hier über die Monate deine Kurve.</p>`}</div>`}
function drawSpeed(svg,pts,tr){const tip=document.getElementById('speedtip');
  const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;const ml=W<520?54:64,mr=20,mt=26,mb=30;
    const x0=P(pts[0].d).getTime(),x1=Math.max(P(pts[pts.length-1].d).getTime(),x0+864e5*14);const ts=pts.map(p=>p.t);let lo=Math.floor(Math.min(...ts)*2)/2-.5,hi=Math.ceil(Math.max(...ts)*2)/2+.5;
    const X=d=>ml+(P(d).getTime()-x0)/(x1-x0)*(W-ml-mr),Y=t=>mt+(t-lo)/(hi-lo)*(H-mt-mb);
    const step=(hi-lo)>4?1:.5;let grid='';for(let v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step){const y=Y(v);grid+=`<line x1="${ml}" x2="${W-mr}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/><text x="${ml-8}" y="${y+4}" text-anchor="end" font-size="13" fill="var(--muted)">${String(v).replace('.',',')} s</text>`}
    let xt='';const d0=P(pts[0].d);for(let m=0;m<24;m++){const dt=new Date(d0.getFullYear(),d0.getMonth()+m,1,12);if(dt.getTime()>x1)break;if(dt.getTime()<x0)continue;const x=X(iso(dt));if(W<520&&m%2)continue;xt+=`<text x="${x}" y="${H-8}" text-anchor="middle" font-size="13" fill="var(--muted)">${MN[dt.getMonth()].slice(0,3)}</text>`}
    const line=pts.map((p,i)=>`${i?'L':'M'}${X(p.d).toFixed(1)} ${Y(p.t).toFixed(1)}`).join(' ');
    const trend=tr?`<line x1="${X(pts[0].d)}" y1="${Y(tr.from)}" x2="${X(pts[pts.length-1].d)}" y2="${Y(tr.to)}" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 5"/>`:'';
    const best=pts.reduce((a,p)=>p.t<a.t?p:a);
    svg.innerHTML=`${grid}<text x="${ml}" y="14" font-size="13" font-weight="800" fill="var(--ink)">schneller ↑</text>${xt}${trend}<path d="${line}" fill="none" stroke="var(--speed)" stroke-width="2" stroke-opacity=".55"/>
    ${pts.map(p=>`<circle cx="${X(p.d)}" cy="${Y(p.t)}" r="5" fill="${p.src==='coach'?'var(--speed)':'var(--bg)'}" stroke="${p.src==='coach'?'var(--bg)':'var(--speed)'}" stroke-width="2"/>`).join('')}
    <text x="${Math.min(X(best.d),W-mr-60)}" y="${Y(best.t)-12}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)" style="paint-order:stroke;stroke:var(--panel);stroke-width:4px">Bestzeit</text>`;
    svg.onpointermove=e=>{const r=svg.getBoundingClientRect();const mx=e.clientX-r.left;let bp=pts[0],bd=1e9;pts.forEach(p=>{const d=Math.abs(X(p.d)-mx);if(d<bd){bd=d;bp=p}});
      tip.style.display='block';tip.textContent=`${fmtS(bp.d)}: ${fmtT(bp.t)} s${bp.src==='self'?' (selbst)':''}`;tip.style.left=Math.min(W-150,Math.max(0,X(bp.d)-60))+'px';tip.style.top=Math.max(0,Y(bp.t)-44)+'px'};
    svg.onpointerleave=()=>{tip.style.display='none'}};
  draw();if(svg._ro)svg._ro.disconnect();const ro=new ResizeObserver(draw);ro.observe(svg);svg._ro=ro}

let rateT=0;document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.rate&&me()){clearTimeout(rateT);const id=me();rateT=setTimeout(async()=>{const g=goalsOf(id);const self={...g.self};document.querySelectorAll('[data-rate]').forEach(x=>self[x.dataset.rate]=Number(x.value));await save(`kids/${id}/state/goals`,{...g,self})},300)}});
