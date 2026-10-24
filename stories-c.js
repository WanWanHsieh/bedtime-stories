// Stories batch c. Appends to STORIES from stories.js.
STORIES.push(
  {
    id: 'owl-night-job',
    title: "Owl's Night Job",
    zhTitle: '貓頭鷹的夜間工作',
    minutes: 3,
    cover: scene(`
      ${tree(330, 300, 2.4)}
      ${branch(220, 150, 130)}
      ${owl(290, 150, 1.5)}
      ${ground(255)}
      ${bear(90, 276, 0.7, { eyes: 'closed' })}`, { seed: 21 }),
    pages: [
      {
        en: 'The sun went down, and the forest was quiet. One by one, the animals went to bed.',
        zh: '太陽下山了，森林變得好安靜。動物們一個一個去睡覺了。',
        art: scene(`
          ${tree(40, 250, 1.2)}${tree(370, 250, 1.1)}
          ${ground(235)}
          ${bear(100, 262, 0.7, { eyes: 'closed' })}
          ${bunny(200, 262, 0.8, { eyes: 'closed' })}
          ${fox(300, 262, 0.9, { pose: 'sleep', eyes: 'closed' })}`, { seed: 22 }),
      },
      {
        en: 'Owl woke up. "It is time for my night job," she said. She opened her big round eyes.',
        zh: '貓頭鷹醒來了。「該做我的夜間工作了，」她說。她睜開又大又圓的眼睛。',
        art: scene(`
          ${tree(280, 300, 2.6)}
          ${branch(180, 140, 140)}
          ${owl(270, 140, 1.8)}
          ${ground(265)}`, { seed: 23 }),
      },
      {
        en: 'Owl flew over the forest. She looked down at the sleeping bear. "Good night, Bear," she whispered.',
        zh: '貓頭鷹飛過森林。她往下看著正在睡覺的熊。「晚安，熊，」她輕聲說。',
        art: scene(`
          ${owl(110, 110, 1.2)}
          ${tree(360, 250, 1.3)}
          ${ground(245)}
          ${bear(250, 272, 1.1, { eyes: 'closed' })}`, { seed: 24 }),
      },
      {
        en: 'Next, Owl said good night to Bunny and to Fox. They did not wake up. They were fast asleep.',
        zh: '接著，貓頭鷹跟兔子和狐狸說晚安。他們都沒有醒來，已經睡得很熟了。',
        art: scene(`
          ${owl(200, 100, 1.1)}
          ${tree(35, 250, 1.1)}${tree(375, 250, 1.1)}
          ${ground(245)}
          ${bunny(120, 272, 1.1, { eyes: 'closed' })}
          ${fox(290, 272, 1.2, { pose: 'sleep', eyes: 'closed' })}`, { seed: 25 }),
      },
      {
        en: 'Then Owl sat on her branch. She watched the moon and the stars. The forest was safe and calm.',
        zh: '然後貓頭鷹坐在她的樹枝上。她看著月亮和星星。森林安全又平靜。',
        art: scene(`
          ${tree(300, 300, 2.6)}
          ${branch(190, 150, 130)}
          ${owl(270, 150, 1.6)}
          ${ground(262)}`, { seed: 26 }),
      },
      {
        en: 'Owl smiled. "Good night, forest," she said softly. "Sleep well, my friends."',
        zh: '貓頭鷹笑了。「晚安，森林，」她輕輕地說。「我的朋友們，好好睡吧。」',
        art: scene(`
          ${tree(40, 250, 1.2)}${tree(370, 250, 1.2)}
          ${ground(235)}
          ${bear(90, 268, 0.6, { eyes: 'closed' })}
          ${bunny(160, 268, 0.7, { eyes: 'closed' })}
          ${fox(310, 268, 0.8, { pose: 'sleep', eyes: 'closed' })}
          ${branch(150, 130, 110)}
          ${owl(235, 130, 1.3)}`, { seed: 27 }),
      },
    ],
  },
  {
    id: 'sleepy-cloud',
    title: 'The Sleepy Cloud',
    zhTitle: '想睡覺的小雲朵',
    minutes: 3,
    cover: scene(`
      <path d="M0,240 Q120,160 230,205 T400,200 V300 H0 Z" fill="${C.hill}"/>
      ${cloud(240, 130, 1.8, { face: true })}
      ${flower(90, 262, '#f7c6d9', 1.2)}${flower(130, 270, '#cfe8ff', 1)}`, { seed: 31 }),
    pages: [
      {
        en: 'A little cloud floated in the sky. She was soft and white. She smiled at the moon.',
        zh: '一朵小雲在天空中飄呀飄。她又軟又白。她對著月亮微笑。',
        art: scene(`
          ${cloud(190, 130, 2, { face: true, eyes: 'open' })}
          ${ground(250)}`, { seed: 32 }),
      },
      {
        en: 'She floated over the town and the river. She saw the houses and the boats below.',
        zh: '她飄過小鎮和河流。她看見下面的房子和小船。',
        art: scene(`
          ${cloud(110, 80, 1.3, { face: true, eyes: 'open' })}
          ${ground(235)}
          ${house(90, 262, 0.9)}${house(320, 262, 1)}
          <path d="M150,300 Q200,255 250,300 Z" fill="${C.sea}"/>
          ${boat(200, 292, 0.4)}`, { seed: 33 }),
      },
      {
        en: 'Soon the little cloud felt tired. "I am so sleepy," she said. Her eyes began to close.',
        zh: '不久，小雲覺得累了。「我好想睡覺，」她說。她的眼睛慢慢閉起來。',
        art: scene(`
          ${cloud(200, 140, 2.2, { face: true, eyes: 'closed' })}
          <text x="275" y="90" font-size="20" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>
          ${ground(255)}`, { seed: 34 }),
      },
      {
        en: 'Below her, the flowers looked dry. The cloud gave them a tiny bit of rain. Drip, drip, drip.',
        zh: '她的下面，花兒看起來好乾。小雲給了它們一點點雨。滴答，滴答，滴答。',
        art: scene(`
          ${cloud(200, 90, 1.7, { face: true, eyes: 'closed' })}
          <path d="M165,125 v22 M185,130 v22 M205,125 v22 M225,130 v22 M245,125 v22 M175,160 v18 M215,162 v18 M235,160 v18" stroke="#8fd3ff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
          ${ground(245)}
          ${flower(120, 270, '#f7c6d9', 1.4)}${flower(180, 275, '#cfe8ff', 1.3)}${flower(250, 272, '#f7c6d9', 1.4)}${flower(310, 268, '#cfe8ff', 1.2)}`, { seed: 35 }),
      },
      {
        en: 'The flowers smiled and drank the rain. "Thank you, little cloud," they said softly.',
        zh: '花兒笑了，喝著雨水。「謝謝你，小雲，」它們輕輕地說。',
        art: scene(`
          ${cloud(110, 80, 1.1, { face: true, eyes: 'closed' })}
          ${ground(240)}
          ${flower(80, 272, '#f7c6d9', 1.9)}${flower(160, 280, '#cfe8ff', 2)}${flower(240, 274, '#f7c6d9', 1.9)}${flower(320, 280, '#cfe8ff', 1.7)}`, { seed: 36 }),
      },
      {
        en: 'The cloud floated to the top of a hill. She lay down and closed her eyes. Good night, little cloud.',
        zh: '小雲飄到山丘頂上。她躺了下來，閉上眼睛。晚安，小雲。',
        art: scene(`
          <path d="M0,300 Q200,170 400,300 Z" fill="${C.hill}"/>
          ${cloud(200, 224, 1.6, { face: true, eyes: 'closed' })}
          <text x="262" y="170" font-size="18" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`, { seed: 37 }),
      },
    ],
  },
  {
    id: 'bear-honey-dream',
    title: "Bear's Honey Dream",
    zhTitle: '小熊的蜂蜜夢',
    minutes: 4,
    cover: scene(`
      ${ground(245)}
      ${bear(150, 270, 1.3)}
      ${honeyPot(280, 270, 1.8)}`, { seed: 41 }),
    pages: [
      {
        en: 'Bear did not eat much dinner. When he went to bed, his tummy said, "Grumble, grumble."',
        zh: '小熊晚餐沒有吃很多。他上床的時候，肚子說：「咕嚕，咕嚕。」',
        art: scene(`
          <rect y="235" width="400" height="65" fill="#3a2f45"/>
          ${bed(260, 262, 1.2)}
          ${bear(110, 272, 1.2)}
          <text x="175" y="170" font-size="16" fill="${C.cream}" font-family="Andika, sans-serif" opacity=".85">grumble...</text>`, { seed: 42 }),
      },
      {
        en: 'Bear lay down and closed his eyes. Soon he was fast asleep.',
        zh: '小熊躺下來，閉上眼睛。不久他就睡著了。',
        art: scene(`
          <rect y="235" width="400" height="65" fill="#3a2f45"/>
          ${bear(156, 262, 0.9, { eyes: 'closed' })}
          ${bed(200, 262, 1.5)}
          <text x="290" y="150" font-size="20" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`, { seed: 43 }),
      },
      {
        en: 'Then Bear began to dream. In his dream, there was a river of sweet, golden honey.',
        zh: '然後小熊開始作夢。在夢裡，有一條甜甜的金色蜂蜜河。',
        art: scene(`
          <circle cx="230" cy="215" r="6" fill="${C.cream}" opacity=".5"/>
          <circle cx="205" cy="240" r="9" fill="${C.cream}" opacity=".5"/>
          <ellipse cx="240" cy="110" rx="120" ry="80" fill="${C.cream}" opacity=".18"/>
          <path d="M150,125 Q190,80 230,115 T330,105" stroke="#d9a441" stroke-width="22" fill="none" stroke-linecap="round"/>
          <path d="M155,125 Q190,85 230,118 T325,108" stroke="${C.star}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
          ${bed(110, 275, 1.1)}`, { seed: 44, showMoon: false }),
      },
      {
        en: 'Bear sat by the river and ate and ate. "Yum, yum," he said. "This is the best dream ever."',
        zh: '小熊坐在河邊，吃了又吃。「好好吃，好好吃，」他說。「這是最棒的夢。」',
        art: scene(`
          <rect width="400" height="300" fill="#f4b94a" opacity=".12"/>
          ${ground(235, '#3d5a4a')}
          <path d="M0,265 Q100,245 200,262 T400,255 V300 H0 Z" fill="#d9a441"/>
          <path d="M20,275 Q110,258 200,272 T380,266" stroke="${C.star}" stroke-width="5" fill="none" opacity=".6"/>
          ${bear(120, 258, 1.3)}
          ${honeyPot(250, 252, 1.4)}`, { seed: 45 }),
      },
      {
        en: 'In the morning, Bear woke up. He smelled something sweet. Mama had made honey toast!',
        zh: '早上，小熊醒了。他聞到一股甜甜的味道。媽媽做了蜂蜜吐司！',
        art: scene(`
          <rect width="400" height="300" fill="#f3c98b" opacity=".92"/>
          <circle cx="60" cy="55" r="26" fill="#ffe28a"/>
          <rect y="235" width="400" height="65" fill="#c9966a"/>
          <rect x="215" y="195" width="130" height="14" rx="4" fill="#8a6244"/><rect x="225" y="209" width="10" height="45" fill="#8a6244"/><rect x="325" y="209" width="10" height="45" fill="#8a6244"/>
          <rect x="250" y="180" width="44" height="16" rx="4" fill="#e8b66a"/><rect x="254" y="184" width="36" height="6" rx="3" fill="#d9a441"/>
          ${honeyPot(318, 195, 0.8)}
          ${bear(70, 265, 1.2)}
          ${bear(185, 262, 1.4, { flip: true })}`, { seed: 46, showMoon: false }),
      },
      {
        en: 'That night, Bear had a little snack and lay in his warm bed with a happy tummy. "Good night, Mama," he said. Soon he was asleep.',
        zh: '那天晚上，小熊吃了一點點心，帶著開心的肚子躺在暖暖的床上。「晚安，媽媽，」他說。不久他就睡著了。',
        art: scene(`
          <rect y="235" width="400" height="65" fill="#3a2f45"/>
          ${bear(156, 262, 0.9, { eyes: 'closed' })}
          ${bed(200, 262, 1.5)}
          ${honeyPot(330, 262, 0.9)}
          <text x="290" y="150" font-size="20" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`, { seed: 47 }),
      },
    ],
  },
  {
    id: 'first-snow',
    title: 'The First Snow',
    zhTitle: '第一場雪',
    minutes: 4,
    cover: scene(`
      ${snow(51, 45)}
      ${ground(240, '#dfe7f5')}
      ${snowman(200, 270, 1.3)}
      ${bunny(110, 272, 0.9)}
      ${fox(310, 272, 1, { flip: true })}`, { seed: 51 }),
    pages: [
      {
        en: 'One evening, Bunny looked out of the window. Snow was falling softly. It was the first snow!',
        zh: '一天傍晚，兔子看向窗外。雪輕輕地落下來。是第一場雪！',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${house(130, 268, 1.5)}
          ${bunny(280, 276, 1.1, { flip: true })}
          ${snow(52, 50)}`, { seed: 52 }),
      },
      {
        en: 'Bunny ran outside. Luna the fox was there too. "Look at the snow!" said Luna. They both laughed.',
        zh: '兔子跑到外面。狐狸露娜也在那裡。「你看，下雪了！」露娜說。他們兩個都笑了。',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${bunny(130, 275, 1.2)}
          ${fox(280, 275, 1.2, { flip: true })}
          ${snow(53, 55)}`, { seed: 53 }),
      },
      {
        en: 'They rolled big balls of snow. One ball was for the body. One ball was for the head.',
        zh: '他們滾了好大的雪球。一個雪球是身體。一個雪球是頭。',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          <circle cx="215" cy="248" r="28" fill="#f4f7ff"/>
          <circle cx="300" cy="262" r="16" fill="#f4f7ff"/>
          ${bunny(120, 275, 1.1)}
          ${fox(335, 280, 0.9, { flip: true })}
          ${snow(54, 40)}`, { seed: 54 }),
      },
      {
        en: 'Then they made a snowman. He had a red scarf and a long orange nose. He looked very happy.',
        zh: '然後他們做了一個雪人。他有一條紅圍巾和一個長長的橘色鼻子。他看起來好開心。',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${snowman(200, 275, 1.6)}
          ${bunny(95, 275, 1.1)}
          ${fox(315, 275, 1.2, { flip: true })}
          ${snow(55, 40)}`, { seed: 55 }),
      },
      {
        en: 'Soon their noses were cold. "Let us go home," said Luna. "Good night, Bunny." "Good night, Luna."',
        zh: '不久，他們的鼻子都冷了。「我們回家吧，」露娜說。「晚安，兔子。」「晚安，露娜。」',
        art: scene(`
          ${ground(245, '#dfe7f5')}
          ${house(310, 268, 1.2)}
          ${snowman(45, 270, 1)}
          ${bunny(225, 275, 1)}
          ${fox(135, 275, 1)}
          ${snow(56, 40)}`, { seed: 56 }),
      },
      {
        en: 'Bunny lay in his warm bed. He watched the snow fall outside. "Good night, snowman," he whispered, and fell asleep.',
        zh: '兔子躺在他暖暖的床上。他看著外面的雪落下來。「晚安，雪人，」他輕聲說，然後就睡著了。',
        art: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="300" fill="#5a4a6e"/>
          <rect y="240" width="400" height="60" fill="#3a2f45"/>
          <rect x="250" y="50" width="100" height="100" rx="6" fill="${C.sky}" stroke="#8a6244" stroke-width="6"/>
          <g fill="#fff" opacity=".85"><circle cx="268" cy="70" r="2"/><circle cx="290" cy="95" r="2.5"/><circle cx="270" cy="120" r="2"/><circle cx="320" cy="75" r="2"/><circle cx="335" cy="110" r="2.5"/><circle cx="310" cy="130" r="2"/></g>
          ${snowman(320, 142, 0.28)}
          <path d="M300,50 v100 M250,100 h100" stroke="#8a6244" stroke-width="4"/>
          ${bunny(105, 264, 0.9, { eyes: 'closed' })}
          ${bed(150, 264, 1.5, '#7c8fd1')}
          </svg>`,
      },
    ],
  },
  {
    id: 'five-little-stars',
    title: 'Five Little Stars',
    zhTitle: '五顆小星星',
    minutes: 4,
    cover: scene(`
      ${starKid(60, 110, 0.8)}${starKid(130, 70, 0.8)}${starKid(200, 110, 0.8)}${starKid(270, 70, 0.8)}${starKid(340, 140, 0.8)}
      ${ground(250)}`, { seed: 61 }),
    pages: [
      {
        en: 'Five little stars shone in the sky. They twinkled and played all night.',
        zh: '五顆小星星在天空中閃耀。他們整晚閃呀閃，玩呀玩。',
        art: scene(`
          ${starKid(55, 110, 0.8)}${starKid(130, 150, 0.8)}${starKid(205, 105, 0.8)}${starKid(280, 150, 0.8)}${starKid(350, 110, 0.8)}
          ${ground(255)}`, { seed: 62 }),
      },
      {
        en: 'One star yawned. "I am sleepy," she said. She closed her eyes and went to sleep. Now there were four little stars.',
        zh: '一顆星星打了個呵欠。「我好想睡覺，」她說。她閉上眼睛睡著了。現在有四顆小星星。',
        art: scene(`
          ${starKid(120, 100, 0.8)}${starKid(200, 140, 0.8)}${starKid(280, 100, 0.8)}${starKid(350, 140, 0.8)}
          ${ground(245)}
          ${starKid(55, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}`, { seed: 63 }),
      },
      {
        en: 'Another star yawned. "Good night," she said. Now there were three little stars.',
        zh: '又一顆星星打了個呵欠。「晚安，」她說。現在有三顆小星星。',
        art: scene(`
          ${starKid(150, 100, 0.8)}${starKid(230, 140, 0.8)}${starKid(320, 175, 0.8)}
          ${ground(245)}
          ${starKid(55, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(125, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}`, { seed: 64 }),
      },
      {
        en: 'Another star yawned and closed her eyes. Now there were two little stars.',
        zh: '又一顆星星打了個呵欠，閉上了眼睛。現在有兩顆小星星。',
        art: scene(`
          ${starKid(210, 105, 0.8)}${starKid(300, 145, 0.8)}
          ${ground(245)}
          ${starKid(50, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(115, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(180, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}`, { seed: 65 }),
      },
      {
        en: 'Another star yawned. She waved and went to sleep. Now there was one little star.',
        zh: '又一顆星星打了個呵欠。她揮揮手，睡著了。現在只剩一顆小星星。',
        art: scene(`
          ${starKid(260, 115, 0.9)}
          ${ground(245)}
          ${starKid(45, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(105, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(165, 240, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(225, 247, 0.6, { mood: 'sleepy', glow: 0.5 })}`, { seed: 66 }),
      },
      {
        en: 'The last little star was all alone. The big moon smiled. "Come, little star," said the moon. "It is time to sleep."',
        zh: '最後一顆小星星孤單單的。大月亮笑了。「來吧，小星星，」月亮說。「該睡覺了。」',
        art: scene(`
          ${moonFace(110, 100, 45, { mood: 'awake' })}
          ${starKid(300, 130, 0.9)}
          ${ground(250)}`, { seed: 67, showMoon: false }),
      },
      {
        en: 'The last star yawned. "Good night, moon," she whispered. "Good night, little star," said the moon. Now all five stars are asleep. Good night.',
        zh: '最後一顆星星打了個呵欠。「晚安，月亮，」她輕聲說。「晚安，小星星，」月亮說。現在五顆星星都睡著了。晚安。',
        art: scene(`
          ${moonFace(200, 85, 42, { mood: 'sleepy' })}
          ${ground(245)}
          ${starKid(50, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(120, 250, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(200, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(280, 250, 0.6, { mood: 'sleepy', glow: 0.5 })}${starKid(350, 245, 0.6, { mood: 'sleepy', glow: 0.5 })}`, { seed: 68, showMoon: false }),
      },
    ],
  },
);
