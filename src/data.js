/* ===== Daten: Saison 2026/27 aus dem Trainingsplan der Leistungsgruppe ===== */
const PHASES = [
  {id:'P1',name:'Grundlagen',camp:'Basislager',from:'2026-11-02',to:'2026-12-18',color:'#2f9e6a',
   goal:'Technik lernen, viel klettern (Grundlagenausdauer), Sichern üben.',
   mo:'30 min / 20 Boulder, 20 Boulder in 20 min, Punktespiel',
   mi:'20 min am Stück klettern, viele leichte Routen, Sichern, Sturztraining',
   kid:'Hier legen wir das Fundament: leise Füße, sauber greifen, viel Klettern und sicher Sichern.'},
  {id:'P2',name:'Aufbau',camp:'Lager 1',from:'2027-01-04',to:'2027-02-19',color:'#1f8fd0',
   goal:'Technik mit Kraft verbinden, Wettkampfform im Bouldern.',
   mo:'Hypertrophie-Boulder, ab Februar Flash-Training und Simulation',
   mi:'Extensives Intervall, Onsight, Routen lesen',
   kid:'Jetzt wird es kräftiger: harte Boulder mehrmals hintereinander, Routen lesen und Flashen.'},
  {id:'P3',name:'Combined',camp:'Lager 2',from:'2027-02-22',to:'2027-03-26',color:'#7b5cd6',
   goal:'Bouldern, Toprope und Speed im Wettkampfmodus.',
   mo:'Modus 5 Boulder / 3 Versuche',
   mi:'Toprope mit Punkten nach Höhe, Classic-Speed-Simulation',
   kid:'Alles auf einmal wie bei der Schulmeisterschaft: Bouldern, Toprope und Speed.'},
  {id:'P4',name:'Kraft & Kraftausdauer',camp:'Lager 3',from:'2027-04-05',to:'2027-06-25',color:'#e8731c',
   goal:'Kraft an der Wand, dann Kraftausdauer; Junior Jam Finale.',
   mo:'Max-Kraft an der Wand + 4×4 oder 6 in 6, ab Mai Supersätze und Simulation',
   mi:'Extensives, dann intensives Intervall (nur Erfahrene)',
   kid:'Die längste Etappe: harte Boulder, 4×4, 6 in 6 und lange Intervalle. Ziel: Junior Jam Finale.'},
  {id:'P5',name:'Kids Masters',camp:'Lager 4',from:'2027-06-28',to:'2027-08-27',color:'#d63a4a',
   goal:'Alle drei Disziplinen wettkampfnah, Modus schon vor den Ferien üben.',
   mo:'Quali- und Finalmodus der Kids Masters simulieren',
   mi:'Lead-Quali (3 Routen) und Finale onsight, Speed-K.-o.-Runden',
   kid:'Der Saisonhöhepunkt! Speed, Lead und Bouldern im echten Wettkampfmodus.'},
  {id:'P6',name:'Herbst',camp:'Gipfel',from:'2027-09-06',to:'2027-11-19',color:'#b8860b',
   goal:'Lead-Onsight, dann Bouldern bis zur Norddeutschen Jugendmeisterschaft.',
   mo:'Hypertrophie, Max-Kraft an der Wand, NJM-Simulation',
   mi:'Onsight in anderen Hallen, extensives Intervall, Kraftausdauer',
   kid:'Die Gipfeletappe: Onsight im Vorstieg und zum Abschluss die Norddeutschen im Bouldern.'}
];

