// Renders illustrations to a PNG contact sheet with headless Edge, for checking art.
//   node preview.js <out.png> [story-id | parts]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const [out, which = 'parts'] = process.argv.slice(2);
if (!out) throw new Error('usage: node preview.js <out.png> [story-id | parts]');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((f) => f !== 'app.js');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(files.map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n') + '\n;this.S = STORIES;', ctx);

let tiles;
if (which === 'parts') {
  tiles = vm.runInContext(`[
    scene(ground(250) + bear(70, 262) + bunny(150, 262) + cat(220, 262) + mouse(280, 262) + turtle(350, 262), { seed: 2 }),
    scene(ground(250) + duck(60, 262) + hedgehog(140, 262) + sheep(220, 262) + fox(310, 262, 0.9) + owl(370, 262, 0.8), { seed: 3 }),
    scene(sea(200, 4) + whale(150, 230, 1.2) + boat(310, 230) + cloud(90, 70, 1, { face: true }), { seed: 4, showMoon: false }) ,
    scene(moonFace(200, 90, 40) + ground(240) + house(90, 255) + flower(200, 262) + mushroom(240, 262) + honeyPot(290, 262) + teacup(350, 262, 0.8) + fireflies(5, 6), { seed: 5, showMoon: false }),
    scene(snow(6) + ground(250, '#dfe7f5') + snowman(120, 262) + bed(270, 262), { seed: 6 }),
    scene(ground(250) + bear(80, 262, 1, { eyes: 'closed' }) + bunny(170, 262, 1, { eyes: 'closed', flip: true }) + cat(250, 262, 1, { eyes: 'closed' }) + whale(340, 262, 0.6, { eyes: 'closed', spout: false }), { seed: 7 }),
  ]`, ctx);
} else if (which === 'skies') {
  tiles = vm.runInContext(`['night', 'day', 'dusk', 'indoor', 'underwater', 'snow'].map((sky, k) =>
    scene((sky === 'indoor' || sky === 'underwater' ? '' : ground(250, sky === 'snow' ? '#f4f7ff' : C.grass)) +
      (sky === 'underwater' ? whale(200, 200, 1, { spout: false }) : person(200, 262, 1, { hood: C.red, top: '#f4ecd8' })),
      { seed: 20 + k, sky }))`, ctx);
} else if (which === 'people') {
  tiles = vm.runInContext(`[
    scene(ground(250) + person(50, 262, 1, { hood: C.red, hair: C.hairBrown, top: '#f4ecd8', arms: 'out' }) + person(120, 262, 1, { adult: true, hair: C.hairGray, hairStyle: 'bun', glasses: true, top: '#9a7fc4' }) + person(190, 262, 1, { adult: true, hat: 'hunter', beard: '#6a4a32', dress: false, top: '#5a7a4a', legs: '#5a4a3a' }) + person(260, 262, 1, { hat: 'crown', hairStyle: 'long', hair: C.hairGold, top: '#f4a7c2' }) + person(330, 262, 1, { adult: true, hat: 'crown', dress: false, top: '#7c8fd1', arms: 'up' }), { seed: 8 }),
    scene(sea(220, 3) + rock(110, 250) + person(110, 238, 1, { tail: '#3fb8a8', hairStyle: 'long', hair: C.red, top: '#c48fe8', dress: false }) + person(220, 262, 0.7, { hat: 'cap', hatColor: C.red, dress: false, top: '#5a9a5a' }) + person(270, 262, 1, { adult: true, hat: 'pointy', hatColor: '#6a4a9a', hair: C.hairGray, hairStyle: 'long', top: '#6a4a9a' }) + person(340, 262, 1, { hairStyle: 'braids', hair: C.hairGold, top: '#e85d75' }), { seed: 9, showMoon: false }),
    scene(ground(250) + wolf(90, 262) + pig(190, 262) + lion(300, 262), { seed: 10 }),
    scene(sea(230, 5) + swan(80, 240) + duck(150, 240, 1, { feather: '#9aa0ac' }) + ground(250).replace('${'$'}', '') + donkey(240, 262) + dog(320, 262) + rooster(370, 262) + bunny(30, 300, 0.8, { fur: '#c9a27e' }), { seed: 11 }),
    scene(ground(260) + castle(120, 272, 0.9) + candyHouse(300, 272), { seed: 12 }),
    scene(ground(260) + cottage(70, 272, 0.8, { material: 'straw' }) + cottage(200, 272, 0.8, { material: 'sticks' }) + cottage(330, 272, 0.8, { material: 'bricks' }), { seed: 13 }),
    scene(ground(260) + bowl(60, 270, 1.2, '#7c8fd1') + bowl(110, 270, 0.9, '#e58fa3') + bowl(150, 270, 0.7, '#8fd18f') + chair(210, 272, 1.2) + chair(260, 272, 0.9, '#c48fe8') + chair(300, 272, 0.7, '#5dc1e8') + shoe(350, 270) + shoe(375, 270, 1, '#7c8fd1'), { seed: 14 }),
    scene(ground(260) + mattresses(200, 272, 1, 9) + person(200, 272 - 14 - 81, 0.8, { hat: 'crown', hairStyle: 'long', hair: C.hairBlack, top: '#f4a7c2' }) + '<circle cx="200" cy="244" r="3" fill="#6ab04c"/>', { seed: 15 }),
  ]`, ctx);
} else {
  const s = ctx.S.find((x) => x.id === which);
  if (!s) throw new Error(`no story "${which}"; ids: ${ctx.S.map((x) => x.id).join(', ')}`);
  tiles = [s.cover, ...s.pages.map((p) => p.art)];
}

const tmp = path.join(path.dirname(path.resolve(out)), `preview-${process.pid}.html`);
fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#111;display:grid;grid-template-columns:1fr 1fr;gap:6px;width:900px">${tiles.map((t, i) => `<div style="position:relative">${t}<b style="position:absolute;left:6px;top:4px;color:#fff;font:14px sans-serif">${which === 'parts' ? i : i === 0 ? 'cover' : 'p' + i}</b></div>`).join('')}</body>`);
const rows = Math.ceil(tiles.length / 2);
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
execFileSync(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=900,${rows * 340}`, `--screenshot=${path.resolve(out)}`, 'file:///' + tmp.replace(/\\/g, '/')], { stdio: 'ignore' });
fs.unlinkSync(tmp);
console.log('wrote', out);
