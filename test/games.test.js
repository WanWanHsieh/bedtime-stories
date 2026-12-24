const test = require('node:test');
const assert = require('node:assert');
const { loadApp, click, plain } = require('./harness');
const { WORDS, basic, learnedEntry } = require('./fixtures');

const KEY = WORDS.slice(0, 5);
const TODAY = '2026-12-24';
// An app whose word chest already holds these words.
function withChest(words = WORDS, { due = TODAY, stage = 0, storage = {}, ...options } = {}) {
  const learned = Object.fromEntries(words.map((w) => [w, learnedEntry(due, stage)]));
  return loadApp({ fixture: basic(), storage: { learned: JSON.stringify(learned), ...storage }, ...options });
}
const answer = (app, box, opt) => click(app.$(box), { data: { opt } });
const press = (app, box, data) => click(app.$(box), { data });

// ---------- Warm-up quiz ----------
test('warm-up asks each key word once, with 3 different choices including the answer', () => {
  const app = loadApp({ fixture: basic(), hash: '#t-one' });
  const quiz = app.json('warm.quiz');
  assert.deepStrictEqual(quiz.map((q) => q.word).sort(), [...KEY].sort());
  for (const q of quiz) {
    assert.strictEqual(new Set(q.options).size, 3);
    assert.ok(q.options.includes(q.word));
    assert.ok(q.options.every((o) => KEY.includes(o)));
  }
});

test('warm-up counts only first-try answers and then puts the words in the chest', () => {
  const app = loadApp({ fixture: basic(), hash: '#t-one' });
  app.run('warm.step = WORDS + 1; renderWarm()');
  app.json('warm.quiz').forEach((q, i) => {
    if (i === 0) {
      answer(app, 'warm-body', q.options.find((o) => o !== q.word));
      assert.strictEqual(app.run('warm.step'), 6, 'a wrong pick stays on the question');
    }
    answer(app, 'warm-body', q.word);
    app.flush();
  });
  assert.strictEqual(app.run('warm.firstTry'), 4);
  assert.match(app.$('warm-body').innerHTML, /第一次就答對 4 \/ 5 題/);
  assert.deepStrictEqual(Object.keys(app.saved('learned')).sort(), [...KEY].sort());
});

// ---------- Treasure hunt ----------
test('finding all five treasures makes the sticker shiny; tapping twice counts once', () => {
  const app = loadApp({ fixture: basic(), hash: '#t-one', storage: { warmed: '["t-one"]' } });
  const tap = (w) => click(app.$('en'), { is: '.w', classes: ['w', 'treasure'], text: `${w.toUpperCase()},` });
  tap(KEY[0]);
  tap(KEY[0]);
  assert.strictEqual(app.run('state.found.size'), 1);
  assert.strictEqual(app.saved('shiny'), null);
  KEY.slice(1).forEach(tap);
  app.flush();
  assert.deepStrictEqual(app.saved('shiny'), ['t-one']);
  assert.match(app.$('treasure-n').textContent, /5 \/ 5/);
});

// ---------- Daily review ----------
test('review takes only words due today or earlier, not mastered, at most five', () => {
  const learned = {
    apple: learnedEntry('2026-12-25'), bread: learnedEntry(TODAY), chair: learnedEntry('2026-12-01', 3),
    drum: learnedEntry('2026-12-23'), egg: learnedEntry('2026-12-20', 2),
  };
  const app = loadApp({ fixture: basic(), storage: { learned: JSON.stringify(learned) } });
  assert.deepStrictEqual(app.json('dueWords()'), ['egg', 'drum', 'bread']);
  assert.strictEqual(withChest().json('dueWords()').length, 5);
});

test('a first-try answer moves to the 3-day then 7-day gap and finally masters the word', () => {
  for (const [stage, due] of [[0, '2026-12-27'], [1, '2026-12-31']]) {
    const app = withChest(['apple'], { stage });
    app.run('openReview()');
    answer(app, 'review-body', 'apple');
    assert.deepStrictEqual(app.saved('learned').apple, learnedEntry(due, stage + 1));
  }
  const last = withChest(['apple'], { stage: 2 });
  last.run('openReview()');
  answer(last, 'review-body', 'apple');
  assert.strictEqual(last.saved('learned').apple.stage, 3);
  assert.deepStrictEqual(last.json('dueWords()'), []);
});

test('a missed word keeps its stage and comes back tomorrow', () => {
  const app = withChest(['apple'], { stage: 1 });
  app.run('openReview()');
  const [q] = app.json('review.list');
  assert.strictEqual(new Set(q.options).size, 3);
  answer(app, 'review-body', q.options.find((o) => o !== 'apple'));
  answer(app, 'review-body', 'apple');
  assert.deepStrictEqual(app.saved('learned').apple, learnedEntry('2026-12-25', 1));
  assert.strictEqual(app.run('review.right'), 0);
});

test('the streak grows after yesterday and restarts after a missed day', () => {
  for (const [last, days] of [['2026-12-23', 5], ['2026-12-22', 1]]) {
    const app = withChest(['apple', 'bread'], { storage: { streak: JSON.stringify({ days: 4, last }) } });
    app.run('openReview()');
    const list = app.json('review.list');
    answer(app, 'review-body', list[0].word);
    assert.strictEqual(app.saved('streak').last, last, 'not counted before the last question');
    app.flush();
    answer(app, 'review-body', list[1].word);
    assert.deepStrictEqual(app.saved('streak'), { days, last: TODAY });
  }
});

// ---------- Listen and pick ----------
test('listen game needs three words', () => {
  const app = withChest(['apple', 'bread']);
  app.run('openListen()');
  assert.strictEqual(app.$('listen').hidden, true);
});

