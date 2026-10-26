// Daily stories batch h (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed h) kept in this file.
const hDay = () => `<rect width="400" height="300" fill="#f4b94a" opacity=".12"/>`;
const hDim = (o = 0.28) => `<rect width="400" height="300" fill="#0a1020" opacity="${o}"/>`;
const hLeg = (c) => `stroke="${c}" stroke-linecap="round" fill="none"`;

function hAnt(x, y, s = 1, { flip = false, eyes = 'open', carry = null } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-12,-5 l-4,5 M-4,-5 l-1,5 M4,-5 l3,5 M-8,-5 l5,5" stroke-width="1.6" ${hLeg('#3a2a24')}/>
    <ellipse cx="-13" cy="-9" rx="9" ry="6.5" fill="#8a3a2a"/>
    <ellipse cx="-1" cy="-9" rx="5" ry="4.2" fill="#a04a36"/>
    <circle cx="9" cy="-12" r="6.5" fill="#a04a36"/>
    <path d="M12,-17 q3,-7 9,-8 M8,-18 q0,-7 4,-10" stroke-width="1.4" ${hLeg('#3a2a24')}/>
    ${eye(11, -13, shut, 1.7)}
    ${carry ? `<ellipse cx="-9" cy="-20" rx="6" ry="4" fill="${carry}"/>` : ''}`);
}

function hGrasshopper(x, y, s = 1, { flip = false, eyes = 'open', mood = 'happy', violin = false } = {}) {
  const shut = eyes === 'closed';
  const mouth = mood === 'sad'
    ? `<path d="M19,-13 q3,-3 6,0" stroke-width="1.4" ${hLeg(C.ink)}/>`
    : `<path d="M19,-14 q3,3 6,0" stroke-width="1.4" ${hLeg(C.ink)}/>`;
  const tear = mood === 'sad' ? `<ellipse cx="17" cy="-12" rx="1.4" ry="2.2" fill="#8fd3ff"/>` : '';
  return wrap(x, y, s, flip, `
    <path d="M-8,-12 L-24,-26 L-28,0 l4,0" stroke-width="3.2" ${hLeg('#3f8a3a')}/>
    <path d="M6,-10 l4,10 M0,-9 l0,9" stroke-width="2.4" ${hLeg('#3f8a3a')}/>
    <ellipse cx="-4" cy="-14" rx="18" ry="8" fill="#6fbf4a"/>
    <path d="M-18,-18 Q-4,-27 14,-17 Q0,-12 -18,-18Z" fill="#a8dd7a"/>
    <circle cx="16" cy="-18" r="8" fill="#6fbf4a"/>
    <path d="M18,-25 q4,-12 14,-14 M14,-25 q0,-12 6,-16" stroke-width="1.6" ${hLeg('#3f8a3a')}/>
    ${eye(19, -19, shut, 2)}${mouth}${tear}
    ${violin ? `<g transform="rotate(-20 22 -9)"><ellipse cx="22" cy="-9" rx="8" ry="5" fill="#b0682e"/><path d="M28,-9 h14" stroke-width="2" ${hLeg('#6a3e18')}/></g>
      <path d="M10,-3 L36,-14" stroke-width="1.5" ${hLeg('#f1e3bd')}/>` : ''}`);
}

function hButterfly(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `
    <ellipse cx="-7" cy="-9" rx="9" ry="12" fill="#f58ab0" transform="rotate(-25 -7 -9)"/>
    <ellipse cx="-6" cy="6" rx="7" ry="9" fill="#ffb56a" transform="rotate(25 -6 6)"/>
    <ellipse cx="7" cy="-9" rx="9" ry="12" fill="#f58ab0" transform="rotate(25 7 -9)"/>
    <ellipse cx="6" cy="6" rx="7" ry="9" fill="#ffb56a" transform="rotate(-25 6 6)"/>
    <circle cx="-7" cy="-11" r="3" fill="#fff" opacity=".6"/><circle cx="7" cy="-11" r="3" fill="#fff" opacity=".6"/>
    <rect x="-1.8" y="-10" width="3.6" height="22" rx="1.8" fill="${C.ink}"/>
    <path d="M-1,-10 q-3,-8 -8,-9 M1,-10 q3,-8 8,-9" stroke-width="1.2" ${hLeg(C.ink)}/>`);
}

function hToad(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-20,-3 q-10,3 -4,5 l10,0 M12,-3 q10,3 4,5 l-10,0" fill="#6d7d3a"/>
    <ellipse cx="0" cy="-15" rx="23" ry="15" fill="#7d8f45"/>
    <ellipse cx="3" cy="-8" rx="15" ry="8" fill="#cdd88a"/>
    <circle cx="-10" cy="-20" r="2.6" fill="#5f6f32"/><circle cx="-3" cy="-26" r="2.2" fill="#5f6f32"/><circle cx="-14" cy="-12" r="2" fill="#5f6f32"/>
    <circle cx="9" cy="-30" r="6.5" fill="#7d8f45"/><circle cx="20" cy="-28" r="6.5" fill="#7d8f45"/>
    <circle cx="9" cy="-31" r="4.4" fill="#f6f1c8"/><circle cx="20" cy="-29" r="4.4" fill="#f6f1c8"/>
    ${shut ? `<path d="M6,-31 h6 M17,-29 h6" stroke-width="1.6" ${hLeg(C.ink)}/>` : `<circle cx="10" cy="-31" r="2" fill="${C.ink}"/><circle cx="21" cy="-29" r="2" fill="${C.ink}"/>`}
    <path d="M4,-17 Q16,-9 27,-18" stroke-width="1.8" ${hLeg(C.ink)}/>
    <circle cx="23" cy="-15" r="3" fill="#ff8f8f" opacity=".4"/>`);
}

