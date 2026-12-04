/* ===== Kern: Hilfen, Kalender, Speicher, Spiel-Logik ===== */
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const P=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)};
const addD=(s,n)=>{const d=P(s);d.setDate(d.getDate()+n);return iso(d)};
const DN=['So','Mo','Di','Mi','Do','Fr','Sa'];const DNL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const fmt=s=>{const d=P(s);return `${DN[d.getDay()]} ${d.getDate()}.${d.getMonth()+1}.`};
const fmtL=s=>{const d=P(s);return `${DNL[d.getDay()]}, ${d.getDate()}. ${MN[d.getMonth()]} ${d.getFullYear()}`};
const fmtS=s=>{const d=P(s);return `${d.getDate()}.${d.getMonth()+1}.${String(d.getFullYear()).slice(2)}`};
const daysBetween=(a,b)=>Math.round((P(b)-P(a))/864e5);
const TODAY=()=>iso(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clone=o=>JSON.parse(JSON.stringify(o??null));

/* Feiertage Hamburg */
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return `${y}-${pad(mo)}-${pad(da)}`}
const FEIER={};
[2026,2027,2028].forEach(y=>{const e=easter(y);Object.assign(FEIER,{[`${y}-01-01`]:'Neujahr',[addD(e,-2)]:'Karfreitag',[addD(e,1)]:'Ostermontag',[`${y}-05-01`]:'Tag der Arbeit',[addD(e,39)]:'Christi Himmelfahrt',[addD(e,50)]:'Pfingstmontag',[`${y}-10-03`]:'Tag der Deutschen Einheit',[`${y}-10-31`]:'Reformationstag',[`${y}-12-25`]:'1. Weihnachtstag',[`${y}-12-26`]:'2. Weihnachtstag'})});
const ferien=s=>{for(const [a,b,n] of HOLIDAYS)if(s>=a&&s<=b)return n;return null};
const weekOf=s=>WEEKS.find(w=>s>=w.start&&s<addD(w.start,7))||null;
const phaseOf=id=>PHASES.find(p=>p.id===id);

/* Alle Trainingstermine: Mo Bouldern, Mi Klettern & Speed, außer Ferien/Feiertage */
const SEASON_START='2026-11-02',CAL_END='2028-07-31';
const TRAININGS=[],SKIPPED=[];
(()=>{let s=SEASON_START;while(s<=CAL_END){const wd=P(s).getDay();if(wd===1||wd===3){const why=ferien(s)||FEIER[s];const w=weekOf(s);
 const o={d:s,kind:wd===1?'B':'L',label:wd===1?'Bouldern':'Klettern & Speed',week:w,phase:w?w.phase:null,content:w?(wd===1?w.mo:w.mi):'Plan 2028 folgt',tech:w?w.tech:'',type:w?w.type:''};
 if(why)SKIPPED.push({...o,why});else if(w&&/entfällt/.test(o.content))SKIPPED.push({...o,why:o.content.replace('entfällt ','').replace(/[()]/g,'')});else TRAININGS.push(o)}
 s=addD(s,1)}})();
const trainingOn=s=>TRAININGS.find(t=>t.d===s);
const nextTraining=(from=TODAY())=>TRAININGS.find(t=>t.d>=from);
const lastTraining=(upto=TODAY())=>[...TRAININGS].reverse().find(t=>t.d<=upto);

