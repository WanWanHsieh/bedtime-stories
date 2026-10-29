// Daily stories batch n (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with n to avoid clashing with other batches).
function nFence(x0, x1, y, h = 150) {
  let posts = '';
  for (let x = x0; x <= x1; x += 44) posts += `<rect x="${x - 5}" y="${y - h}" width="10" height="${h + 4}" rx="3" fill="#c99a6b"/>`;
  return `<g>
    <rect x="${x0 - 6}" y="${y - h + 18}" width="${x1 - x0 + 12}" height="8" rx="3" fill="#b8875a"/>
    <rect x="${x0 - 6}" y="${y - 42}" width="${x1 - x0 + 12}" height="8" rx="3" fill="#b8875a"/>
    ${posts}</g>`;
}
function nGrapes(x, y, s = 1) {
  // A bunch hangs from its stem: widest at the top, one grape at the bottom.
  const g = [[-12, 0], [0, 0], [12, 0], [-6, 10], [6, 10], [-12, 10], [12, 10], [0, 20], [-6, 30], [6, 30], [0, 39]]
    .map(([dx, dy]) => `<circle cx="${dx}" cy="${dy}" r="7" fill="#7b4fa8"/><circle cx="${dx - 2}" cy="${dy - 2}" r="2" fill="#b893de"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0,-6 v-20" stroke="#6a8a3a" stroke-width="3"/>${g}</g>`;
}
// A vine along the top of the fence, with bunches of grapes hanging from it.
function nVine(x0, x1, y, bunches = []) {
  let leaves = '';
  for (let x = x0; x <= x1; x += 30) leaves += `<ellipse cx="${x}" cy="${y + (x % 60 ? -6 : 6)}" rx="14" ry="9" fill="#5fa04e" transform="rotate(${x % 60 ? -20 : 20} ${x} ${y})"/>`;
  return `<g>
    <path d="M${x0},${y} ${Array.from({ length: Math.ceil((x1 - x0) / 60) }, (_, i) => `q15,-12 30,0 t30,0`).join(' ')}" stroke="#4f7a32" stroke-width="4" fill="none"/>
    ${leaves}${bunches.map(([x, s = 1]) => nGrapes(x, y + 34 * s, s)).join('')}</g>`;
}
// The fox in mid-jump, stretched up toward the grapes.
function nJump(x, y, s = 1, flip = false) {
  return `<g transform="rotate(${flip ? 20 : -20} ${x} ${y})">${fox(x, y, s, { pose: 'lookup', flip })}</g>`;
}
function nSweat(x, y) {
  return `<g fill="#bfe3ff"><path d="M${x},${y} q-5,8 0,11 q5,-3 0,-11 Z"/><path d="M${x + 12},${y - 8} q-4,6 0,9 q4,-3 0,-9 Z"/></g>`;
}

STORIES.push(
  {
    id: 'fox-and-grapes',
    title: 'The Fox and the Grapes',
    zhTitle: '狐狸與葡萄',
    category: 'aesop',
    release: '2026-11-13',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${nFence(150, 370, 250)}
      ${nVine(140, 380, 100, [[200, 1.2], [290, 1.1], [350, 1]])}
      ${fox(100, 262, 1.4, { pose: 'lookup' })}`, { seed: 901, sky: 'day' }),
    pages: [
      {
        en: 'One hot summer day, a hungry fox walked through the fields. The sun was high, and his tummy rumbled.',
        zh: '一個炎熱的夏天，一隻肚子餓的狐狸走過田野。太陽高高掛著，他的肚子咕嚕咕嚕叫。',
        art: scene(`
          ${tree(40, 248, 1.1, C.treeDay)}${tree(370, 246, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(9)}
          ${fox(200, 264, 1.4)}
          ${speech(225, 160, 70, 'grrr...')}`, { seed: 902, sky: 'day' }),
      },
      {
        en: 'Then he saw a grapevine growing over a high fence. Big purple grapes hung from it, round and juicy.',
        zh: '這時，他看到一株葡萄藤爬在高高的籬笆上。藤上掛著又大又圓、多汁的紫色葡萄。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${nFence(110, 370, 250)}
          ${nVine(100, 380, 100, [[160, 1.2], [240, 1.3], [320, 1.1]])}
          ${fox(60, 264, 1.1)}`, { seed: 903, sky: 'day' }),
      },
      {
        en: '"Those grapes look so sweet," said the fox. "They are just what I need on a hot day."',
        zh: '「那些葡萄看起來好甜啊，」狐狸說，「天氣這麼熱，吃葡萄最好了。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${nFence(150, 370, 250)}
          ${nVine(140, 380, 100, [[220, 1.3], [310, 1.1]])}
          ${fox(150, 264, 1.5, { pose: 'lookup' })}`, { seed: 904, sky: 'day' }),
      },
      {
        en: 'He stepped back, ran fast, and jumped as high as he could. But the grapes were too high. He missed!',
        zh: '他往後退，快快地跑，用力跳得高高的。可是葡萄太高了，他沒碰到！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${nFence(150, 370, 250)}
          ${nVine(140, 380, 80, [[250, 1.3], [330, 1.1]])}
          ${nJump(150, 222, 1.3)}`, { seed: 905, sky: 'day' }),
      },
      {
        en: 'He jumped again and again. He jumped until his legs were tired and he was out of breath.',
        zh: '他跳了一次又一次，一直跳到腿都累了，喘不過氣來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${nFence(150, 370, 250)}
          ${nVine(140, 380, 90, [[230, 1.3], [320, 1.1]])}
          ${fox(190, 264, 1.4, { eyes: 'closed' })}${nSweat(232, 196)}`, { seed: 906, sky: 'day' }),
      },
      {
        en: 'At last, the fox sat down and put his nose in the air. "Those grapes are sour anyway," he said. "I do not want them."',
        zh: '最後，狐狸坐了下來，把鼻子抬得高高的。「反正那些葡萄一定是酸的，」他說，「我才不想吃呢。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${nFence(190, 370, 250)}
          ${nVine(180, 380, 90, [[250, 1.3], [330, 1.1]])}
          ${fox(110, 264, 1.5, { pose: 'lookup', flip: true })}
          ${speech(20, 150, 90, 'Sour!')}`, { seed: 907, sky: 'day' }),
      },
      {
        en: 'And off he walked. Some people do the same. When they can not get something, they say it was not good anyway.',
        zh: '說完他就走了。有些人也會這樣：得不到的東西，就說它本來就不好。',
        art: scene(`
          ${tree(60, 248, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${nFence(250, 380, 250, 120)}
          ${nVine(240, 390, 128, [[300, 1], [360, 0.9]])}
          ${fox(130, 264, 1.2, { flip: true })}`, { seed: 908, sky: 'dusk' }),
      },
    ],
  },
);