function hSwallow(x, y, s = 1, { flip = false, eyes = 'open', wing = 'rest' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-4,-6 v6 M4,-6 v6" stroke-width="2" ${hLeg('#a8622a')}/>
    <polygon points="-14,-16 -38,-6 -30,-14 -40,-22" fill="#26356a"/>
    <ellipse cx="0" cy="-16" rx="19" ry="10" fill="#2c3e7e"/>
    <ellipse cx="3" cy="-12" rx="13" ry="6" fill="#efe1c8"/>
    <circle cx="14" cy="-23" r="8" fill="#2c3e7e"/>
    <path d="M10,-18 q5,6 11,-2 q-2,-4 -6,-3 Z" fill="#e8743b"/>
    <polygon points="21,-25 29,-22 21,-21" fill="#f4b94a"/>
    ${eye(15, -25, shut, 1.8, '#fff')}${shut ? '' : `<circle cx="15.4" cy="-25" r="1" fill="${C.ink}"/>`}
    ${wing === 'up'
      ? `<path d="M-8,-20 Q-26,-52 4,-56 Q8,-38 8,-20 Z" fill="#26356a"/>`
      : `<path d="M-12,-18 Q-2,-26 12,-18 Q-2,-8 -12,-18 Z" fill="#26356a"/>`}`);
}

function hFish(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `
    <polygon points="-14,0 -26,-9 -26,9" fill="#f08a3c"/>
    <ellipse cx="0" cy="0" rx="16" ry="9" fill="#ffa24d"/>
    <path d="M-2,-8 q4,-8 8,-1" fill="#f08a3c"/>
    <circle cx="9" cy="-2" r="2.4" fill="#fff"/><circle cx="9.5" cy="-2" r="1.2" fill="${C.ink}"/>
    <path d="M15,2 q-3,2 -5,0" stroke-width="1.2" ${hLeg(C.ink)}/>`);
}

function hLily(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <ellipse cx="0" cy="0" rx="34" ry="8" fill="#4f9a55"/>
    <path d="M0,0 L30,-3" stroke="#2f5a4f" stroke-width="1.4"/>
    <ellipse cx="-8" cy="-1" rx="16" ry="3" fill="#69b36b" opacity=".6"/>`);
}

// Pond: water band from y down.
function hPond(y = 200) {
  return `<rect y="${y}" width="400" height="${300 - y}" fill="#3d8ccc"/>
    <path d="M0,${y + 30} Q50,${y + 22} 100,${y + 30} T200,${y + 30} T300,${y + 30} T400,${y + 30} V300 H0 Z" fill="#6db3e6" opacity=".5"/>
    <path d="M30,${y + 18} h14 M200,${y + 45} h18 M330,${y + 22} h12 M120,${y + 60} h16" stroke="${C.moon}" stroke-width="2" stroke-linecap="round" opacity=".3"/>`;
}

// Big flower in two layers, so a tiny person can sit inside it. (x, y) = base of the stem.
function hFlowerBack(x, y, s = 1, color = '#f58ab0') {
  return wrap(x, y, s, false, `
    <path d="M0,0 Q5,-35 0,-72" stroke-width="5" ${hLeg('#3f8a5a')}/>
    <ellipse cx="14" cy="-30" rx="16" ry="5" fill="#3f8a5a" transform="rotate(-30 14 -30)"/>
    <ellipse cx="-14" cy="-20" rx="14" ry="4.5" fill="#3f8a5a" transform="rotate(25 -14 -20)"/>
    <g fill="${color}">
      <ellipse cx="0" cy="-100" rx="14" ry="26" transform="rotate(-42 0 -78)"/>
      <ellipse cx="0" cy="-100" rx="14" ry="26" transform="rotate(42 0 -78)"/>
      <ellipse cx="0" cy="-102" rx="14" ry="26" fill="#ffa6c6"/></g>`);
}
function hFlowerFront(x, y, s = 1, closed = false, color = '#f58ab0') {
  return closed
    ? wrap(x, y, s, false, `<g fill="${color}" stroke="#e0709a" stroke-width="1">
        <ellipse cx="-7" cy="-50" rx="13" ry="20" transform="rotate(14 -7 -50)"/>
        <ellipse cx="7" cy="-50" rx="13" ry="20" transform="rotate(-14 7 -50)"/></g>
        <path d="M0,-68 Q-2,-50 0,-32" stroke="#e0709a" stroke-width="1.2" fill="none"/>`)
    : wrap(x, y, s, false, `<g fill="${color}" stroke="#e0709a" stroke-width="1">
        <ellipse cx="-12" cy="-40" rx="11" ry="14" transform="rotate(30 -12 -40)"/>
        <ellipse cx="12" cy="-40" rx="11" ry="14" transform="rotate(-30 12 -40)"/>
        <ellipse cx="0" cy="-38" rx="12" ry="13"/></g>`);
}
const hThumb = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'long', hair: C.hairGold, top: '#f4a7c2', ...o });
const hPrince = (x, y, s, o = {}) => person(x, y, s, { hat: 'crown', dress: false, top: '#7c8fd1', legs: '#4a5a7a', hair: C.hairBrown, ...o });
function hInFlower(x, y, s, { eyes = 'open', closed = false } = {}) {
  return `${hFlowerBack(x, y, s)}${hThumb(x, y - 52 * s, 0.55 * s, { eyes })}${hFlowerFront(x, y, s, closed)}`;
}

