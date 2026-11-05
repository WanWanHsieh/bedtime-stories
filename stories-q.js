// Daily stories batch q (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with q to avoid clashing with other batches).
// A little magic pot; flow = how much porridge spills out (0 = none).
function qPot(x, y, s = 1, { flow = 0, steam = true } = {}) {
  const spill = flow ? `<path d="M-30,-40 q-${10 + 40 * flow},${10 + 30 * flow} -${10 + 60 * flow},40 h${80 + 120 * flow} q-${10 + 20 * flow},-30 -${10 + 40 * flow},-40 Z" fill="#f3e3b8"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${spill}
    <path d="M-30,-44 h60 v6 q0,38 -30,38 q-30,0 -30,-38 Z" fill="#6a5a8a"/>
    <path d="M-30,-44 q30,-${14 + 30 * flow} 60,0 Z" fill="#f3e3b8"/>
    <path d="M-30,-38 h-8 M30,-38 h8" stroke="#6a5a8a" stroke-width="5" stroke-linecap="round"/>
    <path d="M-18,-26 q18,8 36,0" stroke="#f2c14e" stroke-width="2" fill="none"/>
    ${steam ? '<path d="M-10,-56 q5,-8 0,-16 M8,-58 q5,-8 0,-16" stroke="#fff" stroke-width="2.2" fill="none" opacity=".7"/>' : ''}</g>`;
}
// A river of porridge running down the street.
function qFlood(y, h = 30) {
  return `<path d="M0,${y} q50,-10 100,0 t100,0 t100,0 t100,0 V300 H0 Z" fill="#f3e3b8"/><path d="M0,${y + h / 2} q50,-8 100,0 t100,0 t100,0 t100,0" stroke="#e6d09a" stroke-width="3" fill="none"/>`;
}
// The milkmaid with a pail on her head.
function qMaid(x, y, s = 1, o = {}) {
  const pail = o.pail === false ? '' : `<g transform="translate(${x} ${y - 95 * s}) scale(${s})"><path d="M-14,-18 h28 l-4,18 h-20 Z" fill="#b8c3cf"/><ellipse cx="0" cy="-18" rx="14" ry="3.5" fill="#fbfbff"/></g>`;
  return person(x, y, s, { adult: true, hairStyle: 'braids', hair: C.hairGold, top: '#e88aa8', ...o }) + pail;
}
function qPailSpill(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14,-14 h28 l-4,14 h-20 Z" fill="#b8c3cf" transform="rotate(80)"/>
    <path d="M10,0 q30,-6 70,4 q-30,10 -70,4 Z" fill="#fbfbff"/></g>`;
}
// A dream bubble with something inside.
function qDream(x, y, r, inner) {
  return `<circle cx="${x - r - 6}" cy="${y + r + 6}" r="4" fill="#fff" opacity=".9"/><circle cx="${x - r + 4}" cy="${y + r - 6}" r="7" fill="#fff" opacity=".9"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>${inner}`;
}
function qChick(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-8" r="8" fill="#ffd95a"/><circle cx="5" cy="-16" r="5" fill="#ffd95a"/><polygon points="9,-17 13,-16 9,-14" fill="#f39a3d"/><circle cx="6" cy="-17" r="1" fill="${C.ink}"/></g>`;
}
function qEgg(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${8 * s}" fill="#fff8ec" stroke="#e8d9c0"/>`;
}
// A bundle of sticks tied with rope; n sticks; loose = spread out on the ground.
function qBundle(x, y, s = 1, { loose = false, broken = 0 } = {}) {
  let sticks = '';
  for (let i = 0; i < 7; i++) {
    if (loose) sticks += `<rect x="${-60 + i * 18}" y="-8" width="${i < broken ? 34 : 70}" height="6" rx="3" fill="#9a6b3f" transform="rotate(${(i % 3 - 1) * 12} ${-60 + i * 18} -5)"/>`;
    else sticks += `<rect x="-50" y="${-28 + i * 4}" width="100" height="6" rx="3" fill="${i % 2 ? '#8a5a32' : '#9a6b3f'}"/>`;
  }
  const rope = loose ? '' : '<rect x="-24" y="-30" width="7" height="32" rx="2" fill="#d9c08a"/><rect x="17" y="-30" width="7" height="32" rx="2" fill="#d9c08a"/>';
  return `<g transform="translate(${x} ${y}) scale(${s})">${sticks}${rope}</g>`;
}
const qDad = (x, y, s = 1, o = {}) => person(x, y, s, { adult: true, dress: false, hairStyle: 'bald', hair: C.hairGray, beard: C.hairGray, top: '#6a5a8a', ...o });
const qSons = (x, y, s = 1, arms = 'down') => [
  person(x, y, s, { adult: true, dress: false, top: '#4a7ac4', hair: C.hairBrown, arms }),
  person(x + 50 * s, y, s, { adult: true, dress: false, top: '#c45a4a', hair: C.hairBlack, hairStyle: 'curly', arms }),
  person(x + 100 * s, y, s, { adult: true, dress: false, top: '#5aa84a', hair: C.hairGold, arms }),
].join('');

