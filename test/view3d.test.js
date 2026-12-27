const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { loadApp } = require('./harness');

const root = path.join(__dirname, '..');
const LUNA = '#luna-lost-star';

// Pretends both 3D files are already loaded; show() does what the test says.
function open3d(show, hash = LUNA) {
  const app = loadApp({ hash, storage: { view3d: '1' } });
  app.run('THREE = {}; Art3D = {}; calls = []; lost = null;');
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

test('each 3D story has one scene per page and every Three.js part used is in the bundle', () => {
  const src = fs.readFileSync(path.join(root, 'art3d.js'), 'utf8');
  const entry = fs.readFileSync(path.join(root, 'vendor/three-lite.entry.mjs'), 'utf8');
  for (const name of new Set([...src.matchAll(/\bT\.([A-Z]\w+)/g)].map((m) => m[1]))) {
    assert.match(entry, new RegExp(`\\b${name}\\b`), `${name} is missing from three-lite.entry.mjs`);
  }
  const app = loadApp();
  for (const id of app.json('STORIES_3D')) {
    assert.ok(src.includes(`'${id}'`), id);
  }
  const scenes = src.slice(src.indexOf('const luna = ['), src.indexOf('const BOOKS')).match(/^ {4}\(g\) => \{/gm).length;
  assert.strictEqual(scenes, app.run("STORIES.find((s) => s.id === 'luna-lost-star').pages.length"));
});
