/* Lässt den Probepiloten auf allen Kernen nebeneinander fliegen. Dieselben Flüge, dieselben Saaten, nur schneller.
     const erg = await alleFliegen([['allein', 'ruhig', 31], …])   ergibt je Aufgabe { id, n, saat, aus, t, ok } in derselben Reihenfolge */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
export function alleFliegen(aufgaben, kerne = Math.min(4, availableParallelism())) {
  const erg = []; let i = 0, offen = 0;
  return new Promise((ja, nein) => { if (!aufgaben.length) return ja(erg); for (let k = 0; k < Math.min(kerne, aufgaben.length); k++) { const w = new Worker(fileURLToPath(import.meta.url), { workerData: 'pilot' }), gib = () => { if (i < aufgaben.length) { offen++; w.postMessage([i, ...aufgaben[i++]]); } else w.terminate(); }; w.on('message', ([nr, r]) => { if (nr >= 0) { erg[nr] = r; offen--; } gib(); if (!offen && i >= aufgaben.length) ja(erg); }).on('error', nein); } });
}
if (!isMainThread) {
  const { flieg, WEGE, HAND } = await import('./probepilot.mjs');
  parentPort.on('message', ([nr, id, n, saat]) => { const w = { ...WEGE, ...HAND }[id][n], r = flieg(id, w, saat); parentPort.postMessage([nr, { id, n, saat, aus: r.aus, t: r.t, M: r.M, wo: `${r.S.p?.bruchart || '-'}@${r.S.p?.x | 0},${r.S.p?.y | 0}`, ok: w.soll.includes(r.aus) && (w.w || []).every(f => r.S.w[f]) }]); });
  parentPort.postMessage([-1]);
}