// A bone, drawn across the dog's mouth when `held`.
function nBone(x, y, s = 1, tilt = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})" fill="#f6efe0" stroke="#d8ccb2" stroke-width="1">
    <rect x="-11" y="-3" width="22" height="6" rx="3"/>
    <circle cx="-12" cy="-3.5" r="4"/><circle cx="-12" cy="3.5" r="4"/><circle cx="12" cy="-3.5" r="4"/><circle cx="12" cy="3.5" r="4"/></g>`;
}
function nDogBone(x, y, s = 1, o = {}) {
  return `${dog(x, y, s, o)}${wrap(x, y, s, o.flip, nBone(28, -21, 0.9))}`;
}
// The bridge scene: river, banks, bridge, and the dog's upside-down reflection under it.
function nBridge(inner, reflect = '') {
  return `${kRiver(236)}${reflect ? fReflect(reflect, 236) : ''}${kBanks()}${kBridge()}${inner}`;
}

STORIES.push(
  {
    id: 'dog-and-reflection',
    title: 'The Dog and His Reflection',
    zhTitle: '貪心的狗',
    category: 'aesop',
    release: '2026-11-14',
    minutes: 4,
    cover: scene(nBridge(nDogBone(200, 231, 1.4), nDogBone(200, 231, 1.4)), { seed: 921, sky: 'day' }),
    pages: [
      {
        en: 'A dog found a big bone in the town. "This bone is all mine!" he said. He held it in his mouth and ran home.',
        zh: '一隻狗在鎮上找到一根大骨頭。「這根骨頭全部都是我的！」他說。他把骨頭咬在嘴裡，往家裡跑。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(70, 250, 1.1)}${cottage(330, 250, 1.2)}
          ${nDogBone(200, 266, 1.6)}`, { seed: 922, sky: 'day' }),
      },
      {
        en: 'On the way, he had to cross a little bridge over a river. The water below was clear and still, like a mirror.',
        zh: '回家的路上，他要走過一座小河上的橋。橋下的河水又清又平靜，像一面鏡子。',
        art: scene(nBridge(nDogBone(60, 222, 1.2)), { seed: 923, sky: 'day' }),
      },
      {
        en: 'The dog looked down into the water. There he saw another dog with another big bone!',
        zh: '狗往水裡一看，竟然看到另一隻狗，嘴裡也咬著一根大骨頭！',
        art: scene(nBridge(nDogBone(200, 231, 1.4), nDogBone(200, 231, 1.4)), { seed: 924, sky: 'day' }),
      },
      {
        en: '"That bone looks even bigger than mine," he thought. "I want that bone too!"',
        zh: '「那根骨頭看起來比我的還大，」他心裡想，「我也要那根骨頭！」',
        art: scene(`${nBridge(nDogBone(200, 231, 1.4), nDogBone(200, 231, 1.4))}${speech(240, 140, 120, 'I want it!')}`, { seed: 925, sky: 'day' }),
      },
      {
        en: 'So he opened his mouth to bark at the other dog. "Woof!" Splash! His own bone fell into the river and sank to the bottom.',
        zh: '於是他張開嘴，對另一隻狗大叫：「汪！」撲通！他自己的骨頭掉進河裡，沉到河底去了。',
        art: scene(`${nBridge(dog(200, 231, 1.4), dog(200, 231, 1.4))}${kSplash(240, 250, 1)}${nBone(240, 272, 1.1, 30)}${speech(240, 140, 80, 'Woof!')}`, { seed: 926, sky: 'day' }),
      },
      {
        en: 'The other dog was only his own reflection. Now he had no bone at all. Being greedy can make you lose what you have.',
        zh: '原來另一隻狗只是他自己的倒影。現在他一根骨頭也沒有了。太貪心，反而會失去自己原本擁有的東西。',
        art: scene(nBridge(dog(345, 226, 1.2, { eyes: 'closed' })), { seed: 927, sky: 'dusk' }),
      },
    ],
  },
);

