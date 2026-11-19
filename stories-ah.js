// Daily stories batch ah (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ah to avoid clashing with other batches). Uses earlier batch helpers too.
// The badger and the kettle.
function ahBadger(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `<path d="M-14,-14 Q-40,-14 -34,-34 Q-24,-34 -14,-24 Z" fill="#6a4a32"/><path d="M-30,-30 l6,6 M-24,-24 l6,6" stroke="#4a3426" stroke-width="3"/>
    <rect x="-13" y="-12" width="9" height="12" rx="3.5" fill="#4a3426"/><rect x="6" y="-12" width="9" height="12" rx="3.5" fill="#4a3426"/>
    <ellipse cx="0" cy="-26" rx="22" ry="20" fill="#9a7650"/><ellipse cx="3" cy="-22" rx="14" ry="14" fill="#e6d2ac"/>
    <circle cx="-8" cy="-52" r="6" fill="#4a3426"/><circle cx="16" cy="-52" r="6" fill="#4a3426"/>
    <ellipse cx="4" cy="-41" rx="17" ry="14" fill="#9a7650"/>
    <ellipse cx="-3" cy="-44" rx="6.4" ry="4.6" fill="#4a3426" transform="rotate(-20 -3 -44)"/><ellipse cx="11" cy="-44" rx="6.4" ry="4.6" fill="#4a3426" transform="rotate(20 11 -44)"/>
    <ellipse cx="5" cy="-35" rx="7.5" ry="5.4" fill="#e6d2ac"/><ellipse cx="6" cy="-37" rx="2.6" ry="1.9" fill="${C.ink}"/>
    ${eye(-3, -44, shut, 1.9, '#fff')}${eye(11, -44, shut, 1.9, '#fff')}`);
}
function ahKettle(x, y, s = 1, { legs = false, face = true, hot = false, flip = false } = {}) {
  const lg = legs
    ? `<path d="M-30,-18 Q-46,-18 -42,-34 Q-36,-34 -30,-28" fill="#8a6038"/><path d="M-42,-34 l-4,-6" stroke="#4a3426" stroke-width="3"/>
       <rect x="-18" y="-10" width="8" height="10" rx="3.5" fill="#6a4a32"/><rect x="10" y="-10" width="8" height="10" rx="3.5" fill="#6a4a32"/>`
    : '';
  const steam = hot
    ? '<path d="M-6,-62 q-6,-8 0,-14 q6,-6 0,-12 M8,-62 q-6,-8 0,-14 q6,-6 0,-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'
    : '';
  return wrap(x, y, s, flip, `${lg}
    <path d="M-26,-26 Q-26,-6 0,-6 Q26,-6 26,-26 Q26,-46 0,-46 Q-26,-46 -26,-26 Z" fill="#3c3c48"/>
    <path d="M24,-30 Q40,-34 44,-50 L37,-50 Q34,-40 22,-37 Z" fill="#3c3c48"/>
    <ellipse cx="0" cy="-46" rx="15" ry="5" fill="#2a2a34"/>
    <path d="M-16,-46 Q0,-76 16,-46" stroke="#2a2a34" stroke-width="4" fill="none"/>
    <path d="M-18,-33 q2,-8 8,-10" stroke="#8a8a9a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    ${face ? `${eye(-8, -26, false, 2.4, '#fff')}${eye(8, -26, false, 2.4, '#fff')}<path d="M-5,-17 q5,5 10,0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>` : ''}${steam}`);
}
function ahPoof(x, y, s = 1) {
  return wrap(x, y, s, false, [[-22, -12, 14], [0, -22, 18], [22, -12, 14], [-8, -6, 12], [12, -4, 12]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" opacity=".85"/>`).join(''));
}
function ahNet(x, y, rx, ry) {
  let out = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#c9a060" stroke-width="3"/>`;
  for (let k = -3; k <= 3; k++) {
    const dx = (k / 3.6) * rx;
    const hh = ry * Math.sqrt(1 - (dx / rx) ** 2);
    out += `<path d="M${(x + dx).toFixed(1)},${(y - hh).toFixed(1)} V${(y + hh).toFixed(1)}" stroke="#c9a060" stroke-width="2"/>`;
    const dy = (k / 3.6) * ry;
    const hw = rx * Math.sqrt(1 - (dy / ry) ** 2);
    out += `<path d="M${(x - hw).toFixed(1)},${(y + dy).toFixed(1)} H${(x + hw).toFixed(1)}" stroke="#c9a060" stroke-width="2"/>`;
  }
  return out;
}
function ahStove(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-34" y="-44" width="68" height="44" rx="4" fill="#6a5a52"/><rect x="-22" y="-32" width="44" height="24" rx="5" fill="#2a2018"/>
    <path d="M-12,-8 Q-16,-20 -6,-26 Q-6,-16 0,-18 Q-2,-24 6,-30 Q10,-18 12,-8 Z" fill="#f2893a"/><path d="M-4,-8 Q-6,-16 0,-20 Q4,-14 4,-8 Z" fill="#ffd45a"/>`);
}
function ahMonk(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#d98a3a', legs: '#a8662a', hairStyle: 'bald', ...o });
}
function ahRope() {
  return `<rect x="26" y="138" width="9" height="140" rx="3" fill="#8a5a36"/><rect x="365" y="138" width="9" height="140" rx="3" fill="#8a5a36"/>
    <path d="M32,146 Q200,170 368,146" stroke="#f1e2b0" stroke-width="4" fill="none"/>`;
}
function ahDrum(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-18" y="-30" width="36" height="30" fill="#d9473f"/><ellipse cx="0" cy="-30" rx="18" ry="6" fill="#f1e2b0"/><ellipse cx="0" cy="0" rx="18" ry="6" fill="#b83a34"/>
    <path d="M-14,-28 L-6,-2 L2,-28 L10,-2 L16,-28" stroke="#f1e2b0" stroke-width="1.6" fill="none"/>`);
}
function ahCoin(x, y, s = 1) {
  return wrap(x, y, s, false, '<circle cx="0" cy="0" r="7" fill="#f2c14e" stroke="#c99a2a" stroke-width="1.6"/><path d="M0,-3.4 v6.8" stroke="#c99a2a" stroke-width="1.6"/>');
}

// The kind man and the swallow.
function ahGourd(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,-52 q2,-8 8,-8" stroke="#6a8a3a" stroke-width="3" fill="none"/>
    <ellipse cx="0" cy="-20" rx="24" ry="20" fill="#e8c860" stroke="#c9a640" stroke-width="1.6"/><ellipse cx="0" cy="-46" rx="14" ry="12" fill="#e8c860" stroke="#c9a640" stroke-width="1.6"/>
    <ellipse cx="-8" cy="-24" rx="5" ry="9" fill="#fff" opacity=".3"/>`);
}
function ahOpenGourd(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-36,-2 Q-36,-26 -8,-26 L-8,-2 Z" fill="#e8c860" stroke="#c9a640" stroke-width="1.6"/><path d="M36,-2 Q36,-26 8,-26 L8,-2 Z" fill="#e8c860" stroke="#c9a640" stroke-width="1.6"/>
    <path d="M-8,-26 Q0,-52 8,-26 Z" fill="#f4f0e6"/><circle cx="-2" cy="-36" r="3" fill="#fff"/>
    <path d="M-6,-8 Q-26,-20 -18,-36 Q-6,-30 0,-20 Z" fill="#d9304a"/><path d="M6,-8 Q26,-20 18,-36 Q6,-30 0,-20 Z" fill="#e8754a"/>
    ${[[-16, -50], [0, -62], [16, -50]].map(([a, b]) => ahCoin(a, b + 10, 0.65)).join('')}`);
}
function ahVine(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 Q-14,-40 6,-70 Q26,-100 -4,-130 Q-26,-150 -6,-170" stroke="#4a8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[-12, -30, -30], [14, -80, 30], [-14, -120, -20], [8, -150, 20]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="5.5" fill="#6dbb4a" transform="rotate(${r} ${a} ${b})"/>`).join('')}`);
}
function ahBandage(x, y, s = 1) {
  return wrap(x, y, s, false, '<rect x="-6" y="-7" width="12" height="5" rx="2" fill="#fff"/><path d="M-3,-7 v5 M2,-7 v5" stroke="#d9473f" stroke-width="1.2"/>');
}

// Why the turtle has lines on his shell.
function ahBird(x, y, s = 1, { flip = false, color = '#e8743b', wing = 'up' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-14,-6 L-28,-12 L-22,-1 Z" fill="#c9561f"/>
    ${wing === 'up' ? `<path d="M-6,-10 Q-16,-38 8,-34 Q8,-22 6,-10 Z" fill="#f2a14e"/>` : `<path d="M-8,-8 Q-2,4 14,2 Q8,-6 -2,-10 Z" fill="#f2a14e"/>`}
    <ellipse cx="0" cy="-8" rx="14" ry="8" fill="${color}"/><circle cx="12" cy="-13" r="6.6" fill="${color}"/>
    <polygon points="17,-14 25,-11 17,-10" fill="#f4c94a"/>${eye(13, -14, false, 1.6)}`);
}
function ahHay(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-64,0 Q-58,-36 0,-44 Q58,-36 64,0 Z" fill="#e6c66a"/>
    <path d="M-40,-14 l22,-12 M-10,-24 l20,-10 M20,-14 l24,-14 M-30,-4 l18,-8 M30,-4 l16,-6" stroke="#c9a640" stroke-width="2.4" stroke-linecap="round"/>`);
}
// Dark lines on the turtle's shell (the cracks); the turtle is drawn at the same x, y, s.
function ahCracks(x, y, s = 1, { flip = false, color = '#2f4a30' } = {}) {
  return wrap(x, y, s, flip, `<path d="M0,-38 L-4,-28 L4,-20 L-3,-10 M-4,-28 L-16,-24 M4,-20 L16,-18" stroke="${color}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
}

// Hedgehog's leaf bed.
function ahLeaf(x, y, s = 1, rot = 0, color = '#e8873a') {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 Q12,-14 0,-32 Q-12,-14 0,0 Z" fill="${color}"/><path d="M0,0 V-24" stroke="#00000033" stroke-width="1.4"/></g>`;
}
function ahLeafPile(x, y, s = 1, seed = 5, big = 1) {
  const r = rng(seed);
  const cols = ['#e8873a', '#d9473f', '#f2c14e', '#c9743a', '#e8a83a'];
  let out = `<path d="M${-64 * big},0 Q${-54 * big},${-34 * big} 0,${-42 * big} Q${54 * big},${-34 * big} ${64 * big},0 Z" fill="#d9873a"/>`;
  for (let i = 0; i < 16; i++) {
    out += ahLeaf((r() - 0.5) * 110 * big, -4 - r() * 34 * big, 0.8, r() * 360, cols[i % cols.length]);
  }
  return wrap(x, y, s, false, out);
}
function ahZ(x, y, size = 18) {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" font-family="Andika, sans-serif" fill="#fff" opacity=".85">z</text>`;
}

// Bear and Bunny's kite.
function ahKite(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,34 q-12,12 0,22 q12,12 0,22 q-12,10 0,18" stroke="#f2c14e" stroke-width="2.4" fill="none"/>
    <polygon points="-6,48 -14,44 -14,54" fill="#5aa6e8"/><polygon points="6,70 14,66 14,76" fill="#6cc46a"/>
    <polygon points="0,-34 24,0 0,34 -24,0" fill="#e0485a"/><path d="M0,-34 V34 M-24,0 H24" stroke="#fff" stroke-width="2.2" opacity=".75"/>`);
}
function ahHill() {
  return '<path d="M-10,300 V222 Q110,150 240,196 Q330,224 410,200 V300 Z" fill="#8fd16a"/><path d="M-10,300 V262 Q150,236 410,268 V300 Z" fill="#7cc45a"/>';
}

STORIES.push(
  {
    id: 'badger-and-kettle',
    title: 'The Badger and the Kettle',
    zhTitle: '狸貓和茶壺',
    category: 'folk',
    release: '2027-02-09',
    senses: { thing: '小東西（poor thing 可憐的小傢伙）', set: '放（set free 是放走）', turn: '變成', show: '表演', took: '帶（去）', played: '打（鼓）', tossed: '丟', cried: '叫', stayed: '留下', poor: '可憐的', one: '一；One day 是「有一天」' },
    minutes: 6,
    cover: scene(`
      ${ground(248, C.grassDay)}
      ${ahKettle(150, 266, 2.3, { legs: true, hot: true })}${ahBadger(285, 270, 1.7, { flip: true })}`, { seed: 1961, sky: 'day' }),
    pages: [
      {
        en: 'One day, an old man found a little badger caught in a net. "Poor thing," he said, and he gently set the badger free.',
        zh: '有一天，一位老爺爺看見一隻小狸貓被網子纏住了。「好可憐，」他說，然後輕輕的把狸貓放了出來。',
        art: scene(`
          ${ground(248, C.grassDay)}${tree(60, 250, 1.5, C.treeDay)}
          ${ahBadger(240, 266, 1.7)}${ahNet(236, 232, 46, 38)}
          ${uOldMan(130, 272, 1.4)}`, { seed: 1962, sky: 'day' }),
      },
      {
        en: 'That night, there was a knock on the door. It was the badger! "Thank you, Grandpa," he said. "I will turn into a kettle. Sell me, and you will have money."',
        zh: '那天晚上，有人敲門。是小狸貓！「謝謝你，爺爺，」他說。「我會變成一個茶壺，你把我賣掉，就有錢了。」',
        art: scene(`
          <rect width="400" height="300" fill="#8a6a4a"/><rect y="238" width="400" height="62" fill="#a8743f"/>
          <rect x="160" y="50" width="90" height="100" rx="5" fill="#2e3f73"/><circle cx="205" cy="80" r="14" fill="#ffe9a0"/><path d="M205,50 V150 M160,100 H250" stroke="#8a5a36" stroke-width="4"/>
          ${uOldMan(110, 262, 1.5)}${ahBadger(285, 266, 1.6, { flip: true })}
          ${speech(140, 112, 235, 'I will turn into a kettle.')}`, { seed: 1963, sky: 'indoor' }),
      },
      {
        en: 'Poof! A shiny black kettle sat on the floor. The old man took it to the town, and a kind monk bought it for his temple.',
        zh: '噗！地上出現了一個黑亮亮的茶壺。老爺爺把它帶到城裡，一位好心的和尚把它買回廟裡。',
        art: scene(`
          ${ground(248, C.grassDay)}<path d="M0,282 Q200,266 400,282" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${ahPoof(110, 268, 1.1)}${ahKettle(110, 270, 1.5, { face: false })}
          ${uOldMan(210, 272, 1.3)}${ahMonk(310, 272, 1.3, { flip: true })}${jSparkle(80, 190, 1)}`, { seed: 1964, sky: 'day' }),
      },
      {
        en: 'The monk put the kettle on the stove. "Ouch, it is hot!" cried the kettle. Out came a tail and four little legs, and away it ran!',
        zh: '和尚把茶壺放在爐子上。「哎喲，好燙！」茶壺叫了起來。茶壺伸出了尾巴和四隻小腳，一溜煙跑掉了！',
        art: scene(`
          <rect width="400" height="300" fill="#8a6a4a"/><rect y="238" width="400" height="62" fill="#a8743f"/>
          <rect x="250" y="50" width="100" height="100" rx="5" fill="#9fd0f2"/><path d="M300,50 V150 M250,100 H350" stroke="#8a5a36" stroke-width="4"/>
          ${ahStove(120, 262, 1.5)}${ahKettle(115, 199, 1.1, { hot: true })}
          ${ahMonk(300, 266, 1.4, { flip: true, arms: 'up' })}
          ${speech(150, 24, 130, 'Ouch, hot!')}`, { seed: 1965, sky: 'indoor' }),
      },
      {
        en: 'The kettle ran all the way back to the old man\'s house. "Grandpa, I am a badger and a kettle! Let us put on a show!"',
        zh: '茶壺一路跑回老爺爺的家。「爺爺，我又是狸貓又是茶壺！我們來表演吧！」',
        art: scene(`
          ${ground(248, C.grassDay)}<path d="M0,282 Q200,266 400,282" stroke="#d9c08a" stroke-width="18" fill="none"/>
          ${adHut(320, 262, 1.4)}${uOldMan(255, 274, 1.2, { flip: true })}
          ${ahKettle(130, 272, 1.7, { legs: true, flip: false })}
          ${speech(30, 40, 250, 'Let us put on a show!')}`, { seed: 1966, sky: 'day' }),
      },
      {
        en: 'In the town square, the kettle walked on a rope while the old man played a drum. Everyone clapped and tossed coins.',
        zh: '在城裡的廣場上，茶壺在繩子上走路，老爺爺打著鼓。大家都拍手，還丟下了好多錢。',
        art: scene(`
          ${ground(250, '#d9c08a')}${house(40, 232, 0.8)}${house(360, 232, 0.8)}${ahRope()}
          ${ahKettle(200, 164, 1.1, { legs: true })}
          ${ahDrum(300, 276, 1.3)}${uOldMan(85, 278, 1.3)}
          ${person(180, 284, 0.9, { arms: 'up', top: '#e8754a' })}${person(240, 286, 0.9, { arms: 'up', hairStyle: 'braids', top: '#6aa6d9' })}
          ${ahCoin(120, 200, 1.2)}${ahCoin(150, 232, 1.2)}${ahCoin(270, 210, 1.2)}${ahCoin(320, 236, 1.2)}`, { seed: 1967, sky: 'day' }),
      },
      {
        en: 'Soon the old man had enough money for his whole life. The badger stayed with him, and they drank tea together every evening.',
        zh: '不久，老爺爺的錢夠他過一輩子了。狸貓留下來陪他，每天傍晚，他們一起喝茶。',
        art: scene(`
          <rect width="400" height="300" fill="#8a6a4a"/><rect y="238" width="400" height="62" fill="#a8743f"/>
          <rect x="150" y="50" width="100" height="100" rx="5" fill="#f2893a"/><path d="M200,50 V150 M150,100 H250" stroke="#8a5a36" stroke-width="4"/>
          ${uOldMan(105, 264, 1.5)}${ahBadger(290, 268, 1.6, { flip: true })}
          ${teacup(172, 276, 0.8)}${teacup(228, 276, 0.8)}`, { seed: 1968, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'kind-man-and-swallow',
    title: 'The Kind Man and the Swallow',
    zhTitle: '好心人和小燕子',
    category: 'folk',
    release: '2027-02-10',
    senses: { rice: '米', ground: '地面', hurt: '受傷', turned: '變成（turn 的過去式）', called: '大聲叫', dropped: '丟下', as: '和…一樣（as…as）', by: '在…旁邊', cut: '切開', one: '一；One day 是「有一天」' },
    minutes: 6,
    cover: scene(`
      ${ground(248, C.grassDay)}${adHut(110, 262, 1.5)}
      ${ahVine(165, 270, 0.9)}${ahGourd(255, 268, 1.7)}${ahGourd(325, 270, 1.4)}
      ${hSwallow(200, 120, 2, { wing: 'up' })}`, { seed: 1971, sky: 'day' }),
    pages: [
      {
        en: 'A kind man had a small house and many children. One spring day, he found a baby swallow on the ground. Its little leg was hurt.',
        zh: '一位善良的農夫住在小房子裡，有很多孩子。春天的一天，他在地上發現一隻小燕子。牠的小腳受傷了。',
        art: scene(`
          ${ground(248, C.grassDay)}${adHut(310, 262, 1.3)}
          ${agBrother(130, 274, 1.5)}${hSwallow(240, 276, 2, { eyes: 'open' })}
          ${flower(60, 276, '#f2b84e', 1.6)}${flower(360, 282, '#e0485a', 1.4)}`, { seed: 1972, sky: 'day' }),
      },
      {
        en: 'He gently wrapped its leg with a soft cloth, and fed it every day. Soon the swallow could stand and flap its wings.',
        zh: '他用一塊軟軟的布，輕輕的包住牠的小腳，每天餵牠吃東西。不久，小燕子就能站起來，拍拍翅膀了。',
        art: scene(`
          ${ground(248, C.grassDay)}${adHut(70, 262, 1.2)}
          ${agBrother(200, 276, 1.5)}${hSwallow(300, 276, 2.2, { wing: 'up' })}${ahBandage(293, 276, 2.2)}`, { seed: 1973, sky: 'day' }),
      },
      {
        en: 'When the leaves turned red, the swallow flew away to the south. "Come back to see us!" called the man. He waved until it was a tiny dot in the sky.',
        zh: '樹葉變紅的時候，小燕子飛向南方。「記得回來看我們喔！」他大聲說。他一直揮手，直到牠變成天空中的一個小點。',
        art: scene(`
          ${ground(250, C.grassDay)}${fAutumnTree(70, 262, 1.3)}
          ${agBrother(240, 278, 1.5, { arms: 'up' })}${hSwallow(330, 92, 1.3, { wing: 'up' })}
          ${ahLeaf(150, 130, 0.7, 30)}${ahLeaf(190, 190, 0.7, -40, '#d9473f')}${ahLeaf(120, 230, 0.7, 70, '#f2c14e')}`, { seed: 1974, sky: 'dusk' }),
      },
      {
        en: 'The next spring, the swallow came back with a seed in its beak. It dropped the seed by the man\'s house. "A gift for you," it seemed to say.',
        zh: '第二年春天，小燕子回來了，嘴裡叼著一顆種子。牠把種子丟在他的房子旁邊，好像在說：「這是送給你的禮物。」',
        art: scene(`
          ${ground(248, C.grassDay)}${adHut(110, 262, 1.4)}
          ${[[40, 278], [190, 282], [360, 276]].map(([fx, fy]) => flower(fx, fy, '#f2b84e', 1.6)).join('')}
          ${hSwallow(260, 150, 2, { wing: 'up' })}<ellipse cx="236" cy="186" rx="4" ry="6" fill="#4a3426"/><ellipse cx="206" cy="240" rx="5" ry="7" fill="#4a3426"/>
          ${speech(40, 40, 160, 'A gift for you!')}`, { seed: 1975, sky: 'day' }),
      },
      {
        en: 'The seed sprouted into a vine, and big round gourds hung from it. They were as big as drums!',
        zh: '種子發芽了，變成一條藤蔓，上面掛著又大又圓的葫蘆。葫蘆大得像鼓一樣！',
        art: scene(`
          ${ground(248, C.grassDay)}${adHut(130, 262, 1.5)}
          ${ahVine(205, 272, 0.95)}${ahGourd(260, 270, 1.6)}${ahGourd(325, 272, 1.9)}${ahGourd(220, 272, 1.1)}
          ${agBrother(60, 276, 1.2, { arms: 'up' })}`, { seed: 1976, sky: 'day' }),
      },
      {
        en: 'The man and his children cut open a gourd. Out poured rice, golden coins, and bright silk! "The swallow thanked us!" they cheered.',
        zh: '農夫和孩子們把一顆葫蘆剖開。裡面流出白白的米、金黃色的錢幣，還有亮亮的絲綢！「燕子在謝謝我們！」大家歡呼。',
        art: scene(`
          ${ground(248, C.grassDay)}
          ${ahOpenGourd(200, 272, 2.6)}
          ${agBrother(70, 276, 1.4, { arms: 'up' })}${person(330, 280, 1.1, { arms: 'up', top: '#e8754a' })}${person(285, 284, 0.9, { arms: 'up', hairStyle: 'braids', top: '#6aa6d9' })}
          ${speech(80, 28, 240, 'The swallow thanked us!')}`, { seed: 1977, sky: 'day' }),
      },
      {
        en: 'The man shared the rice with all his neighbors, and no one in the village was hungry. Every spring, the swallows came back to sing on his roof.',
        zh: '農夫把米分給所有的鄰居，村子裡沒有人再挨餓。每年春天，燕子都回來，在他的屋頂上唱歌。',
        art: scene(`
          ${ground(248, C.grassDay)}${adHut(120, 262, 1.7)}
          ${hSwallow(78, 168, 1.3, { wing: 'rest' })}${hSwallow(120, 126, 1.3, { flip: true })}${hSwallow(164, 168, 1.3, { flip: true })}${hNotes([[60, 100, -10], [120, 76, 8], [180, 100, 6]])}
          ${agBrother(260, 278, 1.4)}${agSack(300, 280, 1.2)}${person(345, 280, 1.2, { top: '#7aa6d9', hairStyle: 'bun', hair: C.hairGray })}`, { seed: 1978, sky: 'day' }),
      },
    ],
  },
  {
    id: 'turtle-shell-lines',
    title: 'The Turtle Who Flew',
    zhTitle: '會飛的小烏龜',
    category: 'folk',
    release: '2027-02-11',
    senses: { shut: '閉上', broke: '碎成（break 的過去式）', still: '還是；仍然', by: '在…旁邊' },
    minutes: 6,
    cover: scene(`
      ${ground(248, C.grassDay)}
      ${turtle(200, 266, 2.6)}${ahCracks(200, 266, 2.6)}
      ${ahBird(80, 90, 2, { color: '#e8743b' })}${ahBird(330, 70, 2, { flip: true, color: '#5aa6e8' })}`, { seed: 1981, sky: 'day' }),
    pages: [
      {
        en: 'Little Turtle lived by a river. Every day he watched the birds fly high in the sky. "I wish I could fly too," he sighed.',
        zh: '小烏龜住在河邊。每天他都看著鳥兒在高高的天空中飛翔。「真希望我也能飛，」他嘆了口氣。',
        art: scene(`
          ${ground(215, C.grassDay)}${agStreamBand(232, 48)}
          ${turtle(120, 226, 1.9)}
          ${ahBird(250, 80, 1.8, { color: '#e8743b' })}${ahBird(330, 130, 1.5, { color: '#5aa6e8' })}${ahBird(180, 40, 1.2, { color: '#e8c23b' })}`, { seed: 1982, sky: 'day' }),
      },
      {
        en: 'Two kind birds heard him. "We can carry you!" they said. "Bite this stick tight, and we will hold both ends. But do not open your mouth!"',
        zh: '兩隻好心的鳥兒聽見了。「我們可以帶你飛！」他們說。「用嘴巴緊緊咬住這根樹枝，我們抓住兩頭。可是，千萬不要開口說話喔！」',
        art: scene(`
          ${ground(250, C.grassDay)}
          <path d="M150,122 H255" stroke="#8a5a36" stroke-width="6" stroke-linecap="round"/>
          ${ahBird(100, 130, 2.2, { color: '#e8743b' })}${ahBird(305, 130, 2.2, { flip: true, color: '#5aa6e8' })}
          <g transform="translate(196 192) rotate(-80)">${turtle(0, 0, 1.8)}</g>
          ${speech(60, 24, 280, 'Do not open your mouth!')}`, { seed: 1983, sky: 'day' }),
      },
      {
        en: 'Up, up they flew! Turtle saw the river, the hills, and the soft white clouds. He wanted to shout, but he kept his mouth shut.',
        zh: '他們飛呀飛，越飛越高！小烏龜看見了河流、山丘，還有軟軟的白雲。他好想大叫，可是他把嘴巴閉得緊緊的。',
        art: scene(`
          <path d="M-10,300 V238 Q100,190 200,230 Q300,190 410,236 V300 Z" fill="#7cc45a"/><rect y="262" width="400" height="38" fill="#4aa0d8"/>
          ${cloud(80, 90, 1.1)}${cloud(330, 150, 1.2)}${cloud(60, 190, 0.8)}
          <path d="M150,117 H255" stroke="#8a5a36" stroke-width="5" stroke-linecap="round"/>
          ${ahBird(108, 125, 1.8, { color: '#e8743b' })}${ahBird(297, 125, 1.8, { flip: true, color: '#5aa6e8' })}
          <g transform="translate(196 176) rotate(-80)">${turtle(0, 0, 1.5)}</g>`, { seed: 1984, sky: 'day' }),
      },
      {
        en: 'Below, some children pointed and cheered. "Look at that turtle!" Turtle was so happy that he said, "Thank you!" Oh no, he opened his mouth!',
        zh: '下面有些孩子指著天空歡呼：「快看，是烏龜在飛！」小烏龜太開心了，忍不住說：「謝謝你們！」糟了，他開口了！',
        art: scene(`
          ${ground(246, C.grassDay)}
          <path d="M150,83 H255" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/>
          ${ahBird(116, 90, 1.4, { color: '#e8743b' })}${ahBird(289, 90, 1.4, { flip: true, color: '#5aa6e8' })}
          <g transform="translate(196 130) rotate(-80)">${turtle(0, 0, 1.2)}</g>
          ${speech(240, 110, 150, 'Thank you!')}
          ${person(110, 280, 1.2, { arms: 'up', top: '#e8754a' })}${person(200, 284, 1.1, { arms: 'up', hairStyle: 'braids', top: '#6aa6d9' })}
          ${speech(20, 160, 215, 'Look at that turtle!')}`, { seed: 1985, sky: 'day' }),
      },
      {
        en: 'Down he fell, right into a big pile of soft hay. Crack! His shell broke into little pieces, but the hay kept him safe.',
        zh: '他掉了下去，剛好掉在一大堆軟軟的乾草上。啪！他的殼裂成了好多小塊，不過乾草保護了他。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${ahHay(200, 276, 2.0)}${turtle(200, 252, 2.2, { eyes: 'closed' })}${ahCracks(200, 252, 2.2)}
          <path d="M120,150 l-6,-14 M280,150 l6,-14 M200,120 v-16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
          ${speech(130, 28, 140, 'Crack!')}`, { seed: 1986, sky: 'day' }),
      },
      {
        en: 'The children helped. They glued the pieces back with sticky river clay. That is why a turtle\'s shell still has lines today.',
        zh: '孩子們來幫忙，用黏黏的河泥把碎片黏回去。所以到了現在，烏龜的殼上還是有一條一條的線。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${turtle(205, 268, 2.4)}${ahCracks(205, 268, 2.4, { color: '#8a6a3a' })}
          ${person(80, 278, 1.3, { arms: 'out', top: '#e8754a' })}${person(335, 282, 1.2, { arms: 'out', hairStyle: 'braids', top: '#6aa6d9', flip: true })}
          <ellipse cx="138" cy="262" rx="14" ry="7" fill="#9a7a4a"/><ellipse cx="300" cy="266" rx="14" ry="7" fill="#9a7a4a"/>`, { seed: 1987, sky: 'day' }),
      },
    ],
  },
  {
    id: 'hedgehog-leaf-bed',
    title: 'Hedgehog\'s Leaf Bed',
    zhTitle: '刺蝟的落葉床',
    category: 'sleepy',
    release: '2027-02-12',
    senses: { grew: '變得（grew cold）', picked: '撿', keep: '讓…保持', took: '做（took a deep breath 深吸一口氣）', sweet: '甜美的（sweet dreams 好夢）', one: '一（one by one 一個接一個）', by: '經過；一個接一個（came by、one by one）' },
    minutes: 5,
    cover: scene(`
      ${ground(250, '#a8873a')}${fAutumnTree(70, 262, 1.2)}
      ${hedgehog(190, 262, 2.4, { eyes: 'closed' })}${ahLeafPile(250, 280, 1.6, 7, 1)}`, { seed: 1991, sky: 'dusk' }),
    pages: [
      {
        en: 'Autumn came, and the nights grew cold. Little Hedgehog was tired and sleepy, but his bed was too cold and empty.',
        zh: '秋天來了，夜晚變冷了。小刺蝟又累又想睡，可是他的小床又冷又空。',
        art: scene(`
          ${ground(250, '#a8873a')}${fAutumnTree(300, 262, 1.4)}
          ${hedgehog(150, 270, 2.4)}${ahLeaf(70, 280, 0.8, 40)}${ahLeaf(250, 288, 0.8, -30, '#d9473f')}`, { seed: 1992, sky: 'dusk' }),
      },
      {
        en: 'He walked under the trees and picked up red and yellow leaves, one by one. "A leaf blanket will keep me warm," he said.',
        zh: '他走在樹下，一片一片撿起紅色和黃色的葉子。「用葉子做的毯子，會讓我暖暖的，」他說。',
        art: scene(`
          ${ground(250, '#a8873a')}${fAutumnTree(80, 262, 1.4)}${fAutumnTree(330, 262, 1.2, '#d9473f')}
          ${hedgehog(200, 272, 2.2)}${ahLeaf(120, 285, 0.9, 60, '#f2c14e')}${ahLeaf(300, 282, 0.9, -50)}${ahLeaf(160, 110, 0.7, 30)}${ahLeaf(250, 150, 0.7, -30, '#f2c14e')}
          ${speech(110, 24, 230, 'A leaf blanket!')}`, { seed: 1993, sky: 'dusk' }),
      },
      {
        en: 'But the wind blew, and the leaves flew away again. "Oh no!" said Hedgehog. He was so tired that his eyes began to close.',
        zh: '可是風一吹，葉子又飛走了。「哎呀！」小刺蝟說。他累得眼睛都快要閉起來了。',
        art: scene(`
          ${ground(250, '#a8873a')}${fAutumnTree(330, 262, 1.3)}
          ${uWind(20, 140, 0.8)}${hedgehog(130, 272, 2.2, { eyes: 'closed' })}
          ${ahLeaf(230, 130, 0.9, 80)}${ahLeaf(290, 190, 0.9, 120, '#d9473f')}${ahLeaf(200, 220, 0.9, -60, '#f2c14e')}${ahLeaf(350, 110, 0.8, 100, '#f2c14e')}
          ${speech(30, 30, 100, 'Oh no!')}`, { seed: 1994, sky: 'dusk' }),
      },
      {
        en: 'A little mouse and a bunny came by. "We will help you!" they said. They gathered leaves and piled them into a big soft heap.',
        zh: '一隻小老鼠和一隻小兔子走過來。「我們來幫你！」他們說。他們把葉子聚在一起，堆成一大堆軟軟的葉子。',
        art: scene(`
          ${ground(250, '#a8873a')}${fAutumnTree(60, 262, 1.2)}
          ${hedgehog(80, 274, 1.7, { eyes: 'closed' })}
          ${ahLeafPile(250, 282, 1.3, 11, 1)}${mouse(335, 278, 1.7, { flip: true })}${bunny(165, 280, 1.4)}
          ${speech(170, 28, 200, 'We will help you!')}`, { seed: 1995, sky: 'dusk' }),
      },
      {
        en: 'Hedgehog crawled into the heap. The leaves smelled like apples and sunshine. His toes were warm at last.',
        zh: '小刺蝟爬進葉子堆裡。葉子聞起來像蘋果和陽光。他的腳趾頭終於暖和了。',
        art: scene(`
          ${ground(250, '#a8873a')}
          ${hedgehog(195, 262, 2.6)}${ahLeafPile(200, 300, 1.5, 13, 1)}
          ${bunny(70, 282, 1.3)}${mouse(335, 282, 1.6, { flip: true })}`, { seed: 1996, sky: 'dusk' }),
      },
      {
        en: 'The mouse and the bunny tucked more leaves around him. "Sweet dreams," they whispered. Hedgehog smiled, took a deep breath, and fell fast asleep.',
        zh: '小老鼠和小兔子把更多的葉子蓋在他身邊。「做個好夢，」他們輕輕的說。小刺蝟笑了笑，深深吸了一口氣，睡著了。',
        art: scene(`
          ${ground(250, '#8a7a3a')}
          ${hedgehog(200, 262, 2.6, { eyes: 'closed' })}${ahLeafPile(200, 296, 1.7, 17, 1)}
          ${ahZ(250, 150, 24)}${ahZ(275, 120, 18)}
          ${bunny(70, 282, 1.3, { eyes: 'closed' })}${mouse(335, 282, 1.6, { flip: true, eyes: 'closed' })}
          ${speech(120, 24, 160, 'Sweet dreams.')}`, { seed: 1997, sky: 'night' }),
      },
    ],
  },
  {
    id: 'bear-bunny-kite',
    title: 'Bear and Bunny\'s Kite',
    zhTitle: '熊和兔子的風箏',
    category: 'friends',
    release: '2027-02-13',
    senses: { as: '和…一樣（as…as）', set: '下山（太陽 set）', went: '飛（went up 往上飛）', cried: '大叫' },
    minutes: 5,
    cover: scene(`
      ${ahHill()}
      ${bear(110, 276, 1.3)}${bunny(200, 280, 1.5)}${ahKite(290, 90, 1.7)}`, { seed: 2001, sky: 'day' }),
    pages: [
      {
        en: 'Bunny made a bright red kite. "Let us fly it on the hill!" she said to her friend Bear.',
        zh: '兔子做了一個亮紅色的風箏。「我們去山丘上放風箏吧！」她對好朋友熊說。',
        art: scene(`
          ${ground(246, C.grassDay)}
          ${bunny(110, 274, 1.8)}${ahKite(176, 212, 0.95)}${bear(290, 280, 1.4, { flip: true })}
          ${speech(60, 24, 270, 'Let us fly it on the hill!')}`, { seed: 2002, sky: 'day' }),
      },
      {
        en: 'They ran up the hill. But there was no wind. The kite just dragged on the grass.',
        zh: '他們跑上山丘。可是一點風也沒有。風箏只是在草地上拖來拖去。',
        art: scene(`
          ${ahHill()}
          ${bunny(250, 244, 1.5)}${bear(330, 232, 1.3)}
          <path d="M215,240 Q170,258 130,262" stroke="#f2c14e" stroke-width="2.4" fill="none"/>
          <g transform="translate(110 264) rotate(70)">${ahKite(0, 0, 0.9)}</g>`, { seed: 2003, sky: 'day' }),
      },
      {
        en: 'Bear huffed and puffed and ran as fast as he could. Up went the kite... and then it fell down again. "Maybe we should wait," said Bunny.',
        zh: '大熊呼呼的喘著氣，用最快的速度往前跑。風箏飛起來了……可是又掉了下來。「也許我們該等一等，」兔子說。',
        art: scene(`
          ${ahHill()}
          ${bear(110, 262, 1.4, { flip: false })}${ahKite(200, 130, 0.9)}
          <path d="M150,230 Q180,190 196,160" stroke="#f2c14e" stroke-width="2.4" fill="none"/>
          ${bunny(320, 262, 1.4, { flip: true })}
          ${speech(150, 56, 215, 'Maybe we should wait.')}`, { seed: 2004, sky: 'day' }),
      },
      {
        en: 'They sat down under a tree and shared a snack. Soon a soft wind came, rustling the leaves.',
        zh: '他們在樹下坐了下來，一起分著吃點心。不久，吹來一陣輕輕的風，把樹葉吹得沙沙響。',
        art: scene(`
          ${ground(246, C.grassDay)}${tree(310, 250, 1.8, C.treeDay)}
          ${bear(120, 276, 1.4)}${bunny(220, 280, 1.5, { flip: true })}${lBasket(170, 282, 0.9)}
          ${uWind(180, 80, 0.8)}`, { seed: 2005, sky: 'day' }),
      },
      {
        en: '"Now!" cried Bunny. The kite rose up, up, up into the sky, dancing like a red bird. "It is flying!" shouted Bear.',
        zh: '「現在！」兔子大叫。風箏越升越高，在天空裡像一隻紅色的小鳥一樣跳著舞。「它在飛耶！」大熊大喊。',
        art: scene(`
          ${ahHill()}
          ${bunny(110, 252, 1.4)}${bear(210, 244, 1.3)}
          ${ahKite(310, 70, 1.4)}<path d="M244,200 Q290,140 308,104" stroke="#f2c14e" stroke-width="2.4" fill="none"/>
          ${speech(30, 30, 140, 'Now!')}`, { seed: 2006, sky: 'day' }),
      },
      {
        en: 'Bear held the string, and Bunny held on to Bear. Together they watched the kite until the sun began to set.',
        zh: '大熊握著線，兔子抓著大熊。他們一起看著風箏，一直看到太陽快要下山。',
        art: scene(`
          ${ahHill()}
          ${bear(180, 246, 1.4)}${bunny(255, 252, 1.3, { flip: true })}
          ${ahKite(120, 70, 1.3)}<path d="M120,104 Q150,170 205,200" stroke="#f2c14e" stroke-width="2.4" fill="none"/>`, { seed: 2007, sky: 'dusk' }),
      },
    ],
  },
);
