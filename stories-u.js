// Daily stories batch u (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with u to avoid clashing with other batches).
function uStork(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-5,0 v-32 M5,0 v-32" stroke="#e8873a" stroke-width="2.6"/>
    <ellipse cx="0" cy="-44" rx="19" ry="12" fill="#f8f6f0"/><path d="M-18,-46 q-12,4 -16,12 q12,0 22,-6 Z" fill="#2b2430"/>
    <path d="M12,-50 q9,-14 4,-30" stroke="#f8f6f0" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="-82" r="7.5" fill="#f8f6f0"/><path d="M21,-85 l30,6 l-30,0 Z" fill="#e8873a"/>${eye(17, -84, eyes === 'closed', 1.6)}`);
}
// A tall jar with a thin neck, and a flat plate of soup.
function uJar(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-18,0 Q-26,-30 -6,-40 V-64 H6 V-40 Q26,-30 18,0 Z" fill="#c9784a"/><rect x="-9" y="-68" width="18" height="5" rx="2" fill="#a85a34"/><path d="M-16,-20 h32" stroke="#e8a874" stroke-width="3"/>`);
}
function uPlate(x, y, s = 1, soup = true) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-3" rx="28" ry="6" fill="#f4f0e6"/>${soup ? '<ellipse cx="0" cy="-4" rx="19" ry="3.4" fill="#e8a84a"/>' : ''}`);
}
function uTable(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-70" y="-42" width="140" height="8" rx="3" fill="#a8743f"/><rect x="-62" y="-34" width="7" height="34" fill="#8b5a33"/><rect x="55" y="-34" width="7" height="34" fill="#8b5a33"/>`);
}
function uNest(x, y, s = 1) {
  return wrap(x, y, s, false, `<ellipse cx="0" cy="-6" rx="30" ry="9" fill="#c9a050"/><path d="M-26,-8 q12,4 24,0 t24,0 M-22,-3 q12,4 22,0 t22,0" stroke="#a8803a" stroke-width="2" fill="none"/>`);
}
function uGoose(x, y, s = 1, o = {}) {
  return duck(x, y, s, { feather: '#f6f3ea', ...o });
}
// Everything King Midas touches turns to gold.
const uGoldLook = { skin: '#f2c14e', top: '#e8b030', legs: '#e8b030', hair: '#c99a2a', beard: '#c99a2a', hatColor: '#e8b030' };
function uMidas(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', dress: false, top: '#7a3fa0', legs: '#4a3a66', hair: '#c96a3a', beard: '#c96a3a', ...o });
}
function uDaughter(x, y, s = 1, o = {}) {
  return person(x, y, s, { hair: '#c96a3a', hairStyle: 'braids', top: '#f58ab0', ...o });
}
function uOldMan(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#8a9a5a', legs: '#5a5a4a', hairStyle: 'bald', hair: C.hairGray, beard: '#e8e4dc', ...o });
}
function uGlow(x, y, r = 30) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.star}" opacity=".25"/>`;
}
function uRose(x, y, s = 1, gold = false) {
  const c = gold ? '#f2c14e' : '#e0485a';
  return wrap(x, y, s, false, `<path d="M0,0 v-26" stroke="${gold ? '#d9a83a' : '#4f9a4a'}" stroke-width="3"/><ellipse cx="6" cy="-14" rx="6" ry="3" fill="${gold ? '#d9a83a' : '#4f9a4a'}"/><circle cx="0" cy="-32" r="8" fill="${c}"/><path d="M-4,-33 q4,-6 8,0 q-4,4 -8,0" stroke="${gold ? '#c99a2a' : '#a8303f'}" stroke-width="1.6" fill="none"/>`);
}
function uApple(x, y, s = 1, gold = false) {
  return wrap(x, y, s, false, `<circle cx="0" cy="-8" r="8" fill="${gold ? '#f2c14e' : '#d9473f'}"/><path d="M0,-16 v-4" stroke="#7a4f2c" stroke-width="2"/>`);
}
// Momotaro, the peach boy.
function uPeach(x, y, s = 1, open = false) {
  if (open) {
    return wrap(x, y, s, false, `<path d="M-30,-4 q-8,-30 14,-36 l6,10 l-6,26 Z" fill="#f4a7b0"/><path d="M30,-4 q8,-30 -14,-36 l-6,10 l6,26 Z" fill="#f4a7b0"/><ellipse cx="0" cy="-4" rx="34" ry="6" fill="#f8c8a0"/>`);
  }
  return wrap(x, y, s, false, `<path d="M0,-2 q-34,0 -32,-30 q2,-26 32,-30 q30,4 32,30 q2,30 -32,30 Z" fill="#f4a7b0"/><path d="M0,-60 q-8,28 0,56" stroke="#e8879a" stroke-width="2.5" fill="none"/>
    <ellipse cx="-16" cy="-34" rx="10" ry="14" fill="#fbd0d6" opacity=".7"/><ellipse cx="-10" cy="-64" rx="12" ry="5" fill="#4f9a4a" transform="rotate(-20 -10 -64)"/>`);
}
function uMomo(x, y, s = 1, o = {}) {
  const hy = y - 61 * s;
  return `${person(x, y, s, { dress: false, top: '#f4f0e6', legs: '#3f5a9a', hair: C.hairBlack, hairStyle: 'bun', ...o })}
    <rect x="${x - 14 * s}" y="${hy - 8 * s}" width="${28 * s}" height="${4.5 * s}" rx="${2 * s}" fill="#d9473f"/><circle cx="${x}" cy="${hy - 6 * s}" r="${3 * s}" fill="#f4a7b0"/>`;
}
function uMonkey(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  return wrap(x, y, s, flip, `<path d="M-10,-12 q-24,4 -18,-24 q4,-10 10,-4" stroke="#8a5a36" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-18" rx="11" ry="14" fill="#8a5a36"/><ellipse cx="0" cy="-15" rx="6" ry="9" fill="#e8c8a0"/>
    <ellipse cx="-6" cy="-3" rx="5" ry="4" fill="#8a5a36"/><ellipse cx="6" cy="-3" rx="5" ry="4" fill="#8a5a36"/>
    <circle cx="-12" cy="-42" r="4.6" fill="#e8c8a0"/><circle cx="12" cy="-42" r="4.6" fill="#e8c8a0"/><circle cx="0" cy="-41" r="12" fill="#8a5a36"/>
    <ellipse cx="0" cy="-38" rx="8.5" ry="7.5" fill="#e8c8a0"/>${eye(-3, -41, eyes === 'closed', 1.8)}${eye(3, -41, eyes === 'closed', 1.8)}
    <path d="M-3,-35 q3,2.4 6,0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`);
}
function uPheasant(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `<path d="M-8,-10 l-30,-8 l2,5 l26,8 Z" fill="#a85a34"/>${lBird(0, 0, 1.3, '#3f8a5a')}<circle cx="10.4" cy="-19.5" r="3" fill="#d9473f"/>`);
}
function uDango(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-20,0 h40" stroke="#c9a050" stroke-width="2"/>${[-12, 0, 12].map((a) => `<circle cx="${a}" cy="-6" r="6" fill="#f4ecd8" stroke="#e0d0b0"/>`).join('')}`);
}
function uOni(x, y, s = 1, o = {}) {
  const top = y - 95 * s;
  const horn = (dx) => `<polygon points="${x + (dx - 4) * s},${top + 4 * s} ${x + dx * s},${top - 9 * s} ${x + (dx + 4) * s},${top + 4 * s}" fill="#f4ecd8"/>`;
  return `${person(x, y, s, { adult: true, dress: false, skin: '#e0605a', top: '#e8c84a', legs: '#5a4a3a', hair: '#2b2430', hairStyle: 'curly', ...o })}${horn(-7)}${horn(7)}`;
}
function uIsland(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-90,0 q10,-60 50,-70 q20,-30 50,-10 q40,10 50,80 Z" fill="#6a5a5a"/><path d="M-60,-30 q20,-10 30,0 M10,-50 q14,-6 24,2" stroke="#4a3e40" stroke-width="3" fill="none"/>
    <rect x="-16" y="-34" width="32" height="34" fill="#3a2e30"/><path d="M-24,-34 h48 M-20,-42 h40" stroke="#c43a3a" stroke-width="5"/>`);
}
function uTreasure(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-22" y="-26" width="44" height="26" rx="3" fill="#9a6b3f"/><path d="M-22,-26 q22,-16 44,0 Z" fill="#b5803f"/><rect x="-4" y="-22" width="8" height="10" fill="${C.gold}"/>
    ${[-14, -4, 8, 16].map((a, i) => `<circle cx="${a}" cy="${-30 - (i % 2) * 4}" r="4" fill="${C.gold}"/>`).join('')}`);
}
// The magic paintbrush.
function uMaLiang(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#4f8fc4', legs: '#3a3a4a', hair: C.hairBlack, ...o });
}
function uBrush(x, y, s = 1, gold = true) {
  return wrap(x, y, s, false, `<path d="M0,0 l18,-34" stroke="${gold ? C.gold : '#9a6b3f'}" stroke-width="3.4" stroke-linecap="round"/><path d="M-3,6 q-2,-6 3,-8 q5,1 2,8 Z" fill="#2b2430"/>${gold ? '<circle cx="18" cy="-34" r="3" fill="#fff6c8"/>' : ''}`);
}
function uPaper(x, y, w, h, inner = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fbf8ee" stroke="#d8cdb4" stroke-width="2"/>${inner}`;
}
function uSand(y = 240) {
  return `<rect y="${y}" width="400" height="${300 - y}" fill="#e8cf9a"/>`;
}
function uShip(x, y, s = 1, sail = 0) {
  return wrap(x, y, s, false, `<path d="M-50,-14 h100 l-14,18 h-72 Z" fill="#8a5a36"/><path d="M0,-14 v-70" stroke="#5a3a24" stroke-width="4"/>
    <path d="M2,-80 q${30 + sail * 12},20 0,56 Z" fill="#f4f0e6"/>`);
}
function uWind(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 q30,-12 60,0 t60,0 M10,22 q30,-12 60,0 t50,0 M-4,-22 q24,-10 48,0" stroke="#e8f2fb" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`);
}
function uWaves(y = 220, big = false) {
  const h = big ? 22 : 10;
  let d = `M0,${y}`;
  for (let i = 0; i < 8; i++) d += ` q25,-${h} 50,0`;
  return `<rect y="${y}" width="400" height="${300 - y}" fill="#3f86c4"/><path d="${d} V300 H0 Z" fill="#5aa9e0"/>`;
}
function uGoldHill(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-60,0 q30,-70 60,-74 q30,4 60,74 Z" fill="${C.gold}"/><path d="M-30,-30 q10,-6 20,0 M10,-50 q8,-4 16,0" stroke="#fff6c8" stroke-width="3" fill="none"/>`);
}

