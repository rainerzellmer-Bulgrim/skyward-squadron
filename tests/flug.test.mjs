// Flüge und Handwerksspiele der zweiten Kampagne: Drehbücher, Karten, Probepilot, Zwischenstand, Anschluss an die Akte.
// Der große Lauf steht in scripts/probepilot.mjs (npm run flug).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ladeFlug, flieg, WEGE, HAND } from '../scripts/probepilot.mjs';
import { alleFliegen } from '../scripts/pilotwerk.mjs';
import { ladeK2 } from '../scripts/simulator.mjs';

const F = ladeFlug(), K = ladeK2(), FL = F.FLUEGE, szeneVon = id => Object.values(K.SZ).find(s => new RegExp(`^! ${id}$`, 'm').test(s.t || ''));
const alles = D => (D.ablauf || []).flatMap(e => e.tu), ausgaenge = D => D.werk ? { motor: ['gehoert', 'gefunden'], draehte: ['gut', 'schief'], takt: ['gut', 'knapp', 'schief'], farbe: ['sauber', 'krumm', 'halb'], tunnel: ['durch', 'entdeckt'], schirm: ['gut', 'eilig'], scheune: ['ganz', 'halb'], stuhl: ['gelandet', 'zerschellt'], kommission: ['sauber', 'halb', 'voll'], orgel: ['rein', 'schief'], billionen: ['satt', 'knapp', 'pleite'], legende: ['durch', 'auf'], saison: ['plus', 'knapp', 'verkauft', 'pleite'], taxi: ['genug', 'knapp', 'leer'], versteck: ['gut', 'knapp'], klopf: ['tot', 'lebt', 'still', 'ertappt'], ei: ['gut', 'knapp', 'schlecht'], schicht: ['soll', 'fehlt', 'leer'], blatt: ['gut', 'knapp', 'erkannt'], bericht: ['lesbar', 'glatt', 'nebel', 'fremd'], papiere: ['alle', 'kinder', 'keiner', 'gefasst'], inventar: ['geschickt', 'dachboden', 'irre', 'leer', 'ertappt'], appell: ['stehen', 'gefallen', 'selbst', 'gemeldet'], liverpool: ['alle', 'einige', 'spaet'], lupe40: ['flucht', 'batterie', 'kolonne', 'weg'], marken40: ['satt', 'duenn', 'fort'], minen39: ['gasse', 'licht', 'verwundet'], wasser40: ['heim', 'england', 'boje'], zimmer40: ['still', 'halb', 'geredet'], rezept40: ['durch', 'falsch', 'gekocht'], bar40: ['durch', 'leer', 'erwischt'], kalt41: ['laeuft', 'steht'], karam43: ['alles', 'teil', 'nichts'], minna42: ['weiter', 'vorhang'], ruf43: ['rueber', 'stille'], waage42: ['gerecht', 'streit'], tonnen42: ['wahr', 'schoen'] }[D.werk] : [...new Set(alles(D).filter(t => t.startsWith('aus ')).map(t => t.slice(4)))];