/* Wochenplan: [Woche ab, KW, Phase, Typ, Technik, Montag, Mittwoch, Hinweis] */
const WEEKS_RAW = [
 ['2026-11-02',45,'P1','Belastung','Fallschule','Fallschule, Route-Setting-Game, Beweglichkeit','Speed: Startposition, erste Griffe · Seil: 20 min am Stück','Saisonstart, Technik-Video als Ausgangsstand'],
 ['2026-11-09',46,'P1','Belastung','Füße: Antreten & Belasten','Technik-Stationen Füße, 30 min / 20 Boulder','Speed: Abschnitt 1 · Seil: viele leichte Routen, Sichern Grad 1/2',''],
 ['2026-11-16',47,'P1','Entlastung','Füße: Fußwechsel','Fußwechsel-Traversen, Punktespiel','Speed: Lauf-ABC, Sprints · Seil: locker, Sturztraining Touch & Go',''],
 ['2026-11-23',48,'P1','Belastung','Greifen','Sticky Fingers, 20 Boulder in 20 min','Speed: Abschnitt 2 · Seil: 2 × 20 min am Stück',''],
 ['2026-11-30',49,'P1','Belastung','Schwerpunkt & Eindrehen','Ohne Hände klettern, Flags, Drop knee','Speed: Abschnitte verbinden · Seil: Routen lesen, Klipppositionen',''],
 ['2026-12-07',50,'P1','Entlastung','Technik-Check','Videoanalyse, Kofferpacken','Speed: Startreaktion als Spiel · Seil: locker, Sturztraining',''],
 ['2026-12-14',51,'P1','Belastung','Hooks','Hook-Wettbewerb, Team-Flash','Speed: Zeitlauf als Standortbestimmung · Seil: Team-Routen','Letzte Einheit vor den Ferien'],
 ['2026-12-21',52,'F','Ferien','','','','Weihnachtsferien'],
 ['2026-12-28',53,'F','Ferien','','','','Weihnachtsferien'],
 ['2027-01-04',1,'P2','Belastung','Hooks','Wiedereinstieg, Hypertrophie-Boulder kennenlernen','Speed: Abschnitte · Seil: extensives Intervall 6×','Junior Jam Quali startet'],
 ['2027-01-11',2,'P2','Belastung','Dynamik I: Dead Point','Hypertrophie-Boulder','Speed: ganze Route langsam und sauber · Seil: extensives Intervall 8×',''],
 ['2027-01-18',3,'P2','Entlastung','Routen lesen & Taktik','Feste Lesezeit, Junior-Jam-Boulder flashen','Speed: locker · Seil: Route merken und aufzeichnen',''],
 ['2027-01-25',4,'P2','Belastung','Dynamik II: Paddle, Laché, Pogo','Hypertrophie-Boulder','Speed: Läufe mit Zeit · Seil: extensives Intervall 10×',''],
 ['2027-02-01',5,'P2','Belastung','Flash-Training','Simulation Schulmeisterschaft-Quali (Punkte, Flash-Bonus)','Speed: Läufe mit Zeit · Seil: Onsight',''],
 ['2027-02-08',6,'P2','Letzte harte Woche','Wettkampftaktik Bouldern','Flash-Training, Team-Flash','Speed: Startreaktion · Seil: letzte Intervalle','Infos an Eltern'],
 ['2027-02-15',7,'P2','Wettkampfwoche','Wettkampfmodus festigen','Boulder im Schul-MS-Modus, Flash-Versuche, Regelwerk','Speed: Starts · Seil: Onsight, Routen lesen','Schulmeisterschaft Bouldern'],
 ['2027-02-22',8,'P3','Belastung','Speed & Toprope','Modus 5 Boulder / 3 Versuche','Classic-Speed-Simulation (2 Probe- + 2 Qualiläufe) · Toprope-Routen mit Punkten nach Höhe',''],
 ['2027-03-01',9,'F','Ferien','','','','Frühjahrsferien'],
 ['2027-03-08',10,'F','Ferien','','','','Frühjahrsferien'],
 ['2027-03-15',11,'P3','Letzte harte Woche','Combined-Simulation','Boulder-Teil der Combined simulieren','Speed: K.-o.-Duelle · Toprope-Simulation','Infos an Eltern'],
 ['2027-03-22',12,'P3','Wettkampfwoche','Combined-Modus','Boulder 5 Routen / 3 Versuche, Regelwerk','Speed: Classic-Speed-Läufe · Toprope onsight','Schulmeisterschaft Combined'],
 ['2027-03-29',13,'U','Übergang','','entfällt (Ostermontag)','Spieltraining, Wunschrouten',''],
 ['2027-04-05',14,'P4','Belastung','Greifen II: Pockets, Zangen, Volumen','Max-Kraft an der Wand + Technik','Speed: Abschnitt-Sprints · Seil: extensives Intervall',''],
 ['2027-04-12',15,'P4','Belastung','Eindrehen II: Drop knee, Flags','Max-Kraft an der Wand + 4×4','Speed: ganze Läufe · Seil: extensives Intervall',''],
 ['2027-04-19',16,'P4','Entlastung','Route-Setting-Game','Kinder schrauben eigene Boulder','Speed: locker · Seil: Sichern auffrischen',''],
 ['2027-04-26',17,'P4','Belastung','Hooks II, Bicycle, Knieklemmer','Max-Kraft an der Wand + 6 in 6','Speed: Zeitläufe · Seil: intensives Intervall (nur Erfahrene)',''],
 ['2027-05-03',18,'P4','Belastung','Dynamik III: Doppeldynos','4×4, Exekution','Speed: K.-o.-Duelle · Seil: intensives Intervall',''],
 ['2027-05-10',19,'F','Ferien','','','','Maiferien'],
 ['2027-05-17',20,'P4','Belastung','Stützen, Verschneidung, Kamin','entfällt (Pfingstmontag)','Speed: Zeitläufe · Seil: extensiv + Stütztechnik',''],
 ['2027-05-24',21,'P4','Belastung','Kraftausdauer Boulder','Supersätze, 20 Boulder in 20 min','Speed: Starts · Seil: intensives Intervall','Chalks Up Kids Bremen'],
 ['2027-05-31',22,'P4','Entlastung','Taktik, schlau anstellen','Junior-Jam-Finale-Simulation light','Speed: locker · Seil: locker',''],
 ['2027-06-07',23,'P4','Belastung','Wettkampfsimulation','Junior-Jam-Finale simulieren: 10 Boulder, 3 Versuche, Zeitlimit','Speed: Zeitläufe · Seil: Onsight',''],
 ['2027-06-14',24,'P4','Letzte harte Woche','Flash & Plan B','Flash-Training','Speed: Starts · Seil: letzte Intervalle','Infos an Eltern'],
 ['2027-06-21',25,'P4','Wettkampfwoche','Schlau anstellen','Boulder im Junior-Jam-Modus, Pausen planen','Speed: Starts · Seil: Onsight','Junior Jam Finale'],
 ['2027-06-28',26,'P5','Belastung','Kids-Masters-Modus','Quali-Simulation: U11 offener Modus, U13 Flash-Modus','Speed: Wettkampfroute · Lead-Quali simulieren (3 Routen)','Letzte Woche vor den Sommerferien'],
 ['2027-07-05',27,'F','Ferien','','','','Sommerferien'],
 ['2027-07-12',28,'F','Ferien','','','','Sommerferien'],
 ['2027-07-19',29,'F','Ferien','','','','Sommerferien'],
 ['2027-07-26',30,'F','Ferien','','','','Sommerferien'],
 ['2027-08-02',31,'F','Ferien','','','','Sommerferien'],
 ['2027-08-09',32,'F','Ferien','','','','Sommerferien (bis 11.8.)'],
 ['2027-08-16',33,'P5','Letzte harte Woche','Finale-Intervallmodus','Wiedereinstieg, Finale-Simulation 4 Boulder à 4 min','Speed: 2 Probe- + 2 Qualiläufe, K.-o.-Runde · Lead-Finale onsight mit Besichtigung','Erste Woche nach den Ferien, Infos an Eltern'],
 ['2027-08-23',34,'P5','Wettkampfwoche','Wettkampfabläufe','Boulder im Kids-Masters-Modus, Regelwerk','Speed: Starts, Probeläufe · Lead: onsight mit Besichtigung','Kids Masters'],
 ['2027-08-30',35,'U','Übergang','','Spiele, Fallschule','Locker, Wunschrouten',''],
 ['2027-09-06',36,'P6','Letzte harte Woche','Lead-Taktik: Klippen, Rasten','Max-Kraft an der Wand, kurz','Onsight-Training, gern in einer anderen Halle · Speed kurz','Infos an Eltern'],
 ['2027-09-13',37,'P6','Wettkampfwoche','Lead-Onsight','Technik-Drills, kurze Kraftausdauer','Onsight-Routen mit Besichtigung · Speed kurz','Norddeutsche Meisterschaft Lead'],
 ['2027-09-20',38,'P6','Entlastung','Füße auffrischen','Spiele, Technik-Drills','Locker, Sturztraining',''],
 ['2027-09-27',39,'P6','Belastung','Greifen & Hooks wiederholen','Hypertrophie-Boulder','Speed: Zeitläufe · Seil: extensives Intervall','Kids Cups Nord'],
 ['2027-10-04',40,'P6','Belastung','Dynamik wiederholen','Hypertrophie-Boulder','Speed: Starts · Seil: extensives Intervall','Letzte Einheit vor den Ferien'],
 ['2027-10-11',41,'F','Ferien','','','','Herbstferien'],
 ['2027-10-18',42,'F','Ferien','','','','Herbstferien'],
 ['2027-10-25',43,'P6','Belastung','Schwerpunkt & Eindrehen','Max-Kraft an der Wand + 4×4','Speed: Zeitläufe · Seil: Kraftausdauer',''],
 ['2027-11-01',44,'P6','Belastung','Routen lesen, Plan B','Quali-Simulation: 6 Boulder, 4 Versuche','Speed: Starts · Seil: Onsight',''],
 ['2027-11-08',45,'P6','Letzte harte Woche','Finale-Intervallmodus','4 Boulder à 5 min mit Iso','Locker bis mittel','Infos an Eltern'],
 ['2027-11-15',46,'P6','Wettkampfwoche','Finale-Modus','Boulder im NJM-Modus (offener Modus, Intervallmodus)','Speed: Starts · Seil: locker bis mittel','Norddeutsche Jugendmeisterschaft Bouldern'],
 ['2027-11-22',47,'U','Übergang','','Saisonabschluss, Reflexion, Spiele','Vielseitigkeit, Wunschrouten','Planung 2028'],
 ['2027-11-29',48,'U','Übergang','','Spiele, Wunschboulder','Vielseitigkeit, Wunschrouten',''],
 ['2027-12-06',49,'U','Übergang','','Spiele, Wunschboulder','Vielseitigkeit, Wunschrouten',''],
 ['2027-12-13',50,'U','Übergang','','Saisonabschluss-Party','Vielseitigkeit, Wunschrouten','Letzte Einheit vor den Ferien']
];
const WEEKS = WEEKS_RAW.map(r=>({start:r[0],kw:r[1],phase:r[2],type:r[3],tech:r[4],mo:r[5],mi:r[6],hint:r[7]}));

