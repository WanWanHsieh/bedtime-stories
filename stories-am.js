// Daily stories batch am (each has a release date). Appends to STORIES from stories.js.
// Helpers are prefixed with am to avoid clashing with other batches. Uses earlier batch helpers too.

// The bear and the bees.
function amBee(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `<ellipse cx="-3" cy="-12" rx="5" ry="7" fill="#fff" opacity=".8"/><ellipse cx="4" cy="-12" rx="5" ry="7" fill="#fff" opacity=".8"/>
    <ellipse cx="0" cy="-4" rx="9" ry="6" fill="#f2c14e"/><path d="M-3,-9 v10 M3,-9 v10" stroke="#3a2a1e" stroke-width="2.4"/><circle cx="8" cy="-5" r="1.4" fill="#3a2a1e"/>`);
}
function amBees(seed, count = 8, box = [40, 60, 360, 220]) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) out += amBee(box[0] + r() * (box[2] - box[0]), box[1] + r() * (box[3] - box[1]), 0.9 + r() * 0.5, r() < 0.5);
  return out;
}
function amLog(x, y, s = 1, hive = true) {
  const h = hive ? '<ellipse cx="34" cy="-26" rx="14" ry="16" fill="#3a2a1e"/><path d="M26,-34 q8,-4 16,0 M24,-26 q10,-4 20,0 M26,-18 q8,-4 16,0" stroke="#f2b03a" stroke-width="3" fill="none"/><path d="M40,-12 q2,8 -2,12 q-3,-4 2,-12 Z" fill="#f2b03a"/>' : '';
  return wrap(x, y, s, false, `<rect x="-60" y="-50" width="110" height="50" rx="10" fill="#8a5a36"/><ellipse cx="50" cy="-25" rx="14" ry="25" fill="#c9965a"/>
    <path d="M-50,-38 h60 M-44,-22 h50 M-52,-10 h70" stroke="#6a4426" stroke-width="2"/>${h}`);
}
function amSting(x, y) {
  return `<path d="M${x},${y} l8,-10 M${x + 10},${y + 4} l12,-4 M${x + 8},${y + 14} l12,4" stroke="#d9473f" stroke-width="3" stroke-linecap="round"/>`;
}
function amBang(x, y, text = 'Bang!') {
  return `<text x="${x}" y="${y}" font-size="24" font-weight="700" fill="#d9473f" font-family="Andika, sans-serif">${text}</text>`;
}

// Little Horse crosses the river.
function amSquirrel(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-10,-12 q-30,-6 -24,-36 q6,-22 24,-12 q-14,6 -10,20 q2,14 14,18 Z" fill="#b8703a"/>
    <ellipse cx="4" cy="-14" rx="11" ry="13" fill="#c9844a"/><ellipse cx="6" cy="-10" rx="6" ry="8" fill="#f0d0a0"/>
    <circle cx="12" cy="-32" r="9" fill="#c9844a"/><polygon points="6,-38 8,-48 13,-40" fill="#c9844a"/>
    ${eye(15, -34, eyes === 'closed', 1.8)}<circle cx="21" cy="-30" r="1.6" fill="#3a2a1e"/>`);
}
function amWheatSack(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M-14,0 Q-18,-22 -9,-30 L9,-30 Q18,-22 14,0 Z" fill="#efe3c8" stroke="#c9b48a" stroke-width="1.5"/><path d="M-4,-30 q-4,-10 -8,-14 M0,-30 v-14 M4,-30 q4,-10 8,-14" stroke="#d9b04a" stroke-width="2.4" fill="none"/>');
}
function amMill(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-40" y="-60" width="80" height="60" fill="#e8d4a8"/><polygon points="-48,-56 0,-96 48,-56" fill="#9a5a3a"/>
    <rect x="-10" y="-30" width="20" height="30" fill="#6a4426"/>
    <circle cx="52" cy="-30" r="26" fill="none" stroke="#7a5232" stroke-width="5"/>${[0, 45, 90, 135].map((a) => `<path d="M52,-30 l${(Math.cos(a * Math.PI / 180) * 26).toFixed(1)},${(Math.sin(a * Math.PI / 180) * 26).toFixed(1)} M52,-30 l${(-Math.cos(a * Math.PI / 180) * 26).toFixed(1)},${(-Math.sin(a * Math.PI / 180) * 26).toFixed(1)}" stroke="#7a5232" stroke-width="3"/>`).join('')}`);
}
// Water drawn over legs, for an animal standing in the river.
function amWade(x0, x1, y) {
  return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${300 - y}" fill="#3f78b8" opacity=".75"/><path d="M${x0 + 10},${y} q10,-5 20,0 t20,0 t20,0 t20,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".7"/>`;
}
function amThink(x, y) {
  return `<circle cx="${x}" cy="${y}" r="4" fill="#fff" opacity=".8"/><circle cx="${x + 10}" cy="${y - 12}" r="6" fill="#fff" opacity=".8"/>`;
}

