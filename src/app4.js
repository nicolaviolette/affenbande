/* ===== Mein Weg (Trainerin) ===== */
const WD=['Mo','Di','Mi','Do','Fr','Sa','So'],WDK=['mo','di','mi','do','fr','sa','so'];
const WEAK=[['finger','Fingerkraft'],['ka','Kraftausdauer'],['tech','Technik'],['kopf','Kopf & Mental'],['beweg','Beweglichkeit'],['taktik','Taktik & Lesen']];
const WEAK_TIP={finger:'Fingerkraft: rote Einheiten mit Max Hangs oder Limit-Bouldern, an grünen Tagen Abrahangs.',ka:'Kraftausdauer: gelbe Einheiten (4×4, Passagen nahe Rotpunkt, Tschechentraining).',
 tech:'Technik: kombiniertes Maximalkraft- und Techniktraining an der Spraywall, Bouldern unter Druck, Videoanalyse.',kopf:'Kopf: Selbstgesprächs-Formeln, Prognosetraining und „Nichtwiederholbarkeit“ (ein Versuch, dann Analyse).',
 beweg:'Beweglichkeit: Antrittshöhe testen, Hüfte und Leiste in blauen Einheiten mobilisieren.',taktik:'Taktik: Onsight-Training mit fester Lesezeit, Rotpunkt-Taktik (Ausbouldern, Rastpunkte, Klipppositionen).'};