test('Flüge: Jeder steht in der Akte, jeder Ausgang hat dort seine Marke, jeder gemeldete Satz ist auch erreichbar', () => {
  for (const id in FL) {
    const D = FL[id], E = K.EINS[id], s = szeneVon(id); assert.ok(E && s, id + ' hängt an keiner Szene'); assert.equal(E.modul, 'flug'); assert.ok(E.schluss && E.laedt && E.wahl.length === 2 && E.probe, id); assert.match(s.t, /# Was davon stimmt/, id + ' ohne Nachwort');
    const T = K.liesText(s.t), aus = ausgaenge(D); assert.ok(aus.length, id); for (const a of aus) assert.ok(a in T.marke, `${id}: Ausgang ${a} ohne Marke`);
    const merker = new Set(alles(D).filter(t => t.startsWith('merk ')).map(t => t.slice(5))); for (const m of String(D.takt || '').matchAll(/'(\w+)'|\bw\.(\w+) = 1/g)) if (K.FAKTEN[m[1] || m[2]]) merker.add(m[1] || m[2]); for (const t of Object.values(D.szenen || {})) for (const m of t.matchAll(/^\? .*\{([^}]*)\}/gm)) for (const w of m[1].split(',')) merker.add(w.trim()); if (D.werk) for (const m of ['karam_platte', 'karam_teil', 'karam_leer', 'karam_name', 'karam_verdacht', 'karam_selbst', 'karam_geflogen', 'karam_gewarnt', 'minna_weiter', 'minna_vorhang', 'minna_glatt', 'minna_fluestern', 'minna_ausreden', 'minna_hand', 'minna_dunkel', 'laut_rueber', 'laut_stumm', 'laut_versprochen', 'laut_leben', 'laut_ehrlich', 'laut_name', 'laut_deckname', 'laut_dorf', 'laut_papiere', 'laut_getroffen', 'laut_weiss', 'laut_antwort', 'laut_ausweich', 'waage_gerecht', 'waage_streit', 'waage_kolb', 'waage_kolbtot', 'waage_laut', 'waage_leise', 'waage_still', 'waage_anna', 'tonnen_wahr', 'tonnen_schoen', 'tonnen_dorf', 'tonnen_keindorf', 'tonnen_brot', 'tonnen_leer', 'tonnen_bruch', 'kalt_laeuft', 'kalt_steht', 'kalt_brot', 'kalt_name', 'kalt_nichts', 'kalt_posten', 'kalt_deckel', 'kalt_gefangener', 'kalt_handbuch', 'klopf_tot', 'klopf_lebt', 'klopf_still', 'klopf_ertappt', 'ei_drei', 'schicht_unfall', 'schicht_heil', 'schicht_namen', 'schicht_schweigt', 'schicht_papier', 'blatt_willi', 'blatt_sa', 'blatt_kind', 'blatt_aerztin', 'blatt_weg', 'blatt_falsch', 'motor_gehoert', 'draehte_gut', 'draehte_schief', 'feile_gesehen', 'takt_gut', 'takt_schief', 'wappen_sauber', 'wappen_krumm', 'wappen_gelb', 'wappen_rot', 'tunnel_still', 'tunnel_verschuettet', 'schirm_gut', 'schirm_eilig', 'scheune_ganz', 'scheune_halb', 'scheune_gesehen', 'kiste_gelandet', 'kiste_umgefallen', 'komm_nichts', 'komm_teile', 'orgel_gut', 'orgel_schief', 'bill_kasulke', 'bill_papier', 'bill_offen', 'bill_witwe', 'bill_klavier', 'bill_dollar', 'legende_glatt', 'legende_teile', 'legende_auf', 'saison_plus', 'saison_verkauft', 'saison_schulden', 'saison_bruch', 'taxi_kind', 'taxi_blut', 'taxi_sa', 'taxi_bankier', 'taxi_vogel', 'koffer_batterie', 'koffer_heck', 'koffer_post', 'koffer_ranzen', 'bericht_lesbar', 'bericht_glatt', 'bericht_nebel', 'bericht_fremd', 'durchschlag_klar', 'durchschlag_matt', 'papiere_alle', 'papiere_kinder', 'papiere_keiner', 'papiere_gefasst', 'papiere_schleifbank', 'papiere_sparbuch', 'papiere_kinderzug', 'inventar_geschickt', 'inventar_dachboden', 'inventar_irre', 'inventar_leer', 'inventar_ertappt', 'inventar_heft', 'inventar_fluegel', 'inventar_rahmen', 'inventar_gestrichen', 'appell_steht', 'appell_gefallen', 'appell_selbst', 'appell_gemeldet', 'appell_tochter', 'liverpool_alle', 'liverpool_einige', 'liverpool_zusammen', 'liverpool_getrennt', 'liverpool_wahr', 'liverpool_sanft', 'lupe_flucht', 'lupe_batterie', 'lupe_kolonne', 'lupe_weg', 'lupe_belegt', 'lupe_kind', 'marken_satt', 'marken_duenn', 'marken_fort', 'marken_kind', 'marken_keinkind', 'marken_teller', 'minen_halt', 'minen_verzaehlt', 'minen_gasse', 'minen_licht', 'minen_verwundet', 'wasser_heim', 'wasser_england', 'wasser_boje', 'wasser_beide', 'wasser_allein', 'wasser_name', 'wasser_pfeife', 'wasser_pfiff', 'zimmer_still', 'zimmer_halb', 'zimmer_geredet', 'zimmer_gefunden', 'zimmer_gruss', 'zimmer_socke', 'zimmer_unsinn', 'rezept_durch', 'rezept_falsch', 'rezept_gekocht', 'bar_papier', 'bar_brief', 'bar_karte', 'bar_falle', 'bar_entdeckt', 'bar_verraten', 'bar_abgegeben', 'bar_leer']) merker.add(m);
    for (const f of E.meldet.split(' ').filter(Boolean)) { assert.ok(merker.has(f), `${id} meldet ${f} nie`); assert.ok(K.FAKTEN[f], f); } for (const m of merker) if (K.FAKTEN[m] && !D.werk) assert.ok(E.meldet.split(' ').includes(m), `${id}: ${m} fehlt in meldet`);
  }
  for (const id in K.EINS) if (K.EINS[id].modul === 'flug') assert.ok(FL[id], id + ' gibt es nicht');
});

