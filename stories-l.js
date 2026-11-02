// Daily stories batch l (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with l to avoid clashing with other batches).
const lGrass = '#79c267';
const lDuskGrass = '#6a9a5a';

// A tall stone tower. origin = bottom centre. Window sill is at y-130*s. girl: false leaves the window empty.
function lTower(x, y, s = 1, { girl = true } = {}) {
  let bricks = '';
  for (let r = 0; r < 12; r++) {
    bricks += `<path d="M-35,${-r * 15 - 5} H35" stroke="#8f8576" stroke-width="1.2"/>`;
    for (let i = -35 + (r % 2) * 10; i < 35; i += 20) bricks += `<path d="M${i},${-r * 15 - 5} v-15" stroke="#8f8576" stroke-width="1.2"/>`;
  }
  const g = girl ? person(0, -128, 0.5, { hairStyle: 'long', hair: C.hairGold, top: '#e58fb0', arms: 'up' }) : '';
  return wrap(x, y, s, false, `
    <rect x="-35" y="-195" width="70" height="195" fill="#bdb3a3"/>${bricks}
    <polygon points="-44,-192 0,-250 44,-192" fill="#b5523b"/>
    <rect x="-17" y="-184" width="34" height="56" rx="14" fill="#3a2f3a"/>
    <rect x="-17" y="-184" width="34" height="56" rx="14" fill="#ffd27a" opacity=".25"/>
    ${g}
    <rect x="-22" y="-131" width="44" height="6" rx="2" fill="#8f8576"/>
    <rect x="-14" y="-52" width="10" height="20" rx="5" fill="#3a2f3a"/>`);
}
// A long golden braid of hair hanging from the window sill.
function lHair(x, yTop, yBot) {
  let o = `<path d="M${x},${yTop} Q${x + 6},${(yTop + yBot) / 2} ${x},${yBot}" stroke="${C.hairGold}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  for (let yy = yTop + 10; yy < yBot - 4; yy += 11) o += `<path d="M${x - 4},${yy} l8,5" stroke="#c9962a" stroke-width="1.6" stroke-linecap="round"/>`;
  return o;
}
// A silk ladder hanging from (x, yTop) down to yBot.
function lHairLadder(x, yTop, yBot) {
  let o = `<path d="M${x - 9},${yTop} V${yBot} M${x + 9},${yTop} V${yBot}" stroke="#f2c14e" stroke-width="3" fill="none"/>`;
  for (let yy = yTop + 10; yy < yBot; yy += 12) o += `<path d="M${x - 9},${yy} H${x + 9}" stroke="#e8b84a" stroke-width="2.5"/>`;
  return o;
}
// A coil of golden silk on the floor.
function lSilk(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-4" rx="20" ry="7" fill="#e8b84a"/><ellipse cx="0" cy="-8" rx="14" ry="5" fill="#f2c14e"/><ellipse cx="0" cy="-11" rx="8" ry="3" fill="#e8b84a"/>`);
}
function lNotes(x, y) {
  return `<g fill="#fff" stroke="${C.ink}" stroke-width="1" opacity=".9"><circle cx="${x}" cy="${y}" r="4"/><path d="M${x + 4},${y} V${y - 16} q6,2 6,8" fill="none" stroke-width="2"/>
    <circle cx="${x + 24}" cy="${y - 14}" r="3.5"/><path d="M${x + 27.5},${y - 14} V${y - 28} q5,2 5,7" fill="none" stroke-width="2"/></g>`;
}
function lBird(x, y, s = 1, color = '#5dc1e8') {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-8" rx="9" ry="7" fill="${color}"/><circle cx="8" cy="-14" r="5" fill="${color}"/><polygon points="12,-14 18,-12 12,-11" fill="#f39a3d"/><circle cx="9" cy="-15" r="1.2" fill="${C.ink}"/><path d="M-8,-8 l-9,-3 l2,7 Z" fill="${color}"/><rect x="-2" y="-2" width="1.6" height="4" fill="#a8703f"/><rect x="2" y="-2" width="1.6" height="4" fill="#a8703f"/>`);
}
function lOldWoman(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hood: '#6b6b78', hair: C.hairGray, hairStyle: 'short', top: '#58586a', ...o });
}
function lRapunzel(x, y, s = 1, o = {}) {
  return person(x, y, s, { hairStyle: 'long', hair: C.hairGold, top: '#e58fb0', ...o });
}
function lPrince(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', dress: false, top: '#4f86d6', legs: '#4a5a7a', hair: C.hairBrown, ...o });
}
// Long golden hair lying on the floor behind a person.
function lHairTrail(x, y, len, dir = 1) {
  return `<path d="M${x},${y - 50} Q${x + dir * 14},${y} ${x + dir * len * 0.5},${y} T${x + dir * len},${y - 4}" stroke="${C.hairGold}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
}

// A goat (kid or mother). origin at the feet, faces right.
function lGoat(x, y, s = 1, { flip = false, eyes = 'open', fur = '#f4f0e8', collar = null, mom = false } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-16,-22 q-8,-2 -6,-8" stroke="${fur}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="-12" y="-12" width="5" height="12" rx="2" fill="#cfc7b8"/><rect x="8" y="-12" width="5" height="12" rx="2" fill="#cfc7b8"/>
    <ellipse cx="0" cy="-19" rx="18" ry="11" fill="${fur}"/>
    <ellipse cx="14" cy="-28" rx="6" ry="9" fill="${fur}" transform="rotate(-20 14 -28)"/>
    <circle cx="19" cy="-36" r="9" fill="${fur}"/>
    <path d="M16,-43 q-2,-9 -9,-9 M21,-44 q2,-9 9,-8" stroke="#bda97a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="14" cy="-41" rx="3" ry="6" fill="#e3d9c6" transform="rotate(-50 14 -41)"/>
    <ellipse cx="26" cy="-33" rx="4.5" ry="3.8" fill="#efe6d6"/><circle cx="28" cy="-34" r="1.1" fill="${C.ink}"/>
    <path d="M25,-30 l1,6 l2,-5 Z" fill="#fff"/>
    ${collar ? `<rect x="9" y="-31" width="8" height="4" rx="2" fill="${collar}"/>` : ''}
    ${eye(21, -38, shut, 1.8)}${cheek(19, -32)}
    ${mom ? '<ellipse cx="0" cy="-10" rx="7" ry="3" fill="#f2a7b9"/>' : ''}`);
}
const lKidCols = ['#d9473f', '#4f86d6', '#f2c14e', '#5dc1e8', '#8fd18f', '#c48fe8', '#e58f4a'];
function lKid(x, y, s = 0.6, i = 0, o = {}) {
  return lGoat(x, y, s, { collar: lKidCols[i % 7], ...o });
}
function lMom(x, y, s = 1.15, o = {}) {
  return lGoat(x, y, s, { fur: '#ede3cd', collar: '#c9473f', mom: true, ...o });
}
function lBasket(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-12,-22 q12,-22 24,0" stroke="#9a6b3f" stroke-width="3" fill="none"/><path d="M-14,-18 H14 L10,0 H-10 Z" fill="#c9a06a"/><path d="M-12,-12 H12 M-11,-6 H11" stroke="#9a6b3f" stroke-width="1.4"/><circle cx="-5" cy="-20" r="4" fill="${C.red}"/><circle cx="3" cy="-21" r="4" fill="#e8b84a"/>`);
}
// A house door in a wall. origin = bottom centre. paw: colour of a paw poking under the door.
function lDoor(x, y, s = 1, { open = false, paw = null } = {}) {
  return wrap(x, y, s, false, `
    <rect x="-27" y="-98" width="54" height="98" rx="3" fill="#6a4426"/>
    ${open
    ? '<rect x="-21" y="-92" width="42" height="92" fill="#8fc8ee"/><polygon points="-21,-92 -21,0 -32,-4 -32,-88" fill="#a8703f"/>'
    : `<rect x="-21" y="-92" width="42" height="92" fill="#a8703f"/><rect x="-15" y="-84" width="30" height="34" rx="3" fill="#8f5a30"/><rect x="-15" y="-44" width="30" height="34" rx="3" fill="#8f5a30"/><circle cx="14" cy="-44" r="3" fill="${C.gold}"/>`}
    ${paw ? `<rect x="-21" y="-4" width="42" height="4" fill="#2a2030"/><ellipse cx="2" cy="-2" rx="11" ry="4.5" fill="${paw}"/><path d="M-4,-2 v3 M2,-2 v3 M8,-2 v3" stroke="#5a5a64" stroke-width="1"/>` : ''}`);
}
// A grandfather clock. kid: show a little goat hiding behind the glass.
function lClock(x, y, s = 1, { kid = false } = {}) {
  return wrap(x, y, s, false, `
    <rect x="-20" y="-110" width="40" height="110" rx="5" fill="#8a5a36"/>
    <rect x="-24" y="-8" width="48" height="8" rx="2" fill="#6a4426"/>
    <circle cx="0" cy="-92" r="13" fill="#fff6dc" stroke="#6a4426" stroke-width="3"/>
    <path d="M0,-92 V-100 M0,-92 L6,-90" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>
    <rect x="-15" y="-72" width="30" height="58" rx="3" fill="#4a2f1d"/>
    ${kid ? lKid(-4, -15, 0.62, 3) : '<path d="M0,-70 V-40" stroke="#d6aa3a" stroke-width="2"/><circle cx="0" cy="-36" r="7" fill="#d6aa3a"/>'}
    <rect x="-15" y="-72" width="30" height="58" rx="3" fill="#bfe3f7" opacity=".22"/>`);
}
function lTable(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-52" y="-48" width="8" height="48" fill="#6a4426"/><rect x="44" y="-48" width="8" height="48" fill="#6a4426"/>
    <rect x="-62" y="-54" width="124" height="8" rx="3" fill="#a8703f"/>`);
}
function lCheese(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-16,0 L16,0 L16,-12 L-16,-4 Z" fill="#f2c14e"/><path d="M-16,-4 L16,-12 L10,-16 L-10,-10 Z" fill="#ffe27a"/><circle cx="-4" cy="-4" r="2.2" fill="#d9a441"/><circle cx="8" cy="-6" r="1.8" fill="#d9a441"/>`);
}
function lCake(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-14" y="-14" width="28" height="14" rx="3" fill="#f4a7b9"/><path d="M-14,-14 q4,6 7,0 q4,6 7,0 q4,6 7,0 q4,6 7,0 Z" fill="#fff"/><circle cx="0" cy="-18" r="4" fill="${C.red}"/><rect x="-24" y="0" width="48" height="3" rx="1.5" fill="#dfe6f5"/>`);
}
function lBread(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-8" rx="16" ry="8" fill="#d9a441"/><path d="M-7,-14 l3,5 M0,-15 l3,5 M7,-14 l3,5" stroke="#b98330" stroke-width="1.6" stroke-linecap="round"/>`);
}
// The grand town house: red wallpaper, white skirting, a picture, a rug and a chandelier.
function lHouseInside() {
  let stripes = '';
  for (let i = 0; i < 400; i += 28) stripes += `<rect x="${i}" y="0" width="14" height="220" fill="#b8434f" opacity=".5"/>`;
  return `<rect width="400" height="300" fill="#d9707a"/>${stripes}
    <rect y="196" width="400" height="30" fill="#f4ead6"/><rect y="194" width="400" height="4" fill="#d9bf98"/>
    <rect y="226" width="400" height="74" fill="#8a5a36"/>
    ${[0, 1, 2, 3, 4].map((k) => `<path d="M0,${238 + k * 14} H400" stroke="#6a4426" stroke-width="1.5"/>`).join('')}
    <ellipse cx="200" cy="268" rx="150" ry="22" fill="#4a5aa8" opacity=".75"/><ellipse cx="200" cy="268" rx="126" ry="16" fill="#e8b84a" opacity=".35"/>
    <rect x="30" y="40" width="64" height="80" rx="3" fill="#d6aa3a"/><rect x="36" y="46" width="52" height="68" fill="#a9d9f0"/><circle cx="62" cy="68" r="10" fill="#ffe27a"/><path d="M36,114 L56,84 L70,100 L80,88 L88,114 Z" fill="#6fb06a"/>
    <path d="M300,0 V28" stroke="#6a4426" stroke-width="2"/><ellipse cx="300" cy="36" rx="30" ry="6" fill="#d6aa3a"/>${[276, 292, 308, 324].map((cx) => `<ellipse cx="${cx}" cy="26" rx="3" ry="5" fill="#ffd27a"/>`).join('')}`;
}
function lMouseHole(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-18,0 V-20 Q0,-38 18,-20 V0 Z" fill="#2a2030"/><path d="M-18,0 V-20 Q0,-38 18,-20" stroke="#d9bf98" stroke-width="3" fill="none"/>`);
}
function lBurrow(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-60,0 Q-52,-44 0,-46 Q52,-44 60,0 Z" fill="#9a7a50"/><path d="M-60,0 Q-52,-44 0,-46 Q52,-44 60,0" fill="none" stroke="#79c267" stroke-width="6"/>
    <path d="M-16,0 V-14 Q0,-30 16,-14 V0 Z" fill="#3a2a20"/>`);
}
function lWheat(x, y, s = 1) {
  let o = '';
  for (const dx of [-8, 0, 8]) o += `<path d="M${dx},0 Q${dx + 2},-18 ${dx},-36" stroke="#c9a54a" stroke-width="2" fill="none"/><ellipse cx="${dx}" cy="-40" rx="3" ry="8" fill="#e8c860"/>`;
  return wrap(x, y, s, false, o);
}
// Bow tie and little top hat for the town mouse (same transform as mouse()).
function lTownMouse(x, y, s = 1.1, o = {}) {
  const dress = `<polygon points="10,-15 4,-19 4,-11" fill="${C.red}"/><polygon points="10,-15 16,-19 16,-11" fill="${C.red}"/><circle cx="10" cy="-15" r="2" fill="#a8302a"/>
    <rect x="8" y="-46" width="12" height="9" fill="#2a2030"/><rect x="5" y="-38" width="18" height="3" rx="1" fill="#2a2030"/>`;
  return mouse(x, y, s, o) + wrap(x, y, s, o.flip, dress);
}
function lSack(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-16,0 Q-20,-20 -8,-28 L8,-28 Q20,-20 16,0 Z" fill="#f4ecd8"/><path d="M-8,-28 q8,-6 16,0" stroke="#a8703f" stroke-width="3" fill="none"/><path d="M-8,-12 q8,6 16,0" stroke="#c9b88a" stroke-width="1.5" fill="none"/>`);
}
function lPuff(x, y) {
  return `<g fill="#fff" opacity=".85"><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x + 9}" cy="${y - 5}" r="5"/><circle cx="${x - 8}" cy="${y - 6}" r="4"/></g>`;
}

