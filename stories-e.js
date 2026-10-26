// Classic stories batch e. Appends to STORIES from stories.js.
// Helpers (prefixed with e to avoid clashing with other batches).
const eDay = '<rect width="400" height="300" fill="#ffc87a" opacity=".2"/>';
function eRoom(wx = 190, day = false) {
  return `<rect width="400" height="300" fill="#7a5640"/><rect y="238" width="400" height="62" fill="#4d3427"/>
    <path d="M0,238H400" stroke="#3a281d" stroke-width="3"/>
    <rect x="${wx - 40}" y="50" width="80" height="80" rx="4" fill="${day ? '#8fd3ff' : '#1d2b53'}" stroke="#d9b98f" stroke-width="6"/>
    <path d="M${wx} 50V130M${wx - 40} 90H${wx + 40}" stroke="#d9b98f" stroke-width="4"/>
    <circle cx="${wx - 20}" cy="72" r="6" fill="${day ? '#ffe27a' : C.moon}"/>`;
}
function eWardrobe(x, y, s = 1, open = false) {
  return wrap(x, y, s, false, `
    <rect x="-36" y="-112" width="72" height="112" rx="4" fill="#8a5a36"/>
    <rect x="-30" y="-106" width="28" height="100" rx="2" fill="${open ? '#2a1a14' : '#9c6a40'}"/>
    <rect x="2" y="-106" width="28" height="100" rx="2" fill="#9c6a40"/>
    <circle cx="-6" cy="-56" r="2.5" fill="${C.gold}"/><circle cx="6" cy="-56" r="2.5" fill="${C.gold}"/>
    <rect x="-34" y="0" width="68" height="5" fill="#6e4528"/>`);
}
function eTable(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-48" y="-38" width="96" height="9" rx="3" fill="#b88a55"/>
    <rect x="-40" y="-29" width="7" height="29" fill="#9a6b3f"/><rect x="33" y="-29" width="7" height="29" fill="#9a6b3f"/>`);
}
function eBasket(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-12,-14 Q-12,-26 0,-26 Q12,-26 12,-14" stroke="#9a6b3f" stroke-width="2.5" fill="none"/>
    <path d="M-14,-14 L14,-14 L11,0 L-11,0 Z" fill="#c48a4a"/>
    <path d="M-12,-8 H12" stroke="#9a6b3f" stroke-width="1.5"/>
    <path d="M-12,-14 Q0,-20 12,-14 Z" fill="#fff" stroke="${C.red}" stroke-width="1"/>`);
}
function ePebbles(pts) {
  return pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.5" fill="#f4f1ea"/>`).join('');
}
function eCap(x, y, s = 1, flip = false) {
  return wrap(x, y, s, flip, `<polygon points="-14,0 6,-30 16,-2" fill="#fff"/><circle cx="6" cy="-31" r="4" fill="#fff"/><path d="M-15,0 Q0,5 17,-2" stroke="#e58fa3" stroke-width="4" fill="none"/>`);
}
// Wolf in Grandma's bed, wearing the nightcap, facing left. Bed is drawn over the wolf's body.
function eWolfBed(x, y, eyes = 'open') {
  const s = 1.3 * 1.15;
  return `${wolf(x + 14, y - 8, 1.3, { flip: true, eyes })}${bed(x, y, 1.1, '#e58fa3')}${eCap(x - 14 * s + 14, y - 8 - 56 * s + 6, 1.2, true)}`;
}
// Donkey, dog, cat and rooster standing on each other's backs.
function eStack(x, y) {
  const k = 1.4;
  return `${donkey(x, y, k)}${dog(x + 4, y - 47 * k, 0.75 * k)}${cat(x + 4, y - 68 * k, 0.65 * k)}${rooster(x + 4, y - 90 * k, 0.6 * k)}`;
}
function eNotes(pts) {
  return pts.map(([x, y, r]) => `<text x="${x}" y="${y}" font-size="26" fill="${C.star}" transform="rotate(${r} ${x} ${y})" font-family="sans-serif">&#9834;</text>`).join('');
}
const eKid = (x, y, s, o = {}) => person(x, y, s, { hood: C.red, top: '#f4ecd8', ...o });
const eGrandma = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairGray, glasses: true, top: '#9a7fc4', ...o });
const eWoodcutter = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'hunter', beard: '#6a4a32', top: '#5a7a4a', legs: '#5a4a3a', ...o });
const eRobber = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'hunter', hatColor: '#3a3a44', beard: '#2b2430', top: '#7a3a3a', legs: '#3a3a44', ...o });
const eElf = (x, y, s, o = {}) => person(x, y, s, { hat: 'cap', hatColor: C.red, dress: false, top: '#5a9a5a', legs: '#7a5a3a', ...o });

