// Daily stories batch m (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with m to avoid clashing with other batches).
function mHen(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-3,0 v-8 M4,0 v-8" stroke="${C.beak}" stroke-width="2.4"/>
    <path d="M-12,-20 Q-22,-30 -17,-38 Q-12,-30 -8,-26 Z" fill="#b5432d"/>
    <ellipse cx="0" cy="-18" rx="14" ry="11" fill="#d9593f"/>
    <path d="M-6,-18 Q2,-26 9,-16 Q2,-10 -6,-18 Z" fill="#b5432d"/>
    <circle cx="10" cy="-31" r="7.5" fill="#d9593f"/>
    <path d="M5,-37 q1,-5 3,-1 q1,-5 3,-1 q1,-4 3,0" fill="${C.red}" stroke="${C.red}" stroke-width="2"/>
    <polygon points="16,-32 22,-30 16,-28" fill="${C.gold}"/>
    <ellipse cx="15" cy="-25" rx="1.8" ry="3" fill="${C.red}"/>
    ${eye(11, -32, shut, 1.5)}${cheek(7, -28)}`);
}
function mWheat(x, y, s = 1, color = '#e8b84a') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 V-46" stroke="#b89a3a" stroke-width="2"/>
    ${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="${k % 2 ? 3.5 : -3.5}" cy="${-52 + k * 5}" rx="2.6" ry="5" fill="${color}" transform="rotate(${k % 2 ? 25 : -25} ${k % 2 ? 3.5 : -3.5} ${-52 + k * 5})"/>`).join('')}
    <ellipse cx="0" cy="-58" rx="2.4" ry="5" fill="${color}"/></g>`;
}
// A row of wheat across the field; ripe = golden, otherwise young green shoots.
function mWheatField(y, ripe = true, from = -10, to = 410, step = 14, s = 1) {
  let out = '';
  for (let x = from, k = 0; x < to; x += step, k++) {
    out += ripe ? mWheat(x, y + (k % 3) * 3, s * (0.95 + (k % 4) * 0.05)) : mWheat(x, y + (k % 3) * 3, s * 0.35, '#8fcf6a');
  }
  return out;
}
function mSoil(x, y, w = 150) {
  return `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="10" fill="#8a6244"/>
    ${[-0.3, 0, 0.3].map((f) => `<path d="M${x - w * 0.42},${y + f * 18} Q${x},${y + f * 18 - 5} ${x + w * 0.42},${y + f * 18}" stroke="#6a4a32" stroke-width="2" fill="none"/>`).join('')}`;
}
function mMill(x, y, s = 1) {
  const blade = (r) => `<g transform="rotate(${r} 0 -92)"><rect x="-4" y="-150" width="8" height="58" fill="#8a6244"/><rect x="-14" y="-148" width="28" height="22" fill="#f5ecd8" stroke="#8a6244" stroke-width="2"/></g>`;
  return wrap(x, y, s, false, `
    <polygon points="-34,0 34,0 24,-90 -24,-90" fill="#d9c3a0"/>
    <polygon points="-30,-90 0,-122 30,-90" fill="#b5523b"/>
    ${blade(20)}${blade(110)}${blade(200)}${blade(290)}
    <circle cx="0" cy="-92" r="6" fill="#5a3b2a"/>
    <path d="M-10,0 V-26 Q0,-38 10,-26 V0 Z" fill="#6a4a32"/>
    <rect x="-6" y="-70" width="12" height="12" rx="2" fill="${C.window}"/>`);
}
function mSack(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-14,0 Q-18,-22 -9,-30 L-6,-35 L6,-35 L9,-30 Q18,-22 14,0 Z" fill="#efe3c8" stroke="#c9b48a" stroke-width="1.5"/>
    <path d="M-7,-33 h14" stroke="#a8884a" stroke-width="3"/><circle cx="0" cy="-16" r="5" fill="#e8d4a0"/>`);
}
function mOven(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-40" y="-70" width="80" height="70" rx="6" fill="#b5523b"/>
    ${[-56, -42, -28, -14].map((by) => `<path d="M-40,${by} H40" stroke="#8f3f2d" stroke-width="1.5"/>`).join('')}
    <path d="M-22,0 V-24 Q0,-52 22,-24 V0 Z" fill="#3a2a24"/>
    <path d="M-14,0 V-20 Q0,-38 14,-20 V0 Z" fill="#ff9a3c"/>
    <path d="M-6,0 Q-8,-12 0,-22 Q8,-12 6,0 Z" fill="#ffd95a"/>
    <rect x="-8" y="-86" width="16" height="16" fill="#8f3f2d"/>`);
}
function mBread(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-9" rx="22" ry="10" fill="#c98a4a"/>
    <path d="M-14,-12 q4,-5 6,0 M-4,-14 q4,-5 6,0 M6,-12 q4,-5 6,0" stroke="#f0c987" stroke-width="2" fill="none" stroke-linecap="round"/>`);
}
function mSteam(x, y) {
  return `<g stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8">
    <path d="M${x - 10},${y} q-5,-8 0,-14 q5,-6 0,-12"/><path d="M${x},${y} q-5,-8 0,-14 q5,-6 0,-12"/><path d="M${x + 10},${y} q-5,-8 0,-14 q5,-6 0,-12"/></g>`;
}
function mTable(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-44" y="-34" width="88" height="8" rx="3" fill="#b07a4a"/>
    <rect x="-38" y="-26" width="7" height="26" fill="#8a5a32"/><rect x="31" y="-26" width="7" height="26" fill="#8a5a32"/>`);
}
function mBarn(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-40" y="-56" width="80" height="56" fill="#c0503a"/>
    <polygon points="-46,-56 0,-86 46,-56" fill="#9a3a2c"/>
    <rect x="-16" y="-34" width="32" height="34" fill="#a8402f" stroke="#f5ecd8" stroke-width="3"/>
    <path d="M-16,-34 L16,0 M16,-34 L-16,0" stroke="#f5ecd8" stroke-width="3"/>`);
}
function mStraw(x, y, s = 1) {
  let strands = '';
  for (let k = 0; k < 14; k++) {
    const a = -150 + k * 9;
    strands += `<path d="M${(k - 7) * 6},-8 l${Math.cos((a * Math.PI) / 180) * 22},${Math.sin((a * Math.PI) / 180) * 22}" stroke="#d4b45a" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  return wrap(x, y, s, false, `<path d="M-46,0 Q-40,-50 0,-56 Q40,-50 46,0 Z" fill="${C.straw}"/>${strands}
    <path d="M-30,-20 q10,-8 20,0 M0,-30 q10,-8 20,0 M-10,-10 q10,-6 20,0" stroke="#c9a540" stroke-width="2" fill="none"/>`);
}
function mGold(x, y, s = 1) {
  const coin = (cx, cy) => `<ellipse cx="${cx}" cy="${cy}" rx="8" ry="3.5" fill="#f2c14e" stroke="#c9922a" stroke-width="1.2"/>`;
  return wrap(x, y, s, false, `<path d="M-30,0 Q-26,-24 0,-28 Q26,-24 30,0 Z" fill="#e8b030"/>
    ${[[-18, -6], [-4, -4], [12, -6], [24, -3], [-10, -16], [6, -16], [18, -14], [0, -26]].map(([cx, cy]) => coin(cx, cy)).join('')}
    <path d="M-8,-30 l2,-5 l2,5 M10,-24 l2,-5 l2,5" stroke="#fff6c8" stroke-width="1.5" fill="none"/>`);
}
function mSpool(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-9" y="-22" width="18" height="22" rx="3" fill="#f2c14e" stroke="#c9922a" stroke-width="1.5"/>
    <rect x="-12" y="-24" width="24" height="4" rx="2" fill="#c9922a"/><rect x="-12" y="-4" width="24" height="4" rx="2" fill="#c9922a"/>`);
}
function mSpinningWheel(x, y, s = 1) {
  const spokes = Array.from({ length: 8 }, (_, k) => `<path d="M0,0 L${(Math.cos((k * Math.PI) / 4) * 27).toFixed(1)},${(Math.sin((k * Math.PI) / 4) * 27).toFixed(1)}" stroke="#8a5a32" stroke-width="2"/>`).join('');
  return wrap(x, y, s, false, `
    <path d="M-30,0 L-20,-30 M30,0 L20,-30 M0,0 V-30" stroke="#6a4a32" stroke-width="5" stroke-linecap="round"/>
    <rect x="-34" y="-36" width="68" height="8" rx="3" fill="#8a5a32"/>
    <g transform="translate(-6 -64)"><circle r="28" fill="none" stroke="#8a5a32" stroke-width="5"/>${spokes}<circle r="4" fill="#6a4a32"/></g>
    <path d="M22,-36 V-62 L34,-66" stroke="#6a4a32" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M34,-66 q10,2 8,12" stroke="#f2c14e" stroke-width="3" fill="none"/>`);
}
function mLittleMan(x, y, s = 1, o = {}) {
  return person(x, y, s * 0.62, { adult: true, hat: 'pointy', hatColor: '#a8384a', beard: '#d8d4cf', dress: false, top: '#4f7a5a', legs: '#6a4a32', hair: '#c9c9d2', ...o });
}
function mKing(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', dress: false, top: '#a8384a', legs: '#4a3a66', hair: C.hairBrown, beard: '#8a6244', ...o });
}
function mQueen(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', hairStyle: 'long', hair: C.hairGold, top: '#7a5ab8', ...o });
}
function mMiller(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'cap', hatColor: '#f0ece4', dress: false, top: '#c9b48a', legs: '#6a4a32', hair: C.hairGray, ...o });
}
function mBaby(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="0" rx="11" ry="8" fill="#f4a7c2"/>
    <circle cx="-8" cy="-4" r="7" fill="${C.skin}"/>${eye(-10, -5, false, 1.3)}${eye(-5, -5, false, 1.3)}`);
}
function mFire(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <ellipse cx="0" cy="-2" rx="30" ry="6" fill="#ffb347" opacity=".35"/>
    <path d="M-22,-4 L22,-10 M-22,-10 L22,-4" stroke="#6a4a32" stroke-width="6" stroke-linecap="round"/>
    <path d="M-16,-8 Q-20,-30 -6,-40 Q-8,-26 0,-24 Q-2,-44 8,-56 Q6,-40 16,-32 Q22,-16 16,-8 Z" fill="#ff7a2f"/>
    <path d="M-8,-8 Q-10,-22 0,-30 Q8,-22 8,-8 Z" fill="#ffd95a"/>`);
}
function mAnger(x, y) {
  return `<path d="M${x - 14},${y + 6} l-8,-6 M${x},${y} v-10 M${x + 14},${y + 6} l8,-6" stroke="${C.red}" stroke-width="3" stroke-linecap="round"/>`;
}
function mDust(x, y) {
  return `<g fill="#e9e1d6" opacity=".85"><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x + 10}" cy="${y - 4}" r="5"/><circle cx="${x - 9}" cy="${y - 2}" r="5"/></g>`;
}
function mDarkTree(x, y, s) { return tree(x, y, s, '#24402f'); }

