// Daily stories batch p (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with p to avoid clashing with other batches).
function pCrow(x, y, s = 1, { flip = false, beak = '' } = {}) {
  return wrap(x, y, s, flip, `
    <path d="M-3,0 v-8 M4,0 v-8" stroke="#4a4a52" stroke-width="2.4"/>
    <ellipse cx="0" cy="-20" rx="18" ry="13" fill="#2f2f3c"/>
    <path d="M-14,-22 l-16,-6 l4,14 Z" fill="#2f2f3c"/>
    <path d="M-8,-24 Q4,-32 12,-20 Q2,-14 -8,-24 Z" fill="#454556"/>
    <circle cx="14" cy="-36" r="10" fill="#2f2f3c"/>
    <polygon points="22,-38 34,-34 22,-31" fill="#5a5a66"/>
    <circle cx="17" cy="-38" r="2.6" fill="#fff"/><circle cx="17.6" cy="-38" r="1.4" fill="${C.ink}"/>
    ${beak}`);
}
// A clay pitcher cut open so you can see how high the water is; stones at the bottom (0..1 how high water is).
let pJugs = 0;
function pPitcher(x, y, s = 1, { water = 0.2, stones = 0 } = {}) {
  const top = -110 + (1 - water) * 90;
  const id = `pjug${++pJugs}`;
  let st = '';
  for (let i = 0; i < stones; i++) st += `<circle cx="${-22 + (i % 5) * 11}" cy="${-10 - Math.floor(i / 5) * 9}" r="6" fill="#9a9aa6" stroke="#7a7a86"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-20,-120 h40 v14 q30,20 30,60 q0,46 -50,46 q-50,0 -50,-46 q0,-40 30,-60 Z" fill="#c8794a"/>
    <path d="M30,-100 q24,4 18,30 q-4,14 -14,18" stroke="#c8794a" stroke-width="7" fill="none"/>
    <clipPath id="${id}"><path d="M-16,-116 h32 v12 q28,20 28,58 q0,42 -44,42 q-44,0 -44,-42 q0,-38 28,-58 Z"/></clipPath>
    <g clip-path="url(#${id})"><rect x="-50" y="-120" width="100" height="120" fill="#f1d3b4"/>
    <rect x="-50" y="${top}" width="100" height="${-top}" fill="#5aa9e0"/>${st}</g>
    <ellipse cx="0" cy="-120" rx="20" ry="4" fill="#a85f36"/></g>`;
}
function pStone(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${7 * s}" ry="${5 * s}" fill="#9a9aa6" stroke="#7a7a86"/>`;
}
// A big soup pot over a fire.
function pPot(x, y, s = 1, { steam = true, veg = [] } = {}) {
  const v = veg.map((c, i) => `<circle cx="${-30 + i * 14}" cy="-62" r="6" fill="${c}"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">${mFire(0, 0, 1)}
    <path d="M-44,-66 h88 v8 q0,40 -44,40 q-44,0 -44,-40 Z" fill="#4a4a58"/>
    <ellipse cx="0" cy="-66" rx="44" ry="8" fill="#c9a24a"/>${v}
    <path d="M-44,-60 h-8 M44,-60 h8" stroke="#4a4a58" stroke-width="5" stroke-linecap="round"/>
    ${steam ? '<path d="M-14,-78 q6,-10 0,-20 M4,-80 q6,-10 0,-20 M20,-78 q6,-10 0,-20" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>' : ''}</g>`;
}
function pCarrot(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(30)"><path d="M-5,0 L5,0 L0,30 Z" fill="#f08a2c"/><path d="M0,0 l-5,-10 M0,0 l0,-12 M0,0 l5,-10" stroke="#4fa04a" stroke-width="2.4"/></g>`;
}
function pCabbage(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="13" fill="#8fcf6a"/><path d="M-8,-4 q8,10 16,0 M-6,4 q6,6 12,0" stroke="#5fa04e" stroke-width="2" fill="none"/></g>`;
}
function pTurkey(x, y, s = 1, { flip = false } = {}) {
  const fan = ['#b5432d', '#e8a33a', '#8a5a3a', '#e8a33a', '#b5432d'].map((c, i) => `<ellipse cx="${-14 + i * 3}" cy="-34" rx="7" ry="20" fill="${c}" transform="rotate(${-40 + i * 20} -6 -20)"/>`).join('');
  return wrap(x, y, s, flip, `${fan}
    <path d="M-3,0 v-8 M4,0 v-8" stroke="#e8a33a" stroke-width="2.4"/>
    <ellipse cx="0" cy="-18" rx="14" ry="12" fill="#7a4f2c"/>
    <path d="M8,-24 q4,-10 4,-18" stroke="#9ab0c6" stroke-width="6" stroke-linecap="round"/>
    <circle cx="13" cy="-44" r="6" fill="#9ab0c6"/><polygon points="18,-45 24,-43 18,-41" fill="${C.gold}"/>
    <path d="M17,-41 q2,6 -1,9" stroke="${C.red}" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(14, -46, false, 1.4)}`);
}
function pAcorn(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="6" ry="8" fill="#b9814a"/><path d="M-8,-1 q8,-9 16,0 Z" fill="#7a4f2c"/><path d="M0,-6 v-4" stroke="#7a4f2c" stroke-width="2"/></g>`;
}
function pOak(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-90" width="20" height="90" fill="#7a4f2c"/>
    <circle cx="0" cy="-110" r="46" fill="#4f9a4a"/><circle cx="-36" cy="-90" r="30" fill="#4f9a4a"/><circle cx="36" cy="-90" r="30" fill="#4f9a4a"/></g>`;
}
// The hen and her friends in a row, walking to the right.
const pBand = (x, y, n, s = 1) => [
  jHen(x, y, s), rooster(x - 50 * s, y, 1.3 * s), duck(x - 95 * s, y, 0.9 * s), duck(x - 140 * s, y, 1.1 * s, { feather: '#f7f7fb' }), pTurkey(x - 190 * s, y, 1 * s),
].slice(0, n).join('');

STORIES.push(
  {
    id: 'crow-and-pitcher',
    title: 'The Crow and the Pitcher',
    zhTitle: '烏鴉喝水',
    category: 'aesop',
    release: '2026-11-19',
    minutes: 4,
    cover: scene(`
      ${ground(250, C.grassDay)}
      ${pPitcher(230, 262, 1.1, { water: 0.8, stones: 10 })}
      ${pCrow(120, 262, 1.4)}`, { seed: 971, sky: 'day' }),
    pages: [
      {
        en: 'It had not rained for a long time. The ponds were dry, and a crow was very, very thirsty.',
        zh: '已經很久沒有下雨了。池塘都乾了，一隻烏鴉好渴好渴。',
        art: scene(`
          ${ground(250, '#c9b77a')}
          <ellipse cx="270" cy="268" rx="70" ry="12" fill="#a8925a"/>
          ${pCrow(130, 262, 1.3)}
          ${speech(150, 150, 80, 'Water...')}`, { seed: 972, sky: 'day' }),
      },
      {
        en: 'He flew and flew. At last, he saw a pitcher in a garden. There was a little water at the bottom.',
        zh: '他飛呀飛。最後，他在一座花園裡看到一個水壺。壺底有一點點水。',
        art: scene(`
          ${ground(250, C.grassDay)}${flowers(973)}
          ${pPitcher(240, 262, 1.1, { water: 0.2 })}
          ${pCrow(110, 140, 1.1)}`, { seed: 973, sky: 'day' }),
      },
      {
        en: 'The crow put his beak into the pitcher. But his beak was too short. He could not reach the water.',
        zh: '烏鴉把嘴巴伸進水壺裡。可是他的嘴巴太短了，碰不到水。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${pPitcher(240, 262, 1.1, { water: 0.2 })}
          ${pCrow(190, 160, 1.2)}`, { seed: 974, sky: 'day' }),
      },
      {
        en: 'He tried to push the pitcher over, but it was too heavy. The crow sat down and thought hard.',
        zh: '他想把水壺推倒，可是水壺太重了。烏鴉坐下來，認真想一想。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${pPitcher(260, 262, 1.1, { water: 0.2 })}
          ${pCrow(140, 262, 1.3)}
          ${[[110, 270], [160, 276], [200, 268], [60, 274]].map(([x, y]) => pStone(x, y)).join('')}
          ${speech(150, 140, 60, '?')}`, { seed: 975, sky: 'day' }),
      },
      {
        en: 'Then he had an idea! He picked up a stone and dropped it into the pitcher. Plop! Then another, and another.',
        zh: '這時他想到一個好主意！他撿起一顆小石頭，丟進水壺裡。噗通！然後再一顆，又一顆。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${pPitcher(260, 262, 1.1, { water: 0.45, stones: 6 })}
          ${pCrow(200, 150, 1.1, { beak: '<circle cx="32" cy="-30" r="5" fill="#9a9aa6"/>' })}
          ${[[110, 270], [60, 274]].map(([x, y]) => pStone(x, y)).join('')}
          ${speech(310, 120, 60, 'Plop!')}`, { seed: 976, sky: 'day' }),
      },
      {
        en: 'With every stone, the water came up higher. Soon it was at the top. The crow drank and drank.',
        zh: '每丟一顆石頭，水就升高一點。很快地，水升到了壺口。烏鴉喝呀喝，喝得好開心。',
        art: scene(`
          ${ground(250, C.grassDay)}${flowers(977)}
          ${pPitcher(240, 262, 1.1, { water: 0.95, stones: 15 })}
          ${pCrow(215, 140, 1.1)}`, { seed: 977, sky: 'day' }),
      },
      {
        en: 'When you are in trouble, do not give up. Stop, think, and try a little at a time.',
        zh: '遇到困難時不要放棄。停下來想一想，一點一點慢慢試。',
        art: scene(`
          ${ground(250, C.grassDay)}${flowers(978)}
          ${pPitcher(280, 262, 1, { water: 0.95, stones: 15 })}
          ${pCrow(150, 262, 1.4, { flip: true })}`, { seed: 978, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'stone-soup',
    title: 'Stone Soup',
    zhTitle: '石頭湯',
    category: 'folk',
    release: '2026-11-20',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${pPot(220, 262, 1.2, { veg: ['#f08a2c', '#8fcf6a', '#e8d27a'] })}
      ${oTraveler(110, 268, 1.1)}`, { seed: 981, sky: 'day' }),
    pages: [
      {
        en: 'A hungry traveler came to a little village. He knocked on every door. "Do you have some food to share?"',
        zh: '一個肚子餓的旅人來到一個小村莊。他敲了每一戶人家的門。「你們有食物可以分我一點嗎？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${house(90, 246, 1)}${cottage(310, 246, 0.9)}
          ${oTraveler(200, 268, 1.1)}`, { seed: 982, sky: 'day' }),
      },
      {
        en: '"No, no," said the people. "We have only a little for ourselves." And they shut their doors.',
        zh: '「沒有，沒有，」村民們說，「我們自己都只有一點點。」然後他們把門關上了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${house(90, 246, 1, { lit: false })}${cottage(310, 246, 0.9)}
          ${kFolk(330, 266, 1, 1)}
          ${oTraveler(200, 268, 1.1, { eyes: 'closed' })}
          ${speech(300, 130, 70, 'No, no.')}`, { seed: 983, sky: 'day' }),
      },
      {
        en: 'So the traveler made a fire. He filled his big pot with water and put in one smooth stone. "Stone soup!" he smiled.',
        zh: '於是旅人生了一堆火。他在大鍋子裡裝滿水，放進一顆光滑的石頭。「石頭湯！」他笑著說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${pPot(230, 262, 1.2)}
          ${oTraveler(110, 268, 1.1)}
          ${pStone(160, 200, 1.4)}`, { seed: 984, sky: 'day' }),
      },
      {
        en: 'A little girl came to look. "Soup from a stone?" she asked. "It is good," said the traveler, "but a carrot would make it better."',
        zh: '一個小女孩跑來看。「用石頭煮湯？」她問。「很好喝喔，」旅人說，「不過加一根紅蘿蔔會更好喝。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${pPot(210, 262, 1.2)}
          ${oTraveler(100, 268, 1.1)}
          ${person(320, 266, 1, { hairStyle: 'braids', hair: C.hairBrown, top: '#e88aa8' })}
          ${pCarrot(345, 200, 1)}`, { seed: 985, sky: 'day' }),
      },
      {
        en: 'She ran home and brought a carrot. Then a boy brought a cabbage. A man brought potatoes, and a woman brought some salt.',
        zh: '她跑回家拿來一根紅蘿蔔。接著一個男孩拿來一顆高麗菜。一位叔叔拿來馬鈴薯，一位阿姨拿來一些鹽。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${pPot(200, 262, 1.1, { veg: ['#f08a2c'] })}
          ${person(300, 266, 0.9, { dress: false, top: '#6aa84f', hairStyle: 'curly' })}${pCabbage(322, 200, 0.9)}
          ${kFolk(360, 266, 0.9, 0)}
          ${kFolk(60, 266, 0.9, 2)}
          ${person(110, 266, 0.9, { hairStyle: 'braids', hair: C.hairBrown, top: '#e88aa8' })}`, { seed: 986, sky: 'day' }),
      },
      {
        en: 'The soup bubbled and smelled so good. Everyone came out with bowls and spoons.',
        zh: '湯咕嘟咕嘟滾著，聞起來好香。大家都拿著碗和湯匙走出來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${pPot(200, 262, 1.2, { veg: ['#f08a2c', '#8fcf6a', '#e8d27a', '#f08a2c', '#8fcf6a'] })}
          ${kFolk(60, 266, 0.9, 2)}${person(110, 266, 0.9, { hairStyle: 'braids', hair: C.hairBrown, top: '#e88aa8' })}
          ${person(300, 266, 0.9, { dress: false, top: '#6aa84f', hairStyle: 'curly' })}${kFolk(355, 266, 0.9, 0)}
          ${bowl(132, 236, 0.45)}${bowl(278, 236, 0.45)}`, { seed: 987, sky: 'dusk' }),
      },
      {
        en: 'They ate together under the stars and laughed and sang. When everyone shares a little, there is enough for all.',
        zh: '他們在星空下一起吃飯，又笑又唱。每個人都分享一點點，大家就都夠吃了。',
        art: scene(`
          ${ground(245, C.grass)}
          ${pPot(200, 262, 1, { steam: true, veg: ['#f08a2c', '#8fcf6a'] })}
          ${oTraveler(100, 268, 1)}${kFolk(50, 266, 0.85, 2)}
          ${person(290, 266, 0.85, { hairStyle: 'braids', hair: C.hairBrown, top: '#e88aa8' })}
          ${person(330, 266, 0.85, { dress: false, top: '#6aa84f', hairStyle: 'curly' })}${kFolk(370, 266, 0.85, 0)}`, { seed: 988 }),
      },
    ],
  },
  {
    id: 'sky-is-falling',
    title: 'The Sky Is Falling',
    zhTitle: '天要塌下來了',
    category: 'folk',
    release: '2026-11-21',
    minutes: 5,
    cover: scene(`
      ${pOak(80, 250, 1)}
      ${ground(245, C.grassDay)}
      ${pAcorn(220, 140, 1.4)}
      ${jHen(240, 262, 1.6)}
      ${speech(300, 160, 110, 'The sky!')}`, { seed: 991, sky: 'day' }),
    pages: [
      {
        en: 'Little Hen was eating seeds under an oak tree. Bonk! Something fell on her head.',
        zh: '小母雞在橡樹下吃種子。咚！有個東西掉到她頭上。',
        art: scene(`
          ${pOak(160, 250, 1.1)}
          ${ground(245, C.grassDay)}
          ${jHen(190, 262, 1.4)}${pAcorn(205, 190, 1.2)}
          ${speech(280, 160, 70, 'Bonk!')}`, { seed: 992, sky: 'day' }),
      },
      {
        en: '"Oh no! The sky is falling!" cried Little Hen. "I must go and tell the king!" And off she ran.',
        zh: '「糟了！天要塌下來了！」小母雞大叫，「我得去告訴國王！」說完她就跑走了。',
        art: scene(`
          ${pOak(60, 250, 0.9)}
          ${ground(245, C.grassDay)}
          ${jHen(220, 262, 1.4)}
          ${speech(260, 140, 130, 'The sky is falling!')}`, { seed: 993, sky: 'day' }),
      },
      {
        en: 'On the way she met Rooster. "The sky is falling!" she said. "Oh my! I will come too," said Rooster.',
        zh: '路上她遇到公雞。「天要塌下來了！」她說。「天啊！我也一起去。」公雞說。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(994)}
          ${pBand(240, 262, 2, 1.3)}`, { seed: 994, sky: 'day' }),
      },
      {
        en: 'Then Duck came along, and Goose, and Turkey too. They all hurried down the road to see the king.',
        zh: '接著鴨子來了，鵝也來了，火雞也來了。大家急急忙忙沿著路去找國王。',
        art: scene(`
          ${ground(245, C.grassDay)}
          <path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${pBand(330, 262, 5, 1.1)}`, { seed: 995, sky: 'day' }),
      },
      {
        en: 'A fox smiled at them. "I know a short way to the king," he said. "Follow me into my cave."',
        zh: '一隻狐狸對他們笑。「我知道去找國王的近路，」他說，「跟我走進我的山洞吧。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          <path d="M290,250 q0,-100 60,-100 q60,0 60,100 Z" fill="#8a7a6a"/><path d="M320,250 q0,-50 30,-50 q30,0 30,50 Z" fill="#3a2e28"/>
          ${fox(260, 262, 1.2, { flip: true })}
          ${pBand(200, 262, 5, 0.9)}`, { seed: 996, sky: 'day' }),
      },
      {
        en: 'Just then, Wise Owl called from a tree. "Stop! The sky is not falling. That was only an acorn!"',
        zh: '就在這時，聰明的貓頭鷹在樹上大喊：「停！天沒有塌下來。那只是一顆橡實！」',
        art: scene(`
          ${pOak(90, 250, 1.1)}
          ${ground(245, C.grassDay)}
          ${owl(100, 150, 0.9)}${pAcorn(150, 120, 1.4)}
          ${pBand(330, 262, 5, 0.85)}
          ${speech(170, 60, 70, 'Stop!')}`, { seed: 997, sky: 'day' }),
      },
      {
        en: 'The birds laughed and ran safely home, and the fox went off hungry. Before you shout, stop and look!',
        zh: '鳥兒們笑了，平平安安跑回家，狐狸只好餓著肚子走了。大喊之前，先停下來看清楚喔！',
        art: scene(`
          ${pOak(365, 250, 0.9)}
          ${ground(245, C.grassDay)}${flowers(998)}
          ${pBand(310, 262, 5, 0.9)}${pAcorn(345, 262, 1)}
          ${fox(40, 262, 0.8, { flip: true, eyes: 'closed' })}`, { seed: 998, sky: 'dusk' }),
      },
    ],
  },
);
