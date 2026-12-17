// Daily stories batch ak (each has a release date). Appends to STORIES from stories.js.
// Helpers are prefixed with ak to avoid clashing with other batches. Uses earlier batch helpers too.

// Ole the dream-bringer.
function akOle(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#4a5ab0', legs: '#2f3a7a', hair: C.hairGray, beard: C.hairGray, hat: 'pointy', hatColor: '#6a4ab0', ...o });
}
// An umbrella held up: picture = colourful panels with little pictures, plain = grey.
function akUmbrella(x, y, s = 1, picture = true) {
  const cols = picture ? ['#f58ab0', '#7aa6d9', '#8fd18f', '#f2c14e', '#c48fe8'] : ['#8a8a96', '#9a9aa6', '#8a8a96', '#9a9aa6', '#8a8a96'];
  const panels = cols.map((c, i) => {
    const a0 = Math.PI + (i / 5) * Math.PI, a1 = Math.PI + ((i + 1) / 5) * Math.PI;
    return `<path d="M0,0 L${(Math.cos(a0) * 50).toFixed(1)},${(Math.sin(a0) * 50).toFixed(1)} A50,50 0 0 1 ${(Math.cos(a1) * 50).toFixed(1)},${(Math.sin(a1) * 50).toFixed(1)} Z" fill="${c}"/>`;
  }).join('');
  const pics = picture ? `<g transform="translate(-30 -22) scale(.4)"><polygon points="${starPoints(12, 5)}" fill="#fff6a8"/></g><circle cx="0" cy="-34" r="5" fill="#fff"/><path d="M22,-24 q6,-6 12,0" stroke="#fff" stroke-width="3" fill="none"/>` : '';
  return wrap(x, y, s, false, `${panels}${pics}<path d="M0,0 V60 q0,8 -8,8" stroke="#5a3a24" stroke-width="3" fill="none"/>`);
}
function akMilk(x, y) {
  return [[0, 0], [8, 10], [-6, 14], [4, 22]].map(([a, b]) => `<path d="M${x + a},${y + b} q-3,5 0,7 q3,-2 0,-7 Z" fill="#fbfbff"/>`).join('');
}
function akBedRoom() {
  return `${kCabin(true)}${bed(230, 266, 1.4, '#7c8fd1')}`;
}
function akSkyBoat(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-50,-10 h100 l-14,18 h-72 Z" fill="#c9783a"/><path d="M0,-10 v-60" stroke="#5a3a24" stroke-width="3"/><path d="M2,-66 q26,18 0,50 Z" fill="#f4f0e6"/>`);
}

// The bat, the birds and the beasts.
function akBat(x, y, s = 1, { flip = false, eyes = 'open', wings = 'open' } = {}) {
  const w = wings === 'open'
    ? '<path d="M-6,-30 q-20,-22 -46,-14 q8,6 4,14 q10,-4 14,6 q8,-8 18,0 Z" fill="#5a4a6a"/><path d="M6,-30 q20,-22 46,-14 q-8,6 -4,14 q-10,-4 -14,6 q-8,-8 -18,0 Z" fill="#5a4a6a"/>'
    : '<path d="M-10,-34 q-12,10 -6,24 l8,-4 Z M10,-34 q12,10 6,24 l-8,-4 Z" fill="#5a4a6a"/>';
  return wrap(x, y, s, flip, `${w}<ellipse cx="0" cy="-26" rx="11" ry="14" fill="#7a6a8a"/>
    <polygon points="-8,-40 -10,-52 -2,-42" fill="#7a6a8a"/><polygon points="8,-40 10,-52 2,-42" fill="#7a6a8a"/>
    ${eye(-4, -32, eyes === 'closed', 1.8)}${eye(4, -32, eyes === 'closed', 1.8)}<path d="M-2,-26 l2,3 l2,-3" stroke="#fff" stroke-width="1.4" fill="none"/>`);
}
function akFlag(x, y, s = 1, color = '#d9473f') {
  return wrap(x, y, s, false, `<path d="M0,0 V-70" stroke="#7a4f2c" stroke-width="3"/><path d="M2,-70 h34 l-8,10 l8,10 h-34 Z" fill="${color}"/>`);
}
function akFinish(x0, x1, y) {
  return `<path d="M${x0},${y} H${x1}" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>`;
}

