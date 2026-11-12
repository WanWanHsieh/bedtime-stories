// Daily stories batch z (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with z to avoid clashing with other batches). Uses earlier batch helpers too.
// The three wishes.
function zWoodcutter(x, y, s = 1, { axe = true, ...o } = {}) {
  const p = person(x, y, s, { adult: true, dress: false, top: '#b5523b', legs: '#4a3a2a', hair: C.hairBrown, beard: C.hairBrown, ...o });
  if (!axe) return p;
  const hx = x + 18 * s, hy = y - 46 * s;
  return `${p}<path d="M${hx},${hy} l${8 * s},${-30 * s}" stroke="#7a4f2c" stroke-width="${3.4 * s}" stroke-linecap="round"/><path d="M${hx + 6 * s},${hy - 34 * s} l${12 * s},${2 * s} l${-2 * s},${12 * s} Z" fill="#9aa0ac"/>`;
}
function zWife(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#c48fe8', hair: C.hairBrown, hairStyle: 'bun', ...o });
}
function zSausage(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-30,-6 q30,-14 60,0" stroke="#a8503a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-18,-10 q18,-8 36,0" stroke="#d9785a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
}
// A sausage hanging from the nose of a person drawn at (x, y) with scale s.
function zNoseSausage(x, y, s = 1) {
  return `<path d="M${x},${y - 78 * s} q${10 * s},${18 * s} ${2 * s},${40 * s}" stroke="#a8503a" stroke-width="${8 * s}" fill="none" stroke-linecap="round"/>`;
}
function zPlate(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-3" rx="26" ry="5" fill="#f4f0e6" stroke="#c9c4b8" stroke-width="1.5"/>`);
}

// The sparrow's gift.
function zSparrow(x, y, s = 1) { return lBird(x, y, s, '#a8784a'); }
function zBamboo(x, y, s = 1) {
  return wrap(x, y, s, false, [-30, -10, 14, 32].map((bx, k) => `<rect x="${bx - 4}" y="${-200 + k * 12}" width="8" height="${200 - k * 12}" fill="#6aa84f"/>${[0.3, 0.55, 0.8].map((f) => `<path d="M${bx - 5},${-(200 - k * 12) * f} h10" stroke="#3f7a3a" stroke-width="2"/>`).join('')}
    <path d="M${bx},${-150 + k * 10} q14,-10 26,-6 q-12,8 -26,6 Z" fill="#4f9a4a"/>`).join(''));
}
function zBox(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-24" y="-30" width="48" height="30" rx="3" fill="#c9a060"/><rect x="-26" y="-38" width="52" height="10" rx="3" fill="#a87a3a"/>
    <path d="M-20,-20 h40 M-20,-10 h40 M-8,-30 v30 M8,-30 v30" stroke="#a87a3a" stroke-width="1.6"/><path d="M-12,-38 v-6 h24 v6" stroke="#d9473f" stroke-width="2.4" fill="none"/>`);
}
function zSnake(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-24,0 q8,-12 16,0 t16,0 t12,-6" stroke="#5fae5a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="22" cy="-7" r="5" fill="#5fae5a"/><circle cx="24" cy="-8" r="1.2" fill="${C.ink}"/>`);
}
function zSpider(x, y, s = 1) {
  return wrap(x, y, s, false, `${[-1, 1].map((d) => `<path d="M0,-6 l${12 * d},-8 M0,-6 l${14 * d},-2 M0,-6 l${13 * d},5 M0,-6 l${10 * d},10" stroke="#2b2430" stroke-width="1.8" fill="none"/>`).join('')}<circle cx="0" cy="-6" r="6" fill="#2b2430"/><circle cx="-2" cy="-8" r="1.2" fill="#fff"/><circle cx="2" cy="-8" r="1.2" fill="#fff"/>`);
}
function zSilk(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-14" y="-10" width="28" height="10" rx="3" fill="#e86a9a"/><rect x="-12" y="-20" width="24" height="10" rx="3" fill="#7aa6d9"/>`);
}

