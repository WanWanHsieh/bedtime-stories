const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadApp } = require('./harness');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const LUNA = '#luna-lost-star';

// Pretends both 3D files are already loaded; show() does what the test says.
function open3d(show, hash = LUNA) {
  const app = loadApp({ hash, storage: { view3d: '1' } });
  app.run('THREE = {}; Art3D = {}; calls = []; lost = null; Art3D.has = () => true;');
  app.run(`Art3D.show = (box, id, page, label, onLost) => { calls.push(id + '/' + page); lost = onLost; (${show})(); };`);
  app.run("art3d = 'ready'; redrawArt();");
  return app;
}
const is3d = (app) => app.$('art').classList.contains('is3d');

test('only stories with 3D scenes show the switch, and flat is the default', () => {
  const luna = loadApp({ hash: LUNA });
  assert.strictEqual(luna.$('view3d').hidden, false);
  assert.strictEqual(is3d(luna), false);
  assert.match(luna.$('art').innerHTML, /<svg/);
  const other = loadApp({ hash: `#${luna.run('STORIES.find((s) => !STORIES_3D.includes(s.id) && !s.release).id')}` });
  assert.strictEqual(other.$('view3d').hidden, true);
});

test('the choice is saved and used on every page', () => {
  const app = open3d('() => {}');
  assert.strictEqual(is3d(app), true);
  app.run('go(1)');
  assert.deepStrictEqual(app.json('calls'), ['luna-lost-star/0', 'luna-lost-star/1']);
  app.$('view-flat').onclick();
  assert.strictEqual(is3d(app), false);
  assert.strictEqual(app.run("load('view3d')"), '0');
});

test('a device without WebGL falls back to the flat picture', () => {
  const app = open3d("() => { throw new Error('no WebGL'); }");
  assert.strictEqual(is3d(app), false);
  assert.match(app.$('art').innerHTML, /<svg/);
  assert.match(app.$('view3d-tip').textContent, /打不開/);
});

test('losing the 3D picture tries once more, then brings the flat one back', () => {
  const app = open3d('() => {}');
  app.run("$('art').innerHTML = ''; lost()");
  assert.strictEqual(is3d(app), true);
  app.run('lost()');
  assert.strictEqual(is3d(app), false);
  assert.match(app.$('art').innerHTML, /<svg/);
});

test('opening another story after a failure tries 3D again', () => {
  const app = open3d("() => { throw new Error('no WebGL'); }");
  assert.strictEqual(app.run('art3d'), 'failed');
  app.run('go(1)');
  assert.strictEqual(app.json('calls').length, 1, 'not on every page');
  app.run('route()');
  assert.strictEqual(app.json('calls').length, 2);
});

test('a failed download does not count against the story opened meanwhile', async () => {
  const app = loadApp({ hash: LUNA, storage: { view3d: '1' } });
  app.run(`THREE = {}; calls = []; Art3D = { has: (id) => id === 'quiet-game', show: (box, id) => calls.push(id) };
    addScript = () => new Promise((ok, no) => { failNow = no; }); art3d = 'ready'; redrawArt();`);
  assert.strictEqual(app.run('art3d'), 'loading');
  app.run("location.hash = '#quiet-game'; route(); failNow(new Error('offline'))");
  await new Promise((r) => setImmediate(r));
  assert.strictEqual(app.run('art3d'), 'ready');
  // The fake page has no <head>, so the load started by loadApp() fails too and may redraw as well.
  assert.deepStrictEqual([...new Set(app.json('calls'))], ['quiet-game']);
  assert.strictEqual(is3d(app), true);
});

test('every Three.js part used is in the bundle', () => {
  const entry = read('vendor/three-lite.entry.mjs');
  const src = ['art3d.js', ...fs.readdirSync(path.join(root, 'scenes3d')).map((f) => `scenes3d/${f}`)].map(read).join('\n');
  for (const name of new Set([...src.matchAll(/\bT\.([A-Z]\w+)/g)].map((m) => m[1]))) {
    assert.match(entry, new RegExp(`\\b${name}\\b`), `${name} is missing from three-lite.entry.mjs`);
  }
});

// The shelf with both 3D files already loaded.
function shelf3d(show = '() => {}', storage = {}) {
  const app = loadApp({ storage });
  app.run('THREE = {}; Art3D = {}; calls = []; lost = null; Art3D.has = () => true;');
  app.run(`Art3D.show = (box, id, page, label, onLost, options) => { calls.push(id); lost = onLost; fresh = options.fresh; (${show})(); }; home3d = ''; showHome();`);
  return app;
}
const solid = (app) => app.$('hero').classList.contains('is3d');

test('the shelf opens with the 3D island, and 平面 is remembered apart from the stories', () => {
  const app = shelf3d();
  assert.strictEqual(solid(app), true);
  assert.deepStrictEqual(app.json('calls'), ['home']);
  app.$('home-flat').onclick();
  assert.strictEqual(solid(app), false);
  assert.strictEqual(app.run("load('home3d')"), '0');
  assert.strictEqual(app.run('want3d'), false);
  assert.strictEqual(solid(shelf3d(undefined, { home3d: '0' })), false);
});