const eHansel = (x, y, s, o = {}) => person(x, y, s, { dress: false, top: '#7aa6d9', ...o });
const eGretel = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'braids', hair: C.hairGold, top: '#e85d75', ...o });
const eWitch = (x, y, s, o = {}) => person(x, y, s, { adult: true, hat: 'pointy', hatColor: '#6a4a9a', hair: C.hairGray, top: '#6a4a9a', ...o });
const eShoemaker = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hairStyle: 'bald', beard: C.hairGray, glasses: true, top: '#7a6a9a', ...o });
const eWife = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairBrown, top: '#c4688a', ...o });
STORIES.push(
  {
    id: 'little-red-riding-hood',
    title: 'Little Red Riding Hood',
    zhTitle: '小紅帽',
    category: 'grimm',
    minutes: 5,
    cover: scene(`
      ${tree(40, 255, 1.2, C.treeDay)}${tree(360, 250, 1.3, C.treeDay)}${tree(320, 262, 0.9, C.treeDay)}
      ${ground(240, C.grassDay)}${flowers(3)}
      ${eKid(170, 265, 1.5, { arms: 'out' })}${eBasket(207, 268, 1.2)}
      ${wolf(300, 262, 0.9, { flip: true })}`, { seed: 61, sky: 'day' }),
    pages: [
      {
        en: 'Once there was a little girl who always wore a red hood. Everyone called her Little Red Riding Hood.',
        zh: '從前有一個小女孩，她總是戴著一頂紅色的斗篷帽。大家都叫她小紅帽。',
        art: scene(`
          ${house(90, 250, 1.2)}${tree(360, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(4)}
          ${eKid(250, 268, 1.5)}`, { seed: 62, sky: 'day' }),
      },
      {
        en: 'One morning, Mother gave her a basket of cake and tea. "Please take this to Grandma," she said. "Do not stop on the way."',
        zh: '有一天早上，媽媽給她一籃蛋糕和茶。「請把這個送去給奶奶，」媽媽說，「路上不要停下來玩。」',
        art: scene(`
          ${house(300, 250, 1.1)}
          ${ground(245, C.grassDay)}
          ${person(110, 268, 1.5, { adult: true, hairStyle: 'long', top: '#7aa6d9' })}
          ${eKid(190, 268, 1.3, { flip: true, arms: 'out' })}${eBasket(172, 270, 1.1)}`, { seed: 63, sky: 'day' }),
      },
      {
        en: 'Red walked into the forest. The birds sang, and the flowers smelled sweet. Soon she met a wolf under a big tree.',
        zh: '小紅走進森林裡。小鳥在唱歌，花兒聞起來好香。不久，她在一棵大樹下遇到了一隻狼。',
        art: scene(`
          ${tree(40, 255, 1.4, C.treeDay)}${tree(110, 250, 1, C.treeDay)}${tree(340, 300, 2.4, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(6)}
          ${eKid(120, 268, 1.4)}${eBasket(150, 270, 1)}
          ${wolf(280, 266, 1, { flip: true })}`, { seed: 64, sky: 'day' }),
      },
      {
        en: '"Where are you going, little girl?" asked the wolf. "I am going to see my grandma," said Red. "She lives in a cottage on the hill."',
        zh: '「小女孩，你要去哪裡呀？」狼問。「我要去看我奶奶，」小紅說，「她住在山丘上的小屋裡。」',
        art: scene(`
          ${tree(360, 255, 1.3, C.treeDay)}${tree(30, 250, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(7)}
          ${eKid(120, 268, 1.5, { arms: 'out' })}${eBasket(155, 270, 1.1)}
          ${wolf(270, 266, 1.1, { flip: true })}
          `, { seed: 65, sky: 'day', showMoon: false }),
      },
      {
        en: 'The wolf ran ahead on a short path. Grandma heard him come in. Quick as a mouse, she hid in the wardrobe.',
        zh: '狼沿著一條近路跑到前面去。奶奶聽到他進來了。她動作快得像隻老鼠，趕緊躲進衣櫃裡。',
        art: scene(`
          ${eRoom(130, true)}
          ${eWardrobe(290, 262, 1.3, true)}
          ${eGrandma(210, 262, 1.1)}
          ${wolf(70, 262, 1)}`, { seed: 66, sky: 'indoor' }),
      },
      {
        en: 'The wolf put on the nightcap and jumped into the bed. Red came in. "Grandma, what big ears you have!" she said. "All the better to hear you with," said the wolf.',
        zh: '狼戴上睡帽，跳到床上。小紅走進來。「奶奶，你的耳朵好大喔！」她說。「這樣才聽得更清楚你呀，」狼說。',
        art: scene(`
          ${eRoom(310, true)}
          ${eWardrobe(60, 262, 1.2)}
          ${eKid(135, 268, 1.4)}${eBasket(165, 270, 1)}
          ${eWolfBed(285, 262)}`, { seed: 67, sky: 'indoor' }),
      },
      {
        en: '"Grandma, what big eyes you have!" "All the better to see you with." "And what big teeth you have!" "All the better to... to... smile at you!" said the wolf.',
        zh: '「奶奶，你的眼睛好大喔！」「這樣才看得更清楚你呀。」「還有，你的牙齒好大喔！」「這樣才能……才能對你微笑呀！」狼說。',
        art: scene(`
          ${eRoom(310, true)}
          ${eWardrobe(60, 262, 1.2)}
          ${eKid(145, 268, 1.5)}${eBasket(110, 270, 1)}
          ${eWolfBed(285, 262)}
          <path d="M268,200 q8,10 16,0" stroke="#fff" stroke-width="0"/>`, { seed: 68, sky: 'indoor' }),
      },
      {
        en: 'Just then, a woodcutter came in at the door. "Hello, wolf!" he said. The wolf jumped out of bed and ran far away into the forest. He never came back.',
        zh: '就在這時候，一位樵夫從門口走進來。「哈囉，大野狼！」他說。狼從床上跳起來，跑得遠遠的，躲進森林裡。他再也沒有回來。',
        art: scene(`
          ${tree(60, 255, 1.4, C.treeDay)}${tree(130, 250, 1.1, C.treeDay)}${tree(25, 262, 0.9, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${eWoodcutter(310, 270, 1.2, { flip: true, arms: 'up' })}
          ${wolf(150, 266, 1, { flip: true })}`, { seed: 69, sky: 'day' }),
      },
      {
        en: 'Grandma came out of the wardrobe and hugged Red. Then they all sat down for tea and cake, and the woodcutter told a funny story.',
        zh: '奶奶從衣櫃裡走出來，抱了抱小紅。然後大家坐下來喝茶、吃蛋糕，樵夫還說了一個好笑的故事。',
        art: scene(`
          ${eRoom(330, true)}
          ${eTable(210, 262, 1.5)}${teacup(190, 205, 0.4)}${teacup(235, 205, 0.4)}
          ${eGrandma(110, 262, 1.1, { arms: 'out' })}${eKid(150, 268, 1.0)}
          ${eWoodcutter(310, 262, 1.1, { flip: true })}`, { seed: 70, sky: 'indoor' }),
      },
      {
        en: 'It was late, so the woodcutter walked Red home through the quiet forest. She went to bed and closed her eyes. "Good night, Red," said Mother.',
        zh: '時間晚了，樵夫陪小紅走路回家，穿過安靜的森林。她上床閉上了眼睛。「晚安，小紅，」媽媽說。',
        art: scene(`
          ${eRoom(300)}
          ${bed(150, 262, 1.8, '#e58fa3')}
          <g transform="translate(176 203) rotate(-90)">${eKid(0, 0, 1.2, { eyes: 'closed' })}</g><rect x="112" y="206" width="96" height="30" rx="8" fill="#e58fa3"/>
          ${person(320, 262, 1.2, { adult: true, hairStyle: 'long', top: '#7aa6d9', flip: true })}`, { seed: 71, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'hansel-and-gretel',
    title: 'Hansel and Gretel',
    zhTitle: '糖果屋',
    category: 'grimm',
    minutes: 6,
    cover: scene(`
      ${tree(40, 255, 1.3, C.treeDay)}${tree(370, 255, 1.2, C.treeDay)}
      ${ground(245, C.grassDay)}
      ${candyHouse(270, 262, 1.3)}
      ${eHansel(110, 268, 1.2)}${eGretel(160, 268, 1.1)}`, { seed: 81, sky: 'day' }),
    pages: [
      {
        en: 'Hansel and Gretel were a brother and a sister. They lived with their mother and father in a little house near a big forest.',
        zh: '漢賽爾和葛蕾特是哥哥和妹妹。他們和爸爸媽媽住在一間靠近大森林的小房子裡。',
        art: scene(`
          ${tree(40, 255, 1.3, C.treeDay)}${tree(365, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${house(170, 262, 1.3)}
          ${eHansel(290, 268, 1.1)}${eGretel(335, 268, 1)}`, { seed: 82, sky: 'day' }),
      },
      {
        en: 'One sunny day, the two children went to pick berries in the forest. Hansel dropped white pebbles on the path to mark the way.',
        zh: '有一個晴朗的日子，兩個孩子到森林裡去摘莓果。漢賽爾在小路上放下白色的小石頭，做為記號。',
        art: scene(`
          ${tree(40, 255, 1.4, C.treeDay)}${tree(350, 255, 1.3, C.treeDay)}${tree(310, 262, 0.9, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${ePebbles([[40, 275], [70, 270], [100, 276], [130, 271], [160, 277]])}
          ${eHansel(220, 268, 1.3, { flip: true })}${eGretel(270, 268, 1.2, { flip: true })}`, { seed: 83, sky: 'day' }),
      },
      {
        en: 'They played and sang and picked many berries. When the sun went down, they looked around. The forest was dark, and they were lost.',
        zh: '他們玩耍、唱歌，摘了好多莓果。太陽下山時，他們看看四周。森林黑黑的，他們迷路了。',
        art: scene(`
          ${tree(50, 260, 1.6, C.treeDay)}${tree(120, 250, 1.1, C.treeDay)}${tree(340, 260, 1.8, C.treeDay)}${tree(280, 250, 1.1, C.treeDay)}
          ${ground(250, C.grassDay)}
          ${eHansel(170, 270, 1.2)}${eGretel(225, 270, 1.1)}`, { seed: 84, sky: 'dusk' }),
      },
      {
        en: 'They walked on and on. Then Gretel pointed. "Look!" she said. "A house made of candy!"',
        zh: '他們走啊走。然後葛蕾特用手指著前面。「看！」她說，「一間糖果做的房子！」',
        art: scene(`
          ${tree(35, 255, 1.4, C.treeDay)}${tree(380, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${candyHouse(300, 262, 1.1)}
          ${eHansel(110, 268, 1.2, { arms: 'up' })}${eGretel(165, 268, 1.1, { arms: 'up' })}`, { seed: 85, sky: 'dusk' }),
      },
      {
        en: 'The roof was made of cake, and the windows were made of sugar. The children were hungry, so they each broke off a small, sweet piece.',
        zh: '屋頂是蛋糕做的，窗戶是糖做的。孩子們肚子餓了，所以他們各自掰下一小塊甜甜的糖果。',
        art: scene(`
          ${tree(35, 255, 1.4, C.treeDay)}${tree(380, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${candyHouse(250, 270, 1.8)}
          ${eHansel(90, 270, 1.2, { arms: 'out' })}${eGretel(145, 270, 1.1, { arms: 'out' })}`, { seed: 86, sky: 'dusk' }),
      },
      {
        en: 'The door opened, and an old woman came out. "Who is eating my house?" she said in a grumpy voice. "I am sorry," said Hansel. "We were hungry."',
        zh: '門開了，一位老婆婆走出來。「是誰在吃我的房子？」她用不高興的聲音說。「對不起，」漢賽爾說，「我們肚子餓了。」',
        art: scene(`
          ${tree(35, 255, 1.4, C.treeDay)}${tree(385, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${candyHouse(110, 270, 1.4)}
          ${eWitch(215, 270, 1.2, { flip: true, arms: 'up' })}
          ${eHansel(290, 270, 1.1, { flip: true })}${eGretel(340, 270, 1.0, { flip: true })}`, { seed: 87, sky: 'dusk' }),
      },
      {
        en: '"You may stay," said the old woman, "but you must help me. Sweep the floor, wash the dishes, and water my flowers." The children worked hard all day.',
        zh: '「你們可以留下來，」老婆婆說，「不過你們要幫我的忙。掃地、洗碗，還要幫我的花澆水。」孩子們整天都很努力地工作。',
        art: scene(`
          ${eRoom(300, true)}
          ${eWitch(90, 265, 1.3, { arms: 'up' })}
          ${eHansel(200, 268, 1.2, { arms: 'out' })}${eGretel(255, 268, 1.1, { arms: 'out' })}
          ${bowl(335, 268, 1.3)}${bowl(368, 268, 1)}`, { seed: 88, sky: 'indoor' }),
      },
      {
        en: 'That night, the old woman fell asleep in her chair and snored loudly. "Now!" whispered Gretel. The children tiptoed out of the door.',
        zh: '那天晚上，老婆婆坐在椅子上睡著了，呼嚕呼嚕打著大鼾。「就是現在！」葛蕾特小聲說。孩子們踮著腳尖走出門去。',
        art: scene(`
          ${eRoom(300)}
          ${chair(100, 262, 1.7, '#9a6b3f')}
          ${eWitch(115, 262, 1.1, { eyes: 'closed' })}
          <text x="150" y="150" font-size="18" fill="${C.cream}" opacity=".85" font-family="Andika, sans-serif">z z z</text>
          ${eHansel(250, 268, 1.2, { arms: 'up' })}${eGretel(310, 268, 1.1)}`, { seed: 89, sky: 'indoor' }),
      },
      {
        en: 'The white pebbles shone in the moonlight like little stars. Hansel and Gretel followed them all the way home.',
        zh: '白色的小石頭在月光下閃閃發亮，像小星星一樣。漢賽爾和葛蕾特沿著它們，一路走回家。',
        art: scene(`
          ${tree(35, 255, 1.4)}${tree(370, 255, 1.3)}
          ${ground(245)}
          ${ePebbles([[40, 280], [90, 273], [140, 280], [190, 272], [240, 279], [290, 272]])}
          ${house(340, 255, 0.8)}
          ${eHansel(120, 268, 1.2)}${eGretel(175, 268, 1.1)}`, { seed: 90 }),
      },
      {
        en: 'Mother and Father ran out and hugged them tight. "We missed you so much!" they said. That night, the whole family slept in warm beds. Good night.',
        zh: '媽媽和爸爸跑出來，緊緊抱住他們。「我們好想你們！」他們說。那天晚上，全家人睡在暖暖的床上。晚安。',
        art: scene(`
          ${ground(245)}${house(330, 262, 1.2)}
          ${person(110, 268, 1.3, { adult: true, hairStyle: 'long', top: '#7aa6d9', arms: 'out' })}
          ${eHansel(150, 268, 1.1, { eyes: 'closed' })}${eGretel(185, 268, 1.0, { eyes: 'closed' })}
          ${person(225, 268, 1.3, { adult: true, dress: false, top: '#5a7a4a', flip: true, arms: 'out' })}`, { seed: 91 }),
      },
    ],
  },
  {
    id: 'bremen-musicians',
    title: 'The Bremen Town Musicians',
    zhTitle: '不來梅樂隊',
    category: 'grimm',
    minutes: 6,
    cover: scene(`
      ${tree(35, 255, 1.3, C.treeDay)}${tree(375, 255, 1.3, C.treeDay)}
      ${ground(250, C.grassDay)}
      ${eStack(200, 268)}
      ${eNotes([[110, 120, -10], [290, 110, 12]])}`, { seed: 101, sky: 'day' }),
    pages: [
      {
        en: 'Old Donkey worked on a farm for many years. Now he was tired. "I will go to the town of Bremen and be a musician," he said.',
        zh: '老驢子在農場工作了很多年。現在他累了。「我要去不來梅城當音樂家，」他說。',
        art: scene(`
          ${tree(360, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${house(80, 255, 1.1)}
          ${donkey(230, 268, 1.2)}`, { seed: 102, sky: 'day' }),
      },
      {
        en: 'On the road, Donkey met Old Dog. Dog was too slow to run and play. "Come with me," said Donkey. "We can make music together."',
        zh: '在路上，驢子遇到了老狗。狗跑不動也玩不動了。「跟我來吧，」驢子說，「我們可以一起做音樂。」',
        art: scene(`
          ${tree(40, 255, 1.2, C.treeDay)}${tree(370, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${donkey(120, 268, 1.1)}${dog(280, 268, 1.2, { flip: true })}`, { seed: 103, sky: 'day' }),
      },
      {
        en: 'Next they met Cat, who was too sleepy to catch mice. "Come with us," said Dog. "We will be a band." Cat said yes.',
        zh: '接著他們遇到了貓，她睏得抓不了老鼠。「跟我們來吧，」狗說，「我們要組一個樂隊。」貓說好。',
        art: scene(`
          ${tree(370, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${donkey(70, 268, 1)}${dog(145, 268, 1)}${cat(280, 268, 1.2, { flip: true })}`, { seed: 104, sky: 'day' }),
      },
      {
        en: 'Then they met Rooster, who sat on a fence. "Come with us, Rooster!" said Cat. "You have a loud voice." Rooster said yes.',
        zh: '然後他們遇到了公雞，他坐在籬笆上。「公雞，跟我們來吧！」貓說，「你的聲音很大。」公雞說好。',
        art: scene(`
          ${tree(35, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          <rect x="250" y="215" width="130" height="8" fill="#9a6b3f"/><rect x="262" y="215" width="7" height="45" fill="#9a6b3f"/><rect x="360" y="215" width="7" height="45" fill="#9a6b3f"/>
          ${rooster(310, 215, 1.4, { flip: true })}
          ${donkey(55, 268, 0.9)}${dog(115, 268, 0.9)}${cat(170, 268, 0.9)}`, { seed: 105, sky: 'day' }),
      },
      {
        en: 'Night came. The four friends were tired and hungry. In the woods, they saw a house with a light in the window.',
        zh: '夜晚來了。四個朋友又累又餓。在樹林裡，他們看到一間窗戶亮著燈的房子。',
        art: scene(`
          ${tree(40, 255, 1.5)}${tree(100, 250, 1)}${tree(370, 255, 1.4)}
          ${ground(245)}${house(290, 255, 1.4)}
          ${donkey(50, 268, 0.8)}${dog(100, 268, 0.8)}${cat(145, 268, 0.8)}${rooster(185, 268, 0.8)}`, { seed: 106 }),
      },
      {
        en: 'Donkey looked in through the window. "I see robbers," he said. "They have a big table of good food." The friends made a plan.',
        zh: '驢子從窗戶往裡看。「我看到強盜，」他說，「他們有一大桌好吃的東西。」朋友們想出了一個計畫。',
        art: scene(`
          ${tree(35, 255, 1.4)}${tree(380, 255, 1.2)}
          ${ground(245)}
          <rect x="230" y="110" width="150" height="150" fill="#f0dcc0"/><rect x="255" y="140" width="100" height="70" rx="3" fill="${C.window}"/>
          ${eRobber(280, 210, 0.45)}${eRobber(330, 210, 0.45, { flip: true })}
          <rect x="285" y="198" width="40" height="5" fill="#b88a55"/>
          ${donkey(175, 268, 1)}${dog(105, 268, 0.9)}${cat(55, 268, 0.8)}`, { seed: 107 }),
      },
      {
        en: 'Donkey stood by the window. Dog climbed on Donkey, Cat climbed on Dog, and Rooster sat on top of Cat. Then they all sang as loud as they could!',
        zh: '驢子站在窗戶旁邊。狗爬到驢子背上，貓爬到狗背上，公雞站在貓的頭上。然後他們用最大的聲音一起唱歌！',
        art: scene(`
          ${tree(35, 255, 1.4)}${tree(380, 255, 1.2)}
          ${ground(250)}
          <rect x="250" y="110" width="140" height="150" fill="#f0dcc0"/><rect x="275" y="140" width="90" height="70" rx="3" fill="${C.window}"/>
          ${eRobber(290, 210, 0.45, { arms: 'up' })}${eRobber(340, 210, 0.45, { flip: true, arms: 'up' })}
          ${eStack(170, 268)}
          ${eNotes([[70, 70, -12], [105, 70, 8], [260, 70, 10]])}`, { seed: 108 }),
      },
      {
        en: '"Hee-haw! Woof! Meow! Cock-a-doodle-doo!" What a noise! The robbers jumped up and ran out of the house and far away. They never came back.',
        zh: '「嘿呵！汪！喵！喔喔喔！」好吵的聲音！強盜們跳了起來，跑出屋子，跑得遠遠的。他們再也沒有回來。',
        art: scene(`
          ${tree(40, 255, 1.6)}${tree(120, 250, 1.1)}${tree(370, 255, 1.5)}
          ${ground(248)}
          ${eRobber(150, 270, 1, { flip: true, arms: 'up' })}${eRobber(230, 270, 1, { flip: true, arms: 'up' })}
          ${house(340, 255, 0.9)}`, { seed: 109 }),
      },
      {
        en: 'The four friends went in and ate a big dinner. Then each one found a cosy place to sleep. They never went to Bremen. They loved their new home. Good night.',
        zh: '四個朋友走進屋子，吃了一頓豐盛的晚餐。然後每個人都找到一個舒服的地方睡覺。他們再也沒去不來梅了。他們愛上了新家。晚安。',
        art: scene(`
          ${eRoom(300)}
          ${donkey(80, 268, 0.9, { eyes: 'closed' })}${dog(175, 268, 0.9, { eyes: 'closed' })}${cat(255, 268, 0.9, { eyes: 'closed' })}
          <rect x="300" y="190" width="90" height="6" fill="#9a6b3f"/>${rooster(350, 190, 0.9, { eyes: 'closed' })}`, { seed: 110, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'elves-and-shoemaker',
    title: 'The Elves and the Shoemaker',
    zhTitle: '小精靈與鞋匠',
    category: 'grimm',
    minutes: 5,
    cover: scene(`
      ${eRoom(310)}
      ${eTable(190, 262, 1.8)}${shoe(165, 193, 1.6)}${shoe(200, 193, 1.6, '#7c8fd1')}
      ${eElf(110, 262, 0.7)}${eElf(280, 262, 0.7, { flip: true, top: '#c4688a' })}`, { seed: 121, sky: 'indoor' }),
    pages: [
      {
        en: 'A kind shoemaker and his wife were very poor. One evening, the shoemaker had leather for only one pair of shoes.',
        zh: '有一位善良的鞋匠和他的太太，生活很貧窮。有一天傍晚，鞋匠只剩下做一雙鞋的皮革。',
        art: scene(`
          ${eRoom(300)}
          ${eTable(200, 262, 1.5)}
          <rect x="175" y="198" width="50" height="6" rx="2" fill="#a0693a"/>
          ${eShoemaker(90, 268, 1.2)}${eWife(320, 268, 1.2, { flip: true })}`, { seed: 122, sky: 'indoor' }),
      },
      {
        en: 'He cut the leather and left it on his table. "I will finish the shoes in the morning," he said. Then he went to bed.',
        zh: '他把皮革裁好，放在桌子上。「我明天早上再把鞋子做完，」他說。然後他就去睡覺了。',
        art: scene(`
          ${eRoom(300)}
          ${eTable(120, 262, 1.5)}<rect x="95" y="198" width="50" height="6" rx="2" fill="#a0693a"/>
          ${bed(290, 262, 1.5, '#7c8fd1')}`, { seed: 123, sky: 'indoor' }),
      },
      {
        en: 'In the morning, a pair of beautiful shoes sat on the table. Every stitch was perfect. "Who made these?" asked the shoemaker.',
        zh: '早上，桌上放著一雙漂亮的鞋子。每一針都縫得好完美。「這是誰做的呢？」鞋匠問。',
        art: scene(`
          ${eRoom(300, true)}
          ${eTable(230, 262, 1.6)}${shoe(205, 203, 1.8)}${shoe(250, 203, 1.8)}
          ${eShoemaker(110, 268, 1.2, { arms: 'up' })}`, { seed: 124, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'That day, a kind man bought the shoes and paid well. Now the shoemaker could buy leather for two pairs of shoes.',
        zh: '那天，一位好心的先生買了這雙鞋，還給了很多錢。現在鞋匠可以買做兩雙鞋的皮革了。',
        art: scene(`
          ${eRoom(300, true)}
          ${eShoemaker(110, 268, 1.2, { arms: 'out' })}
          ${person(250, 268, 1.2, { adult: true, dress: false, hat: 'crown', top: '#7c8fd1', flip: true, arms: 'out' })}
          <circle cx="180" cy="218" r="8" fill="${C.gold}"/>`, { seed: 125, sky: 'indoor' }),
      },
      {
        en: 'Again he cut the leather at night. Again, in the morning, the shoes were finished! This happened day after day, and the shop became busy and happy.',
        zh: '他又在晚上裁好皮革。到了早上，鞋子又做好了！一天又一天都是這樣，鞋店變得忙碌又快樂。',
        art: scene(`
          ${eRoom(300, true)}
          ${eTable(120, 262, 1.5)}${shoe(100, 203, 1.6)}${shoe(140, 203, 1.6, '#7c8fd1')}
          ${eTable(280, 262, 1.5)}${shoe(260, 203, 1.6, '#8fd18f')}${shoe(300, 203, 1.6, '#f2c14e')}${shoe(335, 203, 1.4)}`, { seed: 126, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'One night, the wife said, "Let us stay up and see who is helping us." They hid behind a curtain and waited quietly.',
        zh: '有一天晚上，太太說：「我們別睡，看看是誰在幫我們吧。」他們躲在窗簾後面，安靜地等著。',
        art: scene(`
          ${eRoom(310)}
          ${eTable(120, 262, 1.5)}<rect x="95" y="198" width="50" height="6" rx="2" fill="#a0693a"/>
          <rect x="250" y="40" width="150" height="230" fill="#9a4a5a"/><path d="M250,40 Q290,150 250,270" stroke="#7a3a48" stroke-width="3" fill="none"/>
          ${eShoemaker(290, 268, 1.1, { flip: true })}${eWife(340, 268, 1.1, { flip: true })}`, { seed: 127, sky: 'indoor' }),
      },
      {
        en: 'At midnight, two tiny elves came in. Their clothes were old and torn. They sat on the table and sewed, tap, tap, tap, very fast.',
        zh: '半夜裡，兩個小精靈走了進來。他們的衣服又舊又破。他們坐在桌子上縫呀縫，叮叮叮，動作好快。',
        art: scene(`
          ${eRoom(310)}
          ${eTable(200, 262, 1.8)}
          ${eElf(170, 194, 0.55)}${eElf(240, 194, 0.55, { flip: true, top: '#c4688a' })}
          ${shoe(205, 194, 1.2)}`, { seed: 128, sky: 'indoor' }),
      },
      {
        en: 'In the morning, the wife said, "The elves helped us. Let us thank them." She made tiny coats and hats, and the shoemaker made tiny shoes.',
        zh: '早上，太太說：「是小精靈幫了我們。我們來謝謝他們吧。」她做了小小的外套和帽子，鞋匠做了小小的鞋子。',
        art: scene(`
          ${eRoom(310, true)}
          ${eTable(200, 262, 1.8)}
          <path d="M165,200 l8,-14 l8,14 Z" fill="#c4688a"/><path d="M195,200 l8,-14 l8,14 Z" fill="#5a9a5a"/>${shoe(235, 200, 0.7)}${shoe(250, 200, 0.7, '#7c8fd1')}
          ${eWife(90, 268, 1.2, { arms: 'out' })}
          ${eShoemaker(320, 268, 1.2, { flip: true, arms: 'out' })}`, { seed: 129, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'That night, the elves found the little clothes. They put them on and laughed with joy. Then they danced out of the door and never came back.',
        zh: '那天晚上，小精靈發現了那些小衣服。他們穿上衣服，開心地笑了。然後他們跳著舞走出門去，沒有再回來。',
        art: scene(`
          ${eRoom(310)}
          ${eTable(110, 262, 1.5)}
          ${eElf(220, 262, 0.8, { arms: 'up', top: '#c4688a' })}${eElf(290, 262, 0.8, { arms: 'up', flip: true })}
          <text x="240" y="130" font-size="22" fill="${C.star}" font-family="sans-serif">&#9733;</text><text x="300" y="150" font-size="18" fill="${C.star}" font-family="sans-serif">&#9733;</text>`, { seed: 130, sky: 'indoor' }),
      },
      {
        en: 'The shoemaker and his wife were never poor again. They smiled and snuggled into their warm bed. Good night.',
        zh: '鞋匠和太太再也不窮了。他們笑著，窩進暖暖的被子裡。晚安。',
        art: scene(`
          ${eRoom(300)}
          ${bed(200, 262, 2.0, '#e58fa3')}
          <g transform="translate(195 200) rotate(-90)">${eShoemaker(0, 0, 0.8, { eyes: 'closed' })}</g>
          <g transform="translate(265 200) rotate(-90)">${eWife(0, 0, 0.8, { eyes: 'closed' })}</g>
          <rect x="150" y="199" width="158" height="42" rx="10" fill="#e58fa3"/>`, { seed: 131, sky: 'indoor' }),
      },
    ],
  },
);
