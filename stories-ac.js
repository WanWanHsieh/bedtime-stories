// Daily stories batch ac (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ac to avoid clashing with other batches). Uses earlier batch helpers too.
// The oak and the reed.
function acOak(x, y, s = 1, { fallen = false } = {}) {
  const t = `<rect x="-14" y="-120" width="28" height="120" fill="#7a4f2c"/><circle cx="0" cy="-150" r="60" fill="#3e8a45"/><circle cx="-48" cy="-118" r="38" fill="#3e8a45"/><circle cx="48" cy="-118" r="38" fill="#3e8a45"/>
    <path d="M-40,-60 h10 M20,-90 h10" stroke="#5a3a24" stroke-width="3"/>`;
  return fallen ? `<g transform="translate(${x} ${y}) rotate(-80) scale(${s})">${t}</g><path d="M${x - 16},${y} l-10,10 l20,0 Z" fill="#5a3a24"/>` : wrap(x, y, s, false, t);
}
function acReeds(x0, x1, y, h = 80, bend = 0) {
  let out = '';
  for (let x = x0; x <= x1; x += 14) {
    const hh = h + ((x * 7) % 20);
    out += `<path d="M${x},${y} Q${x + bend * 0.4},${y - hh / 2} ${x + bend},${y - hh}" stroke="#5f9a4a" stroke-width="3.4" fill="none" stroke-linecap="round"/><ellipse cx="${x + bend}" cy="${y - hh - 6}" rx="3.4" ry="9" fill="#9a6b3f" transform="rotate(${bend / 3} ${x + bend} ${y - hh - 6})"/>`;
  }
  return out;
}
function acStorm(seed) {
  return `<rect width="400" height="300" fill="#3a4a6a" opacity=".45"/>${fRain(seed, 50)}${uWind(20, 90, 1.1)}`;
}

// The dog and the wolf.
function acCollarDog(x, y, s = 1, o = {}) {
  const cx = x + (o.flip ? -22 : 22) * s, cy = y - 36 * s;
  return `${dog(x, y, s, o)}<path d="M${cx - 9 * s},${cy - 4 * s} q${9 * s},${8 * s} ${18 * s},0" stroke="#d9473f" stroke-width="${4 * s}" fill="none"/>`;
}
function acThinWolf(x, y, s = 1, o = {}) {
  return wolf(x, y, s * 0.92, o);
}

// The golden key.
function acBoy(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#4f86d6', legs: '#3a4a6a', hair: C.hairBrown, hat: 'cap', hatColor: '#d9473f', ...o });
}
function acWoodSled(x, y, s = 1) {
  return wrap(x, y, s, false, `${xSled(0, 0, 1)}${[-14, 0, 14].map((a) => `<rect x="-24" y="${-22 + a / 7}" width="48" height="7" rx="3" fill="#9a6b3f"/>`).join('')}`);
}
function acBox(x, y, s = 1, open = false) {
  return wrap(x, y, s, false, `<rect x="-22" y="-26" width="44" height="26" rx="3" fill="#8a8a96" stroke="#5a5a6a" stroke-width="2"/>
    ${open ? '<path d="M-22,-26 l6,-22 h44 l-6,22 Z" fill="#a0a0ac" stroke="#5a5a6a" stroke-width="2"/>' : '<rect x="-24" y="-32" width="48" height="8" rx="2" fill="#a0a0ac" stroke="#5a5a6a" stroke-width="2"/>'}
    <circle cx="0" cy="-14" r="4" fill="#2b2430"/><path d="M0,-12 v5" stroke="#2b2430" stroke-width="2.4"/>`);
}
function acDigHole(x, y) {
  return `<ellipse cx="${x}" cy="${y}" rx="40" ry="12" fill="#7a6a5a"/><ellipse cx="${x}" cy="${y + 2}" rx="30" ry="8" fill="#5a4a3a"/>`;
}