// Ollie Otter's favourite rock.
function amOtter(x, y, s = 1, { pose = 'back', rock = true, eyes = 'open' } = {}) {
  const r = rock ? amRock(0, -34, 0.8) : '';
  if (pose === 'dive') {
    return `<g transform="translate(${x} ${y}) rotate(35) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="13" fill="#8a5a3a"/><path d="M-38,0 q-20,4 -26,14" stroke="#8a5a3a" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="40" cy="-4" r="13" fill="#8a5a3a"/><ellipse cx="48" cy="0" rx="7" ry="5" fill="#e8d4b8"/><circle cx="54" cy="-1" r="2.4" fill="#3a2a1e"/>${eye(42, -8, eyes === 'closed', 1.8)}
      <path d="M20,8 l10,8 M-10,10 l-6,10" stroke="#6a4426" stroke-width="5" stroke-linecap="round"/></g>`;
  }
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-16" rx="42" ry="14" fill="#8a5a3a"/><ellipse cx="4" cy="-22" rx="28" ry="8" fill="#c9a07a"/>
    <path d="M40,-14 q18,0 24,-12" stroke="#8a5a3a" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M28,-24 l6,-14 M36,-22 l8,-12" stroke="#6a4426" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-44" cy="-22" r="15" fill="#8a5a3a"/><ellipse cx="-44" cy="-16" rx="9" ry="6" fill="#e8d4b8"/><circle cx="-44" cy="-20" r="2.6" fill="#3a2a1e"/>
    <circle cx="-54" cy="-34" r="4" fill="#8a5a3a"/><circle cx="-34" cy="-34" r="4" fill="#8a5a3a"/>
    ${eye(-50, -26, eyes === 'closed', 1.8)}${eye(-38, -26, eyes === 'closed', 1.8)}
    <path d="M-12,-26 q2,-10 8,-10 M4,-26 q2,-10 8,-8" stroke="#6a4426" stroke-width="5" stroke-linecap="round" fill="none"/>${r}`);
}
function amRock(x, y, s = 1, line = true) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="0" rx="12" ry="9" fill="#8a8a96"/><ellipse cx="-3" cy="-3" rx="5" ry="3" fill="#b0b0bc"/>${line ? '<path d="M-10,2 q10,-6 20,0" stroke="#fff" stroke-width="1.8" fill="none"/>' : ''}`);
}
function amSea(seed) {
  return `${sea(200, seed)}`;
}
function amSeaFloor(seed, y = 250) {
  const r = rng(seed);
  let rocks = '';
  for (let i = 0; i < 12; i += 1) rocks += amRock(20 + r() * 360, y + 10 + r() * 30, 0.8 + r() * 0.7, false);
  return `<path d="M0,${y} Q100,${y - 10} 200,${y} T400,${y} V300 H0 Z" fill="#d9c08a"/>${rocks}`;
}
function amSeaweed(x, y, h = 80, color = '#3f9a6a') {
  return `<path d="M${x},${y} q-12,${-h / 3} 0,${-h * 0.6} q10,${-h / 5} -2,${-h * 0.4}" stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
}
function amSeal(x, y, s = 1, { flip = false } = {}) {
  return wrap(x, y, s, flip, `<path d="M-50,-6 q10,-10 30,-14 q30,-6 50,-14 q10,-6 18,-2 q4,8 -6,16 q-30,16 -80,16 q-8,0 -14,-6 Z" fill="#8a96a8"/>
    <path d="M-50,-6 l-12,-8 M-50,-6 l-12,6" stroke="#6a7688" stroke-width="5" stroke-linecap="round"/><path d="M10,-6 q4,10 -6,14" stroke="#6a7688" stroke-width="6" stroke-linecap="round" fill="none"/>
    <circle cx="44" cy="-32" r="14" fill="#8a96a8"/>${eye(48, -36, false, 2.2)}<circle cx="57" cy="-30" r="2.4" fill="#3a2a1e"/><path d="M54,-26 l8,-2 M54,-24 l8,2" stroke="#d9dde6" stroke-width="1"/>`);
}
function amBubbles(x, y) {
  return [[0, 0, 5], [8, -16, 4], [-4, -30, 6]].map(([a, b, r]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="none" stroke="#d9efff" stroke-width="1.6" opacity=".8"/>`).join('');
}

