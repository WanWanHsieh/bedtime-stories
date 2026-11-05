// Daily stories batch r (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with r to avoid clashing with other batches).
function rBell(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10,0 q0,-20 10,-20 q10,0 10,20 Z" fill="${C.gold}"/><rect x="-12" y="-2" width="24" height="4" rx="2" fill="#d9a83a"/><circle cx="0" cy="4" r="3" fill="#b8862a"/>
    <path d="M0,-20 v-6" stroke="${C.red}" stroke-width="2.5"/></g>`;
}
// Rows of carrots and cabbages in a vegetable garden.
function rGarden(y = 250) {
  let out = `<rect y="${y - 6}" width="400" height="${306 - y}" fill="#8b5a33"/>`;
  for (let x = 30; x < 400; x += 46) out += `<g transform="translate(${x} ${y + 4})"><path d="M0,0 l-6,-14 M0,0 v-16 M0,0 l6,-14" stroke="#4fa04a" stroke-width="3"/><path d="M-4,0 h8 l-4,10 Z" fill="#f08a2c"/></g>`;
  for (let x = 53; x < 400; x += 92) out += `<circle cx="${x}" cy="${y + 24}" r="12" fill="#8fcf6a"/><path d="M${x - 7},${y + 22} q7,8 14,0" stroke="#5fa04e" stroke-width="2" fill="none"/>`;
  return out;
}
function rGate(x, y, s = 1) {
  let bars = '';
  for (let i = 0; i < 5; i++) bars += `<rect x="${-40 + i * 18}" y="-70" width="8" height="70" rx="3" fill="#f2efe6"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${bars}<rect x="-44" y="-56" width="84" height="7" fill="#e3ddd0"/><rect x="-44" y="-20" width="84" height="7" fill="#e3ddd0"/></g>`;
}
function rJacket(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14,-30 h28 l6,30 h-40 Z" fill="#4a7ac4"/><circle cx="-3" cy="-20" r="2" fill="${C.gold}"/><circle cx="-3" cy="-10" r="2" fill="${C.gold}"/></g>`;
}
function rFarmer(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#9a7a4a', legs: '#5a4a3a', hat: 'hunter', hatColor: '#c9a54a', beard: C.hairGray, hair: C.hairGray, ...o });
}
function rDove(x, y, s = 1) {
  return lBird(x, y, s, '#f7f7fb');
}
function rLeafBoat(x, y, s = 1) {
  return `<ellipse cx="${x}" cy="${y}" rx="${22 * s}" ry="${7 * s}" fill="#5fa04e"/><path d="M${x - 20 * s},${y} h${40 * s}" stroke="#4f8a3e" stroke-width="1.5"/>`;
}
function rRiver(y = 200) {
  return `<rect y="${y}" width="400" height="60" fill="#5aa9e0"/><path d="M0,${y + 20} q25,-6 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 M0,${y + 42} q25,-6 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" stroke="#8fd0f3" stroke-width="2.5" fill="none"/>`;
}
function rHunter(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#5a6a4a', hat: 'hunter', hatColor: '#4a5a3a', hair: C.hairBlack, ...o });
}
// The wolf hiding under a sheepskin: a woolly coat over his back, his gray snout still showing.
function rWolfInWool(x, y, s = 1, { flip = false, peek = false } = {}) {
  const wool = [-30, -16, -2, 12, 26].map((dx, i) => `<circle cx="${dx}" cy="${-34 - (i % 2) * 6}" r="15" fill="#f7f4ec" stroke="#e6e0d2"/>`).join('') + '<rect x="-40" y="-40" width="78" height="28" rx="12" fill="#f7f4ec"/>';
  return wrap(x, y, s, flip, `${wolf(0, 0, 1, { flip: false })}${peek ? '' : wool}`);
}
function rShepherd(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#c45a4a', hair: C.hairBrown, hat: 'cap', hatColor: '#6a8a4a', ...o });
}
function rFlock(x, y, n, s = 1, seed = 1) {
  let out = '';
  for (let i = 0; i < n; i++) out += sheep(x + (i % 4) * 60 * s, y + Math.floor(i / 4) * 30 * s - ((i + seed) % 2) * 6, 0.8 * s, { flip: (i + seed) % 3 === 0 });
  return out;
}