/* Hamburger Schulferien (hamburg.de / BSB) */
const HOLIDAYS = [
  ['2026-10-19','2026-10-30','Herbstferien'],
  ['2026-12-21','2027-01-01','Weihnachtsferien'],
  ['2027-01-29','2027-01-29','Halbjahrespause'],
  ['2027-03-01','2027-03-12','Frühjahrsferien'],
  ['2027-05-07','2027-05-14','Maiferien'],
  ['2027-07-01','2027-08-11','Sommerferien'],
  ['2027-10-11','2027-10-22','Herbstferien'],
  ['2027-12-20','2027-12-31','Weihnachtsferien'],
  ['2028-01-28','2028-01-28','Halbjahrespause'],
  ['2028-03-06','2028-03-17','Frühjahrsferien'],
  ['2028-05-22','2028-05-26','Maiferien'],
  ['2028-07-03','2028-08-11','Sommerferien']
];

/* Wettkämpfe 2027 (Platzhalter-Wochen aus dem Plan, Termine in der App anpassbar) */
const COMPS_BASE = [
  {id:'jjq',name:'Junior Jam Quali',disc:['B'],week:'2027-01-04',until:'2027-06-18',rank:'Quali',note:'Läuft im Montagstraining, 6 Wochen pro Halle.',prio:2},
  {id:'smb',name:'Hamburger Schulmeisterschaft Bouldern',disc:['B'],week:'2027-02-15',rank:'Zwischenziel',prio:2},
  {id:'smc',name:'Hamburger Schulmeisterschaft Combined',disc:['B','L','S'],week:'2027-03-22',rank:'Zwischenziel',note:'Bouldern, Toprope und Speed.',prio:2},
  {id:'cuk',name:'Chalks Up Kids Bremen',disc:['B'],week:'2027-05-24',rank:'Spaßwettkampf',prio:1},
  {id:'jjf',name:'Junior Jam Finale',disc:['B'],week:'2027-06-21',rank:'Höhepunkt',prio:3},
  {id:'km',name:'Kids Masters',disc:['S','L','B'],week:'2027-08-23',rank:'Saisonhöhepunkt',note:'Alle drei Disziplinen zählen. U11+ Toprope, U13 Vorstieg.',prio:4},
  {id:'ndm',name:'Norddeutsche Meisterschaft Lead',disc:['L'],week:'2027-09-13',rank:'Höhepunkt',prio:3},
  {id:'kcn',name:'Kids Cups Norddeutschland',disc:['L','S'],week:'2027-09-27',rank:'Trainingswettkampf',prio:1},
  {id:'njm',name:'Norddeutsche Jugendmeisterschaft Bouldern',disc:['B'],week:'2027-11-15',rank:'Saisonabschluss',prio:3}
];
const DISC = {B:{n:'Bouldern',c:'var(--boulder)'},L:{n:'Lead',c:'var(--lead)'},S:{n:'Speed',c:'var(--speed)'}};