STORIES.push(
  {
    id: 'fox-and-stork',
    title: 'The Fox and the Stork',
    zhTitle: '狐狸和鸛鳥',
    category: 'aesop',
    release: '2026-12-06',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${uTable(200, 262, 1.2)}
      ${uPlate(170, 212, 1)}${uJar(232, 212, 0.9)}
      ${fox(70, 264, 1.2, { flip: true })}
      ${uStork(330, 264, 1.2, { flip: true })}`, { seed: 1141, sky: 'day' }),
    pages: [
      {
        en: 'One day, a fox asked a stork to come for dinner. "I will make you some soup," he said with a grin.',
        zh: '有一天，狐狸請鸛鳥來吃晚餐。「我會煮湯給你喝，」他笑嘻嘻的說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${flowers(1142, 272, 8)}
          ${fox(120, 264, 1.3, { flip: true })}
          ${uStork(280, 264, 1.3, { flip: true })}
          ${speech(120, 140, 110, 'Come for dinner!')}`, { seed: 1142, sky: 'day' }),
      },
      {
        en: 'But the fox put the soup on two flat plates. He lapped up his soup. The stork could only wet the tip of her long beak.',
        zh: '可是狐狸把湯裝在兩個扁扁的盤子裡。他把自己的湯舔光光，鸛鳥卻只能沾溼長長的嘴巴尖端。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uTable(200, 262, 1.2)}
          ${uPlate(160, 212, 1)}${uPlate(245, 212, 1)}
          ${fox(70, 264, 1.2, { flip: true })}
          ${uStork(330, 264, 1.2, { flip: true })}`, { seed: 1143, sky: 'day' }),
      },
      {
        en: '"Thank you," said the stork, still hungry. "Please come to my home for dinner tomorrow."',
        zh: '「謝謝你，」鸛鳥說，肚子還是餓餓的，「明天請來我家吃晚餐吧。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uTable(200, 262, 1.2)}
          ${uPlate(160, 212, 1, false)}${uPlate(245, 212, 1)}
          ${fox(70, 264, 1.2, { flip: true, eyes: 'closed' })}
          ${uStork(330, 264, 1.2, { flip: true })}
          ${speech(250, 110, 110, 'Come tomorrow!')}`, { seed: 1144, sky: 'dusk' }),
      },
      {
        en: 'The next day, the stork served soup in two tall jars with thin necks. She dipped her long beak in and drank. The fox could not get his nose in at all!',
        zh: '第二天，鸛鳥把湯裝在兩個細細高高的瓶子裡。她把長嘴巴伸進去喝。狐狸的鼻子卻怎麼也伸不進去！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uTable(200, 262, 1.2)}
          ${uJar(160, 212, 0.9)}${uJar(245, 212, 0.9)}
          ${fox(80, 264, 1.2, { flip: true, pose: 'lookup' })}
          ${uStork(330, 264, 1.2, { flip: true })}
          ${speech(90, 120, 50, '?')}`, { seed: 1145, sky: 'day' }),
      },
      {
        en: 'The fox walked home hungry. Now he knew how the stork had felt. If you play a trick on others, they may play one on you.',
        zh: '狐狸餓著肚子走回家。現在他知道鸛鳥那天是什麼感覺了。捉弄別人的人，也可能被別人捉弄喔。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(340, 246, 1.4, C.treeDay)}
          ${flowers(1146, 272, 8)}
          ${fox(160, 264, 1.3, { flip: true, eyes: 'closed' })}`, { seed: 1146, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'goose-golden-eggs',
    title: 'The Goose That Laid the Golden Eggs',
    zhTitle: '會下金蛋的鵝',
    category: 'aesop',
    release: '2026-12-07',
    minutes: 4,
    cover: scene(`
      ${mBarn(330, 240, 0.9)}
      ${ground(245, C.grassDay)}
      ${uNest(190, 266, 1.2)}${uGoose(190, 252, 1.3)}
      ${jGoldenEgg(240, 268, 1.4)}${jGoldenEgg(140, 270, 1.2)}`, { seed: 1151, sky: 'day' }),
    pages: [
      {
        en: 'A farmer and his wife had a white goose. One morning, they found an egg in her nest. It was shiny and yellow. It was made of gold!',
        zh: '一對農夫夫妻養了一隻白色的鵝。有一天早上，他們在鵝窩裡發現一顆蛋。它亮亮的、黃黃的，是金子做的！',
        art: scene(`
          ${mBarn(340, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${uNest(200, 266, 1.2)}${uGoose(200, 252, 1.3)}
          ${jGoldenEgg(245, 268, 1.4)}
          ${kFolk(80, 266, 1.0, 0, { adult: true, dress: false, arms: 'up' })}${kFolk(130, 268, 1.0, 4, { adult: true })}`, { seed: 1152, sky: 'day' }),
      },
      {
        en: 'Every morning, the goose laid one golden egg. The farmer sold the eggs at the market, and soon they had lots of money.',
        zh: '每天早上，鵝都會下一顆金蛋。農夫把金蛋拿到市場去賣，不久他們就有好多錢了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 0.9)}
          ${kFolk(130, 266, 1.1, 0, { adult: true, dress: false })}
          ${mGold(190, 268, 1)}${mGold(215, 270, 0.9)}
          ${jGoldenEgg(80, 268, 1.2)}`, { seed: 1153, sky: 'day' }),
      },
      {
        en: 'But they wanted more. "One egg a day is too slow," said the farmer. "I want all the gold right now!"',
        zh: '可是他們還想要更多。「一天一顆蛋太慢了，」農夫說，「我現在就要全部的金子！」',
        art: scene(`
          ${mBarn(340, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${uNest(220, 266, 1.2)}${uGoose(220, 252, 1.3)}
          ${kFolk(110, 266, 1.1, 0, { adult: true, dress: false, arms: 'out' })}
          ${speech(110, 120, 110, 'More gold!')}`, { seed: 1154, sky: 'day' }),
      },
      {
        en: 'He grabbed the goose and shook her. "More eggs! Now!" he shouted. The poor goose was so scared that she flapped away over the hill.',
        zh: '他抓住鵝用力搖。「快下更多蛋！現在就下！」他大叫。可憐的鵝嚇壞了，拍拍翅膀飛過山丘逃走了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uNest(160, 266, 1.2)}
          ${kFolk(110, 266, 1.1, 0, { adult: true, dress: false, arms: 'up' })}
          ${uGoose(300, 140, 1.2, { flip: true })}
          ${speech(110, 120, 80, 'Come back!')}`, { seed: 1155, sky: 'day' }),
      },
      {
        en: 'The goose never came back, and there were no more golden eggs. If you want too much, you may lose what you have.',
        zh: '鵝再也沒有回來，從此也沒有金蛋了。想要太多的人，可能會失去原本擁有的東西。',
        art: scene(`
          ${mBarn(340, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${uNest(220, 266, 1.2)}
          ${kFolk(110, 266, 1.1, 0, { adult: true, dress: false, eyes: 'closed' })}${kFolk(160, 268, 1.0, 4, { adult: true, eyes: 'closed' })}`, { seed: 1156, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'king-midas',
    title: 'King Midas and the Golden Touch',
    zhTitle: '點石成金的國王',
    category: 'folk',
    release: '2026-12-08',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${castle(320, 246, 0.8)}
      ${uMidas(160, 266, 1.3, { arms: 'out' })}
      ${uRose(90, 268, 1.4, true)}${uApple(225, 268, 1.3, true)}
      ${uGlow(90, 220, 22)}`, { seed: 1161, sky: 'day' }),
    pages: [
      {
        en: 'King Midas loved gold more than anything. He had a whole room full of it, but he always wanted more.',
        zh: '邁達斯國王最愛金子了。他有一整個房間的金子，可是他總是想要更多。',
        art: scene(`
          ${fRoom(1162, true, true)}
          ${mGold(110, 262, 1.2)}${mGold(150, 268, 1.1)}${mGold(300, 262, 1.2)}
          ${uMidas(220, 266, 1.3, { arms: 'up' })}`, { seed: 1162, sky: 'indoor' }),
      },
      {
        en: 'One day, the king helped a lost old man find his way home. The old man was really a magic god. "I will give you one wish," he said.',
        zh: '有一天，國王幫一位迷路的老爺爺找到回家的路。老爺爺其實是一位有魔法的神。「我讓你許一個願望，」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.3, C.treeDay)}
          ${uMidas(150, 266, 1.3)}
          ${uOldMan(260, 266, 1.3, { flip: true, arms: 'up' })}
          ${jSparkles(1163, 6, [220, 100, 340, 180])}`, { seed: 1163, sky: 'day' }),
      },
      {
        en: '"I wish that everything I touch turns to gold!" said the king. "Your wish is granted," said the old man.',
        zh: '「我希望我摸到的東西都會變成金子！」國王說。「你的願望實現了，」老爺爺說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(60, 246, 1.3, C.treeDay)}
          ${uMidas(150, 266, 1.3, { arms: 'up' })}
          ${uOldMan(260, 266, 1.3, { flip: true })}
          ${speech(140, 100, 120, 'Gold, gold, gold!')}`, { seed: 1164, sky: 'day' }),
      },
      {
        en: 'The king touched a rose, and it turned to gold. He touched an apple, and it turned to gold too. "How wonderful!" he laughed.',
        zh: '國王摸了一朵玫瑰，它變成了金子。他摸了一顆蘋果，蘋果也變成金子。「太棒了！」他哈哈大笑。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${castle(330, 246, 0.7)}
          ${uRose(70, 268, 1.4, true)}${uRose(110, 270, 1.2)}${uGlow(70, 228, 22)}
          ${uMidas(190, 266, 1.3, { arms: 'out' })}
          ${uApple(250, 268, 1.4, true)}`, { seed: 1165, sky: 'day' }),
      },
      {
        en: 'But at dinner, his bread turned to gold. His water turned to gold. The king could not eat or drink anything!',
        zh: '可是到了晚餐，他的麵包變成金子，他的水也變成金子。國王什麼都不能吃，也不能喝！',
        art: scene(`
          ${fRoom(1166, true, false)}
          ${uTable(200, 262, 1.4)}
          ${mBread(150, 203, 1)}${uApple(210, 203, 1.2, true)}${teacup(255, 203, 1)}
          ${uGlow(150, 196, 18)}
          ${uMidas(330, 266, 1.3, { flip: true, eyes: 'closed' })}`, { seed: 1166, sky: 'indoor' }),
      },
      {
        en: 'Then his little daughter ran to give him a hug. As soon as he touched her, she turned into a gold statue! The king cried and cried.',
        zh: '這時，他的小女兒跑過來抱他。他一碰到她，她就變成一座金色的雕像！國王哭個不停。',
        art: scene(`
          ${fRoom(1167, true, false)}
          ${uDaughter(170, 266, 1.3, { ...uGoldLook, eyes: 'closed', arms: 'up' })}${uGlow(170, 200, 50)}
          ${uMidas(250, 266, 1.3, { flip: true, eyes: 'closed', arms: 'out' })}`, { seed: 1167, sky: 'indoor' }),
      },
      {
        en: 'The old man told him to wash in the river. The king jumped in, and the golden touch was gone. His daughter laughed and hugged him. From then on, he loved her more than all the gold in the world.',
        zh: '老爺爺叫他去河裡洗一洗。國王跳進河裡，點金的魔法就消失了。女兒笑著抱住他。從此以後，他愛女兒勝過世界上所有的金子。',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(240)}
          ${tree(340, 202, 1.2, C.treeDay)}
          ${uMidas(170, 236, 1.3, { arms: 'out' })}
          ${uDaughter(220, 236, 1.2, { flip: true, arms: 'up' })}`, { seed: 1168, sky: 'day' }),
      },
    ],
  },
  {
    id: 'momotaro',
    title: 'Momotaro, the Peach Boy',
    zhTitle: '桃太郎',
    category: 'folk',
    release: '2026-12-09',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${uMomo(200, 266, 1.4)}
      ${dog(110, 266, 0.9)}
      ${uMonkey(290, 266, 1.1, { flip: true })}
      ${uPheasant(330, 150, 1.2, true)}`, { seed: 1171, sky: 'day' }),
    pages: [
      {
        en: 'An old woman was washing clothes by the river. Then a huge peach came floating down the water. Bob, bob, bob!',
        zh: '一位老奶奶在河邊洗衣服。這時，一顆好大的桃子順著河水漂了下來。漂呀漂、漂呀漂！',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(232)}
          ${uPeach(250, 258, 0.9)}
          ${lOldWoman(110, 232, 1.2)}`, { seed: 1172, sky: 'day' }),
      },
      {
        en: 'She took the peach home. When the old man cut it open, out came a baby boy! They named him Momotaro, the Peach Boy.',
        zh: '她把桃子帶回家。老爺爺把它切開，裡面竟然跑出一個小男嬰！他們幫他取名叫桃太郎，就是桃子男孩的意思。',
        art: scene(`
          ${fRoom(1173, true, true)}
          ${uPeach(200, 262, 1.4, true)}${mBaby(200, 248, 1.2)}
          ${lOldWoman(90, 266, 1.2)}
          ${uOldMan(310, 266, 1.2, { flip: true, arms: 'up' })}`, { seed: 1173, sky: 'indoor' }),
      },
      {
        en: 'Momotaro grew big and strong. One day he said, "The ogres on Ogre Island are taking things from our village. I will go and stop them."',
        zh: '桃太郎一天天變大，也變得很強壯。有一天他說：「鬼島上的妖怪一直搶村子裡的東西。我要去阻止他們。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 246, 0.85)}
          ${lOldWoman(80, 266, 1.1)}
          ${uMomo(180, 266, 1.4, { arms: 'up' })}
          ${uDango(250, 268, 1)}`, { seed: 1174, sky: 'day' }),
      },
      {
        en: 'On the way, he met a dog, a monkey and a bird. He shared his rice dumplings with them, and they all came along to help.',
        zh: '路上，他遇到一隻狗、一隻猴子和一隻雉雞。他把飯糰分給牠們吃，牠們就一起跟著去幫忙。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tree(360, 246, 1.2, C.treeDay)}
          ${uMomo(170, 266, 1.3)}
          ${dog(90, 266, 0.9)}
          ${uMonkey(240, 266, 1.1, { flip: true })}
          ${uPheasant(300, 140, 1.2, true)}
          ${uDango(200, 210, 0.8)}`, { seed: 1175, sky: 'day' }),
      },
      {
        en: 'They sailed across the sea to Ogre Island. The bird flew over the wall, and the monkey climbed up and opened the big gate.',
        zh: '他們坐船渡過大海，來到鬼島。雉雞飛過城牆，猴子爬上去打開了大門。',
        art: scene(`
          ${uWaves(220)}
          ${uIsland(290, 232, 1.1)}
          ${uPheasant(250, 110, 1.1, true)}
          ${boat(110, 244, 1.1)}
          ${uMomo(110, 230, 0.9)}`, { seed: 1176, sky: 'day' }),
      },
      {
        en: 'The ogres jumped out. The dog barked, the monkey scratched, and the bird pecked. "Stop! Stop!" cried the ogres. "We will be good!"',
        zh: '妖怪們跳了出來。狗汪汪叫，猴子用爪子抓，雉雞用嘴巴啄。「停！停！」妖怪們大叫，「我們會變乖的！」',
        art: scene(`
          ${ground(245, '#8a7a6a')}
          ${uOni(280, 266, 1.3, { arms: 'up' })}${uOni(350, 266, 1.1, { arms: 'up', flip: true })}
          ${uMomo(140, 266, 1.3)}
          ${dog(70, 266, 0.9)}
          ${uMonkey(210, 266, 1)}
          ${uPheasant(220, 110, 1.1)}
          ${speech(240, 60, 100, 'Stop! Stop!')}`, { seed: 1177, sky: 'dusk' }),
      },
      {
        en: 'The ogres gave back all the treasure they had taken. Momotaro and his friends sailed home, and the whole village cheered.',
        zh: '妖怪們把搶來的寶物全部送回來。桃太郎和朋友們坐船回家，全村的人都在歡呼。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(340, 246, 0.8)}
          ${uTreasure(200, 268, 1.2)}
          ${uMomo(140, 266, 1.3, { arms: 'up' })}
          ${dog(70, 266, 0.9)}${uMonkey(260, 266, 1, { flip: true })}
          ${lOldWoman(320, 268, 1.1, { flip: true })}
          ${uPheasant(200, 120, 1.1)}`, { seed: 1178, sky: 'day' }),
      },
    ],
  },
  {
    id: 'magic-paintbrush',
    title: 'The Magic Paintbrush',
    zhTitle: '神筆馬良',
    category: 'folk',
    release: '2026-12-10',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${uPaper(200, 120, 140, 110, lBird(270, 200, 1.6))}
      ${uMaLiang(130, 266, 1.4, { arms: 'up' })}
      ${uBrush(150, 190, 1.2)}
      ${lBird(320, 90, 1.4)}`, { seed: 1181, sky: 'day' }),
    pages: [
      {
        en: 'Ma Liang was a poor boy who loved to draw. He had no brush, so he drew with a stick in the sand.',
        zh: '馬良是一個很窮的男孩，他最喜歡畫畫。他沒有筆，只好拿樹枝在沙地上畫。',
        art: scene(`
          ${uSand(240)}
          ${uMaLiang(150, 266, 1.4)}
          ${uBrush(175, 250, 1, false)}
          <path d="M220,270 q20,-20 40,0 q20,-20 40,0 M240,285 h50" stroke="#b89a5a" stroke-width="3" fill="none"/>`, { seed: 1182, sky: 'day' }),
      },
      {
        en: 'One night, a kind old man gave him a golden paintbrush. "Use it to help people who need it," he said.',
        zh: '有一天晚上，一位和善的老爺爺送他一枝金色的畫筆。「用它來幫助需要幫忙的人，」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uOldMan(250, 266, 1.3, { flip: true, arms: 'out' })}
          ${uMaLiang(150, 266, 1.3, { arms: 'up' })}
          ${uBrush(200, 200, 1.2)}${jSparkles(1183, 6, [170, 160, 240, 230])}`, { seed: 1183, sky: 'night' }),
      },
      {
        en: 'Ma Liang painted a bird. Flap, flap! The bird flew right off the paper and up into the sky!',
        zh: '馬良畫了一隻小鳥。啪噠、啪噠！小鳥竟然從紙上飛出來，飛到天空去了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${uPaper(210, 140, 130, 100)}
          ${uMaLiang(130, 266, 1.4, { arms: 'up' })}
          ${uBrush(150, 190, 1.2)}
          ${lBird(300, 90, 1.5)}${jSparkles(1184, 5, [240, 70, 340, 140])}`, { seed: 1184, sky: 'day' }),
      },
      {
        en: 'He painted strong oxen for the farmers and water for their dry fields. Everyone in the village was happy.',
        zh: '他幫農夫們畫了強壯的牛，也幫乾乾的田畫上了水。村子裡的每個人都好開心。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${rRiver(262)}
          ${iCow(290, 256, 1.2, { flip: true })}
          ${uMaLiang(150, 256, 1.3)}
          ${kFolk(70, 256, 1.1, 0, { adult: true, dress: false, arms: 'up' })}`, { seed: 1185, sky: 'day' }),
      },
      {
        en: 'A greedy king heard about the brush. "Paint me a mountain of gold!" he said. But Ma Liang painted a wide blue sea instead.',
        zh: '一個貪心的國王聽說了這枝筆。「給我畫一座金山！」他說。可是馬良卻畫了一片寬寬的藍色大海。',
        art: scene(`
          ${fRoom(1186, true, true)}
          ${uPaper(150, 110, 150, 100, `<rect x="152" y="160" width="146" height="48" fill="#5aa9e0"/>`)}
          ${mKing(80, 266, 1.3, { arms: 'out' })}
          ${uMaLiang(330, 266, 1.3, { flip: true, arms: 'up' })}
          ${speech(90, 70, 90, 'Gold!')}`, { seed: 1186, sky: 'indoor' }),
      },
      {
        en: '"Where is my gold?" shouted the king. So Ma Liang painted a gold mountain far across the sea, and a big ship. The king jumped on the ship.',
        zh: '「我的金子呢？」國王大叫。於是馬良在大海很遠的另一邊畫了一座金山，又畫了一艘大船。國王馬上跳上船。',
        art: scene(`
          ${uWaves(200)}
          ${uGoldHill(330, 206, 0.9)}
          ${uShip(170, 228, 1)}
          ${mKing(170, 214, 0.8, { arms: 'up' })}`, { seed: 1187, sky: 'day' }),
      },
      {
        en: 'Ma Liang painted wind and big waves. Whoosh! The ship sailed far, far away, and the greedy king never came back. Ma Liang went home and painted for the people every day.',
        zh: '馬良畫上了風和大浪。呼——！大船漂得好遠好遠，貪心的國王再也沒有回來。馬良回到家，每天都畫畫幫助大家。',
        art: scene(`
          ${uWaves(200, true)}
          ${uWind(40, 110, 1)}
          ${uShip(320, 220, 0.6, 1)}
          <path d="M0,230 q90,-6 170,40 V300 H0 Z" fill="#e8cf9a"/>${uMaLiang(70, 272, 1.2, { arms: 'up' })}${uBrush(90, 202, 1)}`, { seed: 1188, sky: 'dusk' }),
      },
    ],
  },
);
