/* ===== Sammeln ===== */
function viewSammeln(){
  const id=me();const gm=game(id);const tab=S.samTab;const packs=packsAvail(id);
  const tabs=[['karten','Karten','cards'],['stempel','Stempelheft','star'],['freunde','Freunde & Tauschen','rope'],['quartett','Quartett','bolt']];
  let body='';
  if(tab==='karten'){const uniq=Object.values(gm.cards).filter(n=>n>0).length;
    body=`<div class="grid g2" style="align-items:start;margin-bottom:18px">${rewardsBox(id,false)}
     <div class="panel"><h3>${ic('cards')} Mein Album</h3><p><b>${uniq}</b> von ${CARDS.length} Karten</p><div class="bar"><i style="width:${uniq/CARDS.length*100}%;background:var(--gold)"></i></div>
     <ul class="list small" style="margin-top:12px">${RAR.slice(1).map((r,i)=>{const n=CARDS.filter(c=>c.r===i+1);return `<li style="align-items:center"><span class="stars" style="min-width:5.5em">${'★'.repeat(i+1)}</span><span style="flex:1">${r.n}</span><b>${n.filter(c=>gm.cards[c.id]).length}/${n.length}</b></li>`}).join('')}</ul>
     <p class="small muted" style="margin-top:8px">Doppelte Karten kannst du mit Freunden tauschen.</p></div></div>
     <div class="cards">${CARDS.map(c=>gm.cards[c.id]?cardHTML(c,{count:gm.cards[c.id]}):cardHTML(c,{locked:1})).join('')}</div>`}
  if(tab==='stempel'){const defs=stampDefs(id);const cats=[...new Set(defs.map(d=>d.k))];
    body=cats.map(k=>`<h3 style="margin-top:18px">${esc(k)}</h3><div class="stamps">${defs.filter(d=>d.k===k).map(d=>{const on=gm.stamps[d.id];return `<button class="stampc stampbook" data-act="stampInfo" data-arg="${esc(d.id)}">${stampSVG(d,!!on,96)}<b>${esc(d.n)}</b>${on?`<span class="small muted">${new Date(on.at).toLocaleDateString('de-DE')}</span>`:`<span class="small muted">${esc(d.d)}</span>`}</button>`}).join('')}</div>`).join('')}
  if(tab==='freunde')body=friendsView(id);
  if(tab==='quartett')body=quartettView(id);
  return hero('Sammeln','Stempel verdienen, Päckchen öffnen, Karten tauschen.',1)+`<div class="wrap page"><div class="tabs" role="tablist">${tabs.map(([k,n,i])=>`<button data-act="samTab" data-arg="${k}" aria-pressed="${tab===k}">${ic(i,18)} ${n}</button>`).join('')}</div>${body}</div>`;
}
ACT.samTab=el=>{S.samTab=el.dataset.arg;if(S.route!=='sammeln')go('sammeln');else render()};
ACT.stampInfo=el=>{const id=me()||S.tkid;const d=stampDefs(id).find(x=>x.id===el.dataset.arg);const on=game(id).stamps[d.id];sheet(`<div style="text-align:center">${stampSVG(d,!!on,170)}<h2>${esc(d.n)}</h2><p>${esc(d.d||'Von deiner Trainerin vergeben.')}</p><p class="muted">${on?'Bekommen am '+new Date(on.at).toLocaleDateString('de-DE'):'Noch nicht geschafft'} · ${d.p||1} ${(d.p||1)===1?'Kristall':'Kristalle'}</p></div>`)};
ACT.card=el=>{const c=CARDS.find(x=>x.id===el.dataset.card);const owner=me()||S.tkid;const n=owner?game(owner).cards[c.id]||0:0;
  sheet(`<div class="card big" data-r="${c.r}" style="--tc:${TYPES[c.t].c}">${cardHTML(c,{count:n}).replace(/^<button[^>]*>/,'').replace(/<\/button>$/,'')}</div><p style="margin-top:14px"><b>Wusstest du?</b> ${esc(c.f)}</p><p class="small muted">Spezialzug „${esc(c.m)}“ · ${RAR[c.r].n} · ${n?'Du hast '+n+'×':'Noch nicht in deinem Album'}</p>`)};
ACT.openPackUI=el=>{const sp=el&&el.dataset&&el.dataset.arg==='special';const left=sp?specialAvail(me()):packsAvail(me());
  sheet(`<div style="text-align:center"><h2>${sp?'Gipfel-Booster':'Kartenpäckchen'}</h2><p>${sp?'Für 4 Wochen Tagebuch am Stück! Hier stecken viel öfter 3-, 4- und 5-Sterne-Karten drin.':'Tippe auf das Päckchen!'}</p><button class="pack ${sp?'special':''}" data-act="doOpen" data-arg="${sp?'special':''}" aria-label="Öffnen">${sp?'Gipfel-<br>Booster':'Gipfel-<br>karten'}<svg width="60" height="60" viewBox="20 20 160 150">${drawMonkey(sp?['#e0a400','#fff1b8']:['#8a5a3b','#f2d2b0'],sp?{gold:1}:{})}</svg></button><p class="muted" style="margin-top:12px">Noch ${left} übrig</p></div>`)};
ACT.doOpen=async el=>{const sp=el.dataset.arg==='special';const before=sp?specialAvail(me()):packsAvail(me());const got=await openPack(me(),sp);if(!got.length)return sheet('');const more=before-1;
  sheet(`<h2 style="text-align:center">Neue Karten!</h2><div class="reveal" style="grid-template-columns:repeat(${got.length},minmax(0,1fr));max-width:${got.length*220}px;margin:0 auto">${got.map((g,i)=>{const c=CARDS.find(x=>x.id===g.id);return `<div class="pop" style="position:relative;animation-delay:${i*.25}s">${g.isNew?'<span class="new">NEU</span>':''}${cardHTML(c)}</div>`}).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:16px">${more>0?`<button class="btn gold" data-act="openPackUI" data-arg="${sp?'special':''}">${ic('gift')} Noch eins!</button>`:''}<button class="btn ghost" data-act="close">Fertig</button></div>`);setTimeout(()=>syncStamps(me(),true),2500)};

