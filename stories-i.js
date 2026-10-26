// Daily stories batch i (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with i to avoid clashing with other batches).
const iDay = '<rect width="400" height="300" fill="#ffc87a" opacity=".2"/>';

function iGinger(x, y, s = 1, { flip = false, eyes = 'open', run = false } = {}) {
  const shut = eyes === 'closed';
  const B = '#b9783d';
  const arms = run
    ? `<path d="M-8,-30 L-21,-42 M8,-30 L21,-42" stroke="${B}" stroke-width="7" stroke-linecap="round"/>`
    : `<path d="M-8,-30 L-21,-22 M8,-30 L21,-22" stroke="${B}" stroke-width="7" stroke-linecap="round"/>`;
  const legs = run
    ? `<path d="M-4,-14 L-14,-2 M4,-14 L14,-6" stroke="${B}" stroke-width="7" stroke-linecap="round"/>`
    : `<path d="M-4,-14 L-8,-2 M4,-14 L8,-2" stroke="${B}" stroke-width="7" stroke-linecap="round"/>`;
  return wrap(x, y, s, flip, `
    ${arms}${legs}
    <rect x="-11" y="-38" width="22" height="26" rx="9" fill="${B}"/>
    <circle cx="0" cy="-47" r="13" fill="${B}"/>
    <path d="M-10,-37 q4,3 8,0 q4,3 8,0 q4,3 4,0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${eye(-4.5, -48, shut, 2, '#3a2418')}${eye(4.5, -48, shut, 2, '#3a2418')}
    <path d="M-5,-42 q5,5 10,0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${cheek(-9, -43)}${cheek(9, -43)}
    <circle cx="0" cy="-30" r="2.2" fill="${C.red}"/><circle cx="0" cy="-23" r="2.2" fill="${C.red}"/>`);
}
function iCow(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-28,-40 Q-38,-30 -34,-16" stroke="#4a3a34" stroke-width="3" fill="none"/>
    <rect x="-22" y="-24" width="8" height="24" rx="3" fill="#e8e2dc"/><rect x="-10" y="-24" width="8" height="24" rx="3" fill="#d9d2cb"/>
    <rect x="8" y="-24" width="8" height="24" rx="3" fill="#e8e2dc"/><rect x="18" y="-24" width="8" height="24" rx="3" fill="#d9d2cb"/>
    <ellipse cx="0" cy="-34" rx="30" ry="17" fill="#fbf7f0"/>
    <ellipse cx="-12" cy="-38" rx="8" ry="6" fill="#4a3a34"/><ellipse cx="10" cy="-28" rx="7" ry="5" fill="#4a3a34"/>
    <path d="M24,-50 l-3,-9 M36,-50 l3,-9" stroke="#e9d7a8" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="30" cy="-44" rx="12" ry="13" fill="#fbf7f0"/>
    <ellipse cx="19" cy="-46" rx="5" ry="3" fill="#4a3a34" transform="rotate(-25 19 -46)"/>
    <ellipse cx="38" cy="-38" rx="8" ry="6.5" fill="#f4a7b9"/>
    <circle cx="36" cy="-38" r="1.2" fill="#c8607a"/><circle cx="41" cy="-38" r="1.2" fill="#c8607a"/>
    ${eye(31, -49, shut, 2)}${cheek(26, -42)}`);
}
function iHorse(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-28,-46 Q-46,-40 -42,-12 Q-34,-30 -26,-34 Z" fill="#4a2f1f"/>
    <rect x="-24" y="-32" width="7" height="32" rx="3" fill="#8a5530"/><rect x="-13" y="-32" width="7" height="32" rx="3" fill="#7a4a28"/>
    <rect x="10" y="-32" width="7" height="32" rx="3" fill="#8a5530"/><rect x="21" y="-32" width="7" height="32" rx="3" fill="#7a4a28"/>
    <rect x="-24" y="-5" width="7" height="5" fill="#3a2418"/><rect x="-13" y="-5" width="7" height="5" fill="#3a2418"/>
    <rect x="10" y="-5" width="7" height="5" fill="#3a2418"/><rect x="21" y="-5" width="7" height="5" fill="#3a2418"/>
    <ellipse cx="0" cy="-42" rx="30" ry="15" fill="#a8693a"/>
    <polygon points="14,-48 30,-44 36,-76 22,-80" fill="#a8693a"/>
    <path d="M18,-80 Q10,-66 16,-48" stroke="#4a2f1f" stroke-width="6" fill="none" stroke-linecap="round"/>
    <polygon points="24,-82 27,-93 32,-82" fill="#a8693a"/>
    <path d="M26,-84 L52,-68 Q56,-62 50,-58 L30,-62 Z" fill="#a8693a"/>
    <ellipse cx="51" cy="-62" rx="4" ry="3.5" fill="#d9a77a"/>
    ${eye(34, -72, shut, 2)}${cheek(36, -64)}`);
}
function iFrog(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  const G = '#5fae5a', L = '#a9d98a';
  return wrap(x, y, s, flip, `
    <ellipse cx="-11" cy="-6" rx="10" ry="7" fill="#4e9a4c"/><path d="M-18,-1 q-6,3 -2,4 h12" fill="#4e9a4c"/>
    <ellipse cx="0" cy="-12" rx="18" ry="12" fill="${G}"/>
    <ellipse cx="4" cy="-9" rx="11" ry="8" fill="${L}"/>
    <path d="M12,-4 L20,0" stroke="${G}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="9" cy="-22" rx="13" ry="9" fill="${G}"/>
    <circle cx="3" cy="-30" r="5.5" fill="${G}"/><circle cx="14" cy="-30" r="5.5" fill="${G}"/>
    ${shut ? `<path d="M0,-30 q3,3 6,0 M11,-30 q3,3 6,0" stroke="${C.ink}" stroke-width="1.6" fill="none"/>`
      : `<circle cx="3" cy="-30" r="3.6" fill="#fff"/><circle cx="14" cy="-30" r="3.6" fill="#fff"/><circle cx="4" cy="-30" r="1.8" fill="${C.ink}"/><circle cx="15" cy="-30" r="1.8" fill="${C.ink}"/>`}
    <path d="M6,-18 q8,5 16,0" stroke="#2f6a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${cheek(5, -20)}`);
}
function iBall(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <circle r="11" fill="${C.gold}"/><circle r="11" fill="none" stroke="#c99a2a" stroke-width="1.5"/>
    <path d="M-7,-5 Q-3,-9 2,-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M-10,3 Q0,8 10,2" stroke="#c99a2a" stroke-width="1.2" fill="none"/>`);
}
function iWell(x, y, s = 1) {
  const bricks = [-22, -8, 6, 20].map((bx) => `<path d="M${bx},-34 v34" stroke="#7f8796" stroke-width="1.2"/>`).join('')
    + '<path d="M-30,-22 h60 M-30,-11 h60" stroke="#7f8796" stroke-width="1.2"/>';
  return wrap(x, y, s, false, `
    <rect x="-27" y="-78" width="5" height="46" fill="#7a5a3a"/><rect x="22" y="-78" width="5" height="46" fill="#7a5a3a"/>
    <polygon points="-38,-76 0,-100 38,-76" fill="#9a4a3a"/>
    <path d="M0,-78 v26" stroke="#d9c9a0" stroke-width="1.5"/><rect x="-5" y="-54" width="10" height="9" rx="2" fill="#9a6b3f"/>
    <rect x="-32" y="-34" width="64" height="34" fill="#a3abba"/>${bricks}
    <ellipse cx="0" cy="-34" rx="32" ry="8" fill="#b8c0cf"/><ellipse cx="0" cy="-34" rx="25" ry="5.5" fill="#1d2b3f"/>`);
}
function iTable(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-48" y="-38" width="96" height="9" rx="3" fill="#b88a55"/>
    <rect x="-40" y="-29" width="7" height="29" fill="#9a6b3f"/><rect x="33" y="-29" width="7" height="29" fill="#9a6b3f"/>`);
}
function iPillow(x, y, s = 1, color = '#f4ecd8') {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-8" rx="24" ry="11" fill="${color}"/><path d="M-16,-12 Q0,-6 16,-12" stroke="#d9c9a8" stroke-width="1.5" fill="none"/>`);
}
function iBasket(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-12,-14 Q-12,-26 0,-26 Q12,-26 12,-14" stroke="#9a6b3f" stroke-width="2.5" fill="none"/>
    <path d="M-14,-14 L14,-14 L11,0 L-11,0 Z" fill="#c48a4a"/>
    ${[[-7, -17], [0, -19], [7, -17]].map(([bx, by]) => `<circle cx="${bx}" cy="${by}" r="3.6" fill="#c2335a"/>`).join('')}`);
}
// Gingerbread man sleeping in a cookie tin: his head peeks out, the tin hides his body.
function iTinBed(x, y, s = 1) {
  return `${iGinger(x, y - 14 * s, s * 1.1, { eyes: 'closed' })}
    ${wrap(x, y, s, false, `<rect x="-28" y="-34" width="56" height="34" rx="4" fill="#c9473f"/>
    <rect x="-28" y="-24" width="56" height="5" fill="${C.gold}"/><rect x="-28" y="-11" width="56" height="5" fill="${C.gold}"/>
    <path d="M-28,-34 Q0,-26 28,-34 L28,-30 Q0,-22 -28,-30 Z" fill="#7c8fd1"/>`)}`;
}
function iRain(seed, n = 45, box = [0, 0, 400, 260]) {
  const r = rng(seed);
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = box[0] + r() * (box[2] - box[0]), y = box[1] + r() * (box[3] - box[1]);
    o += `<path d="M${x.toFixed(0)},${y.toFixed(0)} l-3,10" stroke="#cfe8ff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`;
  }
  return o;
}
function iBolt(x, y, s = 1) {
  return wrap(x, y, s, false, `<polygon points="6,0 -8,22 0,22 -6,44 12,16 3,16 10,0" fill="#fff6a8"/>`);
}
function iWindow(x, y, w, h, { flash = false, seed = 5 } = {}) {
  return `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="4" fill="#d9b98f"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${flash ? '#6a7ab0' : '#1d2b53'}"/>
    ${iRain(seed, 14, [x + 4, y + 2, x + w - 2, y + h - 12])}
    ${flash ? iBolt(x + w * 0.55, y + 4, Math.min(w, h) / 70) : ''}
    <path d="M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}" stroke="#d9b98f" stroke-width="4"/>`;
}
function iRoom(dim = false) {
  return `<rect width="400" height="300" fill="${dim ? '#3a2e52' : '#4a3c63'}"/>
    <rect y="240" width="400" height="60" fill="${dim ? '#241a38' : '#2e2440'}"/><path d="M0,240H400" stroke="#1d1530" stroke-width="3"/>`;
}
function iHall() {
  return `<rect width="400" height="300" fill="#6e5e84"/>
    <path d="M0,60H400 M0,120H400 M0,180H400" stroke="#5c4d72" stroke-width="2" opacity=".6"/>
    <rect y="238" width="400" height="62" fill="#463652"/><path d="M0,238H400" stroke="#33253d" stroke-width="3"/>`;
}
function iFlash(x, y, s = 1, { flip = false, beam = 0, on = true } = {}) {
  const b = on
    ? `<polygon points="20,-10 150,${-48 - beam} 150,${28 - beam} 20,-4" fill="#fff3b0" opacity=".28"/>`
    : '';
  return wrap(x, y, s, flip, `${b}
    <rect x="-16" y="-14" width="26" height="10" rx="3" fill="#d94f4f"/>
    <polygon points="10,-17 21,-20 21,2 10,-1" fill="#8a8fa0"/>
    <ellipse cx="21" cy="-9" rx="2.5" ry="10" fill="${on ? '#fff3b0' : '#c9ccd8'}"/>`);
}
// Blanket fort (cutaway): the inside is open so people can sit in it.
function iFort(x, y, s = 1, { lit = true } = {}) {
  return wrap(x, y, s, false, `
    <path d="M-150,0 C-150,-150 -80,-172 0,-172 C80,-172 150,-150 150,0 Z" fill="#8f6ab8"/>
    <path d="M-100,-20 C-100,-110 -60,-150 -30,-160 M60,-158 C100,-140 120,-90 118,-20 M-6,-168 C-40,-130 -50,-80 -48,-30" stroke="#a98ad0" stroke-width="9" fill="none" opacity=".7"/>
    <path d="M-118,0 C-118,-118 -64,-142 0,-142 C64,-142 118,-118 118,0 Z" fill="${lit ? '#f1c47c' : '#5a4570'}" opacity="${lit ? 0.9 : 1}"/>
    <ellipse cx="-134" cy="-8" rx="26" ry="12" fill="#f4ecd8"/><ellipse cx="136" cy="-9" rx="26" ry="13" fill="#e58fa3"/>`);
}
function iMound(x, y, w, h, color = '#7c8fd1') {
  return `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="${h / 2.2}" fill="${color}"/>
    <path d="M${x - w / 2 + 8},${y - h * 0.55} h${w - 16}" stroke="#fff" stroke-width="2" opacity=".35"/>`;
}
function iNotes(pts) {
  return pts.map(([x, y, r]) => `<text x="${x}" y="${y}" font-size="24" fill="${C.star}" transform="rotate(${r} ${x} ${y})" font-family="sans-serif">&#9834;</text>`).join('');
}
const iMia = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'braids', hair: C.hairBrown, top: '#f4a7b9', ...o });
const iDad = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, top: '#5a7a9a', legs: '#3a4a5a', ...o });
const iWoman = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairGray, glasses: true, top: '#c4688a', ...o });
const iOldMan = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hairStyle: 'bald', beard: C.hairGray, top: '#7a8a5a', legs: '#5a4a3a', ...o });
const iPrincess = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'long', hair: C.hairGold, hat: 'crown', top: '#e58fa3', ...o });
const iKing = (x, y, s, o = {}) => person(x, y, s, { adult: true, hat: 'crown', beard: C.hairGray, hair: C.hairGray, top: '#8a3a5a', ...o });
const iPrince = (x, y, s, o = {}) => person(x, y, s, { dress: false, hat: 'crown', top: '#4a6aa8', legs: '#33405a', ...o });
// Lying down: rotate the person around its feet so the head points left.
const iLying = (fn, x, y, s, o = {}) => `<g transform="rotate(90 ${x} ${y})">${fn(x, y, s, { ...o, eyes: 'closed' })}</g>`;
// Water band for the river scenes.
const iRiver = (x0 = 230) => `
  <path d="M${x0 - 10},238 Q${x0 + 80},226 400,236 V300 H${x0 - 30} Z" fill="#3f78b8"/>
  <path d="M${x0 + 20},256 q12,-6 24,0 t24,0 M${x0 + 90},272 q12,-6 24,0 t24,0 M${x0 + 50},286 q12,-6 24,0 t24,0" stroke="#a9d3f5" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
const iBank = (xe = 240) => `<path d="M0,300 V228 Q120,205 ${xe - 20},236 Q${xe},262 ${xe - 24},300 Z" fill="${C.grassDay}"/>`;

STORIES.push(
  {
    id: 'gingerbread-man',
    title: 'The Gingerbread Man',
    zhTitle: '薑餅人',
    category: 'folk',
    release: '2026-10-29',
    minutes: 5,
    cover: scene(`
      ${tree(40, 250, 1.2, C.treeDay)}${tree(365, 248, 1.0, C.treeDay)}
      ${ground(235, C.grassDay)}${flowers(8)}
      ${iGinger(205, 262, 2.2, { run: true })}`, { seed: 201, sky: 'day' }),
    pages: [
      {
        en: 'An old woman and an old man lived in a small house. One day, the old woman made a gingerbread man. She gave him two raisin eyes and a big smile.',
        zh: '有一位老奶奶和一位老爺爺住在一間小房子裡。有一天，老奶奶做了一個薑餅人。她給他兩顆葡萄乾眼睛和一個大大的微笑。',
        art: scene(`
          ${tree(30, 250, 1.1, C.treeDay)}${house(335, 240, 1.2)}
          ${ground(240, C.grassDay)}
          ${iWoman(130, 268, 1.4)}
          ${iTable(250, 268, 1.3)}${iGinger(250, 218, 1.4)}`, { seed: 202, sky: 'day' }),
      },
      {
        en: 'She put him in the oven to bake. Soon he jumped out and ran away. "Run, run, as fast as you can! You can not catch me, I am the Gingerbread Man!"',
        zh: '她把他放進烤箱裡烤。不一會兒，他跳了出來，跑走了。「跑啊跑，用你最快的速度跑！你抓不到我，我是薑餅人！」',
        art: scene(`
          ${house(100, 245, 1.9)}
          ${ground(245, C.grassDay)}${flowers(9)}
          ${iGinger(285, 268, 1.7, { run: true })}`, { seed: 203, sky: 'day' }),
      },
      {
        en: 'The old woman and the old man ran after him. But the Gingerbread Man was too fast. "Run, run, as fast as you can!" he sang.',
        zh: '老奶奶和老爺爺追在他後面跑。可是薑餅人跑得太快了。「跑啊跑，用你最快的速度跑！」他唱著。',
        art: scene(`
          ${tree(370, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          <path d="M0,276 Q200,262 400,276" stroke="#d9b98f" stroke-width="10" opacity=".5" fill="none"/>
          ${iOldMan(55, 270, 1.3, { arms: 'up' })}${iWoman(140, 270, 1.3, { arms: 'up' })}
          ${iGinger(300, 266, 1.6, { run: true })}`, { seed: 204, sky: 'day' }),
      },
      {
        en: 'He ran past a cow. "Hello, little cookie," said the cow. "Where are you going?" "Run, run, as fast as you can!" sang the Gingerbread Man.',
        zh: '他跑過一頭乳牛身邊。「你好，小餅乾，」乳牛說，「你要去哪裡？」「跑啊跑，用你最快的速度跑！」薑餅人唱著。',
        art: scene(`
          ${tree(40, 250, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(10)}
          ${iGinger(100, 268, 1.6, { run: true })}
          ${iCow(285, 268, 1.5, { flip: true })}`, { seed: 205, sky: 'day' }),
      },
      {
        en: 'Next he ran past a horse. "Stop and play with me!" said the horse. But the Gingerbread Man just smiled and ran on and on.',
        zh: '接著，他跑過一匹馬身邊。「停下來跟我玩吧！」馬說。可是薑餅人只是笑一笑，繼續往前跑。',
        art: scene(`
          ${tree(360, 250, 1.3, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(11)}
          ${iGinger(95, 268, 1.6, { run: true })}
          ${iHorse(275, 268, 1.2, { flip: true })}`, { seed: 206, sky: 'day' }),
      },
      {
        en: 'Soon he came to a wide river. "Oh no," he said. "I can not swim. The water will make me soft and wet."',
        zh: '不久，他來到一條寬寬的河邊。「糟糕，」他說，「我不會游泳。水會把我弄得又軟又濕。」',
        art: scene(`
          <path d="M240,238 Q320,205 400,215 V240 Z" fill="${'#8fc97f'}"/>${tree(360, 232, 0.9, C.treeDay)}
          ${iRiver(230)}${iBank(240)}
          ${iGinger(110, 262, 1.7, { run: true })}`, { seed: 207, sky: 'day' }),
      },
      {
        en: 'A fox sat by the river with a basket of berries. "Hello," said the fox softly. "I only like berries. Jump on my back, and I will take you across."',
        zh: '一隻狐狸坐在河邊，身旁有一籃漿果。「你好，」狐狸輕聲說，「我只喜歡漿果。跳到我的背上來，我帶你過河。」',
        art: scene(`
          <path d="M240,238 Q320,205 400,215 V240 Z" fill="${'#8fc97f'}"/>${tree(360, 232, 0.9, C.treeDay)}
          ${iRiver(240)}${iBank(250)}
          ${iGinger(60, 264, 1.5)}
          ${iBasket(125, 266, 1.4)}
          ${fox(205, 266, 1.3, { flip: true })}`, { seed: 208, sky: 'day' }),
      },
      {
        en: 'The Gingerbread Man climbed onto the fox. The fox swam slowly and kept him dry. "Thank you, kind fox," he said.',
        zh: '薑餅人爬上狐狸的背。狐狸慢慢地游，沒有讓他淋濕。「謝謝你，善良的狐狸，」他說。',
        art: scene(`
          <path d="M0,238 Q40,215 80,222 V240 H0 Z" fill="${'#8fc97f'}"/>
          <path d="M330,238 Q360,212 400,218 V240 Z" fill="${'#8fc97f'}"/>
          ${iRiver(-20)}
          ${fox(200, 262, 1.3)}${iGinger(188, 210, 1.0)}
          <rect x="0" y="244" width="400" height="56" fill="#3f78b8" opacity=".72"/>
          <path d="M20,262 q12,-6 24,0 t24,0 M260,270 q12,-6 24,0 t24,0 M120,286 q12,-6 24,0 t24,0" stroke="#d9efff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`, { seed: 209, sky: 'day' }),
      },
      {
        en: 'The night grew cold. Across the river, he saw the little house with its warm window. "I want to go home," he said. The kind fox carried him back, and the old couple hugged him.',
        zh: '夜晚變冷了。在河的另一邊，他看見那間有溫暖窗光的小房子。「我想回家，」他說。善良的狐狸又揹他回去，老夫婦緊緊抱住了他。',
        art: scene(`
          ${house(345, 232, 1.2)}
          ${ground(240, C.grassDay)}
          ${fox(70, 266, 1.2)}${iGinger(160, 266, 1.3)}
          ${iWoman(255, 270, 1.3, { flip: true, arms: 'out' })}${iOldMan(325, 270, 1.3, { flip: true, arms: 'up' })}`, { seed: 210, sky: 'dusk' }),
      },
      {
        en: 'They made him a soft bed in a cookie tin. The Gingerbread Man yawned and smiled. He did not need to run now. "Good night, my friends," he whispered.',
        zh: '他們在一個餅乾盒裡為他做了一張軟軟的床。薑餅人打了個哈欠，笑了。他現在不用再跑了。「晚安，我的朋友們，」他輕聲說。',
        art: scene(`
          <rect width="400" height="300" fill="#7a5640"/><rect y="238" width="400" height="62" fill="#4d3427"/>
          <path d="M0,238H400" stroke="#3a281d" stroke-width="3"/>
          <rect x="150" y="50" width="100" height="80" rx="4" fill="#1d2b53" stroke="#d9b98f" stroke-width="6"/>
          <path d="M200 50V130M150 90H250" stroke="#d9b98f" stroke-width="4"/>
          <circle cx="226" cy="72" r="8" fill="${C.moon}"/>
          ${iWoman(80, 262, 1.5, { eyes: 'closed' })}${iOldMan(320, 262, 1.5, { flip: true, eyes: 'closed' })}
          ${iTinBed(200, 262, 1.5)}`, { seed: 211, showMoon: false }),
      },
    ],
  },
  {
    id: 'rainy-night-fort',
    title: 'The Rainy Night Fort',
    zhTitle: '雨夜的枕頭城堡',
    category: 'sleepy',
    release: '2026-10-30',
    minutes: 5,
    cover: scene(`
      ${iRoom()}${iWindow(40, 50, 90, 90, { flash: true, seed: 301 })}
      ${iFort(262, 262, 0.9)}
      ${iMia(245, 256, 1.0)}${iMound(245, 256, 50, 22, '#7c8fd1')}
      ${iFlash(280, 244, 0.8, { flip: false, beam: 20 })}`, { seed: 301, showMoon: false }),
    pages: [
      {
        en: 'Rain tapped on the window. Boom! Thunder rolled across the sky. Mia pulled her blanket up to her chin.',
        zh: '雨點輕輕敲著窗戶。轟！雷聲滾過天空。米雅把毯子拉到下巴。',
        art: scene(`
          ${iRoom()}${iWindow(50, 50, 100, 100, { flash: true, seed: 302 })}
          ${iMia(250, 255, 1.2)}${bed(270, 268, 1.5, '#7c8fd1')}`, { seed: 302, showMoon: false }),
      },
      {
        en: 'Mia could not sleep. She took her pillow and went to Dad. "I can not sleep," she whispered. "The storm is too loud."',
        zh: '米雅睡不著。她抱起枕頭去找爸爸。「我睡不著，」她小聲地說，「暴風雨太吵了。」',
        art: scene(`
          ${iRoom()}${iWindow(60, 50, 90, 90, { seed: 303 })}
          ${iDad(300, 258, 1.2)}${bed(300, 270, 1.4, '#5a8f7a')}
          ${iMia(130, 268, 1.5, { arms: 'out' })}${iPillow(158, 232, 1.2, '#f4ecd8')}`, { seed: 303, showMoon: false }),
      },
      {
        en: 'Dad smiled. "Let us build a fort!" They piled up pillows and lifted a big blanket over them. Up it went, soft and wide.',
        zh: '爸爸笑了。「我們來蓋一座城堡吧！」他們把枕頭堆高，再把一條大毯子舉到上面。毯子升起來，又軟又寬。',
        art: scene(`
          ${iRoom()}${iWindow(280, 45, 80, 80, { seed: 304 })}
          ${iPillow(200, 268, 1.6, '#f4ecd8')}${iPillow(200, 250, 1.4, '#e58fa3')}${iPillow(200, 234, 1.2, '#f4ecd8')}
          <path d="M138,172 Q175,110 215,150 Q250,175 266,204 L268,232 Q205,205 140,198 Z" fill="#8f6ab8"/>
          <path d="M160,160 Q200,140 240,175" stroke="#a98ad0" stroke-width="7" fill="none" opacity=".7"/>
          ${iDad(100, 268, 1.2, { arms: 'up' })}${iMia(300, 268, 1.1, { flip: true, arms: 'up' })}`, { seed: 305, showMoon: false }),
      },
      {
        en: 'At last the fort was ready. Dad gave Mia a flashlight. She crawled inside and turned it on. A warm light filled the fort.',
        zh: '終於，城堡完成了。爸爸遞給米雅一支手電筒。她爬進去，把它打開。溫暖的光灑滿了整座城堡。',
        art: scene(`
          ${iRoom()}${iWindow(40, 50, 90, 90, { seed: 306 })}
          ${iFort(250, 262, 0.95)}
          ${iMia(225, 258, 1.2, { arms: 'out' })}
          ${iFlash(247, 232, 0.8, { beam: 10 })}`, { seed: 306, showMoon: false }),
      },
      {
        en: 'It was cozy inside the fort. Dad told a story about Benny the bear, who loved honey and sleep. Mia listened and hugged her pillow.',
        zh: '城堡裡又舒服又乾燥。爸爸說了一個小熊班尼的故事，班尼最愛蜂蜜和睡覺。米雅聽著，抱著她的枕頭。',
        art: scene(`
          ${iRoom()}
          ${iFort(200, 266, 1.1)}
          ${iDad(140, 256, 0.9, { arms: 'up' })}${iMound(140, 256, 70, 30, '#5a8f7a')}
          ${iMia(265, 256, 1.0, { flip: true })}${iMound(265, 256, 56, 22, '#7c8fd1')}
          ${iPillow(262, 232, 0.9, '#f4ecd8')}
          ${iFlash(200, 258, 0.7, { beam: 40 })}`, { seed: 307, showMoon: false }),
      },
      {
        en: 'Boom! Thunder rumbled again. Mia jumped. "Do not worry," said Dad. "That is only the sky yawning. It is getting sleepy too."',
        zh: '轟！雷聲又隆隆響起。米雅嚇了一跳。「別擔心，」爸爸說，「那只是天空在打哈欠，它也想睡覺了。」',
        art: scene(`
          ${iRoom()}${iWindow(30, 50, 90, 90, { flash: true, seed: 308 })}
          <text x="60" y="38" font-size="22" fill="${C.star}" font-family="Andika, sans-serif" font-weight="bold">BOOM!</text>
          ${iFort(262, 266, 1.0)}
          ${iDad(225, 256, 0.9)}${iMound(225, 256, 70, 30, '#5a8f7a')}
          ${iMia(305, 256, 1.0, { flip: true, arms: 'up' })}${iMound(305, 256, 56, 22, '#7c8fd1')}`, { seed: 309, showMoon: false }),
      },
      {
        en: 'Next, Dad shone the flashlight and made a rabbit with his hands. A big rabbit hopped on the wall! Mia made a little bird. They both giggled.',
        zh: '接著，爸爸拿著手電筒，用雙手做出一隻兔子。牆上跳出一隻大兔子！米雅做了一隻小鳥。他們兩個都咯咯笑了起來。',
        art: scene(`
          ${iRoom()}
          ${iFort(200, 268, 1.1)}
          <circle cx="200" cy="105" r="52" fill="#fff3b0" opacity=".55"/>
          <g fill="#3a2a45">
            <ellipse cx="180" cy="108" rx="16" ry="11"/><ellipse cx="196" cy="100" rx="9" ry="7"/>
            <ellipse cx="205" cy="76" rx="4" ry="16" transform="rotate(8 205 76)"/><ellipse cx="195" cy="77" rx="4" ry="15" transform="rotate(-6 195 77)"/>
            <path d="M222,112 Q232,98 244,104 Q236,108 240,118 Q228,114 222,112 Z"/>
          </g>
          ${iDad(140, 258, 0.9, { arms: 'up' })}${iMound(140, 258, 70, 30, '#5a8f7a')}
          ${iMia(265, 258, 1.0, { flip: true, arms: 'up' })}${iMound(265, 258, 56, 22, '#7c8fd1')}
          ${iFlash(205, 262, 0.7, { beam: 90 })}`, { seed: 310, showMoon: false }),
      },
      {
        en: 'Soon the thunder went away. The rain was soft now. Pitter, patter, pitter, patter. It sounded like a gentle song.',
        zh: '不久，雷聲遠去了。雨變得輕輕柔柔的。滴答，滴答，滴答，滴答。聽起來像一首溫柔的歌。',
        art: scene(`
          ${iRoom(true)}${iWindow(30, 50, 120, 110, { seed: 311 })}
          ${iNotes([[170, 80, -10], [200, 55, 8], [240, 80, -6]])}
          ${iFort(262, 268, 0.95)}
          ${iDad(222, 258, 0.78, { eyes: 'closed' })}${iMound(215, 258, 60, 26, '#5a8f7a')}
          ${iMia(298, 258, 0.85, { flip: true })}${iMound(298, 258, 50, 20, '#7c8fd1')}`, { seed: 312, showMoon: false }),
      },
      {
        en: 'Mia gave a big yawn and lay down on her soft pillow. Dad turned off the flashlight. The rain sang her to sleep. "Good night, rain," she whispered.',
        zh: '米雅打了一個大大的哈欠，躺在軟軟的枕頭上。爸爸關掉了手電筒。雨聲唱著歌，哄她入睡。「晚安，雨，」她輕聲說。',
        art: scene(`
          ${iRoom(true)}
          ${iFort(200, 268, 1.1, { lit: false })}
          ${iDad(140, 258, 0.9, { eyes: 'closed' })}${iMound(140, 258, 70, 30, '#5a8f7a')}
          ${iMia(265, 258, 1.0, { flip: true, eyes: 'closed' })}${iMound(265, 258, 56, 22, '#7c8fd1')}
          ${iFlash(205, 262, 0.6, { on: false })}
          <text x="170" y="95" font-size="20" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`, { seed: 313, showMoon: false }),
      },
    ],
  },
  {
    id: 'frog-prince',
    title: 'The Frog Prince',
    zhTitle: '青蛙王子',
    category: 'grimm',
    release: '2026-10-31',
    minutes: 5,
    cover: scene(`
      ${tree(370, 245, 1.2, C.treeDay)}
      ${ground(235, C.grassDay)}${flowers(12)}
      ${iWell(90, 248, 1.3)}
      ${iFrog(190, 264, 1.5)}${iBall(222, 250, 1.1)}
      ${iPrincess(290, 266, 1.5, { flip: true })}`, { seed: 401, sky: 'day' }),
    pages: [
      {
        en: 'Once there was a princess who loved to play with her golden ball. Every day she played by a deep, dark well in the forest.',
        zh: '從前有一位公主，她最愛玩她的金色皮球。每天她都在森林裡一口又深又暗的井邊玩球。',
        art: scene(`
          ${tree(30, 250, 1.1, C.treeDay)}${castle(350, 232, 0.7)}
          ${ground(240, C.grassDay)}${flowers(13)}
          ${iWell(110, 250, 1.3)}
          ${iPrincess(240, 266, 1.5, { arms: 'out' })}${iBall(276, 232, 1.0)}`, { seed: 402, sky: 'day' }),
      },
      {
        en: 'One day, she threw the ball too high. Plop! It fell into the well. The princess sat down and began to cry.',
        zh: '有一天，她把球丟得太高了。噗通！球掉進了井裡。公主坐下來，哭了起來。',
        art: scene(`
          ${tree(370, 250, 1.2, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${iWell(130, 252, 1.7)}${iBall(132, 170, 1.0)}
          <text x="162" y="150" font-size="20" fill="${C.cream}" font-family="Andika, sans-serif" font-weight="bold">plop!</text>
          ${iPrincess(285, 268, 1.5, { flip: true })}
          <circle cx="269" cy="184" r="2.6" fill="#8fd3ff"/><circle cx="267" cy="192" r="2.2" fill="#8fd3ff"/>
          <circle cx="301" cy="186" r="2.6" fill="#8fd3ff"/>`, { seed: 403, sky: 'day' }),
      },
      {
        en: 'A frog hopped out. "Why are you crying?" he asked. "I can bring your ball back," said the frog. "But you must be my friend." "Yes, yes," said the princess.',
        zh: '一隻青蛙跳了出來。「你為什麼哭？」他問。「我可以把你的球帶回來，」青蛙說，「可是你要當我的朋友。」「好，好，」公主說。',
        art: scene(`
          ${tree(370, 250, 1.1, C.treeDay)}
          ${ground(240, C.grassDay)}${flowers(14)}
          ${iWell(75, 250, 1.3)}
          ${iFrog(185, 266, 1.6)}
          ${iPrincess(300, 268, 1.5, { flip: true })}`, { seed: 404, sky: 'day' }),
      },
      {
        en: 'The frog dived down and brought back the ball. The princess grabbed it and ran home. She did not say thank you. "Wait for me!" called the frog.',
        zh: '青蛙潛下去，把球帶了回來。公主一把抓起球，跑回家。她沒有說謝謝。「等等我！」青蛙喊著。',
        art: scene(`
          ${castle(345, 236, 0.85)}
          ${ground(240, C.grassDay)}${flowers(15)}
          ${iFrog(70, 266, 1.4)}
          ${speech(30, 150, 112, 'Wait for me!')}
          ${iPrincess(215, 268, 1.5, { arms: 'out' })}${iBall(247, 231, 1.0)}`, { seed: 405, sky: 'day' }),
      },
      {
        en: 'That night, someone knocked on the castle door. It was the frog! The princess told her father what happened. "A promise is a promise," said the king. "Let him in."',
        zh: '那天晚上，有人敲了城堡的門。是青蛙！公主把事情告訴她的爸爸。「承諾就是承諾，」國王說，「讓他進來吧。」',
        art: scene(`
          ${iHall()}
          <path d="M300,238 V150 Q335,110 370,150 V238 Z" fill="#2a1e3a"/>
          <rect x="60" y="55" width="70" height="90" rx="35" fill="#1d2b53" stroke="#d9b98f" stroke-width="6"/>
          <circle cx="98" cy="85" r="7" fill="${C.moon}"/>
          ${iKing(115, 266, 1.3)}${iPrincess(215, 266, 1.3)}
          ${iFrog(335, 266, 1.3, { flip: true })}
          <text x="270" y="130" font-size="16" fill="${C.cream}" font-family="Andika, sans-serif">knock, knock</text>`, { seed: 406, showMoon: false }),
      },
      {
        en: 'The frog sat at the table with them. The princess looked at his kind, tired eyes. She felt sorry. "I am sorry I was not kind," she said. "Thank you for my ball."',
        zh: '青蛙和他們一起坐在餐桌旁。公主看著他親切又疲倦的眼睛，覺得很抱歉。「對不起，我剛才不友善，」她說，「謝謝你幫我找回球。」',
        art: scene(`
          ${iHall()}
          ${iPrincess(135, 262, 1.4)}${iKing(335, 262, 1.2, { flip: true })}
          ${iTable(220, 268, 1.8)}
          <ellipse cx="170" cy="200" rx="18" ry="4" fill="#f4f1ea"/><ellipse cx="270" cy="200" rx="18" ry="4" fill="#f4f1ea"/>
          ${iFrog(230, 200, 1.4, { flip: true })}${iBall(180, 190, 0.8)}`, { seed: 407, showMoon: false }),
      },
      {
        en: 'At bedtime, the frog yawned a big yawn. The princess gently put him on a soft pillow beside her bed. "Good night, my friend," she said.',
        zh: '到了睡覺時間，青蛙打了一個大哈欠。公主輕輕地把他放在她床邊一個軟軟的枕頭上。「晚安，我的朋友，」她說。',
        art: scene(`
          ${iHall()}
          <rect x="260" y="50" width="90" height="85" rx="40" fill="#1d2b53" stroke="#d9b98f" stroke-width="6"/>
          <circle cx="305" cy="85" r="9" fill="${C.moon}"/>
          ${iPillow(210, 266, 1.4, '#f4ecd8')}${iFrog(210, 252, 1.2, { eyes: 'closed' })}
          ${bed(330, 268, 1.2, '#e58fa3')}
          ${iPrincess(110, 268, 1.5, { arms: 'up' })}`, { seed: 408, showMoon: false }),
      },
      {
        en: 'In the morning, the frog was gone. A kind prince stood there, smiling. "A spell made me a frog," he said. "Your friendship broke it."',
        zh: '早上，青蛙不見了。一位親切的王子站在那裡，微笑著。「有一個魔法讓我變成青蛙，」他說，「你的友誼解開了它。」',
        art: scene(`
          ${castle(60, 232, 0.8)}${tree(370, 250, 1.2, C.treeDay)}
          ${ground(240, C.grassDay)}${flowers(16)}
          ${iPrincess(165, 268, 1.5, { arms: 'out' })}${iPrince(260, 268, 1.5, { flip: true })}
          <text x="205" y="120" font-size="22" fill="${C.star}" font-family="sans-serif">&#10022;</text>
          <text x="225" y="100" font-size="16" fill="${C.star}" font-family="sans-serif">&#10022;</text>`, { seed: 409, sky: 'day' }),
      },
      {
        en: 'The prince and the princess became good friends. They played with the golden ball every day. At night, they looked at the stars and said, "Good night."',
        zh: '王子和公主成了好朋友。他們每天都一起玩那顆金色皮球。晚上，他們看著星星，說：「晚安。」',
        art: scene(`
          ${castle(335, 236, 0.85)}${tree(30, 250, 1.1)}
          ${ground(240)}${flowers(17)}
          ${iBall(205, 262, 1.0)}
          ${iPrincess(140, 268, 1.4, { arms: 'up' })}${iPrince(270, 268, 1.4, { flip: true, arms: 'up' })}`, { seed: 410 }),
      },
    ],
  },
);