/* Technik-Lexikon (Übungsbank aus dem Plan, kindgerecht ergänzt) */
const TECH = [
 {id:'fuss1',name:'Füße: Antreten & Belasten',short:'Leise Füße',
  kid:'Deine Füße sind deine stärksten Helfer. Schau den Tritt an, setz den Fuß ganz leise und genau drauf und belaste ihn dann richtig.',
  core:['Von leicht schräg unten antreten','Reibung: Ferse runter, viel Schuhfläche','Kleine Tritte: nur die Zehenspitze','Präzise, leise, beim ersten Mal treffen'],
  drills:['Traversen auf kleinen Tritten','Tritte mit Magnetfiguren definieren','3 s über dem Tritt schweben, dann setzen','Glöckchen an den Füßen: niemand darf es hören','10 min im Slab']},
 {id:'fuss2',name:'Füße: Fußwechsel',short:'Fußwechsel',
  kid:'Manchmal steht der falsche Fuß auf dem Tritt. Dann wechselst du: dazustellen, drübertreten oder ein kleiner Hüpfer.',
  core:['Dazustellen','Drübertreten und wegziehen','Hüpfen','Reibung an der Wand nutzen'],
  drills:['Fußwechsel auf jedem Tritt','Auf kleinem Tritt hin und her wechseln','Einbeinig bouldern']},
 {id:'greif',name:'Greifen',short:'Sauber greifen',
  kid:'Einmal greifen, gleich richtig! Leisten, Sloper und Löcher wollen unterschiedlich gehalten werden.',
  core:['Sauber greifen heißt: nicht nachgreifen','Open, Half und Full Crimp unterscheiden (Full Crimp nicht gezielt lernen)','Sloper: viel Handfläche, langer Arm, Schwerpunkt unter dem Griff'],
  drills:['Sticky Fingers','Nicht doppeln','Keine Henkel','3 s über dem Griff schweben','Route-Setting-Game zu Griffarten']},
 {id:'eindreh',name:'Schwerpunkt & Eindrehen',short:'Eindrehen',
  kid:'Bauchnabel über die Zehen! Wenn du die Hüfte zur Wand drehst, wirst du lang und sparst Kraft.',
  core:['Bauchnabel über die Zehen','Inside Flag, Outside Flag','Drop knee'],
  drills:['Treppe mit getapten Tritten','Im Kreis den Schwerpunkt verlagern','Tritt aus verschiedenen Entfernungen treffen','Ohne Hände klettern']},
 {id:'hooks',name:'Hooks',short:'Hooks',
  kid:'Mit Zehen oder Ferse kannst du dich festhaken wie ein Affe mit dem Schwanz.',
  core:['Toehook: nah am Knöchel, Schienbein anspannen, Zehen ranziehen','Heelhook: Sohle weg von der Wand, Ferse zieht zum Po','Bicycle: ein Fuß drückt, einer zieht'],
  drills:['So viele Hooks wie möglich finden','Toe oder Heel vergleichen','Wettbewerb: einen Hook finden, den die anderen nicht schaffen']},
 {id:'dyn1',name:'Dynamik I: Dead Point',short:'Dead Point',
  kid:'Beim Dead Point greifst du genau im Moment, in dem du kurz schwerelos bist, ganz oben in der Bewegung.',
  core:['Statisch oder dynamisch?','4 Phasen: Schwung holen, Körperwelle, im Dead Point greifen, kontrolliert in den langen Arm','Höchstens 1–2 × Schwung holen'],
  drills:['Vor dem Greifen klatschen','Magnete an Griffen antippen','An der Stange im Dead Point die Richtung wechseln']},
 {id:'dyn2',name:'Dynamik II: Paddle, Laché, Pogo',short:'Paddle & Pogo',
  kid:'Wettkampf-Moves! Ziel vorher festlegen und erst zählen, wenn du ihn noch 3 × schaffst.',
  core:['Ziel vorher festlegen','Geschafft heißt: noch mindestens 3 × wiederholen'],
  drills:['Pogo mit einem Arm oder Bein','Laché an der Stange mit Bodenmarkierungen','Paddle-Dynos im Ninja-Bereich']},
 {id:'dyn3',name:'Dynamik III: Doppeldynos',short:'Doppeldyno',
  kid:'Beide Hände fliegen gleichzeitig. Die Hüfte zeigt zum Zielgriff und kommt auf seine Höhe.',
  core:['Hüfte Richtung Zielgriff','Hüfte auf Höhe Zielgriff anvisieren'],
  drills:['Doppeldynos in leichten Routen','Eigene Dynos definieren']},
 {id:'stuetz',name:'Stützen, Kamin, Knieklemmer',short:'Stützen & Kamin',
  kid:'Manche Wände wollen gedrückt statt gezogen werden: Verschneidungen, Kamine und Knieklemmer sind Ruheplätze.',
  core:['Spezielle Wandformen nutzen','Drücken statt ziehen','Knieklemmer zum Rasten'],
  drills:['Gezielte Boulder an Verschneidung und Kamin','Knieklemmer-Suche']},
 {id:'lesen',name:'Routen lesen & Taktik',short:'Routen lesen',
  kid:'Erst schauen, dann klettern. Tanz die Bewegungen unten vor und überleg dir einen Plan B.',
  core:['Anschauen, nicht anfassen','Bewegungen „tanzen“','Mehrere Betas überlegen','Nach jedem Fehlversuch nachdenken, höchstens 2 × das Gleiche probieren'],
  drills:['Feste Lesezeit ohne Klettern','Route merken und aufzeichnen (untere Hälfte)','Verschiedene Betas im Team finden']},
 {id:'sichern',name:'Sichern',short:'Sichern',
  kid:'Wer sichert, trägt Verantwortung. Partnercheck immer, auch am Auto-Belay!',
  core:['Partnercheck: Gurt, Knoten, Karabiner, Sicherungsgerät','Grad 1: unter Kontrolle mit Hintersicherung','Grad 2: unter Betreuung','Vorstieg sichern erst, wenn Toprope selbstständig klappt'],
  drills:['Sichern auffrischen','Partnercheck-Spiel: Fehler finden']},
 {id:'fall',name:'Fallen & Stürzen',short:'Fallen',
  kid:'Gut fallen ist eine Technik! Beim Bouldern weich landen und abrollen, im Seil locker bleiben.',
  core:['Bouldern: Knie leicht gebeugt, abrollen, Hände nicht nach hinten','Seil: Touch & Go, locker bleiben, Wand mit den Füßen abfangen'],
  drills:['Fallschule','Sturztraining Touch & Go']},
 {id:'speed1',name:'Speed: Start & Abschnitte',short:'Speed-Start',
  kid:'Beim Speed zählt jede Hundertstel. Startposition üben, auf das Signal reagieren und die Route in Abschnitten lernen.',
  core:['Startposition','Reaktion auf das Startsignal','Route in Abschnitten lernen','Fehlstart-Regel kennen'],
  drills:['Startreaktion als Spiel','Abschnitt-Sprints','Lauf-ABC, kurze Sprints']},
 {id:'speed2',name:'Speed: ganze Route',short:'Speed-Route',
  kid:'Erst sauber, dann schnell! Die ganze Route langsam, dann mit Zeit und im Duell.',
  core:['Abschnitte verbinden, Beta festigen','2 Probeläufe: Wand kennenlernen, dann genaue Beta','2 Qualiläufe: erst sicher, dann schnell','K.-o.-Duelle'],
  drills:['Ganze Route langsam und sauber','Zeitläufe','K.-o.-Duelle']}
];
const TECH_LEVELS = ['Noch offen','Im Erwerb','Wird angewendet','Sitzt sicher'];

/* Begriffe & Wissen für Kinder */
const WISSEN = [
 {t:'So läuft der Montag (Bouldern)',rows:[['16:30','Aufwärmen','Lauf- oder Fangspiel, Mobilisieren, Schulter-Theraband'],['16:45','Einbouldern + Drill','leichte Boulder mit einer Technik-Aufgabe'],['17:00','Technik der Woche','zuschauen, ausprobieren, üben'],['17:30','Pause','trinken, Banane oder Haferriegel'],['17:40','Hauptteil','das Thema der Phase'],['18:30','Kraft & Ausgleich','Kraftzirkel oder Schulterübungen, Rumpf'],['18:50','Abschluss','lockeres Dehnen: Was hat heute gut geklappt?']]},
 {t:'So läuft der Mittwoch (Klettern & Speed)',rows:[['16:30','Speed-Aufwärmen','Laufen, Lauf-ABC, Sprints, Yoga-Flow, Theraband'],['16:50','Speed','Sprünge, Run-ins, dann Starts, Abschnitte, Zeitläufe oder Duelle'],['17:20','Pause & Partnercheck','trinken, Gurt, Knoten, Partnercheck'],['17:30','Seil-Hauptteil','Ausdauer, Intervall, Onsight oder Simulation'],['18:30','Sichern, Stürzen, Taktik','im Wechsel'],['18:50','Abschluss','lockeres Dehnen, Kurzreflexion']]}
];
const BEGRIFFE = [
 ['Flash','Du schaffst einen Boulder oder eine Route im ersten Versuch, durftest vorher aber zuschauen oder Tipps hören.'],
 ['Onsight','Erster Versuch ganz ohne Vorwissen. Nur selbst angeschaut.'],
 ['Rotpunkt','Du hast die Route schon geübt und kletterst sie jetzt sturzfrei.'],
 ['Zone & Top','Im Wettkampf gibt es Punkte für den Zonengriff und noch mehr für den Topgriff.'],
 ['Iso','Die Isolationszone im Wettkampf. Hier wartest du, ohne die Routen zu sehen.'],
 ['Beta','Die Lösung, also welche Bewegungen du an welcher Stelle machst.'],
 ['4×4','4 Boulder, jeden 4 × hintereinander. Trainiert Kraftausdauer.'],
 ['6 in 6','Jede volle Minute ein Durchgang, 6 Minuten lang.'],
 ['20 in 20','20 Boulder in 20 Minuten. Viel klettern, wenig Pause.'],
 ['Hypertrophie-Boulder','2–3 Boulder mit 10–16 Zügen, gerade so schaffbar, 4–6 Durchgänge mit Pause. Am Ende leichter Pump.'],
 ['Extensives Intervall','6–10 × dieselbe Route, 2 Grade unter deinem Limit, kurze Pausen.'],
 ['Entlastungswoche','Etwa jede 3. Woche geht es lockerer: Spiele, Technik, Sichern. So wirst du stärker.']
];
const SAFETY = [
 'Wenn etwas wehtut, sag sofort Bescheid.',
 'Tun die Finger weh, gibt es eine Woche Kletterpause. Deine Wachstumsfugen brauchen das.',
 'Trinkflasche immer dabei: ½ bis 1 Liter pro Training.',
 'Vor dem Training langsame Kohlenhydrate (Brot, Haferflocken), danach eine richtige Mahlzeit.',
 'Kinder sichern Kinder nur unter Kontrolle oder Betreuung.',
 'Kein Hangboard und kein Campusboard, solange du wächst. Kraft holen wir uns an der Wand.'
];
const PACKLISTE = ['Kletterschuhe','Chalk','Gurt (wenn Seil)','Sportkleidung','Genug Essen und Trinken','Startgeld','Sicherheitsnadeln oder Tape für die Startnummer','Haargummis','Theraband','Musik ohne WLAN/Bluetooth oder ein Buch für die Iso','Am Tag davor: ausruhen!'];

