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
