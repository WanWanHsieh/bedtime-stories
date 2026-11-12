// Daily stories batch y (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with y to avoid clashing with other batches). Uses earlier batch helpers too.
// The star money.
function yGirl(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#c9a0d8', hair: C.hairGold, hairStyle: 'long', ...o });
}
function yBeggarKid(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { top: ['#9a9aa6', '#a8885a', '#7a8a9a'][i % 3], dress: i === 1, legs: '#5a4a3a', hair: [C.hairBrown, C.hairBlack, C.hairGold][i % 3], ...o });
}
function yCoin(x, y, s = 1) {
  return `<circle cx="${x}" cy="${y}" r="${6 * s}" fill="#e8eef4" stroke="#a8b4c4" stroke-width="${1.4 * s}"/><path d="M${x - 2 * s},${y - 2 * s} l${3 * s},${-2 * s}" stroke="#fff" stroke-width="${1.4 * s}"/>`;
}
function yFallingStars(seed, n = 14, box = [30, 30, 370, 230]) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
    out += i % 2
      ? `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(.7)"><polygon points="${starPoints(9, 4)}" fill="${C.star}"/></g><path d="M${(x - 4).toFixed(0)},${(y - 10).toFixed(0)} l-8,-16" stroke="${C.star}" stroke-width="1.6" opacity=".6"/>`
      : yCoin(x.toFixed(0), y.toFixed(0), 1.1);
  }
  return out;
}
function yCoinPile(x, y) {
  return [[-14, 0], [0, 0], [14, 0], [-7, -6], [7, -6], [0, -12]].map(([a, b]) => yCoin(x + a, y + b, 1.1)).join('');
}

// Hans in luck.
function yHans(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#4fa06a', legs: '#5a4a3a', hair: C.hairGold, hat: 'cap', hatColor: '#d9473f', ...o });
}
function yGoldLump(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-16,0 q-6,-14 4,-22 q10,-8 22,-2 q10,8 4,24 Z" fill="${C.gold}" stroke="#c99a2a" stroke-width="2"/><path d="M-6,-16 q4,-4 10,-2" stroke="#fff6c8" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
}
function yGrindstone(x, y, s = 1) {
  return wrap(x, y, s, false, `<circle cx="0" cy="-22" r="22" fill="#9a9aa6" stroke="#6a6a76" stroke-width="3"/><circle cx="0" cy="-22" r="5" fill="#6a6a76"/>`);
}
function yHeavy(x, y) {
  return `<path d="M${x},${y} q-4,6 0,8 q4,-2 0,-8 Z" fill="#7ab4e8"/><path d="M${x + 10},${y - 6} q-3,5 0,7 q3,-2 0,-7 Z" fill="#7ab4e8"/>`;
}

// The wolf and the crane.
function yCrane(x, y, s = 1, o = {}) {
  return `${uStork(x, y, s, o)}<circle cx="${x + (o.flip ? -16 : 16) * s}" cy="${y - 90 * s}" r="${3.4 * s}" fill="#d9473f"/>`;
}
function yLump(x, y) {
  return `<path d="M${x - 8},${y} h16" stroke="#f4f0e6" stroke-width="5" stroke-linecap="round"/><circle cx="${x - 9}" cy="${y - 2}" r="3" fill="#f4f0e6"/><circle cx="${x - 9}" cy="${y + 2}" r="3" fill="#f4f0e6"/><circle cx="${x + 9}" cy="${y - 2}" r="3" fill="#f4f0e6"/><circle cx="${x + 9}" cy="${y + 2}" r="3" fill="#f4f0e6"/>`;
}

// Why the bear has a stumpy tail.
function yTail(x, y, s = 1, len = 70) {
  return `<path d="M${x},${y} q${-len * 0.5 * s},${-6 * s} ${-len * s},${10 * s}" stroke="${C.bear}" stroke-width="${14 * s}" fill="none" stroke-linecap="round"/>`;
}
function yIce(y = 245) {
  return `${ground(y, '#dfeef8')}<path d="M0,${y + 10} H400" stroke="#bfdcef" stroke-width="2"/>`;
}
function yHole(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${30 * s}" ry="${9 * s}" fill="#2a5a8a" stroke="#f4f8ff" stroke-width="3"/>`;
}
function yFishString(x, y, s = 1) {
  return `<path d="M${x},${y} v${40 * s}" stroke="#7a4f2c" stroke-width="2"/>${[0, 1, 2].map((k) => fFish(x, y + (14 + k * 12) * s, ['#f2c14e', '#f4a7c2', '#7ab4e8'][k], 0.6 * s)).join('')}`;
}

