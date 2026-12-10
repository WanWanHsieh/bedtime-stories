// Daily stories batch ai (each has a release date). Appends to STORIES from stories.js.
// Helpers are prefixed with ai to avoid clashing with other batches. Uses earlier batch helpers too.

// The crab and its mother.
function aiCrab(x, y, s = 1, { flip = false, color = '#e2553f', eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  const legs = [-1, 1].map((d) => [0, 1, 2].map((k) => `<path d="M${d * 18},${-10 + k * 5} q${d * 12},${-4 + k * 4} ${d * 16},${6 + k * 3}" stroke="${color}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('')).join('');
  return wrap(x, y, s, flip, `${legs}
    <path d="M-20,-22 q-14,-10 -10,-26" stroke="${color}" stroke-width="4" fill="none"/><path d="M20,-22 q14,-10 10,-26" stroke="${color}" stroke-width="4" fill="none"/>
    <path d="M-36,-50 q6,-12 14,-2 q-4,6 -12,4 z" fill="${color}"/><path d="M36,-50 q-6,-12 -14,-2 q4,6 12,4 z" fill="${color}"/>
    <ellipse cx="0" cy="-14" rx="24" ry="15" fill="${color}"/><ellipse cx="-6" cy="-19" rx="8" ry="4" fill="#fff" opacity=".25"/>
    <path d="M-7,-27 V-36 M7,-27 V-36" stroke="${color}" stroke-width="3"/>
    <circle cx="-7" cy="-38" r="5" fill="#fff"/><circle cx="7" cy="-38" r="5" fill="#fff"/>
    ${eye(-7, -38, shut, 2.4)}${eye(7, -38, shut, 2.4)}<path d="M-5,-8 q5,4 10,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
}
function aiBeach(seed = 1) {
  return `${sea(190, seed)}<path d="M0,226 Q200,206 400,226 V300 H0 Z" fill="#f1d9a0"/>
    <path d="M30,262 l6,-3 M90,286 l6,-3 M330,272 l6,-3 M260,292 l6,-3" stroke="#d9bb7a" stroke-width="2.4" stroke-linecap="round"/>`;
}
function aiShell(x, y, s = 1, color = '#f4c3c8') {
  return wrap(x, y, s, false, `<path d="M0,0 L-12,-6 Q-10,-20 0,-22 Q10,-20 12,-6 Z" fill="${color}"/><path d="M0,0 L-6,-19 M0,0 V-21 M0,0 L6,-19" stroke="#d9949c" stroke-width="1.2"/>`);
}
// Little footprints in the sand going sideways.
function aiTracks(x, y, n = 6, dx = 18) {
  let o = '';
  for (let k = 0; k < n; k++) o += `<ellipse cx="${x + k * dx}" cy="${y + (k % 2) * 5}" rx="2.6" ry="1.6" fill="#c9a66a"/>`;
  return o;
}

// The two goats on the log.
function aiCliffs() {
  return `<path d="M-10,300 V180 Q60,168 120,186 L138,300 Z" fill="#6aa65a"/><path d="M410,300 V180 Q340,168 280,186 L262,300 Z" fill="#6aa65a"/>
    <path d="M118,186 L136,300 M282,186 L264,300" stroke="#8a6a4a" stroke-width="10"/>`;
}
function aiDeepRiver() {
  return `<rect x="110" y="206" width="180" height="94" fill="#3f78b8"/><path d="M116,206 q42,-6 84,0 t84,0" stroke="#d9efff" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M150,256 q10,-5 20,0 t20,0 M200,276 q10,-5 20,0 t20,0 M160,292 q10,-5 20,0 t20,0" stroke="#d9efff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`;
}
function aiLog(y = 186) {
  return `<rect x="96" y="${y - 6}" width="208" height="12" rx="6" fill="#9a6a3a"/><ellipse cx="96" cy="${y}" rx="5" ry="6" fill="#d9b07a"/><ellipse cx="304" cy="${y}" rx="5" ry="6" fill="#d9b07a"/>
    <path d="M130,${y - 2} h30 M200,${y + 1} h40" stroke="#7a4a26" stroke-width="1.6"/>`;
}

// Fox's leaf umbrella.
function aiLeafUmbrella(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 V-70" stroke="#5a7a2a" stroke-width="4" stroke-linecap="round"/>
    <path d="M-70,-62 Q-60,-112 0,-118 Q60,-112 70,-62 Q35,-74 0,-66 Q-35,-74 -70,-62 Z" fill="#5fb04a"/>
    <path d="M0,-66 V-116 M0,-90 L-40,-78 M0,-90 L40,-78 M0,-104 L-26,-98 M0,-104 L26,-98" stroke="#3f8a34" stroke-width="2" fill="none"/>`);
}
function aiRainSky() {
  return '<rect width="400" height="300" fill="#8e9cb4"/><path d="M-20,60 q40,-40 90,-14 q40,-30 90,0 q50,-24 90,6 q50,-20 90,10 q40,-4 80,10 V0 H-20 Z" fill="#6f7c94"/>';
}
function aiPuddle(x, y, w = 60) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 6}" fill="#7fb4e0" opacity=".7"/>`;
}

// Hedgehog's birthday cake.
function aiBirthdayCake(x, y, s = 1, { candles = 3 } = {}) {
  let c = '';
  for (let k = 0; k < candles; k++) {
    const cx = -14 + (28 / Math.max(1, candles - 1)) * k;
    c += `<rect x="${cx - 2}" y="-62" width="4" height="12" fill="#5aa6e8"/><path d="M${cx},-62 q-4,-6 0,-11 q4,5 0,11" fill="#ffd45a"/>`;
  }
  return wrap(x, y, s, false, `<ellipse cx="0" cy="0" rx="34" ry="6" fill="#f4f0e6"/>
    <rect x="-28" y="-30" width="56" height="28" rx="4" fill="#f2c9a0"/><rect x="-24" y="-50" width="48" height="22" rx="4" fill="#f6dcc0"/>
    <path d="M-28,-26 q7,6 14,0 t14,0 t14,0 t14,0" stroke="#fff" stroke-width="4" fill="none"/>
    <path d="M-24,-46 q6,5 12,0 t12,0 t12,0 t12,0" stroke="#fff" stroke-width="4" fill="none"/>
    ${[[-16, -38], [0, -42], [14, -36], [-10, -16], [12, -14]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" fill="#d9304a"/>`).join('')}${c}`);
}
function aiBerries(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-14,0 Q-16,-14 0,-14 Q16,-14 14,0 Z" fill="#c9a060"/>
    ${[[-7, -15], [0, -19], [7, -15], [-3, -12], [4, -11]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="#d9304a"/>`).join('')}`);
}
function aiKitchen() {
  return `<rect width="400" height="300" fill="#e9c99a"/><rect y="238" width="400" height="62" fill="#b8844f"/>
    <rect x="40" y="46" width="80" height="70" rx="5" fill="#9fd0f2"/><path d="M80,46 V116 M40,81 H120" stroke="#8a5a36" stroke-width="4"/>
    <path d="M150,30 h220" stroke="#d9473f" stroke-width="3"/>
    ${['#f2c14e', '#5aa6e8', '#6cc46a', '#e8743b', '#d9473f'].map((c, k) => `<polygon points="${165 + k * 44},30 ${185 + k * 44},30 ${175 + k * 44},48" fill="${c}"/>`).join('')}`;
}
function aiTable(x = 200, y = 238, w = 150) {
  return `<rect x="${x - w / 2}" y="${y - 52}" width="${w}" height="10" rx="3" fill="#9a6a3a"/>
    <rect x="${x - w / 2 + 10}" y="${y - 42}" width="8" height="42" fill="#7a4a26"/><rect x="${x + w / 2 - 18}" y="${y - 42}" width="8" height="42" fill="#7a4a26"/>`;
}

// The snowman who wanted to see the stars.
function aiHat(x, y, s = 1) {
  return wrap(x, y, s, false, '<rect x="-16" y="-4" width="32" height="5" rx="2" fill="#c9303a"/><rect x="-11" y="-22" width="22" height="19" rx="3" fill="#d9473f"/><rect x="-11" y="-9" width="22" height="4" fill="#f2c14e"/>');
}
function aiSnowman(x, y, s = 1, { smile = 'small' } = {}) {
  const mouth = smile === 'big'
    ? '<path d="M-9,-65 q9,8 18,0" stroke="#2a1e1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : '<path d="M-5,-64 q5,4 10,0" stroke="#2a1e1a" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return wrap(x, y, s, false, `<circle cx="0" cy="-26" r="28" fill="#fbfcff"/><circle cx="0" cy="-72" r="20" fill="#fbfcff"/>
    <circle cx="0" cy="-34" r="2.6" fill="#2a1e1a"/><circle cx="0" cy="-22" r="2.6" fill="#2a1e1a"/>
    <path d="M-26,-48 l-22,-14 M26,-48 l22,-14" stroke="#7a4a26" stroke-width="3" stroke-linecap="round"/>
    <rect x="-20" y="-56" width="40" height="7" rx="3" fill="#5aa6e8"/>
    ${eye(-7, -79, false, 2.6)}${eye(7, -79, false, 2.6)}<path d="M0,-74 L14,-71 L0,-68 Z" fill="#f08a2c"/>${mouth}
    ${aiHat(0, -90, 1)}`);
}
function aiSnowGround(y = 240) {
  return `<path d="M0,${y} Q200,${y - 16} 400,${y} V300 H0 Z" fill="#f4f7ff"/>`;
}
function aiGrayClouds() {
  return ['M-20,70 q40,-40 90,-14 q40,-30 90,0 q50,-24 90,6 q50,-20 90,10 q40,-4 80,10 V0 H-20 Z'].map((d) => `<path d="${d}" fill="#9aa4b8" opacity=".9"/>`).join('');
}

STORIES.push(
  {
    id: 'crab-and-mother',
    title: 'The Crab and Its Mother',
    zhTitle: '螃蟹媽媽教走路',
    category: 'aesop',
    release: '2027-02-14',
    minutes: 4,
    cover: scene(`${aiBeach(2014)}${aiCrab(150, 262, 2)}${aiCrab(260, 270, 1.3, { color: '#f0784a' })}${aiShell(330, 286, 1.2)}`, { seed: 2014, sky: 'day' }),
    pages: [
      {
        en: 'Mother Crab and Little Crab lived by the sea. Every day, they walked on the warm sand.',
        zh: '螃蟹媽媽和小螃蟹住在海邊。每天，他們都在暖暖的沙灘上散步。',
        art: scene(`${aiBeach(2015)}${aiCrab(140, 262, 1.8)}${aiCrab(240, 268, 1.2, { color: '#f0784a' })}${aiShell(60, 282, 1)}${aiShell(340, 290, 1.2, '#f7e2b0')}`, { seed: 2015, sky: 'day' }),
      },
      {
        en: '"Why do you walk sideways?" asked Mother Crab. "That looks silly. Walk straight, like a good crab!"',
        zh: '「你為什麼要橫著走呢？」螃蟹媽媽問。「看起來好奇怪。要直直的走，才是乖螃蟹！」',
        art: scene(`${aiBeach(2016)}${aiCrab(120, 262, 1.8)}${aiCrab(250, 270, 1.2, { color: '#f0784a' })}${aiTracks(200, 284, 6, 18)}
          ${speech(70, 120, 170, 'Walk straight!')}`, { seed: 2016, sky: 'day' }),
      },
      {
        en: 'Little Crab said, "Please show me how, Mother. I will watch you and walk just like you."',
        zh: '小螃蟹說：「媽媽，請你走給我看。我會看著你，跟你走得一模一樣。」',
        art: scene(`${aiBeach(2017)}${aiCrab(150, 262, 1.8)}${aiCrab(260, 270, 1.3, { color: '#f0784a', flip: true })}
          ${speech(190, 130, 160, 'Please show me!')}`, { seed: 2017, sky: 'day' }),
      },
      {
        en: 'Mother Crab tried to walk straight. One step, two steps... but her legs went sideways, too!',
        zh: '螃蟹媽媽試著直直的走。一步、兩步……可是她的腳也是往旁邊走！',
        art: scene(`${aiBeach(2018)}${aiTracks(70, 282, 7, 20)}${aiCrab(230, 264, 1.8)}${aiCrab(90, 270, 1.1, { color: '#f0784a' })}
          <path d="M290,240 h40 m-10,-8 l10,8 l-10,8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, { seed: 2018, sky: 'day' }),
      },
      {
        en: 'Mother Crab laughed. "It is not easy! I should show you, not just tell you." Then the two crabs walked sideways together, side by side.',
        zh: '螃蟹媽媽笑了。「原來這麼難！我應該做給你看，不是只用嘴巴說。」然後兩隻螃蟹一起橫著走，肩並著肩。',
        art: scene(`${aiBeach(2019)}${aiTracks(60, 286, 8, 16)}${aiCrab(170, 266, 1.6)}${aiCrab(250, 272, 1.15, { color: '#f0784a' })}${aiShell(340, 288, 1.1)}`, { seed: 2019, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'two-goats-log',
    title: 'The Two Goats',
    zhTitle: '兩隻山羊過獨木橋',
    category: 'aesop',
    release: '2027-02-15',
    minutes: 4,
    cover: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}${kGoat(150, 182, 1.2)}${kGoat(250, 182, 1.2, { flip: true, fur: '#b9875a', dark: '#8a6038' })}`, { seed: 2020, sky: 'day' }),
    pages: [
      {
        en: 'A deep river ran between two hills. Over the river, there was a long, narrow log.',
        zh: '兩座小山中間，有一條很深的河。河上面，架著一根又長又窄的木頭。',
        art: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}${tree(40, 186, 1.2, C.treeDay)}${tree(370, 186, 1.3, C.treeDay)}`, { seed: 2021, sky: 'day' }),
      },
      {
        en: 'One morning, a white goat stepped onto the log. At the same time, a brown goat stepped on from the other side.',
        zh: '有一天早上，一隻白山羊走上了木頭。就在同時，一隻棕色山羊也從另一頭走了上來。',
        art: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}${kGoat(120, 182, 1.1)}${kGoat(280, 182, 1.1, { flip: true, fur: '#b9875a', dark: '#8a6038' })}`, { seed: 2022, sky: 'day' }),
      },
      {
        en: '"Go back!" said the white goat. "No, you go back!" said the brown goat. Neither goat would move.',
        zh: '「你退回去！」白山羊說。「不要，你退回去！」棕山羊說。兩隻山羊誰也不肯讓。',
        art: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}${kGoat(170, 182, 1.2)}${kGoat(232, 182, 1.2, { flip: true, fur: '#b9875a', dark: '#8a6038' })}
          ${speech(40, 60, 110, 'Go back!')}${speech(240, 60, 140, 'No, you go!')}`, { seed: 2023, sky: 'day' }),
      },
      {
        en: 'They pushed with their horns. Push, push... SPLASH! Both goats fell into the cold river.',
        zh: '他們用角互相推。推呀推……撲通！兩隻山羊都掉進了冰冷的河裡。',
        art: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}
          ${kGoat(180, 270, 0.9)}${kGoat(230, 274, 0.9, { flip: true, fur: '#b9875a', dark: '#8a6038' })}
          <path d="M150,236 q-10,-20 4,-30 M260,236 q10,-20 -4,-30 M205,226 v-24" stroke="#d9efff" stroke-width="4" fill="none" stroke-linecap="round"/>`, { seed: 2024, sky: 'day' }),
      },
      {
        en: 'Wet and cold, they climbed out. "Next time, let\'s take turns," said the brown goat. The next day, the white goat went first, and the brown goat waited. Then they both crossed safely.',
        zh: '他們又溼又冷的爬上岸。「下次，我們輪流走吧，」棕山羊說。第二天，白山羊先走，棕山羊在旁邊等。兩隻山羊都平平安安的過了河。',
        art: scene(`${aiCliffs()}${aiDeepRiver()}${aiLog()}${kGoat(345, 180, 1.1)}${kGoat(205, 182, 1.1, { fur: '#b9875a', dark: '#8a6038' })}${flower(40, 186)}${flower(70, 184, '#f2c14e')}`, { seed: 2025, sky: 'day' }),
      },
    ],
  },
  {
    id: 'fox-leaf-umbrella',
    title: 'Fox\'s Leaf Umbrella',
    zhTitle: '狐狸的葉子傘',
    category: 'friends',
    release: '2027-02-16',
    minutes: 4,
    cover: scene(`${aiRainSky()}${ground(248, C.grassDay)}${dRain(2026, 40)}${aiLeafUmbrella(200, 268, 1.3)}${fox(175, 270, 1.1)}${mouse(235, 270, 0.9, { flip: true })}`, { seed: 2026, sky: 'day' }),
    pages: [
      {
        en: 'Drip, drop! Rain began to fall in the forest. Little Fox found a big green leaf and held it over his head.',
        zh: '滴答、滴答！森林裡開始下雨了。小狐狸找到一片大大的綠葉子，把它撐在頭上。',
        art: scene(`${aiRainSky()}${ground(248, C.grassDay)}${tree(60, 250, 1.5, C.treeDay)}${tree(350, 250, 1.3, C.treeDay)}${dRain(2027, 45)}
          ${aiLeafUmbrella(200, 268, 1.2)}${fox(195, 272, 1.1)}${aiPuddle(300, 282, 40)}`, { seed: 2027, sky: 'day' }),
      },
      {
        en: 'Under a bush, Mouse was wet and shaking. "Come in!" said Fox. Now two friends were under the leaf.',
        zh: '樹叢下面，小老鼠全身溼答答，冷得發抖。「快進來！」小狐狸說。現在葉子下有兩個好朋友了。',
        art: scene(`${aiRainSky()}${ground(248, C.grassDay)}${tree(330, 250, 1.4, C.treeDay)}${dRain(2028, 45)}
          ${aiLeafUmbrella(170, 268, 1.2)}${fox(150, 272, 1.1)}${mouse(205, 272, 0.9, { flip: true })}
          ${speech(230, 120, 120, 'Come in!')}`, { seed: 2028, sky: 'day' }),
      },
      {
        en: 'Then they saw Owl on a low branch. Her feathers were wet, too. "Come in, Owl!" they called.',
        zh: '接著，他們看見貓頭鷹站在低低的樹枝上，她的羽毛也溼了。「貓頭鷹，快進來！」他們一起喊。',
        art: scene(`${aiRainSky()}${ground(248, C.grassDay)}${tree(330, 250, 1.6, C.treeDay)}${branch(270, 160, 90)}${owl(320, 156, 0.9)}${dRain(2029, 45)}
          ${aiLeafUmbrella(150, 268, 1.2)}${fox(130, 272, 1.1)}${mouse(185, 272, 0.9, { flip: true })}`, { seed: 2029, sky: 'day' }),
      },
      {
        en: 'The leaf was small for three friends. Fox\'s tail was wet, and Mouse\'s ears were wet. But they all laughed and laughed.',
        zh: '三個好朋友擠在葉子下有點小。小狐狸的尾巴溼了，小老鼠的耳朵也溼了。可是大家都笑個不停。',
        art: scene(`${aiRainSky()}${ground(248, C.grassDay)}${dRain(2030, 45)}
          ${aiLeafUmbrella(200, 268, 1.2)}${fox(165, 272, 1.1)}${owl(225, 268, 0.8)}${mouse(258, 274, 0.85, { flip: true })}${aiPuddle(80, 284, 34)}`, { seed: 2030, sky: 'day' }),
      },
      {
        en: 'Soon the rain stopped, and the sun came out. A rainbow was in the sky. "Sharing is fun," said Owl.',
        zh: '不久，雨停了，太陽出來了，天上掛著一道彩虹。「一起分享真好玩，」貓頭鷹說。',
        art: scene(`${agRainbow(200, 250, 170)}${ground(248, C.grassDay)}${aiPuddle(310, 282, 36)}
          ${aiLeafUmbrella(120, 268, 1)}${fox(170, 272, 1.1)}${owl(230, 268, 0.8)}${mouse(270, 274, 0.85, { flip: true })}`, { seed: 2031, sky: 'day' }),
      },
    ],
  },
  {
    id: 'bear-birthday-cake',
    title: 'A Cake for Bear',
    zhTitle: '給大熊的生日蛋糕',
    category: 'friends',
    release: '2027-02-17',
    minutes: 4,
    cover: scene(`${aiKitchen()}${aiTable(200, 260, 170)}${aiBirthdayCake(200, 206, 1.4)}${hedgehog(90, 270, 1.2)}${bear(320, 272, 1.1, { flip: true })}`, { seed: 2032, sky: 'indoor' }),
    pages: [
      {
        en: '"Tomorrow is Bear\'s birthday," said Hedgehog. "Let\'s make him a big cake!" Bunny and Mouse clapped their hands.',
        zh: '「明天是大熊的生日，」小刺蝟說。「我們來做一個大蛋糕給他吧！」小兔子和小老鼠開心的拍手。',
        art: scene(`${ground(248, C.grassDay)}${house(320, 250, 1.1)}${hedgehog(120, 268, 1.2)}${bunny(200, 270, 1.1, { flip: true })}${mouse(260, 272, 0.9, { flip: true })}
          ${speech(60, 110, 150, 'Let\'s make a cake!')}`, { seed: 2033, sky: 'day' }),
      },
      {
        en: 'Bunny brought sweet berries. Mouse brought a small bag of flour. Hedgehog mixed everything in a big bowl.',
        zh: '小兔子帶來甜甜的莓果，小老鼠帶來一小袋麵粉，小刺蝟把所有東西放進大碗裡攪一攪。',
        art: scene(`${aiKitchen()}${aiTable(200, 260, 180)}${bowl(200, 206, 2.4)}${aiBerries(140, 206, 1.3)}${mSack(258, 208, 0.9)}
          ${hedgehog(200, 286, 1)}${bunny(80, 280, 1)}${mouse(330, 282, 0.85, { flip: true })}`, { seed: 2034, sky: 'indoor' }),
      },
      {
        en: 'They put the cake in the oven. Soon the whole house smelled sweet and warm.',
        zh: '他們把蛋糕放進烤箱。不久，整間屋子都香香甜甜、暖呼呼的。',
        art: scene(`${aiKitchen()}${mOven(150, 262, 1.6)}<path d="M140,150 q-8,-14 0,-26 q8,-12 0,-24 M165,150 q-8,-14 0,-26 q8,-12 0,-24" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
          ${hedgehog(250, 272, 1.1, { flip: true })}${bunny(320, 272, 1, { flip: true })}${mouse(370, 274, 0.8, { flip: true })}`, { seed: 2035, sky: 'indoor' }),
      },
      {
        en: 'Knock, knock! Bear came in. "Surprise! Happy birthday!" his friends shouted.',
        zh: '叩、叩！大熊走了進來。「驚喜！生日快樂！」好朋友們一起大喊。',
        art: scene(`${aiKitchen()}${aiTable(170, 262, 160)}${aiBirthdayCake(170, 208, 1.3)}
          ${bear(330, 272, 1.2, { flip: true })}${hedgehog(70, 276, 0.9)}${bunny(140, 280, 0.9)}${mouse(220, 282, 0.8)}
          ${speech(60, 70, 200, 'Happy birthday, Bear!')}${jSparkle(270, 130, 1)}`, { seed: 2036, sky: 'indoor' }),
      },
      {
        en: 'Bear smiled a big smile. "This is the best cake ever," he said, "because my friends made it for me." Then everyone ate a piece.',
        zh: '大熊笑得好開心。「這是最棒的蛋糕，」他說，「因為是我的好朋友做給我的。」然後大家都吃了一塊。',
        art: scene(`${aiKitchen()}${aiTable(200, 262, 200)}${aiBirthdayCake(200, 208, 1.2, { candles: 0 })}
          ${bear(330, 274, 1.15, { flip: true })}${hedgehog(60, 278, 0.9)}${bunny(120, 280, 0.9)}${mouse(250, 284, 0.75)}`, { seed: 2037, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'snowman-sees-stars',
    title: 'The Snowman Who Wanted to See the Stars',
    zhTitle: '想看星星的雪人',
    category: 'stars',
    release: '2027-02-18',
    minutes: 4,
    cover: scene(`${aiSnowGround(246)}${aiSnowman(200, 268, 1.3, { smile: 'big' })}`, { seed: 2038, sky: 'night' }),
    pages: [
      {
        en: 'The children built a snowman in the yard. He had a carrot nose, two stick arms and a red hat.',
        zh: '孩子們在院子裡堆了一個雪人。他有紅蘿蔔鼻子、兩根樹枝手臂，還戴著一頂紅帽子。',
        art: scene(`${aiSnowGround(246)}${house(330, 250, 1.1, { lit: false })}${aiSnowman(170, 270, 1.3)}
          ${person(80, 276, 1, { top: '#5aa6e8' })}${person(260, 276, 0.95, { top: '#e8743b', flip: true })}`, { seed: 2039, sky: 'snow' }),
      },
      {
        en: 'All day, the snowman looked at the gray sky. "I wish I could see the stars," he said softly.',
        zh: '一整天，雪人都望著灰灰的天空。「真希望我能看到星星，」他小小聲的說。',
        art: scene(`${aiGrayClouds()}${aiSnowGround(246)}${aiSnowman(200, 270, 1.4)}${speech(90, 100, 220, 'I wish I could see the stars.')}`, { seed: 2040, sky: 'snow' }),
      },
      {
        en: 'That night, the wind blew the clouds away. One star came out, then two, then many!',
        zh: '那天晚上，風把雲吹走了。一顆星星出來了，接著兩顆，然後好多好多顆！',
        art: scene(`${cloud(60, 70, 1)}${cloud(340, 60, 0.9)}${aiSnowGround(246)}${aiSnowman(200, 270, 1.4)}`, { seed: 2041, sky: 'night' }),
      },
      {
        en: 'An owl flew by. "Look up!" said Owl. The snowman looked up. The whole sky was full of stars, and he smiled.',
        zh: '一隻貓頭鷹飛過來。「往上看！」貓頭鷹說。雪人抬頭一看，整片天空都是星星，他笑了。',
        art: scene(`${aiSnowGround(246)}${aiSnowman(200, 270, 1.4, { smile: 'big' })}${owl(300, 200, 0.8)}${jSparkle(120, 80, 1)}${jSparkle(300, 70, 0.8)}
          ${speech(250, 140, 100, 'Look up!')}`, { seed: 2042, sky: 'night' }),
      },
      {
        en: 'The next morning, the children came out to play. The snowman\'s smile was bigger than before. Only he and Owl knew why.',
        zh: '第二天早上，孩子們出來玩。雪人的笑容比昨天更大了。只有他和貓頭鷹知道為什麼。',
        art: scene(`${aiSnowGround(246)}${tree(340, 250, 1.3, '#4a8a6a')}${aiSnowman(180, 270, 1.3, { smile: 'big' })}
          ${person(70, 276, 1, { top: '#5aa6e8' })}${person(270, 276, 0.95, { top: '#e8743b', flip: true })}`, { seed: 2043, sky: 'day' }),
      },
    ],
  },
);

// Second half of batch ai (Feb 19-23, 2027).
// Whose feather?
function aiBlueFeather(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 Q-12,-24 0,-52 Q12,-24 0,0 Z" fill="#5aa6e8" stroke="#3a7ac0" stroke-width="1.2"/>
    <path d="M0,4 V-48" stroke="#2a5a9a" stroke-width="1.8"/><path d="M0,-12 l-7,-8 M0,-22 l-8,-9 M0,-32 l-6,-8 M0,-12 l7,-8 M0,-22 l8,-9 M0,-32 l6,-8" stroke="#9fd0f2" stroke-width="1"/></g>`;
}
function aiNest(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-30,-10 Q0,14 30,-10 Q26,6 0,8 Q-26,6 -30,-10 Z" fill="#9a6a3a"/>
    <path d="M-28,-8 q10,6 20,2 M-6,-2 q12,6 26,-6 M-24,0 q14,4 30,-2" stroke="#6a4426" stroke-width="2" fill="none"/>`);
}

// Owl and the noisy grasshopper.
function aiHollow(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-26" y="-180" width="52" height="180" fill="#6a4a32"/><ellipse cx="0" cy="-110" rx="16" ry="22" fill="#2a1e1a"/>
    <path d="M-26,-180 Q-70,-200 -60,-240 Q-10,-270 0,-230 Q20,-280 60,-240 Q80,-200 26,-180 Z" fill="${C.treeDay}"/>`);
}
function aiNotes(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 v-22 l12,-4 v20" stroke="#fff" stroke-width="2.4" fill="none"/><circle cx="-3" cy="0" r="4" fill="#fff"/><circle cx="9" cy="-6" r="4" fill="#fff"/>
    <path d="M26,-30 v-18" stroke="#fff" stroke-width="2.4"/><circle cx="23" cy="-30" r="4" fill="#fff"/>`);
}

// Little Whale and the moon in the sea.
function aiMoonPieces(x, y) {
  return [[-40, 0, 14], [-8, 8, 18], [26, -2, 12], [48, 10, 9], [-30, 16, 10]].map(([a, b, w]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="${w}" ry="3.5" fill="${C.moon}" opacity=".6"/>`).join('');
}
function aiSplash(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M-30,0 q-6,-24 6,-34 M-10,-4 q-4,-30 8,-44 M12,-4 q6,-30 -4,-44 M30,0 q8,-24 -6,-34" stroke="#d9efff" stroke-width="4" fill="none" stroke-linecap="round"/>');
}

