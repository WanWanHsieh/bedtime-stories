// Daily stories batch o (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with o to avoid clashing with other batches).
// A turnip in the ground: leaves on top, the white-and-purple root under the soil line (s = how big).
function oTurnip(x, y, s = 1, { up = 0 } = {}) {
  return `<g transform="translate(${x} ${y - up}) scale(${s})">
    <path d="M0,-38 q-22,-30 -30,-10 q12,4 26,10 M0,-38 q0,-36 -6,-44 q14,6 10,44 M0,-38 q22,-30 30,-10 q-12,4 -26,10" fill="#4fa04a"/>
    <path d="M-28,-14 Q-30,-40 0,-40 Q30,-40 28,-14 Q24,14 0,30 Q-24,14 -28,-14 Z" fill="#f7f1f6"/>
    <path d="M-28,-14 Q-30,-40 0,-40 Q30,-40 28,-14 Q14,-22 0,-22 Q-14,-22 -28,-14 Z" fill="#a24f9a"/>
    <path d="M0,30 q2,10 -2,18" stroke="#e6dfe6" stroke-width="2" fill="none"/></g>`;
}
// A mound of brown soil in front of the turnip, down to the bottom, so only its top shows while it is stuck.
function oSoil(x, y, w = 120) {
  return `<path d="M${x - w / 2},${y} q${w / 2},-14 ${w},0 V300 H${x - w / 2} Z" fill="#8b5a33"/>`;
}
// The sun with a face.
function oSun(x, y, r = 34, { mood = 'smile' } = {}) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI / 6) * i;
    rays += `<path d="M${(x + Math.cos(a) * (r + 6)).toFixed(1)},${(y + Math.sin(a) * (r + 6)).toFixed(1)} L${(x + Math.cos(a) * (r + 18)).toFixed(1)},${(y + Math.sin(a) * (r + 18)).toFixed(1)}" stroke="#ffcf3f" stroke-width="5" stroke-linecap="round"/>`;
  }
  const mouth = mood === 'smile' ? `<path d="M${x - 10},${y + 8} q10,10 20,0" stroke="${C.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<path d="M${x - 7},${y + 10} h14" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`;
  return `<g>${rays}<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd54f"/>${eye(x - 11, y - 5, false, 3)}${eye(x + 11, y - 5, false, 3)}${cheek(x - 18, y + 6)}${cheek(x + 18, y + 6)}${mouth}</g>`;
}
// The North Wind: a gray cloud with puffed cheeks blowing to the right; blow = how hard (0..1).
function oWind(x, y, s = 1, blow = 1) {
  let lines = '';
  for (let i = 0; i < 4; i++) lines += `<path d="M${50 + i * 4},${-14 + i * 10} q${40 * blow},-8 ${90 * blow},${4}" stroke="#e8f2ff" stroke-width="${4 - i * 0.5}" fill="none" stroke-linecap="round" opacity=".85"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g fill="#9fb0c6"><circle cx="-26" cy="0" r="18"/><circle cx="0" cy="-12" r="26"/><circle cx="26" cy="-2" r="20"/><rect x="-44" y="0" width="88" height="16" rx="8"/></g>
    ${eye(-8, -6, false, 2.4)}${eye(10, -6, false, 2.4)}
    <circle cx="26" cy="6" r="8" fill="#c7d3e3"/><circle cx="36" cy="6" r="4" fill="${C.ink}"/>
    ${lines}</g>`;
}
// The traveler with a coat; coat = 'on' | 'flap' (blown open) | 'off' (over his arm).
function oTraveler(x, y, s = 1, { coat = 'on', eyes = 'open', flip = false } = {}) {
  const base = person(0, 0, 1, { adult: true, dress: false, top: coat === 'off' ? '#f4f0e6' : '#8a5a3a', legs: '#4a5a7a', hat: 'cap', hatColor: '#5a4a3a', eyes, beard: '#7a5a3a' });
  const flap = coat === 'flap' ? '<path d="M-10,-66 q-30,6 -38,26 q16,-4 28,6 Z" fill="#8a5a3a"/>' : '';
  const arm = coat === 'off' ? '<path d="M8,-50 q14,2 18,16 l-6,18 q-6,-14 -14,-16 Z" fill="#8a5a3a"/>' : '';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${flap}${base}${arm}</g>`;
}
// A white goose with golden feathers.
function oGoose(x, y, s = 1, flip = false) {
  return duck(x, y, s, { flip, feather: '#f5c842' });
}
// A line of people holding on to each other (each one a little behind the last).
function oLine(x, y, s, people) {
  return people.map((o, i) => person(x - i * 34 * s, y, s, { arms: 'out', ...o })).join('');
}

STORIES.push(
  {
    id: 'enormous-turnip',
    title: 'The Enormous Turnip',
    zhTitle: '拔蘿蔔',
    category: 'folk',
    release: '2026-11-16',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${oTurnip(230, 250, 2.3)}${oSoil(230, 252, 160)}
      ${person(120, 266, 1.1, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4', arms: 'out' })}`, { seed: 941, sky: 'day' }),
    pages: [
      {
        en: 'In spring, an old man planted a little turnip seed. "Grow, little turnip, grow," he said. "Grow sweet and big."',
        zh: '春天，一位老爺爺種下一顆小小的蘿蔔種子。「長大吧，小蘿蔔，長大吧，」他說，「長得又甜又大。」',
        art: scene(`
          ${tree(360, 246, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}${oSoil(200, 258, 200)}
          <path d="M200,252 q-6,-12 -12,-14 M200,252 q6,-12 12,-14" stroke="#4fa04a" stroke-width="3" fill="none"/>
          ${person(130, 266, 1.1, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4', arms: 'out' })}`, { seed: 942, sky: 'day' }),
      },
      {
        en: 'The turnip grew and grew. It grew big. It grew bigger. It grew enormous!',
        zh: '蘿蔔一天一天長大。它長大了，長得更大了，長得好大好大！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(220, 250, 2.6)}${oSoil(220, 252, 180)}
          ${person(90, 266, 1, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4', arms: 'up' })}`, { seed: 943, sky: 'day' }),
      },
      {
        en: 'The old man pulled and pulled. But the turnip did not come up. So he called the old woman.',
        zh: '老爺爺拔呀拔。可是蘿蔔拔不起來。於是他叫老奶奶來幫忙。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(270, 250, 2.3)}${oSoil(270, 252, 160)}
          ${person(200, 266, 1, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4', arms: 'out' })}
          ${person(90, 266, 1, { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true })}
          ${speech(120, 150, 90, 'Help!')}`, { seed: 944, sky: 'day' }),
      },
      {
        en: 'The old woman pulled the old man. The old man pulled the turnip. They pulled and pulled, but it did not come up. So they called the little girl.',
        zh: '老奶奶拉著老爺爺，老爺爺拉著蘿蔔。他們拔呀拔，可是蘿蔔還是拔不起來。於是他們叫小女孩來幫忙。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(300, 250, 2.1)}${oSoil(300, 252, 150)}
          ${oLine(235, 266, 1, [
            { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4' },
            { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true },
          ])}
          ${person(70, 266, 1, { hairStyle: 'braids', hair: C.hairGold, top: '#e8a33a' })}`, { seed: 945, sky: 'day' }),
      },
      {
        en: 'The girl pulled, and the dog pulled, and the cat pulled too. Still the turnip did not come up!',
        zh: '小女孩拉，小狗也拉，小貓也來拉。蘿蔔還是拔不起來！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(330, 250, 1.9)}${oSoil(330, 252, 130)}
          ${oLine(270, 266, 0.9, [
            { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4' },
            { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true },
            { hairStyle: 'braids', hair: C.hairGold, top: '#e8a33a' },
          ])}
          ${dog(120, 268, 0.8)}${cat(60, 268, 0.8)}`, { seed: 946, sky: 'day' }),
      },
      {
        en: 'Then a tiny mouse came. "I can help," she squeaked. The mouse pulled the cat, and everyone pulled together.',
        zh: '這時，一隻小小的老鼠來了。「我可以幫忙。」她吱吱地說。老鼠拉著小貓，大家一起用力拔。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(330, 250, 1.9)}${oSoil(330, 252, 130)}
          ${oLine(270, 266, 0.9, [
            { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4' },
            { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true },
            { hairStyle: 'braids', hair: C.hairGold, top: '#e8a33a' },
          ])}
          ${dog(120, 268, 0.8)}${cat(70, 268, 0.8)}${mouse(30, 270, 0.7)}
          ${speech(60, 170, 90, 'I can help!')}`, { seed: 947, sky: 'day' }),
      },
      {
        en: 'POP! Out came the enormous turnip, and everyone fell down in a big, happy heap.',
        zh: '啵！好大好大的蘿蔔拔出來了，大家全都跌坐在地上，疊成開心的一大堆。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oTurnip(300, 250, 2.1, { up: 40 })}
          ${person(200, 270, 1, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4', arms: 'up' })}
          ${person(150, 272, 0.95, { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true, arms: 'up' })}
          ${person(105, 274, 0.9, { hairStyle: 'braids', hair: C.hairGold, top: '#e8a33a', arms: 'up' })}
          ${dog(65, 276, 0.7)}${cat(30, 278, 0.7)}${mouse(250, 280, 0.6)}`, { seed: 948, sky: 'day' }),
      },
      {
        en: 'That night, they made a big pot of turnip soup. Everyone had a bowl, even the tiny mouse. Big or small, every helper counts.',
        zh: '那天晚上，他們煮了一大鍋蘿蔔湯。大家都喝到一碗，連小老鼠也有。不管是大是小，每個幫手都很重要。',
        art: scene(`
          <rect x="60" y="200" width="280" height="14" rx="4" fill="#9a6b3f"/>
          <rect x="80" y="214" width="10" height="50" fill="#7a4f2c"/><rect x="310" y="214" width="10" height="50" fill="#7a4f2c"/>
          <path d="M170,200 q0,-36 30,-36 q30,0 30,36 Z" fill="#5a5a6a"/><path d="M180,170 q4,-10 0,-18 M200,166 q4,-10 0,-18 M220,170 q4,-10 0,-18" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
          ${bowl(110, 200, 0.6)}${bowl(140, 200, 0.6)}${bowl(260, 200, 0.6)}${bowl(290, 200, 0.6)}
          ${person(110, 270, 0.9, { adult: true, dress: false, hair: C.hairGray, hairStyle: 'bald', beard: C.hairGray, top: '#5a8ac4' })}
          ${person(290, 270, 0.9, { adult: true, hair: C.hairGray, hairStyle: 'bun', top: '#c46a8a', glasses: true })}
          ${person(200, 272, 0.85, { hairStyle: 'braids', hair: C.hairGold, top: '#e8a33a' })}
          ${mouse(240, 196, 0.5)}${cat(40, 272, 0.7)}${dog(360, 272, 0.7, { flip: true })}`, { seed: 949, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'north-wind-and-sun',
    title: 'The North Wind and the Sun',
    zhTitle: '北風與太陽',
    category: 'aesop',
    release: '2026-11-17',
    minutes: 4,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${oWind(90, 80, 1, 0.6)}${oSun(330, 62, 30)}
      ${oTraveler(200, 268, 1.1)}`, { seed: 951, sky: 'day' }),
    pages: [
      {
        en: 'One day, the North Wind and the Sun had an argument. "I am the strongest," said the Wind. "No, I am," said the Sun.',
        zh: '有一天，北風和太陽在吵架。「我最強。」北風說。「不，我才是。」太陽說。',
        art: scene(`
          ${ground(250, C.grassDay)}
          ${oWind(100, 110, 1.1, 0.4)}${oSun(330, 62, 34, { mood: 'flat' })}
          ${speech(70, 30, 120, 'I am the strongest!')}`, { seed: 952, sky: 'day' }),
      },
      {
        en: 'Just then, a man walked down the road in a warm coat. "Let us have a contest," said the Sun. "Who can make that man take off his coat?"',
        zh: '就在這時，一個穿著暖和外套的人沿著路走過來。「我們來比賽吧，」太陽說，「看誰能讓那個人把外套脫掉。」',
        art: scene(`
          ${tree(50, 246, 1, C.treeDay)}
          ${ground(245, C.grassDay)}<path d="M0,268 Q200,250 400,264" stroke="#e8d3a3" stroke-width="18" fill="none"/>
          ${oWind(90, 90, 0.8, 0.3)}${oSun(330, 62, 28)}
          ${oTraveler(220, 268, 1.1)}`, { seed: 953, sky: 'day' }),
      },
      {
        en: 'The Wind went first. He blew and blew. The cold air whooshed and roared. The leaves flew off the trees.',
        zh: '北風先來。他吹呀吹。冷空氣呼呼地吹、轟轟地叫。葉子都從樹上飛走了。',
        art: scene(`
          ${tree(330, 246, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${oWind(90, 100, 1.2, 1.2)}
          ${[[220, 110], [260, 150], [300, 90], [350, 140], [240, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#5fa04e" transform="rotate(30 ${x} ${y})"/>`).join('')}
          ${oTraveler(220, 268, 1.1, { coat: 'flap' })}`, { seed: 954, sky: 'day' }),
      },
      {
        en: 'But the harder the Wind blew, the tighter the man held his coat. At last, the tired Wind gave up.',
        zh: '可是北風吹得越用力，那個人就把外套抓得越緊。最後，累壞的北風只好放棄。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${oWind(100, 100, 1, 0.2)}
          ${oTraveler(240, 268, 1.1, { eyes: 'closed' })}
          ${speech(220, 140, 80, 'Brrr...')}`, { seed: 955, sky: 'day' }),
      },
      {
        en: 'Then it was the Sun\'s turn. The Sun came out and shone, soft and warm. The man smiled and opened his coat.',
        zh: '接著輪到太陽。太陽出來了，溫柔又暖和地照著。那個人笑了，把外套解開。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(956)}
          ${oSun(330, 62, 36)}
          ${oTraveler(180, 268, 1.1)}`, { seed: 956, sky: 'day' }),
      },
      {
        en: 'The Sun shone warmer and warmer. "It is so hot!" said the man. He took off his coat and sat down under a tree.',
        zh: '太陽照得越來越暖。「好熱喔！」那個人說。他脫下外套，坐在樹下休息。',
        art: scene(`
          ${tree(110, 246, 1.3, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${oSun(330, 62, 38)}
          ${oTraveler(180, 268, 1.1, { coat: 'off' })}
          ${speech(200, 140, 90, 'So hot!')}`, { seed: 957, sky: 'day' }),
      },
      {
        en: 'The Sun had won. Being kind and gentle can do more than being rough and strong.',
        zh: '太陽贏了。溫柔又和善，比粗魯又用力更有用。',
        art: scene(`
          ${tree(110, 246, 1.3, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(958)}
          ${oSun(330, 62, 34)}${oWind(80, 70, 0.6, 0)}
          ${oTraveler(180, 268, 1.1, { coat: 'off', eyes: 'closed' })}`, { seed: 958, sky: 'day' }),
      },
    ],
  },
  {
    id: 'golden-goose',
    title: 'The Golden Goose',
    zhTitle: '金鵝',
    category: 'grimm',
    release: '2026-11-18',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${castle(320, 236, 0.7)}
      ${person(140, 266, 1.1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly' })}
      ${oGoose(195, 240, 1.3)}`, { seed: 961, sky: 'day' }),
    pages: [
      {
        en: 'Once there was a boy called Simple. His big brothers laughed at him, but he had a kind heart.',
        zh: '從前有個男孩叫做小傻瓜。他的哥哥們都笑他，可是他有一顆善良的心。',
        art: scene(`
          ${tree(360, 246, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${person(80, 266, 1.1, { adult: true, dress: false, top: '#4a6a9a', hair: C.hairBlack })}
          ${person(140, 266, 1.1, { adult: true, dress: false, top: '#9a4a4a', hair: C.hairBlack })}
          ${person(240, 266, 1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly' })}
          ${speech(70, 150, 90, 'Ha ha!')}`, { seed: 962, sky: 'day' }),
      },
      {
        en: 'One day in the forest, Simple met a little gray man. "I am hungry," said the little man. Simple shared his bread with him.',
        zh: '有一天在森林裡，小傻瓜遇到一個灰衣服的小老人。「我好餓。」小老人說。小傻瓜就把麵包分給他吃。',
        art: scene(`
          ${tree(40, 246, 1.2, C.treeDay)}${tree(360, 246, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${person(160, 266, 1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', arms: 'out' })}
          ${person(240, 266, 0.8, { adult: true, dress: false, top: '#8a8a96', hair: C.hairGray, beard: C.hairGray, hat: 'pointy', hatColor: '#6a6a76', flip: true })}
          <ellipse cx="200" cy="222" rx="12" ry="7" fill="#d9a35a"/>`, { seed: 963, sky: 'day' }),
      },
      {
        en: '"You are kind," said the little man. "Cut down that old tree." Inside the roots sat a goose with feathers of pure gold!',
        zh: '「你真善良，」小老人說，「去把那棵老樹砍倒。」樹根裡坐著一隻羽毛是純金的鵝！',
        art: scene(`
          ${ground(245, C.grassDay)}
          <rect x="230" y="200" width="40" height="50" fill="#7a4f2c"/><ellipse cx="250" cy="200" rx="20" ry="6" fill="#c99a6b"/>
          <path d="M150,250 l120,-20" stroke="#7a4f2c" stroke-width="22" stroke-linecap="round"/>
          ${oGoose(255, 196, 1.2)}
          ${person(120, 266, 1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', arms: 'up' })}`, { seed: 964, sky: 'day' }),
      },
      {
        en: 'Simple took the goose and went on his way. Three sisters wanted a golden feather. But when they touched the goose, they got stuck!',
        zh: '小傻瓜抱著鵝繼續上路。有三個姊妹想要一根金羽毛。可是她們一碰到鵝，就被黏住了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${person(310, 266, 1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', flip: true })}
          ${oGoose(270, 236, 1)}
          ${oLine(230, 266, 0.95, [
            { hairStyle: 'long', hair: C.hairGold, top: '#e88aa8' },
            { hairStyle: 'long', hair: C.hairBrown, top: '#8ac4e8' },
            { hairStyle: 'braids', hair: C.hairBlack, top: '#c4a8e8' },
          ])}`, { seed: 965, sky: 'day' }),
      },
      {
        en: 'A farmer tried to pull them off, and he got stuck too. Then a baker got stuck, and then a cook!',
        zh: '一個農夫想把她們拉開，結果他也被黏住了。接著麵包師傅被黏住，然後廚師也被黏住了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${person(360, 266, 0.85, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', flip: true })}
          ${oGoose(325, 240, 0.85)}
          ${oLine(290, 266, 0.8, [
            { hairStyle: 'long', hair: C.hairGold, top: '#e88aa8' },
            { hairStyle: 'long', hair: C.hairBrown, top: '#8ac4e8' },
            { hairStyle: 'braids', hair: C.hairBlack, top: '#c4a8e8' },
            { adult: true, dress: false, top: '#9a7a4a', hat: 'hunter', hatColor: '#c9a54a', beard: C.hairBrown },
            { adult: true, dress: false, top: '#f4f0e6', hat: 'cap', hatColor: '#ffffff' },
            { adult: true, dress: false, top: '#d9473f', hairStyle: 'bald', hair: C.hairGray },
          ])}`, { seed: 966, sky: 'day' }),
      },
      {
        en: 'In the castle lived a princess who never laughed. The king said, "Whoever makes her laugh may marry her."',
        zh: '城堡裡住著一位從來不笑的公主。國王說：「誰能讓她笑出來，就可以娶她。」',
        art: scene(`
          ${castle(200, 240, 1.1)}
          ${person(130, 266, 1.1, { adult: true, dress: false, top: '#7a3a9a', hat: 'crown', beard: C.hairGray, hair: C.hairGray })}
          ${person(270, 266, 1, { adult: true, hairStyle: 'long', hair: C.hairGold, top: '#e88aa8', hat: 'crown' })}`, { seed: 967, sky: 'day' }),
      },
      {
        en: 'Simple marched past the castle with the goose and the long, wobbly line behind him. The princess looked, and she laughed and laughed!',
        zh: '小傻瓜抱著鵝走過城堡，後面跟著長長一排、搖搖晃晃的人。公主一看，就哈哈哈地笑個不停！',
        art: scene(`
          ${castle(330, 236, 0.6)}
          ${ground(245, C.grassDay)}
          ${person(330, 200, 0.7, { adult: true, hairStyle: 'long', hair: C.hairGold, top: '#e88aa8', hat: 'crown', arms: 'up' })}
          ${speech(200, 110, 90, 'Ha ha ha!')}
          ${person(250, 268, 0.75, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', flip: true })}
          ${oGoose(218, 245, 0.75)}
          ${oLine(185, 268, 0.7, [
            { hairStyle: 'long', hair: C.hairGold, top: '#e88aa8' },
            { hairStyle: 'long', hair: C.hairBrown, top: '#8ac4e8' },
            { hairStyle: 'braids', hair: C.hairBlack, top: '#c4a8e8' },
            { adult: true, dress: false, top: '#9a7a4a', hat: 'hunter', hatColor: '#c9a54a', beard: C.hairBrown },
            { adult: true, dress: false, top: '#f4f0e6', hat: 'cap', hatColor: '#ffffff' },
            { adult: true, dress: false, top: '#d9473f', hairStyle: 'bald', hair: C.hairGray },
          ])}`, { seed: 968, sky: 'day' }),
      },
      {
        en: 'Everyone came unstuck, and they all laughed too. Simple and the princess became good friends, and later they got married. His kind heart had brought him luck.',
        zh: '大家都不再黏在一起，也都跟著笑了。小傻瓜和公主成了好朋友，後來還結婚了。是他善良的心帶給他好運。',
        art: scene(`
          ${castle(200, 236, 0.9)}
          ${person(160, 266, 1, { dress: false, top: '#6aa84f', hair: C.hairBrown, hairStyle: 'curly', hat: 'crown' })}
          ${person(240, 266, 1, { adult: true, hairStyle: 'long', hair: C.hairGold, top: '#e88aa8', hat: 'crown' })}
          ${oGoose(80, 262, 1)}
          ${[[110, 60], [300, 70], [60, 120], [350, 130]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0,6 C-12,-4 -6,-14 0,-6 C6,-14 12,-4 0,6 Z" fill="${C.red}"/>`).join('')}`, { seed: 969, sky: 'dusk' }),
      },
    ],
  },
);
