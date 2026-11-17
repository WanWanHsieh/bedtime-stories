// Daily stories batch ad (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with ad to avoid clashing with other batches). Uses earlier batch helpers too.
// The peacock and the crane.
function adPeacock(x, y, s = 1, { fan = true, flip = false } = {}) {
  let tail = '';
  if (fan) {
    for (let k = 0; k < 9; k++) {
      const a = (-160 + k * 17.5) * Math.PI / 180;
      const tx = Math.cos(a) * 70, ty = -40 + Math.sin(a) * 70;
      tail += `<path d="M0,-40 L${tx.toFixed(1)},${ty.toFixed(1)}" stroke="#3e8a6a" stroke-width="10" stroke-linecap="round"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" fill="#2f6aa8"/><circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.4" fill="#f2c14e"/>`;
    }
  } else {
    tail = '<path d="M-14,-24 q-40,10 -70,20 q30,-14 64,-34 Z" fill="#3e8a6a"/>';
  }
  return wrap(x, y, s, flip, `${tail}
    <path d="M-4,0 v-18 M6,0 v-18" stroke="#9a8a7a" stroke-width="2.6"/>
    <ellipse cx="0" cy="-30" rx="16" ry="14" fill="#2f6aa8"/>
    <path d="M6,-38 q8,-14 4,-30" stroke="#2f6aa8" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="10" cy="-70" r="7" fill="#2f6aa8"/><polygon points="16,-70 24,-68 16,-66" fill="#e8a03a"/>
    ${[-4, 0, 4].map((d) => `<path d="M10,-77 l${d},-9" stroke="#2f6aa8" stroke-width="1.4"/><circle cx="${10 + d}" cy="-87" r="1.8" fill="#2f6aa8"/>`).join('')}
    ${eye(11, -71, false, 1.4)}`);
}
function adFlyingCrane(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-6,0 q-30,-30 -60,-26 q26,10 50,30 Z" fill="#f8f6f0"/><path d="M6,0 q30,-34 64,-30 q-28,12 -54,32 Z" fill="#f8f6f0"/>
    <ellipse cx="0" cy="0" rx="22" ry="8" fill="#f8f6f0"/><path d="M18,-2 h30" stroke="#f8f6f0" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="-2" r="5" fill="#f8f6f0"/><circle cx="50" cy="-6" r="2.6" fill="#d9473f"/>
    <path d="M54,-2 l14,2 l-14,2 Z" fill="#e8873a"/><path d="M-20,2 h-24" stroke="#e8873a" stroke-width="2"/><path d="M-22,-4 q-10,4 -14,8" stroke="#2b2430" stroke-width="5" fill="none"/>`);
}

// Why the sky is far away.
function adLowSky(y = 90) {
  return `<rect width="400" height="${y}" fill="#bcd8f0"/><path d="M0,${y} ${Array.from({ length: 9 }, (_, i) => `q25,18 50,0`).join(' ')} V0 H0 Z" fill="#bcd8f0"/>
    ${[60, 170, 290].map((cx) => `<ellipse cx="${cx}" cy="${y - 30}" rx="40" ry="12" fill="#f4f8ff" opacity=".8"/>`).join('')}`;
}
function adSkyPiece(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-14,-6 q4,-12 16,-10 q14,0 12,12 q-2,10 -14,8 q-16,0 -14,-10 Z" fill="#bcd8f0" stroke="#8fb4d8" stroke-width="2"/><ellipse cx="2" cy="-8" rx="8" ry="3" fill="#f4f8ff"/>`);
}
function adVillager(x, y, s = 1, i = 0, o = {}) {
  return person(x, y, s, { adult: i % 2 === 0, top: ['#e8a03a', '#4fb0a8', '#d9473f', '#7a5ab8'][i % 4], hair: C.hairBlack, hairStyle: ['short', 'braids', 'curly', 'bun'][i % 4], dress: i % 2 === 1, legs: '#5a4a3a', ...o });
}
function adGreedy(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, top: '#c9473f', hair: C.hairBlack, hairStyle: 'bun', ...o });
}
function adHut(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-34" y="-46" width="68" height="46" fill="#c9a060"/><polygon points="-46,-42 0,-82 46,-42" fill="#9a7a3a"/><rect x="-9" y="-28" width="18" height="28" fill="#6a4426"/>`);
}
function adField(y = 250) {
  return [40, 90, 140, 190, 240, 290, 340].map((x) => `<path d="M${x},${y + 10} v-26" stroke="#5f9a4a" stroke-width="3"/><ellipse cx="${x}" cy="${y - 18}" rx="5" ry="10" fill="#e8c84a"/>`).join('');
}

