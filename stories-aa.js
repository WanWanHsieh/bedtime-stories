// Daily stories batch aa (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with aa to avoid clashing with other batches). Uses earlier batch helpers too.
// The honest woodcutter.
function aaSpirit(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, skin: '#cfe8fa', top: '#5aa9e0', legs: '#5aa9e0', hair: '#eef8ff', hairStyle: 'long', beard: '#eef8ff', ...o });
}
function aaAxe(x, y, s = 1, color = '#8a8a96') {
  return wrap(x, y, s, false, `<path d="M0,0 L0,-50" stroke="#7a4f2c" stroke-width="4" stroke-linecap="round"/><path d="M-2,-50 h-16 q-6,10 0,20 h16 Z" fill="${color}" stroke="${color === C.gold ? '#c99a2a' : '#6a6a76'}" stroke-width="1.5"/>`);
}
function aaWater(y = 230) {
  return `${kRiver(y)}<path d="M0,${y} H400" stroke="#2f5a9a" stroke-width="3"/><path d="M0,${y - 4} H160 Q150,${y + 30} 120,300 H0 Z" fill="${C.grassDay}"/>`;
}

// The bear and the two travelers.
function aaTraveler(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: ['#d9473f', '#4f86d6'][i], legs: '#4a3a2a', hair: [C.hairBlack, C.hairBrown][i], hat: 'hunter', hatColor: ['#3f7a4a', '#8a6244'][i], ...o });
}
function aaLying(x, y, s = 1, o = {}) {
  return `<g transform="rotate(-90 ${x} ${y})">${aaTraveler(x, y, s, 1, { eyes: 'closed', ...o })}</g>`;
}
function aaBigTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-12" y="-150" width="24" height="150" fill="#7a5232"/><path d="M0,-110 l-40,-30 M0,-90 l36,-24" stroke="#7a5232" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="-170" r="50" fill="${C.treeDay}"/><circle cx="-44" cy="-140" r="30" fill="${C.treeDay}"/><circle cx="42" cy="-128" r="30" fill="${C.treeDay}"/>`);
}

// The talkative tortoise.
function aaGoose(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `<path d="M-10,-6 q-10,-30 -30,-34 q14,18 18,36 Z" fill="#e8e8f0"/>
    <ellipse cx="0" cy="0" rx="22" ry="10" fill="#fbfbff"/><path d="M16,-4 q14,-4 22,-14" stroke="#fbfbff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="-16" r="6" fill="#fbfbff"/><polygon points="43,-17 52,-15 43,-13" fill="#f39a3d"/><circle cx="39" cy="-17" r="1.3" fill="${C.ink}"/>
    <path d="M6,-4 q4,-28 22,-34 q-6,20 -12,36 Z" fill="#f4f4fa"/>`);
}
// Two geese carrying a stick, with the tortoise hanging from the middle by its mouth.
function aaFlight(x, y, s = 1, { open = false } = {}) {
  const tx = x, ty = y + 40 * s;
  return `${aaGoose(x - 80 * s, y, s)}${aaGoose(x + 70 * s, y, s)}
    <path d="M${x - 44 * s},${y - 10 * s} H${x + 106 * s}" stroke="#9a6b3f" stroke-width="${4 * s}" stroke-linecap="round"/>
    ${open ? turtle(tx, ty + 30 * s, 0.9 * s) : `<path d="M${tx + 20 * s},${y - 10 * s} v${12 * s}" stroke="#9a6b3f" stroke-width="${3 * s}"/>${turtle(tx, ty, 0.9 * s)}`}`;
}
function aaPond(y = 240) {
  return `${ground(y - 10, C.grassDay)}<ellipse cx="200" cy="${y + 26}" rx="170" ry="34" fill="#3f86c4"/><ellipse cx="200" cy="${y + 22}" rx="140" ry="24" fill="#5aa9e0"/>`;
}
function aaDryPond(y = 240) {
  return `${ground(y - 10, '#c9b070')}<ellipse cx="200" cy="${y + 26}" rx="170" ry="34" fill="#a8885a"/><ellipse cx="200" cy="${y + 26}" rx="50" ry="10" fill="#5aa9e0"/>
    <path d="M90,${y + 20} l20,6 l-6,10 M270,${y + 14} l14,10 l16,-4" stroke="#7a5a3a" stroke-width="2" fill="none"/>`;
}