// Ellie the little elephant learns to spray.
function amElephant(x, y, s = 1, { flip = false, trunk = 'down', eyes = 'open', color = '#9aa0ac' } = {}) {
  const D = '#7f8594';
  const t = {
    down: 'M78,-66 q16,14 12,40 q-2,12 6,18',
    up: 'M78,-70 q18,-6 20,-34 q2,-14 12,-18',
    pond: 'M78,-66 q18,10 24,32 q4,12 10,16',
  }[trunk];
  return wrap(x, y, s, flip, `${[-34, -14, 16, 34].map((lx) => `<rect x="${lx - 8}" y="-38" width="16" height="38" rx="5" fill="${lx < 0 ? D : color}"/>`).join('')}
    <path d="M-52,-56 q-12,12 -6,26" stroke="${D}" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-54" rx="54" ry="32" fill="${color}"/><circle cx="56" cy="-72" r="24" fill="${color}"/>
    <path d="${t}" stroke="${color}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="-70" rx="16" ry="22" fill="${D}"/>${eye(64, -78, eyes === 'closed', 2.4)}${cheek(68, -66)}`);
}
// A fountain of water from a raised trunk tip (x, y).
function amSpray(x, y, h = 60) {
  return `<path d="M${x},${y} q-10,${-h} -40,${-h * 0.4} M${x},${y} q4,${-h * 1.1} 30,${-h * 0.5} M${x},${y} q-2,${-h * 1.2} -8,${-h * 1.1}" stroke="#7fc4f0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    ${[[-40, -0.4], [30, -0.5], [-8, -1.1]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + h * b + 6}" r="3.6" fill="#7fc4f0"/>`).join('')}`;
}
// Elephant with its trunk up, spraying from the trunk tip.
function amElephantSpray(x, y, s = 1, h = 60, o = {}) {
  return `${amElephant(x, y, s, { ...o, trunk: 'up' })}${amSpray(x + 110 * s, y - 124 * s, h)}`;
}
function amDrips(x, y) {
  return [[0, 0], [14, -10], [-12, -6], [24, 6], [-20, 10], [6, 14]].map(([a, b]) => `<path d="M${x + a},${y + b} q-3,6 0,8 q3,-2 0,-8 Z" fill="#7fc4f0"/>`).join('');
}
function amWaterBubbles(x, y) {
  return [[0, 0, 6], [12, -10, 4], [-8, -14, 5]].map(([a, b, r]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="#fff" opacity=".7" stroke="#bfe3ff"/>`).join('');
}
function amPondSide(y = 250) {
  return `${ground(240, C.grassDay)}<ellipse cx="300" cy="${y + 18}" rx="110" ry="22" fill="#5aa0d0"/><ellipse cx="290" cy="${y + 14}" rx="60" ry="8" fill="#9fd0f0" opacity=".6"/>`;
}
function amFlowers(x0, x1, y, droop = false) {
  let out = '';
  for (let x = x0; x <= x1; x += 26) {
    out += droop
      ? `<path d="M${x},${y} q0,-20 10,-26" stroke="#7a8a4a" stroke-width="3" fill="none"/><circle cx="${x + 12}" cy="${y - 24}" r="6" fill="#c9a07a"/>`
      : `<path d="M${x},${y} v-30" stroke="#4f8a3f" stroke-width="3"/>${flower(x, y - 30, ['#f58ab0', '#f2c14e', '#c48fe8'][(x / 26 | 0) % 3], 0.7)}`;
  }
  return out;
}

