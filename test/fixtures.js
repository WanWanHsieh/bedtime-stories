// Made-up stories and words, so tests do not depend on the real (growing) story data.
const WORDS = ['apple', 'bread', 'chair', 'drum', 'egg', 'frog', 'goat', 'horse'];
const DICT = Object.fromEntries(WORDS.map((w, i) => [w, [`kk-${w}`, `意思${'甲乙丙丁戊己庚辛'[i]}`]]));

function story(id, { release, category = 'friends', pages = 2, senses, words = WORDS } = {}) {
  return {
    id, category, title: `Title ${id}`, zhTitle: `故事${id}`, cover: '<svg></svg>', minutes: 1,
    ...(release ? { release } : {}),
    ...(senses ? { senses } : {}),
    pages: Array.from({ length: pages }, () => ({ en: `I see ${words.join(' and ')}.`, zh: '你好', art: '<svg></svg>' })),
  };
}

// One story with five key words, plus the words used on its pages.
const basic = (extra = {}) => ({
  stories: [story('t-one', extra)],
  keywords: { 't-one': WORDS.slice(0, 5) },
  dict: DICT,
});

const learnedEntry = (due, stage = 0, id = 't-one') => ({ story: id, stage, due });

module.exports = { WORDS, DICT, story, basic, learnedEntry };