STORIES.push(
  {
    id: 'belling-the-cat',
    title: 'Belling the Cat',
    zhTitle: '誰去幫貓掛鈴鐺',
    category: 'aesop',
    release: '2026-11-25',
    minutes: 4,
    cover: scene(`
      ${mouse(120, 262, 1.3)}${mouse(190, 266, 1.1, { flip: true })}
      ${rBell(160, 190, 1.6)}
      ${cat(310, 266, 1.3, { eyes: 'closed' })}`, { seed: 1031, sky: 'indoor' }),
    pages: [
      {
        en: 'In an old house lived many mice. They were always afraid, because a big cat lived there too.',
        zh: '一間老房子裡住著很多老鼠。他們總是很害怕，因為那裡也住著一隻大貓。',
        art: scene(`
          ${lMouseHole(80, 266, 1)}
          ${mouse(130, 268, 0.9)}${mouse(170, 270, 0.8, { flip: true })}
          ${cat(310, 266, 1.4)}`, { seed: 1032, sky: 'indoor' }),
      },
      {
        en: 'The cat walked so softly that the mice never heard her coming. Pounce! They had to run very fast.',
        zh: '貓走路好輕，老鼠們從來都聽不到她來了。撲！他們只好拚命跑。',
        art: scene(`
          ${lMouseHole(70, 266, 1)}
          ${mouse(130, 268, 0.9, { flip: true })}${mouse(185, 270, 0.8, { flip: true })}
          ${cat(290, 262, 1.4, { flip: true })}
          ${speech(300, 140, 80, 'Pounce!')}`, { seed: 1033, sky: 'indoor' }),
      },
      {
        en: 'So the mice had a meeting. "What can we do?" they asked. Everyone had an idea, but none of them was good.',
        zh: '於是老鼠們開了一場會。「我們該怎麼辦？」大家都有想法，可是沒有一個是好主意。',
        art: scene(`
          ${[[90, 268, 0.9], [150, 272, 1], [210, 270, 0.9, true], [270, 268, 1, true], [330, 272, 0.9, true]].map(([x, y, s, f]) => mouse(x, y, s, { flip: !!f })).join('')}
          ${speech(200, 130, 140, 'What can we do?')}`, { seed: 1034, sky: 'indoor' }),
      },
      {
        en: 'Then a young mouse jumped up. "Let us hang a bell on the cat! When she walks, the bell will ring, and we will hear her."',
        zh: '這時，一隻年輕的老鼠跳起來說：「我們在貓身上掛一個鈴鐺吧！她一走路，鈴鐺就會響，我們就能聽到了。」',
        art: scene(`
          ${[[90, 268, 0.9], [150, 272, 1], [270, 268, 1, true], [330, 272, 0.9, true]].map(([x, y, s, f]) => mouse(x, y, s, { flip: !!f })).join('')}
          ${mouse(210, 250, 1.2)}${rBell(240, 170, 1.4)}
          ${speech(200, 100, 100, 'A bell!')}`, { seed: 1035, sky: 'indoor' }),
      },
      {
        en: 'All the mice clapped and cheered. "What a clever idea!" Then an old mouse asked, "But who will put the bell on the cat?"',
        zh: '老鼠們都拍手歡呼：「真是個聰明的主意！」這時，一隻老老鼠問：「可是，誰要去把鈴鐺掛到貓身上呢？」',
        art: scene(`
          ${[[90, 268, 0.9], [150, 272, 1], [210, 270, 0.9, true], [270, 268, 1, true]].map(([x, y, s, f]) => mouse(x, y, s, { flip: !!f })).join('')}
          ${mouse(340, 268, 1.1, { flip: true, eyes: 'closed' })}${rBell(200, 180, 1.2)}
          ${speech(300, 140, 100, 'But who?')}`, { seed: 1036, sky: 'indoor' }),
      },
      {
        en: 'Nobody said a word. Not one mouse wanted to go near the cat. An idea is easy to say, but hard to do.',
        zh: '大家都不說話了。沒有一隻老鼠敢靠近那隻貓。說一個主意很容易，真的去做卻很難。',
        art: scene(`
          ${lMouseHole(80, 266, 1)}
          ${mouse(150, 270, 0.9, { eyes: 'closed' })}${mouse(200, 272, 0.9, { eyes: 'closed', flip: true })}
          ${rBell(175, 280, 0.8)}
          ${cat(320, 266, 1.3, { eyes: 'closed' })}`, { seed: 1037, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'peter-rabbit',
    title: 'The Tale of Peter Rabbit',
    zhTitle: '彼得兔',
    category: 'friends',
    release: '2026-11-26',
    minutes: 5,
    cover: scene(`
      ${rGarden(250)}
      ${bunny(200, 250, 1.4)}${rJacket(200, 214, 0.8)}`, { seed: 1041, sky: 'day' }),
    pages: [
      {
        en: 'Peter Rabbit lived with his mother and sisters under a big tree. "Do not go into Mr. McGregor\'s garden," said Mother.',
        zh: '彼得兔和媽媽、姊妹們住在一棵大樹下。「不可以跑進麥先生的菜園喔。」兔媽媽說。',
        art: scene(`
          ${tree(100, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(200, 266, 1.3, { fur: '#c9b29a' })}
          ${bunny(260, 266, 0.9)}${bunny(300, 266, 0.9)}${bunny(340, 266, 0.9)}${rJacket(260, 236, 0.5)}`, { seed: 1042, sky: 'day' }),
      },
      {
        en: 'His sisters went to pick berries. But naughty Peter ran straight to the garden and squeezed under the gate.',
        zh: '姊妹們去摘莓果了。可是頑皮的彼得卻直接跑到菜園，從大門底下鑽了進去。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${rGate(220, 262, 1.2)}
          ${bunny(260, 270, 1)}${rJacket(260, 242, 0.55)}`, { seed: 1043, sky: 'day' }),
      },
      {
        en: 'He ate some lettuce, and some beans, and some carrots. Then he felt a little sick.',
        zh: '他吃了一些萵苣、一些豆子，還有一些紅蘿蔔。接著他覺得有點不舒服。',
        art: scene(`
          ${rGarden(240)}
          ${bunny(200, 245, 1.2, { eyes: 'closed' })}${rJacket(200, 214, 0.65)}`, { seed: 1044, sky: 'day' }),
      },
      {
        en: 'Suddenly, Mr. McGregor saw him! "Stop, thief!" he shouted, and he ran after Peter.',
        zh: '突然，麥先生看到他了！「站住，小偷！」他大喊，追著彼得跑。',
        art: scene(`
          ${rGarden(250)}
          ${bunny(110, 250, 1.1, { flip: true })}${rJacket(110, 222, 0.6)}
          ${rFarmer(280, 262, 1.1, { arms: 'up' })}
          ${speech(280, 110, 90, 'Stop, thief!')}`, { seed: 1045, sky: 'day' }),
      },
      {
        en: 'Peter ran so fast that he lost his shoes. His jacket got caught on a net, so he left it behind and ran on.',
        zh: '彼得跑得好快，連鞋子都跑掉了。他的外套被網子勾住，他只好丟下外套繼續跑。',
        art: scene(`
          ${rGarden(250)}
          <path d="M210,150 l40,0 l0,90 l-40,0 Z" fill="none" stroke="#cfcfd8" stroke-width="2"/><path d="M210,170 h40 M210,190 h40 M210,210 h40 M210,230 h40 M220,150 v90 M230,150 v90 M240,150 v90" stroke="#cfcfd8" stroke-width="1.5"/>
          ${rJacket(230, 200, 0.7)}
          ${bunny(120, 250, 1.1, { flip: true })}`, { seed: 1046, sky: 'day' }),
      },
      {
        en: 'At last he found the gate and squeezed out. He ran all the way home to the big tree.',
        zh: '最後他找到大門，鑽了出去。他一路跑回大樹下的家。',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${rGate(80, 262, 1)}
          ${bunny(230, 266, 1.1)}`, { seed: 1047, sky: 'dusk' }),
      },
      {
        en: 'Peter was so tired that he went to bed early. His mother gave him some warm tea. His sisters had berries and milk for supper.',
        zh: '彼得累壞了，很早就上床睡覺。媽媽給他喝了一點溫熱的茶。姊妹們晚餐吃的是莓果和牛奶。',
        art: scene(`
          ${bed(150, 262, 1.1)}${bunny(150, 236, 0.9, { eyes: 'closed' })}
          ${bunny(260, 266, 1.2, { fur: '#c9b29a', flip: true })}${teacup(215, 230, 0.8)}
          ${bunny(330, 266, 0.8, { flip: true })}`, { seed: 1048 }),
      },
    ],
  },
  {
    id: 'ant-and-dove',
    title: 'The Ant and the Dove',
    zhTitle: '螞蟻與鴿子',
    category: 'aesop',
    release: '2026-11-27',
    minutes: 4,
    cover: scene(`
      ${tree(320, 240, 1.4, C.treeDay)}
      ${ground(240, C.grassDay)}
      ${rDove(290, 120, 2)}
      ${hAnt(160, 262, 1.6)}`, { seed: 1051, sky: 'day' }),
    pages: [
      {
        en: 'On a hot day, a little ant went to the river to drink. But she slipped and fell into the water!',
        zh: '一個炎熱的日子，一隻小螞蟻到河邊喝水。可是她腳一滑，掉進了水裡！',
        art: scene(`
          ${ground(200, C.grassDay)}
          ${rRiver(200)}<rect y="260" width="400" height="40" fill="${C.grassDay}"/>
          ${hAnt(200, 230, 1.2)}
          ${speech(200, 140, 80, 'Help!')}`, { seed: 1052, sky: 'day' }),
      },
      {
        en: 'A dove in a tree saw her. Quickly, the dove picked a leaf and dropped it into the river.',
        zh: '樹上的一隻鴿子看到了她。鴿子趕快摘下一片葉子，丟進河裡。',
        art: scene(`
          ${tree(80, 200, 1.3, C.treeDay)}
          ${ground(200, C.grassDay)}
          ${rRiver(200)}<rect y="260" width="400" height="40" fill="${C.grassDay}"/>
          ${rDove(110, 90, 1.6)}
          ${rLeafBoat(220, 205, 1)}${hAnt(260, 228, 1)}`, { seed: 1053, sky: 'day' }),
      },
      {
        en: 'The ant climbed onto the leaf and floated safely to the shore. "Thank you, dove!" she called.',
        zh: '螞蟻爬上葉子，平平安安漂到岸邊。「謝謝你，鴿子！」她大聲說。',
        art: scene(`
          ${tree(80, 200, 1.3, C.treeDay)}
          ${ground(200, C.grassDay)}
          ${rRiver(200)}<rect y="260" width="400" height="40" fill="${C.grassDay}"/>
          ${rDove(110, 90, 1.6)}
          ${rLeafBoat(300, 250, 1)}${hAnt(330, 274, 1.1)}
          ${speech(300, 160, 100, 'Thank you!')}`, { seed: 1054, sky: 'day' }),
      },
      {
        en: 'A few days later, a hunter came into the woods. He saw the dove and quietly lifted his net.',
        zh: '幾天後，一個獵人走進樹林。他看到鴿子，就偷偷舉起網子。',
        art: scene(`
          ${tree(300, 240, 1.5, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${rDove(290, 130, 1.5)}
          ${rHunter(150, 262, 1.1, { arms: 'up' })}
          <path d="M165,170 q20,-30 40,0 Z" fill="none" stroke="#cfcfd8" stroke-width="2"/>
          ${hAnt(200, 266, 0.8)}`, { seed: 1055, sky: 'day' }),
      },
      {
        en: 'The little ant saw him. She ran up and bit his foot as hard as she could. "Ouch!" cried the hunter.',
        zh: '小螞蟻看到了。她跑過去，用力咬了獵人的腳一口。「哎喲！」獵人大叫。',
        art: scene(`
          ${tree(300, 240, 1.5, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${rDove(290, 130, 1.5)}
          ${rHunter(150, 262, 1.1, { eyes: 'closed' })}${hAnt(165, 264, 0.8, { flip: true })}
          ${speech(140, 120, 70, 'Ouch!')}`, { seed: 1056, sky: 'day' }),
      },
      {
        en: 'The dove heard him and flew away, safe and free. One good turn deserves another.',
        zh: '鴿子聽到叫聲，就飛走了，平平安安、自由自在。你幫助別人，別人也會幫助你。',
        art: scene(`
          ${tree(300, 240, 1.5, C.treeDay)}
          ${ground(240, C.grassDay)}${flowers(1057)}
          ${rDove(200, 80, 1.6)}
          ${hAnt(150, 262, 1.3)}`, { seed: 1057, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'wolf-in-sheeps-clothing',
    title: 'The Wolf in Sheep\'s Clothing',
    zhTitle: '披著羊皮的狼',
    category: 'aesop',
    release: '2026-11-28',
    minutes: 4,
    cover: scene(`
      ${ground(240, C.grassDay)}
      ${rFlock(60, 262, 3, 1, 1)}
      ${rWolfInWool(300, 266, 1.1, { flip: true })}`, { seed: 1061, sky: 'day' }),
    pages: [
      {
        en: 'A hungry wolf wanted to eat a sheep. But the shepherd boy and his dog watched the flock all day.',
        zh: '一隻餓狼想吃羊。可是牧羊的男孩和他的狗一整天都看著羊群。',
        art: scene(`
          ${tree(40, 240, 1.1, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${rFlock(120, 262, 4, 1, 2)}
          ${rShepherd(340, 266, 1)}${dog(370, 268, 0.7, { flip: true })}
          ${wolf(50, 262, 0.7)}`, { seed: 1062, sky: 'day' }),
      },
      {
        en: 'One day, the wolf found an old sheepskin. "I have a clever plan," he grinned. He put the sheepskin on.',
        zh: '有一天，狼找到一張舊羊皮。「我有個聰明的計畫。」他咧嘴一笑，把羊皮披在身上。',
        art: scene(`
          ${tree(320, 240, 1.3, C.treeDay)}
          ${ground(240, C.grassDay)}
          ${rWolfInWool(180, 266, 1.3)}
          ${speech(200, 130, 100, 'A clever plan!')}`, { seed: 1063, sky: 'day' }),
      },
      {
        en: 'Then he walked into the field with the sheep. Nobody noticed him. He looked just like a sheep!',
        zh: '然後他走進草地，混在羊群裡。沒有人發現他。他看起來就跟羊一模一樣！',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${rFlock(60, 262, 4, 1, 3)}
          ${rWolfInWool(310, 266, 1)}`, { seed: 1064, sky: 'day' }),
      },
      {
        en: 'But the wolf could not stop smiling. The little lamb next to him saw his sharp teeth. "Baa! You are not a sheep!"',
        zh: '可是狼忍不住一直笑。他旁邊的小羊看到了他尖尖的牙齒。「咩！你才不是羊！」',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${rWolfInWool(260, 266, 1.3)}
          ${sheep(130, 268, 0.9)}
          ${speech(130, 150, 120, 'You are not a sheep!')}`, { seed: 1065, sky: 'day' }),
      },
      {
        en: 'All the sheep shouted, "Baa! Baa!" The dog barked, and the shepherd boy came running.',
        zh: '所有的羊都大叫：「咩！咩！」狗汪汪叫，牧羊男孩也跑過來了。',
        art: scene(`
          ${ground(240, C.grassDay)}
          ${rFlock(40, 262, 3, 1, 1)}
          ${rWolfInWool(230, 266, 1.1, { peek: true })}
          ${dog(310, 268, 0.9, { flip: true })}${rShepherd(360, 266, 1, { arms: 'up' })}
          ${speech(110, 150, 90, 'Baa! Baa!')}`, { seed: 1066, sky: 'day' }),
      },
      {
        en: 'The wolf dropped the sheepskin and ran far away. Things are not always what they seem, so look carefully!',
        zh: '狼丟下羊皮，逃得遠遠的。事情不一定像表面看起來那樣，所以要仔細看清楚喔！',
        art: scene(`
          ${ground(240, C.grassDay)}
          <path d="M150,262 q10,-24 40,-22 q30,-2 40,22 Z" fill="#f7f4ec"/>
          ${wolf(50, 262, 0.6, { flip: true })}
          ${rFlock(250, 262, 3, 0.9, 2)}${rShepherd(360, 266, 1)}`, { seed: 1067, sky: 'dusk' }),
      },
    ],
  },
);
