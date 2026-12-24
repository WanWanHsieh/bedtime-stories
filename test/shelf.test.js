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