test('a shelf that can not show 3D keeps the drawn picture and tries again next time', () => {
  const app = shelf3d("() => { throw new Error('no WebGL'); }");
  assert.strictEqual(solid(app), false);
  assert.strictEqual(app.$('hero').classList.contains('tall'), false);
  app.run('route()');
  assert.strictEqual(app.json('calls').length, 2);
});

test('losing the island tries once more, then the drawn picture stays; the stories are not touched', () => {
  const app = shelf3d();
  app.run('lost()');
  assert.strictEqual(solid(app), true);
  app.run('lost()');
  assert.strictEqual(solid(app), false);
  assert.strictEqual(app.run('art3d'), '');
});

test('a failed download can be tried again', async () => {
  const app = loadApp();
  app.run(`added = 0; document.createElement = () => ({ remove() {} }); document.head = { append: (s) => { added++; last3d = s; } };
    bad = addScript('y.js').catch(() => 'failed'); last3d.onerror();`);
  assert.strictEqual(await app.run('bad'), 'failed');
  app.run("good = addScript('y.js'); last3d.onload();");
  await app.run('good');
  assert.strictEqual(app.run('added'), 2);
});

test('switching to 平面 while the island loads keeps the drawn picture', async () => {
  const app = shelf3d();
  app.run("Art3D.has = () => false; calls = []; home3d = ''; get3d = () => new Promise((ok) => { ready = ok; }); showHome();");
  assert.strictEqual(app.run('home3d'), 'loading');
  assert.strictEqual(solid(app), false);
  app.$('home-flat').onclick();
  app.run('Art3D.has = () => true; ready();');
  await new Promise((r) => setImmediate(r));
  assert.strictEqual(solid(app), false);
  assert.deepStrictEqual(app.json('calls'), []);
  app.$('home-solid').onclick();
  assert.strictEqual(solid(app), true);
});

test('the shelf and a story asking for the same file share one download', async () => {
  const app = loadApp({ hash: LUNA });
  app.run(`added = 0; document.createElement = () => ({}); document.head = { append: (s) => { added++; last3d = s; } };`);
  app.run("one = addScript('x.js'); two = addScript('x.js'); last3d.onload();");
  await app.run('Promise.all([one, two])');
  assert.strictEqual(app.run('added'), 1);
});

test('STORIES_3D and scenes3d/ list the same stories', () => {
  const files = fs.readdirSync(path.join(root, 'scenes3d')).map((f) => f.replace(/\.js$/, '')).filter((f) => f !== 'home'); // home.js is the shelf's island
  assert.deepStrictEqual(loadApp().json('STORIES_3D').sort(), files.sort());
});

// Runs the real scenes with the real Three.js; only the drawing itself needs a browser.
test('each 3D story has one working scene per page', () => {
  const pen = new Proxy({}, { get: (_, k) => (/Gradient$/.test(k) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
  const ctx = vm.createContext({ console, performance, document: { createElement: () => ({ getContext: () => pen }) } });
  ctx.window = ctx;
  for (const f of ['vendor/three-lite.js', 'art3d.js']) vm.runInContext(read(f), ctx, { filename: f });
  const app = loadApp();
  for (const id of [...app.json('STORIES_3D'), 'home']) {
    vm.runInContext(read(`scenes3d/${id}.js`), ctx, { filename: id });
    const pages = id === 'home' ? 1 : app.run(`STORIES.find((s) => s.id === '${id}').pages.length`);
    assert.strictEqual(vm.runInContext(`Art3D.pages('${id}').length`, ctx), pages, id);
    const bad = vm.runInContext(`Art3D.pages('${id}').flatMap((make, i) => {
      const g = new THREE.Group(), page = make(g), bad = [];
      for (let t = 0; t < 22; t += 0.4) {
        page.update(t, false);
        if (t > 3 && t < 3.5) for (const tap of Object.values(page.on)) tap(t);
      }
      g.traverse((o) => { if (![...o.position.toArray(), ...o.scale.toArray(), o.rotation.x, o.rotation.y, o.rotation.z].every(Number.isFinite)) bad.push('page ' + (i + 1)); });
      // With reduced motion the page is drawn at t = 20 again and again: nothing may creep away.
      const still = new THREE.Group(), calm = make(still);
      const look = () => { const all = []; still.traverse((o) => all.push(...o.position.toArray(), ...o.scale.toArray(), o.rotation.x, o.rotation.y, o.rotation.z)); return all.join(); };
      for (let n = 0; n < 3; n++) calm.update(20, true);
      const before = look();
      for (let n = 0; n < 20; n++) calm.update(20, true);
      if (look() !== before) bad.push('moves while still: page ' + (i + 1));
      return bad;
    }).join()`, ctx);
    assert.strictEqual(bad, '', id);
  }
});
