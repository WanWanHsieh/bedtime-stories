// Each page: en (read aloud), zh (optional translation), art (SVG string).
const STORIES = [
  {
    id: 'luna-lost-star',
    title: 'Luna and the Lost Star',
    zhTitle: '小狐狸露娜與迷路的星星',
    minutes: 4,
    cover: scene(`
      <path d="M0,230 Q120,150 220,200 T400,190 V300 H0 Z" fill="${C.hill}"/>
      ${starKid(250, 110, 1.1)}
      ${fox(150, 250, 1.3, { pose: 'lookup' })}`, { seed: 3 }),
    pages: [
      {
        en: 'Luna was a little fox who lived at the edge of a quiet forest. Every night, she looked up at the sky and counted the stars.',
        zh: '露娜是一隻小狐狸，住在安靜森林的邊緣。每天晚上，她都會抬頭看天空，數星星。',
        art: scene(`
          ${tree(40, 250, 1.2)}${tree(90, 245, 0.9)}${tree(370, 250, 1.1)}
          ${ground(245)}
          ${fox(200, 262, 1.3, { pose: 'lookup' })}`, { seed: 11 }),
      },
      {
        en: 'One night, she saw a tiny star fall from the sky. It landed softly in the meadow, glowing like a little lantern.',
        zh: '有一天晚上，她看到一顆小星星從天上掉下來。它輕輕落在草地上，像一盞小燈籠一樣發著光。',
        art: scene(`
          ${fallingTrail(80, 30, 250, 220)}
          ${ground(245)}${flowers(5)}
          ${starKid(270, 240, 0.8, { mood: 'sleepy' })}
          ${fox(90, 262, 1.1)}`, { seed: 12 }),
      },
      {
        en: '"Are you okay?" Luna asked. "I am lost," said the little star. "I can not find my way home."',
        zh: '「你還好嗎？」露娜問。「我迷路了，」小星星說，「我找不到回家的路。」',
        art: scene(`
          ${ground(245)}${flowers(6)}
          ${fox(140, 262, 1.4)}
          ${starKid(270, 220, 1.1, { mood: 'sad' })}`, { seed: 13, showMoon: false }),
      },
      {
        en: 'Luna wanted to help. She asked her wise friend, Owl. "Climb the tallest hill," said Owl. "That is where the sky is closest."',
        zh: '露娜想幫忙。她去問聰明的朋友貓頭鷹。「爬上最高的山丘，」貓頭鷹說，「那裡離天空最近。」',
        art: scene(`
          ${tree(330, 300, 2.4)}
          ${branch(230, 150, 130)}
          ${owl(300, 150, 1.4)}
          ${ground(255)}
          ${fox(110, 272, 1.2, { pose: 'lookup' })}
          ${starKid(170, 200, 0.6)}`, { seed: 14 }),
      },
      {
        en: 'So Luna carried the star up the hill, step by step. The star gave off a warm light and showed them the path.',
        zh: '於是露娜帶著星星，一步一步爬上山丘。星星發出溫暖的光，替他們照亮小路。',
        art: scene(`
          <path d="M0,300 L0,250 Q200,230 400,90 L400,300 Z" fill="${C.hill}"/>
          <path d="M60,262 Q200,232 330,140" stroke="${C.cream}" stroke-width="3" stroke-dasharray="6 8" fill="none" opacity=".35"/>
          ${tree(40, 262, 0.7)}
          ${fox(230, 214, 1.1)}
          ${starKid(292, 140, 0.55)}`, { seed: 15 }),
      },
      {
        en: 'At the top, Luna lifted the star up high. "Thank you, Luna," it whispered. Then it floated up, up, up, back to its place in the sky.',
        zh: '到了山頂，露娜把星星高高舉起。「謝謝你，露娜，」星星輕聲說。接著它飄呀飄，飄回天上屬於它的位置。',
        art: scene(`
          <path d="M80,300 Q200,190 320,300 Z" fill="${C.hill}"/>
          ${fox(195, 248, 1.3, { pose: 'lift' })}
          ${starKid(242, 128, 0.7)}
          <path d="M242,84 v-30 M220,94 l-14,-18 M264,94 l14,-18" stroke="${C.star}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>`, { seed: 16 }),
      },
      {
        en: 'Now, every night, one star shines a little brighter, just for Luna. Good night, Luna. Good night, little star.',
        zh: '現在，每天晚上都有一顆星星特別亮一點，那是為了露娜而亮的。晚安，露娜。晚安，小星星。',
        art: scene(`
          ${starKid(110, 70, 0.7, { glow: 2 })}
          ${ground(235)}
          <ellipse cx="220" cy="262" rx="60" ry="10" fill="#000" opacity=".15"/>
          ${fox(230, 262, 1.3, { pose: 'sleep', eyes: 'closed' })}
          <text x="290" y="200" font-size="18" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`, { seed: 17 }),
      },
    ],
  },
];