/* Stärken & Schwächen: Radar-Achsen */
const AXES = [
 {id:'fuss',n:'Füße'},{id:'greif',n:'Greifen'},{id:'eindreh',n:'Eindrehen'},{id:'dyn',n:'Dynamik'},
 {id:'kraft',n:'Kraft'},{id:'ausd',n:'Ausdauer'},{id:'kopf',n:'Kopf & Mut'},{id:'taktik',n:'Routen lesen'}
];
const AXIS_TIPS = {
 fuss:['fuss1','fuss2'],greif:['greif'],eindreh:['eindreh','hooks'],dyn:['dyn1','dyn2','dyn3'],
 kraft:['hooks','stuetz'],ausd:['lesen'],kopf:['fall','lesen'],taktik:['lesen','speed2']
};

/* ===== Gipfelkarten (Sammelspiel) ===== */
/* typ: B Boulder, L Lead, S Speed, A Alpin · r: 1 gewöhnlich … 4 legendär · art: Zeichner + Farben */
const CARDS = [
 {id:'c01',n:'Kapuziner Kalle',t:'B',r:1,a:'monkey',col:['#8a5a3b','#f2d2b0'],st:[5,6,5,4],m:'Leise Füße',f:'Kapuzineraffen sind schlau und benutzen Werkzeuge. Kalle benutzt seine Füße wie Hände.'},
 {id:'c02',n:'Klammeraffe Klara',t:'L',r:1,a:'monkey',col:['#2b2b2b','#d9b48f'],st:[5,5,6,5],m:'Langer Arm',f:'Klammeraffen haben einen Greifschwanz wie eine fünfte Hand. Klara rastet am langen Arm.'},
 {id:'c03',n:'Murmeltier Moritz',t:'B',r:1,a:'rodent',col:['#9b7a52','#e9d6b5'],st:[4,5,5,4],m:'Fallschule',f:'Murmeltiere pfeifen, wenn Gefahr droht. Moritz pfeift, bevor er weich abrollt.'},
 {id:'c04',n:'Gämse Greta',t:'A',r:1,a:'goat',col:['#7b5a3a','#f1e3cc'],horn:'hook',st:[5,6,5,6],m:'Präzise treten',f:'Gämsen springen über Felsbänder, die kaum breiter als ein Daumen sind.'},
 {id:'c05',n:'Alpendohle Ali',t:'S',r:1,a:'bird',col:['#1d1d24','#ffd23f'],st:[3,5,5,7],m:'Startreaktion',f:'Alpendohlen haben gelbe Schnäbel und fliegen bis über 8000 m hoch.'},
 {id:'c06',n:'Schneehase Hanna',t:'S',r:1,a:'rodent',col:['#e9eef3','#ffffff'],ears:'long',st:[4,4,5,7],m:'Speed-Sprint',f:'Im Winter wird der Schneehase weiß. Hanna ist immer als Erste oben.'},
 {id:'c07',n:'Alpensalamander Sali',t:'L',r:1,a:'lizard',col:['#1b1b1b','#3a3a3a'],st:[4,6,5,4],m:'Ruhig atmen',f:'Alpensalamander sind ganz schwarz und lassen sich Zeit. Sali klettert lange Routen ohne Hektik.'},
 {id:'c08',n:'Totenkopfäffchen Tilly',t:'S',r:1,a:'monkey',col:['#e0a63b','#fff2d6'],st:[3,5,6,7],m:'Fußwechsel-Hüpfer',f:'Totenkopfäffchen sind winzig und blitzschnell. Tilly wechselt die Füße im Sprung.'},
 {id:'c09',n:'Brüllaffe Bruno',t:'B',r:1,a:'monkey',col:['#b0412b','#f0b98d'],st:[6,4,6,4],m:'Mutiger Zug',f:'Brüllaffen hört man kilometerweit. Bruno feuert alle beim Team-Flash an.'},
 {id:'c10',n:'Yak Yannik',t:'A',r:1,a:'goat',col:['#3b2f2a','#c9b6a3'],horn:'wide',fur:1,st:[7,3,5,3],m:'Ausdauer',f:'Yaks tragen schwere Lasten im Himalaya. Yannik schafft 20 Boulder in 20 Minuten.'},
 {id:'c11',n:'Bergmolch Bea',t:'L',r:1,a:'lizard',col:['#33506b','#f28c28'],st:[4,6,5,5],m:'Klippen im Fluss',f:'Bergmolche haben einen orangefarbenen Bauch. Bea klippt, ohne aus dem Takt zu kommen.'},
 {id:'c12',n:'Kolkrabe Konrad',t:'A',r:1,a:'bird',col:['#20232b','#5a6274'],st:[4,6,6,5],m:'Routen lesen',f:'Raben gehören zu den klügsten Vögeln. Konrad liest jede Route zweimal.'},
 {id:'c13',n:'Gecko Gizmo',t:'B',r:2,a:'lizard',col:['#4caf50','#c8f08f'],st:[5,8,6,6],m:'Sticky Fingers',f:'Geckos halten sich mit Millionen feiner Härchen an Glas fest.'},
 {id:'c14',n:'Gibbon Gustav',t:'S',r:2,a:'monkey',col:['#4a3b30','#e8d5bf'],st:[6,6,6,8],m:'Schwunghangeln',f:'Gibbons schwingen sich mit bis zu 55 km/h durch die Bäume.'},
 {id:'c15',n:'Steinbock Stefan',t:'A',r:2,a:'goat',col:['#8b7355','#d8c7a8'],horn:'big',st:[7,7,7,5],m:'Steiltritt',f:'Steinböcke klettern sogar an fast senkrechten Staudämmen hoch, um Salz zu lecken.'},
 {id:'c16',n:'Mandrill Max',t:'B',r:2,a:'monkey',col:['#5b5f3a','#d94a3a'],face:'mandrill',st:[8,5,7,5],m:'Max-Kraft',f:'Mandrills haben das bunteste Gesicht aller Affen. Max hat die stärksten Finger der Halle.'},
 {id:'c17',n:'Luchs Linus',t:'L',r:2,a:'cat',col:['#c8915a','#f3dcc0'],tufts:1,st:[6,7,7,6],m:'Leise anschleichen',f:'Luchse erkennt man an den Pinselohren. Linus klettert, ohne dass man ihn hört.'},
 {id:'c18',n:'Steinadler Ada',t:'S',r:2,a:'bird',col:['#6b4a2b','#e2b35a'],st:[6,6,7,8],m:'Sturzflug',f:'Steinadler erreichen im Sturzflug über 200 km/h.'},
 {id:'c19',n:'Springspinne Spinni',t:'B',r:2,a:'spider',col:['#2c2c34','#ff8a3d'],st:[5,8,7,7],m:'Präziser Dyno',f:'Springspinnen springen ein Vielfaches ihrer Länge und landen genau.'},
 {id:'c20',n:'Murmeltier-Oma Mina',t:'A',r:2,a:'rodent',col:['#7f6650','#efdcc0'],glasses:1,st:[5,7,8,4],m:'Erfahrung',f:'Murmeltiere schlafen bis zu sechs Monate Winterschlaf. Mina weiß, wie wichtig Pausen sind.'},
 {id:'c21',n:'Klammeraffe Kiki',t:'L',r:2,a:'monkey',col:['#8b6b4a','#f5dfc2'],st:[6,7,6,6],m:'Knieklemmer-Rast',f:'Kiki findet in jeder Route einen Rastpunkt.'},
 {id:'c22',n:'Orang-Utan Olga',t:'L',r:3,a:'monkey',col:['#c4561f','#f2b27c'],fur:1,st:[9,8,7,5],m:'Kraftausdauer',f:'Orang-Utans haben Arme, die länger sind als ihre Beine. Olga klettert jede Route bis zum Top.'},
 {id:'c23',n:'Schneeaffe Yuki',t:'A',r:3,a:'monkey',col:['#b9b1a6','#f07a7a'],face:'snow',st:[7,8,9,6],m:'Kälte-Kopf',f:'Japanmakaken baden im Winter in heißen Quellen. Yuki bleibt im Wettkampf cool.'},
 {id:'c24',n:'Bartgeier Bert',t:'A',r:3,a:'bird',col:['#3a3330','#f0a35e'],st:[7,7,8,9],m:'Thermik',f:'Bartgeier haben fast drei Meter Spannweite und leben wieder in den Alpen.'},
 {id:'c25',n:'Schneeleopard Lumi',t:'B',r:3,a:'cat',col:['#d7d9dc','#ffffff'],spots:1,st:[8,9,8,8],m:'Heelhook-Hammer',f:'Schneeleoparden springen bis zu 15 Meter weit, ihr langer Schwanz hilft beim Gleichgewicht.'},
 {id:'c26',n:'Gämsenkönigin Gloria',t:'S',r:3,a:'goat',col:['#5a3e2b','#f4e6d0'],horn:'hook',crown:1,st:[7,8,7,9],m:'Fehlerfreier Lauf',f:'Gloria hat noch nie einen Fehlstart gemacht.'},
 {id:'c27',n:'Gipfel-Yeti',t:'A',r:4,a:'yeti',col:['#eef4fb','#9fc7e8'],st:[10,9,10,8],m:'Gipfelsturm',f:'Niemand hat ihn je gesehen, aber in jedem Gipfelbuch steht sein Name.'},
 {id:'c28',n:'Goldener Gipfelaffe',t:'B',r:4,a:'monkey',col:['#e0a400','#fff1b8'],gold:1,st:[10,10,9,9],m:'Perfekter Flash',f:'Der Goldene Gipfelaffe zeigt sich nur denen, die nie aufgeben.'},
 {id:'c29',n:'Kristall-Steinbock Kasimir',t:'A',r:5,a:'goat',col:['#6fb7e6','#e8f7ff'],horn:'big',crown:1,st:[11,10,10,9],m:'Gletschersprung',f:'Man sagt, seine Hörner sind aus Gletschereis. Er zeigt sich nur denen, die jede Woche ins Tagebuch schreiben.'},
 {id:'c30',n:'Polarlicht-Leopard Aurora',t:'B',r:5,a:'cat',col:['#24346b','#b8f5e1'],spots:1,st:[10,11,10,10],m:'Nordlicht-Dyno',f:'Ihr Fell leuchtet grün und lila wie das Polarlicht. Sie springt so leise, dass nicht mal der Schnee knirscht.'},
 {id:'c31',n:'Sonnen-Gibbon Sol',t:'S',r:5,a:'monkey',col:['#ff9f1c','#fff3c4'],gold:1,st:[10,9,10,11],m:'Lichtgeschwindigkeit',f:'Sol ist schneller als ein Sonnenstrahl. Sein Geheimnis: jede Woche ein bisschen besser.'}
];
const RAR = [null,{n:'Gewöhnlich',w:66},{n:'Selten',w:24},{n:'Episch',w:7.5},{n:'Legendär',w:2},{n:'Mythisch',w:.5}];
const RAR_SPECIAL = [0,0,45,37,14,4]; /* Gipfel-Booster: nur 2 Sterne und mehr */
const TYPES = {B:{n:'Boulder',c:'#ff7a1a',bg:['#ffb067','#ff7a1a']},L:{n:'Lead',c:'#1f8fd0',bg:['#8fd1ff','#1f8fd0']},S:{n:'Speed',c:'#e63946',bg:['#ff9aa2','#e63946']},A:{n:'Alpin',c:'#5b6fd6',bg:['#c3cdfb','#5b6fd6']}};
const STATN = ['Kraft','Technik','Mut','Tempo'];