STORIES.push(
  {
    id: 'rapunzel',
    title: 'Rapunzel',
    zhTitle: '長髮公主',
    category: 'grimm',
    release: '2026-11-08',
    minutes: 6,
    cover: scene(`
      ${tree(45, 252, 1.2, C.treeDay)}${tree(360, 252, 1.1, C.treeDay)}
      ${ground(250, lGrass)}
      ${lTower(200, 262, 1)}${lHair(208, 134, 262)}${lBird(120, 140)}${lBird(290, 110, 0.8, '#f2c14e')}`, { seed: 801, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a girl named Rapunzel lived in a tall tower in the forest. She had very long golden hair.',
        zh: '很久很久以前，有個名叫長髮公主的女孩，住在森林裡一座高高的塔上。她有一頭好長好長的金色頭髮。',
        art: scene(`
          ${tree(40, 255, 1.2, C.treeDay)}${tree(95, 262, 0.9, C.treeDay)}${tree(360, 255, 1.1, C.treeDay)}
          ${ground(250, lGrass)}
          ${lTower(240, 264, 1)}${lHair(248, 136, 264)}`, { seed: 802, sky: 'day' }),
      },
      {
        en: 'An old woman looked after Rapunzel. She was afraid of the big world, so she kept the girl in the tower. She was not unkind. She just wanted her to be safe.',
        zh: '有一位老婆婆照顧長髮公主。她很害怕外面的大世界，所以把女孩留在塔裡。她並不壞，只是想讓她平平安安。',
        art: scene(`
          ${lHairTrail(285, 262, 90, 1)}
          ${lOldWoman(120, 268, 1.25, { arms: 'out' })}
          ${lRapunzel(270, 268, 1.2)}
          ${bowl(185, 262, 1)}`, { seed: 803, sky: 'indoor' }),
      },
      {
        en: 'The tower had no door. Each day the old woman stood below and called, "Rapunzel, Rapunzel, let down your hair." Rapunzel let her hair fall like a golden rope.',
        zh: '這座塔沒有門。每天老婆婆站在下面喊：「長髮公主，長髮公主，把你的頭髮放下來。」長髮公主就讓頭髮像金色的繩子一樣垂下來。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}
          ${ground(250, lGrass)}
          ${lTower(290, 264, 1)}${lHair(298, 136, 264)}
          ${lOldWoman(190, 268, 1.2, { arms: 'up' })}${lBasket(140, 268, 1)}`, { seed: 804, sky: 'day' }),
      },
      {
        en: 'Rapunzel was lonely. To feel happy, she sang songs at the window. The birds came to listen.',
        zh: '長髮公主很孤單。為了讓心情好起來，她在窗邊唱歌。小鳥都飛來聽。',
        art: scene(`
          ${tree(45, 255, 1.2, '#3a7a4f')}${tree(360, 255, 1.1, '#3a7a4f')}
          ${ground(250, lDuskGrass)}
          ${lTower(200, 264, 1)}${lNotes(235, 118)}${lNotes(140, 100)}
          ${lBird(110, 130, 0.9)}${lBird(280, 150, 0.8, '#f2c14e')}${lBird(150, 88, 0.7, '#f4a7b9')}`, { seed: 805, sky: 'dusk' }),
      },
      {
        en: 'One day, a kind prince walked in the forest. He heard a sweet song. "Who is singing?" he asked. He followed the sound to the tower.',
        zh: '有一天，一位善良的王子在森林裡散步。他聽見甜美的歌聲。「是誰在唱歌？」他問。他順著聲音走到了塔邊。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}${tree(80, 262, 0.8, C.treeDay)}${tree(240, 258, 0.9, C.treeDay)}
          ${ground(250, lGrass)}
          ${lTower(340, 262, 0.7)}${lNotes(300, 112)}
          ${lPrince(150, 270, 1.25, { arms: 'up' })}`, { seed: 806, sky: 'day' }),
      },
      {
        en: 'The prince saw Rapunzel at the window. "Hello," he called kindly. "Your song is so lovely." Rapunzel smiled. She was happy to have a new friend.',
        zh: '王子看見長髮公主在窗邊。「你好，」他親切地喊，「你的歌聲好好聽。」長髮公主笑了。她很開心有了一個新朋友。',
        art: scene(`
          ${tree(40, 255, 1.2, C.treeDay)}
          ${ground(250, lGrass)}
          ${lTower(300, 264, 1)}${lHair(308, 136, 264)}
          ${lPrince(170, 272, 1.3, { arms: 'up' })}${flowers(7, 268, 6)}`, { seed: 807, sky: 'day' }),
      },
      {
        en: 'Together, they made a plan. The prince brought silk every day. Rapunzel tied it into a long ladder.',
        zh: '他們一起想了個辦法。王子每天帶絲線來，長髮公主把它們綁成一條長長的梯子。',
        art: scene(`
          ${lHairLadder(80, 128, 240)}
          ${lRapunzel(200, 268, 1.3, { arms: 'out' })}${lSilk(280, 266, 1.3)}
          ${lSilk(135, 270, 0.9)}`, { seed: 808, sky: 'indoor' }),
      },
      {
        en: 'At last the ladder was ready. Rapunzel climbed down and stood on the green grass. She had never felt grass before! She laughed and spun around.',
        zh: '梯子終於完成了。長髮公主爬下來，站在綠綠的草地上。她從來沒有踩過草地呢！她開心地笑著轉圈圈。',
        art: scene(`
          ${tree(360, 255, 1.1, C.treeDay)}
          ${ground(250, lGrass)}
          ${lTower(80, 264, 0.95, { girl: false })}${lHairLadder(86, 140, 262)}
          ${flowers(9, 268, 8)}${flower(150, 276, '#f4a7b9')}${flower(310, 278, '#f2c14e')}
          ${lRapunzel(210, 270, 1.3, { arms: 'up' })}${lPrince(300, 272, 1.25, { flip: true })}`, { seed: 809, sky: 'day' }),
      },
      {
        en: 'The old woman saw the ladder. She felt sad and afraid. Then she saw Rapunzel laughing in the sun. "Go and see the world, my dear," she said softly.',
        zh: '老婆婆看見了梯子。她又難過又害怕。可是接著她看到長髮公主在陽光下笑得好開心。「去看看這個世界吧，我的孩子，」她輕輕地說。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}${tree(365, 255, 1.1, C.treeDay)}
          ${ground(250, lGrass)}
          ${lOldWoman(110, 270, 1.3, { arms: 'out' })}
          ${lRapunzel(210, 270, 1.3, { flip: true, arms: 'out' })}
          ${lPrince(300, 272, 1.25, { flip: true })}`, { seed: 810, sky: 'day' }),
      },
      {
        en: 'Later, they all had tea at the castle. Rapunzel told the old woman about rivers, hills and the sea. The old woman was not afraid any more, and everyone smiled.',
        zh: '後來，大家一起在城堡裡喝茶。長髮公主告訴老婆婆關於河流、山丘和大海的故事。老婆婆不再害怕了，每個人都笑了。',
        art: scene(`
          ${ground(250, lDuskGrass)}
          ${castle(305, 258, 1)}
          ${lOldWoman(60, 270, 1.2)}${lRapunzel(130, 270, 1.25)}${lPrince(200, 272, 1.2, {})}
          ${teacup(250, 270, 0.5)}`, { seed: 811, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'wolf-and-seven-goats',
    title: 'The Wolf and the Seven Little Goats',
    zhTitle: '狼與七隻小羊',
    category: 'grimm',
    release: '2026-11-09',
    // Word-card meanings that differ from DICT in this story.
    senses: { kids: '小羊（kid 的複數）' },
    minutes: 6,
    cover: scene(`
      ${tree(40, 252, 1.2, C.treeDay)}
      ${ground(250, lGrass)}
      ${cottage(310, 252, 1.4)}
      ${lMom(95, 266, 1.4)}
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => lKid(165 + i * 27, 266 + (i % 2) * 10, 0.75, i)).join('')}`, { seed: 821, sky: 'day' }),
    pages: [
      {
        en: 'A mother goat lived in a little house with her seven kids. They played, sang and laughed all day.',
        zh: '一隻羊媽媽和她的七個孩子住在一間小房子裡。他們整天玩耍、唱歌、哈哈大笑。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}
          ${ground(250, lGrass)}
          ${cottage(90, 252, 1.3)}
          ${lMom(175, 266, 1.2)}
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => lKid(235 + (i % 4) * 44, 260 + Math.floor(i / 4) * 16, 0.75, i, { flip: i % 2 === 1 })).join('')}
          ${flowers(3, 268, 8)}`, { seed: 822, sky: 'day' }),
      },
      {
        en: 'One morning, Mother Goat had to go to the market. "Do not open the door for anyone," she said. "The wolf has a rough voice and black paws."',
        zh: '有一天早上，羊媽媽要去市場。「不要為任何人開門，」她說，「大野狼的聲音很粗，爪子是黑的。」',
        art: scene(`
          ${tree(375, 255, 1.1, C.treeDay)}
          ${ground(250, lGrass)}
          ${cottage(110, 252, 1.4)}
          ${lKid(40, 272, 0.8, 0)}${lKid(170, 274, 0.8, 1, { flip: true })}${lKid(205, 268, 0.75, 2, { flip: true })}
          ${lMom(290, 268, 1.25, {})}${lBasket(340, 270, 1)}`, { seed: 823, sky: 'day' }),
      },
      {
        en: 'Soon there was a knock at the door. "Open up, my dears. It is Mother," said a rough voice. "No!" said the kids. "Our mother has a soft voice. You are the wolf!"',
        zh: '不久，門外傳來敲門聲。「開門，我的寶貝們，我是媽媽，」一個粗粗的聲音說。「不要！」小羊們說，「我們的媽媽聲音很溫柔。你是大野狼！」',
        art: scene(`
          ${lDoor(320, 230, 1.2)}
          ${lKid(60, 264, 1, 0)}${lKid(120, 274, 0.95, 1)}${lKid(180, 262, 1, 2)}${lKid(240, 276, 0.95, 3)}`, { seed: 824, sky: 'indoor' }),
      },
      {
        en: 'The wolf went away and drank warm tea with honey. He tried his voice again. "La, la, la," he sang softly.',
        zh: '大野狼走開了，喝了一杯加了蜂蜜的熱茶。他又試了一次聲音。「啦，啦，啦，」他輕輕地唱。',
        art: scene(`
          ${tree(60, 258, 1.3, C.treeDay)}${tree(360, 255, 1.1, C.treeDay)}
          ${ground(250, lGrass)}
          ${wolf(150, 268, 1.3)}${teacup(280, 270, 0.9)}${honeyPot(335, 268, 1)}${lNotes(190, 140)}`, { seed: 825, sky: 'day' }),
      },
      {
        en: 'The wolf came back. "Open the door, my dears," he said in a soft voice. "Show us your paw first," said the kids. A black paw came under the door. "You are the wolf!" they cried.',
        zh: '大野狼又回來了。「開門，我的寶貝們，」他用溫柔的聲音說。「先讓我們看看你的爪子，」小羊們說。一隻黑黑的爪子從門下伸了進來。「你是大野狼！」他們大叫。',
        art: scene(`
          ${lDoor(300, 232, 1.2, { paw: '#3a3a44' })}
          ${lKid(60, 266, 1, 4)}${lKid(130, 274, 1, 5)}${lKid(200, 264, 1, 6)}`, { seed: 826, sky: 'indoor' }),
      },
      {
        en: 'The wolf did not give up. He dipped his paw in white flour and went to the door again.',
        zh: '大野狼沒有放棄。他把爪子沾上白白的麵粉，又走到了門口。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}
          ${ground(250, lGrass)}
          ${cottage(310, 252, 1.4)}
          ${lSack(110, 270, 1.4)}${lPuff(145, 232)}
          ${wolf(215, 270, 1.3)}`, { seed: 827, sky: 'day' }),
      },
      {
        en: 'This time the paw was white. The kids opened the door. It was the wolf! "Hide!" they cried. They hid under the bed and under the table. The youngest hid in the big clock.',
        zh: '這次爪子是白色的。小羊們打開了門。竟然是大野狼！「快躲起來！」他們大叫。他們躲到床底下和桌子底下。最小的那隻躲進了大時鐘裡。',
        art: scene(`
          ${lDoor(360, 232, 1.2, { open: true })}
          ${lKid(60, 266, 0.9, 1)}${bed(75, 262, 1)}
          ${lClock(160, 232, 1.05, { kid: true })}
          ${lKid(235, 268, 0.6, 4)}${lTable(235, 268, 1)}
          ${wolf(305, 270, 1.1, { flip: true })}`, { seed: 828, sky: 'indoor' }),
      },
      {
        en: 'The wolf looked here and there. "Where are the kids?" he said. He did not see the youngest in the clock. At last he felt tired and went to rest by the river.',
        zh: '大野狼東看看、西看看。「小羊們在哪裡？」他說。他沒有發現躲在時鐘裡的最小的那隻。最後他累了，就到河邊去休息。',
        art: scene(`
          ${bed(100, 262, 1)}
          ${lClock(300, 232, 1.1, { kid: true })}
          ${wolf(210, 272, 1.2, {})}`, { seed: 829, sky: 'indoor' }),
      },
      {
        en: 'Mother Goat came home and saw the open door. "My kids!" she cried. One by one, the kids came out. The youngest jumped out of the clock. "Mother, the wolf was here!"',
        zh: '羊媽媽回到家，看見門開著。「我的孩子們！」她大叫。小羊們一隻一隻跑出來。最小的那隻從時鐘裡跳出來。「媽媽，大野狼來過了！」',
        art: scene(`
          ${lDoor(360, 232, 1.2, { open: true })}
          ${lClock(50, 232, 1.0, {})}
          ${lMom(285, 268, 1.3, { flip: true })}
          ${lKid(120, 268, 0.9, 3)}${lKid(170, 276, 0.85, 1)}${lKid(220, 266, 0.85, 4)}`, { seed: 830, sky: 'indoor' }),
      },
      {
        en: 'Mother Goat and the kids ran to the river. "Go away, wolf!" they shouted. The wolf jumped up and splashed into the water. He swam far away, and the happy family went home.',
        zh: '羊媽媽和小羊們跑到河邊。「走開，大野狼！」他們大喊。大野狼跳了起來，撲通一聲掉進水裡。他游得遠遠的，開心的一家人就回家去了。',
        art: scene(`
          ${tree(375, 245, 1.1, C.treeDay)}
          <path d="M0,215 Q100,200 200,215 T400,210 V300 H0 Z" fill="${lGrass}"/>
          <path d="M0,255 Q100,245 200,255 T400,252 V300 H0 Z" fill="#4f9fd6"/>
          <path d="M30,278 q10,-5 20,0 t20,0 M210,285 q10,-5 20,0 t20,0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
          ${wolf(70, 262, 1.1, { flip: true })}<path d="M0,266 Q40,258 80,266 T160,266 V300 H0 Z" fill="#4f9fd6" opacity=".9"/>${lPuff(120, 262)}
          ${lMom(250, 238, 1.1, { flip: true })}
          ${[0, 1, 2, 3, 4].map((i) => lKid(285 + i * 20, 232 + (i % 2) * 8, 0.6, i, { flip: true })).join('')}`, { seed: 831, sky: 'day' }),
      },
    ],
  },
  {
    id: 'town-and-country-mouse',
    title: 'The Town Mouse and the Country Mouse',
    zhTitle: '城市老鼠與鄉下老鼠',
    category: 'aesop',
    release: '2026-11-10',
    minutes: 5,
    cover: scene(`
      ${ground(250, lGrass)}
      ${lBurrow(95, 262, 1.2)}${lWheat(220, 266, 1.2)}${lWheat(250, 270, 1)}
      ${mouse(165, 268, 1.5)}${lTownMouse(300, 268, 1.6, { flip: true })}${flowers(11, 272, 8)}`, { seed: 841, sky: 'day' }),
    pages: [
      {
        en: 'A country mouse lived in a small hole in a quiet field. He ate seeds and corn, and he was happy.',
        zh: '一隻鄉下老鼠住在安靜田野裡的一個小洞裡。他吃種子和玉米，過得很快樂。',
        art: scene(`
          ${ground(250, lGrass)}
          ${lBurrow(110, 262, 1.3)}${lWheat(250, 266, 1.3)}${lWheat(285, 270, 1.1)}${lWheat(330, 266, 1.2)}
          ${mouse(190, 270, 1.7)}${flower(40, 276, '#f4a7b9')}${flower(365, 278, '#f2c14e')}`, { seed: 842, sky: 'day' }),
      },
      {
        en: 'One day, his cousin, the town mouse, came to visit. He looked at the seeds and made a face. "This is plain food," he said. "Come to my house in town!"',
        zh: '有一天，他的表哥城市老鼠來拜訪。他看了看種子，皺起臉。「這種食物太普通了，」他說，「來我城裡的家吧！」',
        art: scene(`
          ${ground(250, lGrass)}
          ${lBurrow(80, 262, 1.1)}${lWheat(350, 268, 1.2)}
          ${mouse(175, 270, 1.6)}${lTownMouse(280, 270, 1.7, { flip: true })}${flowers(13, 274, 6)}`, { seed: 843, sky: 'day' }),
      },
      {
        en: 'The two mice walked and walked to the big town. The sun went down, and the lights of the town came on.',
        zh: '兩隻老鼠走了又走，來到大城鎮。太陽下山了，城裡的燈亮了起來。',
        art: scene(`
          ${house(60, 215, 0.9)}${house(160, 220, 1.1)}${house(250, 215, 0.8)}
          <path d="M0,235 Q100,225 200,235 T400,232 V300 H0 Z" fill="#6a8a5a"/>
          <path d="M0,265 H400 V300 H0 Z" fill="#b8a890"/>
          ${mouse(130, 288, 1.3)}${lTownMouse(215, 288, 1.4)}`, { seed: 844, sky: 'dusk' }),
      },
      {
        en: 'The town house was big and grand. On the table there was cheese, cake, bread and sweet fruit. "Wow!" said the country mouse.',
        zh: '城裡的房子又大又華麗。桌上有起司、蛋糕、麵包和甜甜的水果。「哇！」鄉下老鼠說。',
        art: scene(`
          ${lHouseInside()}
          ${lTable(250, 266, 1.7)}
          ${lCheese(205, 178, 1.2)}${lCake(255, 179, 1.2)}${lBread(300, 178, 1.1)}
          ${mouse(110, 276, 1.4)}${lTownMouse(170, 276, 1.5)}`, { seed: 845, sky: 'indoor' }),
      },
      {
        en: 'The mice ate and ate. The country mouse had never tasted such good food. "Town life is very nice," he said.',
        zh: '老鼠們吃了又吃。鄉下老鼠從來沒有吃過這麼好吃的東西。「城市生活真棒，」他說。',
        art: scene(`
          ${lHouseInside()}
          ${lTable(200, 270, 2)}
          ${lCheese(150, 163, 1.4)}${lCake(255, 164, 1.4)}
          ${mouse(110, 163, 1.3)}${lTownMouse(310, 163, 1.3, { flip: true })}`, { seed: 846, sky: 'indoor' }),
      },
      {
        en: 'Suddenly, a big cat came in. "Run!" cried the town mouse. The two mice dashed into a small hole and sat very still.',
        zh: '突然，一隻大貓走了進來。「快跑！」城市老鼠大叫。兩隻老鼠衝進一個小洞，靜靜地一動也不動。',
        art: scene(`
          ${lHouseInside()}
          ${lMouseHole(70, 230, 1.5)}${mouse(66, 230, 0.7)}${lTownMouse(88, 230, 0.7)}
          ${cat(290, 275, 2.2, { flip: true })}`, { seed: 847, sky: 'indoor' }),
      },
      {
        en: 'When the cat went away, they came out again. But then a loud dog ran in, barking, "Woof! Woof!" The mice jumped and ran away.',
        zh: '貓走了以後，他們又跑出來。可是這時一隻吵鬧的大狗衝了進來，汪汪大叫。老鼠們嚇得跳起來，趕緊逃跑。',
        art: scene(`
          ${lHouseInside()}
          ${dog(310, 278, 2.0, { flip: true })}
          ${mouse(130, 272, 1.1, { flip: true })}${lTownMouse(70, 270, 1.2, { flip: true })}`, { seed: 848, sky: 'indoor' }),
      },
      {
        en: 'The country mouse took a deep breath. "Your food is great, but I am too scared," he said. "I want to go home." The town mouse waved goodbye.',
        zh: '鄉下老鼠深深吸了一口氣。「你的食物很棒，可是我太害怕了，」他說，「我想回家。」城市老鼠揮揮手說再見。',
        art: scene(`
          ${house(300, 215, 1.4)}
          <path d="M0,235 Q100,225 200,235 T400,232 V300 H0 Z" fill="#6a8a5a"/>
          <path d="M0,262 H400 V300 H0 Z" fill="#b8a890"/>
          ${mouse(120, 284, 1.5)}${lTownMouse(250, 284, 1.5, { flip: true })}`, { seed: 849, sky: 'dusk' }),
      },
      {
        en: 'Back in his quiet field, the country mouse ate his seeds in the sun. No cat, no dog. "Plain food and peace is the best for me," he said.',
        zh: '回到安靜的田野，鄉下老鼠在陽光下吃著他的種子。沒有貓，也沒有狗。「普通的食物加上平靜的生活，對我來說最好了，」他說。',
        art: scene(`
          ${ground(250, lGrass)}
          ${lBurrow(100, 262, 1.3)}${lWheat(280, 266, 1.3)}${lWheat(315, 270, 1.1)}${lWheat(350, 266, 1.2)}
          ${mouse(200, 270, 1.7, { eyes: 'closed' })}${flower(40, 278, '#f4a7b9')}${flower(160, 280, '#f2c14e')}${flowers(5, 274, 8)}`, { seed: 850, sky: 'day' }),
      },
    ],
  },
);
