// Classic stories batch f. Appends to STORIES from stories.js.

// ---- small one-off art helpers (prefixed f to avoid clashing with other batches) ----
function fDay(op = 0.2, color = '#ffd9a0') {
  return `<rect width="400" height="300" fill="${color}" opacity="${op}"/>`;
}
function fRoses(seed, y, xs, size = 1) {
  const rand = rng(seed);
  return xs.map((x) => {
    let dots = '';
    for (let i = 0; i < 7; i++) {
      dots += `<circle cx="${(x + (rand() - 0.5) * 50 * size).toFixed(0)}" cy="${(y - 8 - rand() * 36 * size).toFixed(0)}" r="${(3 + rand() * 2).toFixed(1)}" fill="${i % 2 ? '#f4a7c2' : '#e85d75'}"/>`;
    }
    return `<g><ellipse cx="${x}" cy="${y - 20 * size}" rx="${34 * size}" ry="${26 * size}" fill="#2f6b4f"/>
      <ellipse cx="${x - 12 * size}" cy="${y - 34 * size}" rx="${20 * size}" ry="${16 * size}" fill="#3d8a5f"/>${dots}</g>`;
  }).join('');
}
function fTallRoses(x, y, w, h, seed) {
  const rand = rng(seed);
  let dots = '';
  for (let i = 0; i < 12; i++) {
    dots += `<circle cx="${(x + (rand() - 0.5) * w * 0.9).toFixed(0)}" cy="${(y - 6 - rand() * (h - 12)).toFixed(0)}" r="${(3.5 + rand() * 2).toFixed(1)}" fill="${i % 2 ? '#f4a7c2' : '#e85d75'}"/>`;
  }
  return `<g><rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="${w / 3}" fill="#2f6b4f"/>
    <ellipse cx="${x - w / 6}" cy="${y - h * 0.7}" rx="${w / 3}" ry="${h / 4}" fill="#3d8a5f"/>${dots}</g>`;
}
function fSpindle(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-26" r="26" fill="none" stroke="#9a6b3f" stroke-width="5"/>
    <path d="M0,-52 V0 M-26,-26 H26 M-18,-44 L18,-8 M18,-44 L-18,-8" stroke="#9a6b3f" stroke-width="2"/>
    <rect x="44" y="-6" width="6" height="6" fill="#9a6b3f"/>
    <path d="M40,0 L46,-40 L52,0 Z" fill="#c9a782"/><circle cx="46" cy="-42" r="2.2" fill="${C.red}"/></g>`;
}
function fSparkle(x, y, s = 1) {
  return `<polygon transform="translate(${x} ${y}) scale(${s})" points="${starPoints(6, 2.4, 4)}" fill="${C.star}"/>`;
}
function fRoom(seed, win = true, day = false) {
  return `<rect width="400" height="300" fill="#3a3358"/>
    <rect y="235" width="400" height="65" fill="#4a3f6a"/>
    ${win ? `<path d="M290,160 V90 Q320,50 350,90 V160 Z" fill="${day ? '#8fd3ff' : '#14204a'}"/>${day ? `<circle cx="325" cy="95" r="12" fill="#ffe27a"/>` : `<circle cx="325" cy="95" r="12" fill="${C.moon}"/>${[300, 335].map((sx) => `<circle cx="${sx}" cy="120" r="1.5" fill="#fff"/>`).join('')}`}<path d="M320,60 V160 M290,115 H350" stroke="#6a5a7a" stroke-width="3"/>` : ''}`;
}
function fRain(seed, n = 40) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = rand() * 400, y = rand() * 280;
    out += `<path d="M${x.toFixed(0)},${y.toFixed(0)} l-3,10" stroke="#8fd3ff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>`;
  }
  return out;
}
function fReeds(xs, y, h = 60) {
  return xs.map((x, i) => `<path d="M${x},${y} Q${x + 6},${y - h / 2} ${x + (i % 2 ? 10 : -10)},${y - h - i * 4}" stroke="#4f8a4f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M${x + 5},${y} Q${x + 12},${y - h / 3} ${x + 18},${y - h * 0.7}" stroke="#3d7a45" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('');
}
function fLeaves(seed, n = 14, colors = ['#e8873a', '#d9473f', '#f2c14e']) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const lx = (rand() * 400).toFixed(0), ly = (30 + rand() * 230).toFixed(0);
    out += `<ellipse cx="${lx}" cy="${ly}" rx="6" ry="3" fill="${colors[i % colors.length]}" transform="rotate(${(rand() * 180).toFixed(0)} ${lx} ${ly})"/>`;
  }
  return out;
}
function fAutumnTree(x, y, s = 1, color = '#e8873a') {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-60" width="10" height="62" fill="#5a3b2a"/>
    <circle cx="0" cy="-80" r="30" fill="${color}"/><circle cx="-22" cy="-62" r="20" fill="#d9473f"/><circle cx="22" cy="-64" r="20" fill="#f2c14e"/></g>`;
}
function fWater(y, color = '#3f6f9a') {
  return `<path d="M0,${y} Q50,${y - 6} 100,${y} T200,${y} T300,${y} T400,${y} V300 H0 Z" fill="${color}"/>
    <path d="M30,${y + 18} h30 M150,${y + 26} h40 M290,${y + 16} h36 M70,${y + 40} h28" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".25"/>`;
}
function fReflect(inner, y) {
  return `<g opacity=".4" transform="translate(0 ${2 * y}) scale(1 -1)">${inner}</g>`;
}
function fSea() {
  return `<rect width="400" height="300" fill="#1b5a9a"/><rect y="150" width="400" height="150" fill="#1a4a85" opacity=".7"/>
    <path d="M0,262 Q100,248 200,262 T400,258 V300 H0 Z" fill="#cdb98a"/>`;
}
function fBubbles(seed, n = 10, y0 = 40, y1 = 250) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    out += `<circle cx="${(rand() * 400).toFixed(0)}" cy="${(y0 + rand() * (y1 - y0)).toFixed(0)}" r="${(2 + rand() * 4).toFixed(1)}" fill="none" stroke="#cfeaff" stroke-width="1.5" opacity=".7"/>`;
  }
  return out;
}
function fWeed(x, y, h = 60, color = '#2f9a6a') {
  return `<path d="M${x},${y} q-12,${-h / 3} 0,${-h / 2} q12,${-h / 4} 0,${-h / 2}" stroke="${color}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
}
function fFish(x, y, color, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="${color}"/>
    <polygon points="-12,0 -22,-8 -22,8" fill="${color}"/><circle cx="7" cy="-2" r="2" fill="${C.ink}"/></g>`;
}
function fWaves(y, color = C.sea) {
  return `<path d="M0,${y} Q25,${y - 9} 50,${y} T100,${y} T150,${y} T200,${y} T250,${y} T300,${y} T350,${y} T400,${y} V300 H0 Z" fill="${color}"/>
    <path d="M0,${y + 24} Q25,${y + 16} 50,${y + 24} T100,${y + 24} T150,${y + 24} T200,${y + 24} T250,${y + 24} T300,${y + 24} T350,${y + 24} T400,${y + 24} V300 H0 Z" fill="${C.seaLight}" opacity=".6"/>`;
}
function fNotes(x, y) {
  return `<text x="${x}" y="${y}" font-size="22" fill="${C.cream}" opacity=".85" font-family="Andika, sans-serif">&#9834; &#9835;</text>`;
}
function fBunting(y) {
  const cols = ['#e85d75', '#f2c14e', '#5dc1e8', '#8fd18f', '#c48fe8'];
  let out = `<path d="M0,${y} Q200,${y + 30} 400,${y}" stroke="#d6d0e4" stroke-width="2" fill="none"/>`;
  for (let i = 0; i < 9; i++) {
    const x = 20 + i * 45;
    const t = x / 400;
    const yy = y + 60 * t * (1 - t);
    out += `<polygon points="${x - 9},${yy.toFixed(0)} ${x + 9},${yy.toFixed(0)} ${x},${(yy + 18).toFixed(0)}" fill="${cols[i % 5]}"/>`;
  }
  return out;
}
function fShip(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-60,-20 H60 L44,10 H-44 Z" fill="#8a5a36"/>
    <rect x="-3" y="-90" width="6" height="70" fill="#6a4a2a"/>
    <path d="M6,-86 Q50,-60 44,-26 H6 Z" fill="#fff2df"/><path d="M-6,-80 Q-36,-56 -34,-26 H-6 Z" fill="#fff2df"/>
    <circle cx="-30" cy="-8" r="3" fill="${C.window}"/><circle cx="0" cy="-8" r="3" fill="${C.window}"/><circle cx="30" cy="-8" r="3" fill="${C.window}"/></g>`;
}
function fPea(x, y, r = 6) {
  return `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#c8f2a0" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="#6dbb4a"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.3}" fill="#c8f2a0"/>`;
}
function fZ(x, y, size = 18) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`;
}
const fPrincess = { hat: 'crown', hairStyle: 'long', top: '#f4a7c2' };
const fPrince = { adult: true, hat: 'crown', dress: false, top: '#7c8fd1' };
const fQueen = { adult: true, hat: 'crown', hairStyle: 'long', hair: C.hairGold, top: '#f4a7c2' };
const fKing = { adult: true, hat: 'crown', dress: false, top: '#c48fe8', beard: C.hairGray, hair: C.hairGray };
const fMermaid = { tail: '#3fb8a8', hairStyle: 'long', hair: C.red, dress: false, top: '#c48fe8' };
const fGran = { adult: true, tail: '#9a7fc4', hairStyle: 'bun', hair: C.hairGray, glasses: true, dress: false, top: '#9a7fc4', flip: true };
const fGrey = '#b4b4c0';

STORIES.push(
  {
    id: 'sleeping-beauty',
    title: 'Sleeping Beauty',
    zhTitle: '睡美人',
    category: 'grimm',
    minutes: 6,
    cover: scene(`
      ${ground(250, C.grassDay)}
      ${castle(200, 250, 1.1)}
      ${fTallRoses(95, 262, 50, 60, 3)}${fTallRoses(305, 262, 50, 60, 4)}${fRoses(5, 285, [150, 250], 0.9)}`, { seed: 61, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a king and a queen had a baby girl. They were so happy. They made a big party for the whole land.',
        zh: '很久很久以前，國王和王后生了一個小女兒。他們好開心，為全國的人辦了一場大派對。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${castle(200, 245, 1)}
          ${person(80, 275, 1, { ...fQueen, arms: 'up' })}
          ${person(320, 275, 1, { ...fKing, flip: true, arms: 'up' })}
          ${person(200, 285, 0.4, { hairStyle: 'long', top: '#fff2df' })}`, { seed: 62, sky: 'day' }),
      },
      {
        en: 'Three kind fairies came to the party. Each one gave the baby a gift. "Be kind," said one. "Be happy," said another. "Sing like a bird," said the third.',
        zh: '三位善良的仙子來參加派對。每一位都送給小寶寶一份禮物。「願你善良，」一位說。「願你快樂，」另一位說。「願你歌聲像小鳥，」第三位說。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${person(50, 275, 1, { adult: true, hat: 'pointy', hatColor: '#e58fa3', top: '#f4a7c2', hairStyle: 'long', hair: C.hairGold, arms: 'up' })}
          ${person(125, 275, 1, { adult: true, hat: 'pointy', hatColor: '#5dc1e8', top: '#8fd3ff', hairStyle: 'bun', hair: C.hairBrown, arms: 'up' })}
          ${person(200, 275, 1, { adult: true, hat: 'pointy', hatColor: '#8fd18f', top: '#b4e6b4', hairStyle: 'curly', hair: C.hairBlack, arms: 'up' })}
          <path d="M270,262 Q300,276 330,262 L324,236 H276 Z" fill="#c48fe8"/><rect x="274" y="228" width="52" height="10" rx="5" fill="#fff2df"/>
          <circle cx="300" cy="226" r="9" fill="${C.skin}"/><path d="M293,224 q7,-9 14,0" fill="${C.hairGold}"/>
          ${fSparkle(100, 130, 2)}${fSparkle(190, 90, 1.6)}${fSparkle(240, 150, 1.2)}${fSparkle(60, 80, 1.2)}`, { seed: 63, sky: 'day' }),
      },
      {
        en: 'Then an old fairy came in. Nobody had asked her to the party, and she felt cross. "One day she will touch a spindle," she said. "Then she will sleep for a very long time."',
        zh: '這時，一位老仙子走了進來。沒有人邀請她來參加派對，所以她很生氣。「有一天，她會碰到紡錘，」她說，「然後她會睡很久很久。」',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${castle(120, 250, 0.9)}
          ${person(280, 275, 1.1, { adult: true, hat: 'pointy', hatColor: '#4a3a6a', top: '#4a3a6a', hairStyle: 'long', hair: C.hairGray, glasses: true, flip: true, arms: 'out' })}
          ${fSparkle(210, 150, 1.8)}${fSparkle(190, 175, 1.2)}`, { seed: 64, sky: 'day' }),
      },
      {
        en: 'The years went by, and the baby grew into a kind princess. One day, she found a little room at the top of a tower. In it sat an old spinning wheel.',
        zh: '一年一年過去，小寶寶長成了善良的公主。有一天，她在高塔的最上面發現一間小房間。房間裡有一台舊紡車。',
        art: scene(`
          ${fRoom(1, true, true)}
          ${fSpindle(250, 250, 1.3)}
          ${person(130, 262, 1.2, fPrincess)}`, { seed: 65, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'The princess touched the spindle. "Oh!" she said. She felt very, very sleepy. She lay down on a soft bed, closed her eyes, and fell fast asleep.',
        zh: '公主碰到了紡錘。「哦！」她說。她覺得好睏好睏。她躺在一張軟軟的床上，閉上眼睛，一下子就睡著了。',
        art: scene(`
          ${fRoom(2, true, true)}
          ${fSpindle(80, 255, 0.8)}
          ${person(215, 272, 1.2, { ...fPrincess, eyes: 'closed' })}
          ${bed(215, 262, 1.5, '#c48fe8')}
          ${fZ(250, 130, 20)}`, { seed: 66, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'Soon the whole castle was asleep. The king, the queen, the cook, the cat, and the dog all closed their eyes. The castle was as quiet as the night.',
        zh: '很快，整座城堡都睡著了。國王、王后、廚師、貓和狗全都閉上了眼睛。城堡像夜晚一樣安靜。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${castle(200, 245, 0.85)}
          ${person(60, 278, 1, { ...fQueen, eyes: 'closed' })}
          ${person(125, 278, 1, { ...fKing, eyes: 'closed' })}
          ${dog(205, 282, 1, { eyes: 'closed' })}
          ${cat(285, 280, 1, { eyes: 'closed' })}
          ${person(350, 278, 1, { adult: true, hat: 'cap', hatColor: '#fff', dress: false, top: '#fff', eyes: 'closed', flip: true })}
          ${fZ(40, 160)}${fZ(300, 190)}`, { seed: 67, sky: 'dusk' }),
      },
      {
        en: 'Rose bushes began to grow around the castle. They grew tall and thick, and pretty pink roses opened on them. For a hundred years, nobody could see the castle.',
        zh: '城堡周圍開始長出玫瑰叢。它們長得又高又密，上面開滿了漂亮的粉紅玫瑰。一百年來，沒有人看得見那座城堡。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${castle(200, 250, 0.85)}
          ${fTallRoses(60, 275, 70, 120, 5)}${fTallRoses(140, 285, 70, 90, 6)}${fTallRoses(215, 285, 70, 80, 7)}${fTallRoses(290, 280, 70, 100, 8)}${fTallRoses(350, 275, 60, 125, 9)}`, { seed: 68, sky: 'day' }),
      },
      {
        en: 'One day, a prince came walking by. He saw the roses and stopped. Then the roses opened by themselves, like a big green door, and the prince walked in.',
        zh: '有一天，一位王子走了過來。他看見玫瑰叢，停下了腳步。接著玫瑰自己打開了，像一扇綠色的大門，王子就走了進去。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${castle(285, 250, 0.9)}
          ${fTallRoses(205, 280, 60, 110, 10)}${fTallRoses(365, 280, 60, 110, 11)}
          ${person(90, 275, 1, { ...fPrince, arms: 'out' })}`, { seed: 69, sky: 'day' }),
      },
      {
        en: 'The prince found the princess in the tower room. "Hello," he said softly. "It is time to wake up." The princess opened her eyes and smiled.',
        zh: '王子在高塔的房間裡找到了公主。「你好，」他輕輕地說，「該起床囉。」公主睜開眼睛，笑了。',
        art: scene(`
          ${fRoom(3, true, true)}
          ${person(85, 272, 1.1, { ...fPrince, arms: 'up' })}
          ${person(250, 272, 1.2, fPrincess)}
          ${bed(250, 262, 1.5, '#c48fe8')}`, { seed: 70, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'All over the castle, everyone woke up yawning. They had a big happy party. That night, everyone went to bed and slept very well. Good night.',
        zh: '整座城堡裡，大家都打著哈欠醒了過來。他們開了一場快樂的大派對。那天晚上，大家都上床睡覺，睡得好香。晚安。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${castle(200, 250, 0.7)}
          ${fBunting(40)}
          ${person(55, 278, 1, { ...fQueen, arms: 'up' })}
          ${person(125, 278, 1, { ...fPrince, arms: 'up' })}
          ${person(200, 285, 1, fPrincess)}
          ${person(275, 278, 1, { ...fKing, flip: true, arms: 'up' })}
          ${person(345, 278, 1, { adult: true, hat: 'cap', hatColor: '#fff', dress: false, top: '#fff', flip: true, arms: 'up' })}`, { seed: 71, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'ugly-duckling',
    title: "The Ugly Duckling",
    zhTitle: '醜小鴨',
    category: 'andersen',
    minutes: 5,
    cover: scene(`
      ${fWater(215)}
      ${fReeds([40, 70, 340, 370], 225, 70)}
      ${fReflect(swan(200, 225, 1.3), 225)}
      ${swan(200, 225, 1.3)}`, { seed: 72, sky: 'day' }),
    pages: [
      {
        en: 'Mother Duck sat on her eggs for a long time. Crack, crack! The eggs opened, and out came little yellow ducklings. The last one was big and grey.',
        zh: '鴨媽媽孵蛋孵了好久。啪啪！蛋殼裂開了，一隻隻黃色的小鴨跑出來。最後一隻又大又灰。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(8)}
          ${duck(80, 262, 1.7)}
          ${duck(185, 262, 0.8)}${duck(235, 268, 0.8)}${duck(285, 262, 0.8)}
          ${duck(345, 266, 1, { feather: fGrey })}`, { seed: 73, sky: 'day' }),
      },
      {
        en: '"You look so different," said the other ducks. They laughed at the grey duckling. He felt sad and wanted a place to hide.',
        zh: '「你長得好不一樣喔，」其他的鴨子說。他們笑那隻灰色的小鴨。他覺得好難過，想找個地方躲起來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${duck(40, 268, 1.1)}${duck(110, 272, 1.1)}${duck(180, 268, 1.1)}
          ${duck(330, 270, 1.3, { feather: fGrey, flip: true })}
          <text x="60" y="190" font-size="16" fill="${C.cream}" font-family="Andika, sans-serif" opacity=".85">ha ha</text>
          <text x="140" y="175" font-size="16" fill="${C.cream}" font-family="Andika, sans-serif" opacity=".85">ha ha</text>`, { seed: 74, sky: 'day' }),
      },
      {
        en: 'So the duckling walked away, all alone. It was summer. He found a quiet pond with tall green grass, and he stayed there.',
        zh: '於是小鴨自己一個人走開了。那時是夏天。他找到一個安靜的池塘，旁邊有高高的綠草，他就待在那裡。',
        art: scene(`
          ${ground(235, C.grassDay)}
          <ellipse cx="200" cy="272" rx="150" ry="22" fill="#3d7f8f"/>
          ${fReeds([30, 60, 330, 365], 250, 70)}
          ${duck(200, 262, 1.5, { feather: fGrey })}`, { seed: 75, sky: 'day', showMoon: false }),
      },
      {
        en: 'Then autumn came. Orange leaves fell from the trees, and the wind was cold. The little duckling kept going, and he was brave.',
        zh: '接著秋天來了。橘色的葉子從樹上掉下來，風好冷。小鴨繼續往前走，他好勇敢。',
        art: scene(`
          
          ${fAutumnTree(60, 255, 1.1)}${fAutumnTree(340, 255, 1)}
          ${ground(245, '#5a6a3a')}
          ${fLeaves(4)}
          <path d="M120,150 q30,-12 60,0 M230,130 q30,-12 60,0" stroke="#fff" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"/>
          ${duck(200, 270, 1.5, { feather: fGrey })}`, { seed: 76, sky: 'day', showMoon: false }),
      },
      {
        en: 'Winter came, and snow fell. The duckling found a warm spot in the tall grass. The snow lay on him like a soft white blanket.',
        zh: '冬天來了，下起了雪。小鴨在高高的草叢裡找到一個溫暖的地方。雪像一條軟軟的白毯子蓋在他身上。',
        art: scene(`
          ${ground(250, '#dfe7f5')}
          ${fReeds([60, 90, 300, 335], 262, 70)}
          ${duck(200, 270, 1.5, { feather: fGrey, eyes: 'closed' })}
          <ellipse cx="196" cy="236" rx="30" ry="9" fill="#fff"/><circle cx="180" cy="232" r="6" fill="#fff"/>`, { seed: 77, sky: 'snow' }),
      },
      {
        en: 'At last it was spring. The sun was warm, and the ice melted. The duckling saw big white birds on the lake. They were swans, and they were beautiful.',
        zh: '春天終於來了。太陽暖暖的，冰也融化了。小鴨看見湖上有幾隻白色的大鳥。那是天鵝，牠們好美。',
        art: scene(`
          ${fWater(215)}
          <path d="M0,300 V235 Q60,222 130,236 V300 Z" fill="#3f7a4a"/>
          ${flowers(3, 280, 4)}
          ${duck(85, 245, 1.2, { feather: fGrey })}
          ${swan(260, 235, 1)}${swan(335, 245, 0.85)}`, { seed: 78, sky: 'day', showMoon: false }),
      },
      {
        en: 'He swam to them slowly. Then he looked down at the water. He saw a white swan looking back at him! "That is me," he said.',
        zh: '他慢慢游向他們。然後他低頭看著水面。他看見一隻白天鵝正看著他！「那就是我，」他說。',
        art: scene(`
          ${fWater(225)}
          ${fReflect(swan(180, 228, 1.1), 228)}
          ${duck(180, 226, 1.4, { feather: fGrey })}
          <ellipse cx="180" cy="236" rx="40" ry="5" fill="none" stroke="#fff" stroke-width="1.5" opacity=".3"/>`, { seed: 79, sky: 'day', showMoon: false }),
      },
      {
        en: 'The swans swam to him. "Welcome," they said. "Come and swim with us." Now he had many friends.',
        zh: '天鵝們游到他身邊。「歡迎，」牠們說，「來跟我們一起游吧。」現在他有好多朋友了。',
        art: scene(`
          ${fWater(215)}
          ${swan(70, 238, 0.9)}
          ${swan(190, 230, 1.1, { flip: true })}${swan(270, 240, 1, { flip: true })}${swan(345, 232, 1.05, { flip: true })}
          ${fSparkle(130, 130, 1.6)}${fSparkle(230, 100, 1.2)}`, { seed: 80, sky: 'day', showMoon: false }),
      },
      {
        en: 'The young swan felt happy. He was not ugly. He was special, just as he was. That night, he put his head under his wing and slept with his new friends. Good night.',
        zh: '年輕的天鵝好快樂。他一點也不醜。他本來的樣子就很特別。那天晚上，他把頭藏在翅膀下，和新朋友一起睡著了。晚安。',
        art: scene(`
          ${fWater(215)}
          ${fReeds([30, 365], 225, 60)}
          ${swan(120, 240, 1, { eyes: 'closed' })}${swan(210, 232, 1.1, { eyes: 'closed' })}${swan(295, 242, 0.9, { eyes: 'closed' })}`, { seed: 81 }),
      },
    ],
  },
  {
    id: 'princess-and-the-pea',
    title: 'The Princess and the Pea',
    zhTitle: '豌豆公主',
    category: 'andersen',
    minutes: 5,
    cover: scene(`
      ${ground(262, C.grassDay)}
      ${mattresses(200, 268, 1.2, 8)}
      ${person(200, 168, 1, { ...fPrincess, arms: 'up' })}
      ${fPea(330, 255, 8)}`, { seed: 82, sky: 'day' }),
    pages: [
      {
        en: 'A prince wanted to marry a real princess. He looked in many lands and met many princesses. But he was never sure, so he came home.',
        zh: '有一位王子想娶一位真正的公主。他走遍了好多地方，見過好多公主。可是他一直不確定，所以就回家了。',
        art: scene(`
          ${tree(40, 255, 1, C.treeDay)}${tree(110, 250, 0.8, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${castle(320, 250, 0.8)}
          ${person(190, 275, 1, { ...fPrince, arms: 'out' })}`, { seed: 83, sky: 'day' }),
      },
      {
        en: 'One night, it rained and rained. Someone knocked on the castle door. Knock, knock! The old king went to open it.',
        zh: '有一天晚上，雨一直下一直下。有人來敲城堡的門。叩叩！年老的國王去開門。',
        art: scene(`
          ${cloud(90, 55, 1.6)}${cloud(300, 45, 1.4)}
          ${ground(250)}
          ${castle(260, 250, 0.9)}
          ${person(150, 280, 1, { ...fPrincess, arms: 'up' })}
          ${fRain(5, 45)}`, { seed: 84, showMoon: false }),
      },
      {
        en: 'A girl stood there, all wet. Rain ran down her hair, and her shoes were full of water. "I am a princess," she said.',
        zh: '門外站著一個全身濕透的女孩。雨水從她的頭髮滴下來，鞋子裡也都是水。「我是公主，」她說。',
        art: scene(`
          ${ground(250)}
          <path d="M70,255 V150 Q150,70 230,150 V255 Z" fill="${C.window}"/>
          ${person(150, 265, 1, fKing)}
          ${person(300, 275, 1.1, { ...fPrincess, flip: true, arms: 'up' })}
          ${fRain(6, 40)}`, { seed: 85, showMoon: false }),
      },
      {
        en: '"We will see," thought the queen. She went to the guest room and put one little green pea on the bed.',
        zh: '「我們來看看吧，」王后心想。她走進客房，把一顆小小的綠豌豆放在床上。',
        art: scene(`
          ${fRoom(4)}
          ${bed(220, 262, 1.5, '#7c8fd1')}
          ${fPea(235, 217, 7)}
          ${person(90, 272, 1.1, { ...fQueen, arms: 'out' })}`, { seed: 86, showMoon: false }),
      },
      {
        en: 'Then the queen put twenty soft mattresses on top of the pea. It was a very tall bed. The princess had to climb a ladder to get in.',
        zh: '然後王后把二十張軟軟的床墊疊在豌豆上面。那是一張非常高的床。公主得爬梯子才能上去。',
        art: scene(`
          ${fRoom(5, false)}
          ${mattresses(210, 262, 1, 8)}
          <path d="M268,262 L282,170 M290,262 L304,170 M272,240 h18 M275,215 h18 M279,190 h18" stroke="#9a6b3f" stroke-width="4" stroke-linecap="round"/>
          ${person(85, 272, 1.1, { ...fQueen, arms: 'up' })}
          ${person(350, 272, 0.9, { ...fPrincess, flip: true })}`, { seed: 87 }),
      },
      {
        en: 'The princess lay down, but she could not sleep. She turned this way and that way. "Something is hard," she said. "What is it?"',
        zh: '公主躺了下來，可是睡不著。她翻過來又翻過去。「有個東西硬硬的，」她說，「那是什麼呢？」',
        art: scene(`
          ${fRoom(6, false)}
          ${mattresses(200, 278, 1, 8)}
          ${person(200, 194, 1, { ...fPrincess, arms: 'out' })}
          <text x="255" y="130" font-size="22" fill="${C.cream}" font-family="Andika, sans-serif" opacity=".85">hmm...</text>`, { seed: 88 }),
      },
      {
        en: 'In the morning, the queen asked, "Did you sleep well?" "Not very well," said the princess. "There was something hard in my bed, and I could not sleep."',
        zh: '早上，王后問：「你睡得好嗎？」「不太好，」公主說，「我的床上有個硬硬的東西，我睡不著。」',
        art: scene(`
          ${fRoom(7, true, true)}
          ${mattresses(95, 270, 0.8, 8)}
          ${person(240, 272, 1.1, { ...fQueen, flip: true })}
          ${person(330, 272, 1.1, { ...fPrincess, flip: true })}`, { seed: 89, sky: 'indoor', showMoon: false }),
      },
      {
        en: '"A real princess can feel a tiny pea under twenty mattresses!" said the queen. The prince smiled. Now they knew she was a real princess.',
        zh: '「只有真正的公主，才能隔著二十張床墊感覺到一顆小豌豆！」王后說。王子笑了。現在他們知道她是真正的公主了。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${person(65, 278, 1, { ...fKing, arms: 'up' })}
          ${person(135, 278, 1, { ...fQueen, arms: 'up' })}
          <rect x="190" y="235" width="30" height="5" rx="2" fill="#9a6b3f"/><rect x="198" y="240" width="4" height="35" fill="#9a6b3f"/><rect x="208" y="240" width="4" height="35" fill="#9a6b3f"/>
          ${fPea(205, 228, 6)}
          ${person(275, 278, 1, { ...fPrince, flip: true })}
          ${person(345, 278, 1, { ...fPrincess, flip: true })}
          ${fSparkle(205, 180, 2)}`, { seed: 90, sky: 'day' }),
      },
      {
        en: 'The queen took the pea away and made a new, soft bed. That night, the princess slept like a baby. Good night.',
        zh: '王后把豌豆拿走，鋪了一張新的軟床。那天晚上，公主睡得像寶寶一樣香。晚安。',
        art: scene(`
          ${fRoom(8)}
          ${person(215, 272, 1.2, { ...fPrincess, eyes: 'closed' })}
          ${bed(215, 262, 1.5, '#e58fa3')}
          ${fZ(255, 130, 20)}
          ${person(335, 275, 1, { ...fQueen, flip: true })}`, { seed: 91, showMoon: false }),
      },
    ],
  },
  {
    id: 'little-mermaid',
    title: 'The Little Mermaid',
    zhTitle: '小美人魚',
    category: 'andersen',
    minutes: 6,
    cover: scene(`
      ${fWaves(215)}
      ${rock(200, 232, 1.4)}
      ${person(200, 200, 1.1, fMermaid)}`, { seed: 92, sky: 'day' }),
    pages: [
      {
        en: 'Deep in the sea, there was a palace made of shells. A little mermaid lived there with her sisters and her grandmother. She had long red hair and a pretty green tail.',
        zh: '在深深的海底，有一座用貝殼做成的宮殿。小美人魚和姐姐們、還有奶奶住在那裡。她有一頭紅色的長髮和一條漂亮的綠尾巴。',
        art: scene(`
          ${fSea()}${fBubbles(1, 12)}
          ${fWeed(30, 265, 70)}${fWeed(370, 265, 80)}
          ${castle(200, 262, 0.85)}
          ${person(90, 275, 1, fMermaid)}
          ${person(310, 275, 0.9, { tail: '#e58fa3', hairStyle: 'long', hair: C.hairGold, dress: false, top: '#f2c14e', flip: true })}`, { seed: 93, sky: 'underwater', showMoon: false }),
      },
      {
        en: 'The little mermaid loved to sing, and the fish loved to listen. But most of all, she loved to hear stories about the world above the sea.',
        zh: '小美人魚最愛唱歌，魚兒也最愛聽。但她最喜歡的，是聽人講海面上那個世界的故事。',
        art: scene(`
          ${fSea()}${fBubbles(2, 10)}
          ${fWeed(35, 265, 80)}${fWeed(365, 265, 70)}
          ${fFish(290, 150, '#f2994a', 1.3, true)}${fFish(330, 190, '#f4a7c2', 1, true)}${fFish(70, 130, '#f2c14e', 1.1)}
          ${person(180, 270, 1.4, { ...fMermaid, arms: 'up' })}
          ${fNotes(235, 150)}`, { seed: 94, sky: 'underwater', showMoon: false }),
      },
      {
        en: 'On her birthday, she was allowed to swim up to the top of the sea. Up, up, up she went, past the little bubbles.',
        zh: '生日那天，她可以游到海面上去看看。她一直往上、往上、往上游，經過一顆顆小泡泡。',
        art: scene(`
          <rect y="80" width="400" height="220" fill="#1b5a9a"/><rect y="180" width="400" height="120" fill="#1a4a85" opacity=".7"/>
          <path d="M0,80 Q50,72 100,80 T200,80 T300,80 T400,80 V92 H0 Z" fill="#5a9ad6" opacity=".6"/>
          ${fBubbles(3, 14, 100, 270)}
          ${person(200, 245, 1.2, { ...fMermaid, arms: 'up' })}`, { seed: 95, sky: 'day' }),
      },
      {
        en: 'At the top, she saw a big ship under the stars. A young prince stood on it. He had a kind face, and the little mermaid liked him at once.',
        zh: '在海面上，她看見星星下面有一艘大船。一位年輕的王子站在船上。他的臉看起來很和善，小美人魚一下子就喜歡上他了。',
        art: scene(`
          ${fWaves(222)}
          ${fShip(290, 218, 1)}
          ${person(300, 196, 0.6, fPrince)}
          ${fWaves(238, C.seaLight)}
          ${person(95, 262, 1, { ...fMermaid, arms: 'up' })}
          ${fWaves(262, C.sea)}`, { seed: 96 }),
      },
      {
        en: 'Then the wind blew, and the waves rocked the ship. The prince got into a small boat. The mermaid was not afraid. She swam close and pushed the boat gently to the shore.',
        zh: '接著風吹了起來，海浪把大船搖得晃來晃去。王子坐進一艘小船。小美人魚一點也不怕。她游過去，輕輕地把小船推向岸邊。',
        art: scene(`
          <ellipse cx="90" cy="60" rx="70" ry="26" fill="#5a6a8a"/><ellipse cx="150" cy="70" rx="55" ry="22" fill="#6a7a9a"/><ellipse cx="320" cy="50" rx="60" ry="22" fill="#5a6a8a"/>
          <path d="M60,100 l-10,24 M300,90 l-10,24" stroke="#8fd3ff" stroke-width="2" opacity=".6" stroke-linecap="round"/>
          ${fWaves(225)}
          ${boat(250, 232, 1.2)}
          ${person(250, 205, 0.6, fPrince)}
          ${person(150, 262, 1, { ...fMermaid, arms: 'out' })}
          ${fWaves(258, C.seaLight)}`, { seed: 97 }),
      },
      {
        en: 'On the beach, the prince sat on the warm sand. The little mermaid sat on a rock in the water and sang a soft song. "Thank you," said the prince. "Who are you?"',
        zh: '在沙灘上，王子坐在溫暖的沙子上。小美人魚坐在水裡的岩石上，輕輕地唱著歌。「謝謝你，」王子說，「你是誰？」',
        art: scene(`
          ${fWaves(215)}
          <path d="M400,300 V225 Q330,215 250,250 Q220,270 200,300 Z" fill="#cdb98a"/>
          ${rock(110, 240, 1.2)}
          ${person(110, 215, 1.1, fMermaid)}
          ${person(310, 268, 1, { ...fPrince, flip: true, arms: 'up' })}`, { seed: 98, sky: 'day' }),
      },
      {
        en: 'The mermaid swam home, but she could not stop thinking about the shore. She told her grandmother everything. "I want to see the land again," she said.',
        zh: '小美人魚游回家，但她一直想著那片岸邊。她把一切都告訴了奶奶。「我想再去看看陸地，」她說。',
        art: scene(`
          ${fSea()}${fBubbles(4, 10)}
          ${fWeed(35, 265, 80)}${fWeed(365, 265, 70)}
          ${person(115, 272, 1.2, { ...fMermaid, arms: 'out' })}
          ${person(290, 272, 1.2, fGran)}`, { seed: 99, sky: 'underwater', showMoon: false }),
      },
      {
        en: 'Grandmother smiled. "You do not need to change, my dear," she said. "Visit the shore at night, when the moon is high. You can keep your tail and your voice."',
        zh: '奶奶笑了。「你不需要改變什麼，親愛的，」她說，「月亮高高掛起的夜晚，你就去岸邊看看吧。你可以保有你的尾巴和你的歌聲。」',
        art: scene(`
          ${fSea()}${fBubbles(5, 8)}
          <circle cx="330" cy="60" r="26" fill="${C.moon}" opacity=".55"/><circle cx="330" cy="60" r="44" fill="${C.moon}" opacity=".12"/>
          ${fWeed(35, 265, 80)}${fWeed(365, 265, 70)}
          ${person(115, 272, 1.2, fMermaid)}
          ${person(290, 272, 1.2, { ...fGran, arms: 'out' })}`, { seed: 100, sky: 'underwater', showMoon: false }),
      },
      {
        en: 'The next night, the prince was waiting with a little lantern. They talked about the land and the sea, and they became good friends. Every night, they waved hello to each other.',
        zh: '隔天晚上，王子提著一盞小燈籠在等她。他們聊著陸地和大海，成了好朋友。每個晚上，他們都會互相揮手問好。',
        art: scene(`
          ${fWaves(215)}
          <path d="M400,300 V225 Q330,215 250,250 Q220,270 200,300 Z" fill="#cdb98a"/>
          ${rock(100, 240, 1.2)}
          ${person(100, 215, 1.1, { ...fMermaid, arms: 'up' })}
          ${person(320, 268, 1, { ...fPrince, flip: true, arms: 'up' })}
          <circle cx="293" cy="205" r="22" fill="${C.window}" opacity=".25"/><rect x="288" y="206" width="10" height="13" rx="3" fill="${C.window}"/>`, { seed: 101 }),
      },
      {
        en: 'One night, the prince was tired. The little mermaid sang a slow song from the waves. He heard it from his window and fell asleep. Then she swam home and went to bed. Good night.',
        zh: '有一天晚上，王子累了。小美人魚在海浪中唱起一首慢慢的歌。他在窗邊聽著，就睡著了。然後她游回家，也上床睡覺了。晚安。',
        art: scene(`
          <path d="M400,300 V150 Q330,140 270,190 Q240,230 220,300 Z" fill="#2f5a4f"/>
          ${castle(335, 175, 0.6)}
          ${fWaves(225)}
          ${rock(110, 245, 1.2)}
          ${person(110, 222, 1.1, { ...fMermaid, eyes: 'closed' })}
          ${fNotes(150, 160)}`, { seed: 102 }),
      },
    ],
  },
);