// The little pine tree. leaves: 'needles' | 'gold' | 'glass' | 'green' | 'bare'
function aaPine(x, y, s = 1, leaves = 'needles') {
  const col = leaves === 'bare' ? 'none' : leaves === 'green' ? '#5fae5a' : '#2f6a4a';
  const tiers = [[-90, 60], [-130, 48], [-166, 34]].map(([ty, w]) => `<polygon points="0,${ty - 50} ${-w},${ty} ${w},${ty}" fill="${col}"/>`).join('');
  let dots = '';
  if (leaves === 'gold' || leaves === 'glass' || leaves === 'green') {
    const r = rng(leaves.length * 97);
    for (let i = 0; i < 30; i++) {
      const ty = -100 - r() * 110, w = (ty + 230) * 0.42;
      const dx = (r() * 2 - 1) * w;
      dots += leaves === 'gold'
        ? `<ellipse cx="${dx.toFixed(0)}" cy="${ty.toFixed(0)}" rx="6" ry="4" fill="${C.gold}" stroke="#c99a2a"/>`
        : leaves === 'glass'
          ? `<ellipse cx="${dx.toFixed(0)}" cy="${ty.toFixed(0)}" rx="6" ry="4" fill="#dff4ff" stroke="#9fd0f0" opacity=".9"/>`
          : `<ellipse cx="${dx.toFixed(0)}" cy="${ty.toFixed(0)}" rx="7" ry="5" fill="#8fd18f"/>`;
    }
  }
  const bare = leaves === 'bare' ? '<path d="M0,-80 l-30,-20 M0,-120 l26,-20 M0,-150 l-20,-14" stroke="#7a5232" stroke-width="4"/>' : '';
  return wrap(x, y, s, false, `<rect x="-7" y="-90" width="14" height="90" fill="#7a5232"/>${leaves === 'bare' ? '<rect x="-4" y="-200" width="8" height="120" fill="#7a5232"/>' : ''}${tiers}${bare}${dots}`);
}
function aaFace(x, y, s = 1, mood = 'happy') {
  const mouth = mood === 'sad' ? `<path d="M${x - 6 * s},${y + 10 * s} q${6 * s},${-5 * s} ${12 * s},0" stroke="${C.ink}" stroke-width="2" fill="none"/>` : `<path d="M${x - 6 * s},${y + 7 * s} q${6 * s},${6 * s} ${12 * s},0" stroke="${C.ink}" stroke-width="2" fill="none"/>`;
  return `${eye(x - 7 * s, y, false, 2.6 * s)}${eye(x + 7 * s, y, false, 2.6 * s)}${mouth}`;
}
function aaGlassBits(x, y) {
  return [[0, 0], [16, -6], [-14, 4], [30, 6], [-26, -4], [8, 10]].map(([a, b]) => `<polygon points="${x + a},${y + b} ${x + a + 6},${y + b - 3} ${x + a + 3},${y + b + 4}" fill="#dff4ff" stroke="#9fd0f0"/>`).join('');
}

// Love like salt.
function aaCook(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#f4f4f8', hair: C.hairBrown, hairStyle: 'braids', hat: 'cap', hatColor: '#f4f4f8', ...o });
}
function aaPrincess(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', top: ['#f58ab0', '#7aa6d9', '#8fd18f'][i], hair: [C.hairGold, C.hairBlack, C.hairBrown][i], hairStyle: ['long', 'bun', 'braids'][i], ...o });
}
function aaSalt(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-8,0 L-10,-22 Q0,-30 10,-22 L8,0 Z" fill="#f4f4f8" stroke="#c9ccd8" stroke-width="1.5"/><circle cx="-3" cy="-24" r="1" fill="#8a8a96"/><circle cx="3" cy="-24" r="1" fill="#8a8a96"/><circle cx="0" cy="-27" r="1" fill="#8a8a96"/>`);
}
function aaJewels(x, y) {
  return [[0, 0, '#d9473f'], [10, -4, '#4fb0a8'], [-10, -2, '#7a3fa0'], [4, -12, C.gold]].map(([a, b, c]) => `<polygon points="${x + a},${y + b - 5} ${x + a + 4},${y + b} ${x + a},${y + b + 5} ${x + a - 4},${y + b}" fill="${c}"/>`).join('');
}
function aaDishes(x, y) {
  return `${uTable(x, y, 1.3)}${bowl(x - 50, y - 55, 1, '#e58f4a')}${mBread(x, y - 55, 0.9)}${bowl(x + 50, y - 55, 1, '#7aa6d9')}`;
}

