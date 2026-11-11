// Daily stories batch v (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with v to avoid clashing with other batches). Uses batch u helpers too.
function vAndro(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#c9a878', legs: '#8a6a4a', hair: C.hairBrown, beard: C.hairBrown, ...o });
}
function vCave(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-130,0 q0,-150 130,-150 q130,0 130,150 Z" fill="#8a7a6a"/><path d="M-90,0 q0,-110 90,-110 q90,0 90,110 Z" fill="#4a3e36"/>`);
}
function vThorn(x, y, s = 1) {
  return wrap(x, y, s, false, `<polygon points="0,0 3,-14 6,0" fill="#5a3a24"/>`);
}
function vArena() {
  let crowd = '';
  for (let i = 0; i < 26; i++) crowd += `<circle cx="${8 + i * 15.5}" cy="${118 + (i % 2) * 6}" r="6" fill="${['#e58f4a', '#7aa6d9', '#f4a7c2', '#8fd18f'][i % 4]}"/>`;
  return `<rect y="100" width="400" height="60" fill="#c9a878"/>${crowd}<rect y="140" width="400" height="20" fill="#a8885a"/><rect y="160" width="400" height="140" fill="#e8cf9a"/>`;
}
function vCroc(x, y, s = 1, { flip = false, eyes = 'open', open = false } = {}) {
  const jaw = open ? '<path d="M30,-10 l40,-16 l2,6 l-36,14 Z" fill="#4f8a4a"/>' : '';
  return wrap(x, y, s, flip, `<path d="M-70,0 q20,-6 30,-14 q10,-6 30,-6 h50 q16,0 30,6 l26,6 q4,6 -2,8 Z" fill="#4f8a4a"/>${jaw}
    ${[-30, -14, 2, 18].map((a) => `<circle cx="${a}" cy="-19" r="4" fill="#3f7a3a"/>`).join('')}
    <circle cx="34" cy="-20" r="6" fill="#4f8a4a"/>${eye(35, -21, eyes === 'closed', 1.8)}
    <path d="M44,-4 l3,4 l3,-4 l3,4 l3,-4 l3,4" stroke="#fff" stroke-width="1.4" fill="none"/>`);
}
function vFruitTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-10" y="-130" width="20" height="130" fill="#7a4f2c"/><circle cx="0" cy="-150" r="56" fill="#4f9a4a"/><circle cx="-40" cy="-120" r="34" fill="#4f9a4a"/><circle cx="40" cy="-122" r="34" fill="#4f9a4a"/>
    ${[[-30, -150], [10, -170], [30, -130], [-10, -120], [-50, -110]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="#c43a6a"/>`).join('')}`);
}
// The selfish giant's garden.
function vWall(x0, x1, y, broken = false) {
  let bricks = '';
  for (let x = x0; x < x1; x += 30) bricks += `<path d="M${x},${y - 60} v60" stroke="#8a6a5a" stroke-width="2"/>`;
  return broken
    ? `<path d="M${x0},${y} v-16 h30 v-8 h40 v10 h30 v14 Z" fill="#b08a7a"/>`
    : `<rect x="${x0}" y="${y - 60}" width="${x1 - x0}" height="60" fill="#b08a7a"/>${bricks}<path d="M${x0},${y - 30} H${x1}" stroke="#8a6a5a" stroke-width="2"/>`;
}
function vSign(x, y) {
  return `<rect x="${x - 3}" y="${y - 10}" width="6" height="40" fill="#7a4f2c"/><rect x="${x - 40}" y="${y - 34}" width="80" height="28" rx="3" fill="#f4ead8" stroke="#7a4f2c" stroke-width="3"/>
    <text x="${x}" y="${y - 15}" text-anchor="middle" font-size="13" font-weight="700" fill="#c43a3a" font-family="sans-serif">KEEP OUT</text>`;
}
function vBlossom(x, y, s = 1, snowy = false) {
  if (snowy) return `${tree(x, y, s, '#e8eef4')}`;
  return `${tree(x, y, s, C.treeDay)}${[[-20, -90], [10, -110], [26, -80], [-4, -70], [-30, -110]].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${5 * s}" fill="#f8b8cc"/>`).join('')}`;
}
function vKid(x, y, s = 1, i = 0, o = {}) {
  return kFolk(x, y, s, i, { adult: false, ...o });
}
function vFrost() {
  return `<rect width="400" height="300" fill="#e8f2fb" opacity=".25"/>${snow(1201, 30)}`;
}
// The nightingale and the emperor's golden toy bird.
function vNightingale(x, y, s = 1) {
  return lBird(x, y, s, '#8a6a4a');
}
function vToyBird(x, y, s = 1, broken = false) {
  return `${lBird(x, y, s, C.gold)}${[[-2, -9, '#d9473f'], [4, -6, '#4fb0a8'], [-6, -5, '#7a3fa0']].map(([a, b, c]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${1.8 * s}" fill="${c}"/>`).join('')}
    <path d="M${x - 2 * s},${y - 2 * s} l-${4 * s},${8 * s}" stroke="#c99a2a" stroke-width="${1.6 * s}"/><rect x="${x - 14 * s}" y="${y + 4 * s}" width="${20 * s}" height="${6 * s}" rx="${2 * s}" fill="#9a6b3f"/>
    ${broken ? `<path d="M${x + 14 * s},${y - 22 * s} l6,-6 m-12,0 l6,6" stroke="#2b2430" stroke-width="2"/>` : ''}`;
}
function vEmperor(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', dress: false, top: '#c43a3a', legs: '#e8b030', hair: C.hairBlack, beard: C.hairBlack, ...o });
}
function vPalaceRoom() {
  return `<rect width="400" height="300" fill="#e8d4a8"/><rect y="230" width="400" height="70" fill="#a8384a"/>
    <rect x="30" y="0" width="20" height="230" fill="#c43a3a"/><rect x="350" y="0" width="20" height="230" fill="#c43a3a"/>
    <rect x="150" y="40" width="100" height="110" rx="50" fill="#f4ead8" stroke="#c43a3a" stroke-width="5"/><rect x="155" y="45" width="90" height="100" rx="45" fill="#8fc4ee"/>`;
}
function vPalaceBed(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-90" y="-40" width="180" height="40" rx="6" fill="#c43a3a"/><rect x="-90" y="-80" width="14" height="80" fill="#9a2a3a"/><rect x="-80" y="-56" width="40" height="18" rx="8" fill="#f4f0e6"/><rect x="-40" y="-52" width="126" height="20" rx="6" fill="#e8b030"/>`);
}
// The twelve dancing princesses.
const vDressCols = ['#f58ab0', '#7aa6d9', '#c48fe8', '#8fd18f', '#e8b84a', '#4fb0a8'];
function vPrincess(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', top: vDressCols[i % 6], hair: [C.hairBrown, C.hairBlack, '#e8c84a'][i % 3], hairStyle: ['long', 'bun', 'braids'][i % 3], ...o });
}
function vSoldier(x, y, s = 1, { cloak = false, ...o } = {}) {
  const p = person(x, y, s, { adult: true, dress: false, top: '#3f5a9a', legs: '#2b2430', hair: C.hairBrown, hat: 'cap', hatColor: '#c43a3a', ...o });
  return cloak ? `<g opacity=".35">${p}</g>` : p;
}
function vShoes(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-20,0 q0,-10 10,-10 h8 q6,0 6,10 Z" fill="#f58ab0"/><path d="M4,0 q0,-10 10,-10 h8 q6,0 6,10 Z" fill="#f58ab0"/><circle cx="-8" cy="-3" r="2.4" fill="#2b2430"/><circle cx="18" cy="-4" r="2" fill="#2b2430"/>`);
}
function vMagicTree(x, y, s = 1, color = '#c9d2dc') {
  return wrap(x, y, s, false, `<rect x="-6" y="-80" width="12" height="80" fill="${color}"/><circle cx="0" cy="-96" r="34" fill="${color}"/><circle cx="-26" cy="-78" r="20" fill="${color}"/><circle cx="26" cy="-78" r="20" fill="${color}"/>
    <circle cx="-10" cy="-104" r="4" fill="#fff" opacity=".8"/><circle cx="14" cy="-86" r="3" fill="#fff" opacity=".8"/>`);
}
function vTwigs(x, y, s = 1) {
  return wrap(x, y, s, false, [['#c9d2dc', -14], [C.gold, 0], ['#bfe8f8', 14]].map(([c, a]) => `<path d="M${a},0 l${a / 3},-34" stroke="${c}" stroke-width="3.4" stroke-linecap="round"/><circle cx="${a + a / 3}" cy="-36" r="4" fill="${c}"/>`).join(''));
}

STORIES.push(
  {
    id: 'androcles-and-lion',
    title: 'Androcles and the Lion',
    zhTitle: '安德魯克里斯與獅子',
    category: 'aesop',
    release: '2026-12-11',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${tree(340, 246, 1.4, C.treeDay)}
      ${vAndro(130, 266, 1.3, { arms: 'out' })}
      ${lion(230, 266, 1.2, { flip: true })}`, { seed: 1191, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a man named Androcles ran away from a cruel master. He hid in a dark cave in the forest.',
        zh: '很久以前，有一個叫安德魯克里斯的人，從一個很壞的主人那裡逃走了。他躲進森林裡一個黑黑的山洞。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.3, C.treeDay)}${tree(370, 246, 1.2, C.treeDay)}
          ${vCave(210, 266, 1)}
          ${vAndro(210, 266, 1.2)}`, { seed: 1192, sky: 'dusk' }),
      },
      {
        en: 'Suddenly, a lion came in, roaring and limping. Androcles was scared. Then he saw a big thorn stuck in the lion\'s paw.',
        zh: '突然，一隻獅子一跛一跛的走進來，還大聲吼叫。安德魯克里斯好害怕。然後他看到獅子的腳掌上插著一根大刺。',
        art: scene(`
          <rect width="400" height="300" fill="#4a3e36"/><rect y="240" width="400" height="60" fill="#3a302a"/>
          ${vAndro(110, 266, 1.3, { arms: 'up' })}
          ${lion(260, 266, 1.3, { flip: true })}${vThorn(214, 262, 1.3)}
          ${speech(280, 110, 80, 'ROAR!')}`, { seed: 1193, sky: 'indoor' }),
      },
      {
        en: 'Androcles gently pulled the thorn out. The lion licked his hand like a big, friendly cat. They became good friends.',
        zh: '安德魯克里斯輕輕的把刺拔出來。獅子像一隻友善的大貓一樣舔他的手。他們變成了好朋友。',
        art: scene(`
          <rect width="400" height="300" fill="#4a3e36"/><rect y="240" width="400" height="60" fill="#3a302a"/>
          ${vAndro(160, 266, 1.3, { arms: 'out' })}
          ${lion(250, 266, 1.3, { flip: true, eyes: 'closed' })}
          ${vThorn(110, 266, 1.3)}`, { seed: 1194, sky: 'indoor' }),
      },
      {
        en: 'Later, soldiers caught Androcles. They put him in a big arena with a hungry lion. The crowd shouted and waited.',
        zh: '後來，士兵抓到了安德魯克里斯。他們把他關進一個大競技場，裡面有一隻餓肚子的獅子。觀眾大聲叫著，等著看。',
        art: scene(`
          ${vArena()}
          ${vAndro(110, 270, 1.3)}
          ${lion(290, 270, 1.3, { flip: true })}`, { seed: 1195, sky: 'day' }),
      },
      {
        en: 'The lion ran at him. Then it stopped. It was his old friend! The lion lay down and licked his hand.',
        zh: '獅子朝他衝過去。接著牠停了下來。原來是他的老朋友！獅子趴下來舔他的手。',
        art: scene(`
          ${vArena()}
          ${vAndro(160, 270, 1.3, { arms: 'out' })}
          ${lion(240, 270, 1.3, { flip: true, eyes: 'closed' })}
          ${speech(200, 150, 60, '♥')}`, { seed: 1196, sky: 'day' }),
      },
      {
        en: 'Everyone was amazed. The emperor set Androcles and the lion free. A kind act is never forgotten.',
        zh: '大家都看呆了。皇帝放了安德魯克里斯，也放了獅子。好心做的事，永遠不會被忘記。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.3, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${vAndro(180, 266, 1.3, { arms: 'up' })}
          ${lion(260, 266, 1.2, { flip: true })}`, { seed: 1197, sky: 'day' }),
      },
    ],
  },
  {
    id: 'monkey-and-crocodile',
    title: 'The Monkey and the Crocodile',
    zhTitle: '猴子和鱷魚',
    category: 'folk',
    release: '2026-12-12',
    minutes: 5,
    cover: scene(`
      ${ground(200, C.grassDay)}
      ${rRiver(230)}
      ${vFruitTree(90, 210, 1)}
      ${uMonkey(110, 110, 1.1)}
      ${vCroc(260, 258, 1.2, { flip: true })}`, { seed: 1211, sky: 'day' }),
    pages: [
      {
        en: 'A monkey lived in a tree by a river. The tree was full of sweet red fruit. Every day, he threw some fruit down to his friend, the crocodile.',
        zh: '一隻猴子住在河邊的一棵樹上。樹上結滿甜甜的紅色果子。每天，他都丟一些果子給他的朋友鱷魚吃。',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(230)}
          ${vFruitTree(90, 210, 1)}
          ${uMonkey(110, 110, 1.1)}
          <circle cx="190" cy="190" r="6" fill="#c43a6a"/>
          ${vCroc(270, 258, 1.2, { flip: true, open: true })}`, { seed: 1212, sky: 'day' }),
      },
      {
        en: 'The crocodile took some fruit home to his wife. "If the fruit is this sweet, the monkey\'s heart must be even sweeter," she said. "Bring me his heart!"',
        zh: '鱷魚帶了一些果子回家給太太。「果子這麼甜，猴子的心一定更甜，」她說，「把他的心帶來給我！」',
        art: scene(`
          ${rRiver(200)}<rect y="260" width="400" height="40" fill="#5aa9e0"/>
          ${vCroc(130, 250, 1.2)}
          ${vCroc(280, 250, 1.1, { flip: true, open: true })}
          ${speech(240, 120, 110, 'His heart!')}`, { seed: 1213, sky: 'dusk' }),
      },
      {
        en: 'The next day, the crocodile said, "Come to my home for dinner. Jump on my back, and I will carry you across the river."',
        zh: '第二天，鱷魚說：「來我家吃晚餐吧。跳到我背上，我載你過河。」',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(230)}
          ${vFruitTree(90, 210, 1)}
          ${uMonkey(150, 210, 1.1)}
          ${vCroc(270, 258, 1.2, { flip: true })}
          ${speech(270, 140, 100, 'Hop on!')}`, { seed: 1214, sky: 'day' }),
      },
      {
        en: 'In the middle of the river, the crocodile told him the truth. "My wife wants to eat your heart!"',
        zh: '到了河中間，鱷魚把實話告訴他：「我太太想吃你的心！」',
        art: scene(`
          ${uWaves(190)}
          ${vCroc(200, 240, 1.4)}
          ${uMonkey(190, 216, 1, { flip: true })}
          ${speech(260, 120, 120, 'Your heart!')}`, { seed: 1215, sky: 'day' }),
      },
      {
        en: 'The monkey thought fast. "Oh no! I left my heart up in my tree. Take me back, and I will get it for you."',
        zh: '猴子腦筋動得很快。「糟糕！我把心留在樹上了。載我回去，我拿給你。」',
        art: scene(`
          ${uWaves(190)}
          ${vCroc(200, 240, 1.4)}
          ${uMonkey(190, 216, 1, { flip: true })}
          ${speech(150, 110, 120, 'In my tree!')}`, { seed: 1216, sky: 'day' }),
      },
      {
        en: 'The silly crocodile swam back. The monkey jumped up into his tree. "My heart is inside me! No more rides for me!" The crocodile swam away with nothing.',
        zh: '傻傻的鱷魚游了回去。猴子一下跳回樹上。「我的心在我身體裡啦！我再也不坐你的背了！」鱷魚只好什麼都沒拿到就游走了。',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(230)}
          ${vFruitTree(90, 210, 1)}
          ${uMonkey(110, 110, 1.1)}
          ${vCroc(300, 258, 1, { eyes: 'closed' })}
          ${speech(200, 70, 120, 'Silly croc!')}`, { seed: 1217, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'selfish-giant',
    title: 'The Selfish Giant',
    zhTitle: '自私的巨人',
    category: 'folk',
    release: '2026-12-13',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${vBlossom(300, 246, 1.3)}
      ${tGiant(150, 266, 1.6, { arms: 'out' })}
      ${vKid(230, 266, 1, 2, { arms: 'up' })}${vKid(70, 266, 1, 1)}`, { seed: 1221, sky: 'day' }),
    pages: [
      {
        en: 'Every afternoon, the children played in a big, lovely garden. It had soft green grass, pretty flowers and peach trees.',
        zh: '每天下午，孩子們都在一座又大又漂亮的花園裡玩。花園裡有軟軟的綠草、漂亮的花，還有桃子樹。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vBlossom(80, 246, 1.2)}${vBlossom(330, 246, 1.3)}
          ${flowers(1222, 272, 10)}
          ${vKid(160, 266, 1, 2, { arms: 'up' })}${vKid(220, 268, 1, 1)}${vKid(270, 266, 1, 3, { arms: 'up' })}`, { seed: 1222, sky: 'day' }),
      },
      {
        en: 'But it was a giant\'s garden. When he came home, he shouted, "This is MY garden!" He built a high wall and put up a sign.',
        zh: '可是那是巨人的花園。巨人回到家，大吼：「這是我的花園！」他蓋了一道高高的牆，還掛上一個牌子。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vWall(0, 400, 246)}
          ${vSign(290, 240)}
          ${tGiant(150, 266, 1.6, { arms: 'up' })}
          ${vKid(330, 268, 0.9, 2)}${vKid(370, 268, 0.9, 1, { flip: true })}`, { seed: 1223, sky: 'day' }),
      },
      {
        en: 'Spring came to the whole land, but not to the giant\'s garden. Snow and frost stayed there, and the cold north wind blew all day.',
        zh: '春天來到了每個地方，卻沒有來到巨人的花園。那裡只有雪和冰霜，冷冷的北風整天吹個不停。',
        art: scene(`
          ${ground(245, '#f4f6fa')}
          ${vBlossom(100, 246, 1.2, true)}${vBlossom(310, 246, 1.3, true)}
          ${uWind(120, 120, 0.9)}
          ${vFrost()}`, { seed: 1224, sky: 'snow' }),
      },
      {
        en: 'One morning, the giant heard a bird singing. The children had crept in through a little hole in the wall, and the trees were full of flowers again!',
        zh: '有一天早上，巨人聽到小鳥在唱歌。原來孩子們從牆上的小洞鑽了進來，樹上又開滿了花！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vBlossom(90, 246, 1.2)}${vBlossom(200, 246, 1.3)}
          ${lBird(200, 110, 1.2)}
          ${vKid(80, 200, 0.9, 2, { arms: 'up' })}${vKid(150, 268, 1, 1)}${vKid(240, 268, 1, 3, { arms: 'up' })}
          ${vBlossom(340, 246, 1.1, true)}`, { seed: 1225, sky: 'day' }),
      },
      {
        en: 'In one corner, a little boy was too small to climb his tree. That tree was still covered with snow. The giant\'s heart melted.',
        zh: '在一個角落，有個小男孩太小了，爬不上樹。那棵樹還被雪蓋著。巨人的心軟了下來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          <rect x="250" y="0" width="150" height="300" fill="#e8f2fb" opacity=".35"/>
          ${vBlossom(320, 246, 1.3, true)}
          ${vKid(270, 268, 0.9, 0, { arms: 'up', adult: false })}
          ${tGiant(120, 266, 1.6, { flip: true })}`, { seed: 1226, sky: 'day' }),
      },
      {
        en: 'The giant gently lifted the boy into the tree, and it burst into flowers. "It is your garden now, children," he said, and he knocked down the wall.',
        zh: '巨人輕輕的把小男孩抱到樹上，樹馬上開滿了花。「孩子們，現在這是你們的花園了，」他說，然後把牆推倒了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vBlossom(320, 246, 1.3)}
          ${vKid(300, 160, 0.8, 0, { arms: 'up' })}
          ${tGiant(210, 266, 1.6, { arms: 'up' })}
          ${vWall(0, 100, 266, true)}`, { seed: 1227, sky: 'day' }),
      },
      {
        en: 'From then on, the giant played with the children every day. His garden was the happiest place in the land.',
        zh: '從那天起，巨人每天都和孩子們一起玩。他的花園變成全國最快樂的地方。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vBlossom(70, 246, 1.2)}${vBlossom(340, 246, 1.2)}
          ${tGiant(200, 266, 1.6, { arms: 'out' })}
          ${vKid(120, 268, 1, 2, { arms: 'up' })}${vKid(270, 268, 1, 3, { arms: 'up' })}${vKid(200, 140, 0.8, 0, { arms: 'up' })}
          ${flowers(1228, 278, 8)}`, { seed: 1228, sky: 'day' }),
      },
    ],
  },
  {
    id: 'nightingale',
    title: 'The Nightingale',
    zhTitle: '夜鶯',
    category: 'andersen',
    release: '2026-12-14',
    minutes: 6,
    cover: scene(`
      ${vPalaceRoom()}
      ${vEmperor(130, 266, 1.4)}
      ${vNightingale(270, 128, 1.5)}`, { seed: 1231, sky: 'indoor' }),
    pages: [
      {
        en: 'Long ago, an emperor lived in a beautiful palace. In the forest nearby lived a little brown bird called a nightingale. Her song was the most beautiful in the world.',
        zh: '很久以前，一位皇帝住在美麗的皇宮裡。附近的森林裡住著一隻棕色的小鳥，叫做夜鶯。她的歌聲是全世界最好聽的。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(120, 246, 1.5, C.treeDay)}${tree(280, 246, 1.3, C.treeDay)}
          ${vNightingale(150, 140, 1.5)}
          ${fNotes(190, 110)}`, { seed: 1232, sky: 'dusk' }),
      },
      {
        en: '"Bring that bird to me!" said the emperor. A little kitchen girl knew the way. She led everyone into the forest to find her.',
        zh: '「把那隻鳥帶來給我！」皇帝說。一個在廚房工作的小女孩知道路。她帶著大家走進森林去找夜鶯。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(330, 246, 1.5, C.treeDay)}
          ${vNightingale(330, 150, 1.3)}
          ${person(250, 266, 1.1, { hairStyle: 'braids', top: '#f4f0e6', arms: 'up' })}
          ${kFolk(170, 266, 1.1, 0, { adult: true, dress: false })}${kFolk(110, 266, 1.1, 3, { adult: true })}`, { seed: 1233, sky: 'dusk' }),
      },
      {
        en: 'The nightingale sang in the palace. Her song was so sweet that tears of joy filled the emperor\'s eyes.',
        zh: '夜鶯在皇宮裡唱歌。她的歌聲好甜美，皇帝感動得流下開心的眼淚。',
        art: scene(`
          ${vPalaceRoom()}
          ${vEmperor(130, 266, 1.4, { eyes: 'closed' })}
          ${vNightingale(270, 128, 1.5)}
          ${fNotes(300, 90)}`, { seed: 1234, sky: 'indoor' }),
      },
      {
        en: 'One day, a gift came: a golden toy bird covered in jewels. When you wound it up, it sang the same song again and again. Everyone loved the new bird, and the real nightingale quietly flew home.',
        zh: '有一天，有人送來一份禮物：一隻鑲滿寶石的金色玩具鳥。把它的發條轉一轉，它就會一遍又一遍唱同一首歌。大家都好喜歡新的鳥，真的夜鶯就靜靜的飛回家了。',
        art: scene(`
          ${vPalaceRoom()}
          ${uTable(160, 266, 1)}${vToyBird(160, 214, 1.6)}
          ${vEmperor(290, 266, 1.4, { flip: true, arms: 'out' })}
          ${vNightingale(200, 90, 1.1)}`, { seed: 1235, sky: 'indoor' }),
      },
      {
        en: 'But one night, the toy bird went "Whirr... clunk!" It broke and could not sing anymore. The palace was very quiet.',
        zh: '可是有一天晚上，玩具鳥發出「嘰——喀啦！」的聲音。它壞掉了，再也不能唱歌。皇宮裡變得好安靜。',
        art: scene(`
          ${vPalaceRoom()}
          ${uTable(160, 266, 1)}${vToyBird(160, 214, 1.6, true)}
          ${vEmperor(290, 266, 1.4, { flip: true, eyes: 'closed' })}
          ${speech(160, 120, 80, 'Clunk!')}`, { seed: 1236, sky: 'indoor' }),
      },
      {
        en: 'Years later, the emperor became very sick. No one could sing for him. Then, at the window, the real nightingale began to sing. Her song made him feel stronger and stronger.',
        zh: '過了好幾年，皇帝生了重病。沒有人能唱歌給他聽。這時，真的夜鶯飛到窗邊唱起歌來。她的歌讓皇帝覺得身體越來越有力氣。',
        art: scene(`
          ${vPalaceRoom()}
          ${vPalaceBed(200, 266, 1.1)}
          ${kBedHead(150, 214, 1.1, { hair: C.hairBlack, eyes: 'closed' })}
          ${vNightingale(200, 140, 1.3)}
          ${fNotes(230, 100)}`, { seed: 1237, sky: 'indoor' }),
      },
      {
        en: 'In the morning, the emperor got up, well again. "Please stay," he said. "I must be free," said the nightingale, "but I will come and sing for you." And she came back to sing, again and again.',
        zh: '到了早上，皇帝起床了，病都好了。「請留下來吧，」他說。「我需要自由，」夜鶯說，「可是我會常常來唱歌給你聽。」後來，她真的一次又一次回來唱歌。',
        art: scene(`
          ${vPalaceRoom()}
          ${vEmperor(130, 266, 1.4, { arms: 'out' })}
          ${vNightingale(200, 140, 1.3)}
          ${fNotes(230, 100)}`, { seed: 1238, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'twelve-dancing-princesses',
    title: 'The Twelve Dancing Princesses',
    zhTitle: '十二個跳舞的公主',
    category: 'grimm',
    release: '2026-12-15',
    minutes: 6,
    cover: scene(`
      ${jHall(true)}
      ${[60, 115, 170, 230, 285, 340].map((x, i) => vPrincess(x, 266, 1.1, i, { arms: i % 2 ? 'up' : 'out' })).join('')}`, { seed: 1241, sky: 'indoor' }),
    pages: [
      {
        en: 'A king had twelve daughters. Every night, he locked their bedroom door. But every morning, their shoes were worn out with holes!',
        zh: '一位國王有十二個女兒。每天晚上，他都把她們的房門鎖起來。可是每天早上，她們的鞋子都磨破了洞！',
        art: scene(`
          ${jRoom()}
          ${mKing(120, 266, 1.3, { arms: 'out' })}
          ${vShoes(210, 270, 1.2)}${vShoes(270, 272, 1.1)}${vShoes(330, 270, 1.2)}
          ${speech(120, 110, 50, '?')}`, { seed: 1242, sky: 'indoor' }),
      },
      {
        en: '"Whoever finds out where they dance may marry one of them," said the king. Many princes tried, but they all fell asleep.',
        zh: '「誰能查出她們去哪裡跳舞，就可以娶其中一位公主，」國王說。很多王子都試過了，可是他們全都睡著了。',
        art: scene(`
          ${jRoom()}
          ${lPrince(130, 266, 1.2, { eyes: 'closed' })}${lPrince(250, 266, 1.2, { eyes: 'closed', flip: true })}
          ${fZ(150, 150)}${fZ(270, 150)}`, { seed: 1243, sky: 'indoor' }),
      },
      {
        en: 'Then a poor soldier came. A kind old woman gave him a cloak. "Wear it, and no one can see you," she said. "And do not drink the wine they give you."',
        zh: '後來來了一個窮士兵。一位和善的老婆婆送他一件斗篷。「穿上它，就沒有人看得見你，」她說，「還有，不要喝她們給你的酒。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(340, 246, 1.3, C.treeDay)}
          ${vSoldier(140, 266, 1.3)}
          ${lOldWoman(240, 266, 1.2, { flip: true })}
          <path d="M190,210 q20,-24 40,0 v30 h-40 Z" fill="#5a4a7a"/>`, { seed: 1244, sky: 'day' }),
      },
      {
        en: 'That night, he poured the wine away and pretended to sleep. The princesses put on their best dresses. The oldest one knocked on her bed, and it opened to a secret staircase!',
        zh: '那天晚上，他偷偷把酒灑掉，假裝睡覺。公主們穿上最漂亮的禮服。大公主敲了敲她的床，床竟然打開，出現一道祕密樓梯！',
        art: scene(`
          ${jRoom()}
          <path d="M200,266 h80 l-10,-12 h-60 Z M210,254 h60 l-8,-10 h-44 Z" fill="#2a1e3d"/>
          ${vPrincess(120, 266, 1.2, 0, { arms: 'out' })}${vPrincess(320, 266, 1.1, 1)}${vPrincess(370, 266, 1.1, 2)}
          ${vSoldier(50, 266, 1.1, { eyes: 'closed' })}`, { seed: 1245, sky: 'indoor' }),
      },
      {
        en: 'The soldier put on his cloak and followed them. They walked through a forest with silver leaves, then gold leaves, then diamond leaves. He broke off a little twig from each one.',
        zh: '士兵穿上斗篷跟在後面。她們走過一座銀葉子的森林，然後是金葉子，再來是鑽石葉子。他從每一種樹上各折了一根小樹枝。',
        art: scene(`
          <rect width="400" height="300" fill="#2a2440"/><rect y="245" width="400" height="55" fill="#3a3456"/>
          ${vMagicTree(70, 246, 1, '#c9d2dc')}${vMagicTree(200, 246, 1.1, C.gold)}${vMagicTree(330, 246, 1, '#bfe8f8')}
          ${vPrincess(150, 268, 1, 3)}${vPrincess(260, 268, 1, 4)}
          ${vSoldier(110, 268, 1.1, { cloak: true, arms: 'up' })}`, { seed: 1246, sky: 'indoor' }),
      },
      {
        en: 'They came to a lake. Twelve princes rowed them across to a shining castle. There, they danced and danced until their shoes were full of holes.',
        zh: '她們來到一座湖邊。十二位王子划船載她們到一座閃閃發亮的城堡。她們在那裡跳呀跳，一直跳到鞋子都破了洞。',
        art: scene(`
          ${jHall(true)}
          ${jChandelier(200, 30)}
          ${lPrince(90, 266, 1.1)}${vPrincess(130, 266, 1.1, 0, { arms: 'up' })}
          ${lPrince(250, 266, 1.1)}${vPrincess(290, 266, 1.1, 1, { arms: 'up', flip: true })}
          ${vSoldier(360, 266, 1, { cloak: true })}`, { seed: 1247, sky: 'indoor' }),
      },
      {
        en: 'In the morning, the soldier showed the king the three twigs. The princesses had to tell the truth. The soldier married the oldest princess, and everyone danced at the wedding.',
        zh: '早上，士兵把三根樹枝拿給國王看。公主們只好說出實話。士兵娶了大公主，大家在婚禮上一起跳舞。',
        art: scene(`
          ${jHall(false)}
          ${mKing(80, 266, 1.3)}
          ${vSoldier(190, 266, 1.3, { arms: 'out' })}${vTwigs(218, 232, 0.9)}
          ${vPrincess(260, 266, 1.3, 0)}
          ${vPrincess(330, 266, 1.1, 1, { arms: 'up' })}${vPrincess(375, 266, 1.1, 2, { arms: 'up' })}`, { seed: 1248, sky: 'indoor' }),
      },
    ],
  },
);