// Why the moon changes shape.
// Moon with only part lit: lit = 0 (new) .. 1 (full); waning = lit on the left side.
function amMoon(x, y, r, lit, waning = false) {
  const base = `<circle cx="0" cy="0" r="${r}" fill="#fff8d0" opacity=".12"/>`;
  if (lit <= 0.01) return `<g transform="translate(${x} ${y})">${base}</g>`;
  const rx = Math.abs(2 * lit - 1) * r, sweep = lit >= 0.5 ? 1 : 0;
  const d = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx.toFixed(1)},${r} 0 0 ${sweep} 0,${-r} Z`;
  return `<g transform="translate(${x} ${y}) scale(${waning ? -1 : 1} 1)"><circle r="${r * 1.6}" fill="${C.moon}" opacity=".08"/>${base}<path d="${d}" fill="${C.moon}"/></g>`;
}
function amWindowNight(x, y, w = 140, h = 120) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1f2a55" stroke="#9a6a3a" stroke-width="8"/>${[[20, 20], [100, 30], [40, 90], [120, 100], [70, 60]].map(([a, b]) => `<circle cx="${x + a * w / 140}" cy="${y + b * h / 120}" r="1.6" fill="#fff"/>`).join('')}`;
}
function amHillNight() {
  return `${ground(240, '#3a5a4a')}`;
}
function amGrandpa(x, y, s = 1, o = {}) {
  return bunny(x, y, s, { fur: '#c9c2b8', ...o });
}
function amSunLight(x, y) {
  return `<circle cx="${x}" cy="${y}" r="30" fill="#ffd27a"/><path d="M${x + 34},${y} H${x + 120}" stroke="#ffd27a" stroke-width="3" stroke-dasharray="8 8"/>`;
}