// The fox and the goat: the inside of a deep well.
function zWellShaft() {
  let bricks = '';
  for (let by = 90; by < 250; by += 22) bricks += `<path d="M100,${by} h20 M280,${by} h20" stroke="#5a5a6a" stroke-width="2"/>`;
  return `<rect x="0" y="80" width="400" height="220" fill="#7a6a5a"/><rect x="0" y="70" width="400" height="12" fill="${C.grassDay}"/>
    <rect x="100" y="80" width="200" height="220" fill="#4a4a5a"/><rect x="100" y="80" width="20" height="220" fill="#8a8a96"/><rect x="280" y="80" width="20" height="220" fill="#8a8a96"/>${bricks}
    <rect x="120" y="252" width="160" height="48" fill="#3f78b8"/><path d="M130,262 q12,-5 24,0 t24,0 M200,272 q12,-5 24,0 t24,0" stroke="#d9efff" stroke-width="2" fill="none" opacity=".6"/>`;
}
function zGoatUp(x, y, s = 1, o = {}) {
  return `<g transform="rotate(50 ${x} ${y})">${kGoat(x, y, s, o)}</g>`;
}
function zGoatLying(x, y, s = 1, o = {}) {
  return `<g transform="translate(${x} ${y}) scale(1 .6)">${kGoat(0, 0, s, o)}</g>`;
}

// The monkeys and the moon.
function zHang(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(180)">${uMonkey(0, 0, s)}</g>`;
}
function zChain(x, y, n, s = 1) {
  let out = '';
  for (let i = 0; i < n; i++) out += zHang(x + (i % 2) * 4, y + i * 50 * s, s);
  return out;
}
function zWellTop(x, y, { moon = 'whole', r = 70 } = {}) {
  const water = moon === 'whole'
    ? `<circle cx="${x}" cy="${y}" r="14" fill="${C.moon}"/>`
    : moon === 'broken'
      ? [[-16, -4], [10, -8], [-4, 6], [18, 4], [-22, 8]].map(([a, b]) => `<path d="M${x + a},${y + b} q5,-3 10,0" stroke="${C.moon}" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')
      : '';
  return `<ellipse cx="${x}" cy="${y}" rx="${r + 10}" ry="${r * 0.35 + 8}" fill="#a8a2b0" stroke="#7f8796" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.35}" fill="#1d2b53"/>${water}`;
}
function zBranch(y = 50) {
  return `<path d="M0,${y} Q120,${y - 14} 260,${y + 4}" stroke="#7a4f2c" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M0,${y - 40} h40 v80 h-40 Z" fill="#7a4f2c"/>
    ${[40, 110, 180, 240].map((lx) => `<ellipse cx="${lx}" cy="${y - 12}" rx="16" ry="7" fill="#3e7a45" transform="rotate(-20 ${lx} ${y - 12})"/>`).join('')}`;
}

