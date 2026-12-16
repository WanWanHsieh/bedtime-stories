// Daily stories batch aj (each has a release date). Appends to STORIES from stories.js.
// Helpers are prefixed with aj to avoid clashing with other batches. Uses earlier batch helpers too.

// The rooster and the jewel.
function ajFarmyard() {
  return `${ground(236, '#c9a26a')}<path d="M0,250 Q200,236 400,252 V300 H0 Z" fill="#b48a54"/>
    ${[[40, 262], [120, 286], [300, 276], [360, 292], [220, 296]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="2" fill="#9a7444"/>`).join('')}
    <path d="M0,214 H400 M0,232 H400" stroke="#9a6a3a" stroke-width="5"/>${[20, 80, 140, 200, 260, 320, 380].map((x) => `<rect x="${x - 4}" y="196" width="8" height="44" rx="2" fill="#a8743f"/>`).join('')}`;
}
function ajJewel(x, y, s = 1, glow = true) {
  return wrap(x, y, s, false, `${glow ? '<circle r="22" fill="#ffd95a" opacity=".25"/>' : ''}
    <polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill="#d9303f"/><polygon points="0,-12 5,-4 0,10 -5,-4" fill="#f06a76"/>
    <path d="M-11,-4 H11" stroke="#a81f2c" stroke-width="1"/><circle cx="-4" cy="-6" r="2" fill="#fff" opacity=".8"/>`);
}
function ajCorn(x, y, n = 5) {
  return Array.from({ length: n }, (_, k) => `<ellipse cx="${x + k * 9 - (k % 2) * 3}" cy="${y + (k % 3) * 4}" rx="3.2" ry="2.4" fill="#f2c14e"/>`).join('');
}
function ajScratch(x, y) {
  return `<path d="M${x - 14},${y} l-6,-6 M${x - 6},${y + 2} l-2,-8 M${x + 6},${y + 2} l2,-8 M${x + 14},${y} l6,-6" stroke="#8a6036" stroke-width="2.4" stroke-linecap="round"/>`;
}

// Chipmunk's hidden acorns.
function ajAcorns(x, y, n = 4) {
  let o = '';
  for (let k = 0; k < n; k++) o += pAcorn(x + k * 16, y + (k % 2) * 4, 1.8);
  return o;
}
function ajHole(x, y) {
  return `<ellipse cx="${x}" cy="${y}" rx="16" ry="5" fill="#6a4a30"/><ellipse cx="${x}" cy="${y + 1}" rx="11" ry="3" fill="#3f2a1a"/>`;
}
function ajFence(x0, x1, y) {
  let o = `<path d="M${x0},${y - 30} H${x1} M${x0},${y - 14} H${x1}" stroke="#a8743f" stroke-width="5"/>`;
  for (let x = x0 + 10; x < x1; x += 34) o += `<rect x="${x - 4}" y="${y - 44}" width="8" height="46" rx="2" fill="#b98548"/>`;
  return o;
}

// Little duck's first swim.
function ajSplashes(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-14,0 q-6,-14 -2,-20 M-4,-2 q0,-16 4,-22 M8,0 q6,-12 10,-16" stroke="#d9efff" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="-18" cy="-24" r="2.4" fill="#d9efff"/><circle cx="20" cy="-20" r="2" fill="#d9efff"/>`);
}
function ajRipples(x, y, w = 30) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 5}" fill="none" stroke="#d9efff" stroke-width="2" opacity=".7"/><ellipse cx="${x}" cy="${y}" rx="${w * 0.6}" ry="${w / 8}" fill="none" stroke="#d9efff" stroke-width="2" opacity=".7"/>`;
}

// The little star who was late.
function ajStar(x, y, r = 6, color = C.star) {
  return `<polygon transform="translate(${x} ${y})" points="${starPoints(r, r * 0.45)}" fill="${color}"/>`;
}
function ajStarPath(x0, y0, x1, y1, n = 7) {
  let o = '';
  for (let k = 0; k <= n; k++) o += ajStar(x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n + (k % 2 ? -6 : 6), 4 + (k % 3));
  return o;
}
function ajSleepCloud(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-60,0 q-10,-30 20,-34 q10,-26 40,-14 q24,-16 40,6 q30,0 22,42 Z" fill="#6a7aa8" opacity=".95"/>`);
}

// What is that sound?
function ajBedroom() {
  return `<rect width="400" height="300" fill="#4a3f66"/><rect y="236" width="400" height="64" fill="#5a4a3a"/>
    ${jWindow(250, 50, 110, 90, true)}<path d="M305,45 V145 M245,95 H365" stroke="#d9b98f" stroke-width="5"/>`;
}
function ajCatBed(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-6" rx="90" ry="22" fill="#8a5a9a"/><ellipse cx="0" cy="-12" rx="76" ry="14" fill="#b07ac0"/>
    <path d="M-90,-6 Q-96,-28 -80,-30 M90,-6 Q96,-28 80,-30" stroke="#8a5a9a" stroke-width="10" fill="none" stroke-linecap="round"/>`);
}
function ajSound(x, y, text, size = 18) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="Andika, sans-serif" font-weight="700" fill="#fff4c4" opacity=".95">${text}</text>`;
}
function ajWindTrees() {
  return `${tree(270, 140, 0.55, C.tree)}${tree(330, 142, 0.6, C.tree)}
    <path d="M256,80 q20,-8 40,0 t40,0 M262,112 q20,-8 40,0 t40,0" stroke="#d9efff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`;
}