/* ===== Speicher ===== */
function MemDB(){
  const docs=new Map(),subs=new Set();let t=null;
  const notify=()=>{clearTimeout(t);t=setTimeout(()=>{for(const f of [...subs])f()},0)};
  const merge=(a,b)=>{const o={...a};for(const k in b){o[k]=(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&typeof a[k]==='object')?merge(a[k],b[k]):b[k]}return o};
  const snap=p=>{const d=docs.get(p);return{id:p.split('/').pop(),exists:!!d,data:()=>d?clone(d):undefined,metadata:{fromCache:false,hasPendingWrites:false}}};
  const docRef=p=>({id:p.split('/').pop(),path:p,get:async()=>snap(p),
    set:async d=>{docs.set(p,clone(d));notify()},
    update:async d=>{const o=docs.get(p);if(!o)throw{code:'invalid_argument',message:'missing'};docs.set(p,merge(o,clone(d)));notify()},
    delete:async()=>{docs.delete(p);notify()},
    onSnapshot:n=>{const f=()=>n(snap(p));subs.add(f);setTimeout(f,0);return()=>subs.delete(f)},
    collection:c=>colRef(p+'/'+c)});
  const colRef=c=>{const depth=c.split('/').length+1;const list=()=>[...docs.keys()].filter(k=>k.startsWith(c+'/')&&k.split('/').length===depth).sort().map(snap);
    const q={path:c,doc:id=>docRef(c+'/'+(id||uid())),add:async d=>{const r=docRef(c+'/'+uid());await r.set(d);return r},
      get:async()=>{const ds=list();return{docs:ds,size:ds.length,empty:!ds.length,docChanges:()=>[],metadata:{fromCache:false}}},
      onSnapshot:n=>{const f=()=>{const ds=list();n({docs:ds,size:ds.length,empty:!ds.length,docChanges:()=>[],metadata:{fromCache:false}})};subs.add(f);setTimeout(f,0);return()=>subs.delete(f)},
      where(){return q},orderBy(){return q},limit(){return q}};return q};
  return{doc:docRef,collection:colRef,_docs:docs};
}

const S={db:null,user:null,demo:false,ready:false,canWrite:true,me:null,route:'',
  cfg:null,kids:{},entries:{},state:{},friends:[],trades:[],sessions:{},comps:{},challenges:{},coach:null,
  subs:[],kidSubs:{},loadedAt:0,ttab:'gruppe',tkid:null,tkidTab:'tagebuch',calMonth:null,calFilter:{B:1,L:1,C:1,F:1},tagFilter:'alle',samTab:'karten',offline:false};

const writeQ={};
function save(path,data,mode='set'){
  if(!S.db)return Promise.resolve();
  const run=()=>{const r=S.db.doc(path);return mode==='set'?r.set(data):mode==='update'?r.update(data):r.delete()};
  const p=(writeQ[path]||Promise.resolve()).then(run).catch(e=>{
    if(e&&e.code==='invalid_argument'&&mode!=='update'){S.canWrite=false;toast('Speichern nicht erlaubt: Du hast hier nur Leserechte.')}
    else if(e&&e.code==='quota_exceeded')toast('Speicher voll. Bitte alte Einträge löschen.');
    else if(e&&e.code==='unavailable'){return new Promise(r=>setTimeout(r,600+Math.random()*600)).then(run).catch(()=>toast('Gerade keine Verbindung. Bitte später nochmal.'))}
    else toast('Konnte nicht speichern.');throw e});
  writeQ[path]=p.catch(()=>{});return p;
}
const del=path=>save(path,null,'delete');

/* Abos */
function listen(ref,cb){try{const un=ref.onSnapshot(cb,e=>{if(e&&e.code==='revoked'){S.canWrite=false}schedule()});S.subs.push(un);return un}catch(e){console.warn(e)}}
function subscribeAll(){
  const db=S.db;
  listen(db.doc('cfg/main'),s=>{S.cfg=s.exists?s.data():null;S.ready=true;schedule()});
  listen(db.collection('kids'),q=>{const k={};q.docs.forEach(d=>{k[d.id]=d.data()});S.kids=k;
    Object.keys(k).forEach(id=>{if(!S.kidSubs[id]){S.kidSubs[id]=1;
      listen(db.collection(`kids/${id}/entries`),q2=>{S.entries[id]=q2.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.at||0)-(a.at||0));schedule()});
      listen(db.collection(`kids/${id}/state`),q3=>{const st={};q3.docs.forEach(d=>st[d.id]=d.data());S.state[id]=st;schedule()})}});
    schedule()});
  listen(db.collection('friends'),q=>{S.friends=q.docs.map(d=>({id:d.id,...d.data()}));schedule()});
  listen(db.collection('trades'),q=>{S.trades=q.docs.map(d=>({id:d.id,...d.data()}));schedule()});
  listen(db.collection('sessions'),q=>{const o={};q.docs.forEach(d=>o[d.id]=d.data());S.sessions=o;schedule()});
  listen(db.collection('comps'),q=>{const o={};q.docs.forEach(d=>o[d.id]=d.data());S.comps=o;schedule()});
  listen(db.collection('challenges'),q=>{const o={};q.docs.forEach(d=>o[d.id]=d.data());S.challenges=o;schedule()});
  listen(db.doc('coach/me'),s=>{S.coach=s.exists?s.data():null;schedule()});
}