/* ===== Stempel (Hüttenstempel) ===== */
/* k: Kategorie, p: Päckchen, test(ctx) -> true */
const STAMPS = [
 {id:'e1',n:'Erster Eintrag',k:'Tagebuch',p:1,ico:'book',d:'Deinen ersten Tagebuch-Eintrag geschrieben.',test:c=>c.entries>=1},
 {id:'e5',n:'Schreibaffe',k:'Tagebuch',p:1,ico:'book',d:'5 Einträge.',test:c=>c.entries>=5},
 {id:'e10',n:'Tagebuch-Profi',k:'Tagebuch',p:1,ico:'book',d:'10 Einträge.',test:c=>c.entries>=10},
 {id:'e25',n:'Chronist',k:'Tagebuch',p:2,ico:'book',d:'25 Einträge.',test:c=>c.entries>=25},
 {id:'e50',n:'Gipfelbuch',k:'Tagebuch',p:3,ico:'book',d:'50 Einträge.',test:c=>c.entries>=50},
 {id:'l3',n:'Nachdenker',k:'Tagebuch',p:1,ico:'bulb',d:'3 × aufgeschrieben, was du gelernt hast.',test:c=>c.learned>=3},
 {id:'l10',n:'Weiser Affe',k:'Tagebuch',p:2,ico:'bulb',d:'10 × aufgeschrieben, was du gelernt hast.',test:c=>c.learned>=10},
 {id:'v',n:'Vision',k:'Ziele',p:1,ico:'peak',d:'Dein großes Gipfelziel aufgeschrieben.',test:c=>c.vision},
 {id:'g3',n:'Routenplaner',k:'Ziele',p:1,ico:'flag',d:'3 Ziele für die Saison eingetragen.',test:c=>c.goals>=3},
 {id:'gd1',n:'Ziel erreicht',k:'Ziele',p:2,ico:'flag',d:'Dein erstes Ziel geschafft.',test:c=>c.goalsDone>=1},
 {id:'gd3',n:'Zielsicher',k:'Ziele',p:3,ico:'flag',d:'3 Ziele geschafft.',test:c=>c.goalsDone>=3},
 {id:'sw',n:'Selbstkenner',k:'Ziele',p:1,ico:'eye',d:'Stärken und Schwächen eingeschätzt und 2 Fokus-Felder gewählt.',test:c=>c.focus>=2},
 {id:'a5',n:'Dabei!',k:'Training',p:1,ico:'shoe',d:'5 Trainings besucht.',test:c=>c.att>=5},
 {id:'a15',n:'Stammgast',k:'Training',p:2,ico:'shoe',d:'15 Trainings besucht.',test:c=>c.att>=15},
 {id:'a30',n:'Hallenaffe',k:'Training',p:2,ico:'shoe',d:'30 Trainings besucht.',test:c=>c.att>=30},
 {id:'a60',n:'Eiserner Affe',k:'Training',p:3,ico:'shoe',d:'60 Trainings besucht.',test:c=>c.att>=60},
 {id:'s4',n:'Volle Woche',k:'Training',p:1,ico:'fire',d:'4 Trainings hintereinander dabei.',test:c=>c.streak>=4},
 {id:'s10',n:'Dauerbrenner',k:'Training',p:2,ico:'fire',d:'10 Trainings hintereinander dabei.',test:c=>c.streak>=10},
 {id:'p1',n:'Basislager',k:'Gipfelpfad',p:1,ico:'tent',d:'In Phase 1 Grundlagen trainiert.',test:c=>c.phases.P1},
 {id:'p2',n:'Lager 1',k:'Gipfelpfad',p:1,ico:'tent',d:'In Phase 2 Aufbau trainiert.',test:c=>c.phases.P2},
 {id:'p3',n:'Lager 2',k:'Gipfelpfad',p:1,ico:'tent',d:'In Phase 3 Combined trainiert.',test:c=>c.phases.P3},
 {id:'p4',n:'Lager 3',k:'Gipfelpfad',p:1,ico:'tent',d:'In Phase 4 Kraft trainiert.',test:c=>c.phases.P4},
 {id:'p5',n:'Lager 4',k:'Gipfelpfad',p:1,ico:'tent',d:'In Phase 5 Kids Masters trainiert.',test:c=>c.phases.P5},
 {id:'p6',n:'Gipfel',k:'Gipfelpfad',p:2,ico:'peak',d:'In der Gipfeletappe trainiert.',test:c=>c.phases.P6},
 {id:'t1',n:'Erste Technik sitzt',k:'Technik',p:1,ico:'star',d:'Eine Technik sitzt sicher.',test:c=>c.techSafe>=1},
 {id:'t5',n:'Technik-Fuchs',k:'Technik',p:2,ico:'star',d:'5 Techniken sitzen sicher.',test:c=>c.techSafe>=5},
 {id:'t14',n:'Technik-Meister',k:'Technik',p:4,ico:'crown',d:'Alle 14 Techniken sitzen sicher.',test:c=>c.techSafe>=14},
 {id:'w1',n:'Erster Wettkampf',k:'Wettkampf',p:2,ico:'medal',d:'Deinen ersten Wettkampf ins Tagebuch geschrieben.',test:c=>c.comps>=1},
 {id:'w3',n:'Wettkampf-Affe',k:'Wettkampf',p:2,ico:'medal',d:'3 Wettkämpfe reflektiert.',test:c=>c.comps>=3},
 {id:'w3d',n:'Allrounder',k:'Wettkampf',p:3,ico:'medal',d:'Wettkämpfe in Bouldern, Lead und Speed.',test:c=>c.compDiscs>=3},
 {id:'f1',n:'Seilschaft',k:'Freunde',p:1,ico:'rope',d:'Deine erste Kletterfreundschaft.',test:c=>c.friends>=1},
 {id:'f3',n:'Ganze Seilschaft',k:'Freunde',p:1,ico:'rope',d:'3 Kletterfreunde.',test:c=>c.friends>=3},
 {id:'tr1',n:'Tauschhandel',k:'Freunde',p:1,ico:'swap',d:'Deinen ersten Kartentausch gemacht.',test:c=>c.trades>=1},
 {id:'k10',n:'Sammler',k:'Karten',p:1,ico:'cards',d:'10 verschiedene Karten.',test:c=>c.unique>=10},
 {id:'k20',n:'Großsammler',k:'Karten',p:2,ico:'cards',d:'20 verschiedene Karten.',test:c=>c.unique>=20},
 {id:'gq',n:'Durchdachtes Ziel',k:'Ziele',p:2,ico:'target',d:'Ein Ziel mit deinem nächsten Schritt dafür eingetragen.',test:c=>c.goodGoals>=1},
 {id:'kall',n:'Komplettes Album',k:'Karten',p:3,ico:'crown',d:'Alle Karten gesammelt!',test:c=>c.unique>=CARDS.length}
];
/* Trainer-Stempel, die die Trainerin von Hand vergibt */
const COACH_STAMPS = [
 {id:'mut',n:'Mutig',ico:'heart'},{id:'fuesse',n:'Leise Füße',ico:'shoe'},{id:'team',n:'Teamgeist',ico:'rope'},
 {id:'sichern',n:'Super gesichert',ico:'shield'},{id:'fleiss',n:'Fleißaffe',ico:'fire'},{id:'kampf',n:'Gekämpft bis zum Top',ico:'peak'},
 {id:'kreativ',n:'Kreative Beta',ico:'bulb'},{id:'fair',n:'Fair Play',ico:'star'}
];

