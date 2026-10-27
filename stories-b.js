// Stories batch b. Appends to STORIES from stories.js.
STORIES.push(...(() => {
  // Small one-off drawings used only by the stories below.
  const notes = (x, y, n = 3) => Array.from({ length: n }, (_, i) =>
    `<text x="${x + i * 22}" y="${y - (i % 2) * 16}" font-size="20" fill="${C.cream}" opacity=".8" font-family="Andika, sans-serif">&#9834;</text>`).join('');
  const zzz = (x, y) => `<text x="${x}" y="${y}" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`;
  const room = () => `<rect width="400" height="300" fill="#3b3566"/><rect y="236" width="400" height="64" fill="#5a4a6e"/>
    <rect x="30" y="50" width="70" height="80" rx="6" fill="${C.sky}" stroke="#8a6244" stroke-width="5"/>
    <path d="M65,50 v80 M30,90 h70" stroke="#8a6244" stroke-width="3"/>`;
  const sock = (x, y, s = 1, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${s})">
    <path d="M-40,-22 H20 Q36,-22 38,-6 Q38,4 24,4 H-40 Z" fill="#e0556a"/>
    <rect x="-44" y="-24" width="12" height="30" rx="4" fill="${C.cream}"/>
    <path d="M-14,-22 v26 M4,-22 v26" stroke="${C.cream}" stroke-width="3"/></g>`;
  const leaf = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0,0 Q-34,-40 0,-86 Q34,-40 0,0 Z" fill="#6bb36a"/>
    <path d="M0,-4 V-78 M0,-30 l-12,-14 M0,-30 l12,-14 M0,-52 l-10,-12 M0,-52 l10,-12" stroke="#4a8a4c" stroke-width="2" fill="none"/></g>`;
  const litFly = (x, y, s = 1, glow = 0) => `<g transform="translate(${x} ${y}) scale(${s})">
    ${glow ? `<circle cx="-12" cy="2" r="${14 * glow}" fill="${C.firefly}" opacity=".3"/><circle cx="-12" cy="2" r="${7 * glow}" fill="${C.firefly}" opacity=".6"/>` : ''}
    <ellipse cx="-3" cy="-10" rx="9" ry="5" fill="#cfe0ff" opacity=".55" transform="rotate(-30 -3 -10)"/>
    <ellipse cx="-12" cy="2" rx="8" ry="6" fill="${glow ? C.firefly : '#5a6a50'}"/>
    <ellipse cx="2" cy="0" rx="9" ry="6" fill="#3a4a3a"/>
    <circle cx="12" cy="-2" r="5" fill="#3a4a3a"/>
    <circle cx="14" cy="-3" r="1.4" fill="${C.cream}"/>
    <path d="M13,-6 q4,-8 9,-8" stroke="#3a4a3a" stroke-width="1.5" fill="none"/></g>`;
  // The sticker book (stickers.js) draws these two as well.
  Object.assign(globalThis, { bSock: sock, bLitFly: litFly });
  const frog = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="-10" rx="16" ry="11" fill="#5fae5a"/>
    <circle cx="-8" cy="-22" r="6" fill="#5fae5a"/><circle cx="8" cy="-22" r="6" fill="#5fae5a"/>
    <circle cx="-8" cy="-22" r="2.2" fill="${C.ink}"/><circle cx="8" cy="-22" r="2.2" fill="${C.ink}"/>
    <path d="M-6,-10 q6,5 12,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  const pond = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.sea}"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx - 14}" ry="${ry - 6}" fill="${C.seaLight}" opacity=".5"/>`;

  return [
    // 1 ------------------------------------------------------------
    {
      id: 'little-whale-song',
      title: "The Little Whale's Song",
      zhTitle: '小鯨魚的歌',
      minutes: 3,
      cover: scene(`${sea(205, 4)}${whale(200, 222, 1.7)}${notes(260, 120)}`, { seed: 21 }),
      pages: [
        {
          en: 'Deep in the blue sea lived a little whale named Wendy. She loved to sing, but only when the sea was quiet.',
          zh: '在深深的藍色大海裡，住著一隻名叫溫蒂的小鯨魚。她很愛唱歌，但只在大海安靜的時候才唱。',
          art: scene(`${sea(200, 5)}${whale(190, 218, 1.6)}`, { seed: 22 }),
        },
        {
          en: 'One night, the moon rose over the water. Wendy lifted her head and sang a soft, slow song.',
          zh: '有一天晚上，月亮升到了海面上。溫蒂抬起頭，唱了一首輕柔又緩慢的歌。',
          art: scene(`${moonFace(310, 70, 38)}${sea(205, 6)}${whale(150, 222, 1.5)}${notes(215, 120)}`, { seed: 23, showMoon: false }),
        },
        {
          en: 'The song floated over the waves. The little fish heard it. They yawned and closed their eyes.',
          zh: '歌聲飄過了波浪。小魚兒聽到了，他們打了個呵欠，閉上了眼睛。',
          art: scene(`${sea(190, 7)}
            <g fill="#f4a65a"><ellipse cx="80" cy="245" rx="16" ry="8"/><polygon points="62,245 50,237 50,253"/>
            <ellipse cx="150" cy="270" rx="14" ry="7"/><polygon points="134,270 124,263 124,277"/>
            <ellipse cx="330" cy="250" rx="16" ry="8"/><polygon points="346,250 358,242 358,258"/></g>
            <path d="M74,243 q3,3 6,0 M144,268 q3,3 6,0 M322,248 q3,3 6,0" stroke="${C.ink}" stroke-width="1.5" fill="none"/>
            ${whale(215, 205, 1.1)}${notes(120, 150)}`, { seed: 24 }),
        },
        {
          en: 'A small boat floated on the sea. The sailors heard the song, too. "What a sweet song," said one sailor. "I feel so sleepy."',
          zh: '一艘小船漂在海上。水手們也聽到了歌聲。「真是一首甜美的歌，」一位水手說，「我覺得好想睡。」',
          art: scene(`${sea(205, 8)}${whale(110, 222, 1.3)}${boat(290, 215, 1.4)}${notes(170, 130)}`, { seed: 25 }),
        },
        {
          en: 'Even the moon felt sleepy. Its big eyes got heavy, and it began to close them.',
          zh: '連月亮也覺得睏了。它的大眼睛變得沉沉的，慢慢地閉了起來。',
          art: scene(`${moonFace(200, 66, 48)}${sea(215, 9)}${whale(200, 232, 1.2, { eyes: 'closed' })}`, { seed: 26, showMoon: false }),
        },
        {
          en: 'Wendy sang one last note. Then she closed her eyes and floated on the quiet water. Good night, little whale. Good night, sea.',
          zh: '溫蒂唱完最後一個音。然後她閉上眼睛，漂在平靜的水面上。晚安，小鯨魚。晚安，大海。',
          art: scene(`${moonFace(310, 62, 34)}${sea(210, 10)}${whale(180, 228, 1.6, { eyes: 'closed', spout: false })}${zzz(250, 170)}`, { seed: 27, showMoon: false }),
        },
      ],
    },
    // 2 ------------------------------------------------------------
    {
      id: 'kiki-missing-sock',
      title: 'Kiki and the Missing Sock',
      zhTitle: '琪琪和不見的襪子',
      minutes: 3,
      cover: scene(`${room()}${bed(120, 262, 1.3)}${cat(270, 262, 1.4)}${sock(330, 260, 0.6)}`, { seed: 31, showMoon: false }),
      pages: [
        {
          en: 'Kiki the cat was ready for bed. But one of her bedtime socks was missing!',
          zh: '小貓琪琪準備好要睡覺了。可是她的睡覺襪少了一隻！',
          art: scene(`${room()}${bed(110, 262, 1.4)}${cat(260, 262, 1.5)}${sock(340, 268, 0.5)}
            <text x="300" y="170" font-size="40" fill="${C.cream}" font-family="Andika, sans-serif">?</text>`, { seed: 32, showMoon: false }),
        },
        {
          en: '"Where is my sock?" asked Kiki. She looked under the bed. She looked behind the door.',
          zh: '「我的襪子在哪裡？」琪琪問。她看了看床底下，又看了看門後面。',
          art: scene(`${room()}${bed(240, 262, 1.3)}${cat(100, 262, 1.5)}
            <rect x="310" y="150" width="60" height="100" rx="4" fill="#8a6244"/><circle cx="320" cy="205" r="3" fill="${C.star}"/>`, { seed: 33, showMoon: false }),
        },
        {
          en: 'Kiki went outside to the garden. She looked in the flowers and under the big tree. No sock!',
          zh: '琪琪走到外面的花園。她在花叢裡找，也在大樹下找。沒有襪子！',
          art: scene(`${tree(320, 262, 1.8)}${ground(240)}${flowers(8, 275, 9)}${cat(130, 262, 1.5)}${flower(220, 270, C.pink, 1.6)}${flower(260, 278, "#ffd95a", 1.4)}${flower(60, 272, "#ffffff", 1.5)}`, { seed: 34 }),
        },
        {
          en: 'Kiki sat down and felt sad. Then she heard a tiny sound. Snore, snore, snore.',
          zh: '琪琪坐下來，覺得好難過。這時，她聽到一個小小的聲音。呼，呼，呼。',
          art: scene(`${ground(240)}${house(330, 250, 1.2)}${cat(150, 262, 1.6, { flip: true })}
            <text x="60" y="130" font-size="30" fill="${C.cream}" opacity=".8" font-family="Andika, sans-serif">...</text>`, { seed: 35 }),
        },
        {
          en: 'The sound came from a sock on the grass. Mouse was inside, fast asleep! "It is a good bed," whispered Kiki.',
          zh: '聲音是從草地上的一隻襪子裡傳出來的。小老鼠就在裡面，睡得好熟！「這是一張好床，」琪琪輕聲說。',
          art: scene(`${ground(240)}${cat(110, 262, 1.4)}${mouse(250, 252, 1.6, { flip: true, eyes: 'closed' })}${sock(260, 262, 1.3)}${zzz(300, 190)}`, { seed: 36 }),
        },
        {
          en: 'Kiki smiled. "Keep it, Mouse," she said. Then she went to bed with one sock. Good night, Kiki. Good night, Mouse.',
          zh: '琪琪笑了。「這隻襪子給你吧，小老鼠，」她說。然後她只穿一隻襪子上床睡覺。晚安，琪琪。晚安，小老鼠。',
          art: scene(`${room()}${bed(130, 262, 1.5)}${cat(125, 232, 1.0, { eyes: 'closed' })}${mouse(310, 256, 1.5, { eyes: 'closed', flip: true })}${sock(315, 262, 1.2)}${zzz(200, 160)}`, { seed: 37, showMoon: false }),
        },
      ],
    },
    // 3 ------------------------------------------------------------
    {
      id: 'hattie-hug',
      title: "Hattie Hedgehog's Hug",
      zhTitle: '刺蝟哈蒂的擁抱',
      minutes: 3,
      cover: scene(`${ground(240, C.grassDay)}${hedgehog(140, 262, 1.8)}${leaf(250, 262, 1.4)}${bunny(320, 262, 1.2, { flip: true })}`, { seed: 41, sky: 'day' }),
      pages: [
        {
          en: 'Hattie the hedgehog loved her friends very much. She wanted to give them a big hug.',
          zh: '刺蝟哈蒂非常愛她的朋友們。她好想給他們一個大大的擁抱。',
          art: scene(`${ground(240, C.grassDay)}${flowers(4, 275, 8)}${hedgehog(200, 265, 2.0)}`, { seed: 42, sky: 'day' }),
        },
        {
          en: 'She ran to Fox and opened her arms. "Ouch!" said Fox. Hattie felt sad. Her spikes were too sharp.',
          zh: '她跑向狐狸，張開了雙手。「好痛！」狐狸說。哈蒂覺得好難過。她的刺太尖了。',
          art: scene(`${ground(240, C.grassDay)}${hedgehog(110, 265, 1.6)}${fox(280, 265, 1.4, { flip: true })}
            <text x="195" y="150" font-size="26" fill="${C.cream}" font-family="Andika, sans-serif">Ouch!</text>`, { seed: 43, sky: 'day' }),
        },
        {
          en: 'Hattie sat alone under a tree. "I just want a hug," she whispered.',
          zh: '哈蒂一個人坐在樹下。「我只是想要一個擁抱，」她輕聲說。',
          art: scene(`${tree(320, 262, 1.5, C.treeDay)}${ground(245, C.grassDay)}${hedgehog(180, 265, 1.8, { flip: true })}`, { seed: 44, sky: 'day' }),
        },
        {
          en: 'Bunny hopped over. "Do not be sad, Hattie," said Bunny. "I have an idea." She came back with a big, soft leaf.',
          zh: '兔子跳了過來。「不要難過，哈蒂，」兔子說，「我有一個好主意。」她帶著一片又大又軟的葉子回來了。',
          art: scene(`${ground(240, C.grassDay)}${hedgehog(300, 265, 1.5, { flip: true })}${bunny(130, 265, 1.3)}${leaf(215, 265, 1.2)}`, { seed: 45, sky: 'day' }),
        },
        {
          en: 'Bunny held the leaf between them. Hattie leaned in. Squish! It was the softest hug ever.',
          zh: '兔子把葉子拿在他們中間。哈蒂靠了過去。軟軟的！那是有史以來最柔軟的擁抱。',
          art: scene(`${ground(240, C.grassDay)}${bunny(130, 265, 1.3)}${hedgehog(278, 265, 1.5, { flip: true })}${leaf(204, 268, 1.3)}
            <path d="M204,100 q-8,-12 -16,0 q-8,12 16,24 q24,-12 16,-24 q-8,-12 -16,0 Z" fill="${C.pink}" transform="translate(4 0)"/>`, { seed: 46, sky: 'day' }),
        },
        {
          en: 'That night, Hattie fell asleep with a smile. In her dreams, she was soft all over. Good night, Hattie.',
          zh: '那天晚上，哈蒂帶著微笑睡著了。在夢裡，她全身都是軟軟的。晚安，哈蒂。',
          art: scene(`${ground(240)}${bunny(130, 265, 1.3, { eyes: 'closed' })}${hedgehog(278, 265, 1.5, { flip: true, eyes: 'closed' })}${leaf(204, 268, 1.3)}${zzz(160, 110)}`, { seed: 47 }),
        },
      ],
    },
    // 4 ------------------------------------------------------------
    {
      id: 'firefly-light',
      title: 'The Firefly Who Lost Her Light',
      zhTitle: '弄丟光亮的小螢火蟲',
      minutes: 4,
      cover: scene(`${tree(60, 262, 1.6)}${tree(350, 262, 1.4)}${ground(245)}${fireflies(5, 6, [100, 110, 300, 200])}${litFly(200, 200, 3.0, 1.6)}`, { seed: 51 }),
      pages: [
        {
          en: 'Flora was a tiny firefly. Every night, her light glowed bright and gold.',
          zh: '芙蘿拉是一隻小小的螢火蟲。每天晚上，她的光都亮亮的，閃著金黃色。',
          art: scene(`${tree(60, 262, 1.6)}${tree(350, 262, 1.4)}${ground(245)}${mushroom(300, 262, 1.2)}${litFly(200, 170, 3.2, 1.6)}`, { seed: 52 }),
        },
        {
          en: 'But tonight, her light went out. "Oh no," said Flora. "I can not glow!" She sat on a mushroom and felt very small.',
          zh: '可是今天晚上，她的光熄滅了。「噢，不，」芙蘿拉說，「我不會發光了！」她坐在一朵蘑菇上，覺得自己好渺小。',
          art: scene(`${tree(60, 262, 1.6)}${ground(245)}${mushroom(210, 268, 3.0)}${litFly(205, 152, 2.6, 0)}`, { seed: 53 }),
        },
        {
          en: 'Her friends heard her cry. They came flying through the dark. "Do not worry," they said. "We are here."',
          zh: '她的朋友們聽到她在哭。他們飛過黑暗趕了過來。「不要擔心，」他們說，「我們在這裡。」',
          art: scene(`${tree(350, 262, 1.5)}${ground(245)}${mushroom(130, 268, 2.6)}${litFly(125, 163, 2.2, 0)}${fireflies(9, 5, [220, 80, 370, 200])}`, { seed: 54 }),
        },
        {
          en: 'The friends gathered around Flora and glowed softly. It was warm and bright, like a little lantern.',
          zh: '朋友們圍在芙蘿拉身邊，輕輕地發著光。又溫暖又明亮，像一盞小燈籠。',
          art: scene(`${tree(50, 262, 1.5)}${tree(355, 262, 1.5)}${ground(245)}${mushroom(200, 268, 2.6)}${litFly(197, 163, 2.2, 0)}
            ${firefly(120, 130, 2.0)}${firefly(280, 130, 2.0)}${firefly(150, 200, 1.8)}${firefly(255, 205, 1.8)}${firefly(200, 90, 2.0)}${firefly(95, 205, 1.4)}${firefly(310, 195, 1.4)}`, { seed: 55 }),
        },
        {
          en: 'Flora felt warm inside. She smiled. Then, blink! A tiny spark came to her tail.',
          zh: '芙蘿拉心裡暖暖的。她笑了。接著，閃！一個小小的火花出現在她的尾巴上。',
          art: scene(`${tree(50, 262, 1.5)}${ground(245)}${mushroom(200, 268, 2.6)}${litFly(197, 163, 2.2, 0.6)}
            ${firefly(110, 130, 1.8)}${firefly(290, 135, 1.8)}${firefly(310, 200, 1.4)}${firefly(95, 205, 1.4)}`, { seed: 56 }),
        },
        {
          en: 'Her light came back, bright as ever. Flora thanked her friends, and they all drifted off to sleep. Good night, little lights.',
          zh: '她的光回來了，和以前一樣亮。芙蘿拉謝謝她的朋友們，然後大家慢慢睡著了。晚安，小小的光。',
          art: scene(`${tree(50, 262, 1.6)}${tree(355, 262, 1.4)}${ground(245)}${mushroom(200, 268, 2.6)}${litFly(197, 163, 2.2, 1.6)}
            ${firefly(110, 150, 1.6)}${firefly(290, 150, 1.6)}${firefly(95, 215, 1.2)}${firefly(315, 215, 1.2)}${zzz(250, 110)}`, { seed: 57 }),
        },
      ],
    },
    // 5 ------------------------------------------------------------
    {
      id: 'daisy-bath-time',
      title: "Daisy Duck's Bath Time",
      zhTitle: '黛西鴨的洗澡時間',
      minutes: 3,
      cover: scene(`${moonFace(310, 62, 32)}${ground(235)}${pond(200, 258, 170, 32)}${duck(190, 258, 2.0)}${frog(340, 262, 1.0)}`, { seed: 61, showMoon: false }),
      pages: [
        {
          en: 'Daisy the duck played all day in the mud. Now it was time for a bath before bed.',
          zh: '小鴨黛西整天都在泥巴裡玩。現在是睡前洗澡的時間了。',
          art: scene(`${ground(240, C.grassDay)}${flowers(3, 275, 8)}${duck(200, 266, 2.2)}
            <g fill="#8a6244" opacity=".85"><circle cx="190" cy="232" r="4"/><circle cx="215" cy="238" r="3.5"/><circle cx="178" cy="246" r="3"/></g>`, { seed: 62, sky: 'dusk' }),
        },
        {
          en: 'She walked to the pond. The water was cool and still. Splash! Daisy jumped in.',
          zh: '她走到池塘邊。水涼涼的，很平靜。撲通！黛西跳了進去。',
          art: scene(`${ground(225, C.grassDay)}${pond(200, 255, 170, 34)}${duck(200, 252, 1.9)}
            <ellipse cx="200" cy="254" rx="40" ry="8" fill="none" stroke="${C.cream}" stroke-width="2" opacity=".6"/>
            <g fill="${C.whaleLight}"><circle cx="150" cy="180" r="4"/><circle cx="135" cy="200" r="3"/><circle cx="255" cy="185" r="4"/><circle cx="268" cy="205" r="3"/></g>`, { seed: 63, sky: 'dusk' }),
        },
        {
          en: 'Daisy splashed and kicked. Bubbles floated up. She washed her wings and her tail.',
          zh: '黛西一邊潑水一邊踢腿。泡泡飄了起來。她洗了洗翅膀和尾巴。',
          art: scene(`${ground(225, C.grassDay)}${pond(200, 255, 170, 34)}${duck(190, 252, 2.0)}
            <ellipse cx="190" cy="254" rx="46" ry="9" fill="none" stroke="${C.cream}" stroke-width="2" opacity=".6"/>
            <g fill="none" stroke="${C.cream}" stroke-width="2" opacity=".8"><circle cx="250" cy="200" r="10"/><circle cx="275" cy="170" r="7"/><circle cx="300" cy="195" r="12"/><circle cx="240" cy="160" r="5"/></g>`, { seed: 64, sky: 'dusk' }),
        },
        {
          en: 'Two frogs sat on a leaf. "Good night, Daisy," they said. "Good night, frogs," said Daisy. The moon smiled down on the pond.',
          zh: '兩隻青蛙坐在葉子上。「晚安，黛西，」他們說。「晚安，青蛙們，」黛西說。月亮對著池塘微笑。',
          art: scene(`${moonFace(320, 60, 36, { mood: 'happy' })}${ground(225)}${pond(200, 255, 175, 36)}
            <ellipse cx="320" cy="262" rx="40" ry="9" fill="#4a8a4c"/>${frog(305, 262, 1.1)}${frog(335, 262, 1.1)}${duck(130, 255, 1.8)}`, { seed: 65, showMoon: false }),
        },
        {
          en: 'Daisy climbed out of the pond. She shook her feathers. Drip, drip, drip! Then she dried off with a soft towel.',
          zh: '黛西爬出池塘。她抖了抖羽毛。滴，滴，滴！然後她用柔軟的毛巾擦乾身體。',
          art: scene(`${ground(240)}${pond(330, 265, 90, 24)}${duck(190, 266, 2.0)}
            <g fill="${C.whaleLight}"><circle cx="140" cy="215" r="3"/><circle cx="125" cy="235" r="2.5"/><circle cx="245" cy="210" r="3"/><circle cx="260" cy="232" r="2.5"/></g>
            <rect x="60" y="240" width="46" height="26" rx="5" fill="#e0556a"/><path d="M60,250 h46 M60,258 h46" stroke="${C.cream}" stroke-width="3"/>`, { seed: 66 }),
        },
        {
          en: 'Clean and warm, Daisy tucked her head under her wing. Good night, Daisy. Sleep tight, little duck.',
          zh: '又乾淨又暖和的黛西，把頭埋進翅膀底下。晚安，黛西。睡個好覺，小鴨子。',
          art: scene(`${moonFace(310, 62, 34)}${ground(235)}${flowers(6, 278, 7)}${duck(190, 266, 2.3, { eyes: 'closed' })}${zzz(270, 150)}`, { seed: 67, showMoon: false }),
        },
      ],
    },
  ];
})());