STORIES.push(
  {
    id: 'bear-and-bees',
    senses: { stay: '保持（stay calm 保持冷靜）' },
    title: 'The Bear and the Bees',
    zhTitle: '熊和蜜蜂',
    category: 'aesop',
    release: '2027-03-16',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}${tree(60, 250, 1, C.treeDay)}
      ${amLog(260, 266, 1)}
      ${bear(150, 266, 1.3)}${amBees(2401, 6, [200, 120, 360, 200])}`, { seed: 2401, sky: 'day' }),
    pages: [
      {
        en: 'One summer day, a big bear was walking in the forest. He was looking for something sweet to eat.',
        zh: '一個夏天，一隻大熊在森林裡走著。他在找甜甜的東西吃。',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(60, 250, 1.1, C.treeDay)}${tree(340, 250, 1, C.treeDay)}
          ${bear(200, 266, 1.4)}${flowers(2402, 272, 6)}`, { seed: 2402, sky: 'day' }),
      },
      {
        en: 'He found an old log. Inside the log, there was a beehive full of golden honey.',
        zh: '他發現一根老木頭。木頭裡面有一個蜂窩，裝滿了金黃色的蜂蜜。',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(50, 250, 1, C.treeDay)}
          ${amLog(250, 266, 1.3)}${bear(130, 266, 1.3)}
          ${amBee(300, 180, 1.2)}`, { seed: 2403, sky: 'day' }),
      },
      {
        en: 'Just then, one little bee flew out and stung him on the nose. "Ouch!" cried the bear.',
        zh: '就在這時候，一隻小蜜蜂飛出來，叮了他的鼻子一下。「哎喲！」熊大叫。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${amLog(280, 266, 1.1)}${bear(150, 266, 1.5, { eyes: 'closed' })}
          ${amBee(214, 168, 1.4)}${amSting(222, 186)}
          ${speech(70, 90, 100, 'Ouch!')}`, { seed: 2404, sky: 'day' }),
      },
      {
        en: 'The bear was very angry. He hit the log with his big paws, again and again. Bang! Bang!',
        zh: '熊非常生氣。他用大大的熊掌一直打那根木頭。砰！砰！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${amLog(250, 266, 1.3)}${bear(160, 266, 1.5)}
          ${amBang(220, 160)}${amBang(290, 190)}`, { seed: 2405, sky: 'day' }),
      },
      {
        en: 'Out came all the bees, buzzing loudly. They chased the bear all the way to the pond.',
        zh: '所有的蜜蜂都飛出來了，嗡嗡嗡的叫得好大聲。他們一路追著熊，追到池塘邊。',
        art: scene(`
          ${ground(245, C.grassDay)}${aiPuddle(330, 270, 70)}
          ${bear(230, 266, 1.3)}
          ${amBees(2406, 14, [30, 110, 180, 230])}`, { seed: 2406, sky: 'day' }),
      },
      {
        en: 'Splash! The bear jumped into the water to hide. "One sting is better than a hundred," he said. "Next time, I will stay calm."',
        zh: '撲通！熊跳進水裡躲起來。「被叮一下，總比被叮一百下好，」他說，「下次我要冷靜一點。」',
        art: scene(`
          ${hPond(220)}
          ${bear(200, 300, 1.4)}${amWade(0, 400, 262)}
          ${amBees(2407, 6, [60, 80, 340, 140])}
          ${speech(240, 150, 140, 'Stay calm!')}`, { seed: 2407, sky: 'day' }),
      },
    ],
  },
  {
    id: 'little-horse-river',
    senses: { cross: '越過；過（河）' },
    title: 'Little Horse Crosses the River',
    zhTitle: '小馬過河',
    category: 'folk',
    release: '2027-03-17',
    minutes: 5,
    cover: scene(`
      ${akRiverGap(110, 290)}
      ${iHorse(200, 286, 1.3)}${amWheatSack(196, 228, 0.8)}${amWade(110, 290, 262)}
      ${iCow(60, 266, 1)}${amSquirrel(350, 266, 1.2, { flip: true })}`, { seed: 2411, sky: 'day' }),
    pages: [
      {
        en: 'Little Horse lived with his mother on a farm. One day, Mother said, "Please take this bag of wheat to the mill across the river."',
        zh: '小馬和媽媽住在農場。有一天，媽媽說：「請你把這袋麥子送到河對岸的磨坊。」',
        art: scene(`
          ${ground(245, C.grassDay)}${alBarn(330, 248, 0.8)}
          ${iHorse(110, 266, 1.6, { flip: true })}${iHorse(200, 266, 1.1)}${amWheatSack(196, 212, 0.8)}`, { seed: 2412, sky: 'day' }),
      },
      {
        en: 'Little Horse came to the river. He stopped. "Is it deep? Can I cross it?" he wondered.',
        zh: '小馬來到河邊，停了下來。「河水深不深？我過得去嗎？」他想。',
        art: scene(`
          ${akRiverGap(130, 290)}
          ${iHorse(80, 266, 1.3)}${amWheatSack(76, 208, 0.8)}${amThink(120, 150)}
          ${amMill(340, 248, 0.7)}`, { seed: 2413, sky: 'day' }),
      },
      {
        en: 'Old Cow was eating grass nearby. "It is not deep at all," she said. "It only comes up to my knees."',
        zh: '老牛在旁邊吃草。「一點也不深，」她說，「水只到我的膝蓋。」',
        art: scene(`
          ${akRiverGap(200, 330)}
          ${iHorse(150, 266, 1)}${iCow(55, 266, 1.2)}
          ${speech(30, 110, 150, 'Not deep at all!')}`, { seed: 2414, sky: 'day' }),
      },
      {
        en: 'Then Squirrel jumped down from a tree. "Don\'t go! It is very deep," he cried. "My friend fell in last week!"',
        zh: '這時候，松鼠從樹上跳下來。「不要過去！河水很深，」他大叫，「我的朋友上個星期掉下去了！」',
        art: scene(`
          ${akRiverGap(170, 300)}${tree(70, 250, 1.1, C.treeDay)}
          ${iHorse(140, 266, 1.1)}${amSquirrel(70, 266, 1.4)}
          ${speech(120, 100, 130, 'Very deep!')}`, { seed: 2415, sky: 'day' }),
      },
      {
        en: 'Little Horse did not know what to do. He ran home to ask Mother. She smiled. "Cow is big, and Squirrel is small. Go and try it yourself."',
        zh: '小馬不知道該怎麼辦，就跑回家問媽媽。媽媽笑著說：「老牛很大，松鼠很小。你自己去試試看吧。」',
        art: scene(`
          ${ground(245, C.grassDay)}${alBarn(330, 248, 0.8)}
          ${iHorse(110, 266, 1.6, { flip: true })}${iHorse(210, 266, 1.1)}
          ${speech(40, 100, 160, 'Try it yourself.')}`, { seed: 2416, sky: 'day' }),
      },
      {
        en: 'Little Horse stepped into the river, slowly and carefully. The water was not as shallow as Cow said, and not as deep as Squirrel said. He crossed it! "I did it myself!"',
        zh: '小馬小心的、慢慢的走進河裡。河水沒有老牛說的那麼淺，也沒有松鼠說的那麼深。他過河了！「我自己做到了！」',
        art: scene(`
          ${akRiverGap(110, 290)}
          ${iHorse(200, 286, 1.3)}${amWheatSack(196, 228, 0.8)}${amWade(110, 290, 262)}
          ${amMill(345, 248, 0.6)}
          ${speech(40, 100, 160, 'I did it myself!')}`, { seed: 2417, sky: 'day' }),
      },
    ],
  },
  {
    id: 'otter-favorite-rock',
    senses: { back: '背', wave: '海浪' },
    title: 'Ollie Otter\'s Favorite Rock',
    zhTitle: '小水獺的寶貝石頭',
    category: 'friends',
    release: '2027-03-18',
    minutes: 5,
    cover: scene(`
      ${amSea(2421)}
      ${amOtter(200, 232, 1.6)}
      ${aiShell(320, 280, 1.4)}`, { seed: 2421, sky: 'day', showMoon: false }),
    pages: [
      {
        en: 'Ollie Otter had a favorite rock. It was smooth and gray, with a little white line. He used it to crack open shells for lunch.',
        zh: '水獺歐利有一顆最喜歡的石頭。它又光滑又灰灰的，上面有一條小小的白線。他用它敲開貝殼當午餐。',
        art: scene(`
          ${amSea(2422)}
          ${amOtter(200, 232, 1.6)}${aiShell(330, 200, 1.4)}`, { seed: 2422, sky: 'day', showMoon: false }),
      },
      {
        en: 'Every day, Ollie floated on his back with the rock on his tummy. He never let it go.',
        zh: '每天，歐利都仰躺著浮在水上，把石頭放在肚子上。他從來不讓它離開。',
        art: scene(`
          ${amSea(2423)}
          ${amOtter(200, 232, 1.6, { eyes: 'closed' })}
          ${cloud(90, 80, 1)}`, { seed: 2423, sky: 'day', showMoon: false }),
      },
      {
        en: 'One day, a big wave came. Whoosh! The rock slipped off his tummy and sank to the bottom of the sea.',
        zh: '有一天，一個大浪打過來。咻！石頭從他的肚子上滑下去，沉到海底了。',
        art: scene(`
          ${amSea(2424)}
          <path d="M40,214 q60,-70 130,-20" stroke="#d9efff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>
          ${amOtter(200, 232, 1.6, { rock: false })}${amRock(240, 270, 1.4)}
          ${speech(240, 110, 120, 'My rock!')}`, { seed: 2424, sky: 'day', showMoon: false }),
      },
      {
        en: 'Ollie dove down to look for it. But there were so many rocks! Big ones, small ones, round ones. Which one was his?',
        zh: '歐利潛下去找。可是海底有好多好多石頭！大的、小的、圓的。哪一顆才是他的呢？',
        art: scene(`
          ${amSeaFloor(2425)}${amSeaweed(40, 270)}${amSeaweed(360, 270, 100)}
          ${amOtter(180, 150, 1.5, { pose: 'dive', rock: false })}${amBubbles(140, 120)}
          ${alQuestion(270, 130)}`, { seed: 2425, sky: 'underwater' }),
      },
      {
        en: 'Ollie\'s friends came to help. Seal looked under the seaweed. Crab looked between the stones. Then Crab called, "I see a gray rock with a white line!"',
        zh: '歐利的朋友們來幫忙。海豹在海草下面找，螃蟹在石頭中間找。接著螃蟹大喊：「我看到一顆有白線的灰石頭！」',
        art: scene(`
          ${amSeaFloor(2426)}${amSeaweed(60, 270, 110)}${amSeaweed(80, 272, 90, '#5aae7a')}
          ${amSeal(150, 200, 1.1)}
          ${aiCrab(300, 270, 1)}${amRock(350, 268, 1.2)}
          ${speech(200, 90, 170, 'I see your rock!')}`, { seed: 2426, sky: 'underwater' }),
      },
      {
        en: 'It was Ollie\'s rock! He hugged it tight. "Thank you, friends," he said. That day, he cracked open shells for everyone, and they all had lunch together.',
        zh: '是歐利的石頭！他緊緊的抱住它。「謝謝你們，朋友們，」他說。那天，他幫大家敲開貝殼，大家一起吃午餐。',
        art: scene(`
          ${amSea(2427)}
          ${amOtter(160, 232, 1.4)}${amSeal(325, 240, 0.7, { flip: true })}
          ${aiShell(50, 200, 1.2)}${aiShell(240, 186, 1.2, '#f2d08a')}
          ${fNotes(200, 120)}`, { seed: 2427, sky: 'day', showMoon: false }),
      },
    ],
  },
  {
    id: 'elephant-learns-spray',
    title: 'Ellie Learns to Spray',
    zhTitle: '小象學噴水',
    category: 'friends',
    release: '2027-03-19',
    minutes: 4,
    cover: scene(`
      ${amPondSide()}
      ${amElephantSpray(130, 266, 1.1, 60)}
      ${agRainbow(300, 250, 90)}`, { seed: 2431, sky: 'day' }),
    pages: [
      {
        en: 'Ellie was a little elephant. Her mother could spray water high into the air with her long trunk.',
        zh: '艾莉是一隻小象。她的媽媽可以用長長的鼻子把水噴得高高的。',
        art: scene(`
          ${amPondSide()}
          ${amElephant(50, 270, 0.7)}${amElephantSpray(170, 266, 1.3, 70)}`, { seed: 2432, sky: 'day' }),
      },
      {
        en: 'Ellie wanted to spray water too. She put her trunk into the pond and blew. Blub, blub! Only bubbles came out.',
        zh: '艾莉也想噴水。她把鼻子伸進池塘裡吹氣。咕嚕咕嚕！只冒出了泡泡。',
        art: scene(`
          ${amPondSide()}
          ${amElephant(150, 262, 1.1, { trunk: 'pond' })}${amWaterBubbles(278, 256)}
          ${speech(220, 120, 120, 'Blub, blub!')}`, { seed: 2433, sky: 'day' }),
      },
      {
        en: 'Mother laughed kindly. "First, you must suck the water up into your trunk," she said. "Then you blow it out."',
        zh: '媽媽溫柔的笑了。「你要先把水吸進鼻子裡，」她說，「然後再把它噴出來。」',
        art: scene(`
          ${amPondSide()}
          ${amElephant(100, 266, 1.3)}${amElephant(330, 266, 0.8, { flip: true })}
          ${speech(150, 90, 150, 'Suck, then blow!')}`, { seed: 2434, sky: 'day' }),
      },
      {
        en: 'Ellie tried again. She sucked up the water, but then she sneezed. Achoo! The water went all over her own face.',
        zh: '艾莉再試一次。她把水吸起來，可是接著打了一個噴嚏。哈啾！水全噴到自己的臉上。',
        art: scene(`
          ${amPondSide()}
          ${amElephant(170, 266, 1.2, { eyes: 'closed', trunk: 'up' })}${amDrips(246, 160)}
          ${speech(40, 100, 110, 'Achoo!')}`, { seed: 2435, sky: 'day' }),
      },
      {
        en: 'Ellie practiced every day. Little by little, her spray went higher and higher.',
        zh: '艾莉每天都練習。一點一點的，她的水噴得越來越高。',
        art: scene(`
          ${amPondSide()}
          ${amElephant(40, 266, 1.1)}${amElephantSpray(210, 266, 1.1, 75)}`, { seed: 2436, sky: 'day' }),
      },
      {
        en: 'One hot afternoon, the flowers by the pond were thirsty. Ellie filled her trunk and sprayed. Whoosh! A rainbow appeared over the flowers.',
        zh: '一個很熱的下午，池塘邊的花都好渴。艾莉把鼻子吸滿水，用力一噴。咻！花朵上面出現了一道彩虹。',
        art: scene(`
          ${amPondSide()}
          ${agRainbow(260, 250, 100)}
          ${amFlowers(200, 330, 268)}
          ${amElephantSpray(80, 266, 1.1, 60)}`, { seed: 2437, sky: 'day' }),
      },
    ],
  },
  {
    id: 'moon-changes-shape',
    senses: { still: '仍然；還', side: '一面；一邊', lost: '不見了的' },
    title: 'Where Did the Moon Go?',
    zhTitle: '月亮變瘦了',
    category: 'stars',
    release: '2027-03-20',
    minutes: 4,
    cover: scene(`
      ${amHillNight()}
      ${amMoon(110, 90, 30, 1)}${amMoon(200, 70, 30, 0.5, true)}${amMoon(290, 90, 30, 0.2, true)}
      ${bunny(200, 262, 1.3)}`, { seed: 2441, sky: 'night', showMoon: false }),
    pages: [
      {
        en: 'Every night, Little Bunny looked at the moon from her window. One night, it was big and round, like a shiny plate.',
        zh: '每天晚上，小兔子都從窗戶看月亮。有一天晚上，月亮又大又圓，像一個亮亮的盤子。',
        art: scene(`
          ${kCabin(true)}${amWindowNight(130, 60, 160, 130)}${amMoon(210, 125, 34, 1)}
          ${bunny(90, 266, 1.3)}`, { seed: 2442, sky: 'indoor' }),
      },
      {
        en: 'A few nights later, the moon looked like half a cookie. "Oh no! Who took a bite?" she asked.',
        zh: '過了幾天，月亮看起來像半片餅乾。「糟糕！是誰咬了一口？」她問。',
        art: scene(`
          ${kCabin(true)}${amWindowNight(130, 60, 160, 130)}${amMoon(210, 125, 34, 0.5, true)}
          ${bunny(80, 266, 1.3)}
          ${speech(220, 210, 150, 'Who took a bite?')}`, { seed: 2443, sky: 'indoor' }),
      },
      {
        en: 'Then it got thinner and thinner, like a banana. And one night, the moon was gone!',
        zh: '後來它變得越來越瘦，像一根香蕉。有一天晚上，月亮不見了！',
        art: scene(`
          ${amHillNight()}
          ${amMoon(80, 80, 28, 0.25, true)}${amMoon(200, 70, 28, 0.1, true)}${amMoon(320, 80, 28, 0)}
          ${bunny(200, 262, 1.3)}${alQuestion(300, 160)}`, { seed: 2444, sky: 'night', showMoon: false }),
      },
      {
        en: 'Little Bunny ran to Grandpa. "The moon is lost!" she cried. Grandpa smiled. "The moon is still there. We just can\'t see its bright side right now."',
        zh: '小兔子跑去找爺爺。「月亮不見了！」她哭著說。爺爺笑了笑。「月亮還在那裡喔。只是現在我們看不到它亮亮的那一面。」',
        art: scene(`
          ${kCabin(true)}
          ${amGrandpa(270, 266, 1.6, { flip: true })}${bunny(140, 266, 1.2)}
          ${speech(40, 100, 160, 'The moon is lost!')}`, { seed: 2445, sky: 'indoor' }),
      },
      {
        en: 'The sun always shines on one side of the moon. As the moon moves around us, we see a little more of that side, or a little less.',
        zh: '太陽一直照著月亮的一邊。月亮繞著我們轉的時候，我們看到亮的那一邊有時候多一點，有時候少一點。',
        art: scene(`
          ${amSunLight(60, 150)}
          <circle cx="250" cy="150" r="70" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 8" opacity=".5"/>
          <circle cx="250" cy="150" r="16" fill="#5aa0d0"/><path d="M244,144 q6,-4 10,2 q-2,8 -10,4 Z" fill="#6cc46a"/>
          ${amMoon(320, 150, 14, 0.5, true)}${amMoon(250, 80, 14, 0.5, true)}${amMoon(180, 150, 14, 0.5, true)}${amMoon(250, 220, 14, 0.5, true)}`, { seed: 2446, sky: 'night', showMoon: false }),
      },
      {
        en: 'Little Bunny watched every night. The thin moon grew bigger and bigger. At last, it was round again! "Welcome back, Moon!" she said.',
        zh: '小兔子每天晚上都看。細細的月亮越長越大。最後，它又變圓了！「歡迎回來，月亮！」她說。',
        art: scene(`
          ${amHillNight()}
          ${amMoon(70, 90, 22, 0.15)}${amMoon(150, 80, 22, 0.5)}${amMoon(230, 80, 22, 0.8)}
          ${moonFace(320, 90, 34, { mood: 'smile' })}
          ${bunny(300, 262, 1.3)}
          ${speech(40, 190, 170, 'Welcome back, Moon!')}`, { seed: 2447, sky: 'night', showMoon: false }),
      },
    ],
  },
);
