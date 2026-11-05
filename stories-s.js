// Daily stories batch s (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with s to avoid clashing with other batches).
function sBranch(x, y, len = 160) {
  return `<path d="M${x},${y} h${len}" stroke="#7a4f2c" stroke-width="10" stroke-linecap="round"/><ellipse cx="${x + len - 10}" cy="${y - 10}" rx="18" ry="9" fill="#4f9a4a"/><ellipse cx="${x + 20}" cy="${y - 8}" rx="16" ry="8" fill="#4f9a4a"/>`;
}
// The mother frog, puffed up bigger and bigger (puff 0 = normal).
function sPuff(x, y, s = 1, puff = 0) {
  return iFrog(x, y, s * (1 + 0.35 * puff));
}
// A wooden manger full of hay.
function sManger(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${mStraw(0, -34, 1)}
    <path d="M-50,-40 h100 l-10,40 h-80 Z" fill="#9a6b3f"/><path d="M-44,-28 h88 M-40,-14 h80" stroke="#7a4f2c" stroke-width="3"/></g>`;
}

STORIES.push(
  {
    id: 'fox-and-crow',
    title: 'The Fox and the Crow',
    zhTitle: '狐狸與烏鴉',
    category: 'aesop',
    release: '2026-11-29',
    minutes: 4,
    cover: scene(`
      ${tree(320, 246, 1.6, C.treeDay)}
      ${ground(245, C.grassDay)}
      ${sBranch(200, 130, 140)}
      ${pCrow(270, 122, 1.2, { flip: true, beak: lCheese(30, -32, 0.6) })}
      ${fox(130, 264, 1.3, { pose: 'lookup' })}`, { seed: 1071, sky: 'day' }),
    pages: [
      {
        en: 'A crow found a big piece of cheese. She flew up to a branch to eat it all by herself.',
        zh: '一隻烏鴉找到一大塊起司。她飛到樹枝上，想自己一個人吃掉。',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${sBranch(200, 130, 140)}
          ${pCrow(270, 122, 1.2, { flip: true, beak: lCheese(30, -32, 0.6) })}`, { seed: 1072, sky: 'day' }),
      },
      {
        en: 'A hungry fox saw the cheese. "I want that cheese," he thought. "How can I get it?"',
        zh: '一隻肚子餓的狐狸看到了起司。「我想要那塊起司，」他心想，「要怎麼拿到呢？」',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${sBranch(200, 130, 140)}
          ${pCrow(270, 122, 1.2, { flip: true, beak: lCheese(30, -32, 0.6) })}
          ${fox(120, 264, 1.3, { pose: 'lookup' })}
          ${speech(110, 150, 60, '?')}`, { seed: 1073, sky: 'day' }),
      },
      {
        en: '"Good morning, lovely crow!" said the fox. "Your feathers are so shiny. I am sure your voice is beautiful too."',
        zh: '「早安，美麗的烏鴉！」狐狸說，「你的羽毛好亮。我相信你的聲音一定也很好聽。」',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${sBranch(200, 130, 140)}
          ${pCrow(270, 122, 1.2, { flip: true, beak: lCheese(30, -32, 0.6) })}
          ${fox(150, 264, 1.3, { pose: 'lookup' })}
          ${speech(130, 160, 100, 'Sing for me!')}`, { seed: 1074, sky: 'day' }),
      },
      {
        en: 'The crow felt very proud. She opened her beak to sing. "Caw!" Down fell the cheese!',
        zh: '烏鴉覺得好驕傲。她張開嘴巴唱歌。「嘎！」起司就掉下去了！',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${sBranch(200, 130, 140)}
          ${pCrow(270, 122, 1.2, { flip: true })}
          ${lCheese(200, 200, 0.8)}
          ${fox(150, 264, 1.3, { pose: 'lookup' })}
          ${speech(300, 50, 60, 'Caw!')}`, { seed: 1075, sky: 'day' }),
      },
      {
        en: 'The fox caught the cheese and ate it up. "Thank you," he said. "Next time, do not believe sweet words so fast."',
        zh: '狐狸接住起司，一口吃掉了。「謝謝你，」他說，「下次別那麼快相信甜言蜜語喔。」',
        art: scene(`
          ${tree(320, 246, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${sBranch(200, 130, 140)}
          ${pCrow(270, 122, 1.2, { flip: true })}
          ${fox(130, 264, 1.3, { eyes: 'closed' })}`, { seed: 1076, sky: 'day' }),
      },
    ],
  },
  {
    id: 'frog-and-ox',
    title: 'The Frog and the Ox',
    zhTitle: '青蛙與牛',
    category: 'aesop',
    release: '2026-11-30',
    minutes: 4,
    cover: scene(`
      ${hPond(220)}
      ${iCow(110, 230, 1.5)}
      ${sPuff(290, 262, 1.4, 1)}`, { seed: 1081, sky: 'day' }),
    pages: [
      {
        en: 'Some little frogs were playing near a pond. Then a huge ox came to drink. The ground went thump, thump!',
        zh: '幾隻小青蛙在池塘邊玩。這時，一頭好大的牛來喝水。地面咚咚咚響！',
        art: scene(`
          ${hPond(220)}
          ${iCow(120, 230, 1.5)}
          ${iFrog(270, 262, 0.9)}${iFrog(330, 266, 0.8, { flip: true })}`, { seed: 1082, sky: 'day' }),
      },
      {
        en: 'The frogs hopped home to their mother. "Mom! We saw a monster! It was big, big, big!"',
        zh: '小青蛙們跳回家找媽媽。「媽媽！我們看到一隻怪獸！牠好大、好大、好大！」',
        art: scene(`
          ${hPond(220)}
          ${iFrog(130, 266, 0.9)}${iFrog(180, 268, 0.8)}
          ${iFrog(290, 262, 1.4, { flip: true })}
          ${speech(150, 150, 120, 'A big monster!')}`, { seed: 1083, sky: 'day' }),
      },
      {
        en: 'The mother frog puffed herself up. "Was it as big as this?" she asked. "Oh no, much bigger!" said the little frogs.',
        zh: '青蛙媽媽把肚子鼓起來。「有這麼大嗎？」她問。「才不是，大多了！」小青蛙們說。',
        art: scene(`
          ${hPond(220)}
          ${iFrog(130, 266, 0.9)}${iFrog(180, 268, 0.8)}
          ${sPuff(290, 262, 1.4, 1)}`, { seed: 1084, sky: 'day' }),
      },
      {
        en: 'She puffed and puffed. "As big as this?" "No, bigger!" She puffed even more, until... POP! She went flat like a balloon.',
        zh: '她鼓呀鼓。「這麼大嗎？」「不，更大！」她鼓得更用力，結果……啵！她像氣球一樣洩了氣。',
        art: scene(`
          ${hPond(220)}
          ${iFrog(110, 266, 0.9)}${iFrog(160, 268, 0.8)}
          ${sPuff(290, 262, 1.4, 3)}
          ${speech(290, 70, 60, 'POP!')}`, { seed: 1085, sky: 'day' }),
      },
      {
        en: 'The mother frog laughed. "I am a frog, not an ox, and that is just fine." Be happy being who you are.',
        zh: '青蛙媽媽笑了。「我是青蛙，不是牛，這樣就很好了。」做自己就很好，要開開心心的。',
        art: scene(`
          ${hPond(220)}
          ${iFrog(150, 266, 0.9)}${iFrog(200, 268, 0.8)}${iFrog(270, 262, 1.4, { flip: true })}`, { seed: 1086, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'dog-in-manger',
    title: 'The Dog in the Manger',
    zhTitle: '佔著馬槽的狗',
    category: 'aesop',
    release: '2026-12-01',
    minutes: 4,
    cover: scene(`
      ${mBarn(330, 240, 0.9)}
      ${ground(245, C.grassDay)}
      ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9)}
      ${iCow(70, 262, 1)}`, { seed: 1091, sky: 'day' }),
    pages: [
      {
        en: 'On a hot afternoon, a dog wanted a nap. He jumped into a manger full of soft hay and lay down.',
        zh: '一個炎熱的下午，一隻狗想睡午覺。他跳進一個裝滿軟軟乾草的馬槽，躺了下來。',
        art: scene(`
          ${mBarn(330, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9, { eyes: 'closed' })}`, { seed: 1092, sky: 'day' }),
      },
      {
        en: 'Soon the tired ox came back from the field. He was hungry, and the hay in the manger was his dinner.',
        zh: '不久，累壞的牛從田裡回來了。他肚子好餓，馬槽裡的乾草就是他的晚餐。',
        art: scene(`
          ${mBarn(330, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9, { eyes: 'closed' })}
          ${iCow(60, 262, 1)}`, { seed: 1093, sky: 'day' }),
      },
      {
        en: 'But when the ox came near, the dog jumped up and barked. "Grrr! Woof! Go away!"',
        zh: '可是牛一走近，狗就跳起來大叫：「吼！汪！走開！」',
        art: scene(`
          ${mBarn(330, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9, { flip: true })}
          ${iCow(80, 262, 1)}
          ${speech(200, 130, 90, 'Go away!')}`, { seed: 1094, sky: 'day' }),
      },
      {
        en: '"You do not even eat hay," said the ox. "Why not let me have it?" But the dog just kept barking.',
        zh: '「你又不吃乾草，」牛說，「為什麼不讓我吃呢？」可是狗還是一直汪汪叫。',
        art: scene(`
          ${mBarn(330, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9, { flip: true })}
          ${iCow(80, 262, 1, { eyes: 'closed' })}
          ${speech(80, 130, 90, 'Why not?')}`, { seed: 1095, sky: 'day' }),
      },
      {
        en: 'So the hungry ox walked slowly away. Do not keep something from others when you cannot use it yourself.',
        zh: '於是餓肚子的牛只好慢慢走開。自己用不到的東西，就不要霸占著不給別人用。',
        art: scene(`
          ${mBarn(330, 240, 0.9)}
          ${ground(245, C.grassDay)}
          ${sManger(180, 262, 1.2)}${dog(180, 220, 0.9, { eyes: 'closed' })}
          ${iCow(50, 262, 0.9, { flip: true })}`, { seed: 1096, sky: 'dusk' }),
      },
    ],
  },
);