// Pig loves mud.
function ajMud(x, y, w = 80) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w / 4.5}" fill="#8a5a36"/><ellipse cx="${x - w * 0.3}" cy="${y - 3}" rx="${w * 0.25}" ry="${w / 14}" fill="#a8744a"/>
    <circle cx="${x + w * 0.4}" cy="${y - 2}" r="3" fill="#a8744a"/>`;
}
function ajMudSpots(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="-12" cy="-22" rx="6" ry="4" fill="#8a5a36"/><ellipse cx="8" cy="-14" rx="7" ry="4" fill="#8a5a36"/><ellipse cx="14" cy="-28" rx="4" ry="3" fill="#8a5a36"/><circle cx="-4" cy="-8" r="3" fill="#8a5a36"/>`);
}
function ajBubbles(x, y) {
  return [[0, 0, 7], [14, -14, 5], [-10, -22, 4], [6, -32, 6]].map(([a, b, r]) => `<circle cx="${x + a}" cy="${y + b}" r="${r}" fill="#fff" opacity=".75" stroke="#bfe3ff" stroke-width="1.4"/>`).join('');
}
function ajTub(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-50,-36 H50 L42,0 H-42 Z" fill="#9aa8b8"/><ellipse cx="0" cy="-36" rx="50" ry="8" fill="#bfe3ff"/><path d="M-46,-20 H46" stroke="#7a8898" stroke-width="3"/>`);
}

// The lark and her babies.
function ajLark(x, y, s = 1, o = {}) {
  return ahBird(x, y, s, { color: '#b08a5a', ...o });
}
function ajNestBabies(x, y, s = 1) {
  return uNest(x, y, s) + ajLark(x - 12 * s, y - 10 * s, 0.55 * s) + ajLark(x + 12 * s, y - 10 * s, 0.55 * s, { flip: true });
}

// The straw hats and the stone statues.
function ajKasa(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-26,0 Q0,-28 26,0 Z" fill="#d9b25a"/><path d="M-26,0 H26" stroke="#a8803a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-14,-4 L0,-20 M14,-4 L0,-20 M0,-2 V-20" stroke="#b89040" stroke-width="1.2"/>`);
}
function ajStatue(x, y, s = 1, { hat = false, walk = false } = {}) {
  const top = hat ? ajKasa(0, -62, 0.85) : '<ellipse cx="0" cy="-66" rx="12" ry="5" fill="#fff"/><ellipse cx="0" cy="-42" rx="14" ry="3" fill="#fff"/>';
  const feet = walk ? '<ellipse cx="-8" cy="0" rx="7" ry="3" fill="#7a8088"/><ellipse cx="10" cy="-3" rx="7" ry="3" fill="#7a8088"/>' : '<rect x="-20" y="-4" width="40" height="6" rx="2" fill="#7a8088"/>';
  return wrap(x, y, s, false, `${feet}<path d="M-16,-2 V-34 Q-16,-44 0,-44 Q16,-44 16,-34 V-2 Z" fill="#9aa0a8"/>
    <circle cx="0" cy="-54" r="12" fill="#a8aeb6"/><path d="M-6,-55 q2,2 4,0 M2,-55 q2,2 4,0 M-3,-49 q3,2 6,0" stroke="#5a6068" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M-6,-30 Q0,-24 6,-30" stroke="#7a8088" stroke-width="1.6" fill="none"/>${top}`);
}
function ajStatues(x, y, n = 6, s = 1, o = {}) {
  let out = '';
  for (let k = 0; k < n; k++) out += ajStatue(x + k * 44 * s, y + (k % 2) * 4, s, typeof o === 'function' ? o(k) : o);
  return out;
}
function ajHatStack(x, y, s = 1, n = 5) {
  let out = '';
  for (let k = 0; k < n; k++) out += ajKasa(x, y - k * 7 * s, s);
  return out;
}
function ajGifts(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-50,0 V-26 Q-36,-38 -22,-26 V0 Z" fill="#e8e0cc"/><path d="M-46,-24 H-26" stroke="#a8803a" stroke-width="2"/>
    <path d="M-12,-4 q14,-16 34,-6 q-4,8 -14,10 Z" fill="#7aa6d9"/><circle cx="16" cy="-8" r="1.6" fill="${C.ink}"/>
    <rect x="28" y="-24" width="30" height="24" rx="3" fill="#c45a4a"/><path d="M28,-12 H58" stroke="#e8a03a" stroke-width="2"/>`);
}
function ajFootsteps(x, y, n = 6) {
  let o = '';
  for (let k = 0; k < n; k++) o += `<ellipse cx="${x + k * 26}" cy="${y + (k % 2) * 8}" rx="6" ry="3" fill="#c9d2e4"/>`;
  return o;
}

// The blue jackal.
const AJ_BLUE = { body: '#4a7fd0', dark: '#2f5fa8', light: '#cfe0ff' };
function ajJackal(x, y, s = 1, o = {}) {
  return fox(x, y, s, { body: '#c9a46a', dark: '#9a7a48', light: '#f2e4c8', ...o });
}
function ajBlueJackal(x, y, s = 1, o = {}) {
  return fox(x, y, s, { ...AJ_BLUE, ...o });
}
function ajVat(x, y, s = 1, { splash = false } = {}) {
  return wrap(x, y, s, false, `<path d="M-44,-56 H44 L36,0 H-36 Z" fill="#8a6a4a"/><ellipse cx="0" cy="-56" rx="44" ry="9" fill="#2f5fc0"/>
    <path d="M-40,-34 H40 M-38,-14 H38" stroke="#6a4a30" stroke-width="3"/>
    ${splash ? '<path d="M-20,-62 q-6,-20 4,-30 M0,-64 q0,-24 6,-34 M20,-62 q8,-16 14,-22" stroke="#4a7fd0" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-90" r="4" fill="#4a7fd0"/><circle cx="34" cy="-88" r="3.4" fill="#4a7fd0"/>' : ''}`);
}
function ajTown() {
  return `${ground(240, '#d9c49a')}${house(60, 236, 1, { lit: false })}${house(150, 232, 0.8, { lit: false })}${house(350, 238, 1.1, { lit: false })}`;
}
function ajCrown(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-14,0 L-14,-14 L-7,-6 L0,-18 L7,-6 L14,-14 L14,0 Z" fill="${C.gold || '#f2c14e'}"/><circle cx="0" cy="-6" r="2.4" fill="#d9303f"/>`);
}
function ajHowl(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 q10,-6 20,0 M4,-12 q14,-8 28,0 M8,-24 q18,-10 36,0" stroke="#fff4c4" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>`);
}