/* Freunde & Tauschen */
const fid=(a,b)=>[a,b].sort().join('__');
function friendsView(id){
  const others=Object.keys(S.kids).filter(k=>k!==id);
  const rel=k=>S.friends.find(f=>f.id===fid(id,k));
  const fr=others.filter(k=>rel(k)&&rel(k).status==='ok');const inc=others.filter(k=>rel(k)&&rel(k).status==='pending'&&rel(k).from!==id);const out=others.filter(k=>rel(k)&&rel(k).status==='pending'&&rel(k).from===id);const rest=others.filter(k=>!rel(k));
  const tin=S.trades.filter(t=>t.status==='open'&&t.to===id),tout=S.trades.filter(t=>t.status==='open'&&t.from===id);
  const cn=cid=>{const c=CARDS.find(x=>x.id===cid);return c?c.n:'?'};
  return `<div class="grid g2"><div class="panel"><h3>${ic('rope')} Meine Seilschaft</h3>${fr.length?fr.map(k=>`<div class="spread" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row">${kidAv(k,44)}<b>${esc(kidName(k))}</b><span class="small muted">${Object.values(game(k).cards).filter(n=>n>0).length} Karten</span></div><div class="row"><button class="btn sm" data-act="tradeNew" data-arg="${esc(k)}">${ic('swap',16)} Tauschen</button><button class="btn sm ghost" data-act="album" data-arg="${esc(k)}">Album</button></div></div>`).join(''):'<p class="muted">Noch keine Freunde. Schick unten eine Anfrage!</p>'}
   ${inc.length?`<h4 style="margin-top:14px">Anfragen an dich</h4>${inc.map(k=>`<div class="spread" style="padding:6px 0"><div class="row">${kidAv(k,36)}<b>${esc(kidName(k))}</b></div><div class="row"><button class="btn sm" data-act="friendOk" data-arg="${esc(fid(id,k))}">Annehmen</button><button class="btn sm ghost" data-act="friendNo" data-arg="${esc(fid(id,k))}">Nein danke</button></div></div>`).join('')}`:''}
   ${out.length?`<p class="small muted" style="margin-top:10px">Wartet auf Antwort: ${out.map(k=>esc(kidName(k))).join(', ')}</p>`:''}
   ${rest.length?`<h4 style="margin-top:14px">Kletterfreunde finden</h4><div class="row">${rest.map(k=>`<button class="btn sm ghost" data-act="friendAsk" data-arg="${esc(k)}">${kidAv(k,26)} ${esc(kidName(k))}</button>`).join('')}</div>`:''}</div>
  <div class="panel"><h3>${ic('swap')} Tauschangebote</h3>${tin.length?tin.map(t=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="row">${kidAv(t.from,36)}<b>${esc(kidName(t.from))}</b> bietet dir <b>${esc(cn(t.give))}</b> für deine <b>${esc(cn(t.want))}</b></div>
   <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px;margin:8px 0;max-width:340px">${cardHTML(CARDS.find(c=>c.id===t.give))}${cardHTML(CARDS.find(c=>c.id===t.want))}</div>
   <div class="row"><button class="btn sm" data-act="tradeOk" data-arg="${esc(t.id)}">${ic('check',16)} Tauschen</button><button class="btn sm ghost" data-act="tradeNo" data-arg="${esc(t.id)}">Ablehnen</button></div></div>`).join(''):'<p class="muted">Keine Angebote.</p>'}
   ${tout.length?`<h4 style="margin-top:12px">Deine Angebote</h4>${tout.map(t=>`<p class="small">An ${esc(kidName(t.to))}: ${esc(cn(t.give))} gegen ${esc(cn(t.want))} <button class="btn sm ghost" data-act="tradeNo" data-arg="${esc(t.id)}">Zurückziehen</button></p>`).join('')}`:''}
   <p class="small muted" style="margin-top:10px">Du kannst doppelte Karten anbieten. Dein Freund sieht das Angebot, wenn er sich anmeldet.</p></div></div>`;
}
ACT.friendAsk=async el=>{const id=me(),k=el.dataset.arg;const [a,b]=[id,k].sort();await save('friends/'+fid(id,k),{a,b,from:id,status:'pending',at:Date.now()});toast('Anfrage geschickt!')};
ACT.friendOk=async el=>{const f=S.friends.find(x=>x.id===el.dataset.arg);if(!f)return;const {id:_f,...fr}=f;await save('friends/'+f.id,{...fr,status:'ok'});toast('Ihr seid jetzt eine Seilschaft!','rope');setTimeout(()=>{syncStamps(f.a);syncStamps(f.b,me()===f.b);if(me()===f.a)syncStamps(f.a,true)},500)};
ACT.friendNo=el=>del('friends/'+el.dataset.arg);
ACT.album=el=>{const k=el.dataset.arg;const gm=game(k);sheet(`<h2>Album von ${esc(kidName(k))}</h2><div class="cards">${CARDS.filter(c=>gm.cards[c.id]).map(c=>cardHTML(c,{count:gm.cards[c.id]})).join('')||'<p class="muted">Noch leer.</p>'}</div>`)};
let tdraft={};
ACT.tradeNew=el=>{tdraft={to:el.dataset.arg,give:null,want:null};tradeSheet()};
function tradeSheet(){const id=me(),k=tdraft.to;const mine=game(id).cards,theirs=game(k).cards;
  const dup=CARDS.filter(c=>(mine[c.id]||0)>1);const want=CARDS.filter(c=>theirs[c.id]);
  const pick=(list,key)=>`<div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">${list.map(c=>`<div style="outline:${tdraft[key]===c.id?'4px solid var(--gold)':'none'};border-radius:18px" data-act="tpick" data-arg="${key}|${c.id}">${cardHTML(c,{count:key==='give'?mine[c.id]:theirs[c.id]}).replace('data-card','data-x')}</div>`).join('')||'<p class="muted">Keine passenden Karten.</p>'}</div>`;
  sheet(`<h2>Tausch mit ${esc(kidName(k))}</h2><h3>1. Welche doppelte Karte gibst du?</h3>${pick(dup,'give')}<h3 style="margin-top:16px">2. Welche Karte möchtest du?</h3>${pick(want,'want')}
  <button class="btn" style="margin-top:16px" data-act="tradeSend" ${tdraft.give&&tdraft.want?'':'disabled'}>${ic('swap')} Angebot schicken</button>`)}
ACT.tpick=el=>{const [k,c]=el.dataset.arg.split('|');tdraft[k]=c;tradeSheet()};
ACT.tradeSend=async()=>{if(!tdraft.give||!tdraft.want)return;await save('trades/'+uid(),{from:me(),to:tdraft.to,give:tdraft.give,want:tdraft.want,status:'open',at:Date.now()});sheet('');toast('Angebot verschickt!','swap')};
ACT.tradeNo=async el=>{const t=S.trades.find(x=>x.id===el.dataset.arg);if(t){const {id:_t,...tr}=t;await save('trades/'+t.id,{...tr,status:'declined',done:Date.now()})}};
ACT.tradeOk=async el=>{const t=S.trades.find(x=>x.id===el.dataset.arg);if(!t)return;const A=game(t.from),B=game(t.to);
  const {id:_t,...tr}=t;if(!(A.cards[t.give]>0)||!(B.cards[t.want]>0)){await save('trades/'+t.id,{...tr,status:'declined'});return toast('Die Karte ist nicht mehr da. Tausch abgebrochen.','x')}
  const ca={...A.cards},cb={...B.cards};ca[t.give]--;cb[t.want]--;ca[t.want]=(ca[t.want]||0)+1;cb[t.give]=(cb[t.give]||0)+1;
  await save(`kids/${t.from}/state/game`,{...A,cards:ca});await save(`kids/${t.to}/state/game`,{...B,cards:cb});await save('trades/'+t.id,{...tr,status:'accepted',done:Date.now()});
  toast('Getauscht!','swap');setTimeout(()=>{syncStamps(t.from);syncStamps(t.to,true)},600)};

/* Kletter-Quartett */
let Q=null;
function quartettView(id){const mine=CARDS.filter(c=>game(id).cards[c.id]);
  if(mine.length<3)return `<div class="empty">Du brauchst mindestens 3 Karten für das Quartett. Öffne Päckchen!</div>`;
  if(!Q||Q.kid!==id)return `<div class="panel" style="text-align:center"><h2>Kletter-Quartett</h2><p>Du gegen den Hallen-Yeti: 5 Runden. Du siehst deine Karte und wählst den Wert, der höher sein soll. Wer mehr Runden gewinnt, hat gewonnen!</p><p class="muted">Bisher gewonnen: ${game(id).qwins||0}</p><button class="btn gold" data-act="qStart">${ic('bolt')} Los geht's</button></div>`;
  const my=CARDS.find(c=>c.id===Q.mine[Q.round]),op=CARDS.find(c=>c.id===Q.op[Q.round]);
  return `<div class="panel"><div class="spread"><h3>Runde ${Math.min(Q.round+1,5)} von 5</h3><b>Du ${Q.w} : ${Q.l} Yeti</b></div>
  ${Q.round<5?`<div class="grid g2" style="align-items:start;max-width:620px;margin:0 auto"><div>${cardHTML(my)}${Q.res?'':`<div class="seg" style="margin-top:10px;justify-content:center">${STATN.map((n,i)=>`<button data-act="qPick" data-arg="${i}">${n} ${my.st[i]}</button>`).join('')}</div>`}</div>
  <div>${Q.res?cardHTML(op):`<div class="card locked"><div class="card-in"><div class="card-q">?</div><div class="card-n">Yeti-Karte</div></div></div>`}</div></div>
  ${Q.res?`<p style="text-align:center;font-weight:800;font-size:20px">${Q.res}</p><div style="text-align:center"><button class="btn" data-act="qNext">Weiter</button></div>`:''}`
  :`<div style="text-align:center"><h2>${Q.w>Q.l?'Gewonnen!':Q.w===Q.l?'Unentschieden!':'Der Yeti gewinnt diesmal.'}</h2><button class="btn" data-act="qStart">Nochmal</button></div>`}</div>`;
}
ACT.qStart=()=>{const id=me();const mine=CARDS.filter(c=>game(id).cards[c.id]).map(c=>c.id);const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const m=sh(mine);while(m.length<5)m.push(m[Math.floor(Math.random()*mine.length)]);const op=sh(CARDS.filter(c=>c.r<=3).map(c=>c.id)).slice(0,5);Q={kid:id,mine:m.slice(0,5),op,round:0,w:0,l:0,res:''};render()};
ACT.qPick=el=>{const i=Number(el.dataset.arg);const my=CARDS.find(c=>c.id===Q.mine[Q.round]),op=CARDS.find(c=>c.id===Q.op[Q.round]);
  if(my.st[i]>op.st[i]){Q.w++;Q.res=`${STATN[i]}: ${my.st[i]} gegen ${op.st[i]}. Runde für dich!`}else if(my.st[i]<op.st[i]){Q.l++;Q.res=`${STATN[i]}: ${my.st[i]} gegen ${op.st[i]}. Der Yeti holt die Runde.`}else Q.res=`${STATN[i]}: ${my.st[i]} gegen ${op.st[i]}. Gleichstand!`;render()};
ACT.qNext=async()=>{Q.round++;Q.res='';if(Q.round>=5&&Q.w>Q.l){const id=me();const gm=game(id);await save(`kids/${id}/state/game`,{...gm,qwins:(gm.qwins||0)+1});setTimeout(()=>syncStamps(id,true),500)}render()};

/* ===== Trainerbereich ===== */
function kidStats(id){const es=S.entries[id]||[];const a=attendance(id);const last=es[0];const pain=es.filter(e=>(e.pain||[]).length&&daysBetween(e.date,TODAY())<=21);
  return{es,a,last,pain,moods:es.slice(0,8).reverse().map(e=>e.mood||3)}}
function viewGruppe(){
  if(S.tkid&&S.kids[S.tkid])return kidDetail(S.tkid);
  const ids=Object.keys(S.kids).sort((a,b)=>kidName(a).localeCompare(kidName(b)));
  const feed=ids.flatMap(id=>(S.entries[id]||[]).map(e=>({...e,kid:id}))).sort((a,b)=>(b.at||0)-(a.at||0)).slice(0,12);
  const alerts=ids.flatMap(id=>kidStats(id).pain.map(e=>({id,e})));
  return `<div class="wrap page"><div class="spread"><h1 style="margin:0">Gruppe</h1><div class="row"><button class="btn" data-act="kidNew">${ic('plus')} Kind anlegen</button><button class="btn ghost" data-act="tSettings">${ic('gear')} Einstellungen</button></div></div>
  ${alerts.length?`<div class="warnbox" style="margin:14px 0">${ic('heart')}<div><b>Schmerzen gemeldet (letzte 3 Wochen):</b><br>${alerts.map(x=>`${esc(kidName(x.id))}: ${esc(x.e.pain.join(', '))} am ${fmt(x.e.date)}`).join(' · ')}<br><span class="small">Finger: eine Woche Kletterpause (Wachstumsfugen).</span></div></div>`:''}
  <div class="grid g2" style="margin-top:14px"><div class="grid" style="align-content:start">${ids.length?ids.map(id=>{const st=kidStats(id);const k=S.kids[id];return `<button class="kidrow" data-act="tkid" data-arg="${esc(id)}">${kidAv(id,52)}<div><b>${esc(k.name)}</b> <span class="small muted">${esc(k.ak||'')}</span><br><span class="small">${st.es.length} Einträge · ${st.a.att}/${st.a.total} Trainings${st.last?' · zuletzt '+fmt(st.last.date):''}</span>${st.pain.length?' <span class="flag small">Schmerz</span>':''}</div><div class="spark" aria-label="Stimmung">${st.moods.map(m=>`<i style="height:${m*5}px"></i>`).join('')}</div></button>`}).join(''):'<div class="empty">Noch keine Kinder. Lege die Gruppe mit „Kind anlegen“ an.</div>'}</div>
  <div class="panel"><h3>${ic('pen')} Neueste Einträge</h3>${feed.length?feed.map(e=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="row">${kidAv(e.kid,30)}<b>${esc(kidName(e.kid))}</b><span class="small muted">${fmt(e.date)} · ${e.type==='comp'?'Wettkampf':e.type==='free'?'Frei':'Training'}</span>${moodFace(e.mood||3,26)}</div><p class="small" style="margin:4px 0">${esc((e.good||e.learned||e.did||'').slice(0,140))}</p><button class="btn sm ghost" data-act="comment" data-arg="${esc(e.kid)}|${esc(e.id)}">${e.coach&&e.coach.text?'Kommentar ändern':'Kommentieren'}</button></div>`).join(''):'<p class="muted">Noch nichts geschrieben.</p>'}</div></div></div>`;
}
ACT.tkid=el=>{S.tkid=el.dataset.arg;S.tkidTab='tagebuch';render();window.scrollTo(0,0)};
ACT.tback=()=>{S.tkid=null;render()};
ACT.tkTab=el=>{S.tkidTab=el.dataset.arg;render()};
function kidDetail(id){const k=S.kids[id];const t=S.tkidTab;const g=goalsOf(id);const lv=techOf(id).levels;const gm=game(id);
  const tabs=[['tagebuch','Tagebuch','pen'],['ziele','Ziele','target'],['speed','Speed','bolt'],['technik','Technik','star'],['stempel','Stempel & Karten','gift'],['profil','Profil','gear']];
  let b='';
  if(t==='tagebuch'){const es=S.entries[id]||[];b=es.length?`<div class="grid">${es.map(e=>entryHTML(e,id,true)).join('')}</div>`:'<div class="empty">Noch keine Einträge.</div>'}
  if(t==='ziele')b=`<div class="grid g2"><div class="panel"><h3>Vision</h3><p>${esc(g.vision)||'<span class="muted">noch leer</span>'}</p>${g.why?`<p class="small"><b>Warum:</b> ${esc(g.why)}</p>`:''}<h3>Ziele</h3>${(g.goals||[]).map(x=>`<p>${x.done?'✓':'○'} ${esc(x.txt)} <span class="small muted">${x.disc?DISC[x.disc].n:''} ${esc(x.kind||'')}</span>${x.step?`<br><span class="small">Nächster Schritt: ${esc(x.step)}</span>`:''}</p>`).join('')||'<p class="muted">keine</p>'}
    <h3>So will ${esc(k.name)} sein · können · erleben</h3><div class="row" style="gap:6px">${[...(g.who||[]),...(g.skills||[]),...(g.live||[])].map(x=>`<span class="chip wrap">${esc(x)}</span>`).join('')||'<span class="muted">noch nichts gewählt</span>'}</div>
    <h3 style="margin-top:12px">Kann ich noch nicht …</h3>${(g.notYet||[]).map(x=>`<p style="margin:2px 0">${x.done?'✓ kann jetzt':'○ noch nicht'}: ${esc(x.txt)}</p>`).join('')||'<p class="muted">leer</p>'}
    <h3>Fokus</h3><p>${(g.focus||[]).map(a=>AXES.find(x=>x.id===a).n).join(', ')||'<span class="muted">nicht gewählt</span>'}</p>
    <form data-form="coachNote"><label class="field"><span>Nachricht an ${esc(k.name)} (sichtbar unter Ziele)</span><textarea id="cn-t">${esc(g.coachNote||'')}</textarea></label><button class="btn" type="submit">Speichern</button></form></div>
    <div class="panel">${radarSVG(g.self,g.coachRate)}<div class="legend" style="justify-content:center"><span><i style="background:#ff7a1a"></i>Selbsteinschätzung</span><span><i style="background:#1f8fd0"></i>Deine Einschätzung</span></div>
    <h4 style="margin-top:12px">Deine Einschätzung</h4>${AXES.map(a=>`<label class="rate"><b>${a.n}</b><input type="range" min="1" max="5" value="${(g.coachRate||{})[a.id]||3}" data-crate="${a.id}" aria-label="${a.n}"></label>`).join('')}</div></div>`;
  if(t==='speed')b=speedPanel(id,true);
  if(t==='technik')b=`<div class="panel"><p class="small muted">Der Stand ist für ${esc(k.name)} im Technik-Lexikon sichtbar. „Sitzt sicher“ bringt Stempel.</p><div class="scroll"><table><thead><tr><th>Thema</th><th>Stand</th></tr></thead><tbody>${TECH.map(x=>`<tr><td><b>${esc(x.name)}</b></td><td><div class="seg">${TECH_LEVELS.map((n,i)=>`<button data-act="tlvl" data-arg="${x.id}|${i}" aria-pressed="${(lv[x.id]||0)===i}">${n}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div></div>`;
  if(t==='stempel'){const defs=stampDefs(id);b=`<div class="grid g2"><div class="panel"><h3>${ic('star')} Trainer-Stempel vergeben</h3><div class="stamps">${COACH_STAMPS.map(s=>`<button class="stampc" data-act="giveStamp" data-arg="${s.id}">${stampSVG({...s,k:'Trainerin'},true,80)}<b>${esc(s.n)}</b></button>`).join('')}</div>
    <button class="btn gold" style="margin-top:12px" data-act="giveBonus">${ic('gift')} Extra-Päckchen schenken</button></div>
    <div class="panel"><h3>Stand</h3><p>${defs.filter(d=>gm.stamps[d.id]).length} Stempel · ${Object.values(gm.cards).filter(n=>n>0).length}/${CARDS.length} Karten · ${packsAvail(id)} Päckchen offen · ${gm.qwins||0} Quartett-Siege</p>
    <h4 style="margin-top:12px">Vergebene Stempel</h4><p class="small muted">Aus Versehen vergeben? Trainer- und Challenge-Stempel kannst du hier zurücknehmen. Automatische Stempel (z. B. für Einträge) kommen wieder, solange die Bedingung erfüllt ist.</p>
    <ul class="list">${defs.filter(d=>gm.stamps[d.id]).sort((a,b)=>gm.stamps[b.id].at-gm.stamps[a.id].at).map(d=>`<li style="align-items:center">${stampSVG(d,true,44)}<div style="flex:1"><b>${esc(d.n)}</b><br><span class="small muted">${new Date(gm.stamps[d.id].at).toLocaleDateString('de-DE')} · ${esc(d.k)}</span></div>${/^(m_|ch_)/.test(d.id)?`<button class="btn sm ghost" data-act="takeStamp" data-arg="${esc(d.id)}">${ic('x',14)} Zurücknehmen</button>`:''}</li>`).join('')||'<li class="muted">Noch keine.</li>'}</ul>
    ${gm.bonus?`<p style="margin-top:10px">${gm.bonus} Extra-Päckchen verschenkt <button class="btn sm ghost" data-act="takeBonus">${ic('x',14)} Eins zurücknehmen</button></p>`:''}</div></div>`}
  if(t==='profil')b=kidForm(id);
  return `<div class="wrap page"><button class="btn ghost sm" data-act="tback">${ic('back',16)} Gruppe</button><div class="row" style="margin:14px 0">${kidAv(id,72)}<div><h1 style="margin:0">${esc(k.name)}</h1><span class="muted">${esc(k.ak||'')} ${k.jg?'· Jahrgang '+esc(k.jg):''} ${k.tr?'· Toprope-Schein':''} ${k.vs?'· Vorstiegsschein':''} ${k.lic?'· Wettkampflizenz':''}</span></div></div>
  <div class="tabs">${tabs.map(([kk,n,i])=>`<button data-act="tkTab" data-arg="${kk}" aria-pressed="${t===kk}">${ic(i,18)} ${n}</button>`).join('')}</div>${b}</div>`;
}
FORMS.coachNote=async()=>{const id=S.tkid;const g=goalsOf(id);await save(`kids/${id}/state/goals`,{...g,coachNote:$('#cn-t').value.trim()});toast('Gespeichert.')};
let crT=0;document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.crate&&S.tkid){clearTimeout(crT);const id=S.tkid;crT=setTimeout(async()=>{const g=goalsOf(id);const cr={...(g.coachRate||{})};document.querySelectorAll('[data-crate]').forEach(x=>cr[x.dataset.crate]=Number(x.value));await save(`kids/${id}/state/goals`,{...g,coachRate:cr})},300)}});
ACT.tlvl=async el=>{const [tid,v]=el.dataset.arg.split('|');const id=S.tkid;const t=techOf(id);await save(`kids/${id}/state/tech`,{...t,levels:{...t.levels,[tid]:Number(v)}});setTimeout(()=>syncStamps(id),400)};
ACT.giveStamp=async el=>{const s=COACH_STAMPS.find(x=>x.id===el.dataset.arg);const id=S.tkid;const gm=game(id);await save(`kids/${id}/state/game`,{...gm,stamps:{...gm.stamps,['m_'+s.id+'_'+Date.now()]:{at:Date.now(),p:1,n:s.n,k:'Trainerin',ico:s.ico,d:'Von deiner Trainerin für dich.'}}});toast(`Stempel „${s.n}“ an ${kidName(id)} vergeben. Zurücknehmen geht rechts unter „Vergebene Stempel“.`,'star')};
ACT.giveBonus=async()=>{const id=S.tkid;const gm=game(id);await save(`kids/${id}/state/game`,{...gm,bonus:(gm.bonus||0)+1});toast('Extra-Päckchen verschenkt!','gift')};

ACT.takeStamp=el=>{const sid=el.dataset.arg;const id=S.tkid;const d=stampDefs(id).find(x=>x.id===sid);sheet(`<h2>Stempel zurücknehmen?</h2><p>„${esc(d?d.n:'')}“ wird aus dem Stempelheft von ${esc(kidName(id))} entfernt. Ein dafür noch nicht geöffnetes Päckchen verschwindet auch.</p><div class="row"><button class="btn red" data-act="takeStampOk" data-arg="${esc(sid)}">Zurücknehmen</button><button class="btn ghost" data-act="close">Abbrechen</button></div>`)};
ACT.takeStampOk=async el=>{const sid=el.dataset.arg;const id=S.tkid;const gm=game(id);const stamps={...gm.stamps};delete stamps[sid];sheet('');await save(`kids/${id}/state/game`,{...gm,stamps});
  if(sid.startsWith('ch_')){const cid=sid.slice(3);const c=S.challenges[cid];if(c&&(c.done||{})[id]){const done={...c.done};delete done[id];await save('challenges/'+cid,{...c,done})}}toast('Stempel zurückgenommen.')};
ACT.takeBonus=async()=>{const id=S.tkid;const gm=game(id);if(!gm.bonus)return;await save(`kids/${id}/state/game`,{...gm,bonus:gm.bonus-1});toast('Extra-Päckchen zurückgenommen.')};
ACT.comment=el=>{const [kid,eid]=el.dataset.arg.split('|');const e=(S.entries[kid]||[]).find(x=>x.id===eid);if(!e)return;
  sheet(`<h2>Kommentar für ${esc(kidName(kid))}</h2>${entryHTML(e,kid,false).replace(/<div class="row" style="margin-top:10px">[\s\S]*?<\/div>\s*<\/div><\/article>$/,'</div></article>')}<form data-form="comment" data-arg="${esc(kid)}|${esc(eid)}" style="margin-top:12px"><label class="field"><span>Dein Kommentar</span><textarea id="cm-t" autofocus>${esc(e.coach&&e.coach.text||'')}</textarea></label><button class="btn" type="submit">${ic('check')} Speichern</button></form>`)};
FORMS.comment=async f=>{const [kid,eid]=f.dataset.arg.split('|');const e=(S.entries[kid]||[]).find(x=>x.id===eid);const d={...e};delete d.id;d.coach={text:$('#cm-t').value.trim(),at:Date.now()};sheet('');await save(`kids/${kid}/entries/${eid}`,d);toast('Kommentar gespeichert.')};
function kidForm(id){const k=id?S.kids[id]:{name:'',av:'monkey',color:KID_COLORS[Object.keys(S.kids).length%8],ak:'U11'};
  return `<form data-form="kid" data-arg="${esc(id||'')}" class="panel"><div class="grid g2"><label class="field"><span>Name</span><input id="kd-n" type="text" value="${esc(k.name)}" required></label>
  <label class="field"><span>${id?'Neue PIN (leer lassen = bleibt)':'PIN (4 Ziffern)'}</span><input id="kd-p" type="text" inputmode="numeric" pattern="[0-9]{4}" ${id?'':'required'} autocomplete="off"></label>
  <label class="field"><span>Jahrgang</span><input id="kd-j" type="number" value="${esc(k.jg||'')}" inputmode="numeric"></label><label class="field"><span>Altersklasse</span><select id="kd-a">${['U9','U11','U13','U15','U17'].map(a=>`<option ${k.ak===a?'selected':''}>${a}</option>`).join('')}</select></label></div>
  <div class="field"><span>Tier</span><div class="row">${AVATARS.map(a=>`<label style="cursor:pointer"><input class="sr" type="radio" name="kd-av" value="${a.id}" ${k.av===a.id?'checked':''}><span class="avpick" data-av="${a.id}">${avatar(a.id,k.color,50)}</span></label>`).join('')}</div></div>
  <div class="field"><span>Farbe</span><div class="row">${KID_COLORS.map(c=>`<label style="cursor:pointer"><input class="sr" type="radio" name="kd-c" value="${c}" ${k.color===c?'checked':''}><span class="colpick" style="display:inline-block;width:36px;height:36px;border-radius:50%;background:${c}"></span></label>`).join('')}</div></div>
  <div class="row" style="margin-bottom:14px">${[['tr','Toprope-Schein'],['vs','Vorstiegsschein'],['lic','Wettkampflizenz']].map(([kk,n])=>`<label class="chip" style="padding:8px 12px"><input id="kd-${kk}" type="checkbox" ${k[kk]?'checked':''}> ${n}</label>`).join('')}</div>
  <label class="field"><span>Notizen (nur für Trainer)</span><textarea id="kd-no">${esc(k.note||'')}</textarea></label>
  <div class="row"><button class="btn" type="submit">${ic('check')} Speichern</button>${id?`<button class="btn red" type="button" data-act="kidDel" data-arg="${esc(id)}">Kind entfernen</button>`:''}</div></form>`}
ACT.kidNew=()=>sheet(`<h2>Kind anlegen</h2>${kidForm(null)}`);
FORMS.kid=async f=>{const id=f.dataset.arg||uid();const old=S.kids[id]||{};const pin=$('#kd-p').value.trim();if(pin&&!/^\d{4}$/.test(pin))return toast('Die PIN braucht genau 4 Ziffern.','x');
  const d={...old,name:$('#kd-n').value.trim(),jg:Number($('#kd-j').value)||'',ak:$('#kd-a').value,av:(f.querySelector('[name=kd-av]:checked')||{}).value||'monkey',color:(f.querySelector('[name=kd-c]:checked')||{}).value||'#ffc93c',tr:$('#kd-tr').checked,vs:$('#kd-vs').checked,lic:$('#kd-lic').checked,note:$('#kd-no').value,at:old.at||Date.now()};
  if(!d.name)return toast('Bitte einen Namen eingeben.','x');
  if(pin){d.salt=uid();d.pin=await hashPin(pin,d.salt)}
  await save('kids/'+id,d);sheet('');toast(`${d.name} gespeichert.`)};
ACT.kidDel=el=>sheet(`<h2>${esc(kidName(el.dataset.arg))} entfernen?</h2><p>Das Profil verschwindet aus der Anmeldung. Die Tagebucheinträge bleiben in der Datenbank gespeichert.</p><div class="row"><button class="btn red" data-act="kidDelOk" data-arg="${esc(el.dataset.arg)}">Entfernen</button><button class="btn ghost" data-act="close">Abbrechen</button></div>`);
ACT.kidDelOk=async el=>{await del('kids/'+el.dataset.arg);S.tkid=null;sheet('');toast('Entfernt.')};
document.addEventListener('change',e=>{if(e.target.name==='kd-c'){const c=e.target.value;document.querySelectorAll('.avpick .av').forEach(a=>a.style.background=c)}});
ACT.tSettings=()=>sheet(`<h2>Einstellungen</h2><form data-form="newPin"><label class="field"><span>Neue Trainer-PIN</span><input id="np" type="password" inputmode="numeric" pattern="[0-9]{4,6}" autocomplete="new-password"></label><button class="btn" type="submit">PIN ändern</button></form>
  <h3 style="margin-top:18px">So nutzt ihr die App</h3><ul class="list"><li><span class="dot"></span>Kinder unter 18 können kein eigenes Claude-Konto haben. Die App läuft daher unter deinem Konto, z. B. auf einem Hallen-Tablet oder deinem Handy. Jedes Kind meldet sich mit Tier und PIN an und sieht nur die eigenen Einträge, Ziele und Karten.</li>
  <li><span class="dot"></span>Co-Trainer gibst du über „Teilen“ als Bearbeiter frei. Sie sehen alles und nutzen dieselbe Trainer-PIN.</li><li><span class="dot"></span>Die PIN trennt die Kinder untereinander. Sie ist kein Banktresor: Wer dein Konto und die Trainer-PIN hat, sieht alles.</li>
  <li><span class="dot"></span>Wettkampftermine trägst du unter „Wettkämpfe“ ein, sobald sie feststehen. Kalender und Countdown passen sich an.</li></ul>`);
FORMS.newPin=async()=>{const p=$('#np').value;if(!/^\d{4,6}$/.test(p))return toast('4–6 Ziffern.','x');const salt=uid();await save('cfg/main',{...(S.cfg||{}),trainerPin:await hashPin(p,salt),salt});sheet('');toast('PIN geändert.')};

/* Einheiten */
function viewEinheiten(){
  const ids=Object.keys(S.kids).sort((a,b)=>kidName(a).localeCompare(kidName(b)));
  const sel=S.unit||(lastTraining()||TRAININGS[0]).d;const t=trainingOn(sel)||TRAININGS[0];const s=S.sessions[t.d]||{};
  const idx=TRAININGS.findIndex(x=>x.d===t.d);
  const list=TRAININGS.filter(x=>Math.abs(daysBetween(x.d,TODAY()))<=35);
  return `<div class="wrap page"><h1>Einheiten</h1><div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,2fr)" id="ugrid">
  <div class="panel" style="align-self:start"><h3>${ic('cal')} Trainings</h3><div class="grid" style="gap:6px">${list.map(x=>{const ss=S.sessions[x.d];return `<button class="kidrow" style="padding:8px 10px;${x.d===t.d?'border-color:var(--gold);box-shadow:inset 0 0 0 2px var(--gold)':''}" data-act="unitSel" data-arg="${x.d}"><span class="unit" style="background:${x.kind==='B'?'var(--boulder)':'var(--lead)'}">${DN[P(x.d).getDay()]}</span><span><b>${fmtS(x.d)}</b> <span class="small">${esc(x.content.slice(0,42))}</span></span><span>${ss?(ss.status==='cancel'?'✗':'✓'):''}</span></button>`}).join('')}</div></div>
  <form class="panel" data-form="session" data-arg="${t.d}"><div class="spread"><div class="row"><button type="button" class="btn sm ghost" data-act="unitSel" data-arg="${(TRAININGS[idx-1]||t).d}" aria-label="Vorheriges">${ic('back',16)}</button><h2 style="margin:0">${fmtL(t.d)}</h2><button type="button" class="btn sm ghost" data-act="unitSel" data-arg="${(TRAININGS[idx+1]||t).d}" aria-label="Nächstes"><span style="display:inline-block;transform:scaleX(-1)">${ic('back',16)}</span></button></div>${typeChip(t.type)}</div>
  <p><b>${t.label}</b> ${t.phase&&phaseOf(t.phase)?'· '+phaseOf(t.phase).name:''}<br>${esc(t.content)}${t.tech?`<br><b>Technik:</b> ${esc(t.tech)}`:''}</p>
  <div class="field"><span>Status</span><div class="seg">${[['done','Durchgeführt'],['partial','Teilweise'],['cancel','Ausgefallen']].map(([k,n])=>`<label class="chip" style="padding:8px 12px;cursor:pointer"><input type="radio" name="ss-st" value="${k}" ${s.status===k||(!s.status&&k==='done')?'checked':''}> ${n}</label>`).join('')}</div></div>
  <div class="field"><span>Anwesend</span><div class="att">${ids.map(id=>`<label>${kidAv(id,28)}<input type="checkbox" name="ss-p" value="${esc(id)}" ${(s.present||[]).includes(id)?'checked':''}> ${esc(kidName(id))}</label>`).join('')||'<span class="muted">Noch keine Kinder angelegt.</span>'}</div></div>
  <div class="grid g2"><label class="field"><span>Was lief gut</span><textarea id="ss-g">${esc(s.good||'')}</textarea></label><label class="field"><span>Was lief nicht gut</span><textarea id="ss-b">${esc(s.bad||'')}</textarea></label></div>
  <label class="field"><span>Stand & nächstes Mal</span><textarea id="ss-n">${esc(s.next||'')}</textarea></label>
  ${t.kind==='L'?`<div class="field"><span>Speed: beste Zeit bis Griff 15 (Sekunden)</span><small class="muted">Direkt im Training eintragen, wenn gestoppt wurde. Leer lassen, wenn nicht gemessen. Komma oder Punkt geht beides.</small><div class="att">${ids.map(id=>{const v=(s.speed||{})[id];return `<label style="justify-content:space-between">${kidAv(id,28)}<span style="flex:1">${esc(kidName(id))}</span><input type="text" inputmode="decimal" name="ss-sp" data-kid="${esc(id)}" value="${v&&v.t15?String(v.t15).replace('.',','):''}" placeholder="–" style="width:76px;min-height:38px;padding:6px 8px" aria-label="Zeit ${esc(kidName(id))}"></label>`}).join('')}</div></div>`:''}
  <label class="field"><span>Notiz für die Kinder (erscheint im Gipfelpfad und Kalender)</span><textarea id="ss-k">${esc(s.kids||'')}</textarea></label>
  <button class="btn" type="submit">${ic('check')} Einheit speichern</button></form></div></div>`;
}
ACT.unitSel=el=>{S.unit=el.dataset.arg;render()};
FORMS.session=async f=>{const d=f.dataset.arg;const present=[...f.querySelectorAll('[name=ss-p]:checked')].map(x=>x.value);
  const speed={};f.querySelectorAll('[name=ss-sp]').forEach(x=>{const n=parseFloat(x.value.replace(',','.'));if(n>0&&n<60)speed[x.dataset.kid]={t15:Math.round(n*100)/100}});
  await save('sessions/'+d,{speed,status:(f.querySelector('[name=ss-st]:checked')||{}).value||'done',present,good:$('#ss-g').value,bad:$('#ss-b').value,next:$('#ss-n').value,kids:$('#ss-k').value,at:Date.now()});toast('Einheit gespeichert.');setTimeout(()=>present.forEach(k=>syncStamps(k)),600)};

/* Wettkämpfe */
function viewWettkaempfe(){
  const cs=allComps();const ids=Object.keys(S.kids);
  const res=ids.flatMap(id=>(S.entries[id]||[]).filter(e=>e.type==='comp').map(e=>({...e,kid:id})));
  return `<div class="wrap page"><div class="spread"><h1 style="margin:0">Wettkämpfe 2027</h1><button class="btn" data-act="compEdit" data-arg="">${ic('plus')} Wettkampf hinzufügen</button></div>
  <p class="muted">Gestrichelt = Platzhalter-Woche aus dem Plan. Sobald ein Termin auf dav.results.info oder schulsport-hamburg.de steht, trag ihn hier ein. Plan-Faustregel: Woche davor = Wettkampfwoche, zwei Wochen davor = letzte harte Woche mit Elterninfo.</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Wettkampf</th><th>Disziplin</th><th>Termin</th><th>Stellenwert</th><th>Ergebnisse</th><th></th></tr></thead><tbody>${cs.map(c=>{const r=res.filter(e=>e.compId===c.id);return `<tr><td><b>${esc(c.name)}</b>${c.place?`<br><span class="small">${esc(c.place)}</span>`:''}</td><td>${(c.disc||[]).map(d=>`<span class="chip ${d}">${DISC[d].n}</span>`).join(' ')}</td><td class="nowrap">${c.tentative?`<span class="ev T" style="display:inline-block">ab ${fmtS(c.start)}</span>`:fmtS(c.start)+(c.end!==c.start?' – '+fmtS(c.end):'')}</td><td>${esc(c.rank||'')}${c.wertung?`<br><span class="small">Wertung: ${esc(c.wertung)}</span>`:''}</td><td>${r.map(e=>`${esc(kidName(e.kid))}${e.place?': '+e.place+(e.of?'/'+e.of:''):''}`).join('<br>')||'<span class="muted">–</span>'}</td><td><button class="btn sm ghost" data-act="compEdit" data-arg="${esc(c.id)}">${ic('pen',16)} Bearbeiten</button></td></tr>`}).join('')}</tbody></table></div>
  <div class="panel blue" style="margin-top:16px"><h3>${ic('check')} Elterninfo vor dem Wettkampf</h3><ul class="list"><li><span class="dot"></span>Treffpunkt und Treffzeit</li><li><span class="dot"></span>Ausschreibung und Modus</li><li><span class="dot"></span>Packliste (siehe Gipfelpfad)</li><li><span class="dot"></span>Hinweis: an den Tagen davor ausruhen</li><li><span class="dot"></span>Lizenz geprüft (DAV-Wettkampflizenz Basis für Landes- und Regionalwettkämpfe, PRO für Bundeswettkämpfe)</li></ul></div></div>`;
}
ACT.compEdit=el=>{const id=el.dataset.arg;const c=id?allComps().find(x=>x.id===id):{name:'',disc:['B'],rank:'Trainingswettkampf'};
  sheet(`<h2>${id?esc(c.name):'Neuer Wettkampf'}</h2><form data-form="comp" data-arg="${esc(id)}"><label class="field"><span>Name</span><input id="cp-n" type="text" value="${esc(c.name)}" required></label>
  <div class="field"><span>Disziplinen</span><div class="row">${Object.entries(DISC).map(([k,d])=>`<label class="chip" style="padding:8px 12px"><input type="checkbox" name="cp-d" value="${k}" ${(c.disc||[]).includes(k)?'checked':''}> ${d.n}</label>`).join('')}</div></div>
  <div class="grid g2"><label class="field"><span>Datum (leer = Platzhalter)</span><input id="cp-s" type="date" value="${esc(c.tentative?'':c.start||'')}"></label><label class="field"><span>Bis (optional)</span><input id="cp-e" type="date" value="${esc(!c.tentative&&c.end!==c.start?c.end:'')}"></label></div>
  <label class="field"><span>Wertung</span><select id="cp-w"><option value="">noch offen</option>${['Mädchen und Jungen getrennt','gemischt'].map(w=>`<option ${c.wertung===w?'selected':''}>${w}</option>`).join('')}</select></label><label class="field"><span>Ort / Halle</span><input id="cp-p" type="text" value="${esc(c.place||'')}"></label><label class="field"><span>Stellenwert</span><input id="cp-r" type="text" value="${esc(c.rank||'')}"></label>
  <label class="field"><span>Notiz (sichtbar für Kinder)</span><textarea id="cp-no">${esc(c.note||'')}</textarea></label>
  <div class="row"><button class="btn" type="submit">${ic('check')} Speichern</button>${id?`<button type="button" class="btn red" data-act="compDel" data-arg="${esc(id)}">Löschen</button>`:''}</div></form>`)};
FORMS.comp=async f=>{const id=f.dataset.arg||uid();const disc=[...f.querySelectorAll('[name=cp-d]:checked')].map(x=>x.value);const s=$('#cp-s').value,e=$('#cp-e').value;
  const base=COMPS_BASE.find(b=>b.id===id);const d={name:$('#cp-n').value.trim(),disc,date:s||'',end:e||'',place:$('#cp-p').value.trim(),wertung:$('#cp-w').value,rank:$('#cp-r').value.trim(),note:$('#cp-no').value.trim()};
  if(!base&&!s)return toast('Für neue Wettkämpfe bitte ein Datum angeben.','x');
  await save('comps/'+id,d);sheet('');toast('Wettkampf gespeichert.')};
ACT.compDel=async el=>{await save('comps/'+el.dataset.arg,{deleted:true});sheet('');toast('Gelöscht.')};

/* Challenges */
const CH_IDEAS=[['Leise-Füße-Challenge','Klettere 5 Boulder so leise, dass niemand deine Füße hört.'],['Hook-Jäger','Finde in 3 verschiedenen Bouldern einen Hook, der hilft.'],['Flash-Fünf','Flashe 5 Boulder, die du noch nie probiert hast.'],['Routenleser','Lies eine Route vorher und zeichne die untere Hälfte auf.'],['Dead-Point-Profi','Schaffe 3 Dead Points hintereinander ohne Nachgreifen.'],['Speed-Starter','10 saubere Starts ohne Fehlstart.'],['Sicherungs-Held','Mach 5 Partnerchecks, ohne dass der Trainer etwas findet.']];
function viewChallenges(){const ids=Object.keys(S.kids).sort((a,b)=>kidName(a).localeCompare(kidName(b)));const cs=Object.entries(S.challenges).sort((a,b)=>(b[1].from||'').localeCompare(a[1].from||''));
  return `<div class="wrap page"><div class="spread"><h1 style="margin:0">Challenges</h1><button class="btn" data-act="chNew">${ic('plus')} Neue Challenge</button></div><p class="muted">Wer eine Challenge schafft, bekommt einen eigenen Stempel und damit ein Kartenpäckchen.</p>
  <div class="grid">${cs.map(([cid,c])=>`<div class="panel"><div class="spread"><h3 style="margin:0">${esc(c.title)}</h3><span class="chip">${fmtS(c.from)} – ${fmtS(c.to)}</span></div><p>${esc(c.desc)}</p><div class="att">${ids.map(id=>`<label>${kidAv(id,28)}<input type="checkbox" data-act="chDone" data-arg="${esc(cid)}|${esc(id)}" ${(c.done||{})[id]?'checked':''}> ${esc(kidName(id))}</label>`).join('')}</div><button class="btn sm ghost" style="margin-top:10px" data-act="chDel" data-arg="${esc(cid)}">Löschen</button></div>`).join('')||'<div class="empty">Noch keine Challenge.</div>'}</div></div>`}
ACT.chNew=()=>{const w=weekOf(TODAY());sheet(`<h2>Neue Challenge</h2><form data-form="ch"><label class="field"><span>Titel</span><input id="ch-t" type="text" required></label><label class="field"><span>Aufgabe</span><textarea id="ch-d"></textarea></label>
  <div class="grid g2"><label class="field"><span>Von</span><input id="ch-f" type="date" value="${TODAY()}"></label><label class="field"><span>Bis</span><input id="ch-u" type="date" value="${addD(TODAY(),14)}"></label></div><button class="btn" type="submit">Anlegen</button></form>
  <h3 style="margin-top:16px">Ideen${w&&w.tech?' (Technik der Woche: '+esc(w.tech)+')':''}</h3><div class="grid">${CH_IDEAS.map(([t,d])=>`<button class="kidrow" style="grid-template-columns:minmax(0,1fr)" data-act="chIdea" data-arg="${esc(t)}|${esc(d)}"><span><b>${esc(t)}</b><br><span class="small">${esc(d)}</span></span></button>`).join('')}</div>`)};
ACT.chIdea=el=>{const [t,d]=el.dataset.arg.split('|');$('#ch-t').value=t;$('#ch-d').value=d};
FORMS.ch=async()=>{const t=$('#ch-t').value.trim();if(!t)return;await save('challenges/'+uid(),{title:t,desc:$('#ch-d').value.trim(),from:$('#ch-f').value,to:$('#ch-u').value,done:{}});sheet('');toast('Challenge angelegt!')};
ACT.chDone=async el=>{const [cid,kid]=el.dataset.arg.split('|');const c=S.challenges[cid];const done={...(c.done||{})};const gm=game(kid);const stamps={...gm.stamps};
  if(done[kid]){delete done[kid];delete stamps['ch_'+cid]}else{done[kid]=Date.now();stamps['ch_'+cid]={at:Date.now(),p:1,n:c.title,k:'Challenge',ico:'bolt',d:c.desc}}
  await save('challenges/'+cid,{...c,done});await save(`kids/${kid}/state/game`,{...gm,stamps})};
ACT.chDel=async el=>{await del('challenges/'+el.dataset.arg)};