// The lion's whisker.
function akMom(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#e8783a', hair: C.hairBlack, hairStyle: 'curly', skin: '#c99a6a', ...o });
}
function akBoy(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#4fb0a8', legs: '#5a4a3a', hair: C.hairBlack, hairStyle: 'curly', skin: '#b5845a', ...o });
}
function akWise(x, y, s = 1, o = {}) {
  return uOldMan(x, y, s, { top: '#f4ecd8', skin: '#a8784a', ...o });
}
function akSavanna(y = 245) {
  return `${ground(y, '#d9c070')}${[[60, y], [340, y]].map(([tx, ty]) => wrap(tx, ty + 2, 1, false, '<rect x="-5" y="-60" width="10" height="60" fill="#7a5232"/><ellipse cx="0" cy="-66" rx="44" ry="14" fill="#5f8a3a"/>')).join('')}`;
}
function akWhisker(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M-30,0 Q0,-10 30,-4" stroke="#f4ecd8" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-30" cy="0" r="2.4" fill="#c9a060"/>');
}
function akHut(x, y, s = 1) {
  return wrap(x, y, s, false, '<rect x="-34" y="-44" width="68" height="44" fill="#c9a060"/><polygon points="-44,-40 0,-84 44,-40" fill="#9a7a3a"/><rect x="-9" y="-28" width="18" height="28" fill="#6a4426"/>');
}

// Kintaro.
function akKintaro(x, y, s = 1, o = {}) {
  const hy = y - 61 * s;
  return `${person(x, y, s, { dress: false, top: '#d9473f', legs: '#d9473f', hair: C.hairBlack, ...o })}
    <rect x="${x - 7 * s}" y="${hy + 24 * s}" width="${14 * s}" height="${14 * s}" rx="${3 * s}" fill="#f2c14e"/>`;
}
function akDeer(x, y, s = 1, { flip = false } = {}) {
  return wrap(x, y, s, flip, `${[-20, -10, 10, 20].map((lx) => `<rect x="${lx - 2.5}" y="-30" width="5" height="30" fill="#9a6a3a"/>`).join('')}
    <ellipse cx="0" cy="-38" rx="28" ry="13" fill="#c9884a"/>${[-12, 0, 12].map((d) => `<circle cx="${d}" cy="-42" r="2.4" fill="#f4ecd8"/>`).join('')}
    <path d="M18,-44 L28,-66 L38,-62 L28,-40 Z" fill="#c9884a"/><ellipse cx="36" cy="-70" rx="10" ry="8" fill="#c9884a"/>
    <ellipse cx="30" cy="-80" rx="3" ry="7" fill="#c9884a" transform="rotate(-20 30 -80)"/><circle cx="45" cy="-68" r="2.6" fill="${C.ink}"/>${eye(36, -72, false, 1.8)}`);
}
function akMountains() {
  return `<path d="M0,200 L80,110 L160,180 L250,90 L340,170 L400,130 V245 H0 Z" fill="#7aa87a"/><path d="M0,220 L120,150 L220,210 L320,160 L400,200 V245 H0 Z" fill="#5f9a5f"/>`;
}
// The river seen from the side: a bank on each side and the water between them.
function akRiverGap(x0 = 140, x1 = 290) {
  return `${ground(245, C.grassDay)}<rect x="${x0}" y="246" width="${x1 - x0}" height="54" fill="#3f78b8"/>
    <path d="M${x0 + 10},266 q10,-5 20,0 t20,0 M${x0 + 50},284 q10,-5 20,0 t20,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".6"/>
    <path d="M${x0},246 v54 M${x1},246 v54" stroke="#4f8a3f" stroke-width="4"/>`;
}
function akLogBridge(x0, x1, y) {
  return `<rect x="${x0}" y="${y - 10}" width="${x1 - x0}" height="14" rx="7" fill="#9a6a3a"/><path d="M${x0 + 20},${y - 3} h${x1 - x0 - 40}" stroke="#7a4f2c" stroke-width="2"/><circle cx="${x1}" cy="${y - 3}" r="7" fill="#c9a060" stroke="#7a4f2c"/>`;
}

