// Daily stories batch w (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with w to avoid clashing with other batches). Uses earlier batch helpers too.
const wSnowGround = '#eef3fa';
function wSnowTree(x, y, s = 1) { return tree(x, y, s, '#cfdde9'); }
// The mitten, lying on its side with the cuff (the opening) on the right. stretch makes it fatter.
function wMitten(x, y, s = 1, stretch = 1) {
  const rx = 40 * stretch, ry = 22 * stretch, cx0 = rx * 0.7;
  return wrap(x, y, s, false, `
    <ellipse cx="${-rx * 0.2}" cy="${-ry * 1.9}" rx="${9 * stretch}" ry="${15 * stretch}" transform="rotate(-25 ${-rx * 0.2} ${-ry * 1.9})" fill="#f4f4f8" stroke="#c9ccd8" stroke-width="2"/>
    <ellipse cx="0" cy="${-ry}" rx="${rx}" ry="${ry}" fill="#f4f4f8" stroke="#c9ccd8" stroke-width="2"/>
    <rect x="${cx0}" y="${-ry * 2 + 2}" width="18" height="${ry * 2 - 2}" rx="5" fill="#d9473f"/>
    <path d="M${cx0 + 6},${-ry * 2 + 5} v${ry * 2 - 8} M${cx0 + 12},${-ry * 2 + 5} v${ry * 2 - 8}" stroke="#fff" stroke-width="2"/>
    <ellipse cx="${cx0 + 18}" cy="${-ry}" rx="5" ry="${ry - 4}" fill="#5a3a3a"/>
    ${[-0.55, -0.15, 0.25].map((k) => `<path d="M${rx * k - 6},${-ry - 3} l6,6 l6,-6" stroke="#d6d8e2" stroke-width="2" fill="none"/>`).join('')}`);
}
function wNicki(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#4f86d6', legs: '#3a4a6a', hair: C.hairBrown, hat: 'cap', hatColor: '#d9473f', ...o });
}
function wBaba(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#8a5aa8', glasses: true, ...o });
}
function wYarn(x, y, s = 1) {
  return wrap(x, y, s, false, `<circle cx="0" cy="-10" r="10" fill="#f4f4f8" stroke="#c9ccd8" stroke-width="1.5"/><path d="M-7,-14 q7,-4 14,2 M-8,-8 q8,-4 15,3" stroke="#c9ccd8" stroke-width="1.2" fill="none"/>
    <path d="M-2,-22 l10,-16 M4,-22 l-4,-18" stroke="#9a6b3f" stroke-width="2" stroke-linecap="round"/>`);
}
function wMotion(x, y) {
  return `<path d="M${x},${y} h-22 M${x + 2},${y + 8} h-16 M${x},${y + 16} h-20" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
}

// Mother Holle.
function wGirl(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#f4a7c2', hair: C.hairGold, hairStyle: 'braids', ...o });
}
function wLazy(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#7aa6d9', hair: C.hairBlack, hairStyle: 'long', ...o });
}
function wHolle(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hair: '#f4f4f8', hairStyle: 'bun', top: '#7a9ad0', glasses: true, ...o });
}
function wFeatherBed(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-40" y="-26" width="80" height="34" rx="12" fill="#fff" stroke="#c9d6ea" stroke-width="2"/>
    <path d="M-14,-24 v30 M14,-24 v30" stroke="#c9d6ea" stroke-width="1.6" stroke-dasharray="3 3"/>`);
}
function wFeathers(seed, box = [40, 20, 360, 200], n = 22) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
    out += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="4" ry="2" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="#fff"/>`;
  }
  return out;
}
// The gate home. rain: 'gold' or 'tar' drops falling inside the arch.
function wGate(x, y, s = 1, rain = null) {
  let drops = '';
  if (rain) {
    const r = rng(rain === 'gold' ? 1261 : 1262);
    for (let i = 0; i < 26; i++) {
      const dx = -44 + r() * 88, dy = -150 + r() * 130;
      drops += rain === 'gold'
        ? `<circle cx="${dx.toFixed(0)}" cy="${dy.toFixed(0)}" r="3.4" fill="${C.gold}" stroke="#c99a2a" stroke-width="1"/>`
        : `<ellipse cx="${dx.toFixed(0)}" cy="${dy.toFixed(0)}" rx="3" ry="4.4" fill="#2b2430"/>`;
    }
  }
  return wrap(x, y, s, false, `<path d="M-70,0 V-130 Q-70,-190 0,-190 Q70,-190 70,-130 V0 H50 V-130 Q50,-170 0,-170 Q-50,-170 -50,-130 V0 Z" fill="#a8a2b0" stroke="#7f7a88" stroke-width="2"/>
    ${[-150, -110, -70, -30].map((by) => `<path d="M-70,${by} h20 M50,${by} h20" stroke="#7f7a88" stroke-width="2"/>`).join('')}${drops}`);
}
function wGoldDots(x, y, s = 1) {
  return [[-10, -40], [8, -30], [-4, -20], [12, -52], [-14, -58]].map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${3 * s}" fill="${C.gold}" stroke="#c99a2a" stroke-width="1"/>`).join('');
}
function wTarDots(x, y, s = 1) {
  return [[-10, -40], [8, -30], [-4, -20], [12, -52], [-14, -58], [2, -66], [-8, -10]].map(([a, b]) => `<ellipse cx="${x + a * s}" cy="${y + b * s}" rx="${3.4 * s}" ry="${4.4 * s}" fill="#2b2430"/>`).join('');
}

