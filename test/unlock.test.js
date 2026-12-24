const test = require('node:test');
const assert = require('node:assert');
const { loadApp } = require('./harness');
const { story } = require('./fixtures');

const fixture = {
  stories: [
    story('t-always'),
    story('t-old', { release: '2026-12-17' }),
    story('t-week', { release: '2026-12-18' }),
    story('t-three', { release: '2026-12-21' }),
    story('t-two', { release: '2026-12-22' }),
    story('t-today', { release: '2026-12-24' }),
    story('t-tomorrow', { release: '2026-12-25' }),
  ],
};
const ids = (app) => app.json('available().map((s) => s.id)');
const section = (markup, name) => markup.split('<section').find((s) => s.includes(`>${name}<span>`)) || '';

test('a story unlocks on its release day, not the day before', () => {
  const app = loadApp({ fixture, now: [2026, 12, 23, 12] });
  assert.ok(!ids(app).includes('t-today'));
  app.setNow([2026, 12, 24, 12]);
  assert.ok(ids(app).includes('t-today'));
  assert.ok(ids(app).includes('t-always'));
  assert.ok(!ids(app).includes('t-tomorrow'));
});

test('unlocking happens exactly at local midnight', () => {
  const app = loadApp({ fixture, now: [2026, 12, 24, 23, 59, 59] });
  assert.ok(!ids(app).includes('t-tomorrow'));
  app.setNow([2026, 12, 25, 0, 0, 0]);
  assert.ok(ids(app).includes('t-tomorrow'));
});

test("the device's own time zone decides which day it is", () => {
  const before = process.env.TZ;
  const instant = Date.UTC(2026, 11, 23, 16, 30); // 12/24 00:30 in Taipei, 12/23 in Los Angeles
  try {
    for (const [zone, open] of [['Asia/Taipei', true], ['America/Los_Angeles', false], ['UTC', false]]) {
      process.env.TZ = zone;
      const app = loadApp({ fixture });
      app.ctx.clock.ms = instant;
      assert.strictEqual(ids(app).includes('t-today'), open, zone);
    }
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test('?preview=all shows unreleased stories; other values do not', () => {
  assert.ok(ids(loadApp({ fixture, search: '?preview=all' })).includes('t-tomorrow'));
  assert.ok(!ids(loadApp({ fixture, search: '?preview=1' })).includes('t-tomorrow'));
});

test('an unreleased story cannot be opened by its address', () => {
  const locked = loadApp({ fixture, hash: '#t-tomorrow' });
  assert.strictEqual(locked.$('reader').hidden, true);
  assert.strictEqual(locked.$('shelf').hidden, false);
  const open = loadApp({ fixture, hash: '#t-today' });
  assert.strictEqual(open.$('reader').hidden, false);
  assert.strictEqual(open.$('r-title').textContent, 'Title t-today');
});

test('NEW badge lasts 3 days and the latest row 7 days', () => {
  const app = loadApp({ fixture });
  const latest = section(app.$('books').innerHTML, '最新故事');
  assert.match(latest, /data-id="t-week"/);
  assert.doesNotMatch(latest, /data-id="t-old"/);
  assert.doesNotMatch(latest, /data-id="t-always"/);
  assert.ok(latest.indexOf('t-today') < latest.indexOf('t-week'), 'newest first');
  const isNew = (id) => app.run(`bookHtml(STORIES.find((s) => s.id === '${id}'))`).includes('new-badge');
  assert.strictEqual(isNew('t-two'), true);
  assert.strictEqual(isNew('t-three'), false);
});

test('coming back to the page on a new day refreshes the shelf', () => {
  const app = loadApp({ fixture, now: [2026, 12, 24, 23] });
  assert.doesNotMatch(app.$('books').innerHTML, /t-tomorrow/);
  app.setNow([2026, 12, 25, 7]);
  app.emit('visibilitychange');
  assert.match(app.$('books').innerHTML, /t-tomorrow/);
});

test('real story data: every dated story appears on its date and not earlier', () => {
  const app = loadApp();
  const dates = app.json('[...new Set(STORIES.map((s) => s.release).filter(Boolean))]');
  assert.ok(dates.length > 0);
  for (const date of dates) {
    const [y, m, d] = date.split('-').map(Number);
    const released = app.json(`STORIES.filter((s) => s.release === '${date}').map((s) => s.id)`);
    app.setNow([y, m, d - 1, 23, 59, 59]);
    let open = new Set(ids(app));
    assert.ok(released.every((id) => !open.has(id)), `${date} unlocked early`);
    app.setNow([y, m, d, 0, 0, 0]);
    open = new Set(ids(app));
    assert.ok(released.every((id) => open.has(id)), `${date} did not unlock`);
  }
});
