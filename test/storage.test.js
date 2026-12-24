const test = require('node:test');
const assert = require('node:assert');
const { loadApp, click } = require('./harness');
const { basic, learnedEntry } = require('./fixtures');

const KEYS = ['heard', 'shiny', 'warmed', 'learned', 'streak', 'homeDone', 'homeDays', 'recent', 'minis', 'gifts', 'last', 'cat', 'rate', 'lang', 'night', 'precise', 'estimated'];
const STORY = 'STORIES[0]';

test('load() and save() survive a browser that blocks storage', () => {
  const app = loadApp({ blocked: true, fixture: basic() });
  assert.strictEqual(app.run("load('anything', 'fallback')"), 'fallback');
  assert.doesNotThrow(() => app.run("save('anything', '1'); markHeard(STORIES[0], 0, 'en'); learnWord('apple', STORIES[0])"));
  assert.strictEqual(app.$('shelf').hidden, false);
});

test('unreadable text in every saved key still opens the page with a clean record', () => {
  const storage = Object.fromEntries(KEYS.map((k) => [k, '{not json']));
  const app = loadApp({ storage, fixture: basic() });
  assert.strictEqual(app.$('shelf').hidden, false);
  assert.deepStrictEqual(app.json('[heard, shiny, warmed, learned, streak, recent, minis, gifts]'),
    [{}, [], [], {}, { days: 0, last: '' }, [], [], {}]);
  assert.strictEqual(app.$('rate').value, '0.65', 'unknown setting values are ignored');
});

test('saved "null" is treated as nothing saved', () => {
  const storage = Object.fromEntries(KEYS.map((k) => [k, 'null']));
  assert.doesNotThrow(() => loadApp({ storage, fixture: basic(), hash: '#t-one' }));
});

test('pages heard are saved and read back after reopening', () => {
  const app = loadApp({ fixture: basic() });
  app.run(`markHeard(${STORY}, 0, 'en'); markHeard(${STORY}, 0, 'en')`);
  assert.deepStrictEqual(app.saved('heard'), { 't-one': { en: [0] } });
  assert.strictEqual(app.run(`partHeard(${STORY})`), 1);

  const again = loadApp({ fixture: basic(), storage: { heard: JSON.stringify(app.saved('heard')) } });
  again.run(`markHeard(${STORY}, 1, 'en')`);
  assert.deepStrictEqual(again.json(`stickerState(${STORY})`), { en: true, zh: false, full: false, level: 1 });
  again.run(`markHeard(${STORY}, 0, 'both'); markHeard(${STORY}, 1, 'zhen')`);
  assert.strictEqual(again.json(`stickerState(${STORY})`).full, true);
});

test('page numbers the story no longer has do not count', () => {
  const app = loadApp({ fixture: basic(), storage: { heard: JSON.stringify({ 't-one': { en: [0, 7] } }) } });
  assert.strictEqual(app.json(`stickerState(${STORY})`).en, false);
  assert.strictEqual(app.run(`partHeard(${STORY})`), 1);
});

test('a learned word is saved once, due the next day, across a year end', () => {
  const app = loadApp({ now: [2026, 12, 31, 23, 50], fixture: basic() });
  app.run(`learnWord('apple', ${STORY})`);
  assert.deepStrictEqual(app.saved('learned'), { apple: learnedEntry('2027-01-01') });
  app.setNow([2027, 1, 5, 12]);
  app.run(`learnWord('apple', ${STORY})`);
  assert.strictEqual(app.saved('learned').apple.due, '2027-01-01', 'learning it again does not reset it');
});

test('saved words from a story that no longer exists are ignored', () => {
  const learned = { apple: learnedEntry('2026-12-01', 0, 'gone') };
  const app = loadApp({ fixture: basic(), storage: { learned: JSON.stringify(learned) } });
  assert.deepStrictEqual(app.json('[chestWords(), dueWords()]'), [[], []]);
});

test('the place in a half-read story is kept; peeking at another story does not erase it', () => {
  const app = loadApp({ fixture: basic({ pages: 3 }), hash: '#t-one', storage: { warmed: '["t-one"]' } });
  assert.strictEqual(app.saved('last'), null);
  app.run('go(1)');
  assert.deepStrictEqual(app.saved('last'), { id: 't-one', page: 1 });
  const back = loadApp({ fixture: basic({ pages: 3 }), storage: { last: JSON.stringify(app.saved('last')) } });
  assert.strictEqual(back.$('continue-btn').hidden, false);
  assert.match(back.$('continue-btn').textContent, /第 2 頁/);
});

// Valid JSON of the wrong shape: the damaged part is dropped and the page still opens.
const WRONG_SHAPE = [
  ['learned', '{"apple":null}', undefined],
  ['warmed', '{}', '#t-one'],
  ['shiny', '{}', '#stickers'],
  ['heard', '{"t-one":{"en":"0"}}', undefined],
];
for (const [key, value, hash] of WRONG_SHAPE) {
  test(`damaged ${key} = ${value} should not break the page`, () => {
    assert.doesNotThrow(() => loadApp({ fixture: basic(), storage: { [key]: value }, hash }));
  });
}

test('every saved key survives every wrong kind of value, on every page', () => {
  for (const value of ['5', 'true', '"text"', '[]', '[null,1,{}]', '{}', '{"t-one":null}', '{"t-one":5}', '{"date":"2026-12-25"}']) {
    for (const hash of [undefined, '#t-one', '#stickers']) {
      const storage = Object.fromEntries(KEYS.map((k) => [k, value]));
      assert.doesNotThrow(() => {
        const app = loadApp({ fixture: basic(), storage, hash });
        app.run(`markHeard(${STORY}, 0, 'both'); learnWord('apple', ${STORY}); dueWords(); giftsToday(); lastRead(); loadPace()`);
      }, `${value} at ${hash}`);
    }
  }
});

test('good records next to a damaged one are kept', () => {
  const good = learnedEntry('2026-12-01');
  const app = loadApp({ fixture: basic(), storage: {
    learned: JSON.stringify({ apple: good, pear: null }),
    heard: '{"t-one":{"en":[0,"1"],"zh":"0"},"t-two":null}',
    shiny: '["t-one",5]',
  } });
  assert.deepStrictEqual(app.json('[learned, heard, shiny]'), [{ apple: good }, { 't-one': { en: [0] } }, ['t-one']]);
});