// The twelve months.
function wMaru(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#c9473f', hair: C.hairBrown, hairStyle: 'braids', ...o });
}
function wStepmother(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#5a4a7a', hair: C.hairBlack, hairStyle: 'bun', ...o });
}
function wStepsister(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#e8b84a', hair: C.hairBlack, hairStyle: 'long', ...o });
}
// Month i (0 = January): winter months are old with white beards, summer months are young.
const wMonthCols = ['#e8eef4', '#c9d6ea', '#8fd18f', '#a8e08a', '#f4a7c2', '#f2c14e', '#e8a03a', '#e58f4a', '#c9783a', '#a8603a', '#8a6a9a', '#b8c4dc'];
function wMonth(x, y, s = 1, i = 0, o = {}) {
  const old = i <= 1 || i >= 10;
  return person(x, y, s, { adult: true, dress: false, top: wMonthCols[i], legs: '#5a4a3a', hair: old ? C.hairGray : [C.hairBrown, C.hairGold, C.hairBlack][i % 3], beard: old ? '#f4f4f8' : null, ...o });
}
function wViolets(xs, y, s = 1) {
  return xs.map((x, k) => flower(x, y + (k % 2) * 4, '#8a5ac8', s)).join('');
}
function wBerry(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-5,-8 q5,-3 10,0 q0,8 -5,11 q-5,-3 -5,-11 Z" fill="#e0303a"/><path d="M-4,-9 l4,-3 l4,3" stroke="#3e9a55" stroke-width="2" fill="none"/>`);
}
function wBerries(seed, n = 16, box = [30, 236, 370, 290]) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) out += wBerry(box[0] + r() * (box[2] - box[0]), box[1] + r() * (box[3] - box[1]), 1.2);
  return out;
}

// The miller, his son and the donkey.
function wSon(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#7aa6d9', legs: '#5a4a3a', hair: C.hairBrown, ...o });
}
function wRoad(y = 245) {
  return `${ground(y, C.grassDay)}<path d="M0,${y + 25} Q200,${y + 5} 400,${y + 25} V${y + 50} Q200,${y + 30} 0,${y + 50} Z" fill="#d9c08a"/>`;
}
// The donkey tied upside down to a pole carried by two people.
function wCarry(x, y) {
  return `<g transform="translate(${x} ${y - 74}) scale(1 -1)">${donkey(0, 0, 1)}</g>
    <path d="M${x - 80},${y - 76} H${x + 80}" stroke="#7a4f2c" stroke-width="5" stroke-linecap="round"/>
    <path d="M${x - 18},${y - 76} v10 M${x + 18},${y - 76} v10" stroke="#c9b48a" stroke-width="2.5"/>`;
}

