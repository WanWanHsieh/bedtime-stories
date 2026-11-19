// Daily stories batch ae (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ae to avoid clashing with other batches). Uses earlier batch helpers too.
// The hare and her many friends.
function aeHare(x, y, s = 1, o = {}) {
  return bunny(x, y, s, { fur: '#c9a57a', ...o });
}
function aeBush(x, y, s = 1) {
  return wrap(x, y, s, false, `<circle cx="-22" cy="-16" r="18" fill="#3e8a45"/><circle cx="0" cy="-24" r="22" fill="#4aa052"/><circle cx="22" cy="-16" r="18" fill="#3e8a45"/><rect x="-40" y="-8" width="80" height="8" fill="#3e8a45"/>
    <circle cx="-8" cy="-30" r="3" fill="#7ac35a"/><circle cx="12" cy="-22" r="3" fill="#7ac35a"/><circle cx="-24" cy="-14" r="2.4" fill="#7ac35a"/>`);
}

// The boy and the jar of nuts.
function aeNut(x, y) {
  return `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="6.5" fill="#a8743f"/><path d="M${x - 5.5},${y - 3} q5.5,-7 11,0 z" fill="#7a4f2a"/>`;
}
function aeNutJar(x, y, s = 1) {
  const nuts = [[-12, -7], [0, -6], [12, -7], [-6, -18], [8, -18], [-13, -29], [0, -29], [13, -29]];
  return wrap(x, y, s, false, `${nuts.map(([a, b]) => aeNut(a, b)).join('')}
    <path d="M-17,0 Q-24,-8 -22,-26 Q-20,-36 -9,-40 V-47 H9 V-40 Q20,-36 22,-26 Q24,-8 17,0 Z" fill="#cfe8f4" opacity=".5" stroke="#8fb4c8" stroke-width="2"/>
    <path d="M-17,-24 q0,-6 3,-9" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`);
}
function aeNuts(x, y, n = 4) {
  return [[0, 0], [12, 3], [-12, 4], [6, -8], [-6, -9], [22, -2]].slice(0, n).map(([a, b]) => aeNut(x + a, y + b)).join('');
}
function aeBoy(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#e8a03a', legs: '#4a5a7a', hair: C.hairBrown, ...o });
}
function aeMom(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#d9739f', hair: C.hairBrown, hairStyle: 'bun', ...o });
}
function aeTears(x, y) {
  return `<ellipse cx="${x - 7}" cy="${y}" rx="1.8" ry="3" fill="#8fd0f4"/><ellipse cx="${x + 7}" cy="${y + 3}" rx="1.8" ry="3" fill="#8fd0f4"/>`;
}

// The straw, the coal and the bean.
function aeStraw(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-14,0 L-18,-40 L-12,-52 L-8,-64 L0,-54 L8,-66 L12,-52 L18,-40 L14,0 Z" fill="#e3c660"/>
    <path d="M-8,-4 L-10,-48 M0,-4 V-50 M8,-4 L10,-48" stroke="#c9a540" stroke-width="1.6"/>
    <rect x="-17" y="-24" width="34" height="5" rx="2" fill="#c95a3a"/>
    ${eye(-5, -38, eyes === 'closed', 2)}${eye(5, -38, eyes === 'closed', 2)}<path d="M-4,-31 q4,4 8,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
}
function aeCoal(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-18,0 L-22,-18 L-14,-34 L2,-38 L18,-30 L22,-12 L16,0 Z" fill="#3a3640"/>
    <path d="M-12,-28 l8,-4 M8,-34 l6,3" stroke="#6a6676" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="12" cy="-8" r="2.2" fill="#f2813a"/><circle cx="-14" cy="-10" r="1.6" fill="#f2813a"/>
    ${eye(-6, -20, eyes === 'closed', 2.4, '#fff')}${eye(6, -20, eyes === 'closed', 2.4, '#fff')}<path d="M-4,-12 q4,4 8,0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
}
function aeBean(x, y, s = 1, { flip = false, mood = 'smile', sewn = false, split = false } = {}) {
  const mouth = mood === 'laugh'
    ? '<path d="M-7,-14 q8,12 16,0 z" fill="#7a2f3a"/>'
    : '<path d="M-4,-14 q4,4 8,0" stroke="#2a1e1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  const eyes = mood === 'laugh'
    ? '<path d="M-9,-25 q3,-4 6,0 M3,-25 q3,-4 6,0" stroke="#2a1e1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
    : `${eye(-5, -25, false, 2)}${eye(5, -25, false, 2)}`;
  const mark = sewn
    ? '<path d="M15,-32 L17,-28 L13,-24 L17,-20 L13,-16 L16,-12 L13,-8" stroke="#2b2430" stroke-width="2" fill="none"/><path d="M13,-30 h5 M11,-22 h5 M11,-14 h5" stroke="#2b2430" stroke-width="1.6"/>'
    : split ? '<path d="M15,-34 L19,-28 L13,-22 L19,-16 L13,-10 L16,-4" stroke="#7a4a2a" stroke-width="2.4" fill="none"/>' : '';
  return wrap(x, y, s, flip, `<path d="M-16,-10 Q-18,-36 2,-38 Q22,-36 20,-14 Q18,0 0,0 Q-14,0 -16,-10 Z" fill="#e0cfa6" stroke="#b8a070" stroke-width="1.4"/>
    <path d="M-10,-30 q4,-4 8,-3" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>${mark}${eyes}${mouth}${cheek(-10, -17)}`);
}
function aeBrook(x0 = 210, x1 = 300) {
  return `<path d="M${x0},241 Q${x0 - 12},268 ${x0 - 4},300 H${x1 + 4} Q${x1 + 14},268 ${x1},241 Z" fill="#4f8fd0"/>
    <path d="M${x0 + 12},262 q10,-5 20,0 t20,0 M${x0 + 8},282 q10,-5 20,0 t20,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".7"/>`;
}
function aeStrawBridge(x0, x1, y, sag = 0) {
  const mid = (x0 + x1) / 2;
  const d = `M${x0},${y} Q${mid},${y + 2 * sag} ${x1},${y}`;
  return `<path d="${d}" stroke="#e3c660" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="${d}" stroke="#c9a540" stroke-width="2" fill="none" transform="translate(0 -3)"/><path d="${d}" stroke="#c9a540" stroke-width="2" fill="none" transform="translate(0 3)"/>`;
}
function aeSplash(x, y, s = 1) {
  return wrap(x, y, s, false, [[-16, -22], [-6, -34], [6, -30], [16, -20], [0, -18], [-22, -8], [22, -8]].map(([a, b], k) => `<circle cx="${a}" cy="${b}" r="${3 + (k % 2)}" fill="#bfe4ff" stroke="#7fb8e8" stroke-width="1"/>`).join(''));
}
function aeWaterFront(x0, x1, y) {
  return `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${300 - y}" fill="#4f8fd0" opacity=".8"/><path d="M${x0 + 10},${y + 6} q10,-5 20,0 t20,0 t20,0" stroke="#d9efff" stroke-width="2.4" fill="none" opacity=".8"/>`;
}

