// Stories batch a. Appends to STORIES from stories.js.
STORIES.push(
  {
    id: 'benny-cant-sleep',
    title: "Benny Bear Can't Sleep",
    zhTitle: '小熊班尼睡不著',
    minutes: 4,
    cover: scene(`
      ${ground(240)}${flowers(21)}
      ${house(310, 255, 1.2)}
      ${bear(150, 266, 1.4)}`, { seed: 21 }),
    pages: [
      {
        en: 'It was bedtime, and Benny Bear was in his room. The house was quiet. But Benny was not sleepy at all.',
        zh: '到了睡覺時間，小熊班尼待在他的房間裡。屋子裡好安靜。可是班尼一點也不想睡。',
        art: scene(`
          ${ground(245)}
          ${bed(280, 262, 1.3)}
          ${bear(120, 266, 1.3)}`, { seed: 22 }),
      },
      {
        en: '"I will count sheep," said Benny. One sheep, two sheep, three sheep. But the sheep jumped and played, and Benny was still awake.',
        zh: '「我來數綿羊，」班尼說。一隻綿羊、兩隻綿羊、三隻綿羊。可是綿羊跳來跳去玩耍，班尼還是醒著。',
        art: scene(`
          ${ground(245)}
          ${bear(70, 266, 1.2)}
          ${sheep(170, 266, 1.1)}${sheep(250, 258, 1)}${sheep(325, 252, 0.9)}
          <text x="170" y="214" font-size="18" fill="${C.cream}" text-anchor="middle" font-family="Andika, sans-serif">1</text>
          <text x="250" y="210" font-size="18" fill="${C.cream}" text-anchor="middle" font-family="Andika, sans-serif">2</text>
          <text x="325" y="206" font-size="18" fill="${C.cream}" text-anchor="middle" font-family="Andika, sans-serif">3</text>`, { seed: 23 }),
      },
      {
        en: 'Next, Benny read a book. It was a nice story about a little boat. But Benny wanted to turn one more page, and one more.',
        zh: '接著，班尼看了一本書。那是一個關於小船的好故事。可是班尼還想再翻一頁，再翻一頁。',
        art: scene(`
          ${ground(245)}
          ${bear(140, 266, 1.4)}
          <rect x="222" y="236" width="44" height="28" rx="3" fill="#7c8fd1"/>
          <rect x="226" y="240" width="17" height="20" fill="${C.cream}"/><rect x="245" y="240" width="17" height="20" fill="${C.cream}"/>
          <path d="M229,246 h11 M229,251 h11 M229,256 h11 M248,246 h11 M248,251 h11 M248,256 h11" stroke="${C.hill}" stroke-width="1.5"/>
          ${boat(330, 262, 0.5)}`, { seed: 24 }),
      },
      {
        en: 'Then Benny drank some warm milk. It was sweet and nice. But his eyes were still open, bright as two little stars.',
        zh: '然後班尼喝了一些溫牛奶。牛奶甜甜的，很好喝。可是他的眼睛還是睜得大大的，像兩顆亮亮的小星星。',
        art: scene(`
          ${ground(245)}
          ${bear(110, 266, 1.4)}
          ${teacup(240, 262, 1.2)}
          <path d="M228,214 q-6,-10 0,-18 M242,214 q-6,-10 0,-18 M256,214 q-6,-10 0,-18" stroke="${C.cream}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".5"/>`, { seed: 25 }),
      },
      {
        en: 'Mama Bear came in and sat by his bed. She did not say a word. She began to hum a soft, slow song.',
        zh: '熊媽媽走進來，坐在他的床邊。她一句話也沒說，只是輕輕哼起一首柔柔、慢慢的歌。',
        art: scene(`
          ${ground(245)}
          ${bed(170, 266, 1.3)}
          <g transform="translate(170 266) scale(1.3)"><circle cx="-38" cy="-38" r="14" fill="${C.bear}"/><circle cx="-48" cy="-50" r="5" fill="${C.bear}"/><circle cx="-28" cy="-50" r="5" fill="${C.bear}"/><ellipse cx="-38" cy="-34" rx="7" ry="5" fill="${C.bearLight}"/><ellipse cx="-38" cy="-36" rx="2.5" ry="1.8" fill="${C.ink}"/><circle cx="-44" cy="-41" r="1.8" fill="${C.ink}"/><circle cx="-32" cy="-41" r="1.8" fill="${C.ink}"/></g>
          ${bear(320, 268, 1.4, { flip: true })}
          <text x="258" y="170" font-size="22" fill="${C.cream}" opacity=".8" font-family="sans-serif">♪</text>
          <text x="236" y="146" font-size="18" fill="${C.cream}" opacity=".6" font-family="sans-serif">♫</text>`, { seed: 26 }),
      },
      {
        en: 'Benny listened to the song. His eyes felt heavy, and he gave a big yawn. Soon he was fast asleep. Good night, Benny.',
        zh: '班尼聽著那首歌，眼皮變得好重，打了一個大哈欠。很快他就睡熟了。晚安，班尼。',
        art: scene(`
          ${ground(245)}
          ${bed(170, 266, 1.3)}
          <g transform="translate(170 266) scale(1.3)"><circle cx="-38" cy="-38" r="14" fill="${C.bear}"/><circle cx="-48" cy="-50" r="5" fill="${C.bear}"/><circle cx="-28" cy="-50" r="5" fill="${C.bear}"/><ellipse cx="-38" cy="-34" rx="7" ry="5" fill="${C.bearLight}"/><ellipse cx="-38" cy="-36" rx="2.5" ry="1.8" fill="${C.ink}"/><path d="M-47,-41 q3,3 6,0 M-35,-41 q3,3 6,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
          ${bear(320, 268, 1.4, { flip: true })}
          <text x="150" y="190" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`, { seed: 27 }),
      },
    ],
  },
  {
    id: 'moon-blanket',
    title: "The Moon's Blanket",
    zhTitle: '月亮的毯子',
    minutes: 3,
    cover: scene(`
      ${moonFace(200, 115, 50, { mood: 'awake' })}
      ${cloud(110, 195, 1.5, { face: true })}${cloud(200, 205, 1.5, { face: true })}${cloud(290, 195, 1.5, { face: true })}`, { seed: 31, showMoon: false }),
    pages: [
      {
        en: 'The moon sat high in the night sky. It was a cold night, and the moon began to shiver.',
        zh: '月亮高高掛在夜空中。那晚好冷，月亮開始發抖。',
        art: scene(`
          <path d="M0,250 Q120,215 220,245 T400,235 V300 H0 Z" fill="${C.hill}"/>
          ${tree(60, 262, 0.9)}${tree(340, 258, 1)}
          ${moonFace(200, 120, 55, { mood: 'awake' })}
          <path d="M122,100 l-9,-4 l9,-4 l-9,-4 M278,100 l9,-4 l-9,-4 l9,-4" stroke="${C.cream}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`, { seed: 32, showMoon: false }),
      },
      {
        en: '"Brr, I am so cold," said the moon. A little cloud heard it. "Do not worry," said Cloud. "I will help you."',
        zh: '「呼，我好冷，」月亮說。一朵小雲聽見了。「別擔心，」小雲說，「我來幫你。」',
        art: scene(`
          ${moonFace(250, 100, 48, { mood: 'awake' })}
          ${cloud(110, 190, 1.3, { face: true, eyes: 'open' })}`, { seed: 33, showMoon: false }),
      },
      {
        en: 'Little Cloud called her friends. They came floating, one by one, from all over the sky.',
        zh: '小雲呼叫她的朋友。他們一朵接著一朵，從天空各處飄了過來。',
        art: scene(`
          ${moonFace(270, 95, 42, { mood: 'awake' })}
          ${cloud(60, 130, 0.9, { face: true })}${cloud(130, 215, 1.1, { face: true, eyes: 'open' })}
          ${cloud(40, 235, 0.8, { face: true })}${cloud(210, 255, 0.9, { face: true })}${cloud(350, 230, 1, { face: true })}`, { seed: 34, showMoon: false }),
      },
      {
        en: 'The clouds held close together. They made a soft, fluffy blanket and wrapped it around the moon.',
        zh: '雲朵們緊緊靠在一起。他們織成一條柔軟蓬鬆的毯子，把月亮包了起來。',
        art: scene(`
          ${moonFace(200, 100, 50, { mood: 'awake' })}
          ${cloud(110, 185, 1.4, { face: true })}${cloud(290, 185, 1.4, { face: true })}${cloud(200, 215, 1.4, { face: true })}`, { seed: 35, showMoon: false }),
      },
      {
        en: '"Ahh," sighed the moon. "I am warm now. Thank you, dear clouds."',
        zh: '「啊，」月亮嘆了口氣。「我現在好暖和。謝謝你們，親愛的雲朵。」',
        art: scene(`
          ${moonFace(200, 105, 50, { mood: 'awake' })}
          ${cloud(120, 190, 1.5)}${cloud(280, 190, 1.5)}${cloud(200, 195, 1.6, { face: true })}
          ${cloud(62, 235, 1.3, { face: true })}${cloud(338, 235, 1.3, { face: true })}`, { seed: 36, showMoon: false }),
      },
      {
        en: 'The moon yawned and closed its eyes. Under the soft blanket, it fell asleep. Good night, moon. Good night, clouds.',
        zh: '月亮打了個哈欠，閉上眼睛。在柔軟的毯子下，它睡著了。晚安，月亮。晚安，雲朵。',
        art: scene(`
          ${moonFace(200, 120, 50, { mood: 'sleepy' })}
          ${cloud(110, 200, 1.5, { face: true })}${cloud(290, 200, 1.5, { face: true })}${cloud(200, 200, 1.6)}
          ${cloud(55, 255, 1.2, { face: true })}${cloud(345, 255, 1.2, { face: true })}
          <text x="262" y="68" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`, { seed: 37, showMoon: false }),
      },
    ],
  },
  {
    id: 'tilly-slow-walk',
    title: "Tilly Turtle's Slow Walk",
    zhTitle: '烏龜蒂莉的慢慢走',
    minutes: 4,
    cover: scene(`
      ${ground(240)}${fireflies(41, 6, [50, 100, 350, 190])}
      ${flower(70, 262, C.pink, 1.4)}${flower(330, 262, '#cfe8ff', 1.4)}
      ${turtle(200, 264, 1.7)}`, { seed: 41 }),
    pages: [
      {
        en: 'The sun went down. "Hurry, hurry!" said Bunny. "It is getting dark!" All the animals ran home fast.',
        zh: '太陽下山了。「快點，快點！」兔子說。「天快黑了！」所有的動物都飛快地跑回家。',
        art: scene(`
          ${ground(245)}
          ${house(60, 252, 0.9)}
          ${bunny(170, 266, 1.1, { flip: true })}
          ${turtle(310, 266, 1.3, { flip: true })}`, { seed: 42 }),
      },
      {
        en: 'But Tilly Turtle was slow. Soon she was all alone. "That is okay," said Tilly. "I will go step by step."',
        zh: '可是烏龜蒂莉走得很慢。不久，只剩下她一個人。「沒關係，」蒂莉說，「我一步一步走。」',
        art: scene(`
          ${ground(245)}${flowers(43)}
          ${house(55, 250, 0.7)}
          ${turtle(230, 268, 1.5, { flip: true })}`, { seed: 43 }),
      },
      {
        en: 'Then Tilly saw something glowing. Tiny fireflies danced all around her. She stopped to watch them.',
        zh: '接著蒂莉看見有東西在發光。小小的螢火蟲在她身邊飛舞。她停下來看著牠們。',
        art: scene(`
          ${ground(245)}
          ${fireflies(44, 9, [30, 110, 370, 235])}
          ${turtle(210, 268, 1.5, { flip: true })}`, { seed: 44 }),
      },
      {
        en: 'On the path, little flowers were closing for the night. But they still smelled sweet. Tilly smiled.',
        zh: '小路旁，小花朵正在準備闔上入睡。可是它們聞起來還是香香的。蒂莉笑了。',
        art: scene(`
          ${ground(245)}
          ${flower(60, 262, C.pink, 1.4)}${flower(115, 270, '#cfe8ff', 1.6)}${flower(330, 262, C.pink, 1.5)}
          ${turtle(230, 268, 1.5, { flip: true })}
          ${firefly(180, 150, 1)}`, { seed: 45 }),
      },
      {
        en: 'Tilly looked up. The sky was full of bright stars. "If I ran, I would not see this," she said.',
        zh: '蒂莉抬頭看。天空滿滿都是亮晶晶的星星。「如果我用跑的，就看不到這些了，」她說。',
        art: scene(`
          <polygon transform="translate(110 70)" points="${starPoints(9, 4)}" fill="${C.star}"/>
          <polygon transform="translate(220 40)" points="${starPoints(7, 3)}" fill="${C.star}"/>
          <polygon transform="translate(60 140)" points="${starPoints(7, 3)}" fill="${C.star}"/>
          <polygon transform="translate(250 125)" points="${starPoints(10, 4.5)}" fill="${C.star}"/>
          ${ground(245)}
          ${turtle(180, 268, 1.6)}`, { seed: 46 }),
      },
      {
        en: 'At last Tilly got home. She gave a big yawn and went to bed. Slow is okay. Good night, Tilly.',
        zh: '蒂莉終於到家了。她打了個大哈欠就上床睡覺。慢慢來也沒關係。晚安，蒂莉。',
        art: scene(`
          ${ground(245)}
          ${house(310, 255, 1.4)}
          ${turtle(190, 268, 1.5, { eyes: 'closed' })}
          ${firefly(110, 190, 1)}${firefly(250, 130, 0.8)}
          <text x="170" y="205" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`, { seed: 47 }),
      },
    ],
  },
  {
    id: 'milo-cheese-moon',
    title: 'Milo and the Cheese Moon',
    zhTitle: '小老鼠米羅和起司月亮',
    minutes: 4,
    cover: scene(`
      ${ground(245)}
      ${moonFace(260, 90, 45, { mood: 'awake' })}
      ${mouse(140, 266, 1.8)}`, { seed: 51, showMoon: false }),
    pages: [
      {
        en: 'Milo was a little mouse. One night, he saw the big round moon. "That is a ball of cheese!" he said.',
        zh: '米羅是一隻小老鼠。有一天晚上，他看見又大又圓的月亮。「那是一顆起司球！」他說。',
        art: scene(`
          ${ground(245)}
          ${moonFace(250, 90, 48, { mood: 'awake' })}
          ${mouse(130, 266, 1.6)}`, { seed: 52, showMoon: false }),
      },
      {
        en: 'Milo was hungry. "I want a bite," he said. So he began to climb a tall tree, up and up.',
        zh: '米羅肚子餓了。「我想咬一口，」他說。於是他開始爬一棵高高的樹，一直往上爬。',
        art: scene(`
          ${tree(70, 300, 2.6)}
          ${branch(70, 215, 160)}
          ${mouse(190, 216, 1.3)}
          ${moonFace(310, 80, 40, { mood: 'awake' })}`, { seed: 53, showMoon: false }),
      },
      {
        en: 'At the top, Milo stretched out his paws. But the moon was still far away. "Oh no," he said. "I can not reach it."',
        zh: '到了樹頂，米羅伸長了小爪子。可是月亮還是離得好遠。「糟了，」他說，「我搆不到。」',
        art: scene(`
          ${tree(60, 300, 2.6)}
          ${branch(60, 150, 200)}
          ${mouse(230, 151, 1.3)}
          <path d="M252,118 Q285,95 305,80" stroke="${C.cream}" stroke-width="2.5" fill="none" stroke-dasharray="3 7" stroke-linecap="round" opacity=".5"/>
          ${moonFace(335, 60, 36, { mood: 'awake' })}`, { seed: 54, showMoon: false }),
      },
      {
        en: 'Owl came by. "Hoo hoo, little Milo," said Owl. "The moon is not cheese. It is made of rock, and it is very far away."',
        zh: '貓頭鷹飛了過來。「呼呼，小米羅，」貓頭鷹說，「月亮不是起司。它是石頭做的，而且離我們非常遠。」',
        art: scene(`
          ${tree(50, 300, 2.6)}
          ${branch(50, 150, 200)}
          ${owl(120, 147, 1.3)}
          ${mouse(232, 151, 1.3, { flip: true })}
          ${moonFace(335, 70, 38, { mood: 'awake' })}`, { seed: 55, showMoon: false }),
      },
      {
        en: '"Go home and sleep," said Owl. "You can dream of cheese instead." So Milo walked home with a big yawn.',
        zh: '「回家睡覺吧，」貓頭鷹說，「你可以改成夢見起司。」於是米羅打著大哈欠走回家。',
        art: scene(`
          ${ground(245)}
          <path d="M255,266 Q290,226 330,266 Z" fill="#17283d"/>
          <ellipse cx="292" cy="264" rx="18" ry="12" fill="#0c1624"/>
          ${mouse(190, 266, 1.4)}
          ${moonFace(110, 85, 40, { mood: 'sleepy' })}`, { seed: 56, showMoon: false }),
      },
      {
        en: 'That night, Milo dreamed of a big round moon made of cheese. He ate and ate. Good night, Milo.',
        zh: '那天晚上，米羅夢見一個用起司做成的又大又圓的月亮。他吃了又吃。晚安，米羅。',
        art: scene(`
          ${ground(245)}
          ${moonFace(110, 80, 38, { mood: 'sleepy' })}
          ${mouse(190, 268, 1.5, { eyes: 'closed' })}
          <circle cx="232" cy="212" r="4" fill="${C.cream}" opacity=".6"/><circle cx="250" cy="190" r="6" fill="${C.cream}" opacity=".6"/>
          <polygon points="262,172 345,140 345,176" fill="#ffd95a"/>
          <polygon points="262,172 345,176 345,186 262,186" fill="#f0b73a"/>
          <circle cx="310" cy="156" r="5" fill="#f0b73a"/><circle cx="330" cy="166" r="4" fill="#f0b73a"/><circle cx="290" cy="180" r="3" fill="#c98f22"/>`, { seed: 57, showMoon: false }),
      },
    ],
  },
  {
    id: 'pip-night-garden',
    title: "Pip's Night Garden",
    zhTitle: '小兔皮普的夜晚花園',
    minutes: 4,
    cover: scene(`
      ${ground(240)}${flowers(61)}
      ${bunny(150, 264, 1.6)}
      ${flower(270, 262, C.pink, 2)}`, { seed: 61 }),
    pages: [
      {
        en: 'Pip the bunny found a tiny seed under a tree. "I wonder what you will be," he said.',
        zh: '小兔皮普在樹下找到一顆小小的種子。「我在想你會變成什麼呢，」他說。',
        art: scene(`
          ${tree(350, 258, 1.2)}
          ${ground(245)}
          ${bunny(150, 266, 1.5)}
          <circle cx="238" cy="262" r="14" fill="${C.star}" opacity=".2"/>
          <ellipse cx="238" cy="262" rx="6" ry="4" fill="#b98330"/>`, { seed: 62 }),
      },
      {
        en: 'Pip dug a small hole. He put the seed inside and covered it with soil.',
        zh: '皮普挖了一個小洞。他把種子放進去，再蓋上泥土。',
        art: scene(`
          ${ground(245)}
          ${bunny(120, 266, 1.4)}
          <path d="M200,268 Q232,240 264,268 Z" fill="#5a4030"/>
          <path d="M214,262 q4,-3 8,0 M238,258 q4,-3 8,0" stroke="#7a5a42" stroke-width="2" fill="none" stroke-linecap="round"/>`, { seed: 63 }),
      },
      {
        en: 'Every night, Pip watered the seed. "Grow, little seed," he whispered. "Grow big and strong."',
        zh: '每天晚上，皮普都幫種子澆水。「長大吧，小種子，」他輕聲說，「長得又大又壯。」',
        art: scene(`
          ${ground(245)}
          ${bunny(100, 266, 1.4)}
          <rect x="152" y="222" width="30" height="22" rx="4" fill="#7c8fd1"/>
          <path d="M182,230 L204,214" stroke="#7c8fd1" stroke-width="5" stroke-linecap="round"/>
          <path d="M152,226 q-12,-6 -4,-14 q4,-2 6,2" stroke="#7c8fd1" stroke-width="3" fill="none"/>
          <ellipse cx="212" cy="226" rx="2" ry="3.5" fill="#8fd3ff"/><ellipse cx="218" cy="238" rx="2" ry="3.5" fill="#8fd3ff"/><ellipse cx="224" cy="250" rx="2" ry="3.5" fill="#8fd3ff"/>
          <path d="M200,268 Q232,240 264,268 Z" fill="#5a4030"/>`, { seed: 64 }),
      },
      {
        en: 'One night, a tiny green sprout came up. Pip smiled a big smile. "You are here!" he said.',
        zh: '有一天晚上，一棵小小的綠芽冒了出來。皮普開心地笑了。「你來了！」他說。',
        art: scene(`
          ${ground(245)}
          ${bunny(120, 266, 1.4)}
          <path d="M200,268 Q232,240 264,268 Z" fill="#5a4030"/>
          <path d="M232,254 v-26" stroke="${C.turtle}" stroke-width="3" stroke-linecap="round"/>
          <ellipse cx="224" cy="232" rx="9" ry="4" fill="${C.turtle}" transform="rotate(-30 224 232)"/>
          <ellipse cx="241" cy="230" rx="9" ry="4" fill="${C.turtle}" transform="rotate(30 241 230)"/>`, { seed: 65 }),
      },
      {
        en: 'The sprout grew taller and taller. Then, one night under the bright moon, it opened into a beautiful flower.',
        zh: '綠芽越長越高。然後，有一天晚上，在明亮的月亮下，它綻放成一朵美麗的花。',
        art: scene(`
          ${moonFace(290, 80, 50, { mood: 'awake' })}
          ${ground(245)}
          ${bunny(110, 268, 1.4)}
          ${flower(230, 268, C.pink, 2.4)}`, { seed: 66, showMoon: false }),
      },
      {
        en: 'The flower smelled sweet, and the moon smiled down. Pip closed his sleepy eyes. Good night, Pip. Good night, little flower.',
        zh: '花朵聞起來香香的，月亮在天上微笑。皮普閉上了想睡的眼睛。晚安，皮普。晚安，小花。',
        art: scene(`
          ${moonFace(290, 80, 45, { mood: 'sleepy' })}
          ${ground(245)}
          ${bunny(120, 268, 1.4, { eyes: 'closed' })}
          ${flower(230, 268, C.pink, 2.2)}
          <text x="160" y="182" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`, { seed: 67, showMoon: false }),
      },
    ],
  },
);