// The stone in the road.
function adRoad(y = 245) {
  return `${ground(y, C.grassDay)}<path d="M0,${y + 20} Q200,${y + 4} 400,${y + 20} V${y + 46} Q200,${y + 28} 0,${y + 46} Z" fill="#d9c08a"/>`;
}
function adBigStone(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-50,0 Q-56,-40 -20,-56 Q20,-66 46,-36 Q60,-10 50,0 Z" fill="#9a9aa6"/><path d="M-30,-30 q10,-6 20,0 M10,-46 q10,2 14,10" stroke="#7a7a86" stroke-width="3" fill="none"/>`);
}
function adMerchant(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#7a2f6a', legs: '#2b2430', hair: C.hairBrown, beard: C.hairBrown, hat: 'hunter', hatColor: '#2b2430', ...o });
}
function adSoldier(x, y, s = 1, o = {}) {
  return vSoldier(x, y, s, o);
}
function adFarmGirl(x, y, s = 1, o = {}) {
  return person(x, y, s, { top: '#8fd18f', hair: C.hairBrown, hairStyle: 'braids', ...o });
}
function adGoldBag(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-16,0 Q-22,-20 -10,-28 L-6,-34 H6 L10,-28 Q22,-20 16,0 Z" fill="#c9a060" stroke="#9a7a3a" stroke-width="2"/><path d="M-7,-31 h14" stroke="#d9473f" stroke-width="3"/>
    <text x="0" y="-10" text-anchor="middle" font-size="14" font-weight="700" fill="#7a5a2a" font-family="sans-serif">$</text>`);
}
function adNote(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-14" y="-18" width="28" height="18" rx="2" fill="#fbfbf4" stroke="#c9c4b8"/><path d="M-9,-12 h18 M-9,-7 h14" stroke="#8a8a96" stroke-width="1.4"/>`);
}
function adKingHide(x, y, s = 1, o = {}) {
  return mKing(x, y, s, o);
}

// The little penguin's snowy night.
function adPenguin(x, y, s = 1, { eyes = 'open', flip = false, baby = false } = {}) {
  const body = baby ? '#8a8a96' : '#2b2430';
  return wrap(x, y, s, flip, `<ellipse cx="-8" cy="-1" rx="7" ry="3" fill="#e8a03a"/><ellipse cx="8" cy="-1" rx="7" ry="3" fill="#e8a03a"/>
    <ellipse cx="0" cy="-30" rx="20" ry="28" fill="${body}"/><ellipse cx="0" cy="-26" rx="13" ry="21" fill="${baby ? '#dcdce4' : '#fbfbff'}"/>
    <path d="M-19,-34 q-10,14 -6,24" stroke="${body}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M19,-34 q10,14 6,24" stroke="${body}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-56" r="13" fill="${body}"/>${baby ? '' : '<ellipse cx="0" cy="-52" rx="8" ry="6" fill="#fbfbff"/>'}
    ${eye(-4, -58, eyes === 'closed', 1.8, baby ? C.ink : '#2b2430')}${eye(4, -58, eyes === 'closed', 1.8, baby ? C.ink : '#2b2430')}
    ${baby ? '<circle cx="-4" cy="-58" r="3" fill="#fbfbff" opacity="0"/>' : ''}<polygon points="-3,-52 3,-52 0,-47" fill="#e8a03a"/>`);
}
function adIce(y = 245) {
  return `${ground(y, '#e8f2fb')}<path d="M0,${y + 14} H400 M60,${y + 30} H340" stroke="#c9dcf0" stroke-width="2"/>`;
}
function adAurora() {
  return `<path d="M0,90 Q100,40 200,80 T400,60" stroke="#6ad8a0" stroke-width="22" fill="none" opacity=".45" stroke-linecap="round"/>
    <path d="M0,120 Q120,80 220,110 T400,90" stroke="#8ab8f0" stroke-width="16" fill="none" opacity=".35" stroke-linecap="round"/>`;
}
function adHuddle(x, y, s = 1) {
  return [-60, -30, 0, 30, 60].map((dx, k) => adPenguin(x + dx * s, y - (k % 2) * 6 * s, s * (k === 2 ? 1.05 : 0.95), { eyes: 'closed' })).join('');
}

