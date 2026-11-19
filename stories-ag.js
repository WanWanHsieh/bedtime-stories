// Daily stories batch ag (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ag to avoid clashing with other batches). Uses earlier batch helpers too.
// The gnat and the bull.
function agGnat(x, y, s = 1, { flip = false } = {}) {
  return wrap(x, y, s, flip, `<ellipse cx="-3" cy="-15" rx="11" ry="4.5" fill="#dff1ff" stroke="#9cc4e4" stroke-width=".8" opacity=".95" transform="rotate(-30 -3 -15)"/>
    <ellipse cx="-4" cy="-6" rx="10" ry="3.6" fill="#5a5148"/><circle cx="8" cy="-7" r="4.8" fill="#b4a590"/>
    <path d="M-4,-3 l-3,7 M1,-3 l0,7 M5,-3 l3,7" stroke="#5a5148" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M11,-10 q4,-4 8,-3" stroke="#5a5148" stroke-width="1" fill="none"/>
    ${eye(9.5, -8, false, 1.3)}`);
}
function agBull(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-34,-44 Q-46,-34 -42,-18" stroke="#4a3228" stroke-width="3.5" fill="none"/><circle cx="-42" cy="-16" r="4" fill="#4a3228"/>
    ${[-24, -12, 14, 26].map((lx) => `<rect x="${lx - 4}" y="-26" width="8" height="26" rx="3" fill="#6a4630"/>`).join('')}
    <ellipse cx="0" cy="-40" rx="38" ry="21" fill="#8a5a3a"/>
    <path d="M30,-58 Q22,-70 30,-80" stroke="#f3e6c4" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M44,-58 Q52,-70 44,-80" stroke="#f3e6c4" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="26" cy="-52" rx="7" ry="3.6" fill="#6a4630" transform="rotate(-25 26 -52)"/>
    <ellipse cx="38" cy="-46" rx="14" ry="15" fill="#8a5a3a"/>
    <ellipse cx="46" cy="-40" rx="9" ry="7" fill="#e8c4a0"/><circle cx="48" cy="-41" r="1.6" fill="${C.ink}"/><circle cx="43" cy="-40" r="1.6" fill="${C.ink}"/>
    ${eye(38, -50, shut, 2)}`);
}

// The donkey and the salt.
function agSack(x, y, s = 1, { wet = false } = {}) {
  return wrap(x, y, s, false, `<path d="M-16,0 Q-22,-16 -14,-30 Q-18,-34 -8,-38 L8,-38 Q18,-34 14,-30 Q22,-16 16,0 Z" fill="${wet ? '#d4d8e2' : '#fbfaf6'}" stroke="#c9c4b4" stroke-width="1.5"/>
    <path d="M-8,-38 q8,6 16,0" stroke="#a89a78" stroke-width="2.4" fill="none"/>
    <path d="M-8,-16 q8,4 16,0" stroke="#e4e0d2" stroke-width="2" fill="none"/>`);
}
function agSponge(x, y, s = 1, { wet = false } = {}) {
  const c = wet ? '#c9a63a' : '#f2d65a';
  const drips = wet ? '<path d="M-10,0 q0,8 0,12 M6,0 q0,10 0,14" stroke="#6fb3e8" stroke-width="3" stroke-linecap="round"/>' : '';
  return wrap(x, y, s, false, `${drips}<rect x="-18" y="-22" width="36" height="22" rx="7" fill="${c}"/>
    <circle cx="-8" cy="-14" r="3" fill="#b8962a"/><circle cx="6" cy="-8" r="2.6" fill="#b8962a"/><circle cx="9" cy="-16" r="2" fill="#b8962a"/><circle cx="-4" cy="-6" r="1.8" fill="#b8962a"/>`);
}
function agStreamBand(y0 = 224, h = 56) {
  return `<rect y="${y0}" width="400" height="${h}" fill="#4aa0d8"/><path d="M30,${y0 + 14} h34 M150,${y0 + 30} h40 M280,${y0 + 18} h36 M70,${y0 + 44} h30 M330,${y0 + 42} h32" stroke="#d9efff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
}
function agWaterOver(y0 = 250, h = 40) {
  return `<rect y="${y0}" width="400" height="${h}" fill="#4aa0d8" opacity=".6"/><path d="M0,${y0} Q20,${y0 - 4} 40,${y0} T80,${y0} T120,${y0} T160,${y0} T200,${y0} T240,${y0} T280,${y0} T320,${y0} T360,${y0} T400,${y0}" stroke="#d9efff" stroke-width="2" fill="none" opacity=".8"/>`;
}
function agMerchant(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#c9743a', legs: '#4a3a2a', hair: C.hairBlack, hat: 'cap', hatColor: '#8a5a36', ...o });
}
function agSplash(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-20,0 q-4,-18 -10,-22 M-8,0 q-2,-26 -2,-34 M6,0 q2,-24 6,-30 M20,0 q4,-16 12,-20" stroke="#d9efff" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="-30" cy="-26" r="3.4" fill="#d9efff"/><circle cx="-2" cy="-38" r="3.4" fill="#d9efff"/><circle cx="12" cy="-34" r="3" fill="#d9efff"/><circle cx="34" cy="-24" r="3.4" fill="#d9efff"/>`);
}