// The three feathers.
function aeFeather(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 Q-15,-30 0,-66 Q15,-30 0,0 Z" fill="#fff6dc" stroke="#d8c898" stroke-width="1.4"/>
    <path d="M0,6 V-62" stroke="#c8b078" stroke-width="2"/><path d="M0,-14 l-9,-10 M0,-26 l-10,-12 M0,-38 l-8,-10 M0,-14 l9,-10 M0,-26 l10,-12 M0,-38 l8,-10" stroke="#e8d8a8" stroke-width="1.2"/></g>`;
}
function aeTom(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#6aa86a', legs: '#6a4a32', hair: C.hairGold, ...o });
}
function aeBrother(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { dress: false, top: i === 0 ? '#c9473f' : '#3f5a9a', legs: '#2b2430', hair: i === 0 ? C.hairBlack : C.hairBrown, ...o });
}
function aeTrapdoor(x, y, s = 1, { frog = false } = {}) {
  return wrap(x, y, s, false, `<path d="M-30,-4 L-40,-34 H-8 L0,-4 Z" fill="#8a5a36" stroke="#5a3a22" stroke-width="2"/>
    <ellipse cx="0" cy="0" rx="34" ry="11" fill="#2b1f16"/>
    ${frog ? iFrog(0, 2, 1.2) : ''}
    <path d="M-34,0 Q0,22 34,0 Q0,11 -34,0 Z" fill="#6a4426"/>`);
}
function aeCellar() {
  let bricks = '';
  for (let by = 20; by < 240; by += 28) bricks += `<path d="M0,${by} H400" stroke="#4a3a2c" stroke-width="2"/>`;
  for (let by = 20, k = 0; by < 240; by += 28, k++) for (let bx = (k % 2) * 30; bx < 400; bx += 60) bricks += `<path d="M${bx},${by} v28" stroke="#4a3a2c" stroke-width="2"/>`;
  return `<rect width="400" height="300" fill="#6a5240"/>${bricks}<rect y="240" width="400" height="60" fill="#3e2f24"/>
    <rect x="38" y="104" width="8" height="30" fill="#8a6a3a"/><circle cx="42" cy="96" r="30" fill="#ffb24a" opacity=".2"/><ellipse cx="42" cy="96" rx="9" ry="14" fill="#ffb24a"/>
    <rect x="354" y="104" width="8" height="30" fill="#8a6a3a"/><circle cx="358" cy="96" r="30" fill="#ffb24a" opacity=".2"/><ellipse cx="358" cy="96" rx="9" ry="14" fill="#ffb24a"/>`;
}
function aeCarpet(x, y, s = 1, { fancy = true } = {}) {
  if (!fancy) {
    return wrap(x, y, s, false, '<path d="M-70,-14 L70,-14 L90,16 L-90,16 Z" fill="#a89878"/><path d="M-60,-8 L60,-8 L76,10 L-76,10 Z" fill="none" stroke="#8a7a5a" stroke-width="2"/>');
  }
  return wrap(x, y, s, false, `<path d="M-70,-14 L70,-14 L90,16 L-90,16 Z" fill="#c9473f"/><path d="M-60,-9 L60,-9 L76,11 L-76,11 Z" fill="none" stroke="#f2c14e" stroke-width="3"/>
    ${[-36, -12, 12, 36].map((d) => `<polygon points="${d},-6 ${d + 8},1 ${d},8 ${d - 8},1" fill="#f2c14e"/>`).join('')}
    ${[-52, 52].map((d) => `<circle cx="${d}" cy="1" r="4" fill="#7ac3e8"/>`).join('')}`);
}
function aePrincess(x, y, s = 1, o = {}) {
  return person(x, y, s, { hat: 'crown', hairStyle: 'long', hair: C.hairGold, top: '#7ac37a', ...o });
}

// Five peas in a pod.
function aePod(x, y, s = 1, { faces = true, n = 5 } = {}) {
  const xs = [-48, -24, 0, 24, 48].slice(0, n === 5 ? 5 : n);
  const peas = xs.map((px) => `<circle cx="${px}" cy="-18" r="12" fill="#7ac35a"/><circle cx="${px - 4}" cy="-23" r="3" fill="#c8f2a0" opacity=".8"/>
    ${faces ? `${eye(px - 4, -17, false, 1.5)}${eye(px + 4, -17, false, 1.5)}<path d="M${px - 3},-11 q3,3 6,0" stroke="${C.ink}" stroke-width="1.2" fill="none" stroke-linecap="round"/>` : ''}`).join('');
  return wrap(x, y, s, false, `<path d="M-72,-14 Q-60,6 0,8 Q60,6 72,-14 Q36,-20 0,-20 Q-36,-20 -72,-14 Z" fill="#4f9a3a"/>${peas}
    <path d="M-72,-14 Q-60,-2 0,-1 Q60,-2 72,-14" fill="none" stroke="#3f7a2e" stroke-width="2.4"/>
    <path d="M72,-14 q10,-4 14,-14" stroke="#3f7a2e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M-72,-14 q-10,-2 -14,-12" stroke="#3f7a2e" stroke-width="3" fill="none" stroke-linecap="round"/>`);
}
function aeBigLeaf(x, y, s = 1, rot = 0, color = '#3e9a45') {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0,0 Q-50,-30 0,-70 Q50,-30 0,0 Z" fill="${color}"/><path d="M0,0 V-64" stroke="#2e7a38" stroke-width="2.4"/><path d="M0,-20 l-18,-12 M0,-34 l16,-12 M0,-46 l-12,-10" stroke="#2e7a38" stroke-width="1.6"/></g>`;
}
function aeAttic() {
  let planks = '';
  for (let k = 0; k < 6; k++) planks += `<path d="M0,${242 + k * 12} H400" stroke="#a37750" stroke-width="1.5"/>`;
  return `<rect width="400" height="300" fill="#efdfc0"/><path d="M0,0 H400 V22 L0,120 Z" fill="#c9a06a"/><path d="M0,120 L400,22" stroke="#a37750" stroke-width="5"/>
    <rect y="232" width="400" height="68" fill="#b98b5e"/>${planks}<rect y="228" width="400" height="6" fill="#d9bf98"/>`;
}
function aeAtticWindow(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-36" y="-92" width="72" height="92" fill="#cfeaf8" stroke="#8a6244" stroke-width="6"/><path d="M0,-92 V0 M-36,-46 H36" stroke="#8a6244" stroke-width="4"/>
    <path d="M-26,-80 l14,-4 M-8,-76 l8,-3" stroke="#fff" opacity=".8" stroke-width="3"/>
    <rect x="-44" y="-2" width="88" height="9" rx="2" fill="#a8743f"/><ellipse cx="-14" cy="-3" rx="13" ry="4" fill="#6a4a32"/>`);
}
// The pea plant grows in the crack of the window sill: stage 1 sprout, 2 tied to a stick, 3 flowers.
function aePeaPlant(x, y, s = 1, stage = 1) {
  if (stage === 1) {
    return wrap(x, y, s, false, `<path d="M0,0 Q-2,-8 0,-18" stroke="#5faa4a" stroke-width="3" fill="none"/><ellipse cx="-6" cy="-18" rx="6" ry="3" fill="#7ac35a" transform="rotate(-25 -6 -18)"/><ellipse cx="6" cy="-19" rx="6" ry="3" fill="#7ac35a" transform="rotate(25 6 -19)"/>`);
  }
  const leaves = [[-8, -20, -30], [9, -32, 30], [-9, -44, -30], [10, -56, 30]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="9" ry="4.4" fill="#7ac35a" transform="rotate(${r} ${a} ${b})"/>`).join('');
  const stick = '<path d="M14,0 V-76" stroke="#8a5a36" stroke-width="3"/><path d="M0,-30 Q8,-26 14,-30 M0,-48 Q8,-44 14,-48" stroke="#e8d8a8" stroke-width="1.8" fill="none"/>';
  const flower = stage === 3
    ? `<g transform="translate(2 -72)"><circle cx="0" cy="-6" r="6" fill="#fff"/><circle cx="7" cy="0" r="6" fill="#f4b8d0"/><circle cx="-7" cy="0" r="6" fill="#f4b8d0"/><circle cx="0" cy="5" r="6" fill="#fff"/><circle cx="0" cy="0" r="3.4" fill="#f2c14e"/></g>
       <g transform="translate(-4 -62)"><circle cx="0" cy="0" r="4" fill="#fff"/><circle cx="4" cy="3" r="4" fill="#f4b8d0"/><circle cx="-4" cy="3" r="4" fill="#f4b8d0"/><circle cx="0" cy="0" r="2" fill="#f2c14e"/></g>`
    : '';
  return wrap(x, y, s, false, `${stick}<path d="M0,0 Q-6,-30 2,-68" stroke="#5faa4a" stroke-width="3.4" fill="none"/>${leaves}${flower}`);
}