/* PIN-Hash */
async function hashPin(pin,salt){const txt=salt+':'+pin;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(txt));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of txt)h=(h*31+c.charCodeAt(0))|0;return 'x'+h}}

/* ===== Wettkämpfe ===== */
function allComps(){
  const list=COMPS_BASE.map(c=>({...c,...(S.comps[c.id]||{}),base:true}));
  Object.entries(S.comps).forEach(([id,c])=>{if(!COMPS_BASE.find(b=>b.id===id)&&!c.deleted)list.push({id,...c})});
  return list.filter(c=>!c.deleted).map(c=>{const start=c.date||c.week;const end=c.date?(c.end||c.date):(c.until||addD(c.week,6));return{...c,start,end,tentative:!c.date}}).sort((a,b)=>a.start.localeCompare(b.start));
}
const nextComp=()=>allComps().find(c=>c.end>=TODAY()&&c.id!=='jjq')||null;

/* ===== Spiel: Stempel, Päckchen, Karten ===== */
const kidState=id=>S.state[id]||{};
const game=id=>({stamps:{},cards:{},opened:0,bonus:0,qwins:0,...(kidState(id).game||{})});
const goalsOf=id=>({vision:'',why:'',goals:[],self:{},coachRate:{},focus:[],who:[],skills:[],live:[],notYet:[],...(kidState(id).goals||{})});
const techOf=id=>({levels:{},...(kidState(id).tech||{})});
STAMPS.push({id:'sp5',n:'Stoppuhr-Profi',k:'Training',p:1,ico:'bolt',d:'5 Speed-Zeiten im Training gestoppt. Jetzt siehst du deinen Trend.',test:c=>c.speedN>=5},
            {id:'ny1',n:'Noch-nicht geknackt',k:'Ziele',p:1,ico:'bolt',d:'Etwas, das du noch nicht konntest, kannst du jetzt.',test:c=>c.notYetDone>=1},
            {id:'q1',n:'Quartett-Sieg',k:'Karten',p:1,ico:'medal',d:'Dein erstes Kletter-Quartett gewonnen.',test:c=>c.qwins>=1},
            {id:'q10',n:'Quartett-Champion',k:'Karten',p:2,ico:'crown',d:'10 Quartette gewonnen.',test:c=>c.qwins>=10});