const SCHIRM = readFileSync(new URL('../src/k2/flug/13-schirm.js', import.meta.url), 'utf8');
test('Flüge: Drehbücher kennen ihre Schritte, Figuren und Orte', () => {
  for (const id in FL) { const D = FL[id]; if (D.werk) continue; const da = new Set(D.ablauf.map(e => e.id)); assert.equal(da.size, D.ablauf.length, id + ': Schritt doppelt');
    for (const e of D.ablauf) for (const w of e.wann) { const [a, b] = w.replace(/^nicht /, '').split(' '); if (a === 'seit') assert.ok(da.has(b), `${id}/${e.id}: seit ${b}`); if (a === 'war') assert.ok(!da.has(b), `${id}/${e.id}: war ${b} meint ein Ereignis, der Schritt heißt „seit ${b} 0“`); }
    const S = F.neuerFlug(D, 3, { stn: 'beese', w: {}, hat: () => 0, kennt: () => 1 }); for (const t of alles(D)) { const [a, b] = t.split(' '); if (a === 'zeig' && b !== 'weg') F.ortVon(S, b); if (a === 'tipp' && /^[a-z]+$/.test(t.slice(5))) assert.ok(D.tipps?.[b] || new RegExp(`\\b${b}: \\['`).test(SCHIRM), `${id}: Hinweis ${b}`); if (['figur', 'geh', 'figurbei'].includes(a)) assert.ok(D.figuren[b], `${id}: Figur ${b}`); }
    const p = S.p; assert.ok(D.zufuss || !p.boden || F.MASCHINEN[D.masch], id); }
});