// How many stars?
function ajLyingBear(x, y, s = 1, { flip = false, small = false } = {}) {
  const c = small ? '#b9875a' : '#8a5a36';
  return wrap(x, y, s, flip, `<ellipse cx="0" cy="-12" rx="42" ry="14" fill="${c}"/><circle cx="46" cy="-18" r="16" fill="${c}"/>
    <circle cx="44" cy="-34" r="6" fill="${c}"/><circle cx="58" cy="-30" r="6" fill="${c}"/><ellipse cx="58" cy="-14" rx="7" ry="5" fill="#e8c9a0"/>
    <circle cx="44" cy="-22" r="2.2" fill="${C.ink}"/><circle cx="52" cy="-26" r="2.2" fill="${C.ink}"/>
    <ellipse cx="-30" cy="-2" rx="12" ry="5" fill="${c}"/><ellipse cx="20" cy="-2" rx="10" ry="5" fill="${c}"/>`);
}
function ajPoint(x, y, len = 50, rot = -50) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="0" y="-4" width="${len}" height="8" rx="4" fill="#b9875a"/></g>`;
}
function ajNumbers(x, y, list) {
  return list.map(([t, a, b]) => ajSound(x + a, y + b, t, 15)).join('');
}

STORIES.push(
  {
    id: 'rooster-and-jewel',
    title: 'The Rooster and the Jewel',
    zhTitle: '公雞和寶石',
    category: 'aesop',
    release: '2027-02-24',
    minutes: 3,
    cover: scene(`${ajFarmyard()}${rooster(170, 266, 1.5)}${ajJewel(250, 262, 1.4)}${ajCorn(280, 280, 4)}`, { seed: 2200, sky: 'day' }),
    pages: [
      {
        en: 'A rooster was looking for food in the farmyard. Scratch, scratch, scratch went his feet.',
        zh: '一隻公雞在農場的院子裡找東西吃。他的腳抓呀、抓呀、抓呀。',
        art: scene(`${ajFarmyard()}${rooster(180, 266, 1.5)}${ajScratch(210, 284)}${ajScratch(270, 280)}`, { seed: 2201, sky: 'day' }),
      },
      {
        en: 'Suddenly, something shiny popped out of the dirt. It was a beautiful red jewel!',
        zh: '突然，有個亮晶晶的東西從土裡冒了出來。是一顆美麗的紅寶石！',
        art: scene(`${ajFarmyard()}${rooster(150, 266, 1.5)}${ajJewel(250, 268, 1.8)}`, { seed: 2202, sky: 'day' }),
      },
      {
        en: 'The hens came running. "Ooh! It shines like the sun!" they said. "You are so lucky!"',
        zh: '母雞們都跑了過來。「哇！它像太陽一樣閃亮！」她們說。「你好幸運喔！」',
        art: scene(`${ajFarmyard()}${rooster(130, 266, 1.4)}${ajJewel(210, 270, 1.4)}${mHen(290, 266, 1.5, { flip: true })}${mHen(350, 270, 1.3, { flip: true })}
          ${speech(240, 120, 150, 'So lucky!')}`, { seed: 2203, sky: 'day' }),
      },
      {
        en: 'The rooster looked at the jewel for a long time. "It is very pretty," he said. "But I cannot eat it."',
        zh: '公雞看著寶石看了好久。「它很漂亮，」他說，「可是我不能吃它。」',
        art: scene(`${ajFarmyard()}${rooster(160, 266, 1.6)}${ajJewel(240, 272, 1.2, false)}${speech(60, 110, 170, 'I cannot eat it.')}`, { seed: 2204, sky: 'day' }),
      },
      {
        en: '"One small seed of corn is better for me than all the jewels in the world." And he went back to looking for his breakfast.',
        zh: '「對我來說，一粒小小的玉米，比全世界的寶石都還要好。」然後他又回去找他的早餐了。',
        art: scene(`${ajFarmyard()}${ajJewel(80, 278, 0.9, false)}${rooster(220, 266, 1.5, { flip: true })}${ajCorn(150, 282, 5)}${mHen(330, 268, 1.2)}`, { seed: 2205, sky: 'day' }),
      },
    ],
  },
  {
    id: 'chipmunk-acorns',
    title: "Chipmunk's Hidden Acorns",
    zhTitle: '花栗鼠藏橡實',
    category: 'friends',
    release: '2027-02-25',
    minutes: 4,
    senses: { hide: '藏起來' },
    cover: scene(`${ground(240, '#c9b25a')}${fAutumnTree(300, 240, 1.4)}${fLeaves(2210, 12)}${afChipmunk(150, 266, 1.6)}${ajAcorns(210, 276, 4)}`, { seed: 2210, sky: 'day' }),
    pages: [
      {
        en: 'In autumn, Chipmunk found lots of acorns. "I will hide them for the winter," he said.',
        zh: '秋天到了，花栗鼠找到好多橡實。「我要把它們藏起來，留到冬天吃。」他說。',
        art: scene(`${ground(240, '#c9b25a')}${fAutumnTree(90, 240, 1.4)}${fLeaves(2211, 12)}${afChipmunk(200, 266, 1.6)}${ajAcorns(250, 278, 5)}`, { seed: 2211, sky: 'day' }),
      },
      {
        en: 'He dug a hole by the big rock and put an acorn in. He dug a hole by the fence and put an acorn in. He hid acorns everywhere!',
        zh: '他在大石頭旁邊挖了一個洞，放進一顆橡實。他在籬笆旁邊挖了一個洞，又放進一顆橡實。他到處都藏了橡實！',
        art: scene(`${ground(240, '#c9b25a')}${ajFence(230, 400, 250)}${rock(80, 262, 1.3)}${ajHole(140, 276)}${pAcorn(140, 268, 2)}${ajHole(300, 280)}${afChipmunk(220, 272, 1.4)}${pAcorn(290, 262, 2)}`, { seed: 2212, sky: 'day' }),
      },
      {
        en: 'Winter came, and snow covered the ground. Chipmunk found some acorns, but he could not remember where the others were.',
        zh: '冬天來了，雪蓋住了地面。花栗鼠找到了一些橡實，可是他想不起來其他的藏在哪裡。',
        art: scene(`${aiSnowGround(240)}${rock(80, 262, 1.3)}<path d="M50,240 q30,-12 60,0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>${afChipmunk(220, 272, 1.4)}${ajAcorns(262, 272, 2)}${kThink(180, 150, '?')}`, { seed: 2213, sky: 'snow' }),
      },
      {
        en: '"Oh well," said Chipmunk. "I still have enough to eat." And he shared some with his friend Bird.',
        zh: '「沒關係，」花栗鼠說。「我的還夠吃。」他還分了一些給他的朋友小鳥。',
        art: scene(`${aiSnowGround(240)}${wSnowTree(320, 244, 1)}${afChipmunk(150, 272, 1.4)}${ajAcorns(196, 274, 3)}${ahBird(250, 268, 1.3, { flip: true, color: '#d9473f' })}`, { seed: 2214, sky: 'snow' }),
      },
      {
        en: 'In spring, Chipmunk saw tiny green plants everywhere. "Look!" said Bird. "Your lost acorns are growing into little trees!"',
        zh: '春天到了，花栗鼠看見到處都冒出小小的綠芽。「你看！」小鳥說。「你弄丟的橡實，正在長成小樹呢！」',
        art: scene(`${ground(240, C.grassDay)}${flowers(2215, 276, 8)}${rock(80, 262, 1.3)}${aiSprout(130, 270, 1.4)}${aiSprout(300, 268, 1.6)}${aiSprout(360, 280, 1.2)}${afChipmunk(210, 274, 1.4)}${ahBird(260, 190, 1.3, { color: '#d9473f' })}`, { seed: 2215, sky: 'day' }),
      },
    ],
  },
  {
    id: 'duckling-first-swim',
    title: "Little Duck's First Swim",
    zhTitle: '小鴨第一次游泳',
    category: 'friends',
    release: '2027-02-26',
    minutes: 4,
    cover: scene(`${hPond(200)}${hLily(300, 236, 1)}${duck(170, 236, 1.5)}${duck(230, 240, 0.9)}${ajRipples(230, 242, 26)}${iFrog(310, 232, 0.8, { flip: true })}`, { seed: 2220, sky: 'day' }),
    pages: [
      {
        en: 'Mother Duck and her four ducklings walked to the pond. "Today we will learn to swim!" said Mother Duck.',
        zh: '鴨媽媽帶著四隻小鴨走到池塘邊。「今天我們要學游泳！」鴨媽媽說。',
        art: scene(`${hPond(200)}${ground(250, C.grassDay)}${duck(110, 272, 1.5)}${duck(170, 276, 0.8)}${duck(205, 278, 0.8)}${duck(240, 278, 0.8)}${duck(280, 280, 0.7)}`, { seed: 2221, sky: 'day' }),
      },
      {
        en: 'Splash! Splash! Splash! Three ducklings jumped in. But the smallest duckling stayed on the grass. "The water is too big," she said.',
        zh: '撲通！撲通！撲通！三隻小鴨跳進水裡。可是最小的小鴨留在草地上。「水太大了。」她說。',
        art: scene(`${hPond(200)}${ground(256, C.grassDay)}${duck(120, 230, 0.8)}${ajSplashes(120, 236, 0.8)}${duck(180, 226, 0.8)}${ajSplashes(180, 232, 0.8)}${duck(240, 232, 0.8)}${ajSplashes(240, 238, 0.8)}${duck(320, 282, 0.7, { flip: true })}`, { seed: 2222, sky: 'day' }),
      },
      {
        en: 'Frog looked up from a lily pad. "Do you want to try with one foot first?" he asked kindly.',
        zh: '青蛙從荷葉上抬起頭。「要不要先放一隻腳試試看？」他溫柔的問。',
        art: scene(`${hPond(200)}${ground(256, C.grassDay)}${hLily(190, 238, 1.2)}${iFrog(190, 232, 0.9)}${duck(290, 282, 0.9, { flip: true })}${speech(60, 120, 190, 'Try one foot first?')}`, { seed: 2223, sky: 'day' }),
      },
      {
        en: 'The little duckling put one foot in the water. It was cool and nice. Then she put in the other foot.',
        zh: '小鴨把一隻腳放進水裡。水涼涼的，很舒服。接著她把另一隻腳也放進去。',
        art: scene(`${hPond(200)}${ground(262, C.grassDay)}${duck(240, 262, 1.1, { flip: true })}${ajRipples(220, 266, 24)}${hLily(110, 236, 1)}${iFrog(110, 230, 0.8)}`, { seed: 2224, sky: 'day' }),
      },
      {
        en: 'Soon she was swimming next to her mother. Paddle, paddle, paddle! "I did it!" she said. "Thank you, Frog!"',
        zh: '很快的，她就在媽媽旁邊游來游去。划呀、划呀、划呀！「我做到了！」她說。「謝謝你，青蛙！」',
        art: scene(`${hPond(200)}${duck(160, 238, 1.4)}${duck(230, 244, 0.8)}${ajRipples(230, 246, 24)}${hLily(320, 236, 1)}${iFrog(320, 230, 0.8, { flip: true })}${speech(160, 110, 110, 'I did it!')}`, { seed: 2225, sky: 'day' }),
      },
    ],
  },
  {
    id: 'late-little-star',
    title: 'The Little Star Who Was Late',
    zhTitle: '遲到的小星星',
    category: 'stars',
    release: '2027-02-27',
    minutes: 4,
    cover: scene(`${ajStarPath(80, 160, 250, 95, 7)}${starKid(250, 95, 0.9)}${starKid(150, 150, 0.6, { mood: 'happy' })}${ground(260, C.grass)}${house(80, 262, 0.7)}`, { seed: 2230, showMoon: true }),
    pages: [
      {
        en: 'Every night, the stars came out one by one. But one little star was still asleep behind a cloud.',
        zh: '每天晚上，星星一顆一顆的出來。可是有一顆小星星，還在雲朵後面睡覺。',
        art: scene(`${ajSleepCloud(260, 170, 1)}${starKid(262, 140, 0.55, { mood: 'sleepy' })}${dZ(300, 110, 16)}${ground(262, C.grass)}`, { seed: 2231, showMoon: true }),
      },
      {
        en: '"Wake up!" said the Moon. "It is time to shine!" The little star opened her eyes. "Oh no, I am late!"',
        zh: '「醒醒！」月亮說。「該發光囉！」小星星睜開眼睛。「糟糕，我遲到了！」',
        art: scene(`${moonFace(110, 90, 40, { mood: 'happy' })}${ajSleepCloud(270, 176, 1)}${starKid(272, 138, 0.6, { mood: 'sad' })}${speech(200, 60, 140, 'Oh no, I am late!')}${ground(262, C.grass)}`, { seed: 2232, showMoon: false }),
      },
      {
        en: 'She hurried across the sky. But her place was far away, and she was very small.',
        zh: '她趕快飛過天空。可是她的位置好遠，她又那麼小。',
        art: scene(`${fallingTrail(330, 160, 250, 150)}${starKid(240, 150, 0.5)}<circle cx="60" cy="70" r="14" fill="none" stroke="${C.star}" stroke-width="2" stroke-dasharray="4 4"/>${ground(262, C.grass)}`, { seed: 2233, showMoon: true }),
      },
      {
        en: 'A big star saw her. "Hold on to my light," he said. The other stars made a bright path for her.',
        zh: '一顆大星星看見她。「抓住我的光。」他說。其他星星也排成一條亮亮的小路給她。',
        art: scene(`${ajStarPath(110, 90, 300, 160, 8)}${starKid(100, 80, 1)}${starKid(300, 160, 0.5)}${ground(262, C.grass)}`, { seed: 2234, showMoon: true }),
      },
      {
        en: 'The little star reached her place and began to shine. Down below, a girl looked up from her window and smiled. "There you are!"',
        zh: '小星星到了她的位置，開始發光。在下面，有個女孩從窗戶往上看，笑了。「你在這裡！」',
        art: scene(`${starKid(110, 70, 0.6, { glow: 1.6 })}${ground(262, C.grass)}${house(260, 266, 1.4)}${person(200, 274, 0.9, { hairStyle: 'braids', top: '#f2a0b8' })}${speech(150, 120, 140, 'There you are!')}`, { seed: 2235, showMoon: true }),
      },
    ],
  },
  {
    id: 'what-is-that-sound',
    title: 'What Is That Sound?',
    zhTitle: '那是什麼聲音？',
    category: 'sleepy',
    release: '2027-02-28',
    minutes: 3,
    cover: scene(`${ajBedroom()}${owl(330, 130, 0.5)}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3, { eyes: 'closed' })}${cat(180, 248, 0.9)}${ajSound(150, 120, 'Hoo, hoo!', 20)}`, { seed: 2240, sky: 'indoor' }),
    pages: [
      {
        en: 'Kitten was in bed, but she could not sleep. "Hoo, hoo!" "Mama, what is that sound?"',
        zh: '小貓躺在床上，可是睡不著。「呼、呼！」「媽媽，那是什麼聲音？」',
        art: scene(`${ajBedroom()}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3, { eyes: 'closed' })}${cat(180, 248, 0.9)}${ajSound(300, 180, 'Hoo, hoo!', 20)}`, { seed: 2241, sky: 'indoor' }),
      },
      {
        en: '"That is Owl," said Mama Cat. "He is saying hello to the night."',
        zh: '「那是貓頭鷹。」貓媽媽說。「他在跟夜晚打招呼。」',
        art: scene(`${ajBedroom()}${branch(250, 120, 110)}${owl(310, 118, 0.55)}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3)}${cat(180, 248, 0.9)}`, { seed: 2242, sky: 'indoor' }),
      },
      {
        en: '"Whoosh, whoosh!" "Mama, what is that?" "That is the wind. It is singing to the trees."',
        zh: '「咻、咻！」「媽媽，那是什麼？」「那是風。它在唱歌給樹聽。」',
        art: scene(`${ajBedroom()}${ajWindTrees()}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3)}${cat(180, 248, 0.9)}${ajSound(150, 120, 'Whoosh!', 20)}`, { seed: 2243, sky: 'indoor' }),
      },
      {
        en: '"Tap, tap, tap!" "Mama, and that?" "That is the rain. It is giving the flowers a drink."',
        zh: '「滴、滴、滴！」「媽媽，那個呢？」「那是雨。它在給花喝水。」',
        art: scene(`${ajBedroom()}${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${258 + k * 18},${60 + (k % 3) * 22} l-4,12" stroke="#bfe3ff" stroke-width="2" stroke-linecap="round"/>`).join('')}${flower(280, 138, '#f2708a', 0.6)}${flower(330, 138, '#f2c14e', 0.6)}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3)}${cat(180, 248, 0.9)}${ajSound(150, 120, 'Tap, tap, tap!', 20)}`, { seed: 2244, sky: 'indoor' }),
      },
      {
        en: '"Purr, purr." "Mama, what is that soft sound?" Mama Cat smiled. "That is you, my little one. You are getting sleepy."',
        zh: '「呼嚕、呼嚕。」「媽媽，那個輕輕的聲音是什麼？」貓媽媽笑了。「那是你呀，我的小寶貝。你想睡囉。」',
        art: scene(`${ajBedroom()}${ajCatBed(150, 262, 1)}${cat(110, 246, 1.3, { eyes: 'closed' })}${cat(180, 248, 0.9, { eyes: 'closed' })}${ajSound(190, 190, 'purr...', 16)}${dZ(220, 160, 14)}`, { seed: 2245, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'pig-loves-mud',
    title: 'Pig Loves Mud',
    zhTitle: '愛玩泥巴的小豬',
    category: 'friends',
    release: '2027-03-01',
    minutes: 4,
    cover: scene(`${ground(240, C.grassDay)}${mBarn(330, 240, 0.8)}${ajMud(170, 274, 90)}${pig(170, 270, 1.5)}${ajMudSpots(170, 270, 1.5)}${duck(280, 276, 1.2, { flip: true })}`, { seed: 2250, sky: 'day' }),
    pages: [
      {
        en: 'Pig loved mud. Every morning, he rolled in the mud and sang a happy song.',
        zh: '小豬最愛泥巴了。每天早上，他都在泥巴裡打滾，唱著快樂的歌。',
        art: scene(`${ground(240, C.grassDay)}${mBarn(330, 240, 0.8)}${ajMud(170, 274, 90)}${pig(170, 270, 1.5)}${ajMudSpots(170, 270, 1.5)}${fNotes(230, 170)}`, { seed: 2251, sky: 'day' }),
      },
      {
        en: 'One day, Duck said, "Pig, there is a party at the farm today. You must be clean!"',
        zh: '有一天，鴨子說：「小豬，今天農場要開派對。你一定要洗乾淨！」',
        art: scene(`${ground(240, C.grassDay)}${kBunting(70)}${ajMud(130, 274, 70)}${pig(130, 270, 1.4)}${ajMudSpots(130, 270, 1.4)}${duck(270, 274, 1.4, { flip: true })}${speech(200, 120, 150, 'You must be clean!')}`, { seed: 2252, sky: 'day' }),
      },
      {
        en: 'So Pig took a bath. He was pink and clean. But he did not feel like himself. "I miss my mud," he said.',
        zh: '於是小豬洗了澡。他變得粉紅粉紅、乾乾淨淨。可是他覺得自己怪怪的。「我好想念我的泥巴。」他說。',
        art: scene(`${ground(240, C.grassDay)}${pig(180, 250, 1.2)}${ajTub(180, 280, 1.4)}${ajBubbles(110, 230)}${ajBubbles(250, 220)}${speech(220, 110, 150, 'I miss my mud.')}`, { seed: 2253, sky: 'day' }),
      },
      {
        en: 'At the party, it began to rain. Soon the whole farm was one big, muddy puddle!',
        zh: '派對上，開始下雨了。很快的，整個農場變成一個好大好大的泥巴水坑！',
        art: scene(`${aiRainSky()}${ground(240, '#6a9a5a')}${kBunting(70)}${ajMud(200, 276, 190)}${dRain(2254, 50)}${pig(110, 268, 1.2)}${duck(200, 272, 1.1)}${mHen(290, 270, 1.3, { flip: true })}`, { seed: 2254, sky: 'day' }),
      },
      {
        en: 'Everyone looked at Pig. "Show us how to play!" they said. So Pig jumped in first, and all his friends jumped in after him.',
        zh: '大家都看著小豬。「教我們怎麼玩！」他們說。於是小豬第一個跳下去，所有的朋友也跟著他跳下去。',
        art: scene(`${ground(240, C.grassDay)}${kBunting(70)}${ajMud(200, 276, 190)}${pig(140, 262, 1.4)}${ajMudSpots(140, 262, 1.4)}${ajSplashes(80, 278, 1.1)}${duck(230, 270, 1.1)}${ajMudSpots(230, 270, 0.7)}${mHen(310, 270, 1.3, { flip: true })}`, { seed: 2255, sky: 'day' }),
      },
    ],
  },
  {
    id: 'lark-and-farmer',
    title: 'The Lark and Her Babies',
    zhTitle: '雲雀和她的寶寶',
    category: 'aesop',
    release: '2027-03-02',
    minutes: 4,
    senses: { ready: '成熟了；好了', cut: '割' },
    cover: scene(`${mWheatField(250)}${ajNestBabies(200, 236, 1.3)}${ajLark(270, 150, 1.3)}`, { seed: 2260, sky: 'day' }),
    pages: [
      {
        en: 'A mother lark made her nest in a wheat field. Her babies grew bigger every day.',
        zh: '雲雀媽媽在麥田裡做了一個鳥巢。她的寶寶一天一天長大。',
        art: scene(`${mWheatField(250)}${ajNestBabies(200, 236, 1.3)}${ajLark(260, 206, 1)}`, { seed: 2261, sky: 'day' }),
      },
      {
        en: 'One day, the farmer came with his son. "The wheat is ready," he said. "Let us ask our neighbors to help cut it."',
        zh: '有一天，農夫和他的兒子來了。「麥子熟了。」他說。「我們請鄰居來幫忙割麥子吧。」',
        art: scene(`${mWheatField(250)}${rFarmer(110, 272, 1.1)}${person(170, 274, 0.9, { dress: false, top: '#4fb0a8' })}${ajNestBabies(320, 236, 1)}${speech(150, 70, 170, 'Ask our neighbors!')}`, { seed: 2262, sky: 'day' }),
      },
      {
        en: 'The baby larks were scared. But Mother Lark said, "Do not worry. The neighbors are busy. They will not come." She was right.',
        zh: '小雲雀好害怕。可是雲雀媽媽說：「別擔心。鄰居都很忙，他們不會來的。」她說對了。',
        art: scene(`${mWheatField(250)}${ajNestBabies(190, 236, 1.5)}${ajLark(270, 200, 1.2, { flip: true })}${speech(70, 100, 170, 'Do not worry.')}`, { seed: 2263, sky: 'dusk' }),
      },
      {
        en: 'A week later, the farmer came again. "Tomorrow," he said, "you and I will cut the wheat ourselves."',
        zh: '過了一個星期，農夫又來了。「明天，」他說，「你和我自己來割麥子。」',
        art: scene(`${mWheatField(250)}${rFarmer(120, 272, 1.1)}${person(180, 274, 0.9, { dress: false, top: '#4fb0a8' })}${ajNestBabies(320, 236, 1)}${speech(110, 70, 190, 'We will do it ourselves.')}`, { seed: 2264, sky: 'day' }),
      },
      {
        en: '"Now it is time to go," said Mother Lark. "When people do the job themselves, the job gets done." So the larks flew away to a new home.',
        zh: '「現在該搬家了。」雲雀媽媽說。「當人們自己動手做，事情就一定會做完。」於是雲雀們飛到新家去了。',
        art: scene(`${mWheatField(262)}${ajLark(150, 120, 1.4)}${ajLark(210, 150, 0.9)}${ajLark(250, 130, 0.9)}${tree(340, 250, 1.1, C.treeDay)}`, { seed: 2265, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'straw-hats-statues',
    title: 'The Straw Hats and the Stone Statues',
    zhTitle: '斗笠和石像',
    category: 'folk',
    release: '2027-03-03',
    minutes: 5,
    cover: scene(`${aiSnowGround(240)}${ajStatues(110, 266, 6, 0.9, { hat: true })}`, { seed: 2270, sky: 'snow' }),
    pages: [
      {
        en: 'A kind old man and his wife were very poor. On a cold winter day, they had no food at all.',
        zh: '有一對好心的老爺爺和老奶奶，生活很窮。在一個寒冷的冬天，他們家一點吃的也沒有。',
        art: scene(`${aiSnowGround(240)}${cottage(300, 244, 0.9, { material: 'sticks' })}${wOldMan(130, 270, 1.1)}${wOldWoman(190, 270, 1.05)}${bowl(240, 270, 0.8)}`, { seed: 2271, sky: 'snow' }),
      },
      {
        en: 'The old woman made five straw hats. "Sell these in town," she said, "and buy some rice."',
        zh: '老奶奶編了五頂斗笠。「把這些拿到鎮上去賣，」她說，「再買一些米回來。」',
        art: scene(`${wOldWoman(130, 270, 1.1)}${ajHatStack(210, 262, 1.1, 5)}${wOldMan(290, 270, 1.1, { flip: true })}${speech(80, 90, 150, 'Sell these hats.')}`, { seed: 2272, sky: 'indoor' }),
      },
      {
        en: 'But nobody bought a hat. On the way home, the old man saw six stone statues in the snow. "You must be so cold," he said.',
        zh: '可是沒有人買斗笠。回家的路上，老爺爺看見雪地裡有六尊石像。「你們一定很冷吧。」他說。',
        art: scene(`${aiSnowGround(240)}${ajStatues(150, 262, 6, 0.8)}${wOldMan(80, 272, 1.1)}${ajKasa(80, 182, 1)}${ajHatStack(110, 240, 0.7, 5)}`, { seed: 2273, sky: 'snow' }),
      },
      {
        en: 'He put a hat on each statue. For the last one, he gave his own hat. Then he walked home in the snow.',
        zh: '他幫每一尊石像戴上斗笠。最後一尊，他把自己的帽子給了它。然後他在雪中走回家。',
        art: scene(`${aiSnowGround(240)}${ajStatues(80, 262, 6, 0.8, { hat: true })}${wOldMan(340, 272, 1.1)}${ajFootsteps(300, 282, 2)}`, { seed: 2274, sky: 'snow' }),
      },
      {
        en: 'That night, they heard footsteps outside. In the morning, they found rice, fish and warm clothes by the door. Far away, six stone statues walked home in their hats.',
        zh: '那天晚上，他們聽見外面有腳步聲。早上，他們在門口發現了米、魚和暖暖的衣服。遠遠的，六尊石像戴著斗笠走回家去。',
        art: scene(`${aiSnowGround(240)}${cottage(90, 244, 0.9, { material: 'sticks' })}${wOldMan(160, 274, 1)}${wOldWoman(205, 274, 0.95)}${ajGifts(260, 272, 0.9)}${ajFootsteps(250, 288, 4)}${ajStatues(290, 222, 6, 0.4, { hat: true, walk: true })}`, { seed: 2275, sky: 'snow' }),
      },
    ],
  },
  {
    id: 'blue-jackal',
    title: 'The Blue Jackal',
    zhTitle: '藍色的胡狼',
    category: 'folk',
    release: '2027-03-04',
    minutes: 4,
    senses: { help: '忍住（could not help it：忍不住）' },
    cover: scene(`${ground(240, C.grassDay)}${tree(60, 240, 1.1, C.treeDay)}${ajBlueJackal(200, 266, 1.4)}${ajCrown(222, 196, 1)}${lion(320, 268, 1.1, { flip: true })}`, { seed: 2280, sky: 'day' }),
    pages: [
      {
        en: 'A hungry jackal went into a town to look for food. The dogs saw him and chased him!',
        zh: '一隻肚子餓的胡狼跑進城裡找東西吃。狗看見他，就追了過來！',
        art: scene(`${ajTown()}${ajJackal(240, 270, 1.2)}${dog(130, 272, 1.1)}${dog(70, 276, 1)}${wMotion(290, 250)}`, { seed: 2281, sky: 'day' }),
      },
      {
        en: 'The jackal ran and jumped into a big pot of blue dye. When he came out, he was blue from nose to tail.',
        zh: '胡狼一路跑，跳進一個裝滿藍色染料的大桶子。他爬出來的時候，從鼻子到尾巴都變成藍色了。',
        art: scene(`${ajTown()}${ajVat(140, 276, 1.2, { splash: true })}${ajBlueJackal(270, 272, 1.2)}`, { seed: 2282, sky: 'day' }),
      },
      {
        en: 'He ran back to the forest. The animals had never seen a blue animal before. "Who are you?" they asked.',
        zh: '他跑回森林。動物們從來沒看過藍色的動物。「你是誰？」他們問。',
        art: scene(`${ground(240, C.grassDay)}${tree(40, 240, 1.1, C.treeDay)}${tree(370, 240, 1.2, C.treeDay)}${ajBlueJackal(140, 268, 1.2)}${bear(260, 268, 1, { flip: true })}${bunny(320, 270, 1, { flip: true })}${speech(200, 110, 130, 'Who are you?')}`, { seed: 2283, sky: 'day' }),
      },
      {
        en: '"I am your new king!" said the jackal. The lion, the tiger and the bear all bowed to him. He got the best food every day.',
        zh: '「我是你們的新國王！」胡狼說。獅子、老虎和熊都向他鞠躬。他每天都吃最好的食物。',
        art: scene(`${ground(240, C.grassDay)}${rock(120, 262, 1.2)}${ajBlueJackal(120, 236, 1.1)}${ajCrown(140, 172, 0.9)}${lion(230, 270, 1)}${yTiger(300, 272, 1, { flip: true })}${bear(360, 272, 0.9, { flip: true })}${kApple(60, 276, 1.6)}`, { seed: 2284, sky: 'day' }),
      },
      {
        en: 'One night, the other jackals howled at the moon. The blue jackal could not help it. He howled, too! "He is just a jackal!" said the animals, and he ran away fast.',
        zh: '有一天晚上，其他胡狼對著月亮嚎叫。藍色胡狼忍不住，也跟著嚎叫起來！「他只是一隻胡狼！」動物們說，他只好趕快逃走了。',
        art: scene(`${ground(250, C.grass)}${ajJackal(320, 276, 0.8, { flip: true })}${ajJackal(370, 280, 0.7, { flip: true })}${ajBlueJackal(150, 274, 1.1)}${ajHowl(200, 200, 1.2)}${lion(60, 280, 0.8)}`, { seed: 2285, sky: 'night' }),
      },
    ],
  },
  {
    id: 'how-many-stars',
    title: 'How Many Stars?',
    zhTitle: '天上有幾顆星星？',
    category: 'stars',
    release: '2027-03-05',
    minutes: 3,
    senses: { pick: '選' },
    cover: scene(`${ground(250, C.grass)}${ajLyingBear(140, 270, 1.1)}${ajLyingBear(240, 272, 0.75, { small: true })}${ajStar(120, 70, 9)}${ajStar(150, 60, 7)}`, { seed: 2290, showMoon: true }),
    pages: [
      {
        en: 'Little Bear and Papa Bear lay on the grass and looked up at the night sky.',
        zh: '小熊和熊爸爸躺在草地上，抬頭看著夜空。',
        art: scene(`${ground(250, C.grass)}${tree(360, 250, 1, C.tree)}${ajLyingBear(140, 270, 1.1)}${ajLyingBear(240, 272, 0.75, { small: true })}`, { seed: 2291, showMoon: true }),
      },
      {
        en: '"How many stars are there?" asked Little Bear. "Let us count them," said Papa. "One, two, three, four..."',
        zh: '「天上有幾顆星星？」小熊問。「我們來數數看。」爸爸說。「一、二、三、四……」',
        art: scene(`${ground(250, C.grass)}${ajLyingBear(140, 270, 1.1)}${ajLyingBear(240, 272, 0.75, { small: true })}${ajPoint(274, 254, 30, -60)}${ajNumbers(0, 0, [['1', 90, 90], ['2', 150, 70], ['3', 210, 100], ['4', 270, 80]])}`, { seed: 2292, showMoon: true }),
      },
      {
        en: 'Little Bear counted to ten, then to twenty. But every time he looked again, he saw more stars.',
        zh: '小熊數到十，又數到二十。可是每次他再看一次，就看到更多星星。',
        art: scene(`${skyStars(2293, 50, 200)}${ground(250, C.grass)}${ajLyingBear(220, 272, 0.75, { small: true })}${ajNumbers(0, 0, [['10', 120, 120], ['20', 280, 110]])}`, { seed: 2293, showMoon: true }),
      },
      {
        en: '"There are too many!" Little Bear laughed. "I can never count them all."',
        zh: '「太多了！」小熊笑著說。「我永遠也數不完。」',
        art: scene(`${skyStars(2294, 70, 210)}${ground(250, C.grass)}${ajLyingBear(140, 270, 1.1)}${ajLyingBear(240, 272, 0.75, { small: true })}${speech(170, 150, 150, 'Too many!')}`, { seed: 2294, showMoon: true }),
      },
      {
        en: '"Then let us each pick one," said Papa. Little Bear pointed at a bright one. "That one is mine. And the one next to it is yours."',
        zh: '「那我們每人選一顆吧。」爸爸說。小熊指著一顆亮亮的星星。「那顆是我的。旁邊那顆是你的。」',
        art: scene(`${ground(250, C.grass)}${ajLyingBear(140, 270, 1.1)}${ajLyingBear(240, 272, 0.75, { small: true })}${ajPoint(274, 254, 40, -60)}${ajStar(310, 100, 12)}${ajStar(350, 120, 10)}<circle cx="310" cy="100" r="22" fill="${C.star}" opacity=".18"/><circle cx="350" cy="120" r="18" fill="${C.star}" opacity=".18"/>`, { seed: 2295, showMoon: false }),
      },
    ],
  },
);
