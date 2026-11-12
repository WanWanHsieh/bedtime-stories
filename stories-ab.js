// Daily stories batch ab (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ab to avoid clashing with other batches). Uses earlier batch helpers too.
// The mice and the elephants.
function abMouseKing(x, y, s = 1, o = {}) {
  const hx = x + (o.flip ? -8 : 8) * s, hy = y - 30 * s;
  return `${mouse(x, y, s, o)}<path d="M${hx - 6 * s},${hy} v${-7 * s} l${3 * s},${4 * s} l${3 * s},${-6 * s} l${3 * s},${6 * s} l${3 * s},${-4 * s} v${7 * s} Z" fill="${C.gold}"/>`;
}
function abNet(x, y, w = 200, h = 130) {
  let lines = '';
  for (let i = 0; i <= w; i += 20) lines += `<path d="M${x + i},${y - h} Q${x + i + 6},${y - h / 2} ${x + i},${y}" stroke="#c9a060" stroke-width="2.4" fill="none"/>`;
  for (let j = 0; j <= h; j += 20) lines += `<path d="M${x},${y - j} H${x + w}" stroke="#c9a060" stroke-width="2.4"/>`;
  return lines;
}
function abNetBits(x, y) {
  return [[0, 0], [24, 4], [-20, 6], [44, -2], [-40, 2]].map(([a, b]) => `<path d="M${x + a},${y + b} l10,-4 M${x + a + 2},${y + b - 6} l4,8" stroke="#c9a060" stroke-width="2.4"/>`).join('');
}
function abMice(x, y, n = 5, s = 0.7) {
  let out = '';
  for (let i = 0; i < n; i++) out += mouse(x + i * 30 * s * 1.6, y + (i % 2) * 6, s, { flip: i % 2 === 1 });
  return out;
}

// The lad who went to the North Wind.
function abLad(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#e8a03a', legs: '#4a5a7a', hair: C.hairBrown, hat: 'cap', hatColor: '#4f86d6', ...o });
}
function abNorthWind(x, y, s = 1) {
  return `${cloud(x, y, s, { face: true, eyes: 'open' })}<path d="M${x + 20 * s},${y + 6 * s} q${30 * s},${-10 * s} ${60 * s},0 M${x + 24 * s},${y + 18 * s} q${30 * s},${-10 * s} ${54 * s},0" stroke="#e8f2fb" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`;
}
function abCloth(x, y, s = 1, food = false) {
  return wrap(x, y, s, false, `<path d="M-60,0 L-50,-16 H50 L60,0 Z" fill="#f4f0e6" stroke="#d9473f" stroke-width="2"/><path d="M-40,-8 h80" stroke="#d9473f" stroke-width="1.5" stroke-dasharray="4 4"/>
    ${food ? `${mBread(-30, -12, 0.7)}${bowl(5, -12, 0.7, '#e58f4a')}${lCake(35, -12, 0.8)}` : ''}`);
}
function abInnkeeper(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#7a5ab8', legs: '#2b2430', hair: C.hairBlack, beard: C.hairBlack, ...o });
}
function abStick(x, y, s = 1) {
  return `<g transform="rotate(-25 ${x} ${y})"><rect x="${x - 3 * s}" y="${y - 60 * s}" width="${6 * s}" height="${60 * s}" rx="${3 * s}" fill="#9a6b3f"/></g>${wMotion(x - 10, y - 50 * s)}`;
}
function abInn(x, y, s = 1) {
  return `${house(x, y, s)}<rect x="${x - 26 * s}" y="${y - 100 * s}" width="${52 * s}" height="${16 * s}" rx="3" fill="#f4ead8" stroke="#7a4f2c"/><text x="${x}" y="${y - 88 * s}" text-anchor="middle" font-size="${11 * s}" font-weight="700" fill="#7a4f2c" font-family="sans-serif">INN</text>`;
}

