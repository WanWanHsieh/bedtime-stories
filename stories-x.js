// Daily stories batch x (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with x to avoid clashing with other batches). Uses earlier batch helpers too.
// The lion and the clever hare: looking down into the well, with the lion's reflection.
function xWellView(x, y, r = 50) {
  return `<circle cx="${x}" cy="${y}" r="${r + 8}" fill="#a8a2b0" stroke="#7f8796" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#2a4a7a"/>
    <clipPath id="xwell${x}${y}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#xwell${x}${y})" opacity=".85">${lion(x - 4, y + 38, 0.75, { flip: true })}</g>
    <path d="M${x - r * 0.6},${y + r * 0.6} q${r * 0.3},-6 ${r * 0.6},0 t${r * 0.6},0" stroke="#5a8ac4" stroke-width="2" fill="none"/>`;
}

// The blind men and the elephant.
function xElephant(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const G = '#9aa0ac', D = '#7f8594';
  return wrap(x, y, s, flip, `
    <path d="M-58,-62 q-12,14 -6,30" stroke="${D}" stroke-width="3" fill="none"/><path d="M-66,-34 l-4,8 l8,-2 Z" fill="${D}"/>
    ${[-40, -18, 18, 38].map((lx) => `<rect x="${lx - 9}" y="-44" width="18" height="44" rx="5" fill="${lx < 0 ? D : G}"/>`).join('')}
    <ellipse cx="0" cy="-62" rx="60" ry="36" fill="${G}"/>
    <circle cx="58" cy="-80" r="26" fill="${G}"/>
    <path d="M74,-72 q22,12 16,42 q-3,16 8,24" stroke="${G}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M68,-62 q14,12 26,4" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="40" cy="-78" rx="18" ry="25" fill="${D}"/>
    ${eye(64, -88, eyes === 'closed', 2.4)}`);
}
// A man who cannot see: eyes closed, with a walking stick in his hand.
function xBlind(x, y, s = 1, i = 0, o = {}) {
  const stick = (o.arms || 'down') === 'down'
    ? `<path d="M${x + 17 * s},${y - 44 * s} L${x + 26 * s},${y}" stroke="#7a4f2c" stroke-width="${3 * s}" stroke-linecap="round"/>` : '';
  const hs = ['short', 'bald', 'curly'][i % 3];
  return kFolk(x, y, s, i, { adult: true, dress: false, eyes: 'closed', hairStyle: hs, hair: hs === 'bald' ? C.hairGray : [C.hairBlack, C.hairBrown][i % 2], beard: i % 2 ? null : C.hairGray, ...o }) + stick;
}
function xWiseGirl(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#e8b84a', hair: C.hairBlack, hairStyle: 'braids', ...o });
}
function xHuts() {
  return [[60, 1], [330, 1.1]].map(([hx, hs]) => wrap(hx, 246, hs, false, `<rect x="-30" y="-40" width="60" height="40" fill="#d9b98f"/><polygon points="-40,-38 0,-74 40,-38" fill="#c9a050"/><rect x="-8" y="-24" width="16" height="24" fill="#7a4f2c"/>`)).join('');
}

// Why the sea is salty.
function xMill(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-26" y="-20" width="52" height="20" rx="4" fill="#8a8a96"/><path d="M26,-12 h10 v5 h-10 Z" fill="#8a8a96"/>
    <rect x="-24" y="-36" width="48" height="17" rx="4" fill="#b0b0bc"/><path d="M-20,-28 h40" stroke="#8a8a96" stroke-width="1.5"/>
    <path d="M14,-36 v-16" stroke="#7a4f2c" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="-54" r="3.4" fill="#7a4f2c"/>`);
}
function xSalt(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-46,0 Q-20,-58 0,-60 Q20,-58 46,0 Z" fill="#fbfbff" stroke="#d6dce8" stroke-width="2"/>
    ${[[-20, -16], [6, -30], [18, -10], [-4, -44], [-26, -6]].map(([a, b]) => `<rect x="${a}" y="${b}" width="3" height="3" fill="#d6dce8"/>`).join('')}`);
}
function xSaltStream(x, y, len = 40) {
  return `<path d="M${x},${y} q10,${len / 3} 4,${len}" stroke="#fbfbff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 4"/>`;
}
function xPoor(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#8a7a5a', legs: '#5a4a3a', hair: C.hairBrown, ...o });
}
function xCaptain(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#2f4a7a', legs: '#2b2430', hair: C.hairBlack, beard: C.hairBlack, hat: 'cap', hatColor: '#2f4a7a', ...o });
}
function xFeast(x, y) {
  return `${uTable(x, y, 1.2)}${mBread(x - 50, y - 50, 1)}${bowl(x, y - 50, 1, '#e58f4a')}${lCake(x + 50, y - 50, 1.2)}`;
}