/* ===== Mein Weg (Trainerin): Inhalte aus „Peak Performance“ + Studien ===== */
const UNITS = {
 rot:{n:'Rot',c:'#e63946',what:'Maximal- und Schnellkraft · schnelle Fasern',ex:['Limit-Bouldern: 3–5 harte Boulder, 3–5 min Pause','Max Hangs: 10 s an 20 mm, 3–5 min Pause, 4–6 Wdh.','Kombiniertes Maximalkraft- und Techniktraining (Spraywall)','Kurze, dynamische Campus-Sequenzen (nur verletzungsfrei)'],rule:'Danach Ruhetag oder grüne Einheit.'},
 gelb:{n:'Gelb',c:'#f2b705',what:'Anaerobe Kraftausdauer · schnelle + langsame Fasern',ex:['4×4 Boulder','Tschechentraining Bouldern','Passagen/Routen nahe Rotpunkt, kurze Pausen','Bouldern unter Druck (Technik stabilisieren)'],rule:'Gut an mittleren Tagen.'},
 gruen:{n:'Grün',c:'#2f9e6a',what:'Aerobe Kraftausdauer · langsame Fasern',ex:['10 leichte Routen','ARC: 20–30 min am Stück, leichter Pump','Abrahangs: 10 min leichtes Hängen (low intensity)','Bewegung fühlen ohne Leistungsdruck'],rule:'Auch an müden Tagen, fördert Regeneration.'},
 blau:{n:'Blau',c:'#3a6fd8',what:'Ergänzung: Beweglichkeit, Mental, Ausgleich, Ausdauer',ex:['Antrittshöhe/Hüfte mobilisieren','Selbstgesprächs-Formeln, Visualisieren','Antagonisten: Liegestütz, Dips, Schulter-Außenrotation','Lockeres Laufen oder Radfahren'],rule:'Beliebig ergänzbar.'}
};
const BENCH = [ /* Lattice-Daten: Zusatzgewicht bei beidarmigen Max-Hangs */
 {g:'bis 6B+ (V1–V4)',add:19.0,fb:['5','5+','6A','6A+','6B','6B+']},
 {g:'6C–7A+ (V5–V7)',add:24.2,fb:['6C','6C+','7A','7A+']},
 {g:'7B–7C+ und mehr (V8–V11)',add:38.4,fb:['7B','7B+','7C','7C+','8A','8A+']}
];
const FB = ['5','5+','6A','6A+','6B','6B+','6C','6C+','7A','7A+','7B','7B+','7C','7C+','8A','8A+'];
const SOURCES = [
 ['Peak Performance (tmms-Verlag): Leistungstests, nicht-lineare Periodisierung, Rot/Gelb/Grün-Einheiten, Mentaltraining, Regeneration','#'],
 ['Climbing performance in males: the importance of climbing-specific finger strength (PMC12479556)','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12479556/'],
 ['Effects of Different Loading Programs on Finger Strength in Rock Climbers (Sports Med Open 2024)','https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/'],
 ['10 Weeks Hangboard Training (Hermans u. a., PMC9092147)','https://pmc.ncbi.nlm.nih.gov/articles/PMC9092147/'],
 ['Lattice Training: Finger strength in relation to grade','https://latticetraining.com/blog/lattice_data_finger_strength_grades'],
 ['Lattice Training: Is pull-up training a waste of time?','https://latticetraining.com/blog/pull-ups-dimishing-returns'],
 ['BMC: Growing pains – training young climbers','https://thebmc.co.uk/growing-pains-training-young-climbers']
];