// The rolling apple.
function aiSlope() {
  return `<path d="M-10,300 V120 Q120,130 260,220 Q320,252 410,250 V300 Z" fill="${C.grassDay}"/>`;
}
function aiRollLines(x, y) {
  return `<path d="M${x - 40},${y - 10} h-20 M${x - 36},${y} h-26 M${x - 40},${y + 10} h-18" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
}

// Bunny's carrot garden.
function aiSprout(x, y, s = 1, big = false) {
  return wrap(x, y, s, false, big
    ? '<path d="M0,0 l-10,-24 M0,0 l0,-30 M0,0 l10,-24" stroke="#4fa04a" stroke-width="4" stroke-linecap="round"/><path d="M-8,0 h16 l-8,8 z" fill="#f08a2c"/>'
    : '<path d="M0,0 v-10" stroke="#4fa04a" stroke-width="2.4"/><ellipse cx="-5" cy="-12" rx="5" ry="2.6" fill="#6cc46a"/><ellipse cx="5" cy="-12" rx="5" ry="2.6" fill="#6cc46a"/>');
}
function aiCan(x, y, s = 1, { water = false } = {}) {
  return wrap(x, y, s, false, `<rect x="-14" y="-24" width="28" height="24" rx="4" fill="#5aa6e8"/><path d="M14,-18 L32,-30" stroke="#5aa6e8" stroke-width="5" stroke-linecap="round"/>
    <path d="M-14,-18 q-12,0 -10,10" stroke="#3a7ac0" stroke-width="3" fill="none"/>
    ${water ? '<path d="M34,-28 l8,14 M38,-30 l12,10 M32,-26 l2,16" stroke="#9fd0f2" stroke-width="2" stroke-linecap="round"/>' : ''}`);
}
function aiSeeds(x, y) {
  return [[-14, 0], [0, -4], [14, 2], [-6, 6], [8, 8]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="2.6" ry="1.6" fill="#5a3b2a"/>`).join('');
}
function aiRows(y = 262) {
  return [80, 160, 240, 320].map((x) => oSoil(x, y, 70)).join('');
}