// The stonecutter.
function xCutter(x, y, s = 1, o = {}) {
  const hx = x + 18 * s, hy = y - 83 * s;
  return `${person(x, y, s, { adult: true, dress: false, top: '#a8885a', legs: '#5a4a3a', hair: C.hairBlack, arms: 'up', ...o })}
    <path d="M${hx},${hy} l${10 * s},${-14 * s}" stroke="#7a4f2c" stroke-width="${3.4 * s}" stroke-linecap="round"/><rect x="${hx + 2 * s}" y="${hy - 22 * s}" width="${18 * s}" height="${9 * s}" rx="${2 * s}" fill="#6a6a76"/>`;
}
function xMountain(x, y, s = 1, face = false) {
  return wrap(x, y, s, false, `<path d="M-170,0 L-50,-150 L-10,-120 L50,-190 L180,0 Z" fill="#8a8a96"/><path d="M50,-190 L72,-160 L52,-166 L36,-152 L30,-164 Z" fill="#f4f4f8"/>
    <path d="M-60,-60 l20,10 l-6,20 M60,-80 l-14,16 l10,14" stroke="#6a6a76" stroke-width="3" fill="none"/>
    ${face ? `${eye(10, -90, false, 5)}${eye(50, -90, false, 5)}<path d="M18,-66 q12,8 24,0" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}`);
}
function xTap(x, y) {
  return `<path d="M${x},${y} l10,-8 M${x + 4},${y + 8} l14,-2 M${x},${y + 16} l10,6" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
}
function xRich(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#7a2f6a', legs: '#2b2430', hair: C.hairBrown, hat: 'hunter', hatColor: '#2b2430', ...o });
}
function xRain(seed, box = [60, 120, 340, 240]) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < 26; i++) {
    const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
    out += `<path d="M${x.toFixed(0)},${y.toFixed(0)} l-4,12" stroke="#7ab4e8" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  return out;
}

// The Snow Queen.
function xKai(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#4f86d6', legs: '#3a4a6a', hair: C.hairGold, ...o });
}
function xGerda(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#d9473f', hair: C.hairBrown, hairStyle: 'braids', ...o });
}
function xSnowQueen(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, skin: '#eef4fb', hair: '#f4f8ff', hairStyle: 'long', top: '#bfe3ff', hat: 'crown', ...o });
}
function xWindowBox(x, y, seed) {
  return `<rect x="${x - 50}" y="${y - 100}" width="100" height="90" rx="4" fill="#d9b98f"/><rect x="${x - 44}" y="${y - 94}" width="88" height="78" fill="#8fc4ee"/>
    ${fRoses(seed, y - 14, [x - 30, x - 10, x + 10, x + 30], 0.8)}<rect x="${x - 54}" y="${y - 16}" width="108" height="16" rx="3" fill="#9a6b3f"/>`;
}
function xSleigh(x, y, s = 1, { flip = false } = {}) {
  return wrap(x, y, s, flip, `<path d="M-60,-8 H50 q16,0 16,-14" stroke="#c9d6ea" stroke-width="4" fill="none"/>
    <path d="M-56,-14 V-50 q0,-8 8,-8 h10 v26 h56 q10,0 14,-12 l8,4 q-6,26 -26,26 H-56 Z" fill="#f4f8ff" stroke="#bfd2ea" stroke-width="2"/>`);
}
function xSled(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-26" y="-14" width="52" height="8" rx="3" fill="#b5523b"/><path d="M-30,-2 H24 q10,0 10,-10" stroke="#5a3a24" stroke-width="3" fill="none"/>`);
}
function xReindeer(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const B = '#a0714c', D = '#7a5232';
  const antler = (dx, d) => `<path d="M${dx},-92 l${6 * d},-22 M${dx + 3 * d},-104 l${10 * d},-4 M${dx + 5 * d},-112 l${8 * d},-10" stroke="#d9b98f" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
  return wrap(x, y, s, flip, `
    ${[-26, -14, 14, 26].map((lx) => `<rect x="${lx - 3}" y="-34" width="6" height="34" fill="${D}"/>`).join('')}
    <ellipse cx="0" cy="-44" rx="36" ry="17" fill="${B}"/><circle cx="-34" cy="-50" r="5" fill="#f4ead8"/>
    <path d="M22,-52 L34,-80 L48,-76 L36,-46 Z" fill="${B}"/>
    ${antler(38, -1)}${antler(48, 1)}
    <ellipse cx="46" cy="-84" rx="12" ry="9" fill="${B}"/><circle cx="57" cy="-81" r="4" fill="${C.ink}"/>
    ${eye(44, -88, eyes === 'closed', 2)}`);
}
function xIcePalace() {
  let icicles = '';
  for (let ix = 10; ix < 400; ix += 26) icicles += `<polygon points="${ix},0 ${ix + 16},0 ${ix + 8},${24 + (ix % 3) * 10}" fill="#e8f6ff"/>`;
  return `<rect width="400" height="300" fill="#a8d4f0"/><rect y="236" width="400" height="64" fill="#dff1fb"/>
    ${[50, 350].map((px) => `<rect x="${px - 18}" y="30" width="36" height="206" fill="#c9e8fa" stroke="#e8f6ff" stroke-width="3"/>`).join('')}
    <polygon points="140,236 200,120 260,236" fill="#c9e8fa" opacity=".7"/>${icicles}`;
}
function xTear(x, y) {
  return `<path d="M${x},${y} q-3,6 0,8 q3,-2 0,-8 Z" fill="#7ab4e8"/>`;
}

STORIES.push(
  {
    id: 'lion-and-hare',
    title: 'The Lion and the Clever Hare',
    zhTitle: '獅子和聰明的兔子',
    category: 'folk',
    release: '2026-12-21',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${iWell(200, 262, 1.4)}
      ${lion(300, 266, 1.3, { flip: true })}${bunny(100, 266, 1.1)}`, { seed: 1311, sky: 'day' }),
    pages: [
      {
        en: 'A big, hungry lion lived in the forest. Every day, he chased the animals, and everyone was afraid of him.',
        zh: '森林裡住著一隻又大又餓的獅子。他每天都追著動物跑，大家都很怕他。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(360, 246, 1.3, C.treeDay)}
          ${lion(110, 266, 1.4)}
          ${bunny(230, 266, 0.9)}${sheep(290, 266, 0.9)}${mouse(340, 270, 0.8)}
          ${speech(70, 90, 80, 'ROAR!')}`, { seed: 1312, sky: 'day' }),
      },
      {
        en: 'The animals went to the lion together. "Please stop chasing us," they said. "Every day, one of us will come to your den."',
        zh: '動物們一起去找獅子。「請不要再追我們了，」他們說，「我們每天會派一隻動物到你的洞穴去。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vCave(110, 266, 1)}
          ${lion(110, 266, 1.3)}
          ${bunny(230, 266, 0.9, { flip: true })}${sheep(280, 266, 0.9, { flip: true })}${hedgehog(325, 268, 0.9, { flip: true })}${turtle(365, 268, 0.8, { flip: true })}
          ${speech(230, 110, 120, 'Please stop!')}`, { seed: 1313, sky: 'day' }),
      },
      {
        en: 'One day, it was the little hare\'s turn. She walked very, very slowly, and she thought and thought.',
        zh: '有一天，輪到小兔子了。她走得好慢好慢，一邊走一邊想呀想。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(70, 246, 1.3, C.treeDay)}${tree(340, 246, 1.2, C.treeDay)}
          ${flowers(1314, 270, 8)}
          ${bunny(200, 266, 1.3)}
          ${speech(170, 120, 60, '. . .')}`, { seed: 1314, sky: 'day' }),
      },
      {
        en: 'She came very late. "Why are you so late?" roared the lion. "Another lion stopped me," said the hare. "He says he is the king of the forest!"',
        zh: '她很晚才到。「你怎麼這麼晚？」獅子大吼。「另一隻獅子把我攔住了，」兔子說，「他說他才是森林之王！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${lion(130, 266, 1.5)}
          ${bunny(290, 266, 1.1, { flip: true })}
          ${speech(40, 70, 130, 'Why so late?')}
          ${speech(230, 150, 130, 'Another lion!')}`, { seed: 1315, sky: 'dusk' }),
      },
      {
        en: '"Show me this other lion!" roared the lion. The hare took him to a deep well. "He lives down there," she said.',
        zh: '「帶我去找那隻獅子！」獅子大吼。兔子帶他到一口很深的井邊。「他就住在下面，」她說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${iWell(220, 262, 1.4)}
          ${lion(100, 266, 1.3)}
          ${bunny(310, 266, 1.1, { flip: true })}`, { seed: 1316, sky: 'dusk' }),
      },
      {
        en: 'The lion looked down. He saw another lion looking up at him! It was only his reflection. He roared, and the lion in the well roared back.',
        zh: '獅子往下一看，看到另一隻獅子正在抬頭看他！其實那只是他自己的倒影。他大吼一聲，井裡的獅子也吼回來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xWellView(220, 160, 60)}
          ${lion(90, 266, 1.3)}
          ${bunny(340, 266, 1, { flip: true })}
          ${speech(20, 110, 80, 'ROAR!')}${speech(290, 60, 80, 'ROAR!')}`, { seed: 1317, sky: 'dusk' }),
      },
      {
        en: 'Angry, the lion jumped into the well. Splash! It took him all night to climb out, wet and cold. He ran far away, and the animals were never afraid again.',
        zh: '獅子氣得跳進井裡。撲通！他花了一整夜才爬出來，又濕又冷。他跑得遠遠的，動物們再也不用害怕了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${iWell(200, 262, 1.4)}${kSplash(200, 150, 1.2)}
          ${bunny(90, 266, 1.1)}${sheep(300, 266, 0.9, { flip: true })}${hedgehog(350, 268, 0.8, { flip: true })}
          ${speech(150, 50, 100, 'Splash!')}`, { seed: 1318, sky: 'day' }),
      },
    ],
  },
  {
    id: 'blind-men-elephant',
    title: 'The Blind Men and the Elephant',
    zhTitle: '瞎子摸象',
    category: 'folk',
    release: '2026-12-22',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${xElephant(200, 266, 1.4)}
      ${xBlind(70, 266, 1.1, 0)}${xBlind(340, 266, 1.1, 1, { flip: true })}`, { seed: 1321, sky: 'day' }),
    pages: [
      {
        en: 'Six men who could not see lived in a village. One day, an elephant came. "Let\'s find out what an elephant is like!" they said.',
        zh: '村子裡住著六個看不見的人。有一天，來了一頭大象。「我們來摸摸看大象是什麼樣子吧！」他們說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xHuts()}
          ${[0, 1, 2, 3, 4, 5].map((i) => xBlind(70 + i * 52, 270, 0.95, i)).join('')}`, { seed: 1322, sky: 'day' }),
      },
      {
        en: 'The first man touched the elephant\'s side. "An elephant is like a wall!" The second man touched its tusk. "No, it is like a spear!"',
        zh: '第一個人摸到大象的身體側邊。「大象就像一面牆！」第二個人摸到牠的象牙。「不對，牠像一支矛！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(170, 266, 1.4)}
          ${xBlind(130, 280, 1.05, 0, { arms: 'out' })}
          ${xBlind(330, 270, 1.05, 1, { arms: 'out', flip: true })}
          ${speech(20, 60, 90, 'A wall!')}${speech(280, 60, 100, 'A spear!')}`, { seed: 1323, sky: 'day' }),
      },
      {
        en: 'The third man held the trunk. "It is like a snake!" The fourth man hugged a leg. "It is like a tree!"',
        zh: '第三個人抓住象鼻。「牠像一條蛇！」第四個人抱住一條腿。「牠像一棵樹！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(170, 266, 1.4)}
          ${xBlind(330, 270, 1.05, 2, { arms: 'out', flip: true })}
          ${xBlind(100, 278, 1.05, 3, { arms: 'out' })}
          ${speech(280, 60, 100, 'A snake!')}${speech(20, 60, 90, 'A tree!')}`, { seed: 1324, sky: 'day' }),
      },
      {
        en: 'The fifth man felt an ear. "It is like a big fan!" The sixth man grabbed the tail. "It is like a rope!"',
        zh: '第五個人摸到耳朵。「牠像一把大扇子！」第六個人抓住尾巴。「牠像一條繩子！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(210, 266, 1.4)}
          ${xBlind(265, 282, 1, 4, { arms: 'up' })}
          ${xBlind(100, 270, 1.05, 5, { arms: 'out' })}
          ${speech(280, 50, 110, 'A big fan!')}${speech(20, 60, 90, 'A rope!')}`, { seed: 1325, sky: 'day' }),
      },
      {
        en: 'Then they argued and argued. "A wall!" "A snake!" "A rope!" Each man was sure that he was right.',
        zh: '接著他們吵呀吵。「是牆！」「是蛇！」「是繩子！」每個人都覺得自己才是對的。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${[0, 1, 2].map((i) => xBlind(50 + i * 55, 270, 1, i, { arms: 'up' })).join('')}
          ${[3, 4, 5].map((i) => xBlind(240 + (i - 3) * 55, 270, 1, i, { arms: 'up', flip: true })).join('')}
          ${speech(20, 70, 80, 'A wall!')}${speech(155, 50, 90, 'A snake!')}${speech(300, 70, 80, 'A rope!')}`, { seed: 1326, sky: 'day' }),
      },
      {
        en: 'A wise girl said, "You are all a little bit right. Each of you touched only one part. Put the parts together, and you will know the whole elephant." The elephant waved its trunk, as if it agreed.',
        zh: '一個聰明的女孩說：「你們每個人都對了一點點。你們每個人都只摸到一部分。把每一部分合起來，就知道整頭大象的樣子了。」大象揮了揮鼻子，好像也同意呢。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${xElephant(255, 266, 1.3, { eyes: 'closed' })}
          ${xWiseGirl(130, 266, 1.3, { arms: 'up' })}
          ${xBlind(50, 270, 0.95, 0)}${xBlind(190, 272, 0.95, 3)}`, { seed: 1327, sky: 'day' }),
      },
    ],
  },
  {
    id: 'why-sea-salty',
    title: 'Why the Sea Is Salty',
    zhTitle: '海水為什麼是鹹的',
    category: 'folk',
    release: '2026-12-23',
    minutes: 6,
    cover: scene(`
      ${uSand(250)}
      ${xMill(200, 262, 2)}${xSaltStream(272, 238, 26)}
      ${xSalt(320, 266, 0.8)}
      ${fFish(90, 120, '#f2c14e', 1)}`, { seed: 1331, sky: 'underwater' }),
    pages: [
      {
        en: 'Long ago, there were two brothers. The older brother was rich, but the younger brother was very poor. One cold night, he had no food at all.',
        zh: '很久以前，有兩兄弟。哥哥很有錢，可是弟弟很窮。一個寒冷的夜晚，弟弟一點吃的都沒有。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${house(320, 250, 1.4)}
          ${xPoor(150, 266, 1.3)}${bowl(200, 266, 0.8, '#9a9aa6')}`, { seed: 1332, sky: 'night' }),
      },
      {
        en: 'In the forest, a kind old man gave him a little stone mill. "Tell it what you want, and it will make it. Say \'Stop, little mill!\' and it will stop."',
        zh: '在森林裡，一位好心的老爺爺給了他一個小小的石磨。「告訴它你想要什麼，它就會磨出來。說『停，小石磨！』它就會停。」',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(50, 246, 1.3)}${wSnowTree(360, 246, 1.3)}
          ${uOldMan(130, 266, 1.3, { arms: 'out' })}${xMill(162, 222, 0.8)}
          ${xPoor(260, 266, 1.3, { flip: true })}`, { seed: 1333, sky: 'snow' }),
      },
      {
        en: 'At home, he said, "Make food, little mill!" Out came bread, soup, and cake! Soon he had plenty, and he shared it with all his neighbors.',
        zh: '回到家，他說：「做吃的，小石磨！」麵包、湯和蛋糕都跑出來了！很快他就有吃不完的東西，他還分給所有的鄰居。',
        art: scene(`
          ${kCabin(false)}
          ${xFeast(200, 266)}
          ${xPoor(70, 266, 1.3, { arms: 'up' })}
          ${kFolk(320, 266, 1.1, 1, { flip: true })}${kFolk(370, 266, 1.1, 2, { flip: true, adult: false })}`, { seed: 1334, sky: 'indoor' }),
      },
      {
        en: 'A greedy sea captain heard about the magic mill. One night, he stole it and sailed away on his ship.',
        zh: '一個貪心的船長聽說了這個魔法石磨。有一天晚上，他把它偷走，坐船開走了。',
        art: scene(`
          ${uWaves(220)}
          ${xCaptain(170, 224, 0.9)}${xMill(210, 224, 0.6)}
          ${uShip(200, 240, 1.6, 1)}`, { seed: 1335, sky: 'night' }),
      },
      {
        en: 'Out at sea, the captain said, "Make salt, little mill!" White salt poured out, and the captain laughed. "Now I will be rich!"',
        zh: '到了海上，船長說：「做鹽，小石磨！」白白的鹽一直流出來，船長哈哈大笑。「這下我要發財了！」',
        art: scene(`
          ${uWaves(230)}
          <rect x="40" y="196" width="320" height="40" fill="#8a5a36"/><path d="M40,196 H360" stroke="#5a3a24" stroke-width="4"/>
          ${xCaptain(120, 200, 1.3, { arms: 'up' })}
          ${xMill(220, 200, 1.2)}${xSalt(310, 200, 0.7)}
          ${speech(60, 40, 140, 'I will be rich!')}`, { seed: 1336, sky: 'day' }),
      },
      {
        en: 'But he did not know how to stop it! The salt grew into a mountain. The ship got so heavy that it began to sink.',
        zh: '可是他不知道怎麼讓它停下來！鹽越堆越高，堆成一座山。船變得好重好重，開始往下沉。',
        art: scene(`
          <g transform="rotate(10 200 230)">${uShip(200, 250, 1.8, 0)}${xSalt(190, 226, 1.7)}</g>
          ${uWaves(236, true)}
          ${xCaptain(80, 250, 1, { arms: 'up' })}
          ${speech(250, 40, 110, 'Stop! Stop!')}`, { seed: 1337, sky: 'dusk' }),
      },
      {
        en: 'The captain threw the mill into the sea and swam to shore. Down at the bottom of the sea, the little mill is still making salt. That is why the sea is salty!',
        zh: '船長把石磨丟進海裡，自己游回岸邊。在深深的海底，小石磨到現在還在磨鹽。所以，海水才會是鹹的！',
        art: scene(`
          ${uSand(250)}
          ${xMill(170, 262, 2)}${xSaltStream(242, 238, 26)}
          ${xSalt(300, 266, 0.9)}
          ${fFish(80, 120, '#f2c14e', 1)}${fFish(320, 90, '#f4a7c2', 0.8, true)}`, { seed: 1338, sky: 'underwater' }),
      },
    ],
  },
  {
    id: 'stonecutter',
    title: 'The Stonecutter',
    zhTitle: '石匠',
    category: 'folk',
    release: '2026-12-24',
    minutes: 5,
    cover: scene(`
      ${xMountain(220, 250, 1)}
      ${ground(245, C.grassDay)}
      ${xCutter(120, 266, 1.4)}${rock(200, 266, 1)}`, { seed: 1341, sky: 'day' }),
    pages: [
      {
        en: 'A stonecutter worked hard every day. He cut big stones from the mountain. Tap, tap, tap went his hammer.',
        zh: '一個石匠每天都很努力工作。他從山上切下大石頭。他的鎚子叮、叮、叮的響。',
        art: scene(`
          ${xMountain(240, 250, 1)}
          ${ground(245, C.grassDay)}
          ${xCutter(130, 266, 1.4)}${rock(200, 266, 1)}${xTap(170, 140)}`, { seed: 1342, sky: 'day' }),
      },
      {
        en: 'One day, he saw a rich man in fine clothes. "I wish I were rich," he sighed. A spirit in the mountain heard him, and he became rich!',
        zh: '有一天，他看到一個穿著漂亮衣服的有錢人。「真希望我也很有錢，」他嘆氣說。山裡的精靈聽到了，他就真的變有錢了！',
        art: scene(`
          ${xMountain(300, 250, 0.7)}
          ${ground(245, C.grassDay)}
          ${xRich(270, 266, 1.4, { flip: true })}
          ${xCutter(120, 266, 1.3)}
          ${jSparkles(1343, 6, [60, 60, 200, 160])}`, { seed: 1343, sky: 'day' }),
      },
      {
        en: 'Then a king rode by, with servants all around him. "I wish I were a king," said the man. And at once, he was a king.',
        zh: '後來一位國王經過，身邊圍著很多僕人。「真希望我是國王，」那個人說。一下子，他就變成了國王。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uGlow(200, 170, 60)}
          ${mKing(200, 266, 1.4)}
          ${kFolk(110, 266, 1.1, 1)}${kFolk(300, 266, 1.1, 0, { flip: true, dress: false })}`, { seed: 1344, sky: 'day' }),
      },
      {
        en: 'But the hot sun burned his face. "The sun is stronger than a king!" he said. "I wish I were the sun." So he became the sun, shining over the whole world.',
        zh: '可是熱熱的太陽把他的臉曬得好痛。「太陽比國王還厲害！」他說，「真希望我是太陽。」於是他變成了太陽，照亮整個世界。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oSun(310, 80, 56)}
          ${tree(70, 246, 1.2, C.treeDay)}${tree(340, 246, 1.3, C.treeDay)}`, { seed: 1345, sky: 'day' }),
      },
      {
        en: 'Then a cloud covered the sun. "A cloud is stronger!" So he became a cloud, and he rained and rained. But the mountain did not move at all.',
        zh: '後來一朵雲遮住了太陽。「雲比較厲害！」於是他變成了一朵雲，下雨下個不停。可是那座山一動也不動。',
        art: scene(`
          ${xMountain(240, 250, 1)}
          ${ground(245, C.grassDay)}
          ${xRain(1346)}
          ${cloud(200, 80, 2.2, { face: true, eyes: 'open' })}`, { seed: 1346, sky: 'dusk' }),
      },
      {
        en: 'So he became the mountain, the strongest of all. Then he felt something. Tap, tap, tap! A little stonecutter was cutting stones from him.',
        zh: '於是他變成了那座山，最厲害的山。然後他感覺到一件事。叮、叮、叮！一個小小的石匠正在從他身上切石頭。',
        art: scene(`
          ${xMountain(200, 250, 1.1, true)}
          ${ground(245, C.grassDay)}
          ${xCutter(320, 266, 1)}${xTap(346, 170)}`, { seed: 1347, sky: 'day' }),
      },
      {
        en: '"I wish I were a stonecutter again," he said. And he was. He went back to his work, and he was happy at last.',
        zh: '「真希望我又變回石匠，」他說。他真的變回來了。他回去做他的工作，終於覺得很快樂。',
        art: scene(`
          ${xMountain(240, 250, 1)}
          ${ground(245, C.grassDay)}
          ${xCutter(140, 266, 1.4)}${rock(220, 266, 1.1)}
          ${flowers(1348, 272, 6)}`, { seed: 1348, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'snow-queen',
    title: 'The Snow Queen',
    zhTitle: '冰雪女王',
    category: 'andersen',
    release: '2026-12-25',
    minutes: 7,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${xSnowQueen(232, 232, 1.2)}${xSleigh(250, 262, 1.4)}
      ${xGerda(90, 266, 1.2, { arms: 'up' })}`, { seed: 1351, sky: 'snow' }),
    pages: [
      {
        en: 'Kai and Gerda were best friends. In summer, they grew roses together in two little window boxes.',
        zh: '凱伊和葛兒達是最好的朋友。夏天的時候，他們一起照顧兩個小窗台花箱裡的玫瑰。',
        art: scene(`
          <rect width="400" height="300" fill="#c96f4a"/><rect y="250" width="400" height="50" fill="#9a4f3a"/>
          ${xWindowBox(90, 200, 1352)}${xWindowBox(310, 200, 1353)}
          ${xKai(170, 270, 1.1, { arms: 'out' })}${xGerda(230, 270, 1.1, { arms: 'out', flip: true })}`, { seed: 1352, sky: 'day' }),
      },
      {
        en: 'One winter day, a tiny piece of a magic mirror flew into Kai\'s eye. After that, he was grumpy, and nothing looked beautiful to him.',
        zh: '一個冬天，一小片魔鏡的碎片飛進了凱伊的眼睛。從那以後，他變得脾氣很壞，什麼東西看起來都不美了。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${kShards(110, 130)}
          ${xKai(170, 266, 1.4, { eyes: 'closed' })}
          ${xGerda(270, 266, 1.3, { flip: true })}
          ${speech(60, 70, 80, 'Ouch!')}`, { seed: 1353, sky: 'snow' }),
      },
      {
        en: 'Then the Snow Queen came in her white sleigh. Kai tied his sled to it, and she took him far away to her ice palace in the north.',
        zh: '後來冰雪女王坐著她的白色雪橇來了。凱伊把他的小雪橇綁在後面，她就把他帶到北方很遠很遠的冰宮去了。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${xSnowQueen(252, 232, 1.2)}${xSleigh(270, 262, 1.4)}
          ${xKai(120, 254, 1, { arms: 'up' })}${xSled(120, 266, 1.2)}
          <path d="M152,254 L186,254" stroke="#7a4f2c" stroke-width="2"/>
          ${wMotion(70, 210)}`, { seed: 1354, sky: 'snow' }),
      },
      {
        en: 'Gerda went to look for him. She walked and walked. She asked the flowers, the birds, and the river, "Have you seen Kai?"',
        zh: '葛兒達出發去找他。她走呀走。她問花兒、問鳥兒，也問河流：「你們有看到凱伊嗎？」',
        art: scene(`
          ${ground(225, C.grassDay)}
          ${kRiver(262)}
          ${flowers(1355, 250, 8)}
          ${lBird(300, 130, 1.6)}
          ${xGerda(180, 256, 1.3, { arms: 'up' })}
          ${speech(200, 60, 150, 'Have you seen Kai?')}`, { seed: 1355, sky: 'day' }),
      },
      {
        en: 'A kind reindeer carried her across the snow, all the way to the cold, cold north.',
        zh: '一隻好心的馴鹿載著她穿過雪地，一路來到好冷好冷的北方。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(50, 246, 1.2)}${wSnowTree(370, 246, 1.1)}
          ${xReindeer(200, 266, 1.6)}${xGerda(196, 210, 1)}
          ${wMotion(120, 190)}`, { seed: 1356, sky: 'snow' }),
      },
      {
        en: 'In the ice palace, Kai sat all alone. He was blue with cold, but he did not feel it.',
        zh: '在冰宮裡，凱伊一個人孤零零的坐著。他冷得全身發青，可是他自己一點也感覺不到。',
        art: scene(`
          ${xIcePalace()}
          ${xKai(200, 266, 1.4, { skin: '#c9dcf0' })}`, { seed: 1357, sky: 'indoor' }),
      },
      {
        en: 'Gerda ran to him and hugged him. Her warm tears fell on him and melted the piece of mirror. Kai cried too, and the glass washed out of his eye.',
        zh: '葛兒達跑過去抱住他。她溫暖的眼淚落在他身上，把鏡子碎片融化了。凱伊也哭了，玻璃就從他的眼睛裡流出來了。',
        art: scene(`
          ${xIcePalace()}
          ${xKai(222, 266, 1.4, { eyes: 'closed', arms: 'out', flip: true })}
          ${xGerda(178, 266, 1.4, { eyes: 'closed', arms: 'out' })}
          ${xTear(172, 180)}${xTear(228, 180)}`, { seed: 1358, sky: 'indoor' }),
      },
      {
        en: 'They went home together. When they got there, it was summer again, and their roses were blooming.',
        zh: '他們一起回家。等他們到家的時候，又是夏天了，他們的玫瑰正開得好漂亮。',
        art: scene(`
          <rect width="400" height="300" fill="#c96f4a"/><rect y="250" width="400" height="50" fill="#9a4f3a"/>
          ${xWindowBox(90, 200, 1359)}${xWindowBox(310, 200, 1360)}
          ${xKai(170, 270, 1.1, { arms: 'up' })}${xGerda(230, 270, 1.1, { arms: 'up', flip: true })}`, { seed: 1359, sky: 'day' }),
      },
    ],
  },
);