/* ===== Tagebuch: Antworten zum Antippen & Grade ===== */
const GRADES_UIAA=['3','4-','4','4+','5-','5','5+','6-','6','6+','7-','7','7+','8-','8','8+','9-','9','9+'];
const GRADES_FB=['3','4','4+','5','5+','6A','6A+','6B','6B+','6C','6C+','7A','7A+','7B','7B+'];
const HALL_COLORS=['Gelb','Grün','Blau','Rot','Schwarz','Weiß','Lila','Orange','Pink'];
const OPT={
 good:['Ich habe etwas Neues geschafft','Ich habe es mehrmals versucht und nicht aufgegeben','Ich war mutig','Meine Füße waren leise und genau','Ich habe sicher und aufmerksam gesichert','Ich habe andere angefeuert oder ihnen geholfen','Ich war konzentriert'],
 hard:['Die Kraft ging aus','Ich hatte Angst vorm Fallen','Ich wusste nicht, wie die Route geht','Meine Füße sind abgerutscht','Die Technik der Woche klappt noch nicht','Ich war unkonzentriert','Ich war müde','Sichern war noch schwierig'],
 learn:['Fehler zeigen mir, woran ich arbeiten kann','Wenn ich übe, werde ich besser','Eine andere Lösung zu probieren hilft','Pausen geben mir wieder Kraft','Vorher genau anschauen spart Kraft','Ich kann mehr, als ich dachte','Nachfragen bringt mich weiter'],
 cgood:['Ich war gut aufgewärmt','Ich habe die Boulder und Routen vorher genau angeschaut','Ich bin ruhig geblieben','Ich habe meine Flash-Versuche genutzt','Ich habe bis zum Schluss gekämpft','Ich habe meine Pausen gut eingeteilt'],
 cchange:['Mir mehr Zeit zum Anschauen nehmen','Mich besser aufwärmen','Ruhiger atmen','Mehr trinken und essen','Nach einem Fehlversuch etwas anderes probieren','Weniger Kraft bei Fehlversuchen verschwenden'],
 clearn:['Ich kann mit Aufregung umgehen','Auch ein Fehlversuch bringt mich weiter','Mein Training hat sich gelohnt','Ich weiß jetzt, woran ich arbeiten will','Wettkämpfe machen mir Spaß']
};
const BORG=['','sehr leicht','leicht','mittel','etwas anstrengend','anstrengend','schwer','schwer','sehr schwer','sehr schwer','maximal'];

/* ===== Vision & Wachstum ===== */
const VISION={
 who:['mutig','ausdauernd','ruhig im Wettkampf','eine gute Teampartnerin, ein guter Teampartner','neugierig auf Neues','zuverlässig beim Sichern','kreativ beim Lösen','jemand, der nach Fehlern weitermacht'],
 skills:['Heel- und Toehooks sicher','Routen lesen und einen Plan machen','im Vorstieg ruhig klippen','stürzen ohne Angst','sauber und leise treten','Dynos und Sprünge','die Speedroute flüssig klettern','selbst Boulder schrauben'],
 live:['draußen am Fels klettern','mit Freunden zum Wettkampf fahren','eine richtig lange Route bis oben','in einer anderen Halle klettern','Jüngeren etwas beibringen']
};
const GOAL_KINDS=[['Lernen','Etwas Neues können','#2f9e6a'],['Kopf & Herz','Mut, Ruhe, Teamgeist','#8a5cd6'],['Leistung','Messbar besser werden','#1f8fd0'],['Ergebnis','Platzierungen und Finals','#e8731c']];
const GOAL_IDEAS={'Lernen':['Heelhook sicher können','Vorstiegsschein machen','Routen vor dem Klettern lesen'],'Kopf & Herz':['Nach einem Sturz ruhig weiterklettern','Vor dem Wettkampf ruhig atmen','Jedes Training etwas Neues probieren'],'Leistung':['Speed bis Griff 15 schneller als im Herbst','Eine Route im Grad 6 im Vorstieg'],'Ergebnis':['Junior Jam Finale erreichen']};
