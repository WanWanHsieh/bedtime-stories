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