// The wren and the bear.
function agWren(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `<path d="M-8,-13 L-21,-30 L-14,-32 L-4,-18 Z" fill="#8a6038"/>
    <ellipse cx="0" cy="-12" rx="11" ry="9" fill="#a8774a"/><ellipse cx="3" cy="-9" rx="7" ry="5.5" fill="#f1dfc0"/>
    <path d="M-8,-12 Q0,-19 6,-11 Q-2,-6 -8,-12 Z" fill="#8a6038"/>
    <circle cx="8" cy="-21" r="7" fill="#a8774a"/><polygon points="14,-22 22,-20 14,-18" fill="#e9b04a"/>
    ${eye(10, -22, shut, 1.6)}<path d="M-3,-3 v3 M3,-3 v3" stroke="#7a5a3a" stroke-width="1.6"/>`);
}
function agHollowTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-24,0 Q-18,-60 -16,-112 H16 Q18,-60 24,0 Z" fill="#8a5a36"/>
    <path d="M-30,0 q8,-6 14,-14 M30,0 q-8,-6 -14,-14" stroke="#8a5a36" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-138" r="44" fill="#3e9a55"/><circle cx="-38" cy="-112" r="30" fill="#4aa052"/><circle cx="38" cy="-112" r="30" fill="#4aa052"/><circle cx="8" cy="-160" r="28" fill="#4aa052"/>
    <ellipse cx="0" cy="-62" rx="14" ry="18" fill="#3a2418"/>
    <path d="M16,-100 q22,-4 34,-14" stroke="#7a4a2a" stroke-width="5" fill="none" stroke-linecap="round"/>`);
}
function agChick(x, y, s = 1, { beak = true } = {}) {
  return wrap(x, y, s, false, `<circle cx="0" cy="-8" r="8.5" fill="#d9a85a"/><circle cx="-3.4" cy="-18" r="2.6" fill="#d9a85a"/><circle cx="1" cy="-18.4" r="2.6" fill="#d9a85a"/>
    ${beak ? '<path d="M-4,-6 L0,-1 L4,-6 Z" fill="#e9704a"/>' : '<path d="M-3,-5 h6" stroke="#e9704a" stroke-width="2.4" stroke-linecap="round"/>'}
    ${eye(-3.5, -9, false, 1.3)}${eye(3.5, -9, false, 1.3)}`);
}
function agBerries(x, y, s = 1) {
  return wrap(x, y, s, false, [[-14, -4], [0, -8], [14, -4], [-7, -15], [7, -15], [0, -22]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="7" fill="#d9304a"/><circle cx="${bx - 2}" cy="${by - 2}" r="1.8" fill="#fff" opacity=".6"/>`).join(''));
}

// The poor brother's turnip.
function agGoldBag(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-18,0 Q-26,-18 -14,-32 L14,-32 Q26,-18 18,0 Z" fill="#a8743f" stroke="#7a5230" stroke-width="1.6"/>
    <path d="M-12,-32 q12,8 24,0" stroke="#7a5230" stroke-width="3" fill="none"/>
    <circle cx="0" cy="-16" r="8" fill="#f2c14e" stroke="#c99a2a" stroke-width="1.4"/><path d="M0,-21 v10" stroke="#c99a2a" stroke-width="1.6"/>`);
}
function agBrother(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#6a9a5a', legs: '#6a4a32', hair: C.hairBrown, hat: 'cap', hatColor: '#c9a060', ...o });
}
function agRichBrother(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#7a3f9a', legs: '#3a2a50', hair: C.hairBlack, hat: 'hunter', hatColor: '#4a2a6a', ...o });
}
function agSoupPot(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-30,-6 Q-30,-40 0,-40 Q30,-40 30,-6 Q30,0 0,0 Q-30,0 -30,-6 Z" fill="#4a4a56"/>
    <ellipse cx="0" cy="-40" rx="30" ry="7" fill="#e9a65a"/><path d="M-34,-34 h-8 M34,-34 h8" stroke="#33333c" stroke-width="5" stroke-linecap="round"/>
    <path d="M-12,-50 q-6,-10 0,-18 q6,-8 0,-16 M8,-50 q-6,-10 0,-18 q6,-8 0,-16" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`);
}