// The fisherman and his wife: a sandy shore, the magic fish, and the sea getting rougher.
function nShore() {
  return `<path d="M0,226 Q90,218 170,244 L170,300 H0 Z" fill="#e8d4a2"/><path d="M0,226 Q90,218 170,244" stroke="#f4e6c0" stroke-width="4" fill="none"/>`;
}
function nFish(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `
    <circle r="22" fill="#ffd76a" opacity=".25"/>
    <polygon points="-14,0 -28,-11 -28,11" fill="#e9a93a"/>
    <ellipse cx="0" cy="0" rx="17" ry="11" fill="#f5b942"/>
    <path d="M-3,-10 Q2,-17 8,-10" fill="#e9a93a"/>
    <circle cx="8" cy="-2" r="2.2" fill="${C.ink}"/>
    <path d="M10,4 q3,2 5,0" stroke="${C.ink}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M1,-12 l2,-6 l3,4 l3,-5 l3,5 l2,-4 l1,7 Z" fill="${C.gold}"/>`);
}
// Darker sky and choppier water as the wishes grow; level 0 is calm.
function nStorm(level) {
  if (!level) return '';
  const lines = Array.from({ length: 6 * level }, (_, i) =>
    `<path d="M${(i * 67) % 400},${226 + ((i * 23) % 60)} q10,-8 20,0 t20,0" stroke="#e9eef5" stroke-width="2" fill="none" opacity=".6"/>`).join('');
  return `<rect width="400" height="300" fill="#2a3346" opacity="${0.18 * level}"/>${lines}`;
}
const nFisher = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, top: '#5a7a9a', legs: '#4a4a5a', hat: 'cap', hatColor: '#3f6a8a', beard: '#cfcfcf', hair: '#cfcfcf', ...o });
const nWife = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairBrown, top: '#c4688a', ...o });
function nSea(inner, level = 0, seed = 1) {
  return `${sea(215, seed)}${nStorm(level)}${nShore()}${inner}`;
}