STORIES.push(
  {
    id: 'hare-and-many-friends',
    title: 'The Hare and Her Many Friends',
    zhTitle: '兔子和她的許多朋友',
    category: 'aesop',
    release: '2027-01-25',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${mouse(100, 266, 1.4)}${duck(310, 266, 1.3, { flip: true })}
      ${aeHare(205, 266, 1.7)}`, { seed: 1711, sky: 'day' }),
    pages: [
      {
        en: 'A little hare had many, many friends. Everyone in the forest said hello to her. "I have so many friends!" she said happily.',
        zh: '一隻小兔子有好多好多朋友。森林裡的每個人都跟她打招呼。「我有好多朋友喔！」她開心的說。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1712, 272, 8)}
          ${tree(45, 246, 1.3, C.treeDay)}${tree(372, 246, 1.2, C.treeDay)}
          ${mouse(110, 266, 1.4)}${duck(290, 266, 1.3, { flip: true })}${hedgehog(335, 268, 1.2, { flip: true })}
          ${aeHare(200, 266, 1.6)}
          ${speech(100, 40, 200, 'So many friends!')}`, { seed: 1712, sky: 'day' }),
      },
      {
        en: 'One day, a big dog ran into the forest, barking loudly. "Woof! Woof!" The hare was scared. "I must run away!" she said.',
        zh: '有一天，一隻大狗跑進森林，大聲的汪汪叫。兔子好害怕。「我要趕快逃走！」她說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.3, C.treeDay)}${tree(350, 246, 1.1, C.treeDay)}
          ${aeHare(110, 266, 1.6)}
          ${dog(290, 266, 1.6, { flip: true })}
          ${speech(200, 100, 120, 'Woof! Woof!')}`, { seed: 1713, sky: 'day' }),
      },
      {
        en: 'She ran to the donkey. "Please take me away!" she cried. "I am sorry," said the donkey. "I have work to do. Ask someone else."',
        zh: '她跑去找驢子。「請你帶我離開這裡！」她大叫。「對不起，」驢子說，「我有工作要做，你去問問別人吧。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(360, 246, 1.2, C.treeDay)}
          ${aeHare(100, 266, 1.6)}${donkey(270, 266, 1.5, { flip: true })}
          ${speech(20, 60, 100, 'Help me!')}${speech(150, 70, 150, 'Sorry, I am busy.')}`, { seed: 1714, sky: 'day' }),
      },
      {
        en: 'Next she asked the sheep. "I am too sleepy," said the sheep. Then she asked the goat. "My legs are too tired," said the goat. Nobody would help her.',
        zh: '接著她去問綿羊。「我太想睡了，」綿羊說。她又去問山羊。「我的腿太累了，」山羊說。沒有人願意幫她。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aeHare(70, 266, 1.5)}${sheep(205, 266, 1.4, { flip: true, eyes: 'closed' })}${kGoat(325, 266, 1.4, { flip: true })}
          ${speech(110, 100, 120, 'So sleepy...')}${speech(255, 125, 120, 'Tired legs!')}`, { seed: 1715, sky: 'day' }),
      },
      {
        en: 'The dog came closer and closer. The hare had no more time. She used her own strong legs, ran as fast as she could, and hid in a thick bush. The dog sniffed around and walked away.',
        zh: '大狗越來越近。兔子沒有時間了。她用自己有力的腿，拚命的跑，躲進一叢濃密的矮樹裡。大狗聞了聞四周，就走開了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(40, 246, 1.3, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${aeHare(150, 266, 1.5)}${aeBush(150, 270, 1.3)}${aeBush(250, 270, 1.0)}
          ${dog(320, 266, 1.4)}`, { seed: 1716, sky: 'day' }),
      },
      {
        en: 'Later, a little mouse came to find her. "I cannot carry you," said the mouse, "but I can sit with you." The hare smiled. A true friend stays with you when you are in trouble.',
        zh: '後來，一隻小老鼠來找她。「我沒辦法帶你逃走，」老鼠說，「可是我可以陪著你。」兔子笑了。真正的朋友，會在你有困難的時候陪著你。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1717, 272, 8)}
          ${tree(60, 246, 1.5, C.treeDay)}${tree(375, 246, 1.3, C.treeDay)}
          ${aeHare(125, 266, 1.6)}${mouse(205, 266, 1.6, { flip: true })}
          ${flower(85, 270, C.pink, 1)}${flower(250, 272, '#f2c14e', 1)}`, { seed: 1717, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'boy-and-filberts',
    title: 'The Boy and the Nut Jar',
    zhTitle: '男孩和堅果罐',
    category: 'aesop',
    release: '2027-01-26',
    minutes: 4,
    cover: scene(`
      ${uTable(235, 262, 1.2)}${aeNutJar(210, 212, 1.1)}
      ${aeBoy(125, 266, 1.6, { arms: 'up' })}`, { seed: 1721, sky: 'indoor' }),
    pages: [
      {
        en: 'One morning, a little boy saw a big jar of nuts on the kitchen table. "They smell so good! I love nuts!" he said.',
        zh: '有一天早上，一個小男孩在廚房的桌上看到一大罐堅果。「好香喔！我最愛堅果了！」他說。',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(190, 212, 1)}
          ${aeBoy(110, 266, 1.5)}
          ${speech(140, 55, 170, 'I love nuts!')}`, { seed: 1722, sky: 'indoor' }),
      },
      {
        en: 'He put his hand into the jar. He grabbed a big handful of nuts. He wanted as many as he could hold!',
        zh: '他把手伸進罐子裡，抓了滿滿一大把堅果。他想要抓越多越好！',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(185, 212, 1)}
          ${aeBoy(150, 266, 1.5, { arms: 'up' })}`, { seed: 1723, sky: 'indoor' }),
      },
      {
        en: 'But when he tried to pull his hand out, it was stuck! His fist, full of nuts, was too big for the neck of the jar.',
        zh: '可是，當他想把手拿出來，手卻拔不出來了！他握著滿滿堅果的拳頭，比罐子的瓶口還要大。',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(185, 212, 1)}
          ${aeBoy(150, 266, 1.5, { arms: 'up' })}
          ${speech(150, 85, 190, 'My hand is stuck!')}`, { seed: 1724, sky: 'indoor' }),
      },
      {
        en: 'He pulled and pulled. He tried this way and that way. But his hand would not come out. The little boy began to cry.',
        zh: '他用力拉呀拉。他左試右試，可是手就是出不來。小男孩哭了起來。',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(185, 212, 1)}
          ${aeBoy(150, 266, 1.5, { arms: 'up' })}${aeTears(150, 183)}
          <path d="M208,170 q8,-8 16,0 M212,184 q8,-8 16,0" stroke="#6a4426" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          ${speech(190, 90, 120, 'Pull! Pull!')}`, { seed: 1725, sky: 'indoor' }),
      },
      {
        en: 'Mom heard him cry and came into the kitchen. "Oh my," she said kindly. "You are holding too many nuts. Let go of some, and take only a few."',
        zh: '媽媽聽到他的哭聲，走進廚房。「哎呀，」她溫柔的說，「你抓太多堅果了。放掉一些，只拿幾個就好。」',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(185, 212, 1)}
          ${aeBoy(150, 266, 1.5, { arms: 'up' })}${aeTears(150, 183)}
          ${aeMom(320, 266, 1.4, { flip: true, arms: 'out' })}
          ${speech(190, 60, 190, 'Let go of some!')}`, { seed: 1726, sky: 'indoor' }),
      },
      {
        en: 'The boy let go of some nuts, and out came his hand! Then he took two nuts at a time, and he shared them with Mom.',
        zh: '男孩放掉一些堅果，手一下子就出來了！接著他一次拿兩個，還分給媽媽吃。',
        art: scene(`
          ${uTable(220, 262, 1.2)}${aeNutJar(185, 212, 1)}${aeNuts(262, 209, 5)}
          ${aeBoy(150, 266, 1.5, { arms: 'out' })}
          ${aeMom(320, 266, 1.4, { flip: true, arms: 'out' })}
          ${speech(150, 60, 160, 'Two at a time!')}`, { seed: 1727, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'straw-coal-bean',
    title: 'The Straw, the Coal and the Bean',
    zhTitle: '稻草、煤炭和豆子',
    category: 'grimm',
    release: '2027-01-27',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${aeStraw(105, 266, 1.7)}${aeCoal(205, 266, 2.2)}${aeBean(305, 266, 2.2)}`, { seed: 1731, sky: 'day' }),
    pages: [
      {
        en: 'A straw, a coal, and a bean were best friends. They lived together in a cozy little house.',
        zh: '一根稻草、一塊煤炭和一顆豆子是最好的朋友。他們一起住在一間溫暖的小房子裡。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1732, 272, 8)}
          ${house(335, 250, 1.3)}${tree(40, 246, 1.2, C.treeDay)}
          ${aeStraw(95, 266, 1.5)}${aeCoal(175, 266, 2.0)}${aeBean(250, 266, 2.0)}`, { seed: 1732, sky: 'day' }),
      },
      {
        en: 'One sunny day, they went for a walk. Soon they came to a little brook. There was no bridge. "How can we get across?" they asked.',
        zh: '一個晴朗的日子，他們出門散步。不久，他們來到一條小溪邊。這裡沒有橋。「我們要怎麼過去呢？」他們問。',
        art: scene(`
          ${ground(245, C.grassDay)}${aeBrook(200, 330)}
          ${aeStraw(45, 266, 1.4)}${aeCoal(105, 266, 1.9)}${aeBean(160, 266, 1.9)}
          ${tree(350, 246, 1.2, C.treeDay)}
          ${speech(30, 100, 190, 'How can we cross?')}`, { seed: 1733, sky: 'day' }),
      },
      {
        en: 'The straw said, "I will lie across the water. You can walk over me like a bridge!" The coal stepped onto the straw first.',
        zh: '稻草說：「我躺在水上面。你們可以踩著我走過去，就像一座橋！」煤炭先踏上了稻草。',
        art: scene(`
          ${ground(245, C.grassDay)}${aeBrook(200, 330)}
          ${aeStrawBridge(185, 345, 250, 0)}
          ${aeBean(60, 266, 2.0)}${aeCoal(212, 244, 2.0)}
          ${tree(375, 246, 1.2, C.treeDay)}
          ${speech(40, 100, 160, 'I am a bridge!')}`, { seed: 1734, sky: 'day' }),
      },
      {
        en: 'The coal was heavy. Halfway across, the straw began to bend. Crack! Splash! They both fell into the brook, but they were not hurt. They climbed out, all wet.',
        zh: '煤炭很重。走到一半，稻草開始彎了下去。啪！撲通！他們兩個都掉進小溪裡。還好沒有受傷，他們爬出來，全身都濕了。',
        art: scene(`
          ${ground(245, C.grassDay)}${aeBrook(200, 330)}
          ${aeCoal(268, 270, 2.0)}${aeWaterFront(200, 330, 264)}
          <path d="M214,270 L252,280" stroke="#e3c660" stroke-width="11" stroke-linecap="round"/><path d="M322,264 L292,278" stroke="#e3c660" stroke-width="11" stroke-linecap="round"/>
          ${aeSplash(225, 252, 1.0)}${aeSplash(312, 250, 1.0)}
          ${aeBean(80, 266, 2.0)}
          ${speech(130, 70, 100, 'Splash!')}`, { seed: 1735, sky: 'day' }),
      },
      {
        en: 'The bean sat on the bank and saw them. He began to laugh. "Ha ha ha!" He laughed so hard that his tummy split open! "Oh dear!" he cried.',
        zh: '豆子坐在岸邊，看到他們的樣子，就哈哈大笑起來。「哈哈哈！」他笑得太用力，肚子都裂開了！「哎呀！」他叫了起來。',
        art: scene(`
          ${ground(245, C.grassDay)}${aeBrook(200, 330)}
          ${aeBean(70, 266, 2.5, { mood: 'laugh', split: true })}
          ${aeStraw(130, 266, 1.3)}${aeCoal(180, 266, 1.5)}${aeSplash(130, 240, 0.5)}${aeSplash(182, 242, 0.5)}
          ${tree(365, 246, 1.2, C.treeDay)}
          ${speech(60, 70, 120, 'Ha ha ha!')}`, { seed: 1736, sky: 'day' }),
      },
      {
        en: 'Then a kind tailor came by. He sewed the bean up with black thread. That is why beans have a dark line today!',
        zh: '這時候，一位好心的裁縫走過來。他用黑線把豆子縫好了。所以直到今天，豆子身上都有一條黑黑的線喔！',
        art: scene(`
          ${ground(245, C.grassDay)}${tree(350, 246, 1.3, C.treeDay)}
          ${tTailor(130, 266, 1.5, { arms: 'out' })}${aeBean(235, 266, 2.8, { sewn: true, flip: true })}
          <path d="M160,218 Q176,204 196,212" stroke="#2b2430" stroke-width="2" fill="none"/>
          ${speech(150, 55, 140, 'Thank you!')}`, { seed: 1737, sky: 'day' }),
      },
      {
        en: 'The warm sun dried the straw and the coal. The three friends walked home together, safe and happy.',
        zh: '溫暖的太陽把稻草和煤炭曬乾了。三個好朋友一起走回家，平安又開心。',
        art: scene(`
          ${ground(245, C.grassDay)}${house(362, 250, 1.0)}
          ${tTailor(55, 266, 1.4, { arms: 'up' })}
          ${aeStraw(135, 266, 1.4)}${aeCoal(200, 266, 1.9)}${aeBean(265, 266, 1.9, { sewn: true })}`, { seed: 1738, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'three-feathers',
    title: 'The Three Feathers',
    zhTitle: '三根羽毛',
    category: 'grimm',
    release: '2027-01-28',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}${castle(300, 245, 0.9)}
      ${aeFeather(90, 130, 1.4, -35)}${aeFeather(200, 100, 1.4, 5)}${aeFeather(140, 70, 1.2, 40)}
      ${aeTom(150, 266, 1.6)}`, { seed: 1741, sky: 'day' }),
    pages: [
      {
        en: 'A king had three sons. The two older sons were clever. The youngest son, Tom, was quiet and kind. People said he was not clever, but he had a good heart.',
        zh: '有一位國王，他有三個兒子。兩個哥哥很聰明。最小的兒子湯姆安靜又善良。大家都說他不夠聰明，可是他有一顆好心腸。',
        art: scene(`
          ${ground(245, C.grassDay)}${castle(200, 240, 1.15)}
          ${aeBrother(95, 270, 1.3, 0)}${aeTom(200, 272, 1.15)}${aeBrother(305, 270, 1.3, 1, { flip: true })}`, { seed: 1742, sky: 'day' }),
      },
      {
        en: 'One day, the old king said, "Bring me the most beautiful carpet, and you will be the next king!" He blew three feathers into the air. One flew east, one flew west, and one fell straight down.',
        zh: '有一天，年老的國王說：「帶給我最漂亮的地毯，你就會是下一位國王！」他把三根羽毛吹到空中。一根飛向東邊，一根飛向西邊，還有一根直直掉在地上。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aeFeather(70, 120, 1.3, -50)}${aeFeather(335, 100, 1.3, 55)}${aeFeather(240, 215, 1.2, 80)}
          ${mKing(180, 266, 1.4, { arms: 'up' })}
          ${aeBrother(60, 270, 1.15, 0)}${aeBrother(345, 270, 1.15, 1, { flip: true })}${aeTom(285, 274, 1.0, { flip: true })}`, { seed: 1743, sky: 'day' }),
      },
      {
        en: 'The two older brothers walked away, east and west. Tom walked to his feather. Beside it was a little door in the ground. He opened it, and there sat a big green frog!',
        zh: '兩個哥哥一個往東走，一個往西走。湯姆走到自己的羽毛旁邊。旁邊的地上有一扇小門。他打開門，裡面坐著一隻大青蛙！',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1744, 272, 8)}
          ${aeBrother(40, 232, 0.5, 0, { flip: true })}${aeBrother(365, 232, 0.5, 1)}
          ${aeFeather(215, 268, 1.1, 82)}
          ${aeTom(120, 268, 1.5, { arms: 'out' })}
          ${aeTrapdoor(285, 266, 1.4, { frog: true })}
          ${speech(200, 90, 100, 'Hello!')}`, { seed: 1744, sky: 'day' }),
      },
      {
        en: '"What do you need?" asked the frog. "The most beautiful carpet," said Tom. The frog gave him a carpet that was soft and bright, like a garden of flowers.',
        zh: '「你需要什麼呢？」青蛙問。「最漂亮的地毯，」湯姆說。青蛙給了他一條地毯，又柔軟又鮮豔，像一座開滿花的花園。',
        art: scene(`
          ${aeCellar()}
          ${iFrog(285, 266, 2.6, { flip: true })}${iFrog(360, 272, 1.1, { flip: true })}${iFrog(40, 274, 1.0)}
          ${aeCarpet(185, 278, 1.0)}
          ${aeTom(120, 262, 1.5, { arms: 'out' })}
          ${jSparkles(1745, 6, [140, 120, 260, 230])}
          ${speech(150, 30, 190, 'The best carpet!')}`, { seed: 1745, sky: 'indoor' }),
      },
      {
        en: 'The older brothers brought only plain carpets. The king smiled at Tom\'s carpet. But the brothers said, "That is not fair!" So the king said, "Then bring me the most beautiful lady."',
        zh: '兩個哥哥只帶回普通的地毯。國王看著湯姆的地毯，笑了。可是哥哥們說：「這不公平！」於是國王說：「那就帶一位最美麗的小姐來見我。」',
        art: scene(`
          ${aeBrother(55, 250, 1.2, 0)}${aeBrother(150, 250, 1.2, 1)}${mKing(245, 250, 1.3, { arms: 'out' })}${aeTom(340, 250, 1.2, { flip: true })}
          ${aeCarpet(55, 284, 0.5, { fancy: false })}${aeCarpet(150, 284, 0.5, { fancy: false })}${aeCarpet(340, 284, 0.5)}
          ${speech(165, 55, 200, 'One more test!')}`, { seed: 1746, sky: 'indoor' }),
      },
      {
        en: 'Tom went down again and asked the frog to come with him. He gently carried her to the castle. At the gate, sparkles filled the air, and the frog turned into a lovely princess!',
        zh: '湯姆又走下去，請青蛙跟他一起走。他輕輕的抱著她，來到城堡。在城門口，空中閃起亮晶晶的光，青蛙變成了一位可愛的公主！',
        art: scene(`
          ${ground(245, C.grassDay)}${castle(305, 248, 1.0)}
          ${aeTom(115, 266, 1.5, { arms: 'out' })}${aePrincess(215, 266, 1.5, { arms: 'up' })}
          ${jSparkles(1747, 10, [140, 60, 300, 240])}`, { seed: 1747, sky: 'day' }),
      },
      {
        en: 'The king laughed with joy. "You win, Tom!" Tom became the next king, and the princess was his queen. They took good care of the kingdom with kindness.',
        zh: '國王開心的笑了。「你贏了，湯姆！」湯姆成為下一位國王，公主是他的王后。他們用善良的心，好好照顧整個王國。',
        art: scene(`
          ${ground(245, C.grassDay)}${castle(200, 244, 1.3)}
          ${mKing(80, 266, 1.4, { arms: 'out' })}${aeTom(175, 270, 1.4, { hat: 'crown', arms: 'up' })}${aePrincess(255, 270, 1.4, { arms: 'up' })}
          ${jSparkles(1748, 8, [40, 40, 360, 120])}`, { seed: 1748, sky: 'day' }),
      },
    ],
  },
  {
    id: 'five-peas-in-a-pod',
    title: 'Five Peas in a Pod',
    zhTitle: '豆莢裡的五顆豌豆',
    category: 'andersen',
    release: '2027-01-29',
    senses: { crack: '裂縫' },
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${aeBigLeaf(90, 266, 1.4, -20)}${aeBigLeaf(310, 266, 1.4, 20)}
      ${aePod(200, 262, 2.0)}`, { seed: 1751, sky: 'day' }),
    pages: [
      {
        en: 'Five little green peas lived together in one pod. They grew bigger every day. "The whole world is green!" they said.',
        zh: '五顆綠色的小豌豆一起住在一個豆莢裡。他們一天天長大。「全世界都是綠色的！」他們說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aeBigLeaf(60, 270, 1.6, -25)}${aeBigLeaf(340, 270, 1.6, 25)}${aeBigLeaf(200, 270, 1.2, 0, '#2e7a38')}
          ${aePod(200, 262, 2.0)}
          ${speech(40, 45, 220, 'The world is green!')}`, { seed: 1752, sky: 'day' }),
      },
      {
        en: 'One day, the pod popped open. A little boy put the peas in his toy pea shooter. "Pop!" The peas flew away into the wide world.',
        zh: '有一天，豆莢啪的一聲打開了。一個小男孩把豌豆放進他的玩具吹管裡。「噗！」豌豆飛向了廣大的世界。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${aeBoy(95, 266, 1.5, { arms: 'up' })}
          <path d="M108,182 L170,176" stroke="#c9a060" stroke-width="5" stroke-linecap="round"/>
          ${fPea(200, 160, 7)}${fPea(240, 130, 7)}${fPea(280, 110, 7)}${fPea(320, 100, 7)}${fPea(215, 195, 7)}
          ${aePod(300, 268, 0.9, { n: 1, faces: false })}
          ${speech(110, 130, 60, 'Pop!')}`, { seed: 1753, sky: 'day' }),
      },
      {
        en: 'Four peas flew far away. The last pea landed in a tiny crack under a window. Inside, a sick girl lay in bed in a little attic room.',
        zh: '四顆豌豆飛得好遠好遠。最後一顆豌豆掉進一扇窗戶下面的小裂縫。窗戶裡面，小閣樓上，有個生病的女孩躺在床上。',
        art: scene(`
          ${aeAttic()}
          ${bed(110, 262, 1.5)}${kBedHead(110, 262, 1.5, { hair: C.hairGold, eyes: 'open' })}
          ${aeAtticWindow(300, 250, 1.8)}${fPea(300 - 14 * 1.8, 250 - 5 * 1.8, 4)}`, { seed: 1754, sky: 'indoor' }),
      },
      {
        en: 'The girl was too weak to play. Her mom sat with her and held her hand. "Mom, I feel so tired," she said.',
        zh: '女孩太虛弱了，沒辦法玩耍。媽媽坐在她身邊，握著她的手。「媽媽，我覺得好累喔，」她說。',
        art: scene(`
          ${aeAttic()}
          ${bed(110, 262, 1.5)}${kBedHead(110, 262, 1.5, { hair: C.hairGold, eyes: 'open' })}
          ${aeMom(250, 262, 1.4, { flip: true, arms: 'out' })}
          ${speech(150, 70, 200, 'Mom, I feel tired.')}`, { seed: 1755, sky: 'indoor' }),
      },
      {
        en: 'Rain fell on the crack, and the sun warmed it. Soon a tiny green sprout poked out. "Mom, look!" said the girl. "A little plant is growing in my window!"',
        zh: '雨水落在小裂縫上，太陽把它曬得暖暖的。不久，一個小小的綠芽冒了出來。「媽媽，你看！」女孩說，「我的窗戶上有一棵小植物在長大！」',
        art: scene(`
          ${aeAttic()}
          ${bed(100, 262, 1.5)}${kBedHead(100, 262, 1.5, { hair: C.hairGold, eyes: 'open' })}
          ${aeAtticWindow(305, 250, 1.8)}${aePeaPlant(305 - 14 * 1.8, 250 - 4 * 1.8, 1.8, 1)}
          ${speech(30, 100, 110, 'Mom, look!')}`, { seed: 1756, sky: 'indoor' }),
      },
      {
        en: 'Mom tied the plant to a stick so it could climb. Every day it grew taller, and every day the girl felt a little stronger.',
        zh: '媽媽把小植物綁在一根小棍子上，讓它可以往上爬。小植物一天比一天高，女孩也一天比一天有力氣。',
        art: scene(`
          ${aeAttic()}
          ${bed(85, 262, 1.3)}${kBedHead(85, 262, 1.3, { hair: C.hairGold, eyes: 'open' })}
          ${aeAtticWindow(315, 250, 1.8)}${aePeaPlant(315 - 14 * 1.8, 250 - 4 * 1.8, 1.8, 2)}
          ${aeMom(235, 262, 1.4, { arms: 'up' })}`, { seed: 1757, sky: 'indoor' }),
      },
      {
        en: 'One morning, a pink and white flower opened. The girl sat up and smiled. "Thank you, little pea," she said. "You helped me get well."',
        zh: '有一天早上，一朵粉紅色和白色的花開了。女孩坐起來，笑了。「謝謝你，小豌豆，」她說，「你幫我好起來了。」',
        art: scene(`
          ${aeAttic()}
          ${bed(88, 262, 1.2)}
          ${aeAtticWindow(315, 250, 1.8)}${aePeaPlant(315 - 14 * 1.8, 250 - 4 * 1.8, 1.8, 3)}
          ${person(225, 262, 1.4, { top: '#fbe8f0', hair: C.hairGold, hairStyle: 'braids', arms: 'up' })}
          ${speech(30, 60, 200, 'Thank you, little pea!')}`, { seed: 1758, sky: 'indoor' }),
      },
    ],
  },
);