// The happy family (snails).
function agSnail(x, y, s = 1, { flip = false, eyes = 'open', shell = '#c98a4a' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `<path d="M-30,0 H30 Q38,0 34,-9 Q30,-13 22,-13 L-22,-13 Q-34,-11 -30,0 Z" fill="#e6d2a8"/>
    <circle cx="26" cy="-17" r="10" fill="#e6d2a8"/>
    <path d="M22,-25 l-4,-13 M31,-25 l3,-13" stroke="#d6bf90" stroke-width="2.4" stroke-linecap="round"/><circle cx="17.6" cy="-39" r="2.6" fill="#d6bf90"/><circle cx="34.4" cy="-39" r="2.6" fill="#d6bf90"/>
    <circle cx="-6" cy="-26" r="21" fill="${shell}"/><circle cx="-6" cy="-26" r="14" fill="none" stroke="#a8683a" stroke-width="3"/><circle cx="-6" cy="-26" r="7" fill="none" stroke="#a8683a" stroke-width="3"/>
    ${eye(29, -18, shut, 1.7)}<path d="M26,-13 q4,3 8,0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>${cheek(22, -13)}`);
}
// A tall plant with one huge umbrella leaf on top.
function agLeafPlant(x, y, s = 1, color = '#4a9a4a') {
  return wrap(x, y, s, false, `<path d="M-3,0 Q0,-60 -2,-112 H3 Q2,-60 4,0 Z" fill="#5a8a3a"/>
    <path d="M-110,-108 Q-100,-136 0,-136 Q100,-136 112,-106 Q100,-96 0,-100 Q-90,-96 -110,-108 Z" fill="${color}"/>
    <path d="M0,-102 Q-4,-120 -2,-134 M0,-102 L-66,-112 M0,-102 L70,-110" stroke="#2f7a3a" stroke-width="2.4" fill="none" opacity=".7"/>
    <path d="M-20,0 Q-60,-30 -70,-70 Q-34,-50 -10,-30 Z" fill="${color}"/><path d="M20,0 Q62,-26 70,-64 Q36,-46 10,-28 Z" fill="${color}" opacity=".9"/>`);
}
function agRainbow(cx = 200, cy = 250, r = 170) {
  return ['#e8534a', '#f2a14e', '#f2dc5a', '#6cc46a', '#5aa6e8', '#8a6ad0'].map((c, k) => `<path d="M${cx - r + k * 9},${cy} A${r - k * 9},${r - k * 9} 0 0 1 ${cx + r - k * 9},${cy}" stroke="${c}" stroke-width="9" fill="none" opacity=".8"/>`).join('');
}
function agRose(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 V-26" stroke="#4a8a3a" stroke-width="3"/><ellipse cx="-7" cy="-12" rx="6" ry="3" fill="#4f9a4a" transform="rotate(-25 -7 -12)"/>
    <circle cx="0" cy="-30" r="10" fill="#e0485a"/><circle cx="0" cy="-30" r="6" fill="#c9304a"/><circle cx="0" cy="-30" r="2.6" fill="#e0485a"/>`);
}

STORIES.push(
  {
    id: 'gnat-and-bull',
    title: 'The Gnat and the Bull',
    zhTitle: '小蚊子和大公牛',
    category: 'aesop',
    release: '2027-02-04',
    senses: { like: '願意', while: '一會兒', as: '只要（as long as）', by: '經過' },
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}${flowers(1911, 272, 8)}
      ${agBull(160, 262, 1.7)}${agGnat(234, 142, 2.6)}`, { seed: 1911, sky: 'day' }),
    pages: [
      {
        en: 'A big brown bull stood in a green field. He ate grass slowly, one bite at a time.',
        zh: '一頭又大又壯的棕色公牛站在綠色的草地上。他慢慢的吃草，一口一口的吃。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1912, 272, 9)}
          ${agBull(200, 262, 1.8)}`, { seed: 1912, sky: 'day' }),
      },
      {
        en: 'A tiny gnat came buzzing by. "What a big, strong horn!" she said. "I will rest here for a while."',
        zh: '一隻小小的蚊子嗡嗡的飛過來。「好大好結實的牛角呀！」她說。「我要在這裡休息一下。」',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1913, 272, 8)}
          ${agBull(120, 262, 1.7)}${agGnat(235, 120, 2.6)}
          ${speech(200, 40, 190, 'What a big horn!')}`, { seed: 1913, sky: 'day' }),
      },
      {
        en: 'The gnat sat on the horn for a long time. The bull kept chewing. He did not even look up.',
        zh: '蚊子在牛角上坐了好久。公牛還是嚼著草，連頭都沒有抬。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1914, 272, 8)}
          ${agBull(180, 262, 1.8)}${agGnat(259, 126, 2.6)}`, { seed: 1914, sky: 'day' }),
      },
      {
        en: 'At last the gnat felt a little shy. "Mr. Bull," she buzzed, "am I too heavy? I can fly away if you like."',
        zh: '最後，蚊子有點不好意思了。「公牛先生，」她嗡嗡的說，「我是不是太重了？你要的話，我可以飛走喔。」',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1915, 272, 7)}
          ${agBull(150, 262, 1.7)}${agGnat(225, 136, 2.6)}
          ${speech(30, 30, 340, 'Am I too heavy, Mr. Bull?')}`, { seed: 1915, sky: 'day' }),
      },
      {
        en: 'The bull smiled kindly. "Little gnat, I did not even know you were there. Stay as long as you like."',
        zh: '公牛親切的笑了。「小蚊子，我根本不知道你在這裡。想坐多久都可以。」',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1916, 272, 7)}
          ${agBull(150, 262, 1.7)}${agGnat(225, 136, 2.6)}
          ${speech(150, 32, 235, 'I did not know you were here!')}`, { seed: 1916, sky: 'day' }),
      },
      {
        en: 'The gnat laughed. "I am so small that I am not heavy at all!" She waved goodbye and buzzed away to find a friend.',
        zh: '蚊子笑了起來。「原來我這麼小，一點都不重！」她揮揮手說再見，嗡嗡的飛去找朋友了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${agBull(80, 264, 1.2)}
          ${[250, 300, 350].map((fx, k) => flower(fx, 266 + (k % 2) * 8, '#f2b84e', 2)).join('')}
          ${afLadybug(310, 232, 1.5)}${agGnat(190, 170, 2.2)}
          ${speech(110, 70, 170, 'Not heavy at all!')}`, { seed: 1917, sky: 'day' }),
      },
    ],
  },
  {
    id: 'donkey-and-salt',
    title: 'The Donkey and the Salt',
    zhTitle: '驢子和鹽',
    category: 'aesop',
    release: '2027-02-05',
    senses: { light: '輕的', dear: '哎呀（Oh dear）', cried: '叫', one: '一；One day 是「有一天」' },
    minutes: 5,
    cover: scene(`
      ${ground(215, C.grassDay)}${agStreamBand(228, 52)}
      ${donkey(150, 268, 1.8)}${agWaterOver(246, 40)}${agSack(230, 262, 1.3, { wet: true })}`, { seed: 1921, sky: 'day' }),
    pages: [
      {
        en: 'A merchant had a little donkey. Every day, the donkey carried sacks of salt to the town.',
        zh: '商人有一隻小驢子。每天，驢子都載著一袋袋的鹽去城裡。',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,278 Q200,262 400,278" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${donkey(230, 272, 1.8)}${agSack(218, 197, 1.1)}${agSack(252, 197, 1.1)}
          ${agMerchant(110, 276, 1.2)}`, { seed: 1922, sky: 'day' }),
      },
      {
        en: 'One day, they came to a stream. The donkey stepped on a slippery stone. Splash! He sat down in the water.',
        zh: '有一天，他們來到一條小溪邊。驢子踩到一顆滑滑的石頭。撲通！他坐進了水裡。',
        art: scene(`
          ${ground(215, C.grassDay)}${agStreamBand(228, 52)}
          ${donkey(230, 286, 1.9)}${agSack(215, 204, 1.1)}${agSack(250, 204, 1.1)}${agWaterOver(250, 40)}${agSplash(150, 252, 1.2)}
          ${agMerchant(60, 236, 1.2)}`, { seed: 1923, sky: 'day' }),
      },
      {
        en: 'The salt melted in the water. When the donkey stood up, his sacks were light! "So light!" he said happily.',
        zh: '鹽在水裡慢慢化掉了。驢子站起來的時候，袋子變得好輕！「好輕喔！」他開心的說。',
        art: scene(`
          ${ground(215, C.grassDay)}${agStreamBand(228, 52)}
          ${donkey(210, 262, 1.9)}${agSack(200, 190, 0.8, { wet: true })}${agSack(228, 190, 0.8, { wet: true })}${agWaterOver(246, 40)}
          ${agMerchant(335, 240, 1.2, { flip: true })}
          ${speech(30, 90, 140, 'So light!')}`, { seed: 1924, sky: 'day' }),
      },
      {
        en: 'The next day, the donkey did it again. He slipped into the stream on purpose. But this time, the merchant had put soft sponges in the sacks.',
        zh: '第二天，驢子又這樣做了。他故意滑進小溪裡。可是這一次，商人在袋子裡裝的是軟軟的海綿。',
        art: scene(`
          ${ground(215, C.grassDay)}${agStreamBand(228, 52)}
          ${donkey(210, 282, 1.9)}${agSponge(198, 204, 1.2)}${agSponge(234, 204, 1.2)}${agWaterOver(250, 40)}
          ${agMerchant(335, 240, 1.2, { flip: true })}${agSponge(60, 262, 1.4)}`, { seed: 1925, sky: 'day' }),
      },
      {
        en: 'The sponges drank up the water and grew very heavy. The donkey could not stand up! "Oh dear!" he cried.',
        zh: '海綿把水喝得飽飽的，變得好重好重。驢子站不起來了！「哎呀！」他叫了起來。',
        art: scene(`
          ${ground(215, C.grassDay)}${agStreamBand(228, 52)}
          ${donkey(210, 286, 1.9)}${agSponge(196, 208, 1.5, { wet: true })}${agSponge(236, 208, 1.5, { wet: true })}${agWaterOver(252, 40)}
          ${agMerchant(340, 238, 1.2, { flip: true })}
          ${speech(30, 70, 120, 'Oh dear!')}`, { seed: 1926, sky: 'day' }),
      },
      {
        en: 'The merchant laughed and helped him up. "Next time, just tell me when you are tired," he said. They carried the sacks together, and the donkey felt much better.',
        zh: '商人笑著扶他站起來。「下次累了，直接告訴我就好，」他說。他們一起搬袋子，驢子覺得好多了。',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,278 Q200,262 400,278" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${donkey(250, 272, 1.8)}${agSack(250, 200, 1.1)}
          ${agMerchant(130, 276, 1.2)}${agSack(168, 262, 0.9)}
          ${speech(20, 50, 215, 'Tell me when you are tired.')}`, { seed: 1927, sky: 'day' }),
      },
    ],
  },
  {
    id: 'wren-and-bear',
    title: 'The Wren and the Bear',
    zhTitle: '鷦鷯和大熊',
    category: 'grimm',
    release: '2027-02-06',
    senses: { chicks: '雛鳥', clear: '清脆的', sweet: '甜美的', by: '經過；旁邊', one: '一；One day 是「有一天」' },
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${agHollowTree(280, 262, 1.5)}${agChick(266, 170, 1.4)}${agChick(294, 170, 1.4)}
      ${agWren(140, 262, 3)}`, { seed: 1931, sky: 'day' }),
    pages: [
      {
        en: 'Mother and Father Wren lived in a hole in a tree. Their little chicks sat in a cozy nest, and every morning they sang a tiny song.',
        zh: '鷦鷯爸爸和鷦鷯媽媽住在一個樹洞裡。小雛鳥們坐在暖暖的窩裡，每天早上都唱一首小小的歌。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(250, 272, 1.7)}${agChick(232, 156, 1.5)}${agChick(262, 156, 1.5)}${agChick(247, 166, 1.3)}
          ${agWren(150, 270, 2.6)}${agWren(55, 272, 2.2, { flip: true })}${hNotes([[110, 150, -10], [150, 120, 8], [330, 90, 10]])}`, { seed: 1932, sky: 'day' }),
      },
      {
        en: 'One day, a big bear came by. He peeked into the hole. "Ha! Such tiny birds," he laughed. "Too small to sing for anyone."',
        zh: '有一天，一隻大熊經過。他探頭往樹洞裡看。「哈！好小的鳥，」他笑著說。「小得沒辦法唱歌給大家聽。」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(300, 272, 1.7)}${agChick(282, 156, 1.5)}${agChick(314, 156, 1.5)}
          ${bear(190, 276, 1.55)}
          ${speech(20, 40, 215, 'Such tiny birds!')}`, { seed: 1933, sky: 'day' }),
      },
      {
        en: 'Father Wren was upset. He flew around the bear\'s head. "We are small, but our song is big!" he said. "Please say sorry to my chicks!"',
        zh: '鷦鷯爸爸很不開心。他在大熊的頭旁邊繞圈圈。「我們很小，可是我們的歌很大聲！」他說。「請你跟我的孩子們道歉！」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(330, 272, 1.5)}
          ${bear(120, 276, 1.55)}${agWren(250, 170, 2.6, { flip: true })}
          <path d="M175,170 q-8,-30 20,-40 q30,-6 40,22" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" fill="none" opacity=".8"/>
          ${speech(150, 24, 235, 'Please say sorry!')}`, { seed: 1934, sky: 'day' }),
      },
      {
        en: 'The bear stopped. The chicks began to sing. Their small voices were sweet and clear, like little bells.',
        zh: '大熊停了下來。小雛鳥們開始唱歌。他們小小的聲音又甜又清脆，像小鈴鐺一樣。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(290, 272, 1.7)}${agChick(272, 156, 1.5)}${agChick(304, 156, 1.5)}${agChick(288, 166, 1.3)}
          ${bear(130, 276, 1.55)}${agWren(215, 268, 2.2, { flip: true })}
          ${hNotes([[205, 110, -10], [240, 80, 8], [330, 60, -6], [160, 70, 10]])}`, { seed: 1935, sky: 'day' }),
      },
      {
        en: 'The bear sat down and listened. "I am sorry," he said softly. "Yours is the loveliest song I have heard."',
        zh: '大熊坐下來聽著。「對不起，」他輕輕的說，「這是我聽過最好聽的歌。」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(300, 272, 1.7)}${agChick(282, 156, 1.5)}${agChick(314, 156, 1.5)}
          ${bear(160, 280, 1.5)}${agWren(235, 270, 2.2, { flip: true })}${hNotes([[220, 130, 8], [250, 100, -8]])}
          ${speech(30, 40, 150, 'I am sorry.')}`, { seed: 1936, sky: 'day' }),
      },
      {
        en: 'The next morning, the bear came back with a basket of red berries. He left it by the tree and sat down to hear the song again.',
        zh: '第二天早上，大熊帶著一籃紅色的莓果又來了。他把籃子放在樹下，坐下來再聽一次歌。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agHollowTree(300, 272, 1.7)}${agChick(282, 156, 1.5)}${agChick(314, 156, 1.5)}
          ${bear(130, 280, 1.5)}${lBasket(225, 280, 1.3)}${agBerries(225, 252, 1.1)}${agWren(368, 274, 2, { flip: true })}${hNotes([[200, 110, 8], [235, 80, -8]])}`, { seed: 1937, sky: 'day' }),
      },
    ],
  },
  {
    id: 'poor-brother-turnip',
    title: 'The Poor Brother\'s Turnip',
    zhTitle: '窮弟弟的大蘿蔔',
    category: 'grimm',
    release: '2027-02-07',
    senses: { turnip: '蘿蔔', gold: '黃金；金幣', gets: '得到；換到', get: '得到', giant: '巨大的', took: '帶（去）', as: '和…一樣（as…as）', alone: '獨自' },
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${oTurnip(235, 205, 1.9)}${agBrother(110, 272, 1.4)}`, { seed: 1941, sky: 'day' }),
    pages: [
      {
        en: 'Two brothers lived near the same hill. The older brother was rich, but the younger brother had only a tiny field.',
        zh: '兩兄弟住在同一座山丘附近。哥哥很有錢，可是弟弟只有一小塊田。',
        art: scene(`
          <path d="M-10,300 V220 Q130,170 260,206 Q340,226 410,206 V300 Z" fill="#8fd16a"/>
          ${house(95, 236, 1.5)}${adHut(310, 262, 1.2)}
          ${agRichBrother(160, 276, 1.1)}${agBrother(240, 278, 1.1, { flip: true })}`, { seed: 1942, sky: 'day' }),
      },
      {
        en: 'The younger brother buried a turnip seed in the soil. The turnip grew bigger and bigger, until it was as big as a cart!',
        zh: '弟弟把一顆蘿蔔種子埋進土裡。蘿蔔一天比一天大，最後變得和推車一樣大！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(240, 205, 1.9)}${agBrother(110, 274, 1.3)}`, { seed: 1943, sky: 'day' }),
      },
      {
        en: 'It was too big to eat alone. "I will give it to the king," he said. A cow pulled the cart all the way to the castle.',
        zh: '一個人吃不完。「我要把它送給國王，」他說。一頭牛把推車一路拉到了城堡。',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,278 Q200,262 400,278" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${castle(340, 240, 0.9)}
          ${afCart(165, 270, 1.1, { pears: false })}${oTurnip(165, 232, 1.5)}${iCow(265, 272, 1.3)}
          ${agBrother(60, 276, 1.2)}`, { seed: 1944, sky: 'day' }),
      },
      {
        en: 'The king was so happy. "What a wonderful gift!" he said. He gave the farmer a bag of gold and a piece of land.',
        zh: '國王好開心。「多棒的禮物呀！」他說。他送給弟弟一袋金幣和一塊土地。',
        art: scene(`
          <rect width="400" height="300" fill="#7a6a8a"/><rect y="238" width="400" height="62" fill="#b8884a"/>
          <rect x="150" y="60" width="100" height="140" rx="50" fill="#9fd0f2"/>
          ${mKing(110, 262, 1.5)}${agBrother(290, 262, 1.5, { flip: true })}${agGoldBag(200, 266, 1.3)}
          ${speech(60, 24, 270, 'What a wonderful gift!')}`, { seed: 1945, sky: 'indoor' }),
      },
      {
        en: 'The rich brother heard about it. "If a turnip gets gold," he thought, "my fine horse will get even more!" He took his horse to the castle.',
        zh: '有錢的哥哥聽說了這件事。「一顆蘿蔔就換到金幣，」他想，「我的好馬一定換到更多！」他把馬牽到城堡。',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,278 Q200,262 400,278" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${castle(335, 240, 0.9)}
          ${agRichBrother(110, 276, 1.4)}${iHorse(210, 274, 1.3)}
          ${speech(30, 40, 230, 'My horse gets more!')}`, { seed: 1946, sky: 'day' }),
      },
      {
        en: 'The king smiled. "Thank you! Here is the best thing in my castle," he said, and gave him the giant turnip.',
        zh: '國王笑了笑。「謝謝你！這是我城堡裡最好的東西，」他說，然後把大蘿蔔送給了他。',
        art: scene(`
          <rect width="400" height="300" fill="#7a6a8a"/><rect y="238" width="400" height="62" fill="#b8884a"/>
          <rect x="150" y="60" width="100" height="140" rx="50" fill="#9fd0f2"/>
          ${mKing(90, 262, 1.5)}${oTurnip(210, 232, 1.4)}${agRichBrother(320, 262, 1.5, { flip: true })}
          ${speech(30, 24, 330, 'Here is the best thing!')}`, { seed: 1947, sky: 'indoor' }),
      },
      {
        en: 'The rich brother laughed out loud. He carried the turnip home, and the two brothers cooked a big soup together.',
        zh: '有錢的哥哥哈哈大笑。他把大蘿蔔帶回家，兄弟倆一起煮了一大鍋湯。',
        art: scene(`
          <rect width="400" height="300" fill="#8a6a4a"/><rect y="238" width="400" height="62" fill="#a8743f"/>
          <rect x="150" y="50" width="100" height="110" rx="6" fill="#ffe9a0"/><path d="M200,50 V160 M150,105 H250" stroke="#8a5a36" stroke-width="4"/>
          ${agSoupPot(200, 266, 1.7)}${agRichBrother(100, 264, 1.4)}${agBrother(300, 264, 1.4, { flip: true })}`, { seed: 1948, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'happy-family',
    title: 'The Happy Family',
    zhTitle: '快樂的一家',
    category: 'andersen',
    release: '2027-02-08',
    senses: { giant: '巨大的', place: '地方', fall: '落下', one: '一', pulled: '縮回去', gone: '去（go 的過去分詞）' },
    minutes: 5,
    cover: scene(`
      ${ground(250, C.grassDay)}
      ${agLeafPlant(130, 272, 1.2)}${agLeafPlant(300, 276, 0.95, '#5aaa4a')}
      ${agSnail(210, 270, 1.4)}${agRainbow(200, 190, 130)}`, { seed: 1951, sky: 'day' }),
    pages: [
      {
        en: 'Under the giant green leaves lived two old snails. They had a little snail child, and they loved her very much.',
        zh: '在大大的綠葉下面，住著兩隻老蝸牛。他們有一個蝸牛小寶貝，非常非常疼愛她。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agLeafPlant(200, 272, 1.45)}
          ${agSnail(130, 270, 1.3)}${agSnail(215, 272, 1.3, { shell: '#b87a3a' })}${agSnail(285, 270, 0.85, { flip: true, shell: '#e0a24a' })}`, { seed: 1952, sky: 'day' }),
      },
      {
        en: 'The leaves were so tall that, to the snails, they looked like a whole forest. "This is the best place in the world," said Papa Snail.',
        zh: '葉子又高又大，在蝸牛眼裡，就像一整座森林。「這裡是全世界最棒的地方，」蝸牛爸爸說。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agLeafPlant(70, 276, 1.3)}${agLeafPlant(210, 280, 1.5, '#5aaa4a')}${agLeafPlant(345, 276, 1.2)}
          ${agSnail(150, 272, 1.3)}
          ${speech(70, 20, 270, 'This is the best place!')}`, { seed: 1953, sky: 'day' }),
      },
      {
        en: 'But the little snail asked, "What is outside the leaves?" "Maybe a big house," said Mama. "Maybe a garden. We have never gone so far."',
        zh: '可是小蝸牛問：「葉子的外面有什麼呢？」「也許有一棟大房子，」媽媽說，「也許有花園。我們從來沒有走那麼遠。」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agLeafPlant(200, 276, 1.45)}
          ${agSnail(110, 272, 0.85, { shell: '#e0a24a' })}${agSnail(230, 272, 1.3, { shell: '#b87a3a' })}
          ${speech(20, 24, 360, 'What is outside the leaves?')}`, { seed: 1954, sky: 'day' }),
      },
      {
        en: 'Just then, rain began to fall, pat, pat, pat. The snails pulled their heads in and hid under the big leaf. Not one drop touched them.',
        zh: '這時候，開始下雨了，滴答、滴答。蝸牛們縮進殼裡，躲在大葉子下面。一滴雨也沒有淋到他們。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${agLeafPlant(200, 276, 1.45)}
          ${agSnail(130, 272, 1.2, { eyes: 'closed' })}${agSnail(215, 274, 1.2, { eyes: 'closed', shell: '#b87a3a' })}${agSnail(285, 272, 0.8, { flip: true, eyes: 'closed', shell: '#e0a24a' })}
          ${dRain(1955, 40)}`, { seed: 1955, sky: 'dusk' }),
      },
      {
        en: 'When the rain stopped, the little snail slowly climbed to the top of the leaf. The garden shone with water drops, and a rainbow hung over the roses.',
        zh: '雨停以後，小蝸牛慢慢爬到葉子的最上面。花園被水珠照得亮晶晶的，一道彩虹掛在玫瑰花的上方。',
        art: scene(`
          ${ground(250, C.grassDay)}${agRainbow(240, 250, 160)}
          ${agRose(40, 276, 1.4)}${agRose(95, 280, 1.2)}${agRose(350, 278, 1.4)}${agRose(390, 270, 1.1)}
          ${agLeafPlant(200, 276, 1.45)}${agSnail(210, 100, 0.8, { shell: '#e0a24a' })}`, { seed: 1956, sky: 'day' }),
      },
      {
        en: '"It is so beautiful!" she said. Then she looked down at her parents. "But home is wherever you are."',
        zh: '「好漂亮喔！」她說。然後她低頭看著爸爸媽媽。「可是，有你們的地方，才是我的家。」',
        art: scene(`
          ${ground(250, C.grassDay)}${agRainbow(250, 250, 150)}
          ${agRose(360, 278, 1.4)}${agRose(100, 280, 1.2)}
          ${agLeafPlant(250, 276, 1.45)}${agSnail(260, 100, 0.8, { shell: '#e0a24a' })}
          ${agSnail(60, 274, 1.1)}${agSnail(140, 276, 1.1, { shell: '#b87a3a' })}
          ${speech(90, 20, 250, 'Home is where you are.')}`, { seed: 1957, sky: 'day' }),
      },
      {
        en: 'Papa and Mama climbed up, slowly, slowly. The happy family watched the rainbow together until it faded.',
        zh: '爸爸和媽媽一步一步慢慢爬上來。快樂的一家人一起看著彩虹，直到它慢慢消失。',
        art: scene(`
          ${ground(250, C.grassDay)}${agRainbow(200, 250, 170)}
          ${agLeafPlant(200, 276, 1.45)}
          ${agSnail(150, 104, 1.0, { shell: '#c98a4a' })}${agSnail(212, 100, 1.0, { shell: '#b87a3a' })}${agSnail(262, 106, 0.7, { shell: '#e0a24a' })}`, { seed: 1958, sky: 'day' }),
      },
    ],
  },
);