STORIES.push(
  {
    id: 'three-wishes',
    title: 'The Three Wishes',
    zhTitle: '三個願望',
    category: 'folk',
    release: '2026-12-31',
    minutes: 5,
    cover: scene(`
      ${kCabin(true)}
      ${uTable(200, 266, 1.1)}
      ${zWoodcutter(110, 266, 1.4, { axe: false, arms: 'up' })}${zNoseSausage(110, 266, 1.4)}
      ${zWife(300, 266, 1.4, { flip: true, arms: 'up' })}`, { seed: 1431, sky: 'indoor' }),
    pages: [
      {
        en: 'A poor woodcutter was about to cut down a big old tree. "Please do not!" cried a tiny fairy. "This tree is my home."',
        zh: '一個窮樵夫正要砍倒一棵又大又老的樹。「請不要砍！」一個小小的仙子大叫，「這棵樹是我的家。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${kTree(250, 250, 1.3)}
          ${zWoodcutter(110, 266, 1.4)}
          ${jFairy(260, 150, 0.6, { flip: true })}
          ${speech(280, 60, 110, 'Please do not!')}`, { seed: 1432, sky: 'day' }),
      },
      {
        en: 'So the woodcutter put down his axe. "Thank you," said the fairy. "You and your wife may have three wishes."',
        zh: '於是樵夫放下了他的斧頭。「謝謝你，」仙子說，「你和你的太太可以許三個願望。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${kTree(280, 250, 1.3)}
          ${zWoodcutter(140, 266, 1.4, { axe: false, arms: 'out' })}
          ${jFairy(230, 170, 0.7, { flip: true })}
          ${jSparkles(1433, 6, [180, 80, 300, 200])}`, { seed: 1433, sky: 'day' }),
      },
      {
        en: 'That night, the woodcutter was hungry. "I wish I had a long sausage," he said. Pop! A sausage appeared on the table.',
        zh: '那天晚上，樵夫肚子餓了。「真希望我有一條長長的香腸，」他說。砰！一條香腸出現在桌上。',
        art: scene(`
          ${kCabin(true)}
          ${uTable(200, 266, 1.1)}${zPlate(200, 220, 1.4)}${zSausage(200, 214, 1)}
          ${zWoodcutter(90, 266, 1.4, { axe: false, arms: 'up' })}
          ${zWife(320, 266, 1.4, { flip: true })}
          ${speech(170, 120, 60, 'Pop!')}`, { seed: 1434, sky: 'indoor' }),
      },
      {
        en: 'His wife was cross. "You silly man! You wasted a wish! I wish that sausage was stuck on your nose!" Pop! It was.',
        zh: '他的太太很生氣。「你這個傻瓜！你浪費了一個願望！真希望那條香腸黏在你的鼻子上！」砰！香腸真的黏上去了。',
        art: scene(`
          ${kCabin(true)}
          ${uTable(200, 266, 1.1)}${zPlate(200, 220, 1.4)}
          ${zWoodcutter(110, 266, 1.4, { axe: false, arms: 'up' })}${zNoseSausage(110, 266, 1.4)}
          ${zWife(300, 266, 1.4, { flip: true, arms: 'up' })}
          ${speech(240, 90, 120, 'Silly man!')}`, { seed: 1435, sky: 'indoor' }),
      },
      {
        en: 'They pulled and pulled, but the sausage would not come off. Now there was only one wish left.',
        zh: '他們拉呀拉，可是香腸怎麼樣都拿不下來。現在只剩下一個願望了。',
        art: scene(`
          ${kCabin(true)}
          ${zWoodcutter(160, 266, 1.4, { axe: false, eyes: 'closed' })}${zNoseSausage(160, 266, 1.4)}
          ${zWife(240, 266, 1.4, { flip: true, arms: 'out' })}
          ${speech(60, 90, 100, 'Ouch!')}`, { seed: 1436, sky: 'indoor' }),
      },
      {
        en: 'So they used the last wish to take the sausage off his nose. Then they laughed together, and they ate the sausage for dinner. It was very tasty!',
        zh: '於是他們用最後一個願望，把香腸從他的鼻子上拿下來。然後他們一起哈哈大笑，晚餐就把香腸吃掉了。真好吃！',
        art: scene(`
          ${kCabin(true)}
          ${uTable(200, 266, 1.1)}${zPlate(200, 220, 1.4)}${zSausage(200, 214, 1)}
          ${zWoodcutter(100, 266, 1.4, { axe: false, arms: 'up' })}
          ${zWife(300, 266, 1.4, { flip: true, arms: 'up' })}`, { seed: 1437, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'sparrow-gift',
    title: 'The Sparrow\'s Gift',
    zhTitle: '麻雀的禮物',
    category: 'folk',
    release: '2027-01-01',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${zBamboo(60, 250, 1)}${zBamboo(350, 250, 1.1)}
      ${uOldMan(160, 266, 1.4, { arms: 'out' })}
      ${zSparrow(198, 168, 1.6)}${zBox(260, 266, 1)}`, { seed: 1441, sky: 'day' }),
    pages: [
      {
        en: 'A kind old man took care of a little sparrow. Every day, he gave her rice, and she sang for him.',
        zh: '一位好心的老爺爺照顧一隻小麻雀。他每天餵她吃米，她就唱歌給他聽。',
        art: scene(`
          ${wJRoom()}
          ${uOldMan(150, 266, 1.4, { arms: 'out' })}
          ${zSparrow(190, 172, 1.6)}${fNotes(220, 110)}`, { seed: 1442, sky: 'indoor' }),
      },
      {
        en: 'But his wife did not like the sparrow. One day, she chased her away. "Shoo! Go away!"',
        zh: '可是他的太太不喜歡這隻麻雀。有一天，她把麻雀趕走了。「噓！走開！」',
        art: scene(`
          ${wJRoom()}
          ${wOldWoman(130, 266, 1.4, { arms: 'up' })}${jBroom(150, 266, 1.2)}
          ${zSparrow(290, 120, 1.6)}${wMotion(270, 110)}
          ${speech(60, 90, 70, 'Shoo!')}`, { seed: 1443, sky: 'indoor' }),
      },
      {
        en: 'The old man was very sad. He walked into the bamboo forest to look for her. "Little sparrow, where are you?"',
        zh: '老爺爺好難過。他走進竹林裡去找她。「小麻雀，你在哪裡呀？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${zBamboo(50, 250, 1.1)}${zBamboo(160, 250, 0.9)}${zBamboo(340, 250, 1.2)}
          ${uOldMan(240, 266, 1.4, { arms: 'up' })}
          ${speech(150, 60, 160, 'Where are you?')}`, { seed: 1444, sky: 'day' }),
      },
      {
        en: 'He found the sparrow\'s home. Her family danced and sang for him, and they gave him a tasty dinner.',
        zh: '他找到了麻雀的家。麻雀一家人為他跳舞唱歌，還請他吃了一頓好吃的晚餐。',
        art: scene(`
          ${wJRoom()}
          ${uOldMan(110, 266, 1.4, { arms: 'out' })}
          ${zSparrow(230, 260, 1.8)}${zSparrow(290, 256, 1.5)}${zSparrow(340, 260, 1.4)}
          ${bowl(170, 266, 0.9, '#b5383a')}${fNotes(260, 160)}`, { seed: 1445, sky: 'indoor' }),
      },
      {
        en: 'When it was time to go, the sparrows showed him two boxes, a big one and a small one. "Please take one," they said. The old man took the small one.',
        zh: '要走的時候，麻雀們拿出兩個箱子給他看，一個大的、一個小的。「請挑一個帶走吧，」他們說。老爺爺拿了小的那一個。',
        art: scene(`
          ${wJRoom()}
          ${uOldMan(100, 266, 1.4, { arms: 'out' })}
          ${zBox(190, 266, 0.9)}${zBox(290, 266, 1.8)}
          ${zSparrow(360, 262, 1.5)}`, { seed: 1446, sky: 'indoor' }),
      },
      {
        en: 'At home, he opened it. It was full of gold and silk! When his wife saw it, she ran to the sparrows and took the big box.',
        zh: '回到家，他打開箱子。裡面裝滿了金子和絲綢！太太看到以後，馬上跑去找麻雀，拿走了那個大箱子。',
        art: scene(`
          ${wJRoom()}
          ${zBox(200, 266, 1.2)}${wGoldDots(200, 236, 1.2)}${zSilk(200, 214, 1.1)}
          ${uOldMan(110, 266, 1.4, { arms: 'up' })}
          ${wOldWoman(300, 266, 1.4, { flip: true, arms: 'out' })}`, { seed: 1447, sky: 'indoor' }),
      },
      {
        en: 'But when she opened the big box, out jumped spiders and snakes! She ran home screaming. After that, she was always kind to birds.',
        zh: '可是她一打開大箱子，蜘蛛和蛇就跳了出來！她尖叫著跑回家。從那以後，她一直對小鳥很好。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${zBamboo(360, 250, 1.1)}
          ${zBox(230, 266, 1.8)}${zSnake(200, 180, 1.4)}${zSnake(270, 200, 1.2)}${zSpider(240, 150, 1.4)}${zSpider(300, 160, 1.1)}
          ${wOldWoman(100, 266, 1.4, { arms: 'up' })}${wMotion(60, 200)}`, { seed: 1448, sky: 'day' }),
      },
    ],
  },
  {
    id: 'fox-and-goat',
    title: 'The Fox and the Goat',
    zhTitle: '狐狸與山羊',
    category: 'aesop',
    release: '2027-01-02',
    minutes: 4,
    cover: scene(`
      ${zWellShaft()}
      ${fox(170, 256, 1)}
      ${kGoat(240, 256, 1, { flip: true })}`, { seed: 1451, sky: 'day' }),
    pages: [
      {
        en: 'A fox fell into a deep well. The water was not deep, but the walls were high. He could not climb out.',
        zh: '一隻狐狸掉進一口很深的井裡。水不深，可是井壁很高。他爬不出來。',
        art: scene(`
          ${zWellShaft()}
          ${fox(200, 256, 1.1, { eyes: 'closed' })}
          ${speech(150, 110, 100, 'Oh no!')}`, { seed: 1452, sky: 'day' }),
      },
      {
        en: 'A thirsty goat came by and looked down. "Is the water good?" she asked. "It is the best water in the world!" said the fox. "Come down and drink!"',
        zh: '一隻口渴的山羊經過，往下看。「水好喝嗎？」她問。「這是全世界最好喝的水！」狐狸說，「下來喝吧！」',
        art: scene(`
          ${zWellShaft()}
          ${kGoat(330, 72, 0.9, { flip: true })}
          ${fox(200, 256, 1.1)}
          ${speech(130, 130, 140, 'The best water!')}`, { seed: 1453, sky: 'day' }),
      },
      {
        en: 'The goat jumped in and drank and drank. Then she asked, "How do we get out?"',
        zh: '山羊跳下去，喝了好多好多水。然後她問：「我們要怎麼出去呢？」',
        art: scene(`
          ${zWellShaft()}
          ${fox(160, 256, 1)}
          ${kGoat(240, 256, 1, { flip: true })}
          ${speech(170, 120, 150, 'How do we get out?')}`, { seed: 1454, sky: 'day' }),
      },
      {
        en: '"Put your front feet up on the wall," said the fox. "I will climb up on your back, and then I will pull you up." So the goat did, and the fox jumped out.',
        zh: '「把你的前腳靠在牆上，」狐狸說，「我爬上你的背，然後再把你拉上來。」山羊照做了，狐狸就跳了出去。',
        art: scene(`
          ${zWellShaft()}
          ${zGoatUp(250, 262, 1.1, { flip: true })}
          ${fox(250, 72, 0.9)}
          ${wMotion(230, 50)}`, { seed: 1455, sky: 'day' }),
      },
      {
        en: 'But the fox just ran away. "Next time, look before you leap!" he called. The goat had to wait a long time, until a farmer came and helped her out.',
        zh: '可是狐狸就這樣跑掉了。「下次跳之前，先看清楚！」他大喊。山羊只好等了好久，直到一個農夫來把她救出去。',
        art: scene(`
          ${zWellShaft()}
          ${kGoat(200, 256, 1, { eyes: 'closed' })}
          ${fox(360, 72, 0.8)}
          ${speech(220, 10, 170, 'Look before you leap!')}`, { seed: 1456, sky: 'day' }),
      },
    ],
  },
  {
    id: 'two-goats-bridge',
    title: 'The Two Goats on the Bridge',
    zhTitle: '兩隻山羊過橋',
    category: 'aesop',
    release: '2027-01-03',
    minutes: 4,
    cover: scene(`
      ${nBridge(`${zGoatLying(170, 232, 1)}${kGoat(222, 216, 1, { flip: true })}`)}`, { seed: 1461, sky: 'day' }),
    pages: [
      {
        en: 'There was a narrow bridge over a fast river. Only one goat could cross it at a time.',
        zh: '一條很急的河上有一座窄窄的橋。一次只能有一隻山羊走過去。',
        art: scene(`
          ${nBridge('')}
          ${tree(40, 236, 1.1, C.treeDay)}${tree(370, 236, 1.2, C.treeDay)}`, { seed: 1462, sky: 'day' }),
      },
      {
        en: 'One day, two goats met in the middle of the bridge. "Go back!" said one. "No, you go back!" said the other.',
        zh: '有一天，兩隻山羊在橋中間碰到了。「你回去！」一隻說。「不，你回去！」另一隻說。',
        art: scene(`
          ${nBridge(`${kGoat(170, 232, 1)}${kGoat(235, 232, 1, { flip: true, fur: '#c9b090' })}`)}
          ${speech(60, 80, 90, 'Go back!')}${speech(240, 80, 120, 'You go back!')}`, { seed: 1463, sky: 'day' }),
      },
      {
        en: 'They pushed and pushed with their horns. Neither goat would move. Then... splash! They both fell into the cold river.',
        zh: '他們用角推呀推。誰也不肯讓。然後……撲通！兩隻都掉進冷冷的河裡了。',
        art: scene(`
          ${nBridge(`${kSplash(170, 290, 1.3)}${kSplash(240, 292, 1.2)}`)}
          ${speech(150, 120, 90, 'Splash!')}`, { seed: 1464, sky: 'day' }),
      },
      {
        en: 'The next day, two other goats met on the same bridge. "What shall we do?" said one. "I have an idea," said the other.',
        zh: '第二天，另外兩隻山羊在同一座橋上碰到了。「我們該怎麼辦呢？」一隻說。「我有一個好主意，」另一隻說。',
        art: scene(`
          ${nBridge(`${kGoat(170, 232, 1, { fur: '#e8d8c0' })}${kGoat(235, 232, 1, { flip: true, fur: '#b8b0a8' })}`)}
          ${speech(220, 80, 140, 'I have an idea!')}`, { seed: 1465, sky: 'day' }),
      },
      {
        en: 'One goat lay down flat. The other goat stepped carefully over her back. Then they both went on their way, safe and dry.',
        zh: '一隻山羊平平的趴下來。另一隻山羊小心的從她的背上跨過去。然後兩隻都平平安安、乾乾的繼續上路了。',
        art: scene(`
          ${nBridge(`${zGoatLying(180, 232, 1, { fur: '#e8d8c0' })}${kGoat(218, 216, 1, { flip: true, fur: "#b8b0a8" })}`)}`, { seed: 1466, sky: 'day' }),
      },
    ],
  },
  {
    id: 'monkeys-and-moon',
    title: 'The Monkeys and the Moon',
    zhTitle: '猴子撈月亮',
    category: 'folk',
    release: '2027-01-04',
    minutes: 5,
    cover: scene(`
      ${zBranch(50)}
      ${zChain(200, 56, 4, 0.92)}
      ${zWellTop(206, 250)}`, { seed: 1471, sky: 'night' }),
    pages: [
      {
        en: 'One night, a little monkey went to the well to drink. He looked in and shouted, "Oh no! The moon fell into the well!"',
        zh: '一天晚上，一隻小猴子到井邊喝水。他往裡面一看，大叫：「糟糕！月亮掉到井裡了！」',
        art: scene(`
          ${ground(250, C.grass)}
          ${zWellTop(220, 262, { r: 60 })}
          ${uMonkey(110, 270, 1.4)}
          ${speech(40, 120, 140, 'The moon fell in!')}`, { seed: 1472, sky: 'night' }),
      },
      {
        en: 'All the monkeys came running. "We must get the moon out!" said the big monkey.',
        zh: '所有的猴子都跑過來了。「我們一定要把月亮撈上來！」大猴子說。',
        art: scene(`
          ${ground(250, C.grass)}
          ${zWellTop(200, 262, { r: 55 })}
          ${uMonkey(70, 270, 1.6)}${uMonkey(120, 268, 1.1)}${uMonkey(300, 268, 1.2, { flip: true })}${uMonkey(350, 270, 1, { flip: true })}
          ${speech(30, 100, 160, 'Get the moon out!')}`, { seed: 1473, sky: 'night' }),
      },
      {
        en: 'They hung from a branch above the well, one holding the next, making a long monkey chain all the way down.',
        zh: '他們從井上面的樹枝掛下來，一隻拉著一隻，連成一條長長的猴子鏈子，一直垂到井裡。',
        art: scene(`
          ${zBranch(50)}
          ${zChain(200, 56, 4, 0.92)}
          ${zWellTop(206, 250)}`, { seed: 1474, sky: 'night' }),
      },
      {
        en: 'The littlest monkey at the bottom reached for the moon. But when he touched the water, the moon broke into pieces!',
        zh: '最下面那隻最小的猴子伸手去撈月亮。可是他一碰到水，月亮就碎成一片一片了！',
        art: scene(`
          ${zBranch(50)}
          ${zChain(200, 56, 4, 0.92)}
          ${zWellTop(206, 250, { moon: 'broken' })}
          ${speech(260, 140, 80, 'Oh!')}`, { seed: 1475, sky: 'night' }),
      },
      {
        en: 'Then the water was still again, and the moon came back. The monkeys tried again and again, until their arms were very tired.',
        zh: '過了一會兒，水面又平靜了，月亮又回來了。猴子們試了一次又一次，試到手臂好痠好痠。',
        art: scene(`
          ${zBranch(50)}
          ${zChain(200, 56, 4, 0.92)}
          ${zWellTop(206, 250)}
          ${speech(250, 130, 110, 'Again!')}`, { seed: 1476, sky: 'night' }),
      },
      {
        en: 'Then the old monkey looked up. "Look! The moon is still in the sky!" It was only the moon\'s reflection. All the monkeys laughed and laughed.',
        zh: '這時候，老猴子抬頭一看。「你們看！月亮還在天上呀！」原來井裡的只是月亮的倒影。所有的猴子都哈哈大笑。',
        art: scene(`
          ${ground(250, C.grass)}
          ${zWellTop(200, 268, { r: 50 })}
          ${uMonkey(80, 270, 1.6, { flip: false })}${uMonkey(140, 270, 1.1)}${uMonkey(270, 270, 1.2, { flip: true })}${uMonkey(330, 270, 1.1, { flip: true })}
          ${speech(30, 110, 110, 'Look up!')}`, { seed: 1477, sky: 'night' }),
      },
    ],
  },
);
