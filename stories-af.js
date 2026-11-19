// Daily stories batch af (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with af to avoid clashing with other batches). Uses earlier batch helpers too.
// Why the chipmunk has stripes.
function afChipmunk(x, y, s = 1, { flip = false, eyes = 'open', stripes = false } = {}) {
  const st = stripes
    ? `<path d="M-12,-17 Q0,-27 12,-17" stroke="#3a2418" stroke-width="2.6" fill="none"/><path d="M-13,-13 Q0,-23 13,-13" stroke="#f3e3c4" stroke-width="2.4" fill="none"/><path d="M-13,-9 Q0,-19 13,-9" stroke="#3a2418" stroke-width="2.6" fill="none"/>`
    : '';
  return wrap(x, y, s, flip, `<path d="M-14,-12 Q-36,-14 -30,-40 Q-24,-52 -14,-42 Q-22,-28 -10,-18 Z" fill="#b8793f"/>
    <ellipse cx="-6" cy="-1" rx="6" ry="3" fill="#a8693a"/><ellipse cx="9" cy="-1" rx="6" ry="3" fill="#a8693a"/>
    <ellipse cx="0" cy="-14" rx="16" ry="12" fill="#d49a58"/>${st}
    <circle cx="8" cy="-34" r="3.6" fill="#b8793f"/><circle cx="18" cy="-34" r="3.6" fill="#b8793f"/>
    <circle cx="13" cy="-24" r="10" fill="#d49a58"/><ellipse cx="19" cy="-21" rx="6" ry="4.4" fill="#f3e3c4"/><circle cx="24" cy="-23" r="1.8" fill="${C.ink}"/>
    ${eye(14, -27, eyes === 'closed', 1.8)}`);
}