// The mole's first sunrise.
function akMole(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<ellipse cx="0" cy="-16" rx="24" ry="16" fill="#4a3e46"/><ellipse cx="-10" cy="-2" rx="8" ry="3" fill="#f4a7b9"/><ellipse cx="12" cy="-2" rx="8" ry="3" fill="#f4a7b9"/>
    <ellipse cx="24" cy="-16" rx="9" ry="7" fill="#4a3e46"/><circle cx="33" cy="-16" r="4" fill="#f4a7b9"/>
    ${eye(24, -19, eyes === 'closed', 1.4, '#fff')}<path d="M30,-12 l8,-2 M30,-10 l8,2" stroke="#c9bcc9" stroke-width="1"/>`);
}
function akTunnel() {
  return `<rect width="400" height="300" fill="#6a4a32"/>
    <path d="M0,200 Q100,170 200,190 T400,180 V250 Q300,240 200,250 T0,240 Z" fill="#3a2a1e"/>
    ${[[60, 60], [200, 40], [330, 90], [120, 120], [280, 140]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="5" fill="#8a6a4a"/>`).join('')}
    <path d="M90,0 q6,40 -4,70 M300,0 q-8,30 4,60" stroke="#9a7a4a" stroke-width="3" fill="none"/>`;
}
function akHill(color = '#5f8a5f') {
  return `<path d="M0,230 Q200,170 400,230 V300 H0 Z" fill="${color}"/>`;
}
function akMoleHole(x, y) {
  return `<ellipse cx="${x}" cy="${y}" rx="26" ry="9" fill="#5a3f2b"/><ellipse cx="${x}" cy="${y + 1}" rx="18" ry="6" fill="#2b2018"/>`;
}
function akSunrise(y = 230) {
  return `<circle cx="200" cy="${y}" r="60" fill="#ffb347" opacity=".35"/><circle cx="200" cy="${y}" r="40" fill="#ffd27a"/>`;
}
function akPreDawn() {
  return `<rect width="400" height="300" fill="#2f3a6a"/><rect y="120" width="400" height="180" fill="#5a4a8a" opacity=".6"/>${skyStars(2370, 18, 120)}`;
}
function akDawn() {
  return `<rect width="400" height="300" fill="#f0a878"/><rect width="400" height="120" fill="#8a7ac0" opacity=".55"/>`;
}

STORIES.push(
  {
    id: 'ole-the-dream-bringer',
    title: 'Ole the Dream-Bringer',
    zhTitle: '夢神奧勒',
    category: 'andersen',
    release: '2027-03-06',
    minutes: 5,
    cover: scene(`
      ${akBedRoom()}
      ${kBedHead(230, 266, 1.4, { hair: C.hairBrown })}
      ${akOle(120, 266, 1.3, { arms: 'up' })}${akUmbrella(150, 150, 0.9)}`, { seed: 2301, sky: 'indoor' }),
    pages: [
      {
        en: 'When night comes, a little man named Ole tiptoes into children\'s rooms. He wears soft socks, so nobody can hear him.',
        zh: '夜晚來的時候，一個叫奧勒的小個子會踮著腳尖走進孩子們的房間。他穿著軟軟的襪子，所以沒有人聽得到他。',
        art: scene(`
          ${kCabin(true)}
          ${akOle(180, 266, 1.4)}
          ${speech(220, 120, 80, 'Shh...')}`, { seed: 2302, sky: 'indoor' }),
      },
      {
        en: 'He sprinkles a little sweet milk on the children\'s eyes. Their eyes grow heavy, and they start to yawn.',
        zh: '他在孩子們的眼睛上灑一點點甜甜的牛奶。他們的眼皮變得好重，開始打哈欠。',
        art: scene(`
          ${akBedRoom()}
          ${kBedHead(230, 266, 1.4, { hair: C.hairBrown })}
          ${akOle(110, 266, 1.3, { arms: 'out' })}${akMilk(150, 190)}`, { seed: 2303, sky: 'indoor' }),
      },
      {
        en: 'Ole carries two umbrellas. One is covered with bright pictures. The other one is plain, with no pictures at all.',
        zh: '奧勒帶著兩把傘。一把上面畫滿了明亮的圖畫。另一把很樸素，上面什麼圖都沒有。',
        art: scene(`
          ${kCabin(true)}
          ${akOle(200, 266, 1.4, { arms: 'out' })}
          ${akUmbrella(120, 170, 0.9)}${akUmbrella(290, 170, 0.9, false)}`, { seed: 2304, sky: 'indoor' }),
      },
      {
        en: 'Over children who go to bed nicely, he opens the picture umbrella. Then they dream wonderful dreams all night long.',
        zh: '乖乖上床睡覺的孩子，他就在他們頭上打開畫滿圖畫的傘。這樣他們整個晚上都會做好美的夢。',
        art: scene(`
          ${akBedRoom()}
          ${kBedHead(230, 266, 1.4, { hair: C.hairBrown })}
          ${akUmbrella(200, 140, 1.4)}
          ${akOle(90, 266, 1.2, { arms: 'up' })}`, { seed: 2305, sky: 'indoor' }),
      },
      {
        en: 'One night, Hal dreamed that he was sailing a little boat across the sky. The stars were his lanterns, and the moon waved hello.',
        zh: '有一天晚上，小哈夢到自己划著一艘小船，在天空中航行。星星是他的燈籠，月亮還跟他揮手打招呼。',
        art: scene(`
          ${akSkyBoat(200, 200, 1.3)}${person(196, 186, 0.8, { dress: false, top: '#7aa6d9', hair: C.hairBrown })}
          ${moonFace(320, 80, 34, { mood: 'smile' })}
          ${cloud(80, 240, 1.4)}${cloud(320, 250, 1.2)}`, { seed: 2306, sky: 'night', showMoon: false }),
      },
      {
        en: 'In the morning, Hal woke up smiling. "Thank you, Ole," he whispered. Tonight, maybe Ole will visit you too.',
        zh: '早上，小哈笑著醒過來。「謝謝你，奧勒，」他小聲的說。今天晚上，說不定奧勒也會來找你喔。',
        art: scene(`
          ${kCabin(false)}${bed(230, 266, 1.4, '#7c8fd1')}
          ${person(150, 266, 1.3, { dress: false, top: '#7aa6d9', legs: '#3a4a6a', hair: C.hairBrown, arms: 'up' })}
          ${fNotes(200, 140)}`, { seed: 2307, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'bat-birds-beasts',
    senses: { finish: '終點' },
    title: 'The Bat, the Birds and the Beasts',
    zhTitle: '蝙蝠和鳥獸',
    category: 'aesop',
    release: '2027-03-07',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${lBird(80, 150, 1.6)}${rDove(130, 120, 1.2)}
      ${akBat(200, 110, 1.4)}
      ${bear(290, 266, 1.1, { flip: true })}${fox(350, 266, 0.8, { flip: true })}`, { seed: 2311, sky: 'dusk' }),
    pages: [
      {
        en: 'One day, the birds and the beasts had a big race. The birds had a red flag, and the beasts had a blue flag.',
        zh: '有一天，鳥類和獸類舉行一場大賽跑。鳥類拿紅旗，獸類拿藍旗。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${akFlag(70, 266, 1.2, '#d9473f')}${akFlag(330, 266, 1.2, '#4f86d6')}
          ${lBird(120, 230, 1.4)}${rDove(160, 220, 1)}
          ${bear(250, 266, 1)}${bunny(300, 266, 0.9, { flip: true })}`, { seed: 2312, sky: 'day' }),
      },
      {
        en: 'At first, the birds were winning. The bat flew to them. "I have wings," he said. "I am a bird, like you!"',
        zh: '一開始，鳥類領先。蝙蝠飛到他們那邊。「我有翅膀，」他說，「我是鳥，跟你們一樣！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${akFlag(80, 266, 1.2, '#d9473f')}
          ${lBird(150, 200, 1.4)}${rDove(110, 160, 1)}
          ${akBat(250, 150, 1.3, { flip: true })}
          ${speech(240, 60, 110, 'I am a bird!')}`, { seed: 2313, sky: 'day' }),
      },
      {
        en: 'Then the beasts began to win. The bat ran over to them. "I have fur," he said. "I am a beast, like you!"',
        zh: '後來，換獸類領先了。蝙蝠又跑到他們那邊。「我有毛，」他說，「我是野獸，跟你們一樣！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${akFlag(320, 266, 1.2, '#4f86d6')}
          ${bear(250, 266, 1.1, { flip: true })}${fox(340, 266, 0.8, { flip: true })}
          ${akBat(140, 250, 1.3, { wings: 'closed' })}
          ${speech(60, 110, 120, 'I am a beast!')}`, { seed: 2314, sky: 'day' }),
      },
      {
        en: 'After the race, the birds and the beasts talked together. "The bat only joins whoever is winning," they said. "He is not really our friend."',
        zh: '比賽結束後，鳥類和獸類聊了起來。「蝙蝠只會跑去贏的那一邊，」他們說，「他不是我們真正的朋友。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${lBird(100, 230, 1.4)}${rDove(150, 216, 1)}
          ${bear(260, 266, 1.1, { flip: true })}${bunny(330, 266, 0.9, { flip: true })}
          ${akBat(200, 90, 1, { eyes: 'closed' })}`, { seed: 2315, sky: 'dusk' }),
      },
      {
        en: 'That night, the bat felt lonely. He hung upside down in a tree and thought. "Tomorrow, I will be a true friend to everyone."',
        zh: '那天晚上，蝙蝠覺得好孤單。他頭朝下掛在樹上，想了又想。「明天，我要當大家真正的朋友。」',
        art: scene(`
          ${ground(250, C.grass)}
          ${sBranch(80, 80, 240)}
          <g transform="translate(200 84) rotate(180)">${akBat(0, -60, 1.3, { wings: 'closed', eyes: 'closed' })}</g>`, { seed: 2316, sky: 'night' }),
      },
      {
        en: 'The next day, the bat said sorry. He cheered for the birds and the beasts at the same time. And everyone let him wave the finish flag.',
        zh: '第二天，蝙蝠跟大家說對不起。他同時幫鳥類和獸類加油。大家就讓他揮舞終點的旗子。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${akFinish(0, 400, 262)}
          ${akBat(200, 110, 1.3)}${akFlag(214, 120, 0.7, '#f2c14e')}
          ${lBird(90, 230, 1.4)}${bear(300, 266, 1.1, { flip: true })}`, { seed: 2317, sky: 'day' }),
      },
    ],
  },
  {
    id: 'lions-whisker',
    title: 'The Lion\'s Whisker',
    zhTitle: '獅子的鬍鬚',
    category: 'folk',
    release: '2027-03-08',
    minutes: 5,
    cover: scene(`
      ${akSavanna()}
      ${akMom(130, 266, 1.4, { arms: 'out' })}
      ${lion(270, 266, 1.4, { flip: true })}`, { seed: 2321, sky: 'day' }),
    pages: [
      {
        en: 'Abeba married a kind man who had a little boy. She loved the boy, but he would not talk to her or play with her.',
        zh: '阿貝芭嫁給一位善良的男人，他有一個小男孩。她很愛這個男孩，可是男孩不肯跟她說話，也不肯跟她玩。',
        art: scene(`
          ${akSavanna()}
          ${akHut(320, 250, 1.1)}
          ${akMom(130, 266, 1.4, { arms: 'out' })}
          ${akBoy(230, 266, 1.2, { flip: true })}`, { seed: 2322, sky: 'day' }),
      },
      {
        en: 'She went to a wise old man. "Please make a magic drink, so the boy will love me," she said.',
        zh: '她去找一位有智慧的老爺爺。「請做一杯魔法飲料，讓那個孩子喜歡我，」她說。',
        art: scene(`
          ${akSavanna()}
          ${akWise(260, 266, 1.4, { flip: true })}
          ${akMom(140, 266, 1.4, { arms: 'out' })}
          ${speech(30, 90, 140, 'Please help me.')}`, { seed: 2323, sky: 'day' }),
      },
      {
        en: '"First, bring me a whisker from a living lion," said the wise man. Abeba was afraid, but she said yes.',
        zh: '「你先帶一根活獅子的鬍鬚來給我，」老爺爺說。阿貝芭很害怕，可是她答應了。',
        art: scene(`
          ${akSavanna()}
          ${akWise(260, 266, 1.4, { flip: true, arms: 'up' })}
          ${akMom(140, 266, 1.4, { eyes: 'closed' })}
          ${akWhisker(300, 140, 1.2)}`, { seed: 2324, sky: 'dusk' }),
      },
      {
        en: 'Every day, she brought food to the lion and stood a little closer. The lion grew used to her quiet, gentle voice.',
        zh: '每天，她都帶食物給獅子，每天都站得更近一點點。獅子慢慢習慣了她安靜又溫柔的聲音。',
        art: scene(`
          ${akSavanna()}
          ${akMom(150, 266, 1.4, { arms: 'out' })}${nBone(200, 262, 1.1)}
          ${lion(290, 266, 1.4, { flip: true, eyes: 'closed' })}`, { seed: 2325, sky: 'day' }),
      },
      {
        en: 'At last, the lion let her sit beside him. Very gently, she pulled out one whisker. The lion did not even wake up.',
        zh: '最後，獅子讓她坐在旁邊。她非常輕的拔下一根鬍鬚。獅子連醒都沒醒。',
        art: scene(`
          ${akSavanna()}
          ${lion(240, 266, 1.5, { flip: true, eyes: 'closed' })}
          ${akMom(150, 266, 1.4, { arms: 'up' })}${akWhisker(180, 168, 1)}
          ${fZ(260, 150)}`, { seed: 2326, sky: 'dusk' }),
      },
      {
        en: 'The wise man smiled. "You do not need magic. You were patient with the lion. Be patient with the boy, too." So she was. Little by little, the boy began to smile at her.',
        zh: '老爺爺笑了。「你不需要魔法。你對獅子很有耐心。對那個孩子也要一樣有耐心。」她真的這樣做了。慢慢的，男孩開始對她笑了。',
        art: scene(`
          ${akSavanna()}
          ${akHut(330, 250, 1)}
          ${akMom(150, 266, 1.4, { arms: 'out' })}
          ${akBoy(230, 266, 1.2, { flip: true, arms: 'out' })}`, { seed: 2327, sky: 'day' }),
      },
    ],
  },
  {
    id: 'kintaro',
    title: 'Kintaro, the Strong Boy',
    zhTitle: '金太郎',
    category: 'folk',
    release: '2027-03-09',
    minutes: 5,
    cover: scene(`
      ${akMountains()}${ground(245, C.grassDay)}
      ${akKintaro(170, 266, 1.4, { arms: 'up' })}
      ${bear(270, 266, 1.1, { flip: true })}${uMonkey(90, 266, 1.3)}`, { seed: 2331, sky: 'day' }),
    pages: [
      {
        en: 'High in the mountains lived a boy named Kintaro. He was very strong, and all the forest animals were his friends.',
        zh: '在高高的山上，住著一個叫金太郎的男孩。他力氣好大，森林裡所有的動物都是他的好朋友。',
        art: scene(`
          ${akMountains()}${ground(245, C.grassDay)}
          ${akKintaro(200, 266, 1.4)}
          ${bear(110, 266, 1)}${uMonkey(290, 266, 1.2)}${bunny(340, 266, 0.8, { flip: true })}${akDeer(60, 266, 0.9)}`, { seed: 2332, sky: 'day' }),
      },
      {
        en: 'Every day, Kintaro and Bear played a pushing game. Push, push! Sometimes Bear won, and sometimes Kintaro won.',
        zh: '每天，金太郎和熊都玩推來推去的遊戲。推呀推！有時候熊贏，有時候金太郎贏。',
        art: scene(`
          ${akMountains()}${ground(245, C.grassDay)}
          ${akKintaro(170, 266, 1.4, { arms: 'out' })}
          ${bear(240, 266, 1.2, { flip: true })}
          ${uMonkey(340, 266, 1.1, { flip: true })}
          ${speech(150, 90, 90, 'Push!')}`, { seed: 2333, sky: 'day' }),
      },
      {
        en: 'One day, the friends came to a wide river. The water was fast and deep. "How can we get across?" asked Rabbit.',
        zh: '有一天，朋友們來到一條很寬的河邊。河水又急又深。「我們要怎麼過去呢？」兔子問。',
        art: scene(`
          ${akRiverGap()}
          ${akKintaro(45, 266, 1.2)}${bunny(92, 266, 0.75)}${akDeer(120, 266, 0.6)}
          ${speech(150, 110, 170, 'How can we get across?')}`, { seed: 2334, sky: 'day' }),
      },
      {
        en: 'Kintaro found a tall, dead tree. He pushed with all his might. Creak, crash! The tree fell right across the river.',
        zh: '金太郎找到一棵高高的枯樹。他用盡全身的力氣推。嘎吱，轟隆！大樹剛好倒在河上。',
        art: scene(`
          ${akRiverGap()}
          ${akKintaro(70, 266, 1.3, { arms: 'out' })}
          ${akLogBridge(110, 330, 250)}
          ${speech(200, 110, 110, 'Crash!')}`, { seed: 2335, sky: 'day' }),
      },
      {
        en: 'Now the tree was a bridge. One by one, the animals walked across it. Monkey even did a little dance in the middle.',
        zh: '現在大樹變成了一座橋。動物們一個接一個走過去。猴子還在橋中間跳了一小段舞。',
        art: scene(`
          ${akRiverGap()}
          ${akLogBridge(110, 330, 250)}
          ${bunny(170, 242, 0.75)}${uMonkey(220, 242, 1)}${akDeer(275, 242, 0.65)}
          ${akKintaro(55, 266, 1.2, { arms: 'up' })}`, { seed: 2336, sky: 'day' }),
      },
      {
        en: 'On the other side, everyone cheered. "Thank you, Kintaro!" Kintaro laughed. "Strong arms are best when they help friends."',
        zh: '到了對岸，大家都歡呼起來。「謝謝你，金太郎！」金太郎哈哈大笑。「力氣大，最好就是用來幫助朋友。」',
        art: scene(`
          ${akMountains()}${ground(245, C.grassDay)}
          ${akKintaro(200, 266, 1.4, { arms: 'up' })}
          ${bear(110, 266, 1)}${uMonkey(280, 266, 1.2, { flip: true })}${bunny(340, 266, 0.8, { flip: true })}`, { seed: 2337, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'mole-first-sunrise',
    title: 'Mole\'s First Sunrise',
    zhTitle: '鼴鼠第一次看日出',
    category: 'friends',
    release: '2027-03-10',
    minutes: 5,
    cover: scene(`
      ${akDawn()}${akSunrise(230)}${akHill()}
      ${akMole(200, 252, 1.6)}${lBird(280, 236, 1.4)}`, { seed: 2341, sky: 'day', showMoon: false }),
    pages: [
      {
        en: 'Little Mole lived deep under the ground. He dug long tunnels all day. He had never, ever seen the sun come up.',
        zh: '小鼴鼠住在深深的地底下。他整天都在挖長長的隧道。他從來沒有看過太陽升起來。',
        art: scene(`
          ${akTunnel()}
          ${akMole(200, 238, 1.6)}`, { seed: 2342, sky: 'indoor' }),
      },
      {
        en: 'One evening, Robin peeked into his hole. "Tomorrow morning, come with me," she said. "I will show you the sunrise."',
        zh: '有一天傍晚，知更鳥從洞口往裡面看。「明天早上跟我來，」她說，「我帶你去看日出。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${akMoleHole(200, 268)}${akMole(192, 270, 1.1)}
          ${lBird(270, 250, 1.6, '#e8783a')}
          ${speech(220, 140, 150, 'Come with me!')}`, { seed: 2343, sky: 'dusk' }),
      },
      {
        en: 'Very early, while it was still dark, Mole and Robin climbed up the hill. Rabbit came too, yawning.',
        zh: '一大早，天還黑黑的，鼴鼠和知更鳥就爬上了小山丘。兔子也打著哈欠一起來了。',
        art: scene(`
          ${akPreDawn()}${akHill('#3a4a6a')}
          ${akMole(160, 248, 1.3)}${lBird(220, 236, 1.4, '#e8783a')}${bunny(290, 248, 1, { eyes: 'closed', flip: true })}`, { seed: 2344, sky: 'indoor' }),
      },
      {
        en: 'They sat on the top and waited. The sky turned purple, then pink, then orange. "Look!" whispered Robin.',
        zh: '他們坐在山頂上等著。天空先變成紫色，然後是粉紅色，接著是橘色。「你看！」知更鳥小聲的說。',
        art: scene(`
          ${akDawn()}${akHill('#4a5a6a')}
          ${akMole(160, 248, 1.3)}${lBird(220, 236, 1.4, '#e8783a')}${bunny(290, 248, 1, { flip: true })}`, { seed: 2345, sky: 'indoor' }),
      },
      {
        en: 'A golden sun slowly rose over the hills. Its warm light touched Mole\'s little nose. "Oh," said Mole. "It is so beautiful."',
        zh: '金色的太陽慢慢從山後面升起來。溫暖的陽光照在鼴鼠小小的鼻子上。「哇，」鼴鼠說，「好美喔。」',
        art: scene(`
          ${akDawn()}${akSunrise(220)}${akHill()}
          ${akMole(200, 252, 1.6, { eyes: 'closed' })}
          ${speech(230, 110, 120, 'So beautiful!')}`, { seed: 2346, sky: 'day', showMoon: false }),
      },
      {
        en: 'After that, Mole still dug his tunnels. But on special days, he climbed the hill with his friends to say good morning to the sun.',
        zh: '從那以後，鼴鼠還是會挖他的隧道。可是在特別的日子，他會跟朋友們一起爬上山丘，跟太陽說早安。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${flowers(2347, 270, 8)}
          ${akMole(170, 266, 1.4)}${lBird(240, 240, 1.4, '#e8783a')}${bunny(310, 266, 1, { flip: true })}
          ${speech(130, 100, 150, 'Good morning, Sun!')}`, { seed: 2347, sky: 'day' }),
      },
    ],
  },
);