function attendance(kid){
  const done=Object.entries(S.sessions).filter(([d,s])=>s.status!=='cancel'&&d<=TODAY()).sort((a,b)=>a[0].localeCompare(b[0]));
  let att=0,streak=0,best=0;const phases={};
  done.forEach(([d,s])=>{if((s.present||[]).includes(kid)){att++;streak++;best=Math.max(best,streak);const w=weekOf(d);if(w)phases[w.phase]=1}else streak=0});
  return{att,best,phases,total:done.length};
}
function stampCtx(kid){
  const es=S.entries[kid]||[];const g=goalsOf(kid);const gm=game(kid);const a=attendance(kid);
  const comps=es.filter(e=>e.type==='comp');const discs=new Set();comps.forEach(e=>(e.disc||[]).forEach(x=>discs.add(x)));
  return{entries:es.length,learned:es.filter(e=>(e.learned||'').trim().length>2||(e.learnC||[]).length).length,vision:(g.vision||'').trim().length>5,
    goals:(g.goals||[]).length,goalsDone:(g.goals||[]).filter(x=>x.done).length,focus:(g.focus||[]).length,
    att:a.att,streak:a.best,phases:a.phases,techSafe:Object.values(techOf(kid).levels).filter(v=>v>=3).length,
    comps:comps.length,compDiscs:discs.size,friends:S.friends.filter(f=>f.status==='ok'&&(f.a===kid||f.b===kid)).length,
    trades:S.trades.filter(t=>t.status==='accepted'&&(t.from===kid||t.to===kid)).length,
    unique:Object.values(gm.cards).filter(n=>n>0).length,qwins:gm.qwins||0,
    goodGoals:(g.goals||[]).filter(x=>(x.step||'').trim().length>3).length,speedN:Object.values(S.sessions).filter(x=>x.speed&&x.speed[kid]&&x.speed[kid].t15>0).length,notYetDone:(g.notYet||[]).filter(x=>x.done).length};
}
function stampDefs(kid){
  const gm=game(kid);const extra=Object.entries(gm.stamps).filter(([id])=>/^(m_|ch_)/.test(id)).map(([id,v])=>({id,n:v.n,k:v.k||'Trainerin',ico:v.ico||'star',p:v.p||1,d:v.d||'',manual:1}));
  return [...STAMPS,...extra];
}
const PACK_COST=2,PACK_SIZE=2;
const PROG={e1:['entries',1,'Tagebuch-Eintrag','Tagebuch-Einträge'],e5:['entries',5,'Tagebuch-Eintrag','Tagebuch-Einträge'],e10:['entries',10,'Tagebuch-Eintrag','Tagebuch-Einträge'],e25:['entries',25,'Tagebuch-Eintrag','Tagebuch-Einträge'],e50:['entries',50,'Tagebuch-Eintrag','Tagebuch-Einträge'],
 l3:['learned',3,'Eintrag mit „gelernt“','Einträge mit „gelernt“'],l10:['learned',10,'Eintrag mit „gelernt“','Einträge mit „gelernt“'],g3:['goals',3,'Ziel','Ziele'],gd1:['goalsDone',1,'erreichtes Ziel','erreichte Ziele'],gd3:['goalsDone',3,'erreichtes Ziel','erreichte Ziele'],
 gq:['goodGoals',1,'Ziel mit nächstem Schritt','Ziele mit nächstem Schritt'],sw:['focus',2,'Fokus-Feld','Fokus-Felder'],a5:['att',5,'Training','Trainings'],a15:['att',15,'Training','Trainings'],a30:['att',30,'Training','Trainings'],a60:['att',60,'Training','Trainings'],
 s4:['streak',4,'Training am Stück','Trainings am Stück'],s10:['streak',10,'Training am Stück','Trainings am Stück'],t1:['techSafe',1,'sichere Technik','sichere Techniken'],t5:['techSafe',5,'sichere Technik','sichere Techniken'],
 w1:['comps',1,'Wettkampf-Eintrag','Wettkampf-Einträge'],w3:['comps',3,'Wettkampf-Eintrag','Wettkampf-Einträge'],f1:['friends',1,'Kletterfreund','Kletterfreunde'],f3:['friends',3,'Kletterfreund','Kletterfreunde'],
 k10:['unique',10,'Karte','verschiedene Karten'],k20:['unique',20,'Karte','verschiedene Karten'],q1:['qwins',1,'Quartett-Sieg','Quartett-Siege'],sp5:['speedN',5,'gestoppte Speed-Zeit','gestoppte Speed-Zeiten'],ny1:['notYetDone',1,'geknacktes Noch-nicht','geknackte Noch-nichts']};
