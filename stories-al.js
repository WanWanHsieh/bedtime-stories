// Daily stories batch al (each has a release date). Appends to STORIES from stories.js.
// Helpers are prefixed with al to avoid clashing with other batches. Uses earlier batch helpers too.

// Mouse Deer and the crocodiles.
function alMouseDeer(x, y, s = 1, { flip = false } = {}) {
  return akDeer(x, y, s * 0.7, { flip });
}
function alFruitTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-7" y="-80" width="14" height="80" fill="#7a5232"/><circle cx="0" cy="-100" r="42" fill="#4f9a4a"/>
    ${[[-20, -110], [14, -122], [22, -92], [-10, -84], [-28, -90]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#f2a03a"/>`).join('')}`);
}
function alFruit(x, y, s = 1) {
  return wrap(x, y, s, false, '<circle cx="0" cy="-8" r="8" fill="#f2a03a"/><path d="M0,-16 q4,-6 8,-4" stroke="#4f8a3f" stroke-width="2" fill="none"/>');
}
// Crocodiles floating in a line across the river, seen from the side.
function alCrocRow(x0, n, gap, y, s = 0.72, o = {}) {
  let out = '';
  for (let i = 0; i < n; i += 1) out += vCroc(x0 + i * gap, y, s, o);
  return out;
}
function alCountNum(x, y, n) {
  return `<text x="${x}" y="${y}" font-size="22" font-weight="700" fill="#fff6a8" text-anchor="middle" font-family="Andika, sans-serif">${n}</text>`;
}

// Three little kittens.
function alKitten(x, y, s = 1, { flip = false, eyes = 'open', mittens = null } = {}) {
  const m = mittens ? `${alMitten(x - 8 * s * (flip ? -1 : 1), y - 2 * s, s * 0.5, mittens)}${alMitten(x + 10 * s * (flip ? -1 : 1), y - 2 * s, s * 0.5, mittens)}` : '';
  return `${cat(x, y, s, { flip, eyes })}${m}`;
}
function alMitten(x, y, s = 1, color = '#d9473f') {
  return wrap(x, y, s, false, `<path d="M-9,0 v-16 q0,-10 9,-10 q9,0 9,10 v16 Z" fill="${color}"/><ellipse cx="-10" cy="-12" rx="4" ry="6" fill="${color}"/><rect x="-10" y="-4" width="20" height="5" fill="#fff" opacity=".8"/>`);
}
function alPie(x, y, s = 1, eaten = false) {
  const top = eaten
    ? '<path d="M-36,-8 Q0,-30 36,-8 L0,-8 Z" fill="#d9a05a"/>'
    : '<path d="M-36,-8 Q0,-34 36,-8 Z" fill="#d9a05a"/><path d="M-16,-16 l6,-4 M2,-20 l6,4 M18,-14 l-6,-4" stroke="#7a3a6a" stroke-width="3" stroke-linecap="round"/>';
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-4" rx="42" ry="8" fill="#e8e8f0"/><path d="M-38,-8 h76 l-6,8 h-64 Z" fill="#c98a4a"/>${top}<path d="M-10,-42 q4,-8 0,-14 M6,-42 q4,-8 0,-14" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`);
}
function alSnowYard() {
  return `${ground(245, '#f4f6ff')}${tree(50, 248, 0.9, '#4f7a5a')}${snow(2352, 30)}`;
}
function alBush(x, y, s = 1) {
  return wrap(x, y, s, false, '<ellipse cx="0" cy="-20" rx="40" ry="24" fill="#4f7a5a"/><ellipse cx="-16" cy="-30" rx="18" ry="12" fill="#f4f6ff"/><ellipse cx="14" cy="-34" rx="16" ry="10" fill="#f4f6ff"/>');
}
function alClothesLine(x0, x1, y) {
  return `<path d="M${x0},${y + 90} V${y} M${x1},${y + 90} V${y}" stroke="#7a5232" stroke-width="5"/><path d="M${x0},${y + 4} Q${(x0 + x1) / 2},${y + 20} ${x1},${y + 4}" stroke="#eee" stroke-width="2" fill="none"/>`;
}
function alStains(x, y) {
  return [[0, 0], [6, 6], [-4, 8]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="3" fill="#7a3a6a"/>`).join('');
}

// Bobo the hippo brushes his teeth.
function alHippo(x, y, s = 1, { flip = false, eyes = 'open', open = false, sad = false } = {}) {
  const mouth = open
    ? '<ellipse cx="78" cy="-40" rx="20" ry="15" fill="#a83a4a"/><rect x="64" y="-54" width="7" height="9" rx="2" fill="#fff"/><rect x="84" y="-54" width="7" height="9" rx="2" fill="#fff"/><ellipse cx="78" cy="-32" rx="10" ry="5" fill="#e87a8a"/>'
    : `<path d="M66,${sad ? -30 : -34} q12,${sad ? -6 : 8} 26,0" stroke="#5a4a6a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  return wrap(x, y, s, flip, `${[-36, -14, 14, 32].map((lx) => `<rect x="${lx - 9}" y="-22" width="18" height="22" rx="6" fill="#8a7aa8"/>`).join('')}
    <ellipse cx="0" cy="-42" rx="56" ry="34" fill="#9a8ab8"/><path d="M-56,-44 q-10,4 -8,12" stroke="#8a7aa8" stroke-width="4" fill="none"/>
    <ellipse cx="50" cy="-58" rx="30" ry="24" fill="#9a8ab8"/><ellipse cx="74" cy="-46" rx="24" ry="${open ? 24 : 20}" fill="#b0a0c8"/>
    <circle cx="38" cy="-80" r="7" fill="#9a8ab8"/><circle cx="38" cy="-80" r="3.4" fill="#e8a0b8"/>
    <circle cx="82" cy="-60" r="2.4" fill="#5a4a6a"/><circle cx="92" cy="-56" r="2.4" fill="#5a4a6a"/>
    ${eye(54, -68, eyes === 'closed', 2.6)}${cheek(64, -50)}${mouth}`);
}
function alMango(x, y, s = 1) {
  return wrap(x, y, s, false, '<ellipse cx="0" cy="-10" rx="13" ry="10" fill="#f2b03a" transform="rotate(-20 0 -10)"/><ellipse cx="4" cy="-14" rx="6" ry="3" fill="#f8d878" opacity=".7"/><path d="M-6,-18 q-2,-8 6,-8" stroke="#4f8a3f" stroke-width="2.4" fill="none"/>');
}
function alMangoTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-8" y="-90" width="16" height="90" fill="#7a5232"/><ellipse cx="0" cy="-110" rx="56" ry="38" fill="#4f9a4a"/>
    ${[[-28, -104], [6, -124], [30, -100], [-6, -92]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="7" ry="9" fill="#f2b03a"/>`).join('')}`);
}
function alRiverBank() {
  return `${ground(240, C.grassDay)}<path d="M0,262 Q200,250 400,264 V300 H0 Z" fill="#5aa0d0"/><path d="M40,280 q12,-5 24,0 M220,284 q12,-5 24,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".6"/>`;
}
function alOuch(x, y) {
  return `<path d="M${x},${y} l10,-12 M${x + 14},${y + 2} l14,-6 M${x + 12},${y + 14} l14,2" stroke="#d9473f" stroke-width="3.4" stroke-linecap="round"/>`;
}
function alToothbrush(x, y, s = 1, angle = -20) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"><rect x="-70" y="-4" width="96" height="8" rx="4" fill="#c98a4a"/>
    <path d="M24,-6 q24,-26 50,-14 q-10,14 -50,22 Z" fill="#5fae4a"/><path d="M30,-6 l6,-12 M42,-8 l6,-12 M54,-10 l6,-10" stroke="#3f8a3a" stroke-width="2"/></g>`;
}
function alCup(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M-14,-30 h28 l-4,30 h-20 Z" fill="#7aa6d9"/><ellipse cx="0" cy="-30" rx="14" ry="4" fill="#bfe3ff"/>');
}
function alSparkle(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><polygon points="${starPoints(10, 3, 4)}" fill="#fff"/></g>`;
}