// The old man and the wooden bowl.
function acGrandpa(x, y, s = 1, o = {}) {
  return uOldMan(x, y, s, { top: '#8a9ab0', glasses: true, ...o });
}
function acMom(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#c48fe8', hair: C.hairBrown, hairStyle: 'bun', ...o });
}
function acDad(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#4fa06a', legs: '#4a3a2a', hair: C.hairBlack, ...o });
}
function acKid(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#e8a03a', legs: '#4a5a7a', hair: C.hairBlack, ...o });
}
function acWoodBowl(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-18,-14 Q-16,2 0,2 Q16,2 18,-14 Z" fill="#b5803f"/><ellipse cx="0" cy="-14" rx="18" ry="4" fill="#8a5a2a"/><path d="M-12,-8 q12,4 24,0" stroke="#8a5a2a" stroke-width="1.4" fill="none"/>`);
}
function acBroken(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-20,0 l8,-10 l6,6 Z M-2,0 l6,-12 l10,8 Z M16,0 l4,-8 l8,8 Z" fill="#f4f0e6" stroke="#c9c4b8"/>`);
}
function acHomeRoom() {
  return `${kCabin(false)}`;
}
function acChips(x, y) {
  return [[0, 0], [10, 4], [-12, 6], [20, -2]].map(([a, b]) => `<path d="M${x + a},${y + b} q4,-4 8,0" stroke="#d9b98f" stroke-width="3" fill="none"/>`).join('');
}

// Anansi and the pot of wisdom.
function acAnansi(x, y, s = 1, { eyes = 'open', flip = false } = {}) {
  return wrap(x, y, s, flip, `${[-1, 1].map((d) => `<path d="M0,-20 q${18 * d},-18 ${30 * d},-6 M0,-18 q${20 * d},-6 ${32 * d},6 M0,-16 q${18 * d},4 ${26 * d},18 M0,-14 q${12 * d},10 ${16 * d},24" stroke="#5a3a2a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('')}
    <ellipse cx="0" cy="-24" rx="14" ry="16" fill="#7a4a3a"/><circle cx="0" cy="-44" r="11" fill="#7a4a3a"/>
    ${eye(-4, -46, eyes === 'closed', 2.2, '#fff')}${eye(4, -46, eyes === 'closed', 2.2, '#fff')}<path d="M-3,-39 q3,2 6,0" stroke="#fff" stroke-width="1.4" fill="none"/>`);
}
function acPot(x, y, s = 1, glow = true) {
  return wrap(x, y, s, false, `${glow ? '<circle cx="0" cy="-22" r="32" fill="#ffe9a0" opacity=".35"/>' : ''}<path d="M-18,-30 Q-26,-10 -16,0 H16 Q26,-10 18,-30 Z" fill="#c9783a"/><rect x="-14" y="-36" width="28" height="8" rx="3" fill="#a85a2a"/><path d="M-14,-18 h28" stroke="#f2c14e" stroke-width="2.4"/>`);
}
function acWisdom(seed) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < 14; i++) out += jSparkle(40 + r() * 320, 40 + r() * 180, 0.5 + r() * 0.6);
  return out;
}
function acSon(x, y, s = 1, o = {}) {
  return acAnansi(x, y, s * 0.6, o);
}
function acTallTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-18" y="-260" width="36" height="260" fill="#7a5232"/><circle cx="0" cy="-270" r="60" fill="${C.treeDay}"/><circle cx="-50" cy="-240" r="36" fill="${C.treeDay}"/><circle cx="50" cy="-240" r="36" fill="${C.treeDay}"/>`);
}