function nextStamps(kid,n=4){const c=stampCtx(kid);const gm=game(kid);return STAMPS.filter(s=>!gm.stamps[s.id]&&PROG[s.id]).map(s=>{const [k,goal,one,many]=PROG[s.id];const cur=Math.min(goal,c[k]||0);const left=goal-cur;return{s,cur,goal,left,txt:`Noch ${left} ${left===1?one:many}`}}).filter(x=>x.left>0).sort((a,b)=>a.left/a.goal-b.left/b.goal||a.left-b.left).slice(0,n)}
const mondayOf=d=>{const x=P(d);x.setDate(x.getDate()-((x.getDay()+6)%7));return iso(x)};
function weekRun(kid){const wk=new Set((S.entries[kid]||[]).filter(e=>e.type==='training').map(e=>mondayOf(e.date)));const today=TODAY(),thisW=mondayOf(today);
  const weeks=[...new Set(TRAININGS.filter(t=>t.d<=today).map(t=>mondayOf(t.d)))];let run=0,earned=0;
  weeks.forEach(w=>{if(wk.has(w)){run++;if(run%4===0)earned++}else if(w!==thisW)run=0});return{run:run%4,earned,thisWeek:wk.has(thisW)}}
const specialAvail=kid=>Math.max(0,weekRun(kid).earned-(game(kid).specialOpened||0));
const crystals=kid=>{const gm=game(kid);return Object.values(gm.stamps).reduce((a,s)=>a+(s.p||0),0)+(gm.bonus||0)*PACK_COST};
const packsAvail=kid=>Math.max(0,Math.floor(crystals(kid)/PACK_COST)-(game(kid).opened||0));
const crystalsLeft=kid=>{const c=crystals(kid)-(game(kid).opened||0)*PACK_COST;return c<0?0:c%PACK_COST};
let syncing={};
async function syncStamps(kid,announce){
  if(!S.canWrite||syncing[kid]||!S.state[kid]&&!S.entries[kid])return;
  const c=stampCtx(kid);const gm=game(kid);const fresh=STAMPS.filter(s=>!gm.stamps[s.id]&&s.test(c));
  if(!fresh.length)return;syncing[kid]=1;
  const stamps={...gm.stamps};fresh.forEach(s=>stamps[s.id]={at:Date.now(),p:s.p});
  try{await save(`kids/${kid}/state/game`,{...gm,stamps});if(announce)celebrate(fresh)}catch(e){}
  syncing[kid]=0;
}
function drawCard(owned,special){
  const W=special?RAR_SPECIAL:RAR.map(x=>x?x.w:0);const tot=W.reduce((a,b)=>a+b,0);let roll=Math.random()*tot,r=1,acc=0;for(let i=5;i>=1;i--){acc+=W[i];if(roll<acc){r=i;break}}
  const pool=CARDS.filter(c=>c.r===r);let pick=pool[Math.floor(Math.random()*pool.length)];
  return pick;
}
async function openPack(kid,special){
  if(special?specialAvail(kid)<1:packsAvail(kid)<1)return [];
  const gm=game(kid);const cards={...gm.cards};const got=[];
  for(let i=0;i<PACK_SIZE;i++){const c=drawCard(cards,special);got.push({id:c.id,isNew:!cards[c.id]});cards[c.id]=(cards[c.id]||0)+1}
  await save(`kids/${kid}/state/game`,special?{...gm,cards,specialOpened:(gm.specialOpened||0)+1}:{...gm,cards,opened:(gm.opened||0)+1});
  return got;
}