// Walnut shell bed with a tiny sleeping girl and a rose-petal blanket.
function hShellBed(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-10" rx="46" ry="14" fill="#8a5a2c"/>
    <g transform="rotate(-90 28 -12)">${hThumb(28, -12, 0.42, { eyes: 'closed' })}</g>
    <path d="M-2,-14 Q16,-30 40,-16 Q34,-6 10,-6 Z" fill="#f58ab0"/>
    <path d="M-48,-10 Q0,22 48,-10 Q0,-2 -48,-10 Z" fill="#c48a4a"/>
    <path d="M-30,-4 q4,10 0,14 M-8,0 q3,12 0,16 M14,0 q3,12 0,16" stroke="#8a5a2c" stroke-width="1.5" fill="none"/></g>`;
}

function hNotes(pts) {
  return pts.map(([x, y, r]) => `<text x="${x}" y="${y}" font-size="24" fill="${C.star}" transform="rotate(${r} ${x} ${y})" font-family="sans-serif">&#9834;</text>`).join('');
}
// Cutaway ant nest room.
function hRoom() {
  return `<rect width="400" height="300" fill="#6a4a35"/><rect y="240" width="400" height="60" fill="#4d3427"/>
    <path d="M0,240H400" stroke="#3a281d" stroke-width="3"/>
    <circle cx="200" cy="90" r="90" fill="#ffd27a" opacity=".12"/>
    <path d="M200,0 v40" stroke="#3a281d" stroke-width="2"/><circle cx="200" cy="52" r="12" fill="#ffd27a"/><circle cx="200" cy="52" r="6" fill="#fff4c4"/>`;
}
function hMound(x, y, s = 1, door = true, color = '#7a5a3f') {
  return wrap(x, y, s, false, `<path d="M-70,0 Q-60,-70 0,-72 Q60,-70 70,0 Z" fill="${color}"/>
    <path d="M-40,-20 q6,-14 14,-8 M30,-34 q6,-10 12,-4" stroke="#5a402c" stroke-width="2" fill="none"/>
    ${door ? `<path d="M-14,0 V-26 Q0,-42 14,-26 V0 Z" fill="#ffd27a"/><path d="M-14,0 V-26 Q0,-42 14,-26 V0" stroke="#4a3322" stroke-width="3" fill="none"/>` : ''}`);
}
function hBlanket(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-60,0 L-48,-16 L72,-16 L60,0 Z" fill="#d9473f"/>
    <path d="M-60,0 L-48,-16 M-30,0 L-18,-16 M0,0 L12,-16 M30,0 L42,-16 M60,0 L72,-16" stroke="#fff" stroke-width="3" opacity=".7"/>
    <path d="M-54,-8 H66" stroke="#fff" stroke-width="3" opacity=".7"/>`);
}
function hBasket(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-16,-20 Q-16,-38 0,-38 Q16,-38 16,-20" stroke="#9a6b3f" stroke-width="3" fill="none"/>
    <path d="M-20,-20 L20,-20 L16,0 L-16,0 Z" fill="#c48a4a"/>
    <path d="M-17,-10 H17" stroke="#9a6b3f" stroke-width="2"/>
    <path d="M-18,-20 Q0,-28 18,-20 Z" fill="#fff" stroke="${C.red}" stroke-width="1.2"/>`);
}
const hBread = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#d9a05b"/><path d="M${x - 5},${y - 4} q2,3 0,6 M${x + 2},${y - 5} q2,3 0,7" stroke="#b9803c" stroke-width="1.4" fill="none"/>`;
const hBerries = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#c43a5e"/><circle cx="${x + 8}" cy="${y + 1}" r="4.5" fill="#c43a5e"/><circle cx="${x + 4}" cy="${y - 6}" r="4.5" fill="#d9486e"/>`;
const hWind = (x, y, w = 60) => [0, 12, 24].map((d, k) => `<path d="M${x},${y + d} h${w - k * 10} q9,0 9,-6 q0,-6 -7,-4" stroke="${C.cream}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`).join('');
const hZ = (x, y, s = 16) => `<text x="${x}" y="${y}" font-size="${s}" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`;
const hBush = (x, y, s = 1) => wrap(x, y, s, false, `<g fill="#2f6a4a"><circle cx="-20" cy="-14" r="16"/><circle cx="0" cy="-22" r="20"/><circle cx="22" cy="-14" r="16"/><rect x="-36" y="-14" width="72" height="14"/></g>`);