// The magic pear tree.
function afPear(x, y, s = 1, color = '#c9d85a') {
  return wrap(x, y, s, false, `<path d="M0,-2 Q-16,-2 -14,-16 Q-12,-26 -6,-32 Q-6,-44 0,-44 Q6,-44 6,-32 Q12,-26 14,-16 Q16,-2 0,-2 Z" fill="${color}" stroke="#9aa83a" stroke-width="1.2"/>
    <ellipse cx="-6" cy="-18" rx="3" ry="6" fill="#fff" opacity=".4"/>
    <path d="M0,-44 q2,-8 6,-10" stroke="#6a4426" stroke-width="2" fill="none"/><ellipse cx="9" cy="-52" rx="6" ry="3" fill="#4f9a4a" transform="rotate(-20 9 -52)"/>`);
}
function afCart(x, y, s = 1, { pears = true } = {}) {
  const pile = pears
    ? [-40, -24, -8, 8, 24, 40].map((px) => afPear(px, -40, 0.7)).join('') + [-32, -16, 0, 16, 32].map((px) => afPear(px, -52, 0.7)).join('')
    : '';
  return wrap(x, y, s, false, `<path d="M50,-30 L94,-12" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>
    ${pile}
    <rect x="-52" y="-40" width="104" height="24" rx="3" fill="#a8743f" stroke="#7a5230" stroke-width="2"/><path d="M-52,-28 H52" stroke="#7a5230" stroke-width="2"/>
    <circle cx="-30" cy="-10" r="12" fill="#6a4426"/><circle cx="-30" cy="-10" r="5" fill="#c9a06a"/>
    <circle cx="30" cy="-10" r="12" fill="#6a4426"/><circle cx="30" cy="-10" r="5" fill="#c9a06a"/>`);
}
function afSeller(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#c9743a', legs: '#4a3a2a', hair: C.hairBlack, hat: 'hunter', hatColor: '#8a5a36', ...o });
}
function afOldMan(x, y, s = 1, o = {}) {
  return `${uOldMan(x, y, s, { top: '#9a7ab8', ...o })}<path d="M${x + (o.flip ? -22 : 22) * s},${y} V${y - 70 * s}" stroke="#8a5a36" stroke-width="${3 * s}" stroke-linecap="round"/>`;
}
// stage 0 sprout, 1 little tree, 2 big tree in blossom, 3 big tree full of pears.
function afPearTree(x, y, s = 1, stage = 3) {
  if (stage === 0) {
    return wrap(x, y, s, false, `<ellipse cx="0" cy="0" rx="14" ry="4" fill="#6a4a32"/><path d="M0,0 Q-2,-12 0,-24" stroke="#5faa4a" stroke-width="3.4" fill="none"/><ellipse cx="-7" cy="-24" rx="7" ry="3.4" fill="#7ac35a" transform="rotate(-25 -7 -24)"/><ellipse cx="7" cy="-26" rx="7" ry="3.4" fill="#7ac35a" transform="rotate(25 7 -26)"/>`);
  }
  if (stage === 1) {
    return wrap(x, y, s, false, `<rect x="-3.5" y="-36" width="7" height="36" fill="#7a5232"/><circle cx="0" cy="-48" r="17" fill="#4aa052"/><circle cx="-13" cy="-38" r="12" fill="#3e9a55"/><circle cx="13" cy="-38" r="12" fill="#3e9a55"/>
      <circle cx="-6" cy="-52" r="3" fill="#fff"/><circle cx="8" cy="-46" r="3" fill="#fff"/><circle cx="-14" cy="-38" r="2.6" fill="#fff"/>`);
  }
  const canopy = '<circle cx="0" cy="-112" r="40" fill="#3e9a55"/><circle cx="-36" cy="-92" r="28" fill="#4aa052"/><circle cx="36" cy="-92" r="28" fill="#4aa052"/><circle cx="-10" cy="-132" r="24" fill="#4aa052"/><circle cx="20" cy="-126" r="22" fill="#3e9a55"/>';
  const dec = stage === 2
    ? [[-30, -100], [10, -120], [30, -96], [-6, -90], [-20, -130], [26, -130], [0, -108]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" fill="#fff"/><circle cx="${a}" cy="${b}" r="1.6" fill="#f2c14e"/>`).join('')
    : [[-36, -80], [-8, -86], [28, -82], [-24, -112], [12, -108], [40, -108], [-8, -134], [22, -140]].map(([a, b]) => afPear(a, b, 0.7, '#e8c84a')).join('');
  return wrap(x, y, s, false, `<path d="M-10,0 Q-6,-50 -4,-90 H4 Q6,-50 10,0 Z" fill="#7a5232"/><path d="M0,-70 L-26,-92 M0,-70 L26,-92" stroke="#7a5232" stroke-width="6" stroke-linecap="round"/>${canopy}${dec}`);
}
function afMarket() {
  return `${house(55, 232, 1.0)}${house(345, 232, 1.0)}${ground(245, '#d9c08a')}<path d="M0,262 Q200,250 400,262" stroke="#c4a870" stroke-width="2" fill="none"/>`;
}

// The frog in the well.
function afWellInside() {
  let bricks = '';
  for (let by = 0, k = 0; by < 244; by += 24, k++) {
    bricks += `<path d="M0,${by} H400" stroke="#4a5260" stroke-width="2"/>`;
    for (let bx = (k % 2) * 30; bx < 400; bx += 60) bricks += `<path d="M${bx},${by} v24" stroke="#4a5260" stroke-width="2"/>`;
  }
  return `<rect width="400" height="300" fill="#5b6472"/>${bricks}
    <polygon points="165,70 235,70 330,246 70,246" fill="#fff" opacity=".1"/>
    <rect y="246" width="400" height="54" fill="#3f78b8"/><path d="M40,262 q12,-5 24,0 t24,0 M290,274 q12,-5 24,0 t24,0" stroke="#d9efff" stroke-width="2" fill="none" opacity=".6"/>
    <ellipse cx="200" cy="250" rx="84" ry="10" fill="#7a808c"/>
    <circle cx="200" cy="48" r="46" fill="#3a4250"/><circle cx="200" cy="48" r="40" fill="#9fd0f2"/><ellipse cx="190" cy="40" rx="16" ry="6" fill="#fff" opacity=".9"/><ellipse cx="212" cy="58" rx="10" ry="4" fill="#fff" opacity=".9"/>`;
}
function afTurtleHead(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="8" rx="30" ry="22" fill="#5f9e5c"/><ellipse cx="0" cy="16" rx="18" ry="10" fill="#b4d68f"/>
    ${eye(-10, 4, false, 2.6)}${eye(10, 4, false, 2.6)}<path d="M-6,14 q6,5 12,0" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>${cheek(-17, 12)}${cheek(17, 12)}`);
}
function afVine() {
  return `<path d="M214,50 Q186,110 220,170 Q238,210 214,246" stroke="#4a8a3a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="196" cy="100" rx="10" ry="5" fill="#6dbb4a" transform="rotate(-30 196 100)"/><ellipse cx="226" cy="150" rx="10" ry="5" fill="#6dbb4a" transform="rotate(30 226 150)"/><ellipse cx="228" cy="200" rx="10" ry="5" fill="#6dbb4a" transform="rotate(20 228 200)"/>`;
}
function afOutside() {
  return `<rect y="188" width="400" height="30" fill="#4aa0d8"/><path d="M40,200 h30 M160,206 h40 M290,198 h34" stroke="#d9efff" stroke-width="2" opacity=".7"/>
    <path d="M0,222 Q60,196 130,214 T270,212 T400,206 V300 H0 Z" fill="#9bd47f"/>${ground(250, C.grassDay)}`;
}

// The little lighthouse.
function afLighthouse(x, y, s = 1, { lit = true, beam = true, mood = 'smile', len = 300 } = {}) {
  const mouth = mood === 'sad'
    ? '<path d="M-5,-69 q5,-5 10,0" stroke="#2a1e1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
    : '<path d="M-5,-72 q5,5 10,0" stroke="#2a1e1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
  const light = beam && lit
    ? `<polygon points="0,-124 ${len},${-124 - len * 0.08} ${len},${-124 + len * 0.14}" fill="#ffe9a0" opacity=".3"/><polygon points="0,-124 ${-len * 0.4},${-124 - len * 0.04} ${-len * 0.4},${-124 + len * 0.06}" fill="#ffe9a0" opacity=".3"/>`
    : '';
  return wrap(x, y, s, false, `${light}
    <path d="M-46,0 Q-42,-18 -22,-22 H22 Q42,-18 46,0 Z" fill="#6a6a76"/>
    <path d="M-17,-22 L-12,-110 H12 L17,-22 Z" fill="#fbfbf4"/>
    <path d="M-16,-30 L-15,-52 H15 L16,-30 Z" fill="#d9473f"/><path d="M-13,-90 L-12,-108 H12 L13,-90 Z" fill="#d9473f"/>
    <rect x="-19" y="-114" width="38" height="5" fill="#4a4a5a"/>
    ${lit ? '<circle cx="0" cy="-124" r="28" fill="#fff6c8" opacity=".3"/>' : ''}
    <rect x="-10" y="-134" width="20" height="20" fill="${lit ? '#ffe27a' : '#8a8a96'}" stroke="#4a4a5a" stroke-width="2"/><path d="M0,-134 V-114" stroke="#4a4a5a" stroke-width="2"/>
    <polygon points="-14,-134 0,-150 14,-134" fill="#d9473f"/>
    ${eye(-5, -79, false, 2)}${eye(5, -79, false, 2)}${mouth}${cheek(-9, -73)}${cheek(9, -73)}`);
}
function afIsland() {
  return '<path d="M-10,300 V238 Q30,205 95,212 Q150,220 178,300 Z" fill="#46604a"/><path d="M20,222 q20,-8 40,-4 M110,222 q16,2 30,8" stroke="#5a7a5a" stroke-width="3" fill="none"/>';
}
function afFog(seed, y0 = 60, y1 = 270, n = 9, opacity = 0.55) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    out += `<ellipse cx="${(r() * 400).toFixed(0)}" cy="${(y0 + r() * (y1 - y0)).toFixed(0)}" rx="${(70 + r() * 60).toFixed(0)}" ry="${(18 + r() * 14).toFixed(0)}" fill="#dfe6ee" opacity="${opacity}"/>`;
  }
  return out;
}
function afRowBoat(x, y, s = 1, { wave = false } = {}) {
  return wrap(x, y, s, false, `${person(-16, -6, 0.85, { top: '#f2c14e', hair: C.hairBrown, hairStyle: 'braids' })}${uOldMan(16, -6, 0.9, { arms: wave ? 'up' : 'down' })}
    <path d="M-44,-16 Q0,-4 44,-16 L34,2 H-34 Z" fill="#a8743f" stroke="#7a5230" stroke-width="2"/><path d="M-40,-12 Q0,-2 40,-12" stroke="#d9a86a" stroke-width="2" fill="none"/>
    <path d="M-30,-14 L-52,8 M30,-14 L52,8" stroke="#8a5a36" stroke-width="3" stroke-linecap="round"/>`);
}

