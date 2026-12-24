const test = require('node:test');
const assert = require('node:assert');
const { loadApp, click, plain } = require('./harness');
const { story } = require('./fixtures');

const dict = {
  owl: ['aʊl', '貓頭鷹'], "owl's": ['aʊlz', '貓頭鷹的'], ball: ['bɔl', '球'], triptrap: ['ˈtrɪpˌtræp', '踏踏聲'],
};
// 注音 off, so the meaning on the card is plain text.
const noZhuyin = { bpmf: '0', warmed: '["t-plain","t-dance"]' };
const fixture = {
  stories: [story('t-plain'), story('t-dance', { senses: { ball: '舞會' } })],
  dict,
};

function lookUp(app, text) {
  const span = click(app.$('en'), { is: '.w', classes: ['w'], text });
  return {
    word: app.$('wc-word').textContent,
    kk: app.$('wc-kk').textContent,
    zh: plain(app.$('wc-zh').innerHTML),
    span,
  };
}

test('capital letters and punctuation do not matter', () => {
  const app = loadApp({ fixture, hash: '#t-plain', storage: noZhuyin });
  for (const text of ['owl', 'Owl', 'OWL!', '"Owl,"', "'owl'.", '(owl)?']) {
    const card = lookUp(app, text);
    assert.strictEqual(card.zh, '貓頭鷹', text);
    assert.strictEqual(card.kk, '[aʊl]', text);
  }
  assert.strictEqual(app.$('word-card').hidden, false);
});

test('a possessive is looked up as its own entry', () => {
  const app = loadApp({ fixture, hash: '#t-plain', storage: noZhuyin });
  const card = lookUp(app, '"Owl\'s');
  assert.strictEqual(card.word, "Owl's");
  assert.strictEqual(card.zh, '貓頭鷹的');
});

test('hyphenated words are looked up without the hyphen', () => {
  const app = loadApp({ fixture, hash: '#t-plain', storage: noZhuyin });
  assert.strictEqual(lookUp(app, 'Trip-trap,').zh, '踏踏聲');
});

test('a story can give a word its own meaning (senses)', () => {
  const plainStory = loadApp({ fixture, hash: '#t-plain', storage: noZhuyin });
  const dance = loadApp({ fixture, hash: '#t-dance', storage: noZhuyin });
  assert.strictEqual(lookUp(plainStory, 'Ball.').zh, '球');
  assert.strictEqual(lookUp(dance, 'Ball.').zh, '舞會');
  assert.strictEqual(lookUp(dance, 'Ball.').kk, '[bɔl]', 'pronunciation is unchanged');
});

test('an unknown word shows an empty card and a bare punctuation mark does nothing', () => {
  const app = loadApp({ fixture, hash: '#t-plain', storage: noZhuyin });
  const card = lookUp(app, 'qqxyz');
  assert.deepStrictEqual([card.word, card.kk, card.zh], ['qqxyz', '', '']);
  app.$('word-card').hidden = true;
  lookUp(app, '...');
  assert.strictEqual(app.$('word-card').hidden, true);
});

test('real story data: every word on every page has a card the app can find', () => {
  const app = loadApp();
  const missing = app.json(`STORIES.flatMap((s) => s.pages.flatMap((p) => p.en.match(/\\S+/g)
    .map(keyOf).filter((k) => k && !wordInfo(k, s)[1]).map((k) => s.id + ':' + k)))`);
  assert.deepStrictEqual(missing, []);
});

test('real story data: every senses entry is what the card shows in that story', () => {
  const app = loadApp();
  const wrong = app.json(`STORIES.flatMap((s) => Object.entries(s.senses || {})
    .filter(([w, zh]) => w !== keyOf(w) || wordInfo(w, s)[1] !== zh).map(([w]) => s.id + ':' + w))`);
  assert.deepStrictEqual(wrong, []);
});
