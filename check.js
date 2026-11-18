// Checks story data: unique ids, every word in DICT, page counts.  node check.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((f) => f !== 'app.js');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(files.map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n') + '\n;this.S = STORIES; this.D = DICT; this.Z = ZHUYIN; this.CATS = CATEGORIES; this.K = STICKERS; this.KW = KEYWORDS; this.H = HOME_WORDS; this.R = ROOMS; this.M = MINIS;', ctx);

let problems = 0;
const ids = new Set();
for (const s of ctx.S) {
  if (ids.has(s.id)) { console.log(`duplicate id: ${s.id}`); problems++; }
  if (!ctx.CATS.some((c) => c.id === s.category)) { console.log(`${s.id}: no category (see categories.js)`); problems++; }
  const k = ctx.K[s.id];
  if (!k) { console.log(`${s.id}: no sticker (add one to stickers.js)`); problems++; }
  else { try { k.art(); } catch (e) { console.log(`${s.id}: sticker drawing fails: ${e.message}`); problems++; } }
  for (const w of Object.keys(s.senses || {})) if (!ctx.D[w]) { console.log(`${s.id}: sense "${w}" missing in DICT`); problems++; }
  const kw = ctx.KW[s.id];
  if (!kw || kw.length !== 5) { console.log(`${s.id}: needs 5 key words in keywords.js`); problems++; }
  for (const w of kw || []) {
    if (!ctx.D[w]) { console.log(`${s.id}: key word "${w}" missing in DICT`); problems++; }
    if (!s.pages.some((p) => new RegExp(`\\b${w}\\b`, 'i').test(p.en))) { console.log(`${s.id}: key word "${w}" not in the story`); problems++; }
  }
  if (s.release !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(s.release)) { console.log(`${s.id}: release must be YYYY-MM-DD`); problems++; }
  ids.add(s.id);
  const missing = new Set();
  s.pages.forEach((p, i) => {
    if (!p.en || !p.zh || !p.art) { console.log(`${s.id} page ${i + 1}: missing en/zh/art`); problems++; }
    const z = ctx.Z[p.zh];
    if (!z || z.split(' ').length !== [...p.zh].length) {
      console.log(`${s.id} page ${i + 1}: 注音 missing or out of date — run: npm run zhuyin`); problems++;
    }
    if (/[“”‘’]/.test(p.en)) { console.log(`${s.id} page ${i + 1}: use straight quotes`); problems++; }
    for (const w of p.en.match(/\S+/g)) {
      const k = w.replace(/[^A-Za-z']/g, '').replace(/^'+|'+$/g, '').toLowerCase();
      if (k && !ctx.D[k]) missing.add(k);
    }
  });
  if (missing.size) { console.log(`${s.id}: missing in DICT: ${[...missing].join(', ')}`); problems++; }
}
for (const h of ctx.H) {
  if (!ctx.D[h.w]) { console.log(`home word "${h.w}" missing in DICT`); problems++; }
  for (const t of [h.zh]) if (!ctx.Z[t]) { console.log(`home word "${h.w}": 注音 missing — run: npm run zhuyin`); problems++; }
}
if (new Set(ctx.H.map((h) => h.w)).size !== ctx.H.length) { console.log('home.js: duplicate word'); problems++; }
for (const r of ctx.R) {
  if (r.story && !ctx.S.some((s) => s.id === r.story && s.pages[r.page])) { console.log(`room ${r.id}: no such story picture`); problems++; }
  for (const w of [...(r.big || []), ...r.items, ...(r.fixed || []).map((f) => f.w)]) if (!ctx.H.some((h) => h.w === w)) { console.log(`room ${r.id}: "${w}" missing in home.js`); problems++; }
  for (const w of r.big || []) if (!r.svg.includes(`data-w="${w}"`)) { console.log(`room ${r.id}: "${w}" not drawn`); problems++; }
}
// Little pictures: at least 3 per story, unique ids and names, each belongs to a real story.
const miniIds = new Set();
const miniNames = new Set();
const miniCount = {};
for (const m of ctx.M) {
  if (miniIds.has(m.id)) { console.log(`mini: duplicate id ${m.id}`); problems++; }
  if (miniNames.has(m.name)) { console.log(`mini ${m.id}: duplicate name ${m.name}`); problems++; }
  if (!ctx.S.some((s) => s.id === m.story)) { console.log(`mini ${m.id}: no such story ${m.story}`); problems++; }
  miniIds.add(m.id);
  miniNames.add(m.name);
  miniCount[m.story] = (miniCount[m.story] || 0) + 1;
}
for (const s of ctx.S) if ((miniCount[s.id] || 0) < 3) { console.log(`${s.id}: needs at least 3 minis in minis.js (has ${miniCount[s.id] || 0})`); problems++; }
for (const [w, [, zh]] of Object.entries(ctx.D)) {
  const z = ctx.Z[zh];
  if (/\p{Script=Han}/u.test(zh) && (!z || z.split(' ').length !== [...zh].length)) {
    console.log(`word card "${w}": 注音 missing or out of date — run: npm run zhuyin`); problems++;
  }
}
console.log(`${ctx.S.length} stories, ${Object.keys(ctx.D).length} words, ${problems} problem(s)`);
process.exitCode = problems ? 1 : 0;