test('listen game: 5 questions with 3 choices; a wrong pick is not scored and nothing is lost', () => {
  const app = withChest();
  app.run('openListen()');
  const before = app.saved('learned');
  const list = app.json('listen.list');
  assert.strictEqual(list.length, 5);
  assert.strictEqual(new Set(list.map((q) => q.w)).size, 5);
  for (const q of list) assert.ok(new Set(q.options).size === 3 && q.options.includes(q.w));
  list.forEach((q, i) => {
    if (i === 0) answer(app, 'listen-body', q.options.find((o) => o !== q.w));
    answer(app, 'listen-body', q.w);
    press(app, 'listen-body', { next: '' });
  });
  assert.strictEqual(app.run('listen.right'), 4);
  assert.match(app.$('listen-body').innerHTML, /第一次就選對 4 \/ 5/);
  assert.deepStrictEqual(app.saved('learned'), before);
});

// ---------- Spelling ----------
// Tap the letter tiles of the current word in the right order.
function spellWord(app) {
  const w = app.run('spell.list[spell.i]');
  for (const ch of w) {
    const k = app.run(`spell.tiles.findIndex((t) => !t.used && t.ch === '${ch}')`);
    press(app, 'spell-body', { tile: String(k) });
  }
}

test('spelling: letters are scrambled; only words spelled without help or mistakes score', () => {
  const app = withChest(['apple', 'bread', 'chair']);
  app.run('openSpell()');
  for (let i = 0; i < 3; i++) {
    const w = app.run('spell.list[spell.i]');
    const letters = app.json('spell.tiles.map((t) => t.ch)');
    assert.notStrictEqual(letters.join(''), w);
    assert.deepStrictEqual([...letters].sort(), [...w].sort());
    if (i === 1) {
      // take one hint, then finish the rest
      press(app, 'spell-body', { hint: '' });
      for (const ch of w.slice(1)) {
        const k = app.run(`spell.tiles.findIndex((t) => !t.used && t.ch === '${ch}')`);
        press(app, 'spell-body', { tile: String(k) });
      }
    } else if (i === 2) {
      // fill it wrongly first, wait for the wrong letters to come back, then do it properly
      const wrong = app.json('spell.tiles.map((t, k) => k)');
      wrong.forEach((k) => press(app, 'spell-body', { tile: String(k) }));
      app.flush();
      while (app.run('spell.filled.length')) press(app, 'spell-body', { slot: '0' });
      spellWord(app);
    } else spellWord(app);
    app.flush();
  }
  assert.strictEqual(app.run('spell.right'), 1);
  assert.match(app.$('spell-body').innerHTML, /一次就拼對 1 \/ 3 個字/);
});

// ---------- Memory match ----------
test('match game: at most 6 pairs, a match stays up and a miss turns back', () => {
  const app = withChest();
  app.run('openMatch()');
  const cards = app.json('match.cards.map((c) => ({ w: c.w, side: c.side, zh: c.zh }))');
  assert.strictEqual(cards.length, 12);
  assert.strictEqual(new Set(cards.filter((c) => c.side === 'zh').map((c) => c.zh)).size, 6);
  const at = (w, side) => String(cards.findIndex((c) => c.w === w && c.side === side));
  const [a, b] = [...new Set(cards.map((c) => c.w))];
  press(app, 'match-body', { i: at(a, 'en') });
  press(app, 'match-body', { i: at(b, 'zh') });
  app.flush();
  assert.deepStrictEqual(app.json('[match.open, match.flips, match.cards.filter((c) => c.done).length]'), [[], 1, 0]);
  press(app, 'match-body', { i: at(a, 'en') });
  press(app, 'match-body', { i: at(a, 'zh') });
  assert.strictEqual(app.run('match.cards.filter((c) => c.done).length'), 2);
});

// ---------- Daily surprise ----------
test('each game gives at most one little picture a day', () => {
  const app = loadApp();
  assert.match(app.run("giveGift('spell')"), /今天的小驚喜/);
  assert.strictEqual(app.run("giveGift('spell')"), '');
  assert.strictEqual(app.saved('minis').length, 1);
  app.setNow([2026, 12, 25, 12]);
  assert.match(app.run("giveGift('spell')"), /今天的小驚喜/);
  assert.strictEqual(new Set(app.saved('minis')).size, 2);
});

// ---------- Find it in the picture ----------
test('find game: a wrong thing does not advance; five right things finish the room', () => {
  const app = loadApp();
  app.run('openHome(openRooms()[0])');
  const targets = app.json('game.targets');
  assert.strictEqual(new Set(targets).size, 5);
  const other = app.json('HOME_WORDS.map((h) => h.w)').find((w) => !targets.includes(w));
  const tap = (word, hit) => {
    const el = click(app.$('home-body'), { data: {} });
    const target = { ...el, dataset: { w: word }, classList: el.classList, getBoundingClientRect: el.getBoundingClientRect };
    target.closest = (sel) => (sel === 'button' ? null : sel === '[data-w]' || (hit && sel === `[data-w="${word}"]`) ? target : null);
    app.$('home-body').onclick({ target });
    app.flush();
  };
  tap(other, false);
  assert.strictEqual(app.run('game.i'), 0);
  targets.forEach((w) => tap(w, true));
  assert.strictEqual(app.saved('homeDays'), 1);
  assert.deepStrictEqual(Object.keys(app.saved('learned')).sort(), [...targets].sort());
  assert.ok(Object.values(app.saved('learned')).every((v) => v.story === 'home'));
});