// Lila and the leaf boat.
function afLadybug(x, y, s = 1, { flip = false, wings = false } = {}) {
  const w = wings
    ? '<ellipse cx="-4" cy="-32" rx="16" ry="7" fill="#e8f2fb" opacity=".85" transform="rotate(-25 -4 -32)"/><ellipse cx="6" cy="-32" rx="16" ry="7" fill="#e8f2fb" opacity=".85" transform="rotate(25 6 -32)"/>'
    : '';
  return wrap(x, y, s, flip, `<path d="M-14,-1 l-4,6 M-2,-1 l-1,6 M10,-1 l3,6" stroke="#2b2430" stroke-width="2" stroke-linecap="round"/>${w}
    <path d="M-20,-2 Q-20,-30 0,-30 Q18,-30 18,-2 Z" fill="#d9473f"/><path d="M-1,-30 V-2" stroke="#2b2430" stroke-width="2"/>
    <circle cx="-10" cy="-16" r="3.6" fill="#2b2430"/><circle cx="9" cy="-18" r="3.6" fill="#2b2430"/><circle cx="-8" cy="-7" r="2.6" fill="#2b2430"/><circle cx="8" cy="-8" r="2.6" fill="#2b2430"/>
    <circle cx="19" cy="-12" r="9" fill="#2b2430"/><path d="M22,-20 q4,-8 10,-8 M18,-21 q0,-9 4,-12" stroke="#2b2430" stroke-width="1.6" fill="none"/>
    <circle cx="22" cy="-13" r="2.6" fill="#fff"/><circle cx="22.8" cy="-13.4" r="1.2" fill="#2b2430"/>${cheek(23, -7)}`);
}
function afLeaf(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="3" rx="54" ry="10" fill="#fff" opacity=".35"/><path d="M-46,0 Q-30,-14 0,-12 Q36,-14 50,-2 Q30,10 0,8 Q-34,10 -46,0 Z" fill="#5fae5a"/><path d="M-40,-1 Q0,-4 44,-2" stroke="#3f8a3a" stroke-width="2" fill="none"/>`);
}
function afPetalSail(x, y, s = 1) {
  return wrap(x, y, s, false, '<path d="M0,0 V-54" stroke="#8a5a36" stroke-width="3" stroke-linecap="round"/><path d="M1,-52 Q38,-46 32,-12 Q12,-22 1,-14 Z" fill="#f58ab0" stroke="#e0709a" stroke-width="1.4"/>');
}
function afPond() {
  return `${ground(168, '#8fd078')}${tree(28, 176, 0.8, C.treeDay)}${tree(372, 176, 0.9, C.treeDay)}
    <path d="M0,192 Q100,186 200,192 T400,192 V290 H0 Z" fill="#5aa9e0"/>
    <path d="M60,214 q12,-5 24,0 t24,0 M250,208 q12,-5 24,0 t24,0 M150,232 q12,-5 24,0 t24,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".7"/>
    ${ground(262, C.grassDay)}`;
}
function afFarFlowers() {
  return [50, 110, 170, 235, 295, 350].map((fx, k) => flower(fx, 193 + (k % 2) * 3, '#e0485a', 1.3)).join('');
}

STORIES.push(
  {
    id: 'chipmunk-stripes',
    title: 'Why the Chipmunk Has Stripes',
    zhTitle: '花栗鼠為什麼有條紋',
    category: 'folk',
    release: '2027-01-30',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}${tree(45, 246, 1.3, C.treeDay)}
      ${bear(270, 266, 1.5, { flip: true })}${afChipmunk(130, 266, 2.4, { stripes: true })}`, { seed: 1761, sky: 'day' }),
    pages: [
      {
        en: 'In a big forest, there lived a bear who liked to brag. "I am the biggest and the strongest!" said the bear. "Everything does what I say!"',
        zh: '在一座大森林裡，住著一隻愛吹牛的熊。「我是最大的、最強壯的！」熊說。「每樣東西都聽我的話！」',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(50, 246, 1.4, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${bear(250, 266, 1.6, { flip: true })}${afChipmunk(120, 266, 2.2)}
          ${speech(90, 50, 190, 'I am the strongest!')}`, { seed: 1762, sky: 'day' }),
      },
      {
        en: 'A little chipmunk heard him and giggled. "Can you tell the sun not to come up?" he asked. "Of course!" said the bear.',
        zh: '一隻花栗鼠聽到了，咯咯笑起來。「你能叫太陽不要升起來嗎？」他問。「當然可以！」熊說。',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(360, 246, 1.3, C.treeDay)}
          ${afChipmunk(105, 266, 2.4)}${bear(270, 266, 1.6, { flip: true })}
          ${speech(30, 105, 150, 'Even the sun?')}${speech(235, 78, 130, 'Of course!')}`, { seed: 1763, sky: 'day' }),
      },
      {
        en: 'That night, the bear stood on a hill and called out, "Sun, stay down! Do not come up tomorrow!" The chipmunk said, "We will see."',
        zh: '那天晚上，熊站在山丘上大聲喊：「太陽，留在下面！明天不准升起來！」花栗鼠說：「我們等著看。」',
        art: scene(`
          ${ground(245, C.grass)}${tree(40, 246, 1.3)}${tree(370, 246, 1.2)}
          ${bear(190, 266, 1.7)}${afChipmunk(320, 266, 2.0, { flip: true })}
          ${speech(60, 68, 190, 'Sun, stay down!')}`, { seed: 1764, sky: 'night' }),
      },
      {
        en: 'Soon the sky turned pink, then gold. The sun came up, just like every morning! The chipmunk danced and sang, "You cannot stop the sun!"',
        zh: '不久，天空變成粉紅色，又變成金黃色。太陽像每天早上一樣升起來了！花栗鼠又跳舞又唱歌：「你擋不住太陽啦！」',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M200,250 Q300,190 400,230 V300 H200 Z" fill="#4a7a4a"/>
          ${bear(70, 266, 1.5)}${afChipmunk(185, 266, 2.2)}
          ${speech(40, 50, 230, 'You cannot stop the sun!')}`, { seed: 1765, sky: 'dusk' }),
      },
      {
        en: 'The bear felt silly and grumpy. He ran after the chipmunk, but the chipmunk jumped into his hole. The bear\'s big paw just brushed his back, and left three light lines.',
        zh: '熊覺得很丟臉，也很生氣。他追著花栗鼠跑，花栗鼠一下子鑽進洞裡。熊的大掌只輕輕碰到他的背，留下了三條淡淡的線。',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(370, 246, 1.2, C.treeDay)}
          ${abHole(60, 266, 1.1)}${afChipmunk(125, 266, 2.2, { flip: true, stripes: true })}
          ${bear(260, 266, 1.6, { flip: true })}
          ${speech(130, 80, 120, 'Come back!')}`, { seed: 1766, sky: 'day' }),
      },
      {
        en: 'The bear laughed. "I am sorry," he said. "Even I cannot tell the sun what to do." That is why chipmunks have stripes on their backs today.',
        zh: '熊笑了。「對不起，」他說，「連我都沒辦法叫太陽做事。」所以直到今天，花栗鼠的背上都有條紋。',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(45, 246, 1.3, C.treeDay)}${flowers(1767, 272, 8)}
          ${afChipmunk(130, 266, 2.6, { stripes: true })}${bear(275, 266, 1.6, { flip: true })}
          ${speech(190, 78, 130, 'I am sorry.')}`, { seed: 1767, sky: 'day' }),
      },
    ],
  },
  {
    id: 'magic-pear-tree',
    title: 'The Magic Pear Tree',
    zhTitle: '神奇的梨樹',
    category: 'folk',
    release: '2027-01-31',
    minutes: 6,
    cover: scene(`
      ${ground(245, '#d9c08a')}
      ${afPearTree(130, 266, 1.4, 3)}${afOldMan(250, 266, 1.5)}`, { seed: 1771, sky: 'day' }),
    pages: [
      {
        en: 'A man sold sweet pears in the market. "Pears! Sweet, juicy pears!" he called. His cart was full of them.',
        zh: '有一個人在市場上賣甜甜的梨子。「梨子！又甜又多汁的梨子！」他大聲叫賣。他的推車上裝滿了梨子。',
        art: scene(`
          ${afMarket()}
          ${afSeller(120, 268, 1.5, { arms: 'up' })}${afCart(270, 266, 1.3)}
          ${speech(50, 55, 170, 'Sweet pears!')}`, { seed: 1772, sky: 'day' }),
      },
      {
        en: 'A poor old man came by. "Please, may I have one pear?" he asked. "I am very hungry." "No!" said the seller. "You must pay for my pears."',
        zh: '一位貧窮的老爺爺走過來。「請問，可以給我一顆梨子嗎？」他問。「我肚子好餓。」「不行！」賣梨的人說。「我的梨子要用錢買。」',
        art: scene(`
          ${afMarket()}
          ${afCart(335, 262, 0.95)}
          ${afOldMan(100, 268, 1.5, { arms: 'out' })}${afSeller(230, 268, 1.5, { flip: true, arms: 'out' })}
          ${speech(150, 95, 70, 'No!')}`, { seed: 1773, sky: 'day' }),
      },
      {
        en: 'A kind girl in the crowd felt sorry for him. She bought a pear and gave it to the old man. "Thank you," he said, with a big smile.',
        zh: '人群裡有個善良的女孩，她很同情老爺爺。她買了一顆梨子，送給他。「謝謝你，」老爺爺笑得好開心。',
        art: scene(`
          ${afMarket()}
          ${kFolk(45, 270, 1.3, 2)}${kFolk(95, 272, 1.3, 3)}
          ${kFolk(160, 268, 1.5, 1, { arms: 'out' })}${afPear(196, 226, 0.8)}
          ${afOldMan(275, 268, 1.5, { flip: true })}
          ${speech(200, 65, 160, 'Thank you!')}`, { seed: 1774, sky: 'day' }),
      },
      {
        en: 'The old man ate the pear. Then he dug a little hole with his stick and put the seed in the ground. He poured water on it.',
        zh: '老爺爺把梨子吃完。然後他用手杖挖了一個小洞，把種子埋進土裡，再倒上一點水。',
        art: scene(`
          ${afMarket()}
          ${afOldMan(150, 268, 1.5, { arms: 'out' })}
          ${afPearTree(235, 268, 1.4, 0)}
          <path d="M200,222 q6,8 2,16 M212,224 q6,8 2,16 M224,222 q6,8 2,16" stroke="#8fd0f4" stroke-width="3" fill="none" stroke-linecap="round"/>
          ${kFolk(320, 270, 1.3, 0, { flip: true })}${kFolk(365, 272, 1.2, 2, { flip: true })}`, { seed: 1775, sky: 'day' }),
      },
      {
        en: 'Pop! A green sprout came up. It grew and grew into a tall tree, with white flowers, and then with big golden pears. Everyone was amazed!',
        zh: '啪！一個綠芽冒出來。它長呀長，長成一棵高高的大樹，開出白色的花，接著長出了好多金黃色的大梨子。大家都驚訝得張大了嘴巴！',
        art: scene(`
          ${afMarket()}
          ${afPearTree(200, 268, 1.35, 3)}
          ${afOldMan(75, 268, 1.4)}${kFolk(310, 270, 1.4, 0, { arms: 'up', flip: true })}${kFolk(360, 272, 1.3, 1, { arms: 'up', flip: true })}${kFolk(30, 272, 1.2, 2, { arms: 'up' })}`, { seed: 1776, sky: 'day' }),
      },
      {
        en: 'The old man picked the pears and gave one to everyone. They were the sweetest pears ever! Then he waved goodbye, and the tree faded away like a dream.',
        zh: '老爺爺摘下梨子，每個人都送一顆。那是大家吃過最甜的梨子！然後他揮揮手說再見，大樹也像夢一樣消失了。',
        art: scene(`
          ${afMarket()}
          <g opacity=".4">${afPearTree(110, 268, 1.2, 3)}</g>
          ${kFolk(60, 272, 1.3, 2)}${afPear(88, 222, 0.6)}
          ${kFolk(160, 270, 1.4, 1)}${afPear(188, 226, 0.65)}
          ${kFolk(245, 272, 1.3, 3, { flip: true })}${afPear(222, 224, 0.6)}
          ${afOldMan(335, 268, 1.4, { flip: true, arms: 'up' })}`, { seed: 1777, sky: 'day' }),
      },
      {
        en: 'The seller turned around. His cart was empty! Not one pear was left. "I should have shared," he said sadly. After that day, he gave a pear to anyone who was hungry.',
        zh: '賣梨的人轉過身，他的推車空了！一顆梨子也沒有留下來。「我應該要分享的，」他難過的說。從那天起，只要有人肚子餓，他就送一顆梨子給對方。',
        art: scene(`
          ${afMarket()}
          ${afSeller(130, 268, 1.5, { arms: 'out' })}${afCart(280, 266, 1.3, { pears: false })}
          ${speech(60, 55, 200, 'I should have shared.')}`, { seed: 1778, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'frog-in-the-well',
    title: 'The Frog in the Well',
    zhTitle: '井底之蛙',
    category: 'folk',
    release: '2027-02-01',
    senses: { well: '井' },
    minutes: 5,
    cover: scene(`
      ${afWellInside()}
      ${iFrog(200, 252, 2.6)}`, { seed: 1781, sky: 'indoor' }),
    pages: [
      {
        en: 'A little frog lived at the bottom of an old well. It was cool and wet, and there was a small pool to swim in. "This is the best home in the world!" he said.',
        zh: '一隻小青蛙住在一口老井的底部。那裡又涼快又潮濕，還有一小池水可以游泳。「這是全世界最棒的家！」他說。',
        art: scene(`
          ${afWellInside()}
          ${iFrog(200, 252, 2.6)}
          ${speech(20, 95, 200, 'The best home!')}`, { seed: 1782, sky: 'indoor' }),
      },
      {
        en: 'Every day, the frog looked up. He could see a small, round piece of sky. "That is the whole sky!" he said proudly.',
        zh: '青蛙每天都抬頭看。他看到一小塊圓圓的天空。「這就是整片天空！」他驕傲的說。',
        art: scene(`
          ${afWellInside()}
          ${iFrog(150, 252, 2.4)}
          ${speech(215, 140, 175, 'The whole sky!')}`, { seed: 1783, sky: 'indoor' }),
      },
      {
        en: 'One day, a big sea turtle walked by and looked down into the well. "Hello!" said the turtle. "Who are you?" "I am the king of this well!" said the frog.',
        zh: '有一天，一隻大海龜走過來，往井裡看。「你好！」海龜說，「你是誰呀？」「我是這口井的國王！」青蛙說。',
        art: scene(`
          ${afWellInside()}${afTurtleHead(200, 44, 1.1)}
          ${iFrog(120, 252, 2.4)}
          ${speech(240, 30, 100, 'Hello!')}${speech(180, 150, 200, 'I am the king!')}`, { seed: 1784, sky: 'indoor' }),
      },
      {
        en: 'The turtle laughed kindly. "I live in the sea," he said. "The sea is so big that you cannot see the other side. It is deeper than a hundred wells!"',
        zh: '海龜溫和的笑了。「我住在大海裡，」他說，「大海好大好大，你根本看不到另一邊。它比一百口井還要深！」',
        art: scene(`
          ${afWellInside()}${afTurtleHead(200, 44, 1.1)}
          ${iFrog(120, 252, 2.4)}
          ${speech(215, 100, 175, 'The sea is so big!')}`, { seed: 1785, sky: 'indoor' }),
      },
      {
        en: 'The frog opened his mouth wide. He could not believe it. "I want to see!" he said. The turtle dropped down a long vine.',
        zh: '青蛙張大了嘴巴。他不敢相信。「我想看看！」他說。海龜把一條長長的樹藤放了下來。',
        art: scene(`
          ${afWellInside()}${afVine()}${afTurtleHead(200, 44, 1.1)}
          ${iFrog(130, 252, 2.4)}
          ${speech(30, 130, 150, 'I want to see!')}`, { seed: 1786, sky: 'indoor' }),
      },
      {
        en: 'The frog climbed up, up, up. At the top, he saw the wide blue sky, green hills, and far away, the shining sea. "The world is so big!" he said happily.',
        zh: '青蛙一直往上爬。到了上面，他看到又寬又藍的天空、綠綠的山丘，還有遠遠的、閃閃發亮的大海。「世界好大喔！」他開心的說。',
        art: scene(`
          ${afOutside()}
          ${iWell(340, 262, 1.5)}${turtle(225, 266, 1.5, { flip: true })}${iFrog(120, 266, 2.2)}
          ${speech(60, 70, 150, 'So big!')}`, { seed: 1787, sky: 'day' }),
      },
      {
        en: 'The frog said thank you to the turtle. Then he hopped off to see more of the world.',
        zh: '青蛙謝謝海龜。然後他蹦蹦跳跳的出發，去看更多的世界。',
        art: scene(`
          ${afOutside()}
          <path d="M120,300 Q250,258 390,222" stroke="#d9c08a" stroke-width="20" fill="none" stroke-linecap="round"/>
          ${turtle(95, 266, 1.6)}${iFrog(270, 246, 1.8)}
          ${speech(40, 80, 130, 'Thank you!')}`, { seed: 1788, sky: 'day' }),
      },
    ],
  },
  {
    id: 'little-lighthouse',
    title: 'The Little Lighthouse',
    zhTitle: '小燈塔',
    category: 'sleepy',
    release: '2027-02-02',
    senses: { row: '划' },
    minutes: 5,
    cover: scene(`
      ${sea(236, 1791)}${afIsland()}
      ${afLighthouse(95, 218, 1.3)}`, { seed: 1791, sky: 'night' }),
    pages: [
      {
        en: 'On a hill by the sea stood a little lighthouse. Every night, he turned on his lamp and shone it over the water.',
        zh: '海邊的山丘上，有一座小小的燈塔。每天晚上，他點亮燈，讓燈光照過海面。',
        art: scene(`
          ${sea(236, 1792)}${afIsland()}
          ${afLighthouse(95, 218, 1.3)}`, { seed: 1792, sky: 'night' }),
      },
      {
        en: 'He looked up at the big, bright moon and the stars. "My light is so small," he sighed. "Nobody needs me."',
        zh: '他抬頭看著又大又亮的月亮和星星。「我的光好小喔，」他嘆了口氣，「沒有人需要我。」',
        art: scene(`
          ${sea(236, 1793)}${afIsland()}
          ${afLighthouse(95, 218, 1.3, { beam: false, mood: 'sad' })}
          ${speech(165, 130, 200, 'My light is so small.')}`, { seed: 1793, sky: 'night' }),
      },
      {
        en: 'One night, a thick fog came in. It covered the moon and the stars. The whole sea turned grey and dark.',
        zh: '有一天晚上，起了濃濃的大霧。大霧蓋住了月亮和星星。整片大海變得又灰又暗。',
        art: scene(`
          ${sea(236, 1794)}${afIsland()}
          ${afLighthouse(95, 218, 1.3, { beam: false })}
          ${afFog(1794, 30, 270, 12, 0.6)}`, { seed: 1794, sky: 'night' }),
      },
      {
        en: 'Far out on the water, a little boat was lost. A girl and her grandpa sat inside. "I cannot see the shore," said Grandpa. "Which way is home?"',
        zh: '遠遠的海上，有一艘小船迷路了。船上坐著一個女孩和她的爺爺。「我看不見岸邊，」爺爺說，「哪一邊才是家呢？」',
        art: scene(`
          ${sea(236, 1795)}${afFog(1795, 60, 220, 7, 0.5)}
          ${afRowBoat(240, 262, 1.6)}
          ${afFog(1796, 190, 280, 4, 0.35)}
          ${speech(40, 55, 220, 'Which way is home?')}`, { seed: 1795, sky: 'night' }),
      },
      {
        en: 'The little lighthouse took a deep breath. He shone his light as bright as he could. A small, golden beam cut through the fog.',
        zh: '小燈塔深深吸了一口氣。他盡全力把光照得亮亮的。一道小小的金色光線穿過了濃霧。',
        art: scene(`
          ${sea(236, 1796)}${afIsland()}
          ${afFog(1797, 50, 260, 8, 0.45)}
          ${afLighthouse(80, 218, 1.3, { len: 330 })}
          ${afRowBoat(310, 264, 1.2)}`, { seed: 1796, sky: 'night' }),
      },
      {
        en: '"Look! A light!" said the girl. They rowed toward it, row, row, row, until their boat touched the sand. "Thank you, little lighthouse!" called Grandpa.',
        zh: '「看！有一道光！」女孩說。他們朝著光划呀划，一直划到小船碰到沙灘。「謝謝你，小燈塔！」爺爺大聲說。',
        art: scene(`
          ${sea(236, 1797)}<path d="M240,300 V256 Q320,238 400,250 V300 Z" fill="#e8d6a8"/>${afIsland()}
          ${afLighthouse(80, 218, 1.3, { len: 150 })}
          ${afRowBoat(272, 262, 1.4, { wave: true })}
          ${speech(100, 38, 210, 'Thank you, lighthouse!')}`, { seed: 1797, sky: 'night' }),
      },
      {
        en: 'The lighthouse felt warm inside. A small light can be a very big help. Soon the fog went away, and the stars winked down at him.',
        zh: '燈塔心裡暖暖的。原來小小的光，也可以幫上大大的忙。不久，霧散開了，星星對著他眨眨眼。',
        art: scene(`
          ${sea(236, 1798)}<path d="M-10,300 V240 Q100,200 200,205 Q300,200 410,240 V300 Z" fill="#46604a"/>
          ${afLighthouse(200, 214, 1.25, { len: 120 })}
          ${starKid(70, 60, 0.9)}${starKid(335, 150, 0.8)}${starKid(110, 140, 0.6)}${starKid(255, 90, 0.6)}`, { seed: 1798, sky: 'night' }),
      },
    ],
  },
  {
    id: 'ladybug-leaf-boat',
    title: 'Lila and the Leaf Boat',
    zhTitle: '莉拉和葉子小船',
    category: 'friends',
    release: '2027-02-03',
    minutes: 5,
    cover: scene(`
      ${afPond()}${afFarFlowers()}
      ${afLeaf(200, 232, 1.15)}${afLadybug(200, 230, 1.7)}
      ${duck(95, 236, 1.4)}`, { seed: 1801, sky: 'day' }),
    pages: [
      {
        en: 'Lila the ladybug lived on a leaf by the pond. Across the water, she could see red flowers, blooming in the sun. "I want to go there," she said.',
        zh: '瓢蟲莉拉住在池塘邊的一片葉子上。在水的另一邊，她看到紅色的花朵在陽光下盛開。「我好想去那裡，」她說。',
        art: scene(`
          ${afPond()}${afFarFlowers()}
          ${afLeaf(90, 262, 1.0)}${afLadybug(90, 258, 1.7)}`, { seed: 1802, sky: 'day' }),
      },
      {
        en: 'But Lila\'s wings were very small. She flapped and flapped, but she could only fly a little way. "The pond is too wide!" she said.',
        zh: '可是莉拉的翅膀很小。她拍呀拍，只能飛一小段路。「池塘太寬了！」她說。',
        art: scene(`
          ${afPond()}${afFarFlowers()}
          ${afLadybug(150, 262, 1.7, { wings: true })}
          ${speech(190, 100, 120, 'Too wide!')}`, { seed: 1803, sky: 'day' }),
      },
      {
        en: 'Then Lila had an idea. "A big leaf can become a boat!" She climbed onto a floating leaf. But there was no wind, so the leaf did not move at all.',
        zh: '這時候，莉拉想到了一個好主意。「一片大葉子可以變成小船！」她爬上一片漂在水上的葉子。可是風不吹，葉子一動也不動。',
        art: scene(`
          ${afPond()}${afFarFlowers()}
          ${afLeaf(150, 236, 1.15)}${afLadybug(150, 234, 1.7)}
          ${speech(200, 105, 160, 'A leaf boat!')}`, { seed: 1804, sky: 'day' }),
      },
      {
        en: 'A duck swam by. "Do you need help?" she asked. A frog hopped over too. "We will push you!" they said.',
        zh: '一隻鴨子游過來。「你需要幫忙嗎？」她問。一隻青蛙也跳了過來。「我們來推你！」他們說。',
        art: scene(`
          ${afPond()}${afFarFlowers()}
          ${afLeaf(220, 232, 1.15)}${afLadybug(220, 230, 1.7)}
          ${duck(120, 238, 1.3)}${afLeaf(310, 244, 0.6)}${iFrog(310, 242, 1.1, { flip: true })}
          ${speech(40, 108, 190, 'We will push you!')}`, { seed: 1805, sky: 'day' }),
      },
      {
        en: 'The duck paddled, and the frog kicked. A soft breeze came, and Lila held up a pink petal to catch the wind.',
        zh: '鴨子划著水，青蛙用力踢腿。吹來一陣微風，莉拉把一片粉紅色的花瓣舉高，讓微風推著小船走。',
        art: scene(`
          ${afPond()}${afFarFlowers()}
          ${uWind(20, 150, 0.7)}
          ${duck(150, 238, 1.3)}${afLeaf(95, 246, 0.6)}${iFrog(95, 244, 1.1)}
          ${afLeaf(255, 230, 1.15)}${afPetalSail(245, 224, 1.2)}${afLadybug(268, 228, 1.6)}`, { seed: 1806, sky: 'day' }),
      },
      {
        en: 'Soon the leaf touched the other side. Red flowers were all around her! "Thank you, my friends!" she said. They all had a happy picnic together.',
        zh: '不久，葉子輕輕碰到了對岸。紅色的花朵就在她的四周！「謝謝你們，我的朋友！」她說。他們一起開心的野餐。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${[40, 95, 150, 255, 315, 365].map((fx, k) => flower(fx, 262 + (k % 2) * 8, '#e0485a', 2.2)).join('')}
          ${duck(75, 268, 1.3)}${afLadybug(160, 266, 1.8)}${iFrog(325, 268, 1.4, { flip: true })}
          ${lBasket(245, 278, 1.3)}
          ${speech(120, 60, 190, 'Thank you, friends!')}`, { seed: 1807, sky: 'day' }),
      },
    ],
  },
);