STORIES.push(
  {
    id: 'thumbelina',
    title: 'Thumbelina',
    zhTitle: '拇指姑娘',
    category: 'andersen',
    release: '2026-10-25',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${hInFlower(200, 262, 1.9)}
      ${hButterfly(80, 150, 1.3)}${hButterfly(330, 120, 1)}`, { seed: 301, sky: 'day' }),
    pages: [
      {
        en: 'Once upon a time, a kind woman wished for a tiny child. She planted a seed, and a flower grew. Inside the flower sat a very small girl.',
        zh: '從前，有一位善良的女士希望有個小小的孩子。她種下一顆種子，長出了一朵花。花裡坐著一個好小好小的女孩。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(5)}
          ${person(80, 264, 0.95, { adult: true, hairStyle: 'bun', hair: C.hairGray, top: '#9a7fc4', arms: 'out' })}
          ${hInFlower(250, 262, 1.7)}`, { seed: 302, sky: 'day' }),
      },
      {
        en: 'The girl was no bigger than a thumb, so the woman called her Thumbelina. She slept in a walnut shell, and a rose petal was her blanket.',
        zh: '這個女孩不比大拇指大，所以女士叫她拇指姑娘。她睡在核桃殼裡，玫瑰花瓣是她的被子。',
        art: scene(`
          
          <rect x="140" y="200" width="120" height="14" rx="4" fill="#9a6b3f"/><rect x="150" y="214" width="10" height="30" fill="#8a5a36"/><rect x="240" y="214" width="10" height="30" fill="#8a5a36"/>
          ${hShellBed(200, 202, 1.7)}`, { seed: 303, sky: 'indoor' }),
      },
      {
        en: 'One night, a big toad hopped in and picked up the walnut shell. "You will live with my son by the pond," she said with a loud croak.',
        zh: '有一天夜裡，一隻大蟾蜍跳進來，抱走了核桃殼。「你要和我兒子一起住在池塘邊，」她呱呱地大聲說。',
        art: scene(`
          ${ground(245)}${flowers(7)}
          ${hToad(190, 266, 2.4)}
          ${hShellBed(165, 212, 0.9)}`, { seed: 304 }),
      },
      {
        en: 'Thumbelina sat on a lily pad and cried. Some kind little fish heard her. They nibbled the stem, and the lily pad floated away down the stream.',
        zh: '拇指姑娘坐在荷葉上哭泣。幾條善良的小魚聽見了。牠們啃斷了莖，荷葉就順著小溪漂走了。',
        art: scene(`
          ${hPond(190)}
          <path d="M0,190 Q40,170 70,190 V215 H0 Z" fill="${C.grassDay}"/>
          ${hToad(30, 205, 1.1)}
          ${hFish(170, 250, 1.1, true)}${hFish(235, 262, 1.2)}
          ${hLily(210, 222, 1.5)}
          ${hThumb(205, 220, 0.4, { eyes: 'closed' })}
          <ellipse cx="226" cy="212" rx="1.6" ry="2.6" fill="#8fd3ff"/>`, { seed: 305, sky: 'day', showMoon: false }),
      },
      {
        en: 'A pretty butterfly flew beside her. Thumbelina tied her belt to the butterfly, and it pulled the lily pad faster. The toad could not catch up.',
        zh: '一隻漂亮的蝴蝶飛到她身旁。拇指姑娘把腰帶綁在蝴蝶身上，蝴蝶就把荷葉拉得更快了。蟾蜍追不上了。',
        art: scene(`
          ${hPond(190)}
          ${hLily(160, 232, 1.5)}
          ${hThumb(160, 230, 0.4)}
          ${hButterfly(285, 150, 1.5)}
          <path d="M280,162 Q230,215 168,212" stroke="${C.cream}" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>
          <path d="M360,190 Q372,176 386,190 V215 H360 Z" fill="${C.grassDay}"/>
          ${hToad(372, 218, 0.9, { flip: true })}`, { seed: 306, sky: 'day', showMoon: false }),
      },
      {
        en: 'Soon winter came, and it grew cold. Thumbelina had no home. She knocked on the door of a field mouse. "Come in, little one," said the mouse.',
        zh: '不久冬天來了，天氣變冷了。拇指姑娘沒有家。她敲了田鼠的門。「進來吧，小傢伙，」田鼠說。',
        art: scene(`
          ${ground(250, '#dfe7f5')}
          ${hMound(250, 262, 1.7, true, '#8a6a4f')}
          ${mouse(310, 266, 1.4, { flip: true })}
          ${hThumb(185, 266, 0.5, { arms: 'up' })}`, { seed: 307, sky: 'snow', showMoon: false }),
      },
      {
        en: 'One day, Thumbelina found a swallow lying in the snow. It was very cold. She covered it with a blanket of leaves, and soon the swallow felt better.',
        zh: '有一天，拇指姑娘發現一隻燕子躺在雪地裡。牠冷極了。她用樹葉替牠蓋被子，不久燕子就覺得好多了。',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${hSwallow(215, 262, 2.1, { eyes: 'closed' })}
          <path d="M185,238 Q215,222 250,236 Q240,252 195,252 Z" fill="#6aa05a"/>
          <path d="M200,240 l30,6 M215,232 l20,14" stroke="#4a8048" stroke-width="1.5"/>
          ${hThumb(150, 264, 0.55, { arms: 'out' })}`, { seed: 308, sky: 'snow', showMoon: false }),
      },
      {
        en: 'In spring, the swallow said, "Climb on my back." They flew high over fields and hills to a warm land of flowers. Thumbelina laughed in the wind.',
        zh: '春天來了，燕子說：「爬到我的背上來。」他們飛過田野和山丘，來到一個溫暖的花園之地。拇指姑娘在風中笑了。',
        art: scene(`
          
          <path d="M0,260 Q100,200 200,250 T400,230 V300 H0 Z" fill="#8cc97a"/>
          <path d="M0,285 Q120,240 240,278 T400,265 V300 H0 Z" fill="#79c267"/>
          ${cloud(90, 90, 1.1)}${cloud(330, 180, 0.9)}
          ${hSwallow(190, 170, 2.6, { wing: 'up' })}
          ${hThumb(200, 124, 0.52, { arms: 'up' })}`, { seed: 309, sky: 'day', showMoon: false }),
      },
      {
        en: 'In the land of flowers, she met a tiny prince with a golden crown. "Please stay with us," he said. Thumbelina smiled, and she was home at last.',
        zh: '在花園之地，她遇見了一位戴著金皇冠的小王子。「請留下來和我們在一起，」他說。拇指姑娘笑了，她終於有家了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${flower(50, 262, C.pink, 2.2)}${flower(350, 262, '#cfe8ff', 2.4)}${flower(110, 266, '#ffd95a', 1.6)}
          ${hThumb(160, 262, 0.75, { arms: 'up' })}
          ${hPrince(250, 262, 0.75, { flip: true })}
          ${hButterfly(205, 110, 1.1)}`, { seed: 310, sky: 'day' }),
      },
      {
        en: 'That night, Thumbelina curled up in a soft flower. The petals closed around her like a blanket. Good night, Thumbelina.',
        zh: '那天晚上，拇指姑娘蜷縮在一朵柔軟的花裡。花瓣像被子一樣把她包起來。晚安，拇指姑娘。',
        art: scene(`
          ${ground(240)}
          ${hInFlower(200, 262, 2, { eyes: 'closed', closed: true })}
          ${hSwallow(310, 264, 1.2, { flip: true, eyes: 'closed' })}
          ${hZ(225, 105)}`, { seed: 311 }),
      },
    ],
  },
  {
    id: 'shy-little-star',
    title: 'The Shy Little Star',
    zhTitle: '害羞的小星星',
    category: 'stars',
    release: '2026-10-26',
    minutes: 5,
    cover: scene(`
      ${starKid(120, 70, 0.9, { glow: 1.6 })}${starKid(300, 90, 0.8, { glow: 1.6 })}
      ${starKid(200, 130, 0.6, { glow: 0.5 })}
      ${ground(245)}
      ${fox(150, 262, 1.2, { pose: 'lookup' })}`, { seed: 321, showMoon: false }),
    pages: [
      {
        en: 'High in the night sky lived a tiny star named Mimi. She was the smallest star of all. She was also very, very shy.',
        zh: '高高的夜空裡，住著一顆叫咪咪的小星星。她是所有星星中最小的一顆。她也非常非常害羞。',
        art: scene(`
          ${starKid(90, 70, 0.8, { glow: 1.5 })}${starKid(180, 50, 0.9, { glow: 1.5 })}${starKid(310, 85, 0.85, { glow: 1.5 })}
          ${starKid(230, 172, 0.7, { glow: 0.4 })}
          ${cloud(215, 215, 1.2)}`, { seed: 322, showMoon: false }),
      },
      {
        en: 'Every night, the other stars shone and sparkled. But Mimi hid behind a cloud. "My light is too small," she whispered. "Nobody will see it."',
        zh: '每天晚上，其他的星星都閃閃發光。但是咪咪躲在雲的後面。「我的光太小了，」她小聲說，「沒有人會看到的。」',
        art: scene(`
          ${starKid(70, 60, 0.8, { glow: 1.8 })}${starKid(170, 40, 0.8, { glow: 1.8 })}${starKid(330, 70, 0.8, { glow: 1.8 })}
          ${starKid(260, 150, 0.8, { mood: 'sad', glow: 0.4 })}
          ${cloud(240, 200, 1.4)}`, { seed: 323, showMoon: false }),
      },
      {
        en: 'The moon saw her. "Come out, little one," said the moon kindly. "The sky has a place for you." But Mimi shook her head. She was too shy.',
        zh: '月亮看見了她。「出來吧，小傢伙，」月亮親切地說，「天空有一個位置是給你的。」但是咪咪搖搖頭。她太害羞了。',
        art: scene(`
          ${moonFace(280, 110, 48, { mood: 'awake' })}
          ${starKid(110, 190, 0.8, { mood: 'sad', glow: 0.5 })}`, { seed: 324, showMoon: false }),
      },
      {
        en: 'The other stars floated over. "We will shine beside you," they said. "You do not have to shine alone."',
        zh: '其他的星星飄了過來。「我們會在你旁邊發光，」他們說，「你不用一個人發光。」',
        art: scene(`
          ${starKid(80, 80, 0.8, { glow: 1.6 })}${starKid(100, 200, 0.8, { glow: 1.6 })}
          ${starKid(320, 90, 0.8, { glow: 1.6 })}${starKid(310, 210, 0.8, { glow: 1.6 })}
          ${starKid(200, 150, 0.8, { mood: 'sleepy', glow: 0.7 })}`, { seed: 325, showMoon: false }),
      },
      {
        en: 'Far below, a little fox named Luna was walking home. The path was dark, and the forest was quiet. "I can not see," she said softly.',
        zh: '很遠很遠的下面，一隻叫露娜的小狐狸正走路回家。小路很暗，森林很安靜。「我看不見，」她輕輕地說。',
        art: scene(`
          ${tree(40, 250, 1.2)}${tree(90, 245, 0.9)}${tree(360, 250, 1.1)}
          ${ground(245)}
          ${hDim(0.3)}
          ${fox(200, 264, 1.4)}`, { seed: 326, showMoon: false }),
      },
      {
        en: 'Mimi heard Luna. Her heart went thump, thump. "Luna needs light," she thought. Mimi took a deep breath and came out from behind the cloud.',
        zh: '咪咪聽見了露娜的聲音。她的心怦怦跳。「露娜需要光，」她想。咪咪深深吸了一口氣，從雲的後面走了出來。',
        art: scene(`
          ${hDim(0.25)}${cloud(130, 110, 1.3)}
          ${starKid(235, 100, 0.95, { glow: 1.4 })}
          ${ground(250)}
          ${fox(230, 268, 1, { pose: 'lookup' })}`, { seed: 327 }),
      },
      {
        en: 'She shone as bright as she could. A soft golden light fell on the forest path. Luna looked up and smiled. "Thank you, little star!"',
        zh: '她盡全力發出最亮的光。柔和的金色光芒灑在森林的小路上。露娜抬頭微笑。「謝謝你，小星星！」',
        art: scene(`
          ${tree(40, 250, 1.2)}${tree(370, 250, 1.1)}
          <polygon points="200,70 90,262 320,262" fill="${C.star}" opacity=".16"/>
          ${ground(245)}
          ${starKid(200, 62, 1.1, { glow: 3 })}
          ${fox(200, 264, 1.3, { pose: 'lookup' })}`, { seed: 328, showMoon: false }),
      },
      {
        en: 'Luna followed the light all the way home. "Your light is small," she said, "but it helped me a lot." Mimi felt warm and proud.',
        zh: '露娜跟著光一路走回家。「你的光很小，」她說，「但是它幫了我好大的忙。」咪咪覺得好溫暖，好驕傲。',
        art: scene(`
          ${tree(40, 250, 1.1)}
          ${starKid(160, 70, 0.9, { glow: 2.4 })}
          ${ground(245)}
          ${house(330, 258, 1.4)}
          ${fox(190, 264, 1.2)}`, { seed: 329 }),
      },
      {
        en: 'Now Mimi shines every night, and she is not shy anymore. Even the smallest light matters. Good night, Mimi. Good night, Luna.',
        zh: '現在咪咪每天晚上都會發光，她不再害羞了。再小的光也很重要。晚安，咪咪。晚安，露娜。',
        art: scene(`
          ${starKid(110, 70, 0.85, { glow: 2.2 })}
          ${ground(235)}
          <ellipse cx="240" cy="262" rx="60" ry="10" fill="#000" opacity=".15"/>
          ${fox(240, 262, 1.3, { pose: 'sleep', eyes: 'closed' })}
          ${hZ(300, 200, 18)}`, { seed: 330 }),
      },
    ],
  },
  {
    id: 'ant-and-grasshopper',
    title: 'The Ant and the Grasshopper',
    zhTitle: '螞蟻與蚱蜢',
    category: 'aesop',
    release: '2026-10-27',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${hMound(300, 262, 1.3)}
      ${hAnt(215, 262, 1.8, { carry: '#e6c66a' })}
      ${hGrasshopper(90, 262, 1.9, { violin: true })}`, { seed: 341, sky: 'day' }),
    pages: [
      {
        en: 'All summer, the sun was warm. The ants worked hard. They carried seeds and corn to their nest.',
        zh: '整個夏天，太陽暖洋洋的。螞蟻們努力工作。他們把種子和玉米搬回自己的巢。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hMound(330, 260, 1.2)}
          ${hAnt(70, 264, 2, { carry: '#e6c66a' })}${hAnt(160, 262, 2, { carry: '#f2c14e' })}${hAnt(250, 264, 2, { carry: '#e6c66a' })}`, { seed: 342, sky: 'day', showMoon: false }),
      },
      {
        en: 'Grasshopper did not work. He played his little violin and sang in the sun. "Come and play!" he called to the ants.',
        zh: '蚱蜢不工作。他在太陽下拉著小提琴唱歌。「來玩吧！」他對螞蟻們喊。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hGrasshopper(110, 264, 2.4, { violin: true })}
          ${hNotes([[200, 140, -10], [235, 110, 8]])}
          ${hAnt(310, 264, 1.8, { flip: true, carry: '#e6c66a' })}`, { seed: 343, sky: 'day', showMoon: false }),
      },
      {
        en: '"We must get ready for winter," said the ants. "Winter is far away," laughed Grasshopper. He kept on playing.',
        zh: '「我們必須為冬天做準備，」螞蟻們說。「冬天還早得很呢，」蚱蜢笑著說。他繼續拉琴。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hAnt(50, 264, 2, { carry: '#e6c66a' })}${hAnt(150, 262, 2, { carry: '#f2c14e' })}
          ${hGrasshopper(290, 264, 2.2, { flip: true, violin: true })}
          ${hNotes([[250, 130, 8]])}`, { seed: 344, sky: 'day', showMoon: false }),
      },
      {
        en: 'Then the leaves fell, and the cold wind blew. Snow covered the fields. Grasshopper had no food and no home. He was cold and hungry.',
        zh: '後來葉子落了，冷風吹了起來。雪蓋住了田野。蚱蜢沒有食物，也沒有家。他又冷又餓。',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${hWind(60, 110, 80)}
          ${hGrasshopper(210, 266, 2.6, { mood: 'sad' })}`, { seed: 345, sky: 'snow', showMoon: false }),
      },
      {
        en: 'Grasshopper walked through the snow to the ants\' nest. He knocked on the door. "Please, may I have some food?" he asked in a small voice.',
        zh: '蚱蜢走過雪地，來到螞蟻的巢。他敲了敲門。「請問，可以給我一些食物嗎？」他小聲地問。',
        art: scene(`
          ${ground(250, '#dfe7f5')}
          ${hMound(280, 264, 1.7, true, '#8a6a4f')}
          ${hGrasshopper(150, 266, 2.2, { mood: 'sad' })}`, { seed: 346, sky: 'snow', showMoon: false }),
      },
      {
        en: 'The ants looked at each other. Then the smallest ant smiled. "Come in, Grasshopper," she said. "There is plenty of food, and there is room for you."',
        zh: '螞蟻們互相看了看。然後最小的螞蟻笑了。「進來吧，蚱蜢，」她說，「這裡有很多食物，也有你的位置。」',
        art: scene(`
          ${ground(250, '#dfe7f5')}
          ${hMound(250, 264, 1.8, true, '#8a6a4f')}
          ${hAnt(215, 266, 2.2, { flip: true })}${hAnt(340, 266, 1.6, { flip: true })}
          ${hGrasshopper(100, 266, 2.2, { mood: 'happy' })}`, { seed: 347, sky: 'snow', showMoon: false }),
      },
      {
        en: 'Inside, it was warm and bright. The ants gave Grasshopper soup and bread. "Thank you," he said. "I am sorry I did not help."',
        zh: '裡面又溫暖又明亮。螞蟻們給了蚱蜢湯和麵包。「謝謝你們，」他說，「對不起，我之前沒有幫忙。」',
        art: scene(`
          ${hRoom()}
          <rect x="110" y="196" width="180" height="12" rx="4" fill="#b88a55"/><rect x="125" y="208" width="10" height="34" fill="#9a6b3f"/><rect x="265" y="208" width="10" height="34" fill="#9a6b3f"/>
          ${bowl(170, 198, 0.9)}${bowl(230, 198, 0.9)}${hBread(200, 192)}
          ${hAnt(70, 262, 2.2)}${hAnt(335, 262, 2.2, { flip: true })}
          ${hGrasshopper(190, 262, 1.4, { flip: true })}`, { seed: 348, showMoon: false }),
      },
      {
        en: 'That night, Grasshopper played his violin for everyone. The ants clapped and danced. All winter long, the nest was full of music and joy.',
        zh: '那天晚上，蚱蜢為大家拉小提琴。螞蟻們拍手跳舞。整個冬天，蟻巢裡都充滿了音樂和歡笑。',
        art: scene(`
          ${hRoom()}
          ${hGrasshopper(200, 262, 2.4, { violin: true })}
          ${hAnt(90, 262, 2.2)}${hAnt(330, 262, 2.2, { flip: true })}
          ${hNotes([[110, 150, -10], [270, 130, 10], [320, 170, -6]])}`, { seed: 349, showMoon: false }),
      },
      {
        en: 'When summer came, Grasshopper worked with the ants. He carried seeds, and he played songs while they rested. Everyone was happy.',
        zh: '夏天來了，蚱蜢和螞蟻們一起工作。他搬種子，大家休息的時候他就拉曲子。每個人都很開心。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hMound(340, 260, 1.1)}
          ${hAnt(50, 264, 1.8, { carry: '#e6c66a' })}${hAnt(290, 262, 1.8, { flip: true })}
          ${hGrasshopper(160, 264, 2, { violin: true })}
          ${hNotes([[190, 120, 8]])}`, { seed: 350, sky: 'day', showMoon: false }),
      },
      {
        en: 'That night, everyone curled up in the warm nest. The violin rested in the corner. Good night, Grasshopper. Good night, little ants.',
        zh: '那天晚上，大家都蜷縮在溫暖的巢裡。小提琴靠在角落休息。晚安，蚱蜢。晚安，小螞蟻們。',
        art: scene(`
          ${hRoom()}
          <g transform="rotate(-70 330 262)"><ellipse cx="330" cy="244" rx="12" ry="8" fill="#b0682e"/><path d="M342,244 h22" stroke="#6a3e18" stroke-width="3"/></g>
          ${hAnt(55, 262, 2, { eyes: 'closed' })}${hAnt(150, 262, 2, { eyes: 'closed' })}
          ${hGrasshopper(290, 262, 2, { eyes: 'closed' })}
          ${hZ(150, 150, 20)}`, { seed: 351, showMoon: false }),
      },
    ],
  },
  {
    id: 'duck-turtle-picnic',
    title: "Duck and Turtle's Picnic",
    zhTitle: '鴨子和烏龜的野餐',
    category: 'friends',
    release: '2026-10-28',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${hBlanket(200, 262, 1.8)}
      ${duck(140, 250, 1.3)}${turtle(295, 252, 1.4, { flip: true })}
      ${hBasket(205, 250, 1)}`, { seed: 361, sky: 'dusk' }),
    pages: [
      {
        en: 'Daisy the duck and Tilly the turtle had a plan. "Let us have a picnic tonight!" said Daisy. "We can watch the stars," said Tilly.',
        zh: '鴨子黛西和烏龜蒂莉有一個計畫。「我們今晚來野餐吧！」黛西說。「我們可以看星星，」蒂莉說。',
        art: scene(`
          ${tree(50, 250, 1.1, C.treeDay)}${tree(360, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${duck(140, 262, 1.6)}${turtle(260, 264, 1.7, { flip: true })}`, { seed: 362, sky: 'day' }),
      },
      {
        en: 'Daisy packed a basket with bread and berries. Tilly carried a soft red blanket on her shell. Then they set off to the meadow.',
        zh: '黛西在籃子裡裝了麵包和莓果。蒂莉把一條柔軟的紅毯子背在殼上。然後他們出發前往草地。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(4)}
          ${duck(110, 264, 1.5)}${hBasket(168, 252, 0.9)}
          ${turtle(260, 264, 1.5)}
          <rect x="248" y="209" width="34" height="9" rx="3" fill="#d9473f"/>`, { seed: 363, sky: 'day' }),
      },
      {
        en: 'Daisy walked fast. Tilly walked slowly. "Wait for me!" called Tilly. Daisy stopped and smiled. "I will walk slowly, too," she said.',
        zh: '黛西走得很快。蒂莉走得很慢。「等等我！」蒂莉喊。黛西停下來，笑了。「我也慢慢走吧，」她說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          <path d="M20,266 Q200,246 380,266" stroke="${C.cream}" stroke-width="3" stroke-dasharray="6 8" fill="none" opacity=".3"/>
          ${turtle(100, 264, 1.5)}
          ${duck(290, 262, 1.5, { flip: true })}`, { seed: 364, sky: 'dusk' }),
      },
      {
        en: 'At the meadow, they spread out the blanket. Whoosh! The wind blew it away. It flew up and landed on a bush.',
        zh: '到了草地，他們把毯子鋪開。咻！風把它吹走了。它飛到半空中，掉在一叢灌木上。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hBush(310, 262, 1.5)}
          <path d="M270,140 L340,120 L350,150 L282,170 Z" fill="#d9473f"/><path d="M270,140 L282,170 M300,133 L312,163 M326,126 L338,156" stroke="#fff" stroke-width="3" opacity=".7"/>
          ${hWind(130, 130, 90)}
          ${duck(90, 264, 1.5)}${turtle(190, 266, 1.5)}`, { seed: 365, sky: 'dusk' }),
      },
      {
        en: 'A friendly rabbit came by. "I will get it!" she said. She hopped up and pulled the blanket down from the bush.',
        zh: '一隻友善的兔子經過。「我來拿！」她說。她跳起來，把毯子從灌木上拉了下來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hBush(290, 262, 1.5)}
          <path d="M250,200 L312,196 L318,214 L256,222 Z" fill="#d9473f"/>
          ${bunny(215, 258, 1.6)}
          ${duck(45, 264, 1.3)}${turtle(115, 266, 1.2)}`, { seed: 366, sky: 'dusk' }),
      },
      {
        en: 'Now the blanket was flat. Daisy put stones on the corners. They set out the bread and berries. But then a line of ants marched up.',
        zh: '現在毯子平平的了。黛西把石頭壓在四個角上。他們擺出麵包和莓果。可是這時，一排螞蟻走了過來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hBlanket(190, 266, 2.2)}
          ${hBread(170, 242)}${hBerries(215, 244)}
          ${hAnt(285, 266, 1.4, { flip: true })}${hAnt(350, 266, 1.4, { flip: true })}
          ${duck(100, 262, 1.4)}`, { seed: 367, sky: 'dusk' }),
      },
      {
        en: '"We have plenty," said Tilly. Daisy gave each ant a crumb of bread. The ants carried them home, and the rabbit sat down to eat, too.',
        zh: '「我們有很多，」蒂莉說。黛西給每隻螞蟻一小塊麵包屑。螞蟻們把麵包屑搬回家，兔子也坐下來一起吃。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hBlanket(190, 268, 2.2)}
          ${hBread(180, 244)}${hBerries(230, 246)}
          ${hAnt(85, 266, 1.3, { flip: true, carry: '#d9a05b' })}${hAnt(30, 268, 1.3, { flip: true, carry: '#d9a05b' })}
          ${duck(150, 260, 1.2)}${bunny(230, 252, 1.2, { flip: true })}${turtle(300, 262, 1.2, { flip: true })}`, { seed: 368, sky: 'dusk' }),
      },
      {
        en: 'The rabbit waved good night and hopped home. Then the stars came out. "Look at that bright one," said Tilly.',
        zh: '兔子揮揮手說晚安，跳著回家了。然後星星出來了。「看那顆最亮的，」蒂莉說。',
        art: scene(`
          ${starKid(215, 70, 0.55, { glow: 1.6 })}
          ${ground(245)}
          ${hBlanket(170, 268, 2.2)}
          ${duck(130, 258, 1.2)}${turtle(215, 258, 1.2, { flip: true })}
          ${bunny(360, 262, 0.8, { flip: true })}`, { seed: 369 }),
      },
      {
        en: 'Daisy yawned. "That was the best picnic," she said. Tilly nodded, and her eyes grew heavy. They walked home slowly, side by side.',
        zh: '黛西打了個呵欠。「這是最棒的野餐，」她說。蒂莉點點頭，眼睛變得好重。他們慢慢地並肩走回家。',
        art: scene(`
          ${ground(245)}
          ${house(330, 258, 1.4)}
          ${duck(110, 262, 1.4, { eyes: 'closed' })}${turtle(210, 264, 1.5, { eyes: 'closed' })}`, { seed: 370 }),
      },
      {
        en: 'At home, Daisy and Tilly curled up in their warm beds. They dreamed of stars and bread and berries. Good night, Daisy. Good night, Tilly.',
        zh: '回到家，黛西和蒂莉蜷縮在溫暖的床上。他們夢見了星星、麵包和莓果。晚安，黛西。晚安，蒂莉。',
        art: scene(`
          
          ${duck(70, 238, 1.3, { eyes: 'closed' })}${bed(105, 277, 1.5, '#e58fa3')}
          ${turtle(285, 236, 1.5, { eyes: 'closed', flip: true })}${bed(295, 277, 1.5, '#7c8fd1')}
          ${hZ(180, 150, 20)}`, { seed: 371, sky: 'indoor' }),
      },
    ],
  },
);