STORIES.push(
  {
    id: 'whose-feather',
    title: 'Whose Feather?',
    zhTitle: '這是誰的羽毛？',
    category: 'friends',
    release: '2027-02-19',
    minutes: 4,
    cover: scene(`${ground(248, C.grassDay)}${tree(330, 250, 1.4, C.treeDay)}${duck(170, 272, 1.3)}${aiBlueFeather(240, 260, 1.4, 20)}`, { seed: 2044, sky: 'day' }),
    pages: [
      {
        en: 'Duck found a little blue feather on the grass. "This is not my feather," she said. "My feathers are yellow. Whose feather is this?"',
        zh: '小鴨子在草地上撿到一根藍色的小羽毛。「這不是我的羽毛，」她說。「我的羽毛是黃色的。這是誰的羽毛呢？」',
        art: scene(`${ground(248, C.grassDay)}${tree(340, 250, 1.4, C.treeDay)}${duck(170, 272, 1.3)}${aiBlueFeather(235, 270, 1.2, 60)}${flowers(2045, 280, 6)}`, { seed: 2045, sky: 'day' }),
      },
      {
        en: 'She asked Hedgehog. "Is this your feather?" Hedgehog laughed. "No! I have spikes, not feathers."',
        zh: '她去問小刺蝟：「這是你的羽毛嗎？」小刺蝟笑了。「不是！我身上是刺，不是羽毛。」',
        art: scene(`${ground(248, C.grassDay)}${duck(120, 272, 1.2)}${aiBlueFeather(165, 230, 1, 20)}${hedgehog(270, 270, 1.3, { flip: true })}
          ${speech(200, 120, 160, 'I have spikes!')}`, { seed: 2046, sky: 'day' }),
      },
      {
        en: 'She asked Bunny. "Is this your feather?" "No," said Bunny. "I have soft fur." She asked Turtle. "No," said Turtle. "I have a hard shell."',
        zh: '她去問小兔子：「這是你的羽毛嗎？」「不是，」小兔子說。「我身上是軟軟的毛。」她去問小烏龜。「不是，」小烏龜說。「我有一個硬硬的殼。」',
        art: scene(`${ground(248, C.grassDay)}${duck(90, 272, 1.1)}${aiBlueFeather(130, 234, 0.9, 20)}${bunny(220, 272, 1.1, { flip: true })}${turtle(320, 274, 1.1, { flip: true })}`, { seed: 2047, sky: 'day' }),
      },
      {
        en: 'Then Duck heard a small voice up in the tree. "Peep, peep! That is my feather!" A little blue bird looked down from her nest.',
        zh: '這時，小鴨子聽見樹上傳來一個小小的聲音。「啾、啾！那是我的羽毛！」一隻藍色的小鳥從鳥巢裡往下看。',
        art: scene(`${ground(248, C.grassDay)}${tree(270, 252, 2.2, C.treeDay)}${aiNest(262, 120, 1.1)}${ahBird(262, 112, 1, { color: '#5aa6e8', flip: true })}
          ${duck(120, 272, 1.2)}${aiBlueFeather(165, 232, 1, 20)}${speech(40, 70, 170, 'That is my feather!')}`, { seed: 2048, sky: 'day' }),
      },
      {
        en: 'Duck gave the feather back. "Thank you!" said the little bird. Then she sang a happy song, just for Duck.',
        zh: '小鴨子把羽毛還給小鳥。「謝謝你！」小鳥說。然後她唱了一首快樂的歌，只唱給小鴨子聽。',
        art: scene(`${ground(248, C.grassDay)}${tree(330, 252, 1.4, C.treeDay)}${duck(150, 272, 1.3)}${ahBird(230, 220, 1.2, { color: '#5aa6e8', flip: true })}${aiNotes(260, 180, 1)}`, { seed: 2049, sky: 'day' }),
      },
    ],
  },
  {
    id: 'owl-and-grasshopper',
    title: 'Owl and the Noisy Grasshopper',
    zhTitle: '貓頭鷹和吵鬧的蚱蜢',
    category: 'friends',
    release: '2027-02-20',
    minutes: 4,
    cover: scene(`${ground(248, C.grassDay)}${aiHollow(110, 250, 1)}${owl(110, 150, 0.9)}${hGrasshopper(260, 268, 1.2, { flip: true, violin: true })}`, { seed: 2050, sky: 'day' }),
    pages: [
      {
        en: 'Owl works all night and sleeps in the day. One sunny morning, she went to sleep in her tree.',
        zh: '貓頭鷹整個晚上都在工作，白天才睡覺。一個晴朗的早上，她在樹洞裡準備睡覺。',
        art: scene(`${ground(248, C.grassDay)}${aiHollow(200, 250, 1.1)}${owl(200, 150, 0.9)}${flowers(2051, 280, 8)}`, { seed: 2051, sky: 'day' }),
      },
      {
        en: 'But under the tree, Grasshopper began to play his violin. Zing, zing, ZING! It was very loud.',
        zh: '可是樹下的蚱蜢開始拉起小提琴。鏘、鏘、鏘！聲音好大好大。',
        art: scene(`${ground(248, C.grassDay)}${aiHollow(120, 250, 1.1)}${owl(120, 150, 0.9)}${hGrasshopper(270, 268, 1.3, { flip: true, violin: true })}${aiNotes(220, 200, 1.2)}`, { seed: 2052, sky: 'day' }),
      },
      {
        en: 'Owl opened one eye. "Please play more softly," she said. "I am trying to sleep." But Grasshopper played even louder.',
        zh: '貓頭鷹睜開一隻眼睛。「請你小聲一點，」她說。「我想睡覺。」可是蚱蜢拉得更大聲了。',
        art: scene(`${ground(248, C.grassDay)}${aiHollow(120, 250, 1.1)}${owl(120, 150, 0.9)}${hGrasshopper(270, 268, 1.3, { flip: true, violin: true })}${aiNotes(210, 200, 1.4)}${aiNotes(300, 170, 1.1)}
          ${speech(150, 60, 170, 'Please play softly.')}`, { seed: 2053, sky: 'day' }),
      },
      {
        en: 'Owl had an idea. "Your music is so good," she said. "Will you play it tonight? Then all the night animals can hear it, too."',
        zh: '貓頭鷹想到一個好主意。「你的音樂真好聽，」她說。「你可以晚上再拉嗎？這樣晚上的動物們也都能聽到了。」',
        art: scene(`${ground(248, C.grassDay)}${aiHollow(120, 250, 1.1)}${owl(120, 150, 0.9)}${hGrasshopper(260, 268, 1.3, { flip: true })}${jSparkle(180, 90, 1)}`, { seed: 2054, sky: 'day' }),
      },
      {
        en: 'That night, Grasshopper played under the moon. The fireflies danced, and Owl clapped her wings. And in the day, everyone could sleep.',
        zh: '那天晚上，蚱蜢在月亮下拉小提琴。螢火蟲跳起舞來，貓頭鷹也拍拍翅膀。到了白天，大家都能好好睡覺了。',
        art: scene(`${ground(248)}${aiHollow(110, 250, 1.1)}${owl(110, 150, 0.9)}${hGrasshopper(250, 268, 1.3, { flip: true, violin: true })}${fireflies(2055, 7)}${aiNotes(300, 190, 1)}`, { seed: 2055, sky: 'night' }),
      },
    ],
  },
  {
    id: 'whale-moon-sea',
    title: 'Little Whale and the Moon',
    zhTitle: '小鯨魚和海裡的月亮',
    category: 'stars',
    release: '2027-02-21',
    minutes: 4,
    cover: scene(`${sea(200, 2056)}${dMoonRef(200, 236)}${whale(170, 262, 0.9)}`, { seed: 2056, sky: 'night' }),
    pages: [
      {
        en: 'One quiet night, Little Whale saw something round and bright in the sea. "The moon fell into the water!" he said.',
        zh: '一個安靜的晚上，小鯨魚看見海裡有一個圓圓亮亮的東西。「月亮掉進水裡了！」他說。',
        art: scene(`${sea(200, 2057)}${dMoonRef(220, 236)}${whale(110, 262, 0.9)}`, { seed: 2057, sky: 'night' }),
      },
      {
        en: '"I will catch it for you, Moon!" He swam fast, opened his big mouth and... SPLASH!',
        zh: '「月亮，我幫你把它撿起來！」他游得好快，張開大嘴巴，然後……嘩啦！',
        art: scene(`${sea(200, 2058)}${dMoonRef(230, 236)}${whale(170, 262, 0.95, { spout: false })}${aiSplash(240, 236, 1.2)}`, { seed: 2058, sky: 'night' }),
      },
      {
        en: 'The moon in the water broke into many little pieces. "Oh no!" cried Little Whale. "I broke the moon!"',
        zh: '水裡的月亮碎成好多好多小片。「糟糕！」小鯨魚叫起來。「我把月亮弄破了！」',
        art: scene(`${sea(200, 2059)}${aiMoonPieces(240, 236)}${whale(130, 262, 0.9, { flip: true })}${speech(70, 120, 150, 'I broke the moon!')}`, { seed: 2059, sky: 'night' }),
      },
      {
        en: 'Mother Whale smiled. "Look up," she said. The real moon was still up in the sky, safe and bright.',
        zh: '鯨魚媽媽笑了。「往上看，」她說。真正的月亮還好好的掛在天上，又安全又明亮。',
        art: scene(`${sea(200, 2060)}${aiMoonPieces(240, 236)}${whale(250, 268, 1.4, { spout: false })}${whale(120, 262, 0.8)}`, { seed: 2060, sky: 'night' }),
      },
      {
        en: 'Soon the water was still again, and the moon in the sea came back. Little Whale laughed. "The moon is playing with me!"',
        zh: '不久，海面又平靜了，海裡的月亮也回來了。小鯨魚笑了。「原來月亮在跟我玩呀！」',
        art: scene(`${sea(200, 2061)}${dMoonRef(220, 236)}${whale(110, 262, 0.9)}${whale(330, 270, 1.2, { flip: true, spout: false })}`, { seed: 2061, sky: 'night' }),
      },
    ],
  },
  {
    id: 'rolling-apple',
    title: 'The Rolling Apple',
    zhTitle: '滾呀滾的蘋果',
    category: 'friends',
    release: '2027-02-22',
    minutes: 4,
    cover: scene(`${aiSlope()}${kApple(200, 210, 2.2)}${aiRollLines(200, 196)}${hedgehog(90, 150, 1.1)}`, { seed: 2062, sky: 'day' }),
    pages: [
      {
        en: 'Hedgehog found a big red apple under the apple tree. "Yum! I will share it with my friends," he said.',
        zh: '小刺蝟在蘋果樹下撿到一顆又大又紅的蘋果。「好好吃的樣子！我要跟好朋友一起分享，」他說。',
        art: scene(`${ground(248, C.grassDay)}<rect x="110" y="150" width="22" height="100" fill="#7a4a26"/><circle cx="121" cy="130" r="62" fill="#5fb04a"/>${[[90, 150], [140, 130], [160, 175]].map(([a, b]) => kApple(a, b, 0.8)).join('')}${hedgehog(220, 270, 1.3)}${kApple(280, 270, 1.6)}`, { seed: 2063, sky: 'day' }),
      },
      {
        en: 'But oops! The apple rolled away, down the hill. Roll, roll, roll! "Stop, apple!" called Hedgehog.',
        zh: '哎呀！蘋果滾走了，一路滾下山坡。滾呀、滾呀、滾！「蘋果，停下來！」小刺蝟大喊。',
        art: scene(`${aiSlope()}${hedgehog(80, 150, 1.1)}${kApple(210, 214, 1.6)}${aiRollLines(210, 200)}${speech(40, 60, 150, 'Stop, apple!')}`, { seed: 2064, sky: 'day' }),
      },
      {
        en: 'The apple rolled past Bunny and past Duck. They ran after it, too. Now three friends were running down the hill.',
        zh: '蘋果滾過小兔子，又滾過小鴨子。他們也跟著追了過去。現在有三個好朋友一起往山坡下跑。',
        art: scene(`${aiSlope()}${hedgehog(70, 146, 1)}${bunny(150, 190, 1)}${duck(220, 236, 1)}${kApple(330, 250, 1.5)}${aiRollLines(330, 238)}`, { seed: 2065, sky: 'day' }),
      },
      {
        en: 'Plop! The apple fell into the pond. Turtle swam over, and he pushed the apple back to the side with his nose.',
        zh: '撲通！蘋果掉進了池塘。小烏龜游了過來，用鼻子把蘋果推回岸邊。',
        art: scene(`${afPond()}${kApple(220, 222, 1.4)}${turtle(260, 236, 1, { flip: true })}${bunny(70, 286, 0.9)}${hedgehog(140, 290, 0.9)}${duck(340, 288, 0.9, { flip: true })}`, { seed: 2066, sky: 'day' }),
      },
      {
        en: 'Hedgehog cut the apple into four pieces, one for each friend. "This apple had a big trip," said Bunny. "And now it is our snack!"',
        zh: '小刺蝟把蘋果切成四塊，每個好朋友一塊。「這顆蘋果去了好遠的地方，」小兔子說。「現在它變成我們的點心了！」',
        art: scene(`${ground(248, C.grassDay)}${tree(340, 250, 1.4, C.treeDay)}${hedgehog(90, 272, 1)}${bunny(160, 272, 1)}${duck(230, 274, 1, { flip: true })}${turtle(300, 276, 1, { flip: true })}
          <ellipse cx="190" cy="290" rx="70" ry="8" fill="#f4f0e6"/>${[150, 175, 200, 225].map((x) => `<path d="M${x - 8},288 q8,-16 16,0 z" fill="#d9473f"/><path d="M${x - 6},288 q6,-10 12,0 z" fill="#fff3d8"/>`).join('')}`, { seed: 2067, sky: 'day' }),
      },
    ],
  },
  {
    id: 'bunny-carrot-garden',
    title: 'Bunny\'s Carrot Garden',
    zhTitle: '小兔子的紅蘿蔔園',
    category: 'friends',
    release: '2027-02-23',
    minutes: 4,
    cover: scene(`${ground(248, C.grassDay)}${aiRows(262)}${[80, 160, 240, 320].map((x) => aiSprout(x, 256, 1.2, true)).join('')}${bunny(200, 290, 1.1)}`, { seed: 2068, sky: 'day' }),
    pages: [
      {
        en: 'In spring, Bunny dug little holes in the soil. In each hole, she put a tiny carrot seed.',
        zh: '春天到了，小兔子在泥土裡挖了一個個小洞。每個洞裡，她都放進一顆小小的紅蘿蔔種子。',
        art: scene(`${ground(248, C.grassDay)}${aiRows(262)}${aiSeeds(160, 266)}${bunny(250, 280, 1.2, { flip: true })}${flowers(2069, 250, 5)}`, { seed: 2069, sky: 'day' }),
      },
      {
        en: 'Every morning, Bunny gave the seeds some water. Every day, she looked and looked. But nothing came up.',
        zh: '每天早上，小兔子都幫種子澆水。每天，她看了又看，可是什麼都沒有長出來。',
        art: scene(`${ground(248, C.grassDay)}${aiRows(262)}${aiCan(200, 248, 1.4, { water: true })}${bunny(150, 276, 1.2)}`, { seed: 2070, sky: 'day' }),
      },
      {
        en: '"Be patient," said Mouse. "Seeds grow slowly, under the ground." So Bunny waited, and the warm rain came.',
        zh: '「要有耐心喔，」小老鼠說。「種子在土裡慢慢長大。」於是小兔子耐心的等，暖暖的春雨也來了。',
        art: scene(`${aiRainSky()}${ground(248, C.grassDay)}${aiRows(262)}${dRain(2071, 40)}${bunny(90, 272, 1.1)}${mouse(300, 278, 1.1, { flip: true })}
          ${speech(220, 140, 140, 'Be patient!')}`, { seed: 2071, sky: 'day' }),
      },
      {
        en: 'One day, Bunny saw tiny green leaves! Day by day, they grew taller and taller.',
        zh: '有一天，小兔子看見了小小的綠葉子！一天又一天，葉子越長越高。',
        art: scene(`${ground(248, C.grassDay)}${aiRows(262)}${[80, 160, 240, 320].map((x) => aiSprout(x, 256, 1.3)).join('')}${bunny(200, 296, 1.1)}${jSparkle(200, 150, 1)}`, { seed: 2072, sky: 'day' }),
      },
      {
        en: 'At last, Bunny pulled up big orange carrots. She shared them with all her friends, and they had a carrot party in the garden.',
        zh: '終於，小兔子拔出了大大的橘色紅蘿蔔。她把紅蘿蔔分給所有的好朋友，大家在菜園裡開了一場紅蘿蔔派對。',
        art: scene(`${ground(248, C.grassDay)}${[[315, 236], [335, 232], [355, 238], [325, 248], [348, 250]].map(([x, y]) => pCarrot(x, y, 1.3)).join('')}
          ${bunny(70, 276, 1.1)}${hedgehog(145, 278, 1)}${duck(210, 278, 1)}${mouse(265, 282, 0.9)}`, { seed: 2073, sky: 'day' }),
      },
    ],
  },
);