STORIES.push(
  {
    id: 'honest-woodcutter',
    title: 'The Honest Woodcutter',
    zhTitle: '金斧頭銀斧頭',
    category: 'aesop',
    release: '2027-01-05',
    minutes: 5,
    cover: scene(`
      ${aaWater(230)}
      ${zWoodcutter(90, 230, 1.3, { axe: false, arms: 'out' })}
      ${aaSpirit(250, 290, 1.4, { arms: 'up' })}<rect x="180" y="250" width="140" height="50" fill="#3f78b8"/>
      ${aaAxe(276, 152, 1, C.gold)}`, { seed: 1491, sky: 'day' }),
    pages: [
      {
        en: 'A poor woodcutter was cutting wood by a river. Suddenly, his axe slipped out of his hands and fell into the deep water.',
        zh: '一個窮樵夫在河邊砍柴。突然，他的斧頭從手裡滑出去，掉進了深深的河水裡。',
        art: scene(`
          ${aaWater(230)}
          ${tree(50, 232, 1.2, C.treeDay)}
          ${zWoodcutter(120, 230, 1.3, { axe: false, arms: 'up' })}
          ${aaAxe(240, 270, 0.8)}${kSplash(240, 250, 0.9)}`, { seed: 1492, sky: 'day' }),
      },
      {
        en: '"Oh no! That was my only axe," cried the woodcutter. Then a river spirit rose up out of the water.',
        zh: '「糟糕！那是我唯一的一把斧頭，」樵夫大叫。這時候，一位河神從水裡升了起來。',
        art: scene(`
          ${aaWater(230)}
          ${zWoodcutter(90, 230, 1.3, { axe: false, eyes: 'closed' })}
          ${aaSpirit(250, 290, 1.4)}<rect x="180" y="250" width="140" height="50" fill="#3f78b8"/>
          ${jSparkles(1493, 6, [180, 60, 330, 160])}
          ${speech(20, 70, 90, 'Oh no!')}`, { seed: 1493, sky: 'day' }),
      },
      {
        en: 'The spirit held up a shiny gold axe. "Is this your axe?" "No," said the woodcutter. "Mine is not gold."',
        zh: '河神舉起一把亮晶晶的金斧頭。「這是你的斧頭嗎？」「不是，」樵夫說，「我的不是金的。」',
        art: scene(`
          ${aaWater(230)}
          ${zWoodcutter(90, 230, 1.3, { axe: false })}
          ${aaSpirit(250, 290, 1.4, { arms: 'up' })}<rect x="180" y="250" width="140" height="50" fill="#3f78b8"/>
          ${aaAxe(276, 152, 1, C.gold)}
          ${speech(60, 70, 60, 'No.')}`, { seed: 1494, sky: 'day' }),
      },
      {
        en: 'Next, the spirit held up a silver axe. "Is this one yours?" "No," said the woodcutter. "Mine is old, and it is made of iron."',
        zh: '接著，河神舉起一把銀斧頭。「這把是你的嗎？」「不是，」樵夫說，「我的是舊舊的鐵斧頭。」',
        art: scene(`
          ${aaWater(230)}
          ${zWoodcutter(90, 230, 1.3, { axe: false })}
          ${aaSpirit(250, 290, 1.4, { arms: 'up' })}<rect x="180" y="250" width="140" height="50" fill="#3f78b8"/>
          ${aaAxe(276, 152, 1, '#dfe4ee')}
          ${speech(60, 70, 60, 'No.')}`, { seed: 1495, sky: 'day' }),
      },
      {
        en: 'At last, the spirit showed him his old iron axe. "Yes! That one is mine!" said the woodcutter happily.',
        zh: '最後，河神拿出他那把舊鐵斧頭。「對！那把才是我的！」樵夫開心的說。',
        art: scene(`
          ${aaWater(230)}
          ${zWoodcutter(90, 230, 1.3, { axe: false, arms: 'up' })}
          ${aaSpirit(250, 290, 1.4, { arms: 'up' })}<rect x="180" y="250" width="140" height="50" fill="#3f78b8"/>
          ${aaAxe(276, 152, 1)}
          ${speech(20, 60, 120, 'That is mine!')}`, { seed: 1496, sky: 'day' }),
      },
      {
        en: '"You are an honest man," said the spirit. "You may keep all three axes." The woodcutter went home smiling, with three axes on his back.',
        zh: '「你是一個誠實的人，」河神說，「三把斧頭都送給你吧。」樵夫笑咪咪的回家了，肩上扛著三把斧頭。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 1.1)}
          ${aaAxe(150, 200, 0.9, C.gold)}${aaAxe(164, 196, 0.9, '#dfe4ee')}${aaAxe(178, 200, 0.9)}
          ${zWoodcutter(170, 266, 1.4, { axe: false, arms: 'up' })}`, { seed: 1497, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'bear-and-travelers',
    title: 'The Bear and the Two Travelers',
    zhTitle: '熊和兩個旅人',
    category: 'aesop',
    release: '2027-01-06',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${aaBigTree(300, 250, 1)}${aaTraveler(300, 140, 0.9, 0, { arms: 'up' })}
      ${aaLying(190, 262, 1.1)}
      ${bear(110, 266, 1.3)}`, { seed: 1501, sky: 'day' }),
    pages: [
      {
        en: 'Two friends were walking through a forest. "If there is danger, we will help each other," they said.',
        zh: '兩個朋友一起走過森林。「如果遇到危險，我們要互相幫忙，」他們說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.3, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${aaTraveler(160, 266, 1.4, 0)}${aaTraveler(240, 266, 1.4, 1, { flip: true })}`, { seed: 1502, sky: 'day' }),
      },
      {
        en: 'Suddenly, a big bear came out of the trees! One friend ran and climbed up a tree as fast as he could. He did not help his friend at all.',
        zh: '突然，一隻大熊從樹林裡走出來！其中一個朋友拔腿就跑，用最快的速度爬上一棵樹。他一點也沒有幫他的朋友。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(310, 250, 1)}${aaTraveler(310, 150, 0.9, 0, { arms: 'up' })}
          ${aaTraveler(200, 266, 1.3, 1, { arms: 'up' })}
          ${bear(80, 266, 1.3)}`, { seed: 1503, sky: 'day' }),
      },
      {
        en: 'The other friend could not climb. So he lay down on the ground and lay very, very still. He held his breath.',
        zh: '另一個朋友不會爬樹。所以他躺在地上，一動也不動。他憋住呼吸。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(310, 250, 1)}${aaTraveler(310, 150, 0.9, 0)}
          ${aaLying(220, 262, 1.1)}
          ${bear(80, 266, 1.3)}`, { seed: 1504, sky: 'day' }),
      },
      {
        en: 'The bear came close. It sniffed his ear and his face. Then it turned and walked away into the forest.',
        zh: '熊走過來。牠聞了聞他的耳朵和他的臉。然後牠轉身走回森林裡去了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(310, 250, 1)}${aaTraveler(310, 150, 0.9, 0)}
          ${aaLying(220, 262, 1.1)}
          ${bear(150, 266, 1.3)}
          ${speech(60, 90, 80, 'Sniff...')}`, { seed: 1505, sky: 'day' }),
      },
      {
        en: 'The first friend climbed down. "What did the bear whisper in your ear?" he asked.',
        zh: '第一個朋友從樹上爬下來。「熊在你耳邊說了什麼悄悄話？」他問。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(330, 250, 1)}
          ${aaTraveler(250, 266, 1.4, 0, { flip: true })}
          ${aaTraveler(150, 266, 1.4, 1)}
          ${speech(200, 80, 150, 'What did it say?')}`, { seed: 1506, sky: 'dusk' }),
      },
      {
        en: '"The bear said, \'Do not travel with a friend who runs away when there is danger,\'" said the other man. And he walked home by himself.',
        zh: '「熊說：『不要跟遇到危險就自己跑掉的朋友一起旅行。』」另一個人說。然後他自己一個人走回家了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaBigTree(60, 250, 0.9)}
          ${aaTraveler(140, 266, 1.2, 0, { eyes: 'closed' })}
          ${aaTraveler(300, 266, 1.4, 1)}`, { seed: 1507, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'talkative-tortoise',
    title: 'The Talkative Tortoise',
    zhTitle: '愛說話的烏龜',
    category: 'folk',
    release: '2027-01-07',
    minutes: 5,
    cover: scene(`
      ${ground(250, C.grassDay)}
      ${aaFlight(180, 110, 1.2)}`, { seed: 1511, sky: 'day' }),
    pages: [
      {
        en: 'A tortoise lived in a pond with two geese. The tortoise loved to talk. He talked and talked all day long.',
        zh: '一隻烏龜和兩隻鵝住在一個池塘裡。烏龜很愛說話。他整天說呀說，說個不停。',
        art: scene(`
          ${aaPond()}
          ${turtle(200, 250, 1.3)}
          ${aaGoose(90, 236, 1)}${aaGoose(320, 236, 1, true)}
          ${speech(150, 140, 120, 'Blah, blah...')}`, { seed: 1512, sky: 'day' }),
      },
      {
        en: 'One summer, the pond began to dry up. "We will fly to a big lake," said the geese. "But you cannot fly," they said to the tortoise.',
        zh: '有一年夏天，池塘的水快要沒有了。「我們要飛到一個大湖去，」兩隻鵝說。「可是你不會飛，」他們對烏龜說。',
        art: scene(`
          ${aaDryPond()}
          ${turtle(200, 260, 1.3)}
          ${aaGoose(90, 240, 1)}${aaGoose(320, 240, 1, true)}`, { seed: 1513, sky: 'day' }),
      },
      {
        en: 'The geese had an idea. "Hold this stick in your mouth. We will carry the ends. But do not open your mouth!"',
        zh: '兩隻鵝想到一個辦法。「用嘴巴咬住這根棍子。我們咬住兩頭。可是你千萬不要張開嘴巴喔！」',
        art: scene(`
          ${aaDryPond()}
          <path d="M100,226 H300" stroke="#9a6b3f" stroke-width="5" stroke-linecap="round"/>
          ${turtle(190, 262, 1.3)}
          ${aaGoose(70, 244, 1)}${aaGoose(330, 244, 1, true)}
          ${speech(120, 120, 170, 'Do not open your mouth!')}`, { seed: 1514, sky: 'day' }),
      },
      {
        en: 'Up, up they flew! Children down below pointed and laughed. "Look! Two geese are carrying a tortoise!"',
        zh: '他們往上飛呀飛！下面的孩子們指著天空哈哈大笑。「你們看！兩隻鵝抬著一隻烏龜！」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${aaFlight(180, 90, 1.1)}
          ${kFolk(110, 272, 0.9, 1, { adult: false, arms: 'up' })}${kFolk(170, 272, 0.9, 2, { adult: false })}${kFolk(260, 272, 0.9, 4, { adult: false, arms: 'up' })}`, { seed: 1515, sky: 'day' }),
      },
      {
        en: 'The tortoise wanted to answer. "That is none of your business!" he started to say. But when he opened his mouth, he let go of the stick!',
        zh: '烏龜很想回嘴。「不關你們的事！」他才剛開口。可是他一張開嘴巴，就鬆開了棍子！',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${aaFlight(180, 80, 1.1, { open: true })}
          ${speech(220, 160, 150, 'None of your...')}`, { seed: 1516, sky: 'day' }),
      },
      {
        en: 'Down, down he fell, splash, into a soft, muddy pond. He was safe. After that, he always thought before he talked.',
        zh: '他往下掉呀掉，撲通一聲，掉進一個軟軟的泥巴池塘裡。他沒事。從那以後，他說話前都會先想一想。',
        art: scene(`
          ${aaPond()}
          ${turtle(200, 254, 1.3, { eyes: 'closed' })}${kSplash(200, 236, 1.1)}
          ${aaGoose(80, 120, 0.8)}${aaGoose(320, 110, 0.8, true)}`, { seed: 1517, sky: 'day' }),
      },
    ],
  },
  {
    id: 'little-pine-tree',
    title: 'The Little Pine Tree',
    zhTitle: '想換葉子的小松樹',
    category: 'folk',
    release: '2027-01-08',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${tree(60, 246, 1.4, C.treeDay)}${tree(350, 246, 1.5, C.treeDay)}
      ${aaPine(200, 256, 1, 'gold')}${aaFace(200, 150, 1)}`, { seed: 1521, sky: 'day' }),
    pages: [
      {
        en: 'A little pine tree grew in the forest. "I do not like my sharp needles," he said. "I wish I had gold leaves."',
        zh: '森林裡有一棵小松樹。「我不喜歡我尖尖的針葉，」他說，「真希望我有金色的葉子。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.4, C.treeDay)}${tree(350, 246, 1.5, C.treeDay)}
          ${aaPine(200, 256, 1)}${aaFace(200, 150, 1, 'sad')}`, { seed: 1522, sky: 'day' }),
      },
      {
        en: 'In the morning, he had shiny gold leaves! But that night, a thief came and took them all away.',
        zh: '早上，他真的長出了亮晶晶的金葉子！可是那天晚上，一個小偷來把葉子全部拿走了。',
        art: scene(`
          ${ground(250, C.grass)}
          ${aaPine(200, 260, 1, 'gold')}${aaFace(200, 154, 1, 'sad')}
          ${yThief(300, 270, 1.3, { flip: true, arms: 'out' })}${mSack(270, 230, 1)}`, { seed: 1523, sky: 'night' }),
      },
      {
        en: '"I wish I had glass leaves," said the little pine tree. The next morning, he had sparkly glass leaves. But the wind blew, and they broke into pieces.',
        zh: '「真希望我有玻璃葉子，」小松樹說。第二天早上，他長出了閃閃發亮的玻璃葉子。可是風一吹，葉子就碎成一片一片了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uWind(20, 120, 1)}
          ${aaPine(200, 256, 1, 'glass')}${aaFace(200, 150, 1, 'sad')}
          ${aaGlassBits(270, 262)}${aaGlassBits(130, 266)}`, { seed: 1524, sky: 'dusk' }),
      },
      {
        en: '"I wish I had soft green leaves, like the other trees." Soon he had them. But a hungry goat came by and ate every one.',
        zh: '「真希望我有軟軟的綠葉子，像別的樹一樣。」很快他就有了。可是一隻肚子餓的山羊經過，把葉子一片一片全吃光了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aaPine(170, 256, 1, 'green')}${aaFace(170, 150, 1)}
          ${kGoat(290, 266, 1.3, { flip: true })}`, { seed: 1525, sky: 'day' }),
      },
      {
        en: 'Now the little pine tree had nothing at all. He was sad and cold. "I wish I had my old needles back," he said.',
        zh: '現在小松樹什麼葉子都沒有了。他又難過又冷。「真希望我原來的針葉能回來，」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.4, C.treeDay)}${tree(350, 246, 1.5, C.treeDay)}
          ${aaPine(200, 256, 1, 'bare')}${aaFace(200, 150, 1, 'sad')}`, { seed: 1526, sky: 'dusk' }),
      },
      {
        en: 'The next morning, his needles were back, green and strong. "Now I am happy," said the little pine tree. And he never wished for new leaves again.',
        zh: '第二天早上，他的針葉回來了，又綠又強壯。「現在我好開心，」小松樹說。從此以後，他再也不想要換新葉子了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.4, C.treeDay)}${tree(350, 246, 1.5, C.treeDay)}
          ${aaPine(200, 256, 1)}${aaFace(200, 150, 1)}
          ${lBird(240, 120, 1.4)}`, { seed: 1527, sky: 'day' }),
      },
    ],
  },
  {
    id: 'love-like-salt',
    title: 'Love Like Salt',
    zhTitle: '像鹽一樣的愛',
    category: 'folk',
    release: '2027-01-09',
    minutes: 6,
    cover: scene(`
      ${jHall(false)}
      ${mKing(140, 266, 1.4, { arms: 'out' })}
      ${aaPrincess(250, 266, 1.4, 2, { flip: true, arms: 'out' })}
      ${aaSalt(200, 250, 1.4)}`, { seed: 1531, sky: 'indoor' }),
    pages: [
      {
        en: 'A king asked his three daughters, "How much do you love me?" The first said, "More than gold." The second said, "More than all the jewels in the world."',
        zh: '一位國王問他的三個女兒：「你們有多愛我？」大女兒說：「比金子還多。」二女兒說：「比全世界的珠寶還多。」',
        art: scene(`
          ${jHall(false)}
          ${mKing(80, 266, 1.4)}
          ${aaPrincess(180, 266, 1.3, 0, { flip: true })}${aaPrincess(250, 266, 1.3, 1, { flip: true })}${aaPrincess(320, 266, 1.3, 2, { flip: true })}
          ${wGoldDots(180, 160, 1)}${aaJewels(250, 120)}`, { seed: 1532, sky: 'indoor' }),
      },
      {
        en: 'The youngest daughter said, "I love you as much as salt." The king was very angry. "Salt? Salt is nothing! Go away!"',
        zh: '小女兒說：「我愛您就像愛鹽一樣。」國王非常生氣。「鹽？鹽算什麼！你走吧！」',
        art: scene(`
          ${jHall(false)}
          ${mKing(110, 266, 1.4, { arms: 'up' })}
          ${aaPrincess(280, 266, 1.4, 2, { flip: true })}${aaSalt(310, 266, 1.2)}
          ${speech(40, 80, 100, 'Go away!')}`, { seed: 1533, sky: 'indoor' }),
      },
      {
        en: 'So the princess left the castle. Far away, she worked as a cook in a big kitchen, and she learned to make delicious food.',
        zh: '於是公主離開了城堡。在很遠的地方，她在一間大廚房裡當廚師，學會做好吃的菜。',
        art: scene(`
          ${kCabin(false)}
          ${aaDishes(230, 266)}
          ${aaCook(110, 266, 1.4, { arms: 'out' })}`, { seed: 1534, sky: 'indoor' }),
      },
      {
        en: 'One day, the king came to a big dinner there. The princess cooked every dish, but she did not put in any salt.',
        zh: '有一天，國王來這裡參加一場大晚宴。公主做了每一道菜，可是她一點鹽都沒有放。',
        art: scene(`
          ${kCabin(false)}
          ${aaDishes(200, 266)}
          ${aaCook(80, 266, 1.4)}${aaSalt(130, 266, 1)}
          ${mKing(320, 266, 1.4, { flip: true })}`, { seed: 1535, sky: 'indoor' }),
      },
      {
        en: 'The king tasted the food. It did not taste good at all! "Food is no good without salt," he said sadly. "Now I understand. My youngest daughter loved me very much."',
        zh: '國王嚐了嚐菜。一點都不好吃！「沒有鹽，菜就不好吃了，」他難過的說，「現在我懂了。我的小女兒是非常愛我的。」',
        art: scene(`
          ${jHall(false)}
          ${aaDishes(200, 266)}
          ${mKing(310, 266, 1.4, { flip: true, eyes: 'closed' })}
          ${speech(220, 80, 140, 'Now I understand.')}`, { seed: 1536, sky: 'indoor' }),
      },
      {
        en: 'Then the cook came out. It was his daughter! The king hugged her and said he was sorry. And they went home to the castle together.',
        zh: '這時候，廚師走了出來。原來就是他的女兒！國王抱住她，跟她說對不起。然後他們一起回到城堡。',
        art: scene(`
          ${jHall(false)}
          ${mKing(170, 266, 1.4, { arms: 'out' })}
          ${aaPrincess(240, 266, 1.4, 2, { flip: true, arms: 'out' })}
          ${aaSalt(330, 266, 1.4)}`, { seed: 1537, sky: 'indoor' }),
      },
    ],
  },
);