const coach=()=>({prof:{fb:'6B',lead:'',years:3,days:['di','do','sa'],goal:'rotpunkt',disc:'lead',fingerInj:false,shoulderInj:false,bw:'',weak:{finger:3,ka:3,tech:3,kopf:3,beweg:3,taktik:3}},tests:[],log:[],start:'',done:{},...(S.coach||{})});
function compass(c){
  const p=c.prof;const t=c.tests[c.tests.length-1];const bucket=BENCH.find(b=>b.fb.includes(p.fb))||BENCH[0];
  const weak=WEAK.map(([k,n])=>({k,n,v:Number((p.weak||{})[k]||3)})).sort((a,b)=>a.v-b.v);
  const hang=t&&t.hang2!==''&&t.hang2!=null?Number(t.hang2):null;const fingerLever=hang!==null&&hang<bucket.add;
  let focus={boulder:'rot',rotpunkt:fingerLever?'rot':'gelb',onsight:'gruen',wettkampf:'rot'}[p.goal]||'gelb';
  if(weak[0].k==='ka'&&p.goal!=='boulder')focus='gelb';
  const hb=Number(p.years)>=2&&!p.fingerInj;
  const out=[];
  out.push(['target',`<b>Schwerpunkt im nächsten Mesozyklus: ${UNITS[focus].n}</b> (${UNITS[focus].what}). Etwa die Hälfte deiner Einheiten liegt hier, die anderen Farben laufen erhaltend mit.`]);
  if(hang===null)out.push(['chart','<b>Mach zuerst den Fingerkrafttest</b> (beidarmig, 20-mm-Leiste, 10 s, Zusatzgewicht notieren). Dann ordne ich ein, ob Fingerkraft dein Hebel ist.']);
  else if(fingerLever)out.push(['bolt',`<b>Fingerkraft ist dein größter Hebel.</b> Du hängst +${hang} kg, Kletternde im Bereich ${bucket.g} im Schnitt +${bucket.add} kg (Lattice-Daten). In Studien hängt Fingerkraft am stärksten mit dem Bouldergrad zusammen.`]);
  else out.push(['check',`<b>Deine Fingerkraft passt zu deinem Grad</b> (+${hang} kg, Schnitt ${bucket.g}: +${bucket.add} kg). Der Hebel liegt eher bei <b>${weak[0].n}</b>.`]);
  out.push(['star',`<b>Schwächstes Feld: ${weak[0].n}.</b> ${WEAK_TIP[weak[0].k]}`]);
  out.push(['shield',hb?'<b>Hangboard ist für dich okay:</b> Max Hangs 1–2× pro Woche in roten Einheiten (10 s an 20 mm, 3–5 min Pause, 4–6 Wiederholungen), dazu Abrahangs (10 min leichte Last) an grünen Tagen. Niedrige Intensität wirkte in einer Studie ähnlich gut wie Max Hangs, beides zusammen addiert sich.':'<b>Noch kein hartes Hangboard:</b> '+(p.fingerInj?'die Finger sind angeschlagen. ':'unter 2 Jahren Klettererfahrung. ')+'Baue Fingerkraft über Bouldern und Abrahangs mit niedriger Last auf.']);
  if(p.shoulderInj)out.push(['heart','<b>Schulter:</b> Antagonisten und Außenrotation in jede blaue Einheit, Campusboard weglassen.']);
  out.push(['users','<b>Mo und Mi trainierst du die Kids.</b> Dort höchstens eine grüne Einheit für dich (Ausklettern, Abrahangs), die harten Einheiten auf deine freien Tage legen.']);
  out.push(['book','Kraft macht laut Buch nur etwa 40 % der Kletterleistung aus, Technik, Taktik und Psyche den Rest. Darum hat jede Woche auch eine blaue oder technische Einheit.']);
  return{focus,out,weak,bucket,hang};
}
function mesoPlan(c,focus){
  const days=WDK.map((k,i)=>(c.prof.days||[]).includes(k)?i:-1).filter(i=>i>=0);const N=days.length;if(!N)return null;
  const others=['rot','gelb','gruen'].filter(u=>u!==focus);
  const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
  const ok=seq=>seq.every((u,i)=>!(u==='rot'&&i<N-1&&days[i+1]-days[i]===1&&seq[i+1]!=='gruen'&&seq[i+1]!=='blau'));
  const weeks=[];
  for(let w=0;w<3;w++){
    let pool;
    if(N>=4){const nf=Math.ceil(N/2);pool=Array(nf).fill(focus);let j=w;while(pool.length<N){pool.push(others[j%2]);j++}}
    else if(N===3)pool=w===1?[focus,others[0],others[1]]:[focus,focus,others[w===0?0:1]];
    else if(N===2)pool=[focus,others[w%2]];else pool=[focus];
    const uniq=[...new Set(perms(pool).map(p=>p.join(',')))].map(s=>s.split(','));
    weeks.push(uniq.find(ok)||pool);
  }
  return{days,weeks};
}
function viewMeinWeg(){
  const c=coach();const p=c.prof;const cp=compass(c);const mp=mesoPlan(c,cp.focus);
  const stages=[
   ['s1','Standort bestimmen','Leistungstests aus dem Buch machen (Fingerkraft an der Waage, Max-Kraftausdauer, Klimmzug, Antrittshöhe) und ein konkretes, erreichbares Ziel formulieren: z. B. „Projekt X im Mai“, nicht „stärker werden“.','#5b6fd6'],
   ['s2',`Mesozyklus 1 · Schwerpunkt ${UNITS[cp.focus].n}`,`3–4 Wochen, 2–4 Einheiten pro Woche, 6–12 Einheiten insgesamt. Pro 7–10 Tage je eine rote, gelbe und grüne Einheit. Nach Rot: Ruhetag oder Grün. Anstrengung meist 3–6 auf der Borg-Skala.`,UNITS[cp.focus].c],
   ['s3','Leistungsphase','1–2 Wochen: Projekt klettern oder Wettkampf. Unmittelbare Vorbereitung nach Schema Kraftausdauer (2–3 Tage vorher „platt machen“, dann 1–2 Ruhetage) oder Schema Maximalkraft (1–2 Ruhetage, am Vortag kurze, spritzige Einheit). Probier aus, welches dir liegt.','#e8731c'],
   ['s4','Erholung','3–7 Tage reduziert: Ausklettern 3 Grade unter Limit, lockeres Laufen oder Radfahren, Unterarm-Selbstmassage.','#2f9e6a'],
   ['s5',`Re-Test & neuer Schwerpunkt: ${cp.weak[1].n}`,'Tests wiederholen, Werte vergleichen, nächsten Mesozyklus auf das zweitschwächste Feld legen. Variation verhindert Deckeneffekte.','#d63a4a'],
   ['s6','Kopf & Taktik festigen','Läuft parallel: eigene Selbstgesprächs-Formeln („Ich …“) für leichte, schwere und aussichtslose Stellen, Prognosetraining (Ziel + Versuchszahl vorhersagen, danach Ursachen analysieren), Ein-Versuch-Training für Wettkampfdruck.','#7b5cd6'],
   ['s7','Jahresrhythmus','8–12 solcher Zyklen pro Jahr, dazu zwei Regenerationszyklen von 2–4 Wochen. Lege sie in die Hamburger Ferien, wenn die Kids ohnehin Pause haben.','#b8860b']];
  const last=c.tests[c.tests.length-1];const first=c.tests[0];
  const rel=t=>t&&t.bw&&t.hang2!==''?Math.round((Number(t.bw)+Number(t.hang2))/Number(t.bw)*100):null;
  const logs=[...c.log].sort((a,b)=>b.d.localeCompare(a.d));
  const warn=[];const asc=[...c.log].sort((a,b)=>a.d.localeCompare(b.d));
  for(let i=1;i<asc.length;i++)if(asc[i-1].u==='rot'&&daysBetween(asc[i-1].d,asc[i].d)<=1&&(asc[i].u==='rot'||asc[i].u==='gelb'))warn.push(`${fmt(asc[i].d)}: ${UNITS[asc[i].u].n} direkt nach Rot. Besser Ruhetag oder Grün.`);
  const recent=c.log.filter(l=>daysBetween(l.d,TODAY())<=10);['rot','gelb','gruen'].forEach(u=>{if(c.log.length&&!recent.find(l=>l.u===u))warn.push(`In den letzten 10 Tagen keine ${UNITS[u].n}-Einheit.`)});
  const borg=recent.length?(recent.reduce((a,l)=>a+Number(l.borg||0),0)/recent.length).toFixed(1):null;
  return `<div class="wrap page"><h1>Mein Weg nach oben</h1><p class="muted" style="max-width:70ch">Deine persönliche Roadmap: aufgebaut auf „Peak Performance“ (Leistungstests, nicht-lineare Periodisierung mit roten, gelben und grünen Einheiten, Mentaltraining) und aktuellen Studien zur Fingerkraft. Je genauer dein Profil und deine Tests, desto genauer die Empfehlung.</p>
  <div class="grid g2"><div class="panel"><div class="spread"><h3>${ic('target')} Dein Kompass</h3><button class="btn sm ghost" data-act="profEdit">${ic('pen',16)} Profil</button></div>
   <p class="small muted">Boulder ${esc(p.fb)} · Lead ${esc(p.lead||'–')} · ${esc(p.years)} Jahre · Ziel: ${{boulder:'Boulderprojekt',rotpunkt:'Rotpunkt-Projekt',onsight:'Onsight',wettkampf:'Wettkampf'}[p.goal]}</p>
   <ul class="list">${cp.out.map(([i,t])=>`<li>${ic(i,20)}<span>${t}</span></li>`).join('')}</ul></div>
  <div class="panel"><h3>${ic('cal')} Dein Mesozyklus (3 Wochen)</h3>${mp?`<p class="small muted">Trainingstage: ${mp.days.map(d=>WD[d]).join(', ')}. Tausche Einheiten, wenn du dich nicht fit fühlst: an frischen Tagen Rot, an müden Tagen Grün.</p>
   ${mp.weeks.map((w,wi)=>`<h4 style="margin:10px 0 6px">Woche ${wi+1}</h4><div class="weekplan">${WD.map((d,i)=>{const k=mp.days.indexOf(i);const u=k>=0?w[k]:null;return `<div class="wpd" style="${u?`background:${UNITS[u].c};color:${u==='gelb'?'#2a2000':'#fff'};border-color:transparent`:''}"><b>${d}</b>${u?UNITS[u].n:(i===0||i===2)?'<span class="small">Kids</span>':'<span class="small muted">frei</span>'}</div>`}).join('')}</div>`).join('')}
   <p class="small" style="margin-top:10px">Danach: 1–2 Wochen Leistungsphase, 3–7 Tage Erholung. Freie Tage eignen sich für eine blaue Einheit.</p>`:'<p>Wähle im Profil deine Trainingstage.</p>'}</div></div>
  <h2 style="margin-top:26px">Die Etappen</h2><div class="stepper">${stages.map(([id,t,d,col],i)=>`<div class="stage ${c.done[id]?'done':''}"><div class="num" style="background:${col}">${c.done[id]?ic('check',24,3):i+1}</div><div class="panel"><div class="spread"><h3 style="margin:0">${esc(t)}</h3><button class="btn sm ${c.done[id]?'':'ghost'}" data-act="stageTick" data-arg="${id}">${c.done[id]?'Erledigt':'Abhaken'}</button></div><p style="margin:8px 0 0">${esc(d)}</p></div></div>`).join('')}</div>
  <h2 style="margin-top:26px">Die vier Farben</h2><div class="grid g2">${Object.entries(UNITS).map(([k,u])=>`<div class="panel" style="border-left:8px solid ${u.c}"><h3>${u.n}: ${esc(u.what)}</h3><ul class="list">${u.ex.map(e=>`<li><span class="dot" style="background:${u.c}"></span>${esc(e)}</li>`).join('')}</ul><p class="small muted" style="margin-top:8px">${esc(u.rule)}</p></div>`).join('')}</div>
  <div class="grid g2" style="margin-top:26px"><div class="panel"><div class="spread"><h3>${ic('chart')} Leistungstests</h3><button class="btn sm" data-act="testNew">${ic('plus',16)} Test eintragen</button></div>
   ${last?`<p class="small muted">Letzter Test ${fmtS(last.d)}${first&&first!==last?`, erster ${fmtS(first.d)}`:''}</p>
   <h4>Fingerkraft beidarmig (20 mm, 10 s)</h4><p>+${esc(last.hang2)} kg${rel(last)?` · ${rel(last)} % Körpergewicht`:''}${first&&first!==last&&first.hang2!==''?` · Start: +${esc(first.hang2)} kg`:''}</p>
   ${BENCH.map(b=>{const max=45;return `<div class="small"><b>${b.g}</b> Ø +${b.add} kg</div><div class="benchbar"><i style="width:${b.add/max*100}%;opacity:${b===cp.bucket?1:.35}"></i><em style="left:${Math.min(100,Number(last.hang2||0)/max*100)}%"></em></div>`}).join('')}
   <p class="small muted">Roter Strich = du. Balken: Lattice-Durchschnitt, zum Großteil männliche Kletterer, also als grobe Orientierung lesen.</p>
   <div class="scroll"><table><thead><tr><th>Datum</th><th>Hang +kg</th><th>Einarmig L/R</th><th>Halten s</th><th>Klimmzug +kg</th><th>Antritt cm</th></tr></thead><tbody>${[...c.tests].reverse().map(t=>`<tr><td class="nowrap">${fmtS(t.d)}</td><td>${esc(t.hang2)}</td><td class="nowrap">${esc(t.fingerL)}/${esc(t.fingerR)}</td><td>${esc(t.hold)}</td><td>${esc(t.pull)}</td><td>${esc(t.antritt)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Noch kein Test. Leg los mit dem Test-Set aus dem Buch.</p>'}</div>
  <div class="panel"><div class="spread"><h3>${ic('pen')} Trainingslog</h3><button class="btn sm" data-act="logNew">${ic('plus',16)} Einheit</button></div>
   ${borg?`<p class="small">Ø Anstrengung letzte 10 Tage: <b>${borg}</b> (Ziel meist 3–6)</p>`:''}${warn.length?`<div class="warnbox small" style="margin-bottom:10px">${ic('bolt')}<div>${warn.map(esc).join('<br>')}</div></div>`:''}
   <ul class="list">${logs.slice(0,12).map((l,i)=>`<li><span class="unit" style="background:${UNITS[l.u].c};color:${l.u==='gelb'?'#2a2000':'#fff'}">${UNITS[l.u].n}</span><div style="flex:1"><b>${fmt(l.d)}</b> ${esc(l.txt)} <span class="small muted">Borg ${esc(l.borg)}</span></div><button class="btn sm ghost" data-act="logDel" data-arg="${esc(l.d)}|${esc(l.txt)}" aria-label="Löschen">${ic('x',14)}</button></li>`).join('')||'<li class="muted">Noch keine Einheit geloggt.</li>'}</ul></div></div>
  <div class="panel blue" style="margin-top:26px"><h3>${ic('book')} Quellen</h3><ul class="list">${SOURCES.map(([t,u])=>`<li><span class="dot"></span>${u==='#'?esc(t):`<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`}</li>`).join('')}</ul></div></div>`;
}
ACT.stageTick=async el=>{const c=coach();await save('coach/me',{...c,done:{...c.done,[el.dataset.arg]:c.done[el.dataset.arg]?0:Date.now()}})};
ACT.profEdit=()=>{const p=coach().prof;sheet(`<h2>Dein Profil</h2><form data-form="prof"><div class="grid g2"><label class="field"><span>Bestes Boulderniveau (Fb)</span><select id="pf-fb">${FB.map(g=>`<option ${p.fb===g?'selected':''}>${g}</option>`).join('')}</select></label><label class="field"><span>Bestes Lead-Niveau</span><input id="pf-lead" type="text" value="${esc(p.lead)}" placeholder="z. B. 7a oder 8-"></label>
  <label class="field"><span>Kletterjahre</span><input id="pf-y" type="number" min="0" value="${esc(p.years)}"></label><label class="field"><span>Körpergewicht kg (optional)</span><input id="pf-bw" type="number" min="20" value="${esc(p.bw)}"></label></div>
  <label class="field"><span>Hauptziel</span><select id="pf-g">${[['boulder','Boulderprojekt / harte Einzelzüge'],['rotpunkt','Rotpunkt-Projekt im Vorstieg'],['onsight','Onsight-Niveau steigern'],['wettkampf','Wettkampf']].map(([k,n])=>`<option value="${k}" ${p.goal===k?'selected':''}>${n}</option>`).join('')}</select></label>
  <div class="field"><span>Meine Trainingstage (ohne Kindertraining)</span><div class="row">${WDK.map((k,i)=>`<label class="chip" style="padding:8px 12px"><input type="checkbox" name="pf-d" value="${k}" ${(p.days||[]).includes(k)?'checked':''}> ${WD[i]}</label>`).join('')}</div></div>
  <div class="row" style="margin-bottom:14px"><label class="chip" style="padding:8px 12px"><input id="pf-fi" type="checkbox" ${p.fingerInj?'checked':''}> Finger angeschlagen</label><label class="chip" style="padding:8px 12px"><input id="pf-si" type="checkbox" ${p.shoulderInj?'checked':''}> Schulter angeschlagen</label></div>
  <h3>Selbsteinschätzung (1 schwach – 5 stark)</h3>${WEAK.map(([k,n])=>`<label class="rate"><b>${n}</b><input type="range" min="1" max="5" value="${(p.weak||{})[k]||3}" name="pf-w" data-k="${k}"></label>`).join('')}
  <button class="btn" type="submit" style="margin-top:10px">${ic('check')} Speichern</button></form>`)};
FORMS.prof=async f=>{const c=coach();const weak={};f.querySelectorAll('[name=pf-w]').forEach(x=>weak[x.dataset.k]=Number(x.value));
  const prof={fb:$('#pf-fb').value,lead:$('#pf-lead').value.trim(),years:Number($('#pf-y').value)||0,bw:$('#pf-bw').value,goal:$('#pf-g').value,days:[...f.querySelectorAll('[name=pf-d]:checked')].map(x=>x.value),fingerInj:$('#pf-fi').checked,shoulderInj:$('#pf-si').checked,weak};
  await save('coach/me',{...c,prof});sheet('');toast('Profil gespeichert, Roadmap angepasst.')};
ACT.testNew=()=>{const bw=coach().prof.bw||'';sheet(`<h2>Leistungstest</h2><p class="small muted">Ausgeruht und aufgewärmt testen, Bedingungen möglichst gleich halten.</p><form data-form="test"><div class="grid g2">
  <label class="field"><span>Datum</span><input id="ts-d" type="date" value="${TODAY()}"></label><label class="field"><span>Körpergewicht kg</span><input id="ts-bw" type="number" value="${esc(bw)}"></label>
  <label class="field"><span>Beidarmig 20 mm, 10 s: Zusatzgewicht kg (negativ = Entlastung)</span><input id="ts-h" type="number" step="0.5"></label><label class="field"><span>Max-Kraftausdauer: Haltezeit s</span><input id="ts-ho" type="number"></label>
  <label class="field"><span>Einarmig 2-cm-Leiste, max. Entlastung links kg (Waage)</span><input id="ts-l" type="number" step="0.5"></label><label class="field"><span>… rechts kg</span><input id="ts-r" type="number" step="0.5"></label>
  <label class="field"><span>Klimmzug: Zusatzgewicht kg</span><input id="ts-p" type="number" step="0.5"></label><label class="field"><span>Antrittshöhe cm</span><input id="ts-a" type="number"></label></div>
  <details class="small" style="margin-bottom:12px"><summary><b>So geht's (aus dem Buch)</b></summary><p><b>Einarmig an der Waage:</b> auf der Waage stehen, mit einem Arm maximal an der 2-cm-Leiste ziehen, 1–2 s halten. Entlastung = Körpergewicht minus Waagenanzeige.</p><p><b>Antrittshöhe:</b> 23 cm vor der Wand, Hände schulterhoch an der Wand, einen Fuß in Falllinie der Hand so hoch wie möglich setzen, Abstand Fußspitze–Boden messen.</p></details>
  <button class="btn" type="submit">${ic('check')} Speichern</button></form>`)};
FORMS.test=async()=>{const c=coach();const v=id=>$(id).value;const t={d:v('#ts-d'),bw:v('#ts-bw'),hang2:v('#ts-h'),hold:v('#ts-ho'),fingerL:v('#ts-l'),fingerR:v('#ts-r'),pull:v('#ts-p'),antritt:v('#ts-a')};
  const prof=t.bw?{...c.prof,bw:t.bw}:c.prof;await save('coach/me',{...c,prof,tests:[...c.tests,t].sort((a,b)=>a.d.localeCompare(b.d))});sheet('');toast('Test gespeichert.')};
ACT.logNew=()=>sheet(`<h2>Einheit loggen</h2><form data-form="log"><label class="field"><span>Datum</span><input id="lg-d" type="date" value="${TODAY()}"></label>
  <div class="field"><span>Farbe</span><div class="row">${Object.entries(UNITS).map(([k,u],i)=>`<label class="chip" style="padding:8px 12px;background:${u.c};color:${k==='gelb'?'#2a2000':'#fff'};border:0"><input type="radio" name="lg-u" value="${k}" ${i===0?'checked':''}> ${u.n}</label>`).join('')}</div></div>
  <label class="field"><span>Inhalt</span><input id="lg-t" type="text" placeholder="z. B. Max Hangs 6×10 s, Limit-Boulder"></label><label class="field"><span>Anstrengung (Borg 1–10)</span><input id="lg-b" type="number" min="1" max="10" value="5"></label><button class="btn" type="submit">${ic('check')} Speichern</button></form>`);
FORMS.log=async f=>{const c=coach();await save('coach/me',{...c,log:[...c.log,{d:$('#lg-d').value,u:(f.querySelector('[name=lg-u]:checked')||{}).value||'gruen',txt:$('#lg-t').value.trim(),borg:Number($('#lg-b').value)||5}]});sheet('');toast('Geloggt.')};
ACT.logDel=async el=>{const [d,t]=el.dataset.arg.split('|');const c=coach();const i=c.log.findIndex(l=>l.d===d&&l.txt===t);if(i<0)return;const log=[...c.log];log.splice(i,1);await save('coach/me',{...c,log})};

/* ===== Views, Ereignisse, Start ===== */
const VIEWS_KID={basis:viewBasis,tagebuch:viewTagebuch,pfad:viewPfad,kalender:viewKalender,ziele:viewZiele,sammeln:viewSammeln};
const VIEWS_COACH={gruppe:viewGruppe,einheiten:viewEinheiten,wettkaempfe:viewWettkaempfe,challenges:viewChallenges,pfad:viewPfad,kalender:viewKalender,meinweg:viewMeinWeg};
const VIEWS=new Proxy({},{get:(_,k)=>isCoach()?VIEWS_COACH[k]:VIEWS_KID[k]});
ACT.go=el=>{const r=el.dataset.arg;if(r==='gruppe')S.tkid=null;go(r)};

document.addEventListener('click',e=>{const el=e.target.closest('[data-act],[data-card]');if(!el)return;
  if(!el.dataset.act&&el.dataset.card){ACT.card(el,e);return}
  const f=ACT[el.dataset.act];if(!f)return;if(el.tagName==='A')e.preventDefault();f(el,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();const h=FORMS[f.dataset.form];if(h)h(f)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sheet').innerHTML)sheet('');if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.camp')){e.preventDefault();ACT.scrollPhase(e.target)}});

function resetData(){S.subs.forEach(u=>{try{u()}catch(e){}});S.subs=[];S.kidSubs={};Object.assign(S,{cfg:null,kids:{},entries:{},state:{},friends:[],trades:[],sessions:{},comps:{},challenges:{},coach:null,ready:false})}
function startDemo(noDb){resetData();S.db=MemDB();seedDemo(S.db);S.demo=true;S.dbMissing=!!noDb;S.me=null;S.canWrite=true;subscribeAll();S.route='';render()}
async function boot(){
  S.route=location.hash.slice(1);render();
  let db=null,user=null;
  try{db=window.claude&&window.claude.use?await window.claude.use('db'):null}catch(e){db=null}
  if(!db){startDemo(true);return}
  try{user=await window.claude.use('user')}catch(e){}
  S.db=db;S.user=user;
  try{if(user&&user.can){const w=await user.can('data.write');if(w===false)S.canWrite=false}}catch(e){}
  try{const m=JSON.parse(sessionStorage.getItem('kt_me')||'null');if(m&&Date.now()-m.t<3*3600e3)S.me={role:m.role,id:m.id}}catch(e){}
  subscribeAll();
}
boot();