STORIES.push(
  {
    id: 'little-red-hen',
    title: 'The Little Red Hen',
    zhTitle: '小紅母雞',
    category: 'folk',
    release: '2026-11-11',
    minutes: 5,
    cover: scene(`
      ${mBarn(60, 236, 0.9)}${tree(365, 244, 1.1, C.treeDay)}
      ${ground(240, C.grassDay)}
      ${mWheat(150, 262, 1.1)}${mWheat(168, 266, 1)}${mWheat(300, 266, 1.1)}
      ${mHen(220, 266, 1.9)}
      ${dog(90, 268, 1.1)}`, { seed: 801, sky: 'day' }),
    pages: [
      {
        en: 'A little red hen lived on a farm with a dog, a cat, and a duck. One sunny morning, she found some seeds of wheat.',
        zh: '有一隻小紅母雞和一隻狗、一隻貓、一隻鴨子一起住在農場裡。一個陽光明亮的早晨，她發現了一些小麥的種子。',
        art: scene(`
          ${mBarn(55, 238, 1)}${tree(372, 244, 1.1, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mWheat(110, 266, 0.5)}${mWheat(118, 268, 0.5)}
          ${mHen(130, 264, 1.6)}
          ${dog(215, 266, 1.1, { flip: true })}${cat(280, 268, 1.1, { flip: true })}${duck(345, 268, 1.1, { flip: true })}`, { seed: 802, sky: 'day' }),
      },
      {
        en: '"Who will help me plant the wheat?" asked the hen. "Not I," said the dog. "Not I," said the cat. "Not I," said the duck. "Then I will do it myself," said the hen.',
        zh: '「誰來幫我種小麥呢？」母雞問。「我不要。」狗說。「我不要。」貓說。「我不要。」鴨子說。「那我自己來做。」母雞說。',
        art: scene(`
          ${tree(375, 244, 1.2, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mSoil(110, 262, 160)}
          ${mWheat(70, 262, 0.3, '#8fcf6a')}${mWheat(105, 264, 0.3, '#8fcf6a')}${mWheat(140, 262, 0.3, '#8fcf6a')}
          ${mHen(110, 258, 1.5)}
          ${dog(225, 266, 1.1, { flip: true })}${cat(290, 268, 1.1, { flip: true })}${duck(350, 268, 1.1, { flip: true })}`, { seed: 803, sky: 'day' }),
      },
      {
        en: 'The sun shone and the rain fell, and the wheat grew tall. "Who will help me cut the wheat?" "Not I," said the dog, the cat, and the duck. "Then I will do it myself," said the hen.',
        zh: '太陽照著，雨水落下，小麥長得好高。「誰來幫我割小麥呢？」「我不要。」狗、貓和鴨子都說。「那我自己來做。」母雞說。',
        art: scene(`
          ${ground(235, C.grassDay)}
          ${mWheatField(246, true)}
          ${mHen(95, 268, 1.5)}${mWheat(135, 268, 1.2)}
          ${dog(235, 270, 1.1, { flip: true })}${cat(300, 272, 1.1, { flip: true })}${duck(360, 272, 1.1, { flip: true })}`, { seed: 804, sky: 'day' }),
      },
      {
        en: '"Who will help me take the wheat to the mill?" "Not I," said the dog, the cat, and the duck. "Then I will do it myself," said the hen. She walked to the mill, and the miller made it into flour.',
        zh: '「誰來幫我把小麥送到磨坊呢？」「我不要。」狗、貓和鴨子都說。「那我自己來做。」母雞說。她走到磨坊，磨坊的人把小麥磨成了麵粉。',
        art: scene(`
          ${tree(35, 244, 1.1, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mMill(320, 252, 1.3)}
          ${mSack(250, 270, 1.3)}
          ${mHen(190, 266, 1.6)}
          ${dog(40, 268, 1.1)}${cat(115, 270, 1.1)}`, { seed: 805, sky: 'day' }),
      },
      {
        en: '"Who will help me bake the bread?" "Not I," said the dog, the cat, and the duck. "Then I will do it myself," said the hen. She made the dough with flour and water.',
        zh: '「誰來幫我烤麵包呢？」「我不要。」狗、貓和鴨子都說。「那我自己來做。」母雞說。她用麵粉和水做好了麵團。',
        art: scene(`
          ${mTable(160, 262, 1.5)}${mSack(120, 262, 1)}
          ${wrap(160, 262, 1.5, false, '<ellipse cx="0" cy="-42" rx="14" ry="8" fill="#f0dcb4"/>')}
          ${mHen(78, 262, 1.5)}
          ${dog(262, 266, 1.1, { flip: true })}${cat(318, 268, 1.1, { flip: true })}${duck(368, 268, 1.1, { flip: true })}`, { seed: 806, sky: 'indoor' }),
      },
      {
        en: 'The hen put the dough in the oven. Soon the whole kitchen smelled so good! The dog, the cat, and the duck came running.',
        zh: '母雞把麵團放進烤箱。很快，整間廚房都聞起來好香！狗、貓和鴨子都跑了過來。',
        art: scene(`
          ${mOven(75, 262, 1.4)}
          ${mSteam(115, 215)}
          ${mHen(175, 264, 1.5, { flip: true })}${mBread(215, 266, 1.4)}${mSteam(215, 232)}
          ${dog(272, 268, 1, { flip: true })}${cat(322, 270, 1, { flip: true })}${duck(370, 270, 1, { flip: true })}`, { seed: 807, sky: 'indoor' }),
      },
      {
        en: '"Who will help me eat the bread?" asked the hen. "I will!" said the dog. "I will!" said the cat. "I will!" said the duck.',
        zh: '「誰來幫我吃麵包呢？」母雞問。「我來！」狗說。「我來！」貓說。「我來！」鴨子說。',
        art: scene(`
          ${mHen(55, 264, 1.5)}
          ${mTable(155, 266, 1.5)}${mBread(155, 232, 1.4)}
          ${dog(262, 268, 1.1, { flip: true })}${cat(318, 270, 1.1, { flip: true })}${duck(368, 270, 1.1, { flip: true })}`, { seed: 808, sky: 'indoor' }),
      },
      {
        en: '"No," said the little red hen. "I planted the wheat, I cut it, I took it to the mill, and I baked the bread. You did not help me."',
        zh: '「不行。」小紅母雞說。「我種了小麥、割了小麥、送去磨坊，又烤了麵包。你們都沒有幫我。」',
        art: scene(`
          ${tree(375, 244, 1.2, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mHen(215, 266, 1.7)}${mBread(265, 268, 1.3)}
          ${dog(125, 270, 1.1, { eyes: 'closed' })}${cat(55, 272, 1.1, { eyes: 'closed' })}${duck(335, 272, 1.1, { flip: true, eyes: 'closed' })}`, { seed: 809, sky: 'day' }),
      },
      {
        en: '"We are sorry," said the dog, the cat, and the duck. "Next time, we will help." The hen smiled. "Good. Next time, we will all work first. Then we will all eat."',
        zh: '「我們很抱歉。」狗、貓和鴨子說。「下一次，我們會幫忙。」母雞笑了。「好。下一次，我們大家先一起工作，然後再一起吃。」',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${mWheatField(238, false, 0, 400, 22)}
          ${mHen(215, 266, 1.6)}
          ${dog(60, 270, 1.1)}${cat(130, 272, 1.1)}${duck(300, 272, 1.1, { flip: true })}`, { seed: 810, sky: 'day' }),
      },
      {
        en: 'In spring, the hen and her friends planted wheat together. They cut it, ground it, and baked it together. Then they sat down and shared the warm bread. It was the best bread ever.',
        zh: '春天，母雞和朋友們一起種小麥。他們一起收割、磨粉、烘烤。然後大家坐下來，分享熱騰騰的麵包。那是最好吃的麵包了。',
        art: scene(`
          ${tree(365, 244, 1.3, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mHen(55, 262, 1.5)}${dog(115, 264, 1.2)}${cat(295, 264, 1.2, { flip: true })}${duck(350, 264, 1.2, { flip: true })}
          ${mTable(205, 272, 1.4)}${mBread(205, 240, 1.3)}`, { seed: 811, sky: 'day' }),
      },
    ],
  },
  {
    id: 'rumpelstiltskin',
    title: 'Rumpelstiltskin',
    zhTitle: '侏儒怪',
    category: 'grimm',
    release: '2026-11-12',
    minutes: 6,
    cover: scene(`
      ${mStraw(60, 262, 1.4)}${mGold(330, 262, 1.5)}
      ${mSpinningWheel(190, 258, 1.4)}
      ${mLittleMan(265, 262, 1.7, { flip: true, arms: 'up' })}`, { seed: 821, sky: 'indoor' }),
    pages: [
      {
        en: 'Once there was a miller who loved to boast. One day he told the king, "My daughter is so clever! She can spin straw into gold!"',
        zh: '從前有一個愛吹牛的磨坊主人。有一天，他對國王說：「我的女兒好聰明！她可以把稻草紡成金子！」',
        art: scene(`
          ${tree(375, 244, 1.2, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${mMill(70, 252, 1.3)}
          ${mMiller(190, 268, 1.2, { arms: 'up' })}
          ${mKing(300, 268, 1.2, { flip: true })}`, { seed: 822, sky: 'day' }),
      },
      {
        en: 'The king took the girl to his castle. He showed her a room full of straw. "Please spin all of this into gold by morning," he said. Then he left. The girl began to cry.',
        zh: '國王把女孩帶到城堡。他讓她看一個堆滿稻草的房間。「請在天亮以前把這些全都紡成金子。」他說完就離開了。女孩哭了起來。',
        art: scene(`
          ${mStraw(60, 266, 1.8)}${mStraw(170, 262, 1.2)}
          ${person(240, 268, 1, { adult: true, hairStyle: 'long', hair: C.hairBrown, top: '#5a9a5a', eyes: 'closed' })}
          ${mKing(335, 268, 1.1, { flip: true })}`, { seed: 823, sky: 'indoor' }),
      },
      {
        en: 'Suddenly, a strange little man came in. "Why are you crying?" he asked. "I cannot spin straw into gold," she said. "I will do it for your necklace," he said. She gave it to him, and he began to spin.',
        zh: '突然，一個奇怪的小矮人走了進來。「妳為什麼哭呢？」他問。「我沒辦法把稻草紡成金子。」她說。「我可以幫妳，只要妳給我妳的項鍊。」他說。她把項鍊給了他，他就開始紡了。',
        art: scene(`
          ${mStraw(50, 262, 1.3)}${mSpool(105, 266, 1)}
          ${mSpinningWheel(165, 262, 1.3)}
          ${mLittleMan(240, 266, 1.6, { flip: true })}
          ${person(330, 268, 1, { adult: true, hairStyle: 'long', hair: C.hairBrown, top: '#5a9a5a', flip: true, arms: 'out' })}
          <path d="M289,226 q8,12 16,0" stroke="#f2c14e" stroke-width="2.5" fill="none"/><circle cx="297" cy="239" r="3" fill="${C.red}"/>`, { seed: 824, sky: 'indoor' }),
      },
      {
        en: 'In the morning, the room was full of gold! The king was happy, but he wanted more. He took her to a bigger room of straw. The little man came again, and this time she gave him her ring.',
        zh: '早上，房間裡全是金子！國王很開心，可是他還想要更多。他把她帶到一個更大的稻草房間。小矮人又來了，這一次她把戒指給了他。',
        art: scene(`
          ${mKing(60, 268, 1.2)}
          ${mGold(125, 266, 1.1)}
          ${mStraw(215, 266, 2)}
          ${mLittleMan(300, 268, 1.6, { flip: true })}
          ${person(355, 270, 0.95, { adult: true, hairStyle: 'long', hair: C.hairBrown, top: '#5a9a5a', flip: true })}
          <circle cx="326" cy="223" r="4" fill="none" stroke="#f2c14e" stroke-width="2.5"/>`, { seed: 825, sky: 'indoor' }),
      },
      {
        en: 'The third night, the room was the biggest of all. "If you spin this gold, you will be my queen," said the king. The girl had nothing left to give. "Promise me your first child," said the little man. She had to say yes.',
        zh: '第三個晚上，房間比之前都還要大。國王說：「如果妳把這些紡成金子，妳就會成為我的王后。」女孩已經沒有東西可以給了。小矮人說：「答應我，把妳的第一個孩子給我。」她只好說好。',
        art: scene(`
          ${mStraw(45, 266, 1.5)}${mGold(350, 266, 1.7)}
          ${mSpinningWheel(130, 264, 1.3)}
          ${mLittleMan(205, 268, 1.6, { flip: true, arms: 'up' })}
          ${person(285, 270, 1, { adult: true, hairStyle: 'long', hair: C.hairBrown, top: '#5a9a5a', flip: true, arms: 'out' })}`, { seed: 826, sky: 'indoor' }),
      },
      {
        en: 'The girl became the queen. A year later, she had a beautiful baby. Then the little man came back. "Give me the child," he said. The queen cried. "Wait," he said. "If you can guess my name in three days, you may keep your baby."',
        zh: '女孩成了王后。一年後，她生了一個漂亮的寶寶。這時小矮人回來了。「把孩子交給我。」他說。王后哭了起來。「等一等。」他說。「如果妳能在三天內猜出我的名字，妳就可以留下妳的寶寶。」',
        art: scene(`
          ${mQueen(130, 268, 1.2, { arms: 'out' })}${mBaby(156, 212, 0.9)}
          ${mLittleMan(280, 268, 1.7, { flip: true, arms: 'up' })}`, { seed: 827, sky: 'indoor' }),
      },
      {
        en: 'The queen tried and tried. "Is it Tom? Is it Jack? Is it Peter?" "No, no, no!" said the little man, and he laughed. The queen did not know what to do.',
        zh: '王后試了又試。「是湯姆嗎？是傑克嗎？是彼得嗎？」「不對，不對，不對！」小矮人說，還哈哈大笑。王后不知道該怎麼辦。',
        art: scene(`
          ${speech(140, 90, 140, 'Tom? Jack? Peter?')}
          ${mQueen(130, 268, 1.2, { arms: 'up' })}
          ${mLittleMan(285, 268, 1.7, { flip: true })}${mAnger(285, 190)}`, { seed: 828, sky: 'indoor' }),
      },
      {
        en: 'The queen sent a messenger into the woods. At dusk, he saw a fire. A little man was dancing around it and singing, "No one knows my name! Rumpelstiltskin is my name!"',
        zh: '王后派了一個信差到森林裡。黃昏時，他看見一堆營火。一個小矮人在火邊跳舞唱歌：「沒有人知道我的名字！我的名字叫侏儒怪！」',
        art: scene(`
          ${mDarkTree(40, 252, 1.4)}${mDarkTree(370, 252, 1.5)}${mDarkTree(335, 256, 1)}
          ${ground(244)}
          ${person(75, 266, 0.9, { adult: true, dress: false, top: '#3f7a4a', legs: '#4a3a66', hat: 'cap', hatColor: '#5a3b2a' })}
          ${mFire(255, 268, 1.3)}
          ${mLittleMan(185, 266, 1.6, { arms: 'up' })}`, { seed: 829, sky: 'dusk' }),
      },
      {
        en: 'On the third day, the queen smiled. "Is your name Rumpelstiltskin?" "Someone told you!" he shouted. He stamped his foot very hard, and then he ran away. He never came back.',
        zh: '第三天，王后笑了。「你的名字是不是叫侏儒怪？」「是有人告訴妳的！」他大叫。他用力地跺腳，然後跑掉了，再也沒有回來。',
        art: scene(`
          ${mQueen(115, 268, 1.2, { arms: 'out' })}${mBaby(141, 212, 0.9)}
          ${mDust(268, 268)}
          ${mLittleMan(305, 266, 1.7, { flip: true })}${mAnger(305, 190)}`, { seed: 830, sky: 'indoor' }),
      },
      {
        en: 'The queen kept her baby, and the whole castle was happy. The miller was sorry that he had boasted. The king and queen learned to be kind and to tell the truth.',
        zh: '王后留下了她的寶寶，整座城堡都很開心。磨坊主人很後悔自己吹牛。國王和王后也學到要待人和善、要說實話。',
        art: scene(`
          ${castle(300, 252, 1.3)}
          ${ground(244, C.grassDay)}
          ${mMiller(60, 270, 1.1)}
          ${mKing(125, 270, 1.2)}${mQueen(195, 270, 1.2, { flip: true, arms: 'out' })}${mBaby(176, 212, 0.9)}`, { seed: 831, sky: 'day' }),
      },
    ],
  },
);