// The seven ravens.
function abRaven(x, y, s = 1) { return lBird(x, y, s, '#2b2430'); }
function abRavens(x, y, n = 7, s = 1.2) {
  return Array.from({ length: n }, (_, i) => abRaven(x + i * 40, y + (i % 2) * 18, s)).join('');
}
function abSister(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#4fb0a8', hair: C.hairBlack, hairStyle: 'braids', ...o });
}
function abBrother(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { adult: i < 4, dress: false, top: ['#2b2430', '#3a3a4a', '#4a4a5a', '#2b2430', '#3a3a4a', '#4a4a5a', '#2b2430'][i], legs: '#5a4a3a', hair: [C.hairBlack, C.hairBrown][i % 2], ...o });
}
function abGlassMountain(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-150,0 L-40,-170 L0,-140 L60,-200 L170,0 Z" fill="#cfe8fa" stroke="#9fd0f0" stroke-width="3"/><path d="M-40,-150 L-80,-80 M60,-180 L30,-100 M100,-100 L130,-40" stroke="#fff" stroke-width="4" opacity=".7"/>
    <path d="M-20,0 V-50 Q0,-70 20,-50 V0 Z" fill="#8a6a9a"/>`);
}
function abKey(x, y, s = 1) {
  return wrap(x, y, s, false, `<circle cx="0" cy="-20" r="6" fill="none" stroke="${C.gold}" stroke-width="3"/><path d="M0,-14 V4 M0,0 h5 M0,-5 h4" stroke="${C.gold}" stroke-width="3"/>`);
}
function abTinyTable(x, y) {
  let cups = '';
  for (let i = 0; i < 7; i++) cups += `<ellipse cx="${x - 60 + i * 20}" cy="${y - 44}" rx="7" ry="2.4" fill="#f4f0e6"/><rect x="${x - 63 + i * 20}" y="${y - 54}" width="6" height="9" rx="2" fill="#c9a0d8"/>`;
  return `${uTable(x, y, 0.8)}${cups}`;
}
function abRing(x, y, s = 1) {
  return `<circle cx="${x}" cy="${y}" r="${5 * s}" fill="none" stroke="${C.gold}" stroke-width="${2.4 * s}"/><circle cx="${x}" cy="${y - 5 * s}" r="${2 * s}" fill="#d9473f"/>`;
}

// The fox and the cat.
function abHole(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="0" rx="34" ry="14" fill="#5a3f2b"/><ellipse cx="0" cy="2" rx="24" ry="9" fill="#2b2018"/>`);
}

// The rabbit in the moon.
function abMoonRabbit(x, y, r = 60) {
  return `<circle cx="${x}" cy="${y}" r="${r + 14}" fill="${C.moon}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.moon}"/>
    <g opacity=".35">${bunny(x, y + r * 0.55, r / 60, { fur: '#b8a878' })}</g>`;
}
function abGrass(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-10,0 q2,-14 -4,-22 M-4,0 q0,-16 4,-26 M2,0 q2,-12 10,-18 M8,0 q4,-10 12,-12" stroke="#5fae5a" stroke-width="3" fill="none" stroke-linecap="round"/>`);
}