/* ===== Demo-Daten (nur im Speicher) ===== */
function seedDemo(db){
  const kids=[['lena','Lena','monkey','#ff7a1a',2016,'U11'],['mats','Mats','bock','#1f8fd0',2015,'U13'],['ida','Ida','hase','#ff6fb5',2016,'U11'],['noah','Noah','luchs','#2f9e6a',2015,'U13'],['frieda','Frieda','gecko','#8a5cd6',2017,'U11'],['emil','Emil','dohle','#ffc93c',2015,'U13'],['jonas','Jonas','murmel','#20c3b0',2016,'U11']];
  const set=(p,d)=>db._docs.set(p,clone(d));
  set('cfg/main',{trainerPin:'demo',salt:'demo',demo:1});
  kids.forEach(([id,n,av,col,jg,ak],i)=>{
    set(`kids/${id}`,{name:n,av,color:col,pin:'demo',salt:'demo',jg,ak,tr:true,vs:ak==='U13'&&i%2===1,lic:i<4,at:Date.now()-i});
  });
  const done=TRAININGS.filter(t=>t.d<TODAY()).map(t=>t.d);
  const spBase={lena:11.4,mats:9.9,ida:12.6,noah:10.6,frieda:13.4,emil:10.2,jonas:12.1};let wi=0;
  done.forEach((d,i)=>{const isMi=P(d).getDay()===3;const speed={};if(isMi){kids.forEach(([id],j)=>{if((i+j)%5!==0)speed[id]={t15:Math.round((spBase[id]-wi*0.12+Math.sin(i*1.7+j)*0.45)*100)/100}});wi++}
  set(`sessions/${d}`,{speed,status:'done',present:kids.filter((k,j)=>(i+j)%5!==0).map(k=>k[0]),good:i%2?'Leise treten klappt bei fast allen':'Viel Motivation, Team-Flash war super',bad:'Fußwechsel auf kleinen Tritten noch unsicher',next:'Fußwechsel wiederholen',kids:i%2?'Super gekämpft! Nächstes Mal achten wir auf leise Füße.':'Toll gesichert heute, weiter so!'})});
  const L=[
    ['2026-11-04','training',4,'Speed-Start geübt, 20 min am Stück geklettert','Startposition klappt schon gut','Nach 15 min waren die Arme dick','Ruhig atmen hilft beim langen Klettern',''],
    ['2026-11-09','training',5,'Füße: leise antreten, Magnet-Tritte','Ich war ganz leise, keiner hat das Glöckchen gehört!','Kleine Tritte im Slab','Erst schauen, dann den Fuß setzen',''],
    ['2026-11-16','training',3,'Fußwechsel-Traversen, Punktespiel','Drübertreten klappt','Hüpfen auf kleinen Tritten','Fußwechsel üben, auch zu Hause auf der Treppe',''],
    ['2026-11-23','training',4,'Sticky Fingers, 20 Boulder in 20 min','Ich habe 17 Boulder geschafft','Sloper sind schwer','Beim Sloper den Arm lang lassen',''],
    ['2026-11-30','training',5,'Ohne Hände klettern, Flags, Drop knee','Drop knee am gelben Boulder!','Outside Flag fühlt sich komisch an','Bauchnabel über die Zehen','']];
  kids.forEach(([id],ki)=>{
    L.forEach((e,i)=>{if((i+ki)%4===3&&ki!==3)return;set(`kids/${id}/entries/e${i}`,{type:e[1],date:e[0],mood:Math.max(1,Math.min(5,e[2]-(ki%3===2?1:0))),energy:3+(i%3),did:e[3],good:e[4],hard:e[5],learned:e[6],boulders:10+i*2+ki,hardest:(trainingOn(e[0])||{}).kind==='B'?['Fb 4','Fb 4+','Fb 5','Fb 5+','Fb 6A'][Math.min(4,i)]:['UIAA 5-','UIAA 5','UIAA 5+','UIAA 6-','UIAA 6'][Math.min(4,i)],goodC:[OPT.good[i%OPT.good.length]],hardC:[OPT.hard[(i+ki)%OPT.hard.length]],learnC:[OPT.learn[(i+ki)%OPT.learn.length]],borg:4+(i%3),pain:ki===3&&i===4?['Finger']:[],at:Date.now()-(10-i)*1e8,
      coach:i===1&&ki<3?{text:'Richtig gut beobachtet! Leise Füße sind dein Superpower.',at:Date.now()-5e7}:null})});
    set(`kids/${id}/state/goals`,{vision:ki===0?'Ich will bei den Kids Masters ins Finale und irgendwann am Fels eine 7a klettern.':ki===1?'Ich will die Speedroute unter 10 Sekunden schaffen.':'',why:ki===0?'Weil Klettern mir das Gefühl gibt, fliegen zu können.':'',
      goals:ki<3?[{id:'g1',txt:'Junior Jam Finale erreichen',disc:'B',kind:'Ergebnis',done:false},{id:'g2',txt:'Heelhook sicher können',disc:'B',kind:'Lernen',done:ki===0},{id:'g3',txt:'Vorstiegsschein machen',disc:'L',kind:'Lernen',done:false}]:[],
      self:{fuss:3+(ki%2),greif:3,eindreh:2+(ki%3),dyn:4-(ki%2),kraft:3,ausd:2+(ki%2),kopf:3-(ki%2),taktik:2},coachRate:ki<2?{fuss:4,greif:3,eindreh:3,dyn:3,kraft:3,ausd:2,kopf:4,taktik:2}:{},
      focus:ki<4?['taktik','ausd']:[],who:ki<3?[VISION.who[ki],VISION.who[7]]:[],skills:ki<3?[VISION.skills[ki],VISION.skills[2]]:[],live:ki<2?[VISION.live[0]]:[],notYet:ki<3?[{id:'n1',txt:'einen Heelhook halten',done:0},{id:'n2',txt:'ohne Angst ins Seil fallen',done:ki===0?Date.now()-3e8:0}]:[],coachNote:ki===0?'Starke Füße! Jetzt üben wir Routen lesen, damit du im Wettkampf ruhig bleibst.':''});
    set(`kids/${id}/state/tech`,{levels:{fall:2+(ki%2),fuss1:ki%3===0?3:2,fuss2:1+(ki%2),greif:2,eindreh:1,sichern:2+(ki%2),speed1:1}});
    const cards={};CARDS.filter((c,j)=>(j*3+ki)%7===0&&c.r<3).forEach(c=>cards[c.id]=1+((ki+c.id.length)%3===0?1:0));
    set(`kids/${id}/state/game`,{stamps:{},cards,opened:1,bonus:0,qwins:ki%2});
  });
  set('friends/lena__mats',{a:'lena',b:'mats',from:'lena',status:'ok',at:Date.now()});
  set('friends/ida__lena',{a:'ida',b:'lena',from:'ida',status:'pending',at:Date.now()});
  set('trades/t1',{from:'mats',to:'lena',give:Object.keys(clone(db._docs.get('kids/mats/state/game')).cards)[0],want:Object.keys(clone(db._docs.get('kids/lena/state/game')).cards)[1],status:'open',at:Date.now()});
  set('challenges/ch1',{title:'Leise-Füße-Challenge',desc:'Klettere 5 Boulder so leise, dass niemand deine Füße hört.',from:'2026-11-30',to:'2026-12-16',done:{lena:Date.now()}});
  set('kids/lena/state/game',{...clone(db._docs.get('kids/lena/state/game')),stamps:{'ch_ch1':{at:Date.now(),p:1,n:'Leise-Füße-Challenge',k:'Challenge',ico:'shoe'},'m_mut_1':{at:Date.now(),p:1,n:'Mutig',k:'Trainerin',ico:'heart'}}});
  set('coach/me',{prof:{fb:'6C',lead:'7a',years:6,days:['di','do','sa'],goal:'rotpunkt',disc:'lead',fingerInj:false,shoulderInj:false,bw:60,weak:{finger:2,ka:3,tech:4,kopf:3,beweg:3,taktik:3}},tests:[{d:'2026-11-03',hang2:14,fingerL:38,fingerR:40,hold:42,pull:-5,antritt:96,bw:60}],log:[{d:'2026-11-24',u:'rot',txt:'Limit-Bouldern Spraywall, 5 Boulder',borg:7},{d:'2026-11-26',u:'gruen',txt:'10 leichte Routen',borg:3},{d:'2026-11-28',u:'gelb',txt:'4×4 an 6B-Bouldern',borg:6}],start:'2026-11-23',done:{s1:1}});
}