test('Flüge: Zu jedem Teil einer Kolonne gibt es eine Länge und ein Modell', () => {
  const lies = n => readFileSync(new URL(`../src/k2/flug/${n}.js`, import.meta.url), 'utf8'), KOL = lies('03-regie').match(/const KOL = \{(.*?)\};/)[1] + ', ' + lies('04-weite').match(/Object\.assign\(KOL, \{(.*?)\}\)/)[1], TROSS = ['10-netze', '10-netzspaet', '10-netzz1918', '10-netzz1920', '10-netzz1940', '10-netzz1941'].map(n => lies(n).split(/(?:const TROSS = |Object\.assign\(TROSS, )/).slice(1).join('\n')).join('\n');
  for (const [id, D] of Object.entries(F.FLUEGE)) if (D.kolonne) for (const a of new Set(D.kolonne.teile({ zahl: { gz: 3 }, w: {} }))) { assert.match(KOL, new RegExp(`\\b${a}: \\d`), `${id}: Länge ${a}`); if (a !== 'luecke') assert.match(TROSS, new RegExp(`\\b${a}(\\(N|: )`), `${id}: Modell ${a}`); }
});

test('Karten: Kein Weg, keine Bahn und kein Graben läuft über einen Flugplatz', () => {
  for (const id of ['flandern', 'artois', 'cambrai', 'masuren', 'verdun', 'kurland', 'arras5', 'arras13', 'cambrai17', 'flandern17', 'gent', 'quentin18', 'somme18', 'aisne18', 'maas18', 'lille18', 'darmstadt18', 'saale19', 'osten19', 'riga19', 'kowno21', 'magdalena20', 'mockau22', 'fili22', 'enge36', 'madrid36', 'biskaya37', 'rechlin37', 'aspern38', 'nacht39', 'wielun39', 'warschau39', 'rotterdam40', 'sedan40', 'strasse40', 'duenkirchen40', 'bug41', 'leningrad41', 'kiew41', 'demjansk42', 'wueste42', 'rhein42', 'mueritz42', 'taxi42', 'flotte43', 'taz42', 'kessel42', 'lechfeld43', 'terek42']) { const K_ = new F.Landkarte({ zeit: 'sommer', ...F.KARTEN[id] }); for (const [art, ...p] of F.KARTEN[id].flaechen.filter(f => f[0] === 'gras')) { const X = p.filter((_, i) => i % 2 === 0), Y = p.filter((_, i) => i % 2); for (let x = Math.min(...X) + 50; x < Math.max(...X) - 50; x += 9) for (let y = Math.min(...Y) + 50; y < Math.max(...Y) - 50; y += 9) { const l = K_.linie(x, y, 0); assert.ok(!l, `${id}: ${l?.art} bei ${x} ${y}`); } } }
});

test('Flüge: Der Probepilot kommt auf jedem Weg ans Ziel', async () => {
  const wege = Object.entries({ ...WEGE, ...HAND }).flatMap(([id, w]) => Object.keys(w).map(n => [id, n])), erg = await alleFliegen(wege.flatMap(([id, n]) => [1, 2, 3].map(i => [id, n, i * 31])));
  wege.forEach(([id, n], i) => { const gut = erg.slice(i * 3, i * 3 + 3).filter(r => r.ok).length; assert.ok(gut >= (id === 'motorprobe' ? 1 : ['lipezkflug', 'zulassung', 'kuppe'].includes(id) || FL[id].mg || FL[id].schuetze || FL[id].last ? 2 : 3), `${id} ${n}: ${gut} von 3`); });
});

test('Flüge: Ein Zwischenstand geht genauso weiter wie der laufende Flug', () => {
  for (const id of ['huepfer', 'ueberland', 'meldung']) {
    const w = Object.values(WEGE[id])[0], S = F.neuerFlug(FL[id], 9, { stn: 'rumpler', w: {}, hat: () => 0, kennt: () => 1 }), E0 = { x: 0, y: 0 }; for (let i = 0; i < 700; i++) F.tick(S, i % 8 ? E0 : { ...E0, ...w.f(S) }, .04);
    const T = F.lade(FL[id], S.K, F.sichere(S)); for (let i = 0; i < 200; i++) { F.tick(S, E0, .04); F.tick(T, E0, .04); } for (const k of ['x', 'y', 'h', 'v']) assert.ok(Math.abs(S.p[k] - T.p[k]) < 1e-6, `${id}: ${k} ${S.p[k]} ${T.p[k]}`);
  }
});

test('Flüge: Szenen mit Einsatz lesen sich in jedem Ausgang zu Ende, gespielt wie erzählt', () => {
  let n = 0; const zahl = { mark: 14, platz: 3, weit: 200, gz: 4, gut: 1, treffer: 1 };
  for (const id in FL) { const s = szeneVon(id), E = K.EINS[id], stn = E.probe.stn;
    const leben = r => { const L = K.neuesLeben(11 + r); L.akt = s.akt; L.d = s.z[0]; L.stn = stn; for (const p of ['willi', 'jonas', 'kaethe']) L.leute[p] = { ...L.leute[p], kennt: 1 }; return L; };
    const lies = (L, m, w) => { const a = K.spiele(L, { art: 'szene', id: s.id, r: {} }); let z = 0; for (let q; q = a.weiter();) { z++; assert.ok(z < 60, `${id} hört nicht auf`); if (q.t && q.k !== 'bild') assert.doesNotMatch(q.t, /[§$[\]{}|]|undefined/, id); if (q.k === 'wahl') a.waehle(Math.min(w, q.o.length - 1)); if (q.k === 'einsatz' && m && q.id === id) a.melde(m); } n++; return z; };
    const F_ = E.meldet.split(' ').filter(Boolean); for (const aus of ausgaenge(FL[id])) for (const w of [{}, ...F_.map(f => ({ [f]: 1 }))]) for (const i of [0, 1]) assert.ok(lies(leben(1), { aus, w, zahl }, i) > 4, id + aus);
    for (let i = 0; i < 12; i++) lies(leben(i * 77), null, i % 2); }
  assert.ok(n > 180, n);
});

test('Werkbank: Falsch geraten kostet den Satz in der Akte, die Reihenfolge zählt, Nachbardrähte geben nach', () => {
  const S = F.werkNeu(FL.zylinder, 5), tu = (E = {}, sek = .1) => { F.werkTick(S, E, .05); for (let t = .05; t < sek; t += .05) F.werkTick(S, {}, .05); };
  tu({}, 1); tu({ nr: (S.luegt + 1) % 7 }); assert.equal(S.ph, 'hoer'); tu({ nr: S.luegt }, 4); assert.equal(S.ph, 'sehen'); assert.equal(S.w.motor_gehoert, undefined); tu({ sieh: S.teil }); tu({ tausch: 1 }); assert.equal(S.ph, 'bau'); tu({ rein: 'zylinder' }); assert.equal(S.drin, 0); for (const k of F.FOLGE) tu({ rein: k }); assert.equal(S.ph, 'wurf'); tu({ wurf: 1 }, 8); assert.equal(S.aus, 'gefunden');
  const Z = F.werkNeu(FL.zylinder, 5), folge = []; let alt = null; for (let i = 0; i < 900; i++) { F.werkTick(Z, {}, .02); if (Z.blitz && Z.blitz !== alt) folge.push((alt = Z.blitz).i); } for (let i = 1; i < folge.length; i++) assert.equal((folge[i] - folge[i - 1] + 7) % 7, 2, 'es zündet jeder zweite'); assert.equal(new Set(folge).size, 7);
  const D = F.werkNeu(FL.draehte, 4, { stn: 'rumpler' }), v = [...D.s]; F.werkTick(D, { waehl: 1 }, .05); F.werkTick(D, { dreh: .05 }, .05); assert.ok(Math.abs(D.s[1] - v[1] - .05) < 1e-9 && D.s[0] < v[0] && D.s[2] < v[2] && D.s[3] === v[3]);
});