// When the sun and the moon swapped.
function adDusk(id) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a8a"/><stop offset=".6" stop-color="#d98a7a"/><stop offset="1" stop-color="#f4c08a"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
}
function adSun(x, y, r = 40, mood = 'smile') { return oSun(x, y, r, { mood }); }
function adMoon(x, y, r = 36, mood = 'sleepy') { return moonFace(x, y, r, { mood }); }
function adBlinkStars(seed) {
  const rr = rng(seed);
  let out = '';
  for (let i = 0; i < 6; i++) out += starKid(40 + rr() * 320, 40 + rr() * 120, 0.4, { mood: 'happy' });
  return out;
}

STORIES.push(
  {
    id: 'peacock-and-crane',
    title: 'The Peacock and the Crane',
    zhTitle: '孔雀和鶴',
    category: 'aesop',
    release: '2027-01-20',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${adPeacock(130, 266, 1.4)}
      ${yCrane(290, 266, 1.3, { flip: true })}`, { seed: 1661, sky: 'day' }),
    pages: [
      {
        en: 'A proud peacock opened his beautiful tail. It was blue and green and gold. "Look at me!" he said.',
        zh: '一隻驕傲的孔雀打開他美麗的尾巴。尾巴有藍色、綠色和金色。「快看我！」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${flowers(1662, 272, 8)}
          ${adPeacock(200, 266, 1.6)}
          ${speech(240, 60, 100, 'Look at me!')}`, { seed: 1662, sky: 'day' }),
      },
      {
        en: 'A crane walked by. Her feathers were plain and grey. The peacock laughed at her. "Your feathers are so dull!"',
        zh: '一隻鶴走過來。她的羽毛很樸素，只有灰灰白白的。孔雀笑她：「你的羽毛好無聊喔！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adPeacock(120, 266, 1.4)}
          ${yCrane(290, 266, 1.3, { flip: true })}
          ${speech(20, 60, 130, 'So dull! Ha ha!')}`, { seed: 1663, sky: 'day' }),
      },
      {
        en: '"Your tail is very pretty," said the crane kindly. "But can you fly up high with it?"',
        zh: '「你的尾巴真的很漂亮，」鶴溫和的說，「可是你能用它飛得高高的嗎？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adPeacock(120, 266, 1.4)}
          ${yCrane(290, 266, 1.3, { flip: true })}
          ${speech(220, 70, 150, 'Can you fly high?')}`, { seed: 1664, sky: 'day' }),
      },
      {
        en: 'Then the crane spread her wings. Up, up she flew, over the trees and into the clouds.',
        zh: '接著，鶴張開翅膀。她往上飛呀飛，飛過樹梢，一直飛進雲裡。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.2, C.treeDay)}${tree(350, 246, 1.3, C.treeDay)}
          ${adFlyingCrane(230, 90, 1.3)}
          ${adPeacock(150, 266, 1.1, { fan: false })}`, { seed: 1665, sky: 'day' }),
      },
      {
        en: 'The peacock could only flap a little and stay on the ground. He learned that pretty feathers are not everything.',
        zh: '孔雀只能拍拍翅膀，待在地上。他學到了：漂亮的羽毛不代表一切。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adPeacock(200, 266, 1.4, { fan: false })}
          ${adFlyingCrane(320, 70, 0.7)}`, { seed: 1666, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'why-sky-far-away',
    title: 'Why the Sky Is Far Away',
    zhTitle: '天空為什麼那麼遠',
    category: 'folk',
    release: '2027-01-21',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${adLowSky(110)}
      ${adVillager(150, 266, 1.4, 0, { arms: 'up' })}${adVillager(250, 266, 1.2, 1, { arms: 'up' })}`, { seed: 1671, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, the sky was very close to the ground. When people were hungry, they reached up and broke off a piece of sky to eat. It tasted sweet and soft.',
        zh: '很久以前，天空離地面很近。人們肚子餓的時候，就伸手掰一塊天空來吃。天空吃起來又甜又軟。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adLowSky(110)}
          ${adHut(330, 250, 1)}
          ${adVillager(130, 266, 1.4, 0, { arms: 'up' })}${adSkyPiece(150, 136, 1.2)}
          ${adVillager(220, 266, 1.2, 1)}`, { seed: 1672, sky: 'day' }),
      },
      {
        en: 'So nobody had to plant or cook. But some people took too much, and they threw the extra pieces away.',
        zh: '所以大家都不用耕田，也不用煮飯。可是有些人拿太多了，吃不完的就丟掉。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adLowSky(110)}
          ${adVillager(120, 266, 1.3, 2, { arms: 'out' })}
          ${adSkyPiece(220, 270, 1)}${adSkyPiece(250, 274, 1.1)}${adSkyPiece(280, 268, 0.9)}`, { seed: 1673, sky: 'day' }),
      },
      {
        en: 'The sky became sad and angry. "Do not take more than you need," it said. "If you waste me again, I will go far away."',
        zh: '天空又難過又生氣。「不要拿超過你需要的，」它說，「如果你們再浪費我，我就要搬到很遠的地方去。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adLowSky(120)}
          ${aaFace(200, 70, 2, 'sad')}
          ${adVillager(120, 266, 1.3, 0)}${adVillager(280, 266, 1.3, 3, { flip: true })}`, { seed: 1674, sky: 'day' }),
      },
      {
        en: 'For a long time, everyone was careful. Then one day, a greedy woman broke off a huge piece. She ate a little, and she threw the rest away.',
        zh: '有很長一段時間，大家都很小心。可是有一天，一個貪心的女人掰下好大一塊。她只吃了一點點，剩下的全丟掉了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adLowSky(110)}
          ${adGreedy(160, 266, 1.4, { arms: 'up' })}${adSkyPiece(190, 140, 2.4)}
          ${adSkyPiece(270, 272, 1.6)}`, { seed: 1675, sky: 'day' }),
      },
      {
        en: 'The sky rose up, higher and higher, until it was far, far away. People could not reach it anymore.',
        zh: '天空往上升，越升越高，一直升到好遠好遠的地方。人們再也碰不到它了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adLowSky(40)}
          ${adVillager(100, 266, 1.3, 0, { arms: 'up' })}${adGreedy(200, 266, 1.3, { arms: 'up' })}${adVillager(300, 266, 1.3, 1, { arms: 'up' })}
          <path d="M200,140 v-70 m-10,10 l10,-10 l10,10" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`, { seed: 1676, sky: 'day' }),
      },
      {
        en: 'From then on, people had to grow their own food. And that is why the sky is so far away today.',
        zh: '從那以後，人們只好自己耕田、找食物。所以到現在，天空才會離我們那麼遠。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${adField(268)}
          ${adHut(340, 250, 0.9)}
          ${adVillager(110, 266, 1.3, 0, { arms: 'out' })}${adVillager(200, 266, 1.2, 1)}`, { seed: 1677, sky: 'day' }),
      },
    ],
  },
  {
    id: 'stone-in-road',
    title: 'The Stone in the Road',
    zhTitle: '路中間的大石頭',
    category: 'folk',
    release: '2027-01-22',
    minutes: 5,
    cover: scene(`
      ${adRoad()}
      ${adBigStone(220, 278, 1.2)}
      ${adFarmGirl(120, 270, 1.4, { arms: 'out' })}`, { seed: 1681, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a king put a big stone in the middle of the road. Then he hid behind a tree to watch.',
        zh: '很久以前，一位國王在大路正中間放了一顆大石頭。然後他躲在一棵樹後面偷看。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(200, 278, 1.2)}
          ${adKingHide(330, 266, 1.2, { flip: true })}${tree(350, 270, 1.3, C.treeDay)}`, { seed: 1682, sky: 'day' }),
      },
      {
        en: 'A rich merchant came by. "Who put this stone here?" he grumbled. He walked around it and went on his way.',
        zh: '一個有錢的商人經過。「是誰把石頭放在這裡的？」他抱怨著。他繞過石頭，繼續走他的路。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(200, 278, 1.2)}
          ${adMerchant(110, 270, 1.4, { arms: 'out' })}
          ${speech(30, 100, 140, 'Who put this here?')}`, { seed: 1683, sky: 'day' }),
      },
      {
        en: 'Then some soldiers came. "The king should move this stone!" they said. They walked around it too.',
        zh: '接著來了幾個士兵。「國王應該把這顆石頭搬走！」他們說。他們也繞過去了。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(200, 278, 1.2)}
          ${adSoldier(290, 270, 1.3, { flip: true })}${adSoldier(350, 270, 1.3, { flip: true })}`, { seed: 1684, sky: 'day' }),
      },
      {
        en: 'At last, a farmer girl came with a basket of vegetables. She put down her basket and pushed the stone with all her might.',
        zh: '最後，一個農家女孩提著一籃蔬菜走過來。她放下籃子，用盡全身的力氣推那顆石頭。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(220, 278, 1.2)}
          ${adFarmGirl(150, 276, 1.4, { arms: 'out' })}${lBasket(90, 270, 1)}
          ${speech(60, 110, 90, 'Push!')}`, { seed: 1685, sky: 'day' }),
      },
      {
        en: 'Slowly, the stone rolled to the side of the road. Where the stone had been, she found a bag and a note.',
        zh: '石頭慢慢的滾到路邊。在石頭原本的地方，她發現了一個袋子和一張紙條。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(350, 262, 1)}
          ${adFarmGirl(170, 270, 1.4, { arms: 'out' })}
          ${adGoldBag(230, 276, 1.3)}${adNote(262, 278, 1)}`, { seed: 1686, sky: 'day' }),
      },
      {
        en: 'The bag was full of gold! The note said, "This gold is for the person who moves the stone." The king smiled. Helping others can bring good things.',
        zh: '袋子裡裝滿了金子！紙條上寫著：「這些金子送給搬開石頭的人。」國王笑了。幫助別人，也會帶來好事喔。',
        art: scene(`
          ${adRoad()}
          ${adBigStone(360, 262, 0.9)}
          ${adFarmGirl(160, 270, 1.4, { arms: 'up' })}${adGoldBag(200, 230, 1.2)}${wGoldDots(200, 236, 1)}
          ${mKing(280, 270, 1.3, { flip: true, arms: 'out' })}`, { seed: 1687, sky: 'day' }),
      },
    ],
  },
  {
    id: 'little-penguin-night',
    title: 'The Little Penguin\'s Snowy Night',
    zhTitle: '小企鵝的雪夜',
    category: 'sleepy',
    release: '2027-01-23',
    minutes: 4,
    cover: scene(`
      ${adIce()}
      ${adAurora()}
      ${adPenguin(180, 266, 1.8)}${adPenguin(232, 268, 0.9, { baby: true })}`, { seed: 1691, sky: 'night' }),
    pages: [
      {
        en: 'Pingo was a little penguin. He lived with his mom and dad on the ice, at the bottom of the world.',
        zh: '平哥是一隻小企鵝。他和爸爸媽媽住在世界最南邊的冰上。',
        art: scene(`
          ${adIce()}
          ${adPenguin(120, 266, 1.7)}${adPenguin(280, 266, 1.6, { flip: true })}
          ${adPenguin(200, 268, 0.9, { baby: true })}`, { seed: 1692, sky: 'snow' }),
      },
      {
        en: 'One night, a cold wind blew. "Brr! I am so cold," said Pingo. "I cannot sleep."',
        zh: '有一天晚上，吹起了冷冷的風。「呼！我好冷喔，」平哥說，「我睡不著。」',
        art: scene(`
          ${adIce()}
          ${snow(1693, 40)}${uWind(30, 140, 1)}
          ${adPenguin(220, 268, 1.1, { baby: true })}
          ${speech(240, 120, 70, 'Brr!')}`, { seed: 1693, sky: 'night' }),
      },
      {
        en: 'Dad lifted Pingo onto his feet. He covered him with his warm, soft tummy. "There you go," said Dad.',
        zh: '爸爸把平哥抱到自己的腳上，用他溫暖又柔軟的肚子蓋住他。「這樣就好了，」爸爸說。',
        art: scene(`
          ${adIce()}
          ${adPenguin(200, 266, 2)}
          ${adPenguin(200, 238, 0.7, { baby: true })}`, { seed: 1694, sky: 'night' }),
      },
      {
        en: 'All the penguins stood close together in a big, warm circle. They took turns standing in the middle, where it was warmest.',
        zh: '所有的企鵝都靠在一起，圍成一個又大又暖的圓圈。他們輪流站到最暖和的中間。',
        art: scene(`
          ${adIce()}
          ${adHuddle(200, 266, 1.2)}
          ${adHuddle(200, 236, 0.8)}`, { seed: 1695, sky: 'night' }),
      },
      {
        en: 'Above them, green and blue lights danced across the sky. "Look, Pingo," whispered Mom. "The sky is saying good night."',
        zh: '在他們頭上，綠色和藍色的光在天空中跳舞。「你看，平哥，」媽媽小聲的說，「天空在跟你說晚安呢。」',
        art: scene(`
          ${adIce()}
          ${adAurora()}
          ${adPenguin(150, 266, 1.7)}${adPenguin(250, 266, 1.6, { flip: true })}
          ${adPenguin(200, 268, 0.9, { baby: true })}`, { seed: 1696, sky: 'night' }),
      },
      {
        en: 'Pingo was warm and cozy now. He closed his eyes and dreamed of fish and snowflakes.',
        zh: '平哥現在暖呼呼的。他閉上眼睛，夢到了小魚和雪花。',
        art: scene(`
          ${adIce()}
          ${adAurora()}
          ${adPenguin(200, 266, 2, { eyes: 'closed' })}${adPenguin(200, 240, 0.7, { baby: true, eyes: 'closed' })}
          ${fFish(300, 120, '#f2c14e', 0.9)}${fZ(250, 170)}`, { seed: 1697, sky: 'night' }),
      },
    ],
  },
  {
    id: 'sun-and-moon-swap',
    title: 'When the Sun and the Moon Swapped',
    zhTitle: '太陽和月亮換班',
    category: 'stars',
    release: '2027-01-24',
    minutes: 5,
    cover: scene(`
      <rect width="200" height="300" fill="#8fc4ee"/><rect x="200" width="200" height="300" fill="#1d2b53"/>
      ${ground(245, C.grassDay)}
      ${adSun(110, 110, 46)}${adMoon(290, 110, 42, 'smile')}`, { seed: 1701, sky: 'day', showMoon: false }),
    pages: [
      {
        en: 'Every morning, the Sun woke up the world. Every night, the Moon lit up the dark sky. They never met, except for a moment at sunset.',
        zh: '每天早上，太陽叫醒整個世界。每天晚上，月亮照亮黑黑的天空。他們從來沒有碰過面，只有在黃昏的時候會見到一下下。',
        art: scene(`
          ${adDusk('addusk1702')}${ground(245, C.grassDay)}
          ${adSun(80, 180, 40)}${adMoon(320, 100, 36, 'smile')}`, { seed: 1702, sky: 'day', showMoon: false }),
      },
      {
        en: '"I want to see the stars," said the Sun. "I want to see the flowers and the children playing," said the Moon. "Let\'s swap for one day!"',
        zh: '「我想看看星星，」太陽說。「我想看看花，還有孩子們玩耍，」月亮說。「我們換班一天吧！」',
        art: scene(`
          ${adDusk('addusk1703')}${ground(245, C.grassDay)}
          ${adSun(110, 120, 44)}${adMoon(290, 120, 40, 'smile')}
          ${speech(130, 40, 140, 'Let\'s swap!')}`, { seed: 1703, sky: 'day', showMoon: false }),
      },
      {
        en: 'The next morning, the Moon came up. Its light was soft and pale. The flowers stayed closed, the rooster yawned, and the children wanted to go back to bed.',
        zh: '隔天早上，月亮升起來了。它的光淡淡的、柔柔的。花兒都沒有開，公雞打著哈欠，孩子們都想回床上睡覺。',
        art: scene(`
          <rect width="400" height="300" fill="#6a7aa0"/>
          ${ground(245, C.grass)}
          ${adMoon(300, 80, 38)}
          ${rooster(120, 266, 1.3, { eyes: 'closed' })}${hFlowerFront(220, 268, 1, true)}${hFlowerFront(260, 270, 0.9, true, '#f2c14e')}`, { seed: 1704, sky: 'day', showMoon: false }),
      },
      {
        en: 'That night, the Sun came up. It was so bright! The owls could not see, the stars hid away, and nobody could fall asleep.',
        zh: '那天晚上，太陽升起來了。好亮好亮！貓頭鷹看不見，星星都躲起來了，大家都睡不著覺。',
        art: scene(`
          <rect width="400" height="300" fill="#ffe08a"/>
          ${ground(245, C.grassDay)}
          ${adSun(300, 80, 46)}
          ${owl(110, 266, 1.4)}${house(220, 250, 1.1)}
          ${speech(40, 120, 110, 'Too bright!')}`, { seed: 1705, sky: 'day', showMoon: false }),
      },
      {
        en: 'At sunset, the Sun and the Moon met again. "Your job is very important," said the Sun. "So is yours," said the Moon. And they swapped back.',
        zh: '到了黃昏，太陽和月亮又見面了。「你的工作好重要，」太陽說。「你的也是，」月亮說。於是他們又換回來了。',
        art: scene(`
          ${adDusk('addusk1706')}${ground(245, C.grassDay)}
          ${adSun(120, 140, 44)}${adMoon(280, 130, 40, 'smile')}
          ${speech(30, 40, 140, 'Your job is important.')}`, { seed: 1706, sky: 'day', showMoon: false }),
      },
      {
        en: 'Now the Sun shines in the day, and the Moon shines at night. And at sunset, they always wave hello to each other.',
        zh: '現在，太陽在白天發光，月亮在晚上發光。而每到黃昏，他們都會互相揮手打招呼喔。',
        art: scene(`
          <rect width="200" height="300" fill="#8fc4ee"/><rect x="200" width="200" height="300" fill="#1d2b53"/>
          ${skyStars(1707, 20, 180).replace(/cx="(\d+)"/g, (m, v) => `cx="${200 + (v % 200)}"`)}
          ${ground(245, C.grassDay)}
          ${adSun(110, 110, 46)}${adMoon(290, 110, 42, 'smile')}`, { seed: 1707, sky: 'day', showMoon: false }),
      },
    ],
  },
);