STORIES.push(
  {
    id: 'fisherman-and-wife',
    title: 'The Fisherman and His Wife',
    zhTitle: '漁夫和他的太太',
    category: 'grimm',
    release: '2026-11-15',
    minutes: 6,
    cover: scene(nSea(`${nFisher(80, 262, 1.1)}${nFish(270, 232, 1.6)}`, 0, 931), { seed: 931, sky: 'day' }),
    pages: [
      {
        en: 'A poor fisherman lived with his wife in a small, old hut by the sea. Every day, he went out fishing.',
        zh: '一個窮漁夫和他的太太住在海邊一間又小又舊的小屋裡。他每天都出去釣魚。',
        art: scene(nSea(`${cottage(80, 246, 0.9, { material: 'sticks' })}${nWife(140, 262, 0.9)}${boat(280, 230, 1.1)}`, 0, 932), { seed: 932, sky: 'day' }),
      },
      {
        en: 'One day, he caught a big golden fish. "Please let me go," said the fish. "I am really a magic prince."',
        zh: '有一天，他釣到一條金色的大魚。「請放了我吧，」魚說，「我其實是一位有魔法的王子。」',
        art: scene(nSea(`${nFisher(90, 262, 1.2, { arms: 'out' })}${nFish(220, 226, 1.8, true)}${speech(230, 150, 120, 'Let me go!')}`, 0, 933), { seed: 933, sky: 'day' }),
      },
      {
        en: 'The kind fisherman let the fish go. At home, his wife said, "You should have asked for a wish! Go back and ask for a nice cottage."',
        zh: '好心的漁夫把魚放走了。回到家，太太說：「你應該向他許個願才對！快回去，跟他要一間漂亮的房子。」',
        art: scene(nSea(`${cottage(70, 246, 0.9, { material: 'sticks' })}${nFisher(130, 262, 1)}${nWife(185, 262, 1, { flip: true, arms: 'up' })}`, 0, 934), { seed: 934, sky: 'day' }),
      },
      {
        en: 'The fisherman called to the fish, and the wish came true. His wife was happy, but only for a little while.',
        zh: '漁夫對著大海呼喚那條魚，願望就實現了。太太很開心，可是只開心了一下子。',
        art: scene(nSea(`${cottage(90, 248, 1.3)}${nWife(160, 262, 1, { arms: 'up' })}${nFish(300, 240, 1.2, true)}`, 1, 935), { seed: 935, sky: 'day' }),
      },
      {
        en: '"I want a big stone castle," she said. The fisherman went back. The sea was dark and gray, but the fish gave her a castle.',
        zh: '「我想要一座大石頭城堡。」她說。漁夫又回到海邊。海水又暗又灰，可是魚還是給了她一座城堡。',
        art: scene(nSea(`${castle(85, 238, 0.8)}${nFisher(150, 262, 1)}${nFish(290, 240, 1.2, true)}`, 2, 936), { seed: 936, sky: 'dusk' }),
      },
      {
        en: '"Now I want to be queen," she said. Then she wanted to rule the sun and the moon! The sea grew wild, and the wind roared.',
        zh: '「現在我要當女王。」她說。後來，她還想要管太陽和月亮！大海變得好兇猛，風呼呼地吹。',
        art: scene(nSea(`${castle(85, 238, 0.8)}${nWife(150, 262, 1.1, { hat: 'crown', top: '#8a5ac4', arms: 'up' })}${nFish(300, 245, 1.1, true)}`, 3, 937), { seed: 937, sky: 'dusk' }),
      },
      {
        en: 'The fish said, "Go home. She will find what she had at first." And there was the little old hut again.',
        zh: '魚說：「回家去吧，她會看到她原本有的東西。」漁夫回到家，看到的又是那間小小的舊屋子。',
        art: scene(nSea(`${cottage(80, 246, 0.9, { material: 'sticks' })}${nWife(140, 262, 0.9, { eyes: 'closed' })}${nFisher(190, 262, 1, { flip: true })}`, 1, 938), { seed: 938, sky: 'dusk' }),
      },
      {
        en: 'So the fisherman and his wife lived in their little hut once more. Wanting too much can leave you with nothing at all.',
        zh: '於是漁夫和太太又住回了那間小屋。想要的太多，最後可能什麼都沒有。',
        art: scene(nSea(`${cottage(90, 246, 1, { material: 'sticks' })}${nWife(150, 262, 0.9)}${nFisher(195, 262, 1, { flip: true })}`, 0, 939), { seed: 939 }),
      },
    ],
  },
);
