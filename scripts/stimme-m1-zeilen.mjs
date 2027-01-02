// Sammelt alle gesprochenen Zeilen von Mission 1 (Briefing, Funk, Nachbesprechung)
// und schreibt sie als JSON. Wird von scripts/stimme-m1.py gelesen.
import { writeFileSync } from 'node:fs';
import { bundleJs } from './build.mjs';

const noop = () => {};
const ctx = new Proxy({}, {
  get: (_, k) => k === 'createLinearGradient' || k === 'createRadialGradient'
    ? () => ({ addColorStop: noop })
    : k === 'measureText' ? () => ({ width: 10 }) : noop,
  set: () => true,
});
const el = () => ({ width: 480, height: 800, getContext: () => ctx, style: {}, addEventListener: noop,
  setPointerCapture: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 480, height: 800 }) });
const env = {
  window: {}, devicePixelRatio: 1, innerWidth: 480, innerHeight: 800,
  addEventListener: noop, requestAnimationFrame: noop,
  localStorage: { getItem: () => null, setItem: noop },
  document: { getElementById: el, createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) },
};
env.window = env;
const g = new Function(...Object.keys(env), bundleJs() + '\nreturn { SCENES, LEVELS, mComp, CH };')(...Object.values(env));

const zeilen = [];
const add = (wer, text, art) => {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (!t) return;
  zeilen.push({ wer, text: t, art });
};

for (const id of ['m1_vor', 'm1_nach']) {
  let brief = 0; // 1 = Akanes Brief, 2 = Rens Brief
  for (const o of g.mComp(id).ops) {
    if (o.k === 'pan') brief = o.toks[0] === 'brief' ? (id === 'm1_vor' ? 1 : 2) : 0;
    if (o.k === 'page') brief = 0;
    if (o.k === 'say' && o.ty === 'narr') add(brief === 1 ? 'akane' : brief === 2 ? 'ren' : 'narrator', o.t, brief ? 'brief' : 'narr');
    else if (o.k === 'say' && o.w) add(o.w, o.t, o.ty === 'denkt' ? 'denkt' : o.ty === 'ruft' ? 'ruft' : 'szene');
  }
}

const L = g.LEVELS.find(x => x.id === 'm1');
add('narrator', `${L.name}. ${L.date}. ${L.place}. ${L.obj}`, 'karte');
add('narrator', L.note, 'bericht');

for (const s of L.script) if (s.say) add(s.say, s.s, 'funk');

const sag = L.oel.sag;
add('mori', sag.mori1, 'funk');
add('tani', sag.tani, 'funk');
add('okada', sag.okada, 'funk');
add('funk', sag.andere, 'funk');
add('koji', sag.brand, 'funk');
add('koji', sag.wasser, 'funk');
add('ren', sag.leute, 'funk');
add('koji', sag.weg, 'funk');
add('mori', sag.abe1, 'funk');
add('mori', sag.abe2, 'funk');
for (const a of sag.antwort) add('ren', a, 'funk');

const namen = L.allies.filter(a => a.mann);
for (let n = 1; n <= namen.length; n++) {
  for (const a of namen) add('ren', `${a.name} und ${a.mann}. ${sag.zahl[n - 1]}`, 'funk');
}

for (const s of [
  'Der taucht weg. Dem komm ich nicht nach.',
  'Einer hinter dir, Ren! Ich hab ihn.',
  'Halt still, ich nehm ihn dir ab.',
  'Da hängt einer an unseren Jungs. Ich geh hin.',
  'Ich bleib beim Nachzügler. Keiner kommt an ihn ran.',
  'Ich geh an die Bomber, da hängt einer dran.',
  'Einer sitzt mir im Nacken! Ich zieh ihn vor deine Nase, Ren!',
  'Meine Trommeln sind fast leer, Ren.',
  'Ich bin leer. Ich bleib an dir dran.',
  'Der brennt.',
  'Einer weniger.',
  'Sie scheren über Kreuz! Der Zweite kommt auf dich zu, Ren.',
]) add('koji', s, 'funk');

const seen = new Set();
const uniq = [];
for (const z of zeilen) {
  const k = z.wer + '|' + z.art + '|' + z.text;
  if (seen.has(k)) continue;
  seen.add(k);
  uniq.push(z);
}

writeFileSync(process.argv[2] || '/tmp/m1-zeilen.json', JSON.stringify(uniq, null, 2));
console.log(uniq.length + ' Zeilen');