STORIES.push(
  {
    id: 'oak-and-reed',
    title: 'The Oak and the Reed',
    zhTitle: '橡樹與蘆葦',
    category: 'aesop',
    release: '2027-01-15',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}${kRiver(262)}
      ${acOak(120, 250, 1)}
      ${acReeds(240, 380, 262, 80)}`, { seed: 1601, sky: 'day' }),
    pages: [
      {
        en: 'A big oak tree grew beside a river. Near it, some thin reeds grew in the water.',
        zh: '河邊有一棵大橡樹。在它旁邊的水裡，有一些細細的蘆葦。',
        art: scene(`
          ${ground(245, C.grassDay)}${kRiver(262)}
          ${acOak(120, 250, 1)}
          ${acReeds(240, 380, 262, 80)}`, { seed: 1602, sky: 'day' }),
      },
      {
        en: '"Look at me," said the oak. "I am big and strong. You are so weak. Even a little wind makes you bend."',
        zh: '「你們看看我，」橡樹說，「我又高又壯。你們好弱喔，連一點點風都能把你們吹彎。」',
        art: scene(`
          ${ground(245, C.grassDay)}${kRiver(262)}
          ${acOak(120, 250, 1)}${aaFace(120, 130, 2)}
          ${acReeds(240, 380, 262, 80, 14)}
          ${speech(170, 50, 150, 'I am strong!')}`, { seed: 1603, sky: 'day' }),
      },
      {
        en: '"We are not strong like you," said the reeds. "But we bend, and the wind does not hurt us."',
        zh: '「我們沒有你那麼強壯，」蘆葦說，「可是我們會彎下腰，風就傷不了我們。」',
        art: scene(`
          ${ground(245, C.grassDay)}${kRiver(262)}
          ${acOak(100, 250, 0.9)}
          ${acReeds(220, 380, 262, 90, 20)}
          ${uWind(200, 110, 0.7)}`, { seed: 1604, sky: 'day' }),
      },
      {
        en: 'One night, a terrible storm came. The wind blew harder and harder. The reeds bent all the way down to the water.',
        zh: '有一天晚上，來了一場可怕的暴風雨。風越吹越大。蘆葦一直彎、一直彎，彎到碰到水面。',
        art: scene(`
          ${ground(245, C.grass)}${kRiver(262)}
          ${acOak(110, 250, 1)}
          ${acReeds(220, 380, 262, 60, 60)}
          ${acStorm(1605)}`, { seed: 1605, sky: 'night' }),
      },
      {
        en: 'But the oak would not bend. It stood stiff and proud. Then, crash! The wind pulled it right out of the ground.',
        zh: '可是橡樹不肯彎。它直挺挺、很驕傲的站著。然後，轟隆！大風把它整棵連根拔起來了。',
        art: scene(`
          ${ground(245, C.grass)}${kRiver(262)}
          ${acOak(270, 250, 1, { fallen: true })}
          ${acReeds(300, 390, 262, 60, 60)}
          ${acStorm(1606)}
          ${speech(60, 50, 90, 'CRASH!')}`, { seed: 1606, sky: 'night' }),
      },
      {
        en: 'In the morning, the sun came out. The little reeds stood up again, safe and green. Sometimes, bending is better than breaking.',
        zh: '早上，太陽出來了。小蘆葦們又站了起來，綠綠的，一點事也沒有。有時候，彎一下腰比折斷好。',
        art: scene(`
          ${ground(245, C.grassDay)}${kRiver(262)}
          ${acOak(270, 250, 1, { fallen: true })}
          ${acReeds(300, 390, 262, 90)}
          ${lBird(340, 120, 1.4)}`, { seed: 1607, sky: 'day' }),
      },
    ],
  },
  {
    id: 'dog-and-wolf',
    title: 'The Dog and the Wolf',
    zhTitle: '狗和狼',
    category: 'aesop',
    release: '2027-01-16',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${tree(360, 246, 1.3, C.treeDay)}
      ${acCollarDog(130, 266, 1.6)}
      ${acThinWolf(270, 266, 1.2, { flip: true })}`, { seed: 1611, sky: 'dusk' }),
    pages: [
      {
        en: 'One night, a thin, hungry wolf met a fat dog by the road. "You look so well fed," said the wolf.',
        zh: '一天晚上，一隻又瘦又餓的狼在路邊遇到一隻胖胖的狗。「你看起來吃得好飽喔，」狼說。',
        art: scene(`
          ${ground(245, C.grass)}
          ${acCollarDog(130, 266, 1.6)}
          ${acThinWolf(270, 266, 1.2, { flip: true })}`, { seed: 1612, sky: 'night' }),
      },
      {
        en: '"Come and live with me," said the dog. "My master gives me meat and a warm bed every day. You only have to guard the house."',
        zh: '「來跟我一起住吧，」狗說，「我的主人每天都給我肉吃，還有溫暖的床。你只要幫忙看家就好。」',
        art: scene(`
          ${ground(245, C.grass)}
          ${house(330, 250, 1.3)}
          ${acCollarDog(150, 266, 1.6)}${nBone(90, 262, 1)}
          ${acThinWolf(250, 266, 1.2, { flip: true })}`, { seed: 1613, sky: 'night' }),
      },
      {
        en: 'So they walked together. Then the wolf saw a mark around the dog\'s neck. "What is that?" he asked.',
        zh: '於是他們一起走。這時候，狼看到狗的脖子上有一圈痕跡。「那是什麼？」他問。',
        art: scene(`
          ${ground(245, C.grass)}
          ${acCollarDog(160, 266, 1.8)}
          ${acThinWolf(280, 266, 1.2, { flip: true })}
          ${speech(260, 100, 110, 'What is that?')}`, { seed: 1614, sky: 'night' }),
      },
      {
        en: '"Oh, that is from my collar," said the dog. "In the day, my master ties me to a chain. But it is not so bad."',
        zh: '「喔，那是項圈留下來的，」狗說，「白天的時候，主人會用鍊子把我綁起來。不過也還好啦。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${house(320, 250, 1.3)}
          <path d="M150,236 Q200,250 250,240" stroke="#8a8a96" stroke-width="4" fill="none" stroke-dasharray="6 3"/>
          ${acCollarDog(130, 266, 1.6)}`, { seed: 1615, sky: 'day' }),
      },
      {
        en: '"A chain?" said the wolf. "Then I do not want your meat. I would rather be hungry and free." And he ran back into the forest.',
        zh: '「鍊子？」狼說，「那我不要你的肉了。我寧願餓肚子，也要自由自在。」說完他就跑回森林裡去了。',
        art: scene(`
          ${ground(245, C.grass)}
          ${tree(300, 246, 1.3)}${tree(360, 246, 1.5)}
          ${acCollarDog(90, 266, 1.4)}
          ${acThinWolf(250, 266, 1.2)}${wMotion(220, 220)}`, { seed: 1616, sky: 'night' }),
      },
    ],
  },
  {
    id: 'golden-key',
    title: 'The Golden Key',
    zhTitle: '金鑰匙',
    category: 'grimm',
    release: '2027-01-17',
    minutes: 4,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${acBoy(130, 266, 1.4, { arms: 'out' })}${abKey(158, 196, 1.4)}
      ${acBox(260, 266, 1.6)}`, { seed: 1621, sky: 'snow' }),
    pages: [
      {
        en: 'One cold winter day, a poor boy went out into the deep snow to get wood on his sled.',
        zh: '一個寒冷的冬天，一個窮苦的男孩拉著雪橇，走進厚厚的雪地裡去撿木柴。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(60, 246, 1.3)}${wSnowTree(350, 246, 1.2)}
          ${acBoy(150, 266, 1.4)}${acWoodSled(240, 268, 1.2)}`, { seed: 1622, sky: 'snow' }),
      },
      {
        en: 'He was so cold. "I will make a little fire to warm up," he thought. So he dug away the snow.',
        zh: '他好冷喔。「我來生一小堆火取暖吧，」他想。於是他把雪挖開。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(340, 246, 1.3)}
          ${acDigHole(200, 270)}
          ${acBoy(120, 266, 1.4, { arms: 'out' })}`, { seed: 1623, sky: 'snow' }),
      },
      {
        en: 'Under the snow, he found a tiny golden key. "Where there is a key, there must be a lock," he said.',
        zh: '在雪底下，他找到一把小小的金鑰匙。「有鑰匙的話，一定也有鎖，」他說。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${acDigHole(200, 270)}${abKey(200, 262, 1.4)}${jSparkles(1624, 4, [170, 210, 240, 250])}
          ${acBoy(120, 266, 1.4, { arms: 'out' })}`, { seed: 1624, sky: 'snow' }),
      },
      {
        en: 'He dug deeper, and he found a little iron box. He looked and looked, and at last, he found a tiny keyhole.',
        zh: '他再往下挖，找到一個小鐵盒。他找呀找，最後終於找到一個小小的鑰匙孔。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${acDigHole(200, 274)}${acBox(200, 270, 1.4)}
          ${acBoy(110, 266, 1.4, { arms: 'out' })}${abKey(140, 196, 1.2)}`, { seed: 1625, sky: 'snow' }),
      },
      {
        en: 'He put the key in, and he turned it once. Click! Now we must wait until he opens the lid. Then we will see what wonderful things are inside!',
        zh: '他把鑰匙插進去，輕輕一扭。喀！現在我們要等他打開蓋子。到時候，就知道裡面有什麼好東西了！',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${acBox(200, 270, 1.6)}
          ${acBoy(110, 266, 1.4, { arms: 'up' })}
          ${jSparkles(1626, 8, [150, 160, 260, 230])}
          ${speech(230, 120, 70, 'Click!')}`, { seed: 1626, sky: 'snow' }),
      },
    ],
  },
  {
    id: 'grandpa-wooden-bowl',
    title: 'Grandpa\'s Wooden Bowl',
    zhTitle: '爺爺的木碗',
    category: 'grimm',
    release: '2027-01-18',
    minutes: 5,
    cover: scene(`
      ${acHomeRoom()}
      ${acGrandpa(130, 266, 1.4, { arms: 'out' })}${acWoodBowl(160, 216, 1.2)}
      ${acKid(250, 266, 1.3, { arms: 'out', flip: true })}`, { seed: 1631, sky: 'indoor' }),
    pages: [
      {
        en: 'An old grandpa lived with his son, his son\'s wife, and their little boy. His hands shook, and his eyes were weak.',
        zh: '一位老爺爺跟他的兒子、媳婦和小孫子住在一起。他的手會發抖，眼睛也看不太清楚。',
        art: scene(`
          ${acHomeRoom()}
          ${acGrandpa(80, 266, 1.3)}
          ${acDad(170, 266, 1.4)}${acMom(240, 266, 1.4)}${acKid(310, 266, 1.2)}`, { seed: 1632, sky: 'indoor' }),
      },
      {
        en: 'At dinner, Grandpa spilled his soup. One day, his bowl fell and broke. "No more nice bowls for you!" said his son\'s wife.',
        zh: '吃晚餐的時候，爺爺會把湯灑出來。有一天，他的碗掉到地上摔破了。「以後不給你用好碗了！」媳婦說。',
        art: scene(`
          ${acHomeRoom()}
          ${uTable(200, 266, 1.3)}
          ${acGrandpa(110, 266, 1.3, { arms: 'out' })}${acBroken(160, 268, 1.2)}
          ${acMom(300, 266, 1.4, { arms: 'up', flip: true })}`, { seed: 1633, sky: 'indoor' }),
      },
      {
        en: 'So they gave Grandpa a cheap wooden bowl. He had to eat alone in the corner. Sometimes he cried a little.',
        zh: '所以他們給爺爺一個便宜的木碗。他只能一個人坐在角落吃飯。有時候，他會偷偷的掉眼淚。',
        art: scene(`
          ${acHomeRoom()}
          ${chair(80, 266, 1.1)}${acGrandpa(80, 262, 1.2, { eyes: 'closed' })}${acWoodBowl(108, 210, 1)}
          ${uTable(270, 266, 1.1)}${acDad(230, 266, 1.2)}${acMom(310, 266, 1.2)}`, { seed: 1634, sky: 'indoor' }),
      },
      {
        en: 'One evening, the little boy was carving a piece of wood. "What are you making?" asked his mother.',
        zh: '有一天傍晚，小男孩在削一塊木頭。「你在做什麼呀？」媽媽問。',
        art: scene(`
          ${acHomeRoom()}
          ${acKid(180, 266, 1.3, { arms: 'out' })}${acWoodBowl(206, 214, 0.9)}${acChips(170, 270)}
          ${acMom(290, 266, 1.4, { flip: true })}
          ${speech(220, 100, 160, 'What are you making?')}`, { seed: 1635, sky: 'indoor' }),
      },
      {
        en: '"I am making a wooden bowl," said the boy. "When you and Dad are old, you can eat from it."',
        zh: '「我在做木碗，」男孩說，「等你和爸爸老了，你們就可以用它吃飯。」',
        art: scene(`
          ${acHomeRoom()}
          ${acKid(150, 266, 1.3, { arms: 'out' })}${acWoodBowl(176, 214, 1)}
          ${acDad(250, 266, 1.4, { flip: true, eyes: 'closed' })}${acMom(320, 266, 1.4, { flip: true, eyes: 'closed' })}`, { seed: 1636, sky: 'indoor' }),
      },
      {
        en: 'The mother and father looked at each other and began to cry. From that day on, Grandpa always ate with the family at the big table.',
        zh: '爸爸媽媽互相看了看，哭了起來。從那天起，爺爺每天都跟全家人一起坐在大桌子旁吃飯。',
        art: scene(`
          ${acHomeRoom()}
          ${uTable(200, 266, 1.6)}${bowl(160, 196, 0.8, '#e58f4a')}${bowl(240, 196, 0.8, '#7aa6d9')}
          ${acGrandpa(70, 266, 1.3, { arms: 'up' })}${acKid(130, 266, 1.1)}
          ${acDad(270, 266, 1.3, { flip: true })}${acMom(340, 266, 1.3, { flip: true })}`, { seed: 1637, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'anansi-pot-of-wisdom',
    title: 'Anansi and the Pot of Wisdom',
    zhTitle: '安納西與智慧罐',
    category: 'folk',
    release: '2027-01-19',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${acTallTree(300, 250, 0.8)}
      ${acAnansi(150, 266, 2)}${acPot(200, 266, 1.4)}`, { seed: 1641, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, Anansi the spider had a pot full of all the wisdom in the world. "I will keep it all for myself," he said.',
        zh: '很久以前，蜘蛛安納西有一個罐子，裡面裝著全世界所有的智慧。「我要全部留給自己，」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acAnansi(150, 266, 2)}${acPot(220, 266, 1.6)}
          ${acWisdom(1642)}`, { seed: 1642, sky: 'day' }),
      },
      {
        en: 'He wanted to hide the pot at the top of a tall tree. So he tied it to his tummy and began to climb.',
        zh: '他想把罐子藏在一棵高高的樹頂上。於是他把罐子綁在肚子前面，開始往上爬。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acTallTree(220, 250, 0.8)}
          ${acAnansi(190, 200, 1.5)}${acPot(196, 196, 1)}`, { seed: 1643, sky: 'day' }),
      },
      {
        en: 'But the pot was in the way. He slipped and slid down again and again. "This is too hard!" he cried.',
        zh: '可是罐子擋住了他。他一次又一次的滑下來。「這太難了！」他大叫。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acTallTree(220, 250, 0.8)}
          ${acAnansi(190, 250, 1.5, { eyes: 'closed' })}${acPot(196, 246, 1)}
          ${speech(240, 120, 120, 'Too hard!')}`, { seed: 1644, sky: 'day' }),
      },
      {
        en: 'His little son watched him. "Father," he said, "why don\'t you tie the pot on your back? Then you can hold on to the tree."',
        zh: '他的小兒子在旁邊看著。「爸爸，」他說，「你為什麼不把罐子綁在背後呢？這樣你就可以抓住樹了。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acTallTree(250, 250, 0.8)}
          ${acAnansi(130, 266, 1.6)}${acPot(160, 266, 1)}
          ${acSon(70, 266, 1.6)}
          ${speech(20, 120, 140, 'Tie it on your back!')}`, { seed: 1645, sky: 'day' }),
      },
      {
        en: 'Anansi was surprised. "I have all the wisdom in the world, but my little son is wiser than me!" He got so cross that he dropped the pot.',
        zh: '安納西嚇了一跳。「我有全世界的智慧，可是我的小兒子竟然比我還聰明！」他氣得把罐子摔到地上。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acTallTree(250, 250, 0.8)}
          ${acAnansi(150, 236, 1.6)}${acBroken(170, 268, 1.4)}
          ${acSon(70, 266, 1.6)}`, { seed: 1646, sky: 'day' }),
      },
      {
        en: 'The pot broke, and the wisdom flew out everywhere. The wind carried it all over the world. And that is why everyone has a little bit of wisdom today.',
        zh: '罐子破了，裡面的智慧全都飛了出來。風把它吹到世界各地。所以現在，每個人都有一點點智慧喔。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${acWisdom(1647)}${uWind(30, 100, 0.9)}
          ${kFolk(250, 266, 1.1, 1, { arms: 'up' })}${kFolk(310, 266, 1.1, 2, { arms: 'up' })}${kFolk(360, 266, 1, 4)}
          ${acAnansi(110, 266, 1.6)}${acSon(60, 266, 1.6)}`, { seed: 1647, sky: 'day' }),
      },
    ],
  },
);