// Issun-boshi.
function wIssun(x, y, s = 1, { needle = true, ...o } = {}) {
  const t = s * 0.32;
  return `${person(x, y, t, { dress: false, top: '#3f7a4a', legs: '#2b2430', hair: C.hairBlack, hairStyle: 'bun', ...o })}
    ${needle ? `<path d="M${x + 5 * t},${y - 50 * t} l${30 * t},${-22 * t}" stroke="#c9ccd8" stroke-width="${Math.max(1.2, 3 * t)}" stroke-linecap="round"/>` : ''}`;
}
function wBowl(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-30,-20 Q-28,8 0,8 Q28,8 30,-20 Z" fill="#b5383a"/><ellipse cx="0" cy="-20" rx="30" ry="5" fill="#2b2430"/><path d="M-26,-12 q26,10 52,0" stroke="#e8b84a" stroke-width="2" fill="none"/>`);
}
function wChopstick(x, y, s = 1, angle = -30) {
  return wrap(x, y, s, false, `<g transform="rotate(${angle})"><rect x="0" y="-2" width="70" height="4" rx="2" fill="#c9a060"/></g>`);
}
function wJRoom() {
  let grid = '';
  for (let gx = 20; gx < 400; gx += 40) grid += `<path d="M${gx},20 V210" stroke="#a8885a" stroke-width="2"/>`;
  return `<rect width="400" height="300" fill="#f4ecd8"/>${grid}<path d="M0,20 H400 M0,80 H400 M0,145 H400" stroke="#a8885a" stroke-width="2"/>
    <rect y="210" width="400" height="90" fill="#cdbb7a"/>${[0, 100, 200, 300].map((tx) => `<rect x="${tx + 2}" y="212" width="96" height="86" fill="none" stroke="#a8984a" stroke-width="2"/>`).join('')}`;
}
function wOldMan(x, y, s = 1, o = {}) {
  return uOldMan(x, y, s, { top: '#6a7a9a', ...o });
}
function wOldWoman(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#a87a5a', ...o });
}
function wLord(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#3f5a9a', legs: '#2b2430', hair: C.hairBlack, hairStyle: 'bun', beard: C.hairBlack, ...o });
}
function wHime(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#f58ab0', hair: C.hairBlack, hairStyle: 'long', ...o });
}
function wMallet(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-3" y="-34" width="6" height="34" rx="2" fill="#9a6b3f"/><rect x="-16" y="-48" width="32" height="18" rx="6" fill="${C.gold}" stroke="#c99a2a" stroke-width="2"/>
    <circle cx="-16" cy="-39" r="3" fill="${C.red}"/><circle cx="16" cy="-39" r="3" fill="${C.red}"/>`);
}

STORIES.push(
  {
    id: 'the-mitten',
    title: 'The Mitten',
    zhTitle: '手套',
    category: 'folk',
    release: '2026-12-16',
    minutes: 5,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${wSnowTree(60, 246, 1.3)}${wSnowTree(350, 246, 1.2)}
      ${wMitten(200, 262, 1.5, 1.4)}
      ${mouse(262, 238, 0.7)}${iFrog(150, 214, 0.6)}${bunny(205, 200, 0.7)}`, { seed: 1251, sky: 'snow' }),
    pages: [
      {
        en: 'Grandma knitted a pair of white mittens for Nicki. "Do not lose them in the snow," she said.',
        zh: '奶奶幫尼奇織了一雙白色的手套。「不要在雪地裡弄丟喔，」她說。',
        art: scene(`
          ${kCabin(false)}
          ${wBaba(130, 266, 1.3, { arms: 'out' })}
          ${wYarn(80, 266, 1.2)}
          ${wNicki(240, 266, 1.3, { arms: 'out' })}
          ${wMitten(270, 220, 0.5)}`, { seed: 1252, sky: 'indoor' }),
      },
      {
        en: 'Nicki went out to play in the snow. But one mitten fell out of his pocket, and he did not see it.',
        zh: '尼奇出去雪地裡玩。可是有一隻手套從他的口袋掉出來，他沒有看到。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(50, 246, 1.2)}${wSnowTree(340, 246, 1.3)}
          ${wMitten(110, 266, 0.8)}
          ${wNicki(260, 266, 1.3, { arms: 'up' })}`, { seed: 1253, sky: 'snow' }),
      },
      {
        en: 'A little mouse found the mitten. "A warm house!" she said, and she crept inside. Then a frog hopped in, and a rabbit squeezed in too.',
        zh: '一隻小老鼠發現了手套。「一間溫暖的房子！」她說，然後鑽了進去。接著一隻青蛙跳進去，一隻兔子也擠了進去。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(50, 246, 1.2)}${wSnowTree(360, 246, 1.1)}
          ${wMitten(180, 266, 1.6)}
          ${mouse(248, 248, 0.7, { flip: true })}${iFrog(180, 210, 0.6)}${bunny(300, 266, 0.9, { flip: true })}
          ${speech(60, 120, 120, 'A warm house!')}`, { seed: 1254, sky: 'snow' }),
      },
      {
        en: 'A fox came by. "Let me in!" Then a big bear came. "Let me in too!" The mitten stretched and stretched.',
        zh: '一隻狐狸經過。「讓我進去！」接著來了一隻大熊。「也讓我進去！」手套被撐得越來越大、越來越大。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(40, 246, 1.1)}
          ${wMitten(170, 266, 1.6, 1.4)}
          ${mouse(250, 210, 0.6, { flip: true })}${iFrog(150, 178, 0.55)}${bunny(205, 186, 0.7)}
          ${fox(300, 266, 0.9, { flip: true })}${bear(360, 266, 1, { flip: true })}
          ${speech(270, 110, 110, 'Let me in!')}`, { seed: 1255, sky: 'snow' }),
      },
      {
        en: 'Last came a tiny ant. She crawled onto the bear\'s nose. "Ah... ah... ACHOO!" sneezed the bear.',
        zh: '最後來了一隻小小的螞蟻。她爬到熊的鼻子上。「哈……哈……哈啾！」熊打了一個大噴嚏。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wMitten(170, 266, 1.6, 1.5)}
          ${bear(240, 222, 1.1, { flip: true, eyes: 'closed' })}${hAnt(214, 192, 0.45, { flip: true })}
          ${fox(90, 214, 0.7)}
          ${speech(240, 90, 110, 'ACHOO!')}`, { seed: 1256, sky: 'snow' }),
      },
      {
        en: 'Everyone flew out of the mitten, high into the air! Then they all ran off in every direction.',
        zh: '大家都從手套裡飛了出來，飛得高高的！然後他們全都往四面八方跑走了。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wMitten(200, 266, 1.6, 1.5)}
          ${mouse(80, 120, 0.8)}${wMotion(60, 100)}
          ${iFrog(150, 70, 0.7)}${bunny(260, 80, 0.9, { flip: true })}
          ${fox(330, 160, 0.8, { flip: true })}${bear(110, 200, 0.9)}
          ${hAnt(210, 140, 0.5)}`, { seed: 1257, sky: 'snow' }),
      },
      {
        en: 'Nicki came back and found his mitten. It was very, very big now! Grandma looked at it and laughed. "What happened to your mitten?"',
        zh: '尼奇回來找到了他的手套。現在它變得好大好大！奶奶看了哈哈大笑。「你的手套怎麼了？」',
        art: scene(`
          ${kCabin(false)}
          ${wBaba(120, 266, 1.3, { arms: 'up' })}
          ${wNicki(210, 266, 1.3, { arms: 'out' })}
          ${wMitten(310, 266, 1, 1.6)}
          ${speech(70, 90, 50, 'Ha!')}`, { seed: 1258, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'mother-holle',
    title: 'Mother Holle',
    zhTitle: '霍勒太太',
    category: 'grimm',
    release: '2026-12-17',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${wFeathers(1261)}
      ${wHolle(140, 266, 1.4, { arms: 'out' })}
      ${wGirl(240, 266, 1.4, { arms: 'up' })}
      ${wFeatherBed(268, 160, 0.9)}`, { seed: 1261, sky: 'day' }),
    pages: [
      {
        en: 'A woman had two daughters. One girl was kind and worked hard. The other girl was lazy and only liked to rest.',
        zh: '一個媽媽有兩個女兒。一個女孩很善良，又很認真工作。另一個女孩很懶惰，只喜歡休息。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 1.1)}
          ${wGirl(120, 266, 1.3, { arms: 'out' })}${jBroom(140, 266, 1)}
          ${chair(220, 266, 1.1)}${wLazy(220, 262, 1.2, { eyes: 'closed' })}
          ${fZ(250, 150)}`, { seed: 1262, sky: 'day' }),
      },
      {
        en: 'One day, the kind girl dropped her spindle into the well. She jumped in after it, and she landed in a sunny meadow full of flowers.',
        zh: '有一天，善良的女孩把紡錘掉進井裡。她跟著跳下去，結果落在一片開滿花的、陽光燦爛的草地上。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${flowers(1263, 268, 14)}
          ${tree(60, 246, 1.2, C.treeDay)}
          ${wGirl(210, 266, 1.4, { arms: 'up' })}
          ${fSpindle(300, 262, 1.2)}`, { seed: 1263, sky: 'day' }),
      },
      {
        en: 'She came to an oven full of bread. "Take us out! We are done!" called the bread. So she took out every loaf.',
        zh: '她來到一個裝滿麵包的烤爐前。「把我們拿出來！我們烤好了！」麵包大叫。於是她把每一條麵包都拿了出來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${mOven(110, 262, 1.6)}
          ${wGirl(230, 266, 1.3, { arms: 'out', flip: true })}
          ${mBread(290, 266, 1.2)}${mBread(330, 268, 1.2)}
          ${speech(40, 70, 130, 'Take us out!')}`, { seed: 1264, sky: 'day' }),
      },
      {
        en: 'Then she came to an apple tree. "Shake me! My apples are ripe!" So she shook the tree until all the apples fell down.',
        zh: '接著她來到一棵蘋果樹前。「搖一搖我！我的蘋果熟了！」於是她搖呀搖，搖到所有的蘋果都掉下來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${vFruitTree(150, 250, 1.1)}
          ${uApple(110, 268, 1.2)}${uApple(190, 266, 1.2)}${uApple(150, 274, 1.2)}${uApple(150, 200, 1.1)}${uApple(120, 150, 1)}
          ${wGirl(260, 266, 1.3, { arms: 'up', flip: true })}
          ${speech(220, 60, 100, 'Shake me!')}`, { seed: 1265, sky: 'day' }),
      },
      {
        en: 'At last, she came to the house of old Mother Holle. Every day, the girl shook Mother Holle\'s feather bed hard. The feathers flew, and it snowed in the world below.',
        zh: '最後，她來到霍勒太太的家。每天，女孩都用力抖霍勒太太的羽毛被。羽毛飛呀飛，下面的世界就下起雪來了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 1.1)}
          ${wFeathers(1266)}
          ${wHolle(100, 266, 1.3)}
          ${wGirl(200, 266, 1.4, { arms: 'up' })}
          ${wFeatherBed(222, 166, 0.9)}`, { seed: 1266, sky: 'day' }),
      },
      {
        en: 'When it was time to go home, Mother Holle took her to a big gate. Gold rained down on her! "This is for working so hard," said Mother Holle.',
        zh: '要回家的時候，霍勒太太帶她到一扇大門前。金子像雨一樣落在她身上！「這是給你的，因為你那麼認真工作，」霍勒太太說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wGate(200, 266, 1.1, 'gold')}
          ${wGirl(200, 266, 1.3, { arms: 'up' })}${wGoldDots(200, 266, 1.3)}
          ${wHolle(320, 266, 1.3, { flip: true })}`, { seed: 1267, sky: 'day' }),
      },
      {
        en: 'The lazy sister wanted gold too. But she did not help the bread, the apples, or Mother Holle. At the gate, sticky black tar rained down on her instead! It took a very long time to wash it off.',
        zh: '懶惰的妹妹也想要金子。可是她沒有幫麵包、沒有幫蘋果，也沒有幫霍勒太太。到了大門口，落在她身上的卻是黏黏的黑焦油！她花了好久好久才洗乾淨。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wGate(200, 266, 1.1, 'tar')}
          ${wLazy(200, 266, 1.3, { arms: 'up' })}${wTarDots(200, 266, 1.3)}
          ${wHolle(320, 266, 1.3, { flip: true })}`, { seed: 1268, sky: 'day' }),
      },
    ],
  },
  {
    id: 'twelve-months',
    title: 'The Twelve Months',
    zhTitle: '十二個月',
    category: 'folk',
    release: '2026-12-18',
    minutes: 6,
    cover: scene(`
      ${ground(245, wSnowGround)}
      ${[0, 1, 2, 3, 4, 5].map((i) => wMonth(70 + i * 52, 240, 0.8, i * 2)).join('')}
      ${mFire(200, 268, 1.3)}
      ${wMaru(110, 280, 1.1, { arms: 'out' })}${wMonth(300, 280, 1.1, 0, { flip: true })}`, { seed: 1271, sky: 'night' }),
    pages: [
      {
        en: 'Marushka lived with her stepmother and her stepsister. They were unkind, and they made her do all the work.',
        zh: '瑪露絲卡跟繼母和繼姊住在一起。她們對她很壞，所有的工作都叫她做。',
        art: scene(`
          ${kCabin(false)}
          ${wMaru(110, 266, 1.3, { arms: 'out' })}${jBroom(130, 266, 1)}
          ${chair(250, 266, 1.1)}${wStepsister(250, 262, 1.2)}
          ${wStepmother(330, 266, 1.3, { flip: true })}`, { seed: 1272, sky: 'indoor' }),
      },
      {
        en: 'One snowy day, the stepsister said, "I want violets. Go and find some!" But violets do not grow in winter.',
        zh: '一個下雪天，繼姊說：「我想要紫羅蘭。去給我找一些來！」可是紫羅蘭冬天是不會開花的。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${wSnowTree(60, 246, 1.3)}${wSnowTree(330, 246, 1.4)}${wSnowTree(380, 246, 1.1)}
          ${wMaru(200, 266, 1.4)}${lBasket(222, 230, 0.9)}`, { seed: 1273, sky: 'snow' }),
      },
      {
        en: 'Marushka walked deep into the cold forest. On top of a hill, she saw a fire. Twelve men sat around it. They were the twelve months of the year.',
        zh: '瑪露絲卡走進冷冷的森林深處。在一座小山頂上，她看到一堆火。有十二個人圍著火坐著。他們是一年裡的十二個月。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${[1, 3, 5, 7, 9, 11].map((i, k) => wMonth(80 + k * 48, 238, 0.75, i)).join('')}
          ${[0, 2, 4].map((i, k) => wMonth(40 + k * 40, 270, 0.95, i)).join('')}
          ${[6, 8, 10].map((i, k) => wMonth(280 + k * 40, 270, 0.95, i, { flip: true })).join('')}
          ${mFire(200, 268, 1.3)}`, { seed: 1274, sky: 'night' }),
      },
      {
        en: 'Old January listened to her. Then he gave his stick to young March. The snow melted, and violets bloomed all around!',
        zh: '老一月聽完她的話，把他的手杖交給年輕的三月。雪融化了，四周開滿了紫羅蘭！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wViolets([40, 80, 120, 170, 230, 280, 330, 370], 272, 1.1)}
          ${wMonth(110, 262, 1.2, 0)}
          ${wMonth(200, 262, 1.2, 2, { arms: 'up' })}
          ${wMaru(300, 262, 1.3, { arms: 'out', flip: true })}${lBasket(278, 232, 0.9)}`, { seed: 1275, sky: 'day' }),
      },
      {
        en: 'Next, the stepsister wanted strawberries. June waved his stick, and the hill turned red with strawberries. Then she wanted apples, and September gave Marushka two red apples.',
        zh: '後來，繼姊又想要草莓。六月揮一揮手杖，山坡上就結滿了紅紅的草莓。接著她又想要蘋果，九月就給了瑪露絲卡兩顆紅蘋果。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${wBerries(1276)}
          ${wMonth(110, 262, 1.2, 5, { arms: 'up' })}
          ${wMonth(200, 262, 1.2, 8, { arms: 'out' })}${uApple(222, 220, 1.1)}${uApple(232, 226, 1.1)}
          ${wMaru(300, 262, 1.3, { flip: true })}`, { seed: 1276, sky: 'day' }),
      },
      {
        en: 'The stepmother and the stepsister ran to the hill to get more. They were rude to the months. January waved his stick, and a big snowstorm blew them all the way home, cold and shivering.',
        zh: '繼母和繼姊跑到山上想拿更多。她們對十二個月很沒禮貌。一月揮一揮手杖，一場大風雪把她們一路吹回家，冷得直發抖。',
        art: scene(`
          ${ground(245, wSnowGround)}
          ${snow(1277, 50)}
          ${uWind(40, 150, 1)}
          ${wStepmother(220, 266, 1.3, { arms: 'up' })}${wStepsister(300, 266, 1.3, { arms: 'up' })}
          ${wMonth(80, 266, 1.3, 0, { arms: 'up' })}`, { seed: 1277, sky: 'snow' }),
      },
      {
        en: 'They never asked for violets in winter again. And when spring came, Marushka found a little violet by her door. She smiled, because the months were her friends.',
        zh: '她們再也不敢在冬天要紫羅蘭了。到了春天，瑪露絲卡發現門邊開了一朵小小的紫羅蘭。她笑了，因為十二個月是她的好朋友。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(110, 246, 1.2)}
          ${wViolets([190, 210], 270, 1.2)}
          ${wMaru(270, 266, 1.4, { arms: 'out', flip: true })}
          ${tree(360, 246, 1.2, C.treeDay)}`, { seed: 1278, sky: 'day' }),
      },
    ],
  },
  {
    id: 'miller-son-donkey',
    title: 'The Miller, His Son and the Donkey',
    zhTitle: '父子騎驢',
    category: 'aesop',
    release: '2026-12-19',
    minutes: 5,
    cover: scene(`
      ${wRoad()}
      ${donkey(200, 270, 1.6)}
      ${mMiller(100, 270, 1.3)}${wSon(300, 270, 1.3, { flip: true })}`, { seed: 1281, sky: 'day' }),
    pages: [
      {
        en: 'A miller and his son were taking their donkey to the market to sell it. They walked beside the donkey along the road.',
        zh: '一個磨坊主人和他的兒子，要把驢子牽到市場去賣。他們走在驢子旁邊，沿著大路走。',
        art: scene(`
          ${wRoad()}
          ${mMill(350, 240, 0.8)}
          ${mMiller(90, 270, 1.3)}
          ${donkey(180, 270, 1.4)}
          ${wSon(270, 270, 1.2)}`, { seed: 1282, sky: 'day' }),
      },
      {
        en: 'Some girls laughed. "How silly! Why do you walk when one of you can ride?" So the father put his son on the donkey.',
        zh: '有幾個女孩笑了。「好傻喔！明明可以有一個人騎，為什麼要用走的？」於是爸爸讓兒子騎上驢子。',
        art: scene(`
          ${wRoad()}
          ${kFolk(300, 268, 1.1, 2, { flip: true, adult: false })}${kFolk(350, 268, 1.1, 4, { flip: true, adult: false, arms: 'up' })}
          ${mMiller(80, 270, 1.3)}
          ${wSon(170, 226, 1.1)}${donkey(170, 270, 1.4)}
          ${speech(260, 120, 100, 'How silly!')}`, { seed: 1283, sky: 'day' }),
      },
      {
        en: 'Then some old men said, "That lazy boy rides, and his poor old father walks!" So the son got down, and the father got on.',
        zh: '接著有幾個老爺爺說：「那個懶惰的孩子在騎驢，可憐的老爸爸卻在走路！」於是兒子下來，換爸爸騎上去。',
        art: scene(`
          ${wRoad()}
          ${uOldMan(300, 268, 1.2, { flip: true })}${uOldMan(355, 268, 1.2, { flip: true, top: '#a87a5a' })}
          ${mMiller(170, 222, 1.1)}${donkey(170, 270, 1.4)}
          ${wSon(80, 270, 1.2)}
          ${speech(250, 100, 120, 'Lazy boy!')}`, { seed: 1284, sky: 'day' }),
      },
      {
        en: 'Then some women said, "That poor little boy has to walk!" So the father pulled his son up, and they both rode the donkey.',
        zh: '後來有幾個太太說：「那個可憐的小男孩還要走路！」於是爸爸把兒子拉上來，兩個人一起騎驢子。',
        art: scene(`
          ${wRoad()}
          ${kFolk(300, 268, 1.1, 0, { flip: true })}${kFolk(355, 268, 1.1, 4, { flip: true, adult: true })}
          ${mMiller(156, 222, 1.05)}${wSon(190, 224, 1)}${donkey(170, 270, 1.4)}
          ${speech(240, 100, 130, 'Poor little boy!')}`, { seed: 1285, sky: 'day' }),
      },
      {
        en: 'Then a man said, "That poor donkey! You two should carry him!" So they tied the donkey\'s feet to a pole and carried him over a bridge.',
        zh: '接著有一個人說：「那頭可憐的驢子！你們兩個應該扛著牠才對！」於是他們把驢子的腳綁在一根竿子上，扛著牠過橋。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${kRiver(250)}
          <rect x="20" y="246" width="360" height="12" fill="#9a6b3f"/><path d="M20,246 H380" stroke="#7a4f2c" stroke-width="3"/>
          ${mMiller(110, 248, 1.2, { arms: 'up' })}${wSon(290, 248, 1.4, { arms: 'up', flip: true })}
          ${wCarry(200, 248)}`, { seed: 1286, sky: 'day' }),
      },
      {
        en: 'Everyone laughed so loudly that the donkey kicked and wriggled. Splash! He fell into the river, swam to the shore, and ran all the way home.',
        zh: '大家笑得好大聲，驢子又踢又扭。撲通！牠掉進河裡，游到岸邊，一路跑回家去了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${kRiver(250)}
          <rect x="20" y="246" width="360" height="12" fill="#9a6b3f"/>
          ${mMiller(110, 248, 1.2, { arms: 'up' })}${wSon(290, 248, 1.4, { arms: 'up', flip: true })}
          ${kSplash(200, 284, 1.4)}${donkey(350, 262, 0.6)}
          ${speech(150, 100, 90, 'Splash!')}`, { seed: 1287, sky: 'day' }),
      },
      {
        en: 'The miller sighed and said, "We tried to please everyone, and we pleased no one. Next time, we will think for ourselves."',
        zh: '磨坊主人嘆了一口氣說：「我們想讓每個人都滿意，結果誰也沒讓誰滿意。下一次，我們要自己想清楚。」',
        art: scene(`
          ${wRoad()}
          ${mMiller(140, 270, 1.4, { arms: 'out' })}
          ${wSon(240, 270, 1.3, { flip: true })}
          ${donkey(350, 250, 0.7)}`, { seed: 1288, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'issun-boshi',
    title: 'Issun-boshi, the One-Inch Boy',
    zhTitle: '一寸法師',
    category: 'folk',
    release: '2026-12-20',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${kRiver(232)}
      ${wBowl(200, 262, 1.4)}${wIssun(200, 244, 1.4)}
      ${wChopstick(222, 240, 1, -40)}`, { seed: 1291, sky: 'day' }),
    pages: [
      {
        en: 'An old man and an old woman wished for a child. One day, a baby boy came. He was only as big as a thumb! They named him Issun-boshi.',
        zh: '一對老爺爺和老奶奶希望有一個孩子。有一天，來了一個小男嬰。他只有大拇指那麼大！他們幫他取名叫一寸法師。',
        art: scene(`
          ${wJRoom()}
          ${wOldMan(110, 266, 1.3, { arms: 'out' })}
          ${wOldWoman(290, 266, 1.3, { arms: 'out', flip: true })}
          ${uTable(200, 266, 0.8)}${wIssun(200, 224, 1, { needle: false, arms: 'up' })}`, { seed: 1292, sky: 'indoor' }),
      },
      {
        en: 'When he grew up, Issun-boshi wanted to see the big city. He took a needle for a sword, a rice bowl for a boat, and a chopstick for an oar.',
        zh: '長大以後，一寸法師想去看看大城市。他拿一根針當作劍，一個飯碗當作船，一根筷子當作槳。',
        art: scene(`
          ${wJRoom()}
          ${wOldWoman(80, 266, 1.3)}
          ${wBowl(200, 270, 1.5)}${wChopstick(250, 276, 1, -10)}
          ${wIssun(300, 270, 1.3, { arms: 'up' })}`, { seed: 1293, sky: 'indoor' }),
      },
      {
        en: 'He sailed down the river in his rice bowl. The waves were big, but he was brave. "I am not afraid!" he said.',
        zh: '他坐在飯碗裡沿著河往下划。浪很大，可是他很勇敢。「我不怕！」他說。',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${uWaves(220, true)}
          ${wBowl(190, 250, 1.3)}${wIssun(190, 232, 1.4)}${wChopstick(206, 228, 0.9, 40)}
          ${speech(220, 120, 140, 'I am not afraid!')}`, { seed: 1294, sky: 'day' }),
      },
      {
        en: 'In the city, he worked for a kind lord. The lord\'s daughter liked the tiny, clever boy very much.',
        zh: '在城裡，他替一位和善的大人做事。大人的女兒很喜歡這個又小又聰明的男孩。',
        art: scene(`
          ${wJRoom()}
          ${wLord(110, 266, 1.4)}
          ${wHime(270, 266, 1.4, { arms: 'out', flip: true })}
          ${wIssun(248, 192, 1, { arms: 'up' })}`, { seed: 1295, sky: 'indoor' }),
      },
      {
        en: 'One day, a big oni jumped out and grabbed the princess. "Let her go!" shouted Issun-boshi. The oni laughed and swallowed him in one gulp!',
        zh: '有一天，一個大鬼跳出來抓住公主。「放開她！」一寸法師大叫。大鬼哈哈大笑，一口就把他吞下去了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(360, 246, 1.3, C.treeDay)}
          ${uOni(210, 270, 1.6, { arms: 'out' })}
          ${wHime(110, 270, 1.3, { arms: 'up' })}
          ${wIssun(290, 270, 1.2, { arms: 'up' })}
          ${speech(260, 90, 100, 'Let her go!')}`, { seed: 1296, sky: 'day' }),
      },
      {
        en: 'Inside the oni\'s tummy, Issun-boshi poked and poked with his needle. "Ouch! Ouch!" cried the oni. He spat the boy out and ran away.',
        zh: '在大鬼的肚子裡，一寸法師用針戳呀戳。「好痛！好痛！」大鬼大叫。他把男孩吐出來，就逃走了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uOni(300, 270, 1.4, { arms: 'up', flip: true, eyes: 'closed' })}
          ${wIssun(150, 270, 1.2, { arms: 'up' })}
          ${wHime(70, 270, 1.3)}
          ${speech(250, 70, 110, 'Ouch! Ouch!')}`, { seed: 1297, sky: 'day' }),
      },
      {
        en: 'The oni dropped a magic hammer. The princess shook it and said, "Grow!" Issun-boshi grew and grew, until he was as tall as anyone. Later, they got married.',
        zh: '大鬼掉下一把魔法小槌子。公主搖一搖它說：「變大！」一寸法師變呀變，變得跟大家一樣高。後來，他們結婚了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(50, 246, 1.2, C.treeDay)}
          ${wHime(150, 266, 1.4, { arms: 'up' })}${wMallet(174, 160, 1)}
          ${person(260, 266, 1.4, { adult: true, dress: false, top: '#3f7a4a', legs: '#2b2430', hair: C.hairBlack, hairStyle: 'bun', arms: 'out', flip: true })}
          ${jSparkles(1298, 8, [120, 60, 320, 200])}`, { seed: 1298, sky: 'day' }),
      },
    ],
  },
);