STORIES.push(
  {
    id: 'magic-porridge-pot',
    title: 'The Magic Porridge Pot',
    zhTitle: '魔法粥鍋',
    category: 'grimm',
    release: '2026-11-22',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${cottage(90, 246, 1, { material: 'sticks' })}
      ${qPot(240, 262, 1.6, { flow: 0.4 })}
      ${person(330, 266, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a' })}`, { seed: 1001, sky: 'day' }),
    senses: { pot: '鍋子' },
    pages: [
      {
        en: 'A little girl and her mother were very poor. One day there was no food left at all, so the girl went to the woods to find berries.',
        zh: '一個小女孩和媽媽非常窮。有一天，家裡一點吃的都沒有了，小女孩就去樹林裡找莓果。',
        art: scene(`
          ${tree(60, 246, 1.2, C.treeDay)}${tree(330, 246, 1.3, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${person(200, 266, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a', arms: 'out' })}`, { seed: 1002, sky: 'day' }),
      },
      {
        en: 'There she met a kind old woman. "Take this little pot," she said. "Say, Cook, little pot, cook! and it will make sweet porridge."',
        zh: '她在那裡遇到一位和善的老婆婆。「拿著這個小鍋子，」老婆婆說，「只要說『煮吧，小鍋子，煮吧！』它就會煮出香甜的粥。」',
        art: scene(`
          ${tree(50, 246, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${lOldWoman(150, 266, 1)}
          ${qPot(205, 230, 0.8, { steam: false })}
          ${person(260, 266, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a', flip: true })}`, { seed: 1003, sky: 'day' }),
      },
      {
        en: '"And when you have enough, say, Stop, little pot, stop!" The girl said thank you and ran home.',
        zh: '「等你吃夠了，就說『停吧，小鍋子，停吧！』」小女孩說了謝謝，就跑回家了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(300, 246, 1, { material: 'sticks' })}
          ${person(180, 266, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a', arms: 'up' })}
          ${qPot(205, 205, 0.6, { steam: false })}`, { seed: 1004, sky: 'day' }),
      },
      {
        en: 'At home, the pot cooked and cooked. The girl and her mother ate warm porridge every day. They were never hungry again.',
        zh: '回到家，小鍋子煮呀煮。小女孩和媽媽每天都吃到熱呼呼的粥，她們再也不會餓肚子了。',
        art: scene(`
          <rect x="80" y="210" width="240" height="12" rx="4" fill="#9a6b3f"/>
          <rect x="100" y="222" width="10" height="44" fill="#7a4f2c"/><rect x="290" y="222" width="10" height="44" fill="#7a4f2c"/>
          ${qPot(200, 210, 1)}${bowl(130, 210, 0.6)}${bowl(270, 210, 0.6)}
          ${person(80, 272, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a' })}
          ${person(330, 272, 1.1, { adult: true, hairStyle: 'bun', hair: C.hairBrown, top: '#7aa6d9' })}`, { seed: 1005, sky: 'indoor' }),
      },
      {
        en: 'One day, while the girl was out, her mother said, "Cook, little pot, cook!" But she forgot the words to make it stop!',
        zh: '有一天，小女孩出門了，媽媽說：「煮吧，小鍋子，煮吧！」可是她忘了讓鍋子停下來的話！',
        art: scene(`
          ${qPot(200, 250, 1.4, { flow: 0.6 })}
          ${person(320, 272, 1.1, { adult: true, hairStyle: 'bun', hair: C.hairBrown, top: '#7aa6d9', arms: 'up' })}
          ${speech(290, 120, 90, 'Oh no!')}`, { seed: 1006, sky: 'indoor' }),
      },
      {
        en: 'The porridge filled the kitchen, then the house, then the street! The whole town ran out with spoons and bowls.',
        zh: '粥滿出了廚房，接著滿出房子，又流到街上！全鎮的人都拿著湯匙和碗跑出來。',
        art: scene(`
          ${house(80, 236, 0.9)}${cottage(320, 236, 0.9)}
          ${qFlood(240)}
          ${kFolk(160, 270, 0.85, 0)}${kFolk(240, 270, 0.85, 2)}
          ${bowl(180, 222, 0.45)}${bowl(260, 222, 0.45)}`, { seed: 1007, sky: 'day' }),
      },
      {
        en: 'Then the girl came home. "Stop, little pot, stop!" she said, and it stopped. Anyone who wanted to go home had to eat their way back!',
        zh: '這時小女孩回來了。「停吧，小鍋子，停吧！」她一說，鍋子就停了。想回家的人，只好一路吃著粥回去！',
        art: scene(`
          ${house(320, 236, 0.9)}
          ${qFlood(250, 24)}
          ${qPot(250, 236, 0.9, { steam: false })}
          ${person(150, 272, 1, { hairStyle: 'long', hair: C.hairBrown, top: '#e8a33a', arms: 'up' })}
          ${speech(150, 140, 120, 'Stop, little pot!')}`, { seed: 1008, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'milkmaid-and-pail',
    title: 'The Milkmaid and Her Pail',
    zhTitle: '擠牛奶的女孩',
    category: 'aesop',
    release: '2026-11-23',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}${flowers(1011)}
      ${qMaid(170, 268, 1.1)}
      ${qDream(290, 120, 44, `${qChick(270, 135, 1.3)}${qChick(300, 140, 1.1)}${qEgg(300, 105, 1.2)}`)}`, { seed: 1011, sky: 'day' }),
    pages: [
      {
        en: 'Polly the milkmaid milked the cow. Then she put the pail of milk on her head and walked to the market.',
        zh: '擠牛奶的女孩波莉擠好了牛奶。然後她把一桶牛奶頂在頭上，走去市場。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${jCow(110, 262, 1.1)}
          ${qMaid(250, 268, 1.1)}`, { seed: 1012, sky: 'day' }),
      },
      {
        en: 'As she walked, she began to dream. "I will sell this milk and buy some eggs."',
        zh: '她一邊走，一邊開始做白日夢。「我要把牛奶賣掉，買一些蛋。」',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${qMaid(140, 268, 1.1)}
          ${qDream(280, 110, 44, `${qEgg(262, 112, 1.3)}${qEgg(285, 104, 1.3)}${qEgg(300, 122, 1.3)}`)}`, { seed: 1013, sky: 'day' }),
      },
      {
        en: '"The eggs will hatch into chicks. The chicks will grow into hens, and I will sell them too."',
        zh: '「蛋會孵出小雞。小雞會長成母雞，我再把母雞也賣掉。」',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${qMaid(130, 268, 1.1)}
          ${qDream(280, 110, 50, `${qChick(250, 125, 1.3)}${qChick(280, 130, 1.3)}${jHen(312, 140, 0.9)}`)}`, { seed: 1014, sky: 'day' }),
      },
      {
        en: '"Then I will buy a beautiful new dress. Everyone will look at me, and I will toss my head like this!"',
        zh: '「然後我要買一件漂亮的新洋裝。大家都會看著我，我就像這樣把頭一甩！」',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${qMaid(130, 268, 1.1)}
          ${qDream(280, 110, 52, person(280, 150, 0.8, { adult: true, hairStyle: 'braids', hair: C.hairGold, top: '#8a5ac4', hat: 'crown' }))}`, { seed: 1015, sky: 'day' }),
      },
      {
        en: 'Polly tossed her head. Down fell the pail, and all the milk spilled on the ground. Splash!',
        zh: '波莉把頭一甩。桶子掉了下來，牛奶全都灑在地上。嘩啦！',
        art: scene(`
          ${ground(245, C.grassDay)}<path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${qMaid(150, 268, 1.1, { pail: false, arms: 'up' })}
          ${qPailSpill(210, 262, 1.1)}
          ${speech(260, 140, 80, 'Splash!')}`, { seed: 1016, sky: 'day' }),
      },
      {
        en: 'No milk, no eggs, no chicks, no dress. Polly sighed. "Next time, I will not count my chickens before they hatch."',
        zh: '沒有牛奶、沒有蛋、沒有小雞，也沒有洋裝了。波莉嘆了口氣：「下次，事情還沒做到之前，我不要先想得太美。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${qMaid(170, 268, 1.1, { pail: false, eyes: 'closed' })}
          ${qPailSpill(240, 262, 1)}`, { seed: 1017, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'bundle-of-sticks',
    title: 'The Bundle of Sticks',
    zhTitle: '一捆樹枝',
    category: 'aesop',
    release: '2026-11-24',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${qDad(110, 266, 1.1)}
      ${qBundle(200, 250, 0.9)}
      ${qSons(275, 266, 0.8)}`, { seed: 1021, sky: 'day' }),
    pages: [
      {
        en: 'An old farmer had three sons. They loved each other, but they argued all day long. "Mine!" "No, mine!"',
        zh: '一位老農夫有三個兒子。他們很愛彼此，可是一整天都在吵架。「是我的！」「不，是我的！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(340, 246, 0.9)}
          ${qSons(110, 266, 1)}
          ${speech(110, 140, 60, 'Mine!')}${speech(220, 140, 80, 'No, mine!')}`, { seed: 1022, sky: 'day' }),
      },
      {
        en: 'One day, the farmer called them. He gave each son a bundle of sticks. "Try to break it," he said.',
        zh: '有一天，農夫把他們叫來。他給每個兒子一捆樹枝。「試試看把它折斷。」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${qDad(80, 266, 1.1, { arms: 'out' })}
          ${qBundle(150, 250, 0.6)}
          ${qSons(200, 266, 1)}`, { seed: 1023, sky: 'day' }),
      },
      {
        en: 'Each son pushed and pulled as hard as he could. But nobody could break the bundle.',
        zh: '每個兒子都用盡全力又推又拉。可是誰也折不斷那捆樹枝。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${person(200, 266, 1.2, { adult: true, dress: false, top: '#c45a4a', hair: C.hairBlack, hairStyle: 'curly', arms: 'up', eyes: 'closed' })}
          ${qBundle(200, 140, 0.8)}
          ${speech(290, 120, 70, 'Ugh!')}`, { seed: 1024, sky: 'day' }),
      },
      {
        en: 'Then the farmer untied the rope and gave each son one stick. Snap, snap, snap! They broke them easily.',
        zh: '接著農夫解開繩子，給每個兒子一根樹枝。啪、啪、啪！他們一下子就折斷了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${qDad(80, 266, 1.1)}
          ${qBundle(200, 280, 0.8, { loose: true, broken: 3 })}
          ${qSons(200, 266, 1, 'up')}
          ${speech(250, 120, 110, 'Snap, snap!')}`, { seed: 1025, sky: 'day' }),
      },
      {
        en: '"You are like these sticks," said the farmer. "Alone, you break easily. But together, nothing can break you."',
        zh: '「你們就像這些樹枝，」農夫說，「一個人的時候很容易被折斷。可是團結在一起，什麼都打不倒你們。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${qDad(110, 266, 1.2, { arms: 'out' })}
          ${qBundle(200, 250, 0.9)}
          ${qSons(270, 266, 0.85)}`, { seed: 1026, sky: 'day' }),
      },
      {
        en: 'From that day on, the three brothers helped each other. They worked together, and they were strong.',
        zh: '從那天起，三兄弟互相幫忙。他們一起工作，變得好堅強。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(330, 246, 0.9)}
          ${qSons(100, 266, 1, 'up')}
          ${qBundle(150, 170, 1)}
          ${qDad(280, 266, 1)}`, { seed: 1027, sky: 'dusk' }),
      },
    ],
  },
);