// The tiger and the dried persimmon.
function yTiger(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const O = '#e8913a', S = '#2b2430';
  return wrap(x, y, s, flip, `
    <path d="M-30,-26 Q-52,-30 -48,-52" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-44,-36 l6,2 M-48,-46 l6,1" stroke="${S}" stroke-width="2.4"/>
    ${[-22, -10, 10, 22].map((lx) => `<rect x="${lx - 5}" y="-16" width="10" height="16" rx="4" fill="${O}"/>`).join('')}
    <ellipse cx="0" cy="-28" rx="34" ry="17" fill="${O}"/>
    ${[-20, -8, 4].map((sx) => `<path d="M${sx},-44 q4,10 0,18" stroke="${S}" stroke-width="3" fill="none"/>`).join('')}
    <polygon points="18,-62 22,-74 30,-64" fill="${O}"/><polygon points="36,-64 44,-74 46,-60" fill="${O}"/>
    <circle cx="32" cy="-48" r="17" fill="${O}"/>
    <path d="M24,-62 q4,4 0,8 M40,-62 q-4,4 0,8" stroke="${S}" stroke-width="2" fill="none"/>
    <ellipse cx="38" cy="-40" rx="10" ry="7" fill="#fff6e6"/>
    <polygon points="41,-45 47,-45 44,-41" fill="${C.ink}"/>
    ${eye(28, -52, eyes === 'closed', 2.2)}${eye(40, -52, eyes === 'closed', 2.2)}`);
}
function yPersimmon(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-8" rx="10" ry="8" fill="#e8783a"/><path d="M-6,-15 l6,3 l6,-3 l-2,4 l-4,-1 l-4,1 Z" fill="#4f7a3a"/><path d="M-4,-10 q2,-2 4,0" stroke="#ffb27a" stroke-width="1.4" fill="none"/>`);
}
function yMom(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#f4ecd8', hair: C.hairBlack, hairStyle: 'bun', ...o });
}
function yThief(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#3a3a4a', legs: '#2b2430', hair: C.hairBlack, hood: '#3a3a4a', ...o });
}
function yNightHouse(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-70" y="-80" width="140" height="80" fill="#c9a878"/><path d="M-90,-78 Q0,-130 90,-78 Z" fill="#5a4a3a"/>
    <rect x="-50" y="-60" width="40" height="34" fill="${C.window}"/><path d="M-30,-60 v34 M-50,-43 h40" stroke="#8a6a4a" stroke-width="2"/>
    <rect x="16" y="-50" width="30" height="50" fill="#7a4f2c"/>`);
}

STORIES.push(
  {
    id: 'star-money',
    title: 'The Star Money',
    zhTitle: '星星銀幣',
    category: 'grimm',
    release: '2026-12-26',
    minutes: 5,
    cover: scene(`
      ${ground(250, C.grass)}
      ${tree(60, 252, 1.3)}${tree(350, 252, 1.2)}
      ${yFallingStars(1371, 16)}
      ${yGirl(200, 270, 1.4, { arms: 'up' })}`, { seed: 1371, sky: 'night' }),
    pages: [
      {
        en: 'There was once a little girl who had no mother, no father, and no home. All she had were the clothes she wore and one piece of bread.',
        zh: '從前有一個小女孩，她沒有媽媽，沒有爸爸，也沒有家。她只有身上穿的衣服，還有一塊麵包。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.2, C.treeDay)}${tree(350, 246, 1.3, C.treeDay)}
          ${yGirl(200, 266, 1.4, { hat: 'cap', hatColor: '#d9473f', arms: 'out' })}${mBread(226, 196, 0.8)}`, { seed: 1372, sky: 'day' }),
      },
      {
        en: 'She walked out into the fields. A poor old man said, "I am so hungry." So she gave him her bread.',
        zh: '她走到田野裡。一個可憐的老爺爺說：「我好餓喔。」於是她把她的麵包送給他。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uOldMan(270, 266, 1.3, { flip: true, arms: 'out' })}
          ${yGirl(150, 266, 1.4, { hat: 'cap', hatColor: '#d9473f', arms: 'out' })}${mBread(210, 200, 0.8)}
          ${speech(240, 90, 120, 'I am so hungry.')}`, { seed: 1373, sky: 'day' }),
      },
      {
        en: 'Then a little boy cried, "My head is so cold!" So she gave him her red hat.',
        zh: '接著一個小男孩哭著說：「我的頭好冷！」於是她把她的紅帽子送給他。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(360, 246, 1.2, C.treeDay)}
          ${yGirl(140, 266, 1.4, { arms: 'out' })}
          ${yBeggarKid(250, 266, 1.3, 0, { flip: true, hat: 'cap', hatColor: '#d9473f' })}`, { seed: 1374, sky: 'dusk' }),
      },
      {
        en: 'Later, two more children were shivering in the cold wind. She gave one her coat and the other her scarf.',
        zh: '後來，又有兩個孩子在冷風裡發抖。她把外套給了一個孩子，把圍巾給了另一個。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uWind(40, 120, 0.9)}
          ${yBeggarKid(90, 266, 1.3, 1)}${yBeggarKid(310, 266, 1.3, 2, { flip: true })}
          ${yGirl(200, 266, 1.4, { arms: 'out' })}`, { seed: 1375, sky: 'dusk' }),
      },
      {
        en: 'Night came. The girl stood all alone in the dark forest. She had nothing left, but her heart was warm.',
        zh: '天黑了。女孩一個人站在黑黑的森林裡。她什麼都沒有了，可是她的心是暖暖的。',
        art: scene(`
          ${ground(250, C.grass)}
          ${tree(50, 252, 1.4)}${tree(120, 252, 1.1)}${tree(300, 252, 1.2)}${tree(360, 252, 1.5)}
          ${yGirl(210, 270, 1.4)}`, { seed: 1376, sky: 'night' }),
      },
      {
        en: 'Suddenly, the stars began to fall from the sky. They turned into shiny silver coins! She gathered them up, and she was never poor again.',
        zh: '突然，天上的星星開始掉下來。它們變成了一枚枚亮晶晶的銀幣！她把銀幣撿起來，從此以後再也不窮了。',
        art: scene(`
          ${ground(250, C.grass)}
          ${tree(50, 252, 1.4)}${tree(360, 252, 1.5)}
          ${yFallingStars(1377, 18)}
          ${yGirl(200, 270, 1.4, { arms: 'up' })}${yCoinPile(270, 270)}`, { seed: 1377, sky: 'night' }),
      },
    ],
  },
  {
    id: 'hans-in-luck',
    title: 'Hans in Luck',
    zhTitle: '幸運的漢斯',
    category: 'grimm',
    release: '2026-12-27',
    minutes: 6,
    cover: scene(`
      ${wRoad()}
      ${yHans(170, 270, 1.4, { arms: 'up' })}
      ${oGoose(270, 270, 1.2, true)}`, { seed: 1381, sky: 'day' }),
    pages: [
      {
        en: 'Hans worked for seven years. His master gave him a lump of gold as big as his head. "Thank you!" said Hans, and he started walking home.',
        zh: '漢斯工作了七年。他的主人給他一塊跟他的頭一樣大的金子。「謝謝您！」漢斯說，然後他就出發走路回家了。',
        art: scene(`
          ${wRoad()}
          ${mMiller(110, 270, 1.3)}
          ${yHans(230, 270, 1.4, { arms: 'out' })}${yGoldLump(258, 200, 1.4)}`, { seed: 1382, sky: 'day' }),
      },
      {
        en: 'The gold was very heavy. A man rode by on a horse. "I will trade my horse for your gold," he said. "How lucky I am!" said Hans.',
        zh: '金子好重好重。一個人騎著馬經過。「我用我的馬跟你換金子吧，」他說。「我真幸運！」漢斯說。',
        art: scene(`
          ${wRoad()}
          ${yHans(110, 270, 1.4, { arms: 'out' })}${yGoldLump(138, 200, 1.4)}${yHeavy(90, 160)}
          ${person(270, 222, 1.1, { adult: true, dress: false, top: '#3f5a9a', legs: '#2b2430' })}${iHorse(270, 270, 1.3, { flip: true })}`, { seed: 1383, sky: 'day' }),
      },
      {
        en: 'But the horse threw him off. A farmer said, "Take my cow instead. She gives milk every day." "How lucky I am!" said Hans.',
        zh: '可是馬把他摔了下來。一個農夫說：「換我的牛吧。她每天都會給你牛奶。」「我真幸運！」漢斯說。',
        art: scene(`
          ${wRoad()}
          ${yHans(110, 270, 1.4, { arms: 'up' })}
          ${rFarmer(330, 270, 1.3, { flip: true })}${iCow(240, 270, 1.3, { flip: true })}
          ${speech(60, 100, 140, 'How lucky I am!')}`, { seed: 1384, sky: 'day' }),
      },
      {
        en: 'But the cow gave no milk at all. So Hans traded her for a pig, and then he traded the pig for a fat goose.',
        zh: '可是那頭牛一點牛奶都沒有。於是漢斯用牛換了一隻豬，接著又用豬換了一隻胖胖的鵝。',
        art: scene(`
          ${wRoad()}
          ${iCow(60, 262, 0.9)}${pig(150, 270, 1.1)}
          ${yHans(240, 270, 1.4, { arms: 'out' })}${oGoose(320, 270, 1.2, true)}`, { seed: 1385, sky: 'day' }),
      },
      {
        en: 'Then he met a man with a big, round stone. "Trade your goose for my stone. You can use it to earn money!" So Hans traded again.',
        zh: '然後他遇到一個帶著大圓石頭的人。「用你的鵝換我的石頭吧。你可以用它來賺錢喔！」於是漢斯又換了一次。',
        art: scene(`
          ${wRoad()}
          ${yHans(110, 270, 1.4, { arms: 'out' })}${yGrindstone(150, 220, 1)}
          ${person(290, 270, 1.3, { adult: true, dress: false, top: '#8a6a9a', legs: '#5a4a3a', hair: C.hairBlack, flip: true })}${oGoose(230, 270, 1.1)}`, { seed: 1386, sky: 'dusk' }),
      },
      {
        en: 'The stone was very heavy. Hans stopped to drink water at a well. Plop! The stone fell down into the water.',
        zh: '石頭好重好重。漢斯在一口井邊停下來喝水。撲通！石頭掉進水裡去了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${iWell(220, 262, 1.4)}
          ${yHans(110, 266, 1.4, { arms: 'up' })}
          ${speech(240, 70, 80, 'Plop!')}`, { seed: 1387, sky: 'dusk' }),
      },
      {
        en: 'Hans laughed and jumped for joy. "Now I have nothing heavy to carry! I am the luckiest man in the world!" And he ran all the way home to his mother.',
        zh: '漢斯哈哈大笑，高興得跳起來。「現在我不用搬很重的東西了！我是全世界最幸運的人！」然後他一路跑回家找媽媽。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 1.1)}
          ${yHans(170, 256, 1.4, { arms: 'up' })}
          ${wOldWoman(250, 266, 1.2, { arms: 'out', flip: true })}`, { seed: 1388, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'wolf-and-crane',
    title: 'The Wolf and the Crane',
    zhTitle: '狼與鶴',
    category: 'aesop',
    release: '2026-12-28',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${wolf(130, 266, 1.2)}
      ${yCrane(270, 266, 1.3, { flip: true })}`, { seed: 1391, sky: 'day' }),
    pages: [
      {
        en: 'A wolf was eating his dinner much too fast. A bone got stuck in his throat! "Help! Help!" he cried.',
        zh: '一隻狼吃晚餐吃得太快了。一根骨頭哽在他的喉嚨裡！「救命！救命！」他大叫。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(340, 246, 1.3, C.treeDay)}
          ${wolf(170, 266, 1.3, { eyes: 'closed' })}${nBone(90, 262, 1)}
          ${speech(200, 90, 90, 'Help!')}`, { seed: 1392, sky: 'dusk' }),
      },
      {
        en: '"I will give a big reward to anyone who helps me!" said the wolf. But all the animals were afraid of him, and they ran away.',
        zh: '「誰來幫我，我就給他一份大獎賞！」狼說。可是所有的動物都很怕他，全都跑走了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wolf(110, 266, 1.3)}
          ${bunny(250, 266, 0.9)}${sheep(310, 266, 0.9)}${duck(360, 266, 0.9)}
          ${wMotion(240, 220)}`, { seed: 1393, sky: 'dusk' }),
      },
      {
        en: 'At last, a crane came by. She had a long neck and a long beak. "I will try," she said.',
        zh: '最後，一隻鶴經過。她有長長的脖子和長長的嘴巴。「我來試試看，」她說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wolf(120, 266, 1.3)}
          ${yCrane(270, 266, 1.4, { flip: true })}
          ${speech(240, 80, 100, 'I will try.')}`, { seed: 1394, sky: 'day' }),
      },
      {
        en: 'The wolf opened his mouth wide. The crane put her long neck inside and pulled the bone out.',
        zh: '狼把嘴巴張得大大的。鶴把她長長的脖子伸進去，把骨頭拉了出來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wolf(150, 266, 1.4, { eyes: 'closed' })}
          ${yCrane(250, 266, 1.3, { flip: true })}${nBone(300, 150, 0.9)}`, { seed: 1395, sky: 'day' }),
      },
      {
        en: '"Now may I have my reward?" asked the crane. The wolf laughed. "Your head was in my mouth, and I let you go. That is your reward!"',
        zh: '「現在可以給我獎賞了嗎？」鶴問。狼哈哈大笑。「你的頭在我的嘴巴裡，我還放你走。這就是你的獎賞！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wolf(120, 266, 1.3)}
          ${yCrane(280, 266, 1.4, { flip: true })}
          ${speech(30, 90, 90, 'Ha ha!')}${speech(250, 70, 110, 'My reward?')}`, { seed: 1396, sky: 'day' }),
      },
      {
        en: 'The crane flew away. She learned that some people do not keep their promises.',
        zh: '鶴飛走了。她學到了：有些人是不會遵守承諾的。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.2, C.treeDay)}
          ${yCrane(250, 150, 1.2)}
          ${wolf(110, 266, 0.9)}`, { seed: 1397, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'bear-stumpy-tail',
    title: 'Why the Bear Has a Short Tail',
    zhTitle: '熊為什麼是短尾巴',
    category: 'folk',
    release: '2026-12-29',
    minutes: 5,
    cover: scene(`
      ${yIce()}
      ${yHole(110, 262)}${yTail(186, 256, 1, 76)}
      ${bear(210, 266, 1.3, { eyes: 'closed' })}
      ${fox(320, 266, 1, { flip: true })}`, { seed: 1401, sky: 'snow' }),
    pages: [
      {
        en: 'Long ago, Bear had a long, bushy tail. He was very proud of it. He waved it all day long.',
        zh: '很久以前，熊有一條又長又蓬鬆的尾巴。他很得意，整天都在搖他的尾巴。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(340, 246, 1.3, C.treeDay)}
          ${yTail(180, 256, 1.2, 80)}${bear(210, 266, 1.4)}
          ${flowers(1402, 270, 8)}`, { seed: 1402, sky: 'day' }),
      },
      {
        en: 'One winter day, Bear met Fox. Fox was carrying lots of fish. "Where did you get those fish?" asked Bear.',
        zh: '一個冬天，熊遇到了狐狸。狐狸帶著好多魚。「那些魚是哪裡來的？」熊問。',
        art: scene(`
          ${yIce()}
          ${wSnowTree(50, 246, 1.2)}
          ${yTail(130, 256, 1.1, 70)}${bear(160, 266, 1.3)}
          ${fox(290, 266, 1, { flip: true })}${yFishString(266, 196, 1)}`, { seed: 1403, sky: 'snow' }),
      },
      {
        en: 'Fox played a trick. "Make a hole in the ice," he said. "Put your tail in the water and wait. The fish will bite it!"',
        zh: '狐狸想捉弄他。「在冰上挖一個洞，」他說，「把你的尾巴放進水裡等著。魚就會來咬你的尾巴！」',
        art: scene(`
          ${yIce()}
          ${yHole(200, 268)}
          ${yTail(110, 256, 1.1, 70)}${bear(140, 266, 1.3)}
          ${fox(300, 266, 1, { flip: true })}
          ${speech(240, 100, 140, 'Put your tail in!')}`, { seed: 1404, sky: 'snow' }),
      },
      {
        en: 'So Bear sat on the ice with his tail in the cold water. He waited and waited, until he fell asleep.',
        zh: '於是熊坐在冰上，把尾巴放進冷冷的水裡。他等呀等，等到睡著了。',
        art: scene(`
          ${yIce()}
          ${yHole(110, 262)}${yTail(186, 256, 1, 76)}
          ${bear(210, 266, 1.3, { eyes: 'closed' })}
          ${fZ(250, 150)}`, { seed: 1405, sky: 'night' }),
      },
      {
        en: 'In the morning, the water had frozen hard around his tail! Bear pulled and pulled. Pop! He was free, but his long tail stayed in the ice.',
        zh: '到了早上，水在他的尾巴旁邊結成了硬硬的冰！熊拉呀拉。啵！他終於掙脫了，可是他長長的尾巴卻留在冰裡。',
        art: scene(`
          ${yIce()}
          <ellipse cx="110" cy="262" rx="30" ry="9" fill="#e8f4fb" stroke="#bfdcef" stroke-width="3"/>${yTail(150, 262, 0.9, 40)}
          ${bear(250, 266, 1.3, { flip: false })}
          ${speech(210, 90, 70, 'Pop!')}`, { seed: 1406, sky: 'snow' }),
      },
      {
        en: 'And that is why bears have short, stumpy tails today. And bears still do not trust foxes!',
        zh: '所以到現在，熊的尾巴都是短短的。而且熊到現在還是不相信狐狸！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.3, C.treeDay)}
          ${bear(170, 266, 1.4)}
          ${fox(320, 266, 0.8, { flip: true })}
          ${speech(110, 70, 70, 'Hmm!')}`, { seed: 1407, sky: 'day' }),
      },
    ],
  },
  {
    id: 'tiger-and-persimmon',
    title: 'The Tiger and the Dried Persimmon',
    zhTitle: '老虎和柿餅',
    category: 'folk',
    release: '2026-12-30',
    minutes: 5,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${yNightHouse(260, 250, 1.1)}
      ${yTiger(110, 266, 1.4)}
      ${yPersimmon(300, 140, 2.6)}`, { seed: 1411, sky: 'night' }),
    pages: [
      {
        en: 'One cold winter night, a hungry tiger came down from the mountain. He stopped outside a little house.',
        zh: '一個寒冷的冬夜，一隻餓肚子的老虎從山上走下來。他在一間小房子外面停了下來。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${yNightHouse(280, 250, 1.1)}
          ${wSnowTree(50, 246, 1.2)}
          ${yTiger(140, 266, 1.4)}`, { seed: 1412, sky: 'night' }),
      },
      {
        en: 'Inside, a baby was crying. "Stop crying, or the tiger will come!" said the mother. But the baby cried even louder.',
        zh: '屋子裡，有一個小寶寶在哭。「別哭了，不然老虎會來喔！」媽媽說。可是小寶寶哭得更大聲了。',
        art: scene(`
          ${kCabin(true)}
          ${yMom(180, 266, 1.4, { arms: 'out' })}${mBaby(206, 196, 1.4)}
          ${speech(220, 120, 80, 'Waaah!')}`, { seed: 1413, sky: 'indoor' }),
      },
      {
        en: 'The tiger was surprised. "That baby is not afraid of me?" Then the mother said, "Here is a dried persimmon." And the baby stopped crying at once!',
        zh: '老虎嚇了一跳。「那個小寶寶不怕我？」接著媽媽說：「這裡有一個柿餅。」小寶寶馬上就不哭了！',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${yNightHouse(290, 250, 1.1)}
          ${yTiger(140, 266, 1.4)}
          ${speech(70, 110, 60, '?!')}${yPersimmon(270, 200, 1.6)}`, { seed: 1414, sky: 'night' }),
      },
      {
        en: 'The tiger shook with fear. "A dried persimmon must be a monster, even scarier than me!"',
        zh: '老虎嚇得發抖。「柿餅一定是一個怪物，比我還可怕！」',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${yTiger(170, 266, 1.5, { eyes: 'closed' })}
          ${wMotion(80, 200)}
          ${yPersimmon(300, 190, 3)}
          ${speech(60, 70, 120, 'A monster!')}`, { seed: 1415, sky: 'night' }),
      },
      {
        en: 'Just then, a thief came to steal a cow. In the dark, he jumped onto the tiger\'s back. He thought the tiger was a cow!',
        zh: '就在這時候，一個小偷來偷牛。黑漆漆的，他跳到老虎的背上。他以為老虎是一頭牛！',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${yNightHouse(320, 250, 0.9)}
          ${yThief(150, 230, 1)}${yTiger(150, 266, 1.4)}`, { seed: 1416, sky: 'night' }),
      },
      {
        en: 'The tiger thought, "The persimmon has got me!" He ran and ran, back up the mountain, and he never came to the village again.',
        zh: '老虎心想：「柿餅抓到我了！」他跑呀跑，一路跑回山上，再也沒有到村子裡來了。',
        art: scene(`
          ${xMountain(260, 250, 0.9)}
          ${ground(245, wSnowGround)}
          ${yThief(220, 230, 1, { arms: 'up' })}${yTiger(220, 266, 1.4)}
          ${wMotion(130, 210)}`, { seed: 1417, sky: 'night' }),
      },
    ],
  },
);