STORIES.push(
  {
    id: 'mice-and-elephants',
    title: 'The Mice and the Elephants',
    zhTitle: '老鼠和大象',
    category: 'folk',
    release: '2027-01-10',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${xElephant(150, 266, 1.3)}
      ${abMouseKing(290, 266, 1.4, { flip: true })}${abMice(310, 270, 2, 0.8)}`, { seed: 1551, sky: 'day' }),
    pages: [
      {
        en: 'Many mice lived near a lake. Every day, a big group of elephants walked through their village to drink water.',
        zh: '很多老鼠住在一個湖邊。每天，一大群大象都會走過他們的村子去喝水。',
        art: scene(`
          ${ground(235, C.grassDay)}${kRiver(270)}
          ${xElephant(110, 262, 1)}${xElephant(260, 262, 1.1)}
          ${abMice(30, 262, 3, 0.6)}`, { seed: 1552, sky: 'day' }),
      },
      {
        en: 'The elephants\' big feet stepped on the mice\'s homes. "Please walk another way," said the mouse king. The elephant king agreed.',
        zh: '大象的大腳踩壞了老鼠的家。「請你們走別條路吧，」老鼠國王說。大象國王答應了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(260, 266, 1.4, { flip: true })}
          ${abMouseKing(110, 266, 1.6)}
          ${speech(10, 110, 190, 'Please walk another way.')}`, { seed: 1553, sky: 'day' }),
      },
      {
        en: 'One day, hunters caught the elephants in strong nets. The elephants pulled and pulled, but they could not get free.',
        zh: '有一天，獵人用堅固的網子抓住了大象。大象拉呀拉，可是怎麼也掙脫不了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(40, 246, 1.3, C.treeDay)}${tree(370, 246, 1.2, C.treeDay)}
          ${xElephant(200, 266, 1.4, { eyes: 'closed' })}
          ${abNet(90, 268, 240, 150)}`, { seed: 1554, sky: 'dusk' }),
      },
      {
        en: 'The elephant king remembered the mice. He sent a young elephant to ask them for help.',
        zh: '大象國王想起了老鼠。他派一隻小象去請老鼠幫忙。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(140, 266, 0.9)}
          ${abMouseKing(280, 266, 1.6, { flip: true })}${abMice(320, 270, 2, 0.7)}
          ${speech(70, 110, 100, 'Help us!')}`, { seed: 1555, sky: 'dusk' }),
      },
      {
        en: 'All the mice came running. They chewed and chewed the ropes with their sharp teeth. Snip, snap! The nets fell open.',
        zh: '所有的老鼠都跑來了。他們用尖尖的牙齒咬呀咬，把繩子咬斷。喀嚓、喀嚓！網子破開了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(200, 250, 1.3)}
          ${abNet(100, 268, 220, 140)}
          ${abMice(110, 272, 6, 0.7)}`, { seed: 1556, sky: 'dusk' }),
      },
      {
        en: 'The elephants were free! "Thank you, little friends," they said. "Even small friends can be a big help."',
        zh: '大象自由了！「謝謝你們，小朋友們，」他們說，「就算是小小的朋友，也能幫上大忙。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(110, 266, 1.2)}${xElephant(330, 266, 1, { flip: true })}
          ${abMouseKing(200, 266, 1.4)}${abMice(230, 270, 2, 0.7)}
          ${abNetBits(200, 288)}`, { seed: 1557, sky: 'day' }),
      },
    ],
  },
  {
    id: 'lad-and-north-wind',
    title: 'The Boy Who Went to the North Wind',
    zhTitle: '男孩和北風',
    category: 'folk',
    release: '2027-01-11',
    minutes: 6,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${abNorthWind(260, 90, 1.8)}
      ${abLad(130, 266, 1.4, { arms: 'up' })}`, { seed: 1561, sky: 'snow' }),
    pages: [
      {
        en: 'A boy\'s mother sent him to get some flour. But on the way home, the North Wind blew all the flour away!',
        zh: '男孩的媽媽叫他去拿一些麵粉。可是在回家的路上，北風把麵粉全部吹走了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${abNorthWind(300, 80, 1.4)}
          ${abLad(150, 266, 1.4, { arms: 'up' })}${mSack(200, 266, 1)}
          ${wFeathers(1562, [40, 120, 240, 220], 20)}`, { seed: 1562, sky: 'day' }),
      },
      {
        en: 'The boy walked all the way to the North Wind\'s house. "Please give us back our flour," he said. "We have nothing else to eat."',
        zh: '男孩一路走到北風的家。「請把我們的麵粉還給我們，」他說，「我們沒有別的東西可以吃了。」',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(50, 246, 1.2)}${wSnowTree(360, 246, 1.3)}
          ${abNorthWind(260, 100, 1.8)}
          ${abLad(130, 266, 1.4, { arms: 'out' })}`, { seed: 1563, sky: 'snow' }),
      },
      {
        en: '"I cannot give back the flour," said the North Wind. "But take this magic cloth. Say, \'Cloth, spread yourself!\' and it will be full of food."',
        zh: '「我沒辦法把麵粉還給你，」北風說，「可是你把這條魔法桌巾拿去。只要說『桌巾，鋪開來！』上面就會擺滿吃的。」',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${abNorthWind(280, 90, 1.6)}
          ${abLad(110, 266, 1.4, { arms: 'out' })}
          ${abCloth(220, 266, 1, true)}`, { seed: 1564, sky: 'snow' }),
      },
      {
        en: 'On the way home, the boy stayed at an inn. He showed the magic cloth to the innkeeper. That night, the innkeeper took it and left an ordinary cloth instead.',
        zh: '回家的路上，男孩住在一家旅店。他把魔法桌巾拿給旅店老闆看。那天晚上，老闆把它偷偷換成一條普通的桌巾。',
        art: scene(`
          ${ground(250, C.grass)}
          ${abInn(270, 252, 1.3)}
          ${abInnkeeper(120, 270, 1.4, { arms: 'out' })}${abCloth(150, 230, 0.6)}`, { seed: 1565, sky: 'night' }),
      },
      {
        en: 'At home, the cloth did not work. So the North Wind gave him a goat that made gold coins. But the innkeeper took the goat too!',
        zh: '回到家，桌巾一點用都沒有。於是北風又送他一隻會變出金幣的山羊。可是旅店老闆又把山羊偷走了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${abInn(320, 246, 1.1)}
          ${kGoat(170, 266, 1.3)}${wGoldDots(200, 266, 1.2)}
          ${abInnkeeper(250, 266, 1.4, { arms: 'out', flip: true })}`, { seed: 1566, sky: 'dusk' }),
      },
      {
        en: 'At last, the North Wind gave him a magic stick. "Say, \'Stick, chase him!\' and it will chase anyone who is not honest."',
        zh: '最後，北風送他一根魔法棍子。「只要說『棍子，追他！』它就會去追不誠實的人。」',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${abNorthWind(280, 90, 1.6)}
          ${abLad(130, 266, 1.4, { arms: 'up' })}
          ${abStick(190, 230, 1)}`, { seed: 1567, sky: 'snow' }),
      },
      {
        en: 'At the inn, the innkeeper tried to take the stick. "Stick, chase him!" said the boy. The stick chased the innkeeper round and round, until he gave back the cloth and the goat. Then the boy went home, and his family never went hungry again.',
        zh: '到了旅店，老闆又想偷棍子。「棍子，追他！」男孩說。棍子追著老闆跑呀跑，一直追到他把桌巾和山羊都還回來。然後男孩回家了，他們家再也沒有餓過肚子。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${abInn(330, 246, 1)}
          ${abInnkeeper(220, 266, 1.4, { arms: 'up' })}${abStick(170, 200, 1)}
          ${abLad(80, 266, 1.3, { arms: 'up' })}${kGoat(280, 268, 0.8, { flip: true })}`, { seed: 1568, sky: 'day' }),
      },
    ],
  },
  {
    id: 'seven-ravens',
    title: 'The Seven Ravens',
    zhTitle: '七隻烏鴉',
    category: 'grimm',
    release: '2027-01-12',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${abRavens(70, 80, 7, 1.4)}
      ${abSister(200, 266, 1.4, { arms: 'up' })}`, { seed: 1571, sky: 'dusk' }),
    pages: [
      {
        en: 'A father had seven sons and one little daughter. One day, he was angry with his sons, and he shouted, "I wish you were all ravens!"',
        zh: '一位爸爸有七個兒子和一個小女兒。有一天，他對兒子們很生氣，大叫：「真希望你們都變成烏鴉！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(350, 246, 0.9)}
          ${mMiller(60, 266, 1.3, { arms: 'up', hat: null })}
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => abBrother(120 + i * 34, 266, 0.9, i)).join('')}`, { seed: 1572, sky: 'day' }),
      },
      {
        en: 'Whoosh! Seven black ravens flew up into the sky. The father was very sorry, but the ravens were gone.',
        zh: '咻！七隻黑色的烏鴉飛上了天空。爸爸非常後悔，可是烏鴉已經飛走了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(350, 246, 0.9)}
          ${abRavens(100, 70, 7, 1.3)}
          ${mMiller(110, 266, 1.4, { eyes: 'closed', hat: null })}`, { seed: 1573, sky: 'dusk' }),
      },
      {
        en: 'When the girl grew up, she set out to find her brothers. She walked and walked, all the way to the end of the world.',
        zh: '女孩長大以後，出發去找她的哥哥們。她走呀走，一直走到世界的盡頭。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.2, C.treeDay)}${tree(340, 246, 1.4, C.treeDay)}
          ${abSister(200, 266, 1.4)}${lBasket(222, 230, 0.8)}`, { seed: 1574, sky: 'dusk' }),
      },
      {
        en: 'The sun was too hot, and the moon was too cold. But the kind stars gave her a little key. "It opens the glass mountain," they said.',
        zh: '太陽太熱了，月亮又太冷了。可是好心的星星們給了她一把小鑰匙。「它可以打開玻璃山，」星星們說。',
        art: scene(`
          ${ground(250, C.grass)}
          ${starKid(110, 110, 0.9)}${starKid(200, 80, 0.8)}${starKid(290, 120, 0.9)}
          ${abSister(200, 270, 1.4, { arms: 'up' })}${abKey(222, 186, 1.2)}`, { seed: 1575, sky: 'night', showMoon: false }),
      },
      {
        en: 'At the glass mountain, she opened the door with the key. Inside, there were seven little plates and seven little cups. She dropped her ring into the last cup.',
        zh: '到了玻璃山，她用鑰匙打開門。裡面有七個小盤子和七個小杯子。她把她的戒指放進最後一個杯子裡。',
        art: scene(`
          <rect width="400" height="300" fill="#cfe8fa"/><rect y="236" width="400" height="64" fill="#a8d4f0"/>
          ${abTinyTable(200, 266)}${abRing(262, 216, 1)}
          ${abSister(320, 266, 1.4, { flip: true, arms: 'out' })}`, { seed: 1576, sky: 'indoor' }),
      },
      {
        en: 'The seven ravens flew home. The youngest one found the ring in his cup. "This is our sister\'s ring!" he cried.',
        zh: '七隻烏鴉飛回家了。最小的那隻在他的杯子裡發現了戒指。「這是我們妹妹的戒指！」他大叫。',
        art: scene(`
          <rect width="400" height="300" fill="#cfe8fa"/><rect y="236" width="400" height="64" fill="#a8d4f0"/>
          ${abTinyTable(200, 266)}${abRing(262, 200, 1.3)}
          ${abRavens(70, 120, 6, 1.3)}${abRaven(262, 222, 1.4)}
          ${speech(220, 40, 160, 'Our sister\'s ring!')}`, { seed: 1577, sky: 'indoor' }),
      },
      {
        en: 'The girl came out, and the ravens turned back into her brothers! They all hugged her, and they went home together, happy at last.',
        zh: '女孩走了出來，烏鴉們就變回了她的哥哥！大家都抱住她，最後開開心心的一起回家了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${abGlassMountain(300, 250, 0.7)}
          ${[0, 1, 2].map((i) => abBrother(50 + i * 40, 266, 1, i, { arms: 'up' })).join('')}
          ${abSister(200, 266, 1.3, { arms: 'up' })}
          ${[3, 4, 5, 6].map((i) => abBrother(250 + (i - 3) * 40, 266, 1, i, { arms: 'up', flip: true })).join('')}`, { seed: 1578, sky: 'day' }),
      },
    ],
  },
  {
    id: 'fox-and-cat',
    title: 'The Fox and the Cat',
    zhTitle: '狐狸和貓',
    category: 'grimm',
    release: '2027-01-13',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${aaBigTree(280, 250, 1)}${cat(270, 140, 1)}
      ${fox(110, 266, 1.2)}`, { seed: 1581, sky: 'day' }),
    pages: [
      {
        en: 'A cat met a fox in the forest. "Good morning, Mr. Fox," she said politely. "How are you today?"',
        zh: '一隻貓在森林裡遇到一隻狐狸。「早安，狐狸先生，」她很有禮貌的說，「你今天好嗎？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.3, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${cat(150, 266, 1.3)}${fox(260, 266, 1.2, { flip: true })}
          ${speech(70, 110, 130, 'Good morning!')}`, { seed: 1582, sky: 'day' }),
      },
      {
        en: 'The fox was very proud. "I know a hundred tricks," he said. "How many tricks do you know?"',
        zh: '狐狸很驕傲。「我會一百種把戲，」他說，「你會幾種把戲？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cat(130, 266, 1.3)}${fox(260, 266, 1.3, { flip: true })}
          ${speech(200, 90, 150, 'A hundred tricks!')}`, { seed: 1583, sky: 'day' }),
      },
      {
        en: '"I know only one trick," said the cat. The fox laughed. "Only one? Poor little cat!"',
        zh: '「我只會一種把戲，」貓說。狐狸哈哈大笑。「只有一種？可憐的小貓！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cat(130, 266, 1.3)}${fox(260, 266, 1.3, { flip: true, eyes: 'closed' })}
          ${speech(60, 110, 100, 'Only one.')}${speech(230, 90, 90, 'Ha ha!')}`, { seed: 1584, sky: 'day' }),
      },
      {
        en: 'Just then, some hunters came with their dogs. Whoosh! The cat jumped up into a tall tree. That was her one trick!',
        zh: '就在這時候，獵人帶著他們的狗來了。咻！貓跳上一棵高高的樹。這就是她唯一的把戲！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(280, 250, 1)}${cat(270, 140, 1)}
          ${fox(170, 266, 1.1, { flip: true })}
          ${dog(60, 266, 1.1)}`, { seed: 1585, sky: 'day' }),
      },
      {
        en: 'The fox tried trick after trick, but the dogs kept running after him. "Mr. Fox, open your bag of tricks!" called the cat. At last, the fox dove into a hole, just in time.',
        zh: '狐狸用了一個又一個把戲，可是狗還是一直追著他。「狐狸先生，打開你的把戲袋呀！」貓大喊。最後，狐狸及時鑽進一個洞裡。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(330, 250, 0.9)}${cat(320, 150, 0.9)}
          ${abHole(200, 268, 1)}${fox(200, 262, 0.9)}
          ${dog(60, 266, 1.1)}${dog(120, 268, 0.9)}
          ${speech(220, 60, 170, 'Open your bag of tricks!')}`, { seed: 1586, sky: 'day' }),
      },
      {
        en: 'After that, the fox never laughed at the cat again. One good trick can be better than a hundred.',
        zh: '從那以後，狐狸再也不笑貓了。一種好用的把戲，可能比一百種還有用。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cat(150, 266, 1.3)}${fox(260, 266, 1.2, { flip: true })}
          ${flowers(1587, 272, 8)}`, { seed: 1587, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'rabbit-in-moon',
    title: 'The Rabbit in the Moon',
    zhTitle: '月亮上的兔子',
    category: 'folk',
    release: '2027-01-14',
    minutes: 5,
    cover: scene(`
      ${ground(250, C.grass)}
      ${abMoonRabbit(200, 110, 70)}
      ${bunny(200, 272, 1.1)}`, { seed: 1591, sky: 'night', showMoon: false }),
    pages: [
      {
        en: 'Long ago, a rabbit, a monkey, and a fox were good friends. They lived together in the forest.',
        zh: '很久以前，一隻兔子、一隻猴子和一隻狐狸是好朋友。他們一起住在森林裡。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.3, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${bunny(140, 266, 1.2)}${uMonkey(210, 266, 1.4)}${fox(280, 266, 1.1, { flip: true })}`, { seed: 1592, sky: 'day' }),
      },
      {
        en: 'One day, a tired old man came to them. "I am so hungry," he said. "Do you have any food for me?"',
        zh: '有一天，一位很累的老爺爺來找他們。「我好餓喔，」他說，「你們有東西給我吃嗎？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uOldMan(300, 266, 1.4, { flip: true })}
          ${bunny(110, 266, 1.1)}${uMonkey(160, 266, 1.3)}${fox(220, 266, 1, { flip: false })}
          ${speech(240, 80, 130, 'I am so hungry.')}`, { seed: 1593, sky: 'dusk' }),
      },
      {
        en: 'The monkey climbed a tree and brought back fruit. The fox caught a fish in the river.',
        zh: '猴子爬上樹，摘了水果回來。狐狸在河裡抓到一條魚。',
        art: scene(`
          ${ground(225, C.grassDay)}${kRiver(260)}
          ${vFruitTree(90, 232, 0.9)}${uMonkey(110, 140, 1.2)}
          ${fox(260, 250, 1.1, { flip: true })}${fFish(228, 210, '#f2c14e', 0.9)}`, { seed: 1594, sky: 'dusk' }),
      },
      {
        en: 'The little rabbit looked and looked, but she could only find grass. "People do not eat grass," she thought sadly.',
        zh: '小兔子找呀找，可是她只找得到草。「人是不吃草的，」她難過的想。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${abGrass(120, 268, 1.2)}${abGrass(280, 270, 1.2)}${abGrass(330, 266, 1)}
          ${bunny(200, 266, 1.4, { eyes: 'closed' })}`, { seed: 1595, sky: 'dusk' }),
      },
      {
        en: 'So the rabbit sat close to the old man by the fire. "I have no food to give you," she said, "but I can keep you warm and tell you stories all night."',
        zh: '於是兔子坐在火堆旁邊，靠著老爺爺。「我沒有吃的可以給你，」她說，「可是我可以讓你暖暖的，整晚講故事給你聽。」',
        art: scene(`
          ${ground(250, C.grass)}
          ${mFire(200, 270, 1.3)}
          ${uOldMan(100, 270, 1.4)}
          ${bunny(280, 270, 1.2, { flip: true })}
          ${fNotes(270, 170)}`, { seed: 1596, sky: 'night' }),
      },
      {
        en: 'The old man smiled. He was really the Man in the Moon! "You have the kindest heart of all," he said. He took the rabbit up to the moon. Look at the full moon, and you can still see her there.',
        zh: '老爺爺笑了。原來他是月亮上的老公公！「你的心是最善良的，」他說。他把兔子帶到了月亮上。看看圓圓的月亮，你現在還看得到她喔。',
        art: scene(`
          ${ground(250, C.grass)}
          ${abMoonRabbit(220, 110, 70)}
          ${uMonkey(110, 272, 1.2)}${fox(320, 272, 1, { flip: true })}`, { seed: 1597, sky: 'night', showMoon: false }),
      },
    ],
  },
);