// Little Chick and her shadow.
function alChick(x, y, s = 1, { flip = false, eyes = 'open', wings = 'down' } = {}) {
  const w = wings === 'up'
    ? '<path d="M-8,-24 q-12,-26 -28,-22 q6,14 22,24 Z" fill="#f2c14e"/><path d="M-2,-26 q2,-26 16,-26 q-2,16 -10,28 Z" fill="#f2c14e"/>'
    : '<ellipse cx="-6" cy="-16" rx="10" ry="6" fill="#f2c14e"/>';
  return wrap(x, y, s, flip, `<path d="M-4,0 v-8 M4,0 v-8 M-7,0 h6 M1,0 h6" stroke="#e8823a" stroke-width="2"/>
    <ellipse cx="0" cy="-18" rx="16" ry="13" fill="#ffd84a"/>${w}<circle cx="12" cy="-34" r="10" fill="#ffd84a"/>
    <path d="M10,-44 q2,-6 6,-2" stroke="#ffd84a" stroke-width="3" fill="none"/><polygon points="21,-36 29,-33 21,-30" fill="#e8823a"/>${eye(15, -36, eyes === 'closed', 1.8)}`);
}
// A dark copy on the ground, stretched away from the sun.
function alShadow(x, y, s = 1, { wings = 'down', len = 1.6 } = {}) {
  const w = wings === 'up' ? `<ellipse cx="${x - 18 * s}" cy="${y + 4 * s}" rx="${14 * s * len}" ry="${4 * s}" fill="#3a3a4a" opacity=".35"/>` : '';
  return `<ellipse cx="${x - 22 * s * len}" cy="${y + 2 * s}" rx="${24 * s * len}" ry="${6 * s}" fill="#3a3a4a" opacity=".35"/>
    <circle cx="${x - 46 * s * len}" cy="${y + 2 * s}" r="${8 * s}" fill="#3a3a4a" opacity=".35"/>${w}`;
}
function alBarn(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-60" y="-80" width="120" height="80" fill="#c9473f"/><polygon points="-70,-76 0,-130 70,-76" fill="#9a3a34"/>
    <rect x="-24" y="-56" width="48" height="56" fill="#f4ecd8"/><path d="M-24,-56 L24,0 M24,-56 L-24,0" stroke="#c9473f" stroke-width="5"/>`);
}
function alSunRays(x, y, r = 34) {
  return `${oSun(x, y, r, { mood: 'smile' })}`;
}
function alQuestion(x, y) {
  return `<text x="${x}" y="${y}" font-size="30" font-weight="700" fill="#5a4a6a" font-family="Andika, sans-serif">?</text>`;
}

// The farmer and the tree stump.
function alStump(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M-26,0 l4,-34 h44 l4,34 Z" fill="#8a5a36"/><ellipse cx="0" cy="-34" rx="22" ry="7" fill="#d9b07a"/><ellipse cx="0" cy="-34" rx="12" ry="3.6" fill="none" stroke="#a8744a" stroke-width="1.6"/><path d="M-26,0 q-8,0 -12,6 M26,0 q8,0 12,6" stroke="#8a5a36" stroke-width="5" fill="none"/>');
}
function alWeeds(seed, y = 262, count = 18, tall = 1) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const x = 10 + r() * 380, yy = y + r() * 30, h = (18 + r() * 22) * tall;
    out += `<path d="M${x.toFixed(1)},${yy.toFixed(1)} q-6,${(-h / 2).toFixed(1)} -2,${(-h).toFixed(1)} M${x.toFixed(1)},${yy.toFixed(1)} q6,${(-h / 2).toFixed(1)} 4,${(-h * 0.8).toFixed(1)} M${x.toFixed(1)},${yy.toFixed(1)} q0,${(-h / 2).toFixed(1)} 1,${(-h * 1.1).toFixed(1)}" stroke="#4f8a3a" stroke-width="2.4" fill="none"/>`;
  }
  return out;
}
function alFurrows(y = 258) {
  return `${ground(240, '#c9a26a')}${[0, 1, 2].map((i) => `<path d="M0,${y + i * 14} Q200,${y - 6 + i * 14} 400,${y + i * 14}" stroke="#a8804a" stroke-width="3" fill="none"/>`).join('')}`;
}
function alHoe(x, y, s = 1, angle = 20) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"><rect x="-3" y="-90" width="6" height="90" fill="#9a6a3a"/><path d="M-3,-90 h-20 v12 h18 Z" fill="#8a8a96"/></g>`;
}
function alDizzy(x, y) {
  return [[0, 0], [16, -8], [32, 0]].map(([a, b]) => `<g transform="translate(${x + a} ${y + b}) scale(.5)"><polygon points="${starPoints(10, 4)}" fill="#f2c14e"/></g>`).join('');
}
function alCoins(x, y, s = 1) {
  return wrap(x, y, s, false, [[0, 0], [12, -4], [-10, -6], [4, -12]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="9" ry="4" fill="#f2c14e" stroke="#c9952a" stroke-width="1.4"/>`).join(''));
}
function alNeighbor(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#7aa6d9', hair: C.hairBrown, ...o });
}
function alZ(x, y) {
  return `<text x="${x}" y="${y}" font-size="18" fill="#5a4a6a" opacity=".7" font-family="Andika, sans-serif">...</text>`;
}

STORIES.push(
  {
    id: 'mouse-deer-crocodiles',
    senses: { line: '排成一排（line up）', back: '背', side: '邊' },
    title: 'Mouse Deer and the Crocodiles',
    zhTitle: '鼠鹿數鱷魚',
    category: 'folk',
    release: '2027-03-11',
    minutes: 5,
    cover: scene(`
      ${akRiverGap(60, 340)}
      ${alCrocRow(110, 3, 92, 262)}
      ${alMouseDeer(205, 250, 0.9)}
      ${alFruitTree(370, 248, 0.8)}`, { seed: 2351, sky: 'day' }),
    pages: [
      {
        en: 'Little Mouse Deer was small, but he was very clever. One hot day, he saw sweet fruit on the other side of the river.',
        zh: '小鼠鹿個子很小，可是非常聰明。一個很熱的天，他看到河的另一邊有甜甜的水果。',
        art: scene(`
          ${akRiverGap(110, 290)}
          ${alMouseDeer(60, 266, 1.2)}
          ${alFruitTree(340, 248, 1)}`, { seed: 2352, sky: 'day' }),
      },
      {
        en: 'But the river was full of hungry crocodiles. "Come in, little deer," they said with big smiles.',
        zh: '可是河裡都是肚子餓的鱷魚。「下來呀，小鹿，」他們張著大嘴笑著說。',
        art: scene(`
          ${akRiverGap(110, 290)}
          ${alMouseDeer(60, 266, 1.2)}
          ${vCroc(180, 266, 0.8, { flip: true, open: true })}${vCroc(250, 290, 0.8, { flip: true })}
          ${speech(150, 110, 150, 'Come in!')}`, { seed: 2353, sky: 'day' }),
      },
      {
        en: 'Mouse Deer had an idea. "The King wants to know how many crocodiles live in this river," he said. "Please line up, so I can count you."',
        zh: '鼠鹿想到一個辦法。「國王想知道這條河裡住了幾隻鱷魚，」他說，「請你們排成一排，讓我數一數。」',
        art: scene(`
          ${akRiverGap(110, 290)}
          ${alMouseDeer(70, 266, 1.3)}
          ${vCroc(210, 272, 0.8, { flip: true })}
          ${speech(110, 100, 170, 'Please line up!')}`, { seed: 2354, sky: 'day' }),
      },
      {
        en: 'The crocodiles lined up from one side of the river to the other. Their backs made a long, bumpy bridge.',
        zh: '鱷魚們從河的這一邊排到那一邊。他們的背變成一座長長的、凹凸不平的橋。',
        art: scene(`
          ${akRiverGap(60, 340)}
          ${alCrocRow(110, 3, 92, 262)}
          ${alMouseDeer(36, 252, 0.8)}`, { seed: 2355, sky: 'day' }),
      },
      {
        en: 'Mouse Deer hopped from back to back. "One, two, three, four, five, six!" he counted.',
        zh: '鼠鹿從一隻鱷魚的背跳到另一隻的背上。「一、二、三、四、五、六！」他一邊跳一邊數。',
        art: scene(`
          ${akRiverGap(60, 340)}
          ${alCrocRow(110, 3, 92, 262)}
          ${alMouseDeer(198, 250, 0.9)}
          ${alCountNum(110, 220, 1)}${alCountNum(200, 168, 2)}${alCountNum(290, 220, 3)}`, { seed: 2356, sky: 'day' }),
      },
      {
        en: 'With one last jump, he landed on the other side. "Thank you for the bridge!" he laughed, and he ate the sweet fruit.',
        zh: '最後一跳，他跳到了河的另一邊。「謝謝你們的橋！」他笑著說，然後吃了甜甜的水果。',
        art: scene(`
          ${akRiverGap(60, 290)}
          ${alCrocRow(110, 2, 92, 264)}
          ${alFruitTree(350, 248, 0.9)}${alMouseDeer(320, 266, 1)}${alFruit(300, 262, 1.2)}
          ${speech(260, 100, 130, 'Thank you!')}`, { seed: 2357, sky: 'day' }),
      },
      {
        en: 'The crocodiles looked at each other. The smallest animal in the forest had tricked them all!',
        zh: '鱷魚們你看我、我看你。森林裡最小的動物把他們全都騙了！',
        art: scene(`
          ${akRiverGap(60, 340)}
          ${vCroc(115, 270, 0.85, { eyes: 'closed' })}${vCroc(295, 270, 0.85, { flip: true })}
          ${alQuestion(130, 220)}${alQuestion(270, 220)}`, { seed: 2358, sky: 'day' }),
      },
    ],
  },
  {
    id: 'three-little-kittens',
    senses: { lost: '弄丟（lose 的過去式）' },
    title: 'The Three Little Kittens',
    zhTitle: '三隻小貓的手套',
    category: 'folk',
    release: '2027-03-12',
    minutes: 5,
    cover: scene(`
      ${alSnowYard()}
      ${alKitten(130, 266, 1.2, { mittens: '#d9473f' })}${alKitten(210, 266, 1.2, { mittens: '#d9473f' })}${alKitten(290, 266, 1.2, { flip: true, mittens: '#d9473f' })}`, { seed: 2361, sky: 'snow' }),
    pages: [
      {
        en: 'Three little kittens had new red mittens. They wore them to play in the snow.',
        zh: '三隻小貓有新的紅手套。他們戴著手套去雪地裡玩。',
        art: scene(`
          ${alSnowYard()}
          ${alKitten(150, 266, 1.2, { mittens: '#d9473f' })}${alKitten(230, 266, 1.2, { mittens: '#d9473f' })}${alKitten(310, 266, 1.2, { flip: true, mittens: '#d9473f' })}`, { seed: 2362, sky: 'snow' }),
      },
      {
        en: 'But when they came home, their mittens were gone! "Oh, Mother, we lost our mittens!" they cried.',
        zh: '可是回到家的時候，手套不見了！「噢，媽媽，我們把手套弄丟了！」他們哭著說。',
        art: scene(`
          ${aiKitchen()}
          ${cat(300, 266, 1.6, { flip: true })}
          ${alKitten(110, 266, 1, { eyes: 'closed' })}${alKitten(170, 266, 1, { eyes: 'closed' })}${alKitten(230, 266, 1, { eyes: 'closed' })}
          ${speech(90, 110, 170, 'We lost our mittens!')}`, { seed: 2363, sky: 'indoor' }),
      },
      {
        en: 'Mother Cat had just baked a warm berry pie. "Lost your mittens? Then no pie for you," she said.',
        zh: '貓媽媽剛烤好一個熱熱的莓果派。「手套弄丟了？那就沒有派可以吃囉，」她說。',
        art: scene(`
          ${aiKitchen()}${aiTable(240, 238, 130)}
          ${alPie(240, 186, 1)}
          ${cat(345, 266, 1.6, { flip: true })}
          ${alKitten(50, 266, 0.9)}${alKitten(100, 266, 0.9)}${alKitten(150, 266, 0.9)}
          ${speech(150, 90, 120, 'No pie!')}`, { seed: 2364, sky: 'indoor' }),
      },
      {
        en: 'The kittens ran back outside. They looked under the bush and behind the tree. "Here they are!"',
        zh: '小貓們跑回外面。他們找了樹叢下面，也找了樹後面。「找到了！」',
        art: scene(`
          ${alSnowYard()}
          ${alBush(250, 262, 1.2)}
          ${alMitten(230, 262, 1)}${alMitten(270, 262, 1)}
          ${alKitten(140, 266, 1.2)}${alKitten(330, 266, 1.2, { flip: true })}
          ${speech(150, 110, 140, 'Here they are!')}`, { seed: 2365, sky: 'snow' }),
      },
      {
        en: 'They ate the pie with their mittens on. Oh no! Now the mittens were sticky and purple.',
        zh: '他們戴著手套吃派。糟糕！現在手套變得黏黏的、紫紫的。',
        art: scene(`
          ${aiKitchen()}${aiTable(200, 238, 200)}
          ${alPie(200, 186, 1, true)}
          ${alKitten(120, 266, 1.2, { mittens: '#d9473f' })}${alKitten(280, 266, 1.2, { flip: true, mittens: '#d9473f' })}
          ${alStains(106, 254)}${alStains(290, 254)}`, { seed: 2366, sky: 'indoor' }),
      },
      {
        en: 'So the kittens washed their mittens and hung them up to dry. "Good kittens," purred Mother Cat. "Now you may have another piece of pie."',
        zh: '於是小貓們把手套洗乾淨，掛起來晾乾。「好乖的小貓，」貓媽媽呼嚕呼嚕的說，「現在你們可以再吃一塊派了。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${alClothesLine(60, 340, 140)}
          ${[100, 140, 180, 220, 260, 300].map((mx, i) => alMitten(mx, 178 + (i % 2) * 4, 1)).join('')}
          ${ajTub(90, 266, 0.7)}
          ${alKitten(150, 266, 0.9)}${alKitten(200, 266, 0.9)}${alKitten(250, 266, 0.9)}${cat(330, 266, 1.5, { flip: true })}`, { seed: 2367, sky: 'day' }),
      },
    ],
  },
  {
    id: 'hippo-brushes-teeth',
    senses: { giant: '超大的' },
    title: 'Bobo Hippo Brushes His Teeth',
    zhTitle: '河馬波波刷牙',
    category: 'friends',
    release: '2027-03-13',
    minutes: 4,
    cover: scene(`
      ${alRiverBank()}
      ${alHippo(170, 262, 1.4, { open: true })}
      ${alToothbrush(300, 170, 1, -30)}${alSparkle(300, 110, 1)}`, { seed: 2371, sky: 'day' }),
    pages: [
      {
        en: 'Bobo Hippo had the biggest mouth by the river. He loved to eat sweet mangoes all day.',
        zh: '河馬波波的嘴巴是河邊最大的。他喜歡整天吃甜甜的芒果。',
        art: scene(`
          ${alRiverBank()}
          ${alMangoTree(320, 250, 1)}
          ${alHippo(150, 262, 1.3, { open: true })}${alMango(254, 214, 1.2)}`, { seed: 2372, sky: 'day' }),
      },
      {
        en: 'But Bobo did not like to brush his teeth. "My mouth is too big," he said. "It takes too long."',
        zh: '可是波波不喜歡刷牙。「我的嘴巴太大了，」他說，「刷好久喔。」',
        art: scene(`
          ${alRiverBank()}
          ${alHippo(170, 262, 1.3, { flip: true })}
          ${speech(220, 100, 150, 'It takes too long!')}`, { seed: 2373, sky: 'day' }),
      },
      {
        en: 'One morning, Bobo\'s tooth hurt. "Ouch!" he cried. He could not even eat a mango.',
        zh: '有一天早上，波波的牙齒好痛。「哎喲！」他大叫。他連芒果都吃不下了。',
        art: scene(`
          ${alRiverBank()}
          ${alHippo(160, 262, 1.3, { eyes: 'closed', sad: true })}${alOuch(290, 160)}
          ${alMango(300, 252, 1.2)}
          ${speech(200, 90, 100, 'Ouch!')}`, { seed: 2374, sky: 'day' }),
      },
      {
        en: 'Little Bird flew over. "I can help," she said. She looked inside his big mouth and found a piece of old mango stuck between his teeth.',
        zh: '小鳥飛過來。「我可以幫忙，」她說。她往波波的大嘴巴裡面看，發現有一塊舊芒果黏在牙齒中間。',
        art: scene(`
          ${alRiverBank()}
          ${alHippo(150, 262, 1.4, { open: true })}
          ${lBird(290, 180, 1.4, '#5dc1e8')}
          ${speech(230, 90, 130, 'I can help!')}`, { seed: 2375, sky: 'day' }),
      },
      {
        en: 'Then Bobo\'s friends made him a giant toothbrush from a palm leaf. Monkey held the cup, and Bird sang a brushing song.',
        zh: '然後波波的朋友們用一片棕櫚葉幫他做了一支超大的牙刷。猴子拿著杯子，小鳥唱著刷牙歌。',
        art: scene(`
          ${alRiverBank()}
          ${alHippo(130, 262, 1.3, { open: true })}
          ${alToothbrush(260, 200, 1, -150)}
          ${uMonkey(320, 262, 1, { flip: true })}${alCup(290, 240, 0.9)}
          ${lBird(240, 110, 1.2, '#5dc1e8')}${fNotes(270, 100)}`, { seed: 2376, sky: 'day' }),
      },
      {
        en: 'Brush, brush, up and down. Bobo\'s teeth were clean and shiny. Now he brushes every morning and every night, with a big, bright smile.',
        zh: '刷刷刷，上上下下。波波的牙齒又乾淨又亮。現在他每天早上和晚上都會刷牙，還笑得好開心。',
        art: scene(`
          ${alRiverBank()}
          ${alHippo(170, 262, 1.4, { open: true })}
          ${alSparkle(285, 170, 1)}${alSparkle(310, 140, 0.7)}${alSparkle(260, 130, 0.6)}
          ${lBird(330, 220, 1.2, '#5dc1e8')}`, { seed: 2377, sky: 'day' }),
      },
    ],
  },
  {
    id: 'chick-and-shadow',
    senses: { ground: '地面' },
    title: 'Little Chick and Her Shadow',
    zhTitle: '小雞和她的影子',
    category: 'friends',
    release: '2027-03-14',
    minutes: 4,
    cover: scene(`
      ${ground(240, C.grassDay)}${alBarn(90, 244, 0.9)}
      ${alSunRays(340, 60, 30)}
      ${alShadow(240, 262, 1.6, { wings: 'up' })}${alChick(240, 262, 1.6, { wings: 'up' })}`, { seed: 2381, sky: 'day', showMoon: false }),
    pages: [
      {
        en: 'One sunny morning, Little Chick walked out of the barn. Something dark walked right next to her.',
        zh: '一個晴朗的早上，小雞走出穀倉。有一個黑黑的東西就走在她旁邊。',
        art: scene(`
          ${ground(240, C.grassDay)}${alBarn(90, 244, 0.9)}
          ${alSunRays(340, 60, 30)}
          ${alShadow(240, 262, 1.5)}${alChick(240, 262, 1.5)}`, { seed: 2382, sky: 'day', showMoon: false }),
      },
      {
        en: 'Little Chick ran. The dark thing ran too. She stopped. It stopped too! "Who are you?" she peeped.',
        zh: '小雞跑，黑黑的東西也跑。她停下來，它也停下來！「你是誰？」她啾啾的問。',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${alSunRays(340, 60, 30)}
          ${alShadow(260, 262, 1.5)}${alChick(260, 262, 1.5, { flip: true })}
          ${speech(160, 110, 140, 'Who are you?')}`, { seed: 2383, sky: 'day', showMoon: false }),
      },
      {
        en: 'Little Chick hid behind Mother Hen. "Mom, something is following me!"',
        zh: '小雞躲到雞媽媽後面。「媽媽，有東西一直跟著我！」',
        art: scene(`
          ${ground(240, C.grassDay)}${alBarn(330, 244, 0.8)}
          ${mHen(200, 262, 1.5)}${alChick(130, 262, 1.2)}
          ${speech(60, 110, 190, 'Something is following me!')}`, { seed: 2384, sky: 'day', showMoon: false }),
      },
      {
        en: 'Mother Hen smiled. "That is your shadow. When the sun shines on you, your body blocks the light. So a dark shape is made on the ground."',
        zh: '雞媽媽笑了。「那是你的影子。太陽照在你身上的時候，你的身體擋住了光，地上就出現一個黑黑的形狀。」',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${alSunRays(340, 60, 30)}
          <path d="M320,84 L230,230" stroke="#fff6a8" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>
          ${alShadow(230, 262, 1.4)}${alChick(230, 262, 1.4)}${mHen(110, 262, 1.4)}`, { seed: 2385, sky: 'day', showMoon: false }),
      },
      {
        en: 'Little Chick flapped her wings. Her shadow flapped too. She jumped, and her shadow jumped with her. "It copies me!"',
        zh: '小雞拍拍翅膀，影子也拍拍翅膀。她跳一下，影子也跟著跳。「它學我耶！」',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${alSunRays(340, 60, 30)}
          ${alShadow(230, 262, 1.6, { wings: 'up' })}${alChick(230, 244, 1.6, { wings: 'up' })}
          ${speech(70, 100, 140, 'It copies me!')}`, { seed: 2386, sky: 'day', showMoon: false }),
      },
      {
        en: 'When a cloud covered the sun, the shadow went away. Little Chick waited. When the sun came out, her shadow came back. "Hello again, Shadow!"',
        zh: '雲遮住太陽的時候，影子不見了。小雞等了一下。太陽出來了，影子又回來了。「影子，又見面了！」',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${alSunRays(330, 64, 30)}${cloud(200, 90, 1)}
          ${alShadow(230, 262, 1.5)}${alChick(230, 262, 1.5)}
          ${speech(60, 110, 160, 'Hello again, Shadow!')}`, { seed: 2387, sky: 'day', showMoon: false }),
      },
    ],
  },
  {
    id: 'farmer-and-stump',
    title: 'The Farmer and the Tree Stump',
    zhTitle: '守株待兔',
    category: 'folk',
    release: '2027-03-15',
    minutes: 4,
    cover: scene(`
      ${alFurrows()}${alWeeds(2391, 256, 14)}
      ${alStump(240, 262, 1.2)}
      ${rFarmer(150, 266, 1.3)}${alZ(110, 150)}`, { seed: 2391, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a farmer worked in his field every day. In the middle of his field, there was an old tree stump.',
        zh: '很久以前，有一個農夫每天在田裡工作。他的田中間有一個老樹樁。',
        art: scene(`
          ${alFurrows()}
          ${alStump(270, 262, 1.2)}
          ${rFarmer(140, 266, 1.3, { arms: 'up' })}${alHoe(170, 260, 1, 30)}`, { seed: 2392, sky: 'day' }),
      },
      {
        en: 'One day, a rabbit came running across the field. Bump! It ran into the stump and fell down, dizzy.',
        zh: '有一天，一隻兔子從田裡跑過來。碰！他撞到樹樁，頭昏昏的倒在地上。',
        art: scene(`
          ${alFurrows()}
          ${alStump(220, 262, 1.2)}
          ${bunny(280, 268, 1, { eyes: 'closed', flip: true })}${alDizzy(266, 196)}
          ${speech(120, 100, 100, 'Bump!')}`, { seed: 2393, sky: 'day' }),
      },
      {
        en: 'The farmer picked up the rabbit and sold it at the market. "What luck!" he said. "I got money without any work!"',
        zh: '農夫撿起兔子，拿到市場去賣。「運氣真好！」他說，「不用工作就有錢了！」',
        art: scene(`
          ${ground(245, C.grassDay)}${adHut(320, 250, 1)}
          ${rFarmer(170, 266, 1.4, { arms: 'up' })}${alCoins(240, 200, 1.4)}
          ${speech(60, 90, 130, 'What luck!')}`, { seed: 2394, sky: 'day' }),
      },
      {
        en: 'The next day, the farmer did not work in his field. He sat by the stump and waited for another rabbit.',
        zh: '第二天，農夫不去田裡工作了。他坐在樹樁旁邊，等另一隻兔子。',
        art: scene(`
          ${alFurrows()}
          ${alStump(220, 262, 1.2)}
          ${rFarmer(160, 266, 1.3)}${alHoe(385, 262, 1, -80)}
          ${alZ(140, 150)}`, { seed: 2395, sky: 'day' }),
      },
      {
        en: 'He waited for days and days. No rabbit came. But weeds grew all over his field.',
        zh: '他等了好多好多天，都沒有兔子來。可是他的田裡長滿了雜草。',
        art: scene(`
          ${alFurrows()}${alWeeds(2396, 248, 40, 1.4)}
          ${alStump(220, 262, 1.2)}
          ${rFarmer(160, 266, 1.3, { arms: 'out' })}`, { seed: 2396, sky: 'dusk' }),
      },
      {
        en: 'His neighbors laughed. "A rabbit will not run into that stump again! Good things come from hard work." At last, the farmer picked up his hoe and went back to work.',
        zh: '鄰居們都笑他。「兔子不會再來撞樹樁啦！好事要靠努力工作才會來。」最後，農夫拿起鋤頭，回去工作了。',
        art: scene(`
          ${alFurrows()}${alWeeds(2397, 262, 10)}
          ${alStump(320, 262, 1)}
          ${rFarmer(200, 266, 1.3, { arms: 'up' })}${alHoe(230, 258, 1.1, 30)}
          ${alNeighbor(70, 266, 1.2)}${alNeighbor(110, 266, 1.1, { top: '#e8783a', hair: C.hairBlack })}`, { seed: 2397, sky: 'day' }),
      },
    ],
  },
);
