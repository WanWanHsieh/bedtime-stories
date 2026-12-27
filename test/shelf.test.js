const test = require('node:test');
const assert = require('node:assert');
const { loadApp, click } = require('./harness');
const { story } = require('./fixtures');

const fixture = {
  stories: [
    story('t-star', { category: 'stars' }),
    story('t-friend', { category: 'friends' }),
    story('t-later', { category: 'folk', release: '2027-01-01' }),
  ],
};
const shown = (app) => [...app.$('books').innerHTML.matchAll(/data-id="([^"]+)"/g)].map((m) => m[1]);

test('tapping a category shows only its stories and remembers the choice', () => {
  const app = loadApp({ fixture });
  assert.deepStrictEqual(shown(app), ['t-star', 't-friend']);
  click(app.$('cats'), { is: '.chip', data: { cat: 'stars' } });
  assert.deepStrictEqual(shown(app), ['t-star']);
  assert.deepStrictEqual(shown(loadApp({ fixture, storage: { cat: 'stars' } })), ['t-star']);
});

test('the 3D shelf lists the released 3D stories and opens them in 3D', () => {
  const app = loadApp();
  const ready = app.json('STORIES_3D.filter((id) => available().some((s) => s.id === id))');
  click(app.$('cats'), { is: '.chip', data: { cat: 'solid' } });
  assert.deepStrictEqual(shown(app), ready.reverse());
  assert.strictEqual(app.run('want3d'), false);
  click(app.$('books'), { is: '.book', data: { id: ready[0] } });
  assert.strictEqual(app.run('want3d'), true);
});

test('a book from another shelf leaves the picture choice alone, and 全部 has no 3D section', () => {
  const app = loadApp();
  assert.match(app.$('cats').innerHTML, /data-cat="solid"/);
  assert.doesNotMatch(app.$('books').innerHTML, /立體故事/);
  click(app.$('books'), { is: '.book', data: { id: 'luna-lost-star' } });
  assert.strictEqual(app.run('want3d'), false);
});

test('a category with nothing released yet has no spine', () => {
  const app = loadApp({ fixture });
  assert.doesNotMatch(app.$('cats').innerHTML, /data-cat="folk"/);
});

test('a remembered category that is empty or unknown falls back to all', () => {
  for (const cat of ['folk', 'no-such-category']) {
    assert.deepStrictEqual(shown(loadApp({ fixture, storage: { cat } })), ['t-star', 't-friend'], cat);
  }
});

test('real story data: the categories together list every released story exactly once', () => {
  const app = loadApp();
  const all = app.json('available().map((s) => s.id)').sort();
  const listed = app.json('CATEGORIES.map((c) => c.id)').flatMap((cat) => {
    click(app.$('cats'), { is: '.chip', data: { cat } });
    const books = app.$('books').innerHTML.split('<section').slice(1);
    return books.length === 1 ? [...books[0].matchAll(/data-id="([^"]+)"/g)].map((m) => m[1]) : [];
  });
  assert.deepStrictEqual(listed.sort(), all);
});
