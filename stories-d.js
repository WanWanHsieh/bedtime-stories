// Stories batch d. Appends to STORIES from stories.js.

// ---- helpers local to batch d (unique names) ----
function dSock(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-12,0 V-34 Q-12,-40 -6,-40 H10 Q16,-40 16,-34 V-14 Q34,-14 34,0 Q34,8 24,8 H-6 Q-12,8 -12,0 Z" fill="#e0626b"/>
    <rect x="-12" y="-32" width="28" height="5" fill="#fff" opacity=".75"/><rect x="-12" y="-22" width="28" height="5" fill="#fff" opacity=".75"/></g>`;
}
function dRain(seed, n = 45) {
  const r = rng(seed);
  let o = '';
  for (let i = 0; i < n; i++) {
    const x = r() * 400, y = r() * 260;
    o += `<path d="M${x.toFixed(0)},${y.toFixed(0)} l-4,12" stroke="#cfe8ff" stroke-width="1.8" stroke-linecap="round" opacity=".6"/>`;
  }
  return o;
}
function dZ(x, y, size = 18) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${C.cream}" opacity=".7" font-family="Andika, sans-serif">z z z</text>`;
}
function dMouseInCup(x, y, cs, shut) {
  return `${mouse(x, y - 22 * cs, cs * 0.75, { eyes: shut ? 'closed' : 'open' })}${teacup(x, y, cs)}`;
}
function dMoonBoat(cx, cy, s, shut) {
  const e = shut ? 'closed' : 'open';
  return `${boat(cx, cy, s)}${duck(cx - 26 * s, cy - 10 * s, 0.75 * s, { eyes: e })}${turtle(cx + 24 * s, cy - 10 * s, 0.65 * s, { eyes: e })}`;
}
function dMoonRef(x, y) {
  return `<ellipse cx="${x}" cy="${y}" rx="44" ry="9" fill="${C.moon}" opacity=".5"/>
    <ellipse cx="${x}" cy="${y}" rx="64" ry="14" fill="${C.moon}" opacity=".15"/>
    <path d="M${x - 30},${y + 4} h18 M${x + 6},${y - 3} h22 M${x - 10},${y + 12} h30" stroke="${C.sea}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`;
}
const dSand = '<path d="M0,236 Q100,222 190,252 Q215,275 240,300 H0 Z" fill="#b9a67e"/>';
function dOwlSleep(x, y, s) {
  return [-8, 8].map((dx) => `<circle cx="${x + dx * s}" cy="${y - 40 * s}" r="${8.6 * s}" fill="${C.owl}"/><path d="M${x + dx * s - 5 * s},${y - 40 * s} q${5 * s},${5 * s} ${10 * s},0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('');
}
function dQuiet(closed, seed, bubble = '') {
  const [b, h, m, bn, o] = closed;
  return scene(`
    ${tree(375, 285, 2.3)}${branch(300, 160, 100)}
    ${ground(245)}
    ${bear(62, 266, 0.9, { eyes: b ? 'closed' : 'open' })}${b ? dZ(70, 170, 16) : ''}
    ${hedgehog(150, 264, 1.1, { eyes: h ? 'closed' : 'open' })}${h ? dZ(140, 205, 16) : ''}
    ${mouse(228, 264, 1.3, { eyes: m ? 'closed' : 'open' })}${m ? dZ(235, 205, 16) : ''}
    ${bunny(300, 266, 0.9, { eyes: bn ? 'closed' : 'open' })}${bn ? dZ(285, 170, 16) : ''}
    ${owl(352, 158, 1.1)}${o ? dOwlSleep(352, 158, 1.1) : ''}
    ${bubble}`, { seed });
}

STORIES.push(
  {
    id: 'mouse-new-bed',
    title: "A Bed for Little Mouse",
    zhTitle: '小老鼠的新床',
    minutes: 3,
    cover: scene(`
      ${ground(235)}${flowers(21)}
      ${dSock(168, 222, 1, -25)}
      ${dMouseInCup(200, 266, 2, true)}
      ${dZ(250, 190)}`, { seed: 21 }),
    pages: [
      {
        en: 'Little Mouse was very sleepy. The moon was up, and the stars were out. "I need a bed," said Mouse.',
        zh: '小老鼠好想睡覺。月亮出來了，星星也亮了。「我需要一張床，」老鼠說。',
        art: scene(`
          ${tree(50, 255, 1.2)}${tree(350, 250, 1)}
          ${ground(245)}${flowers(22)}
          ${mouse(200, 264, 1.6)}`, { seed: 22 }),
      },
      {
        en: 'First, Mouse found a big rock. Mouse sat down on the rock. "Ouch!" said Mouse. "This bed is too hard."',
        zh: '老鼠先找到一塊大石頭。他坐在石頭上。「哎唷！」老鼠說，「這張床太硬了。」',
        art: scene(`
          ${ground(245)}
          <ellipse cx="200" cy="262" rx="52" ry="26" fill="#7d8794"/>
          <ellipse cx="188" cy="252" rx="22" ry="8" fill="#9aa4b1" opacity=".7"/>
          ${mouse(200, 246, 1.4)}
          <path d="M240,200 l8,-8 M250,214 l12,-3 M236,190 l2,-12" stroke="${C.star}" stroke-width="2.5" stroke-linecap="round"/>`, { seed: 23 }),
      },
      {
        en: 'Next, Mouse found a very big bed. It was the bed of Bear. "This bed is too big," said Mouse.',
        zh: '接著，老鼠找到一張好大好大的床。那是熊的床。「這張床太大了，」老鼠說。',
        art: scene(`
          ${tree(40, 250, 1)}
          ${ground(245)}
          ${bed(170, 266, 1.5)}
          ${mouse(190, 224, 1.2)}
          ${bear(340, 268, 1, { flip: true, eyes: 'closed' })}
          ${dZ(318, 170, 16)}`, { seed: 24 }),
      },
      {
        en: 'Then the rain began. Mouse sat on a leaf. Drip, drop, drip! "This bed is too wet," said Mouse.',
        zh: '然後下起雨來了。老鼠坐在一片葉子上。滴答，滴答，滴答！「這張床太濕了，」老鼠說。',
        art: scene(`
          ${cloud(110, 50, 1.5)}${cloud(300, 70, 1.2)}
          ${ground(245)}
          <ellipse cx="320" cy="272" rx="30" ry="6" fill="#4a6a96" opacity=".7"/>
          <path d="M140,262 Q200,226 262,262 Q200,278 140,262 Z" fill="#4f9a5a"/>
          <path d="M146,262 Q200,258 256,262" stroke="#3b7a45" stroke-width="2" fill="none"/>
          ${mouse(200, 247, 1.3)}
          ${dRain(25)}`, { seed: 25, showMoon: false }),
      },
      {
        en: 'At last, Mouse saw a little teacup. In the teacup was a soft red sock. Mouse climbed in. "Ah," said Mouse. "This bed is just right."',
        zh: '最後，老鼠看到一個小茶杯。茶杯裡有一隻柔軟的紅襪子。老鼠爬了進去。「啊，」老鼠說，「這張床剛剛好。」',
        art: scene(`
          ${ground(245)}${flowers(26)}
          ${dSock(262, 236, 1, -8)}
          ${teacup(262, 266, 1.7)}
          ${mouse(110, 264, 1.5)}
          <path d="M150,200 l6,-10 M164,208 l12,-6" stroke="${C.star}" stroke-width="2.5" stroke-linecap="round"/>`, { seed: 26 }),
      },
      {
        en: 'Mouse closed both eyes. The teacup was warm and soft. Soon Mouse was fast asleep. Good night, little Mouse.',
        zh: '老鼠閉上兩隻眼睛。茶杯又溫暖又柔軟。不久，老鼠就睡得很熟了。晚安，小老鼠。',
        art: scene(`
          ${ground(235)}${flowers(27)}
          ${dSock(168, 222, 1, -25)}
          ${dMouseInCup(200, 266, 2, true)}
          ${dZ(250, 190)}`, { seed: 27 }),
      },
    ],
  },
  {
    id: 'moon-boat',
    title: "The Moon Boat",
    zhTitle: '月亮小船',
    minutes: 4,
    cover: scene(`
      ${sea(205, 31)}${dMoonRef(290, 240)}
      ${moonFace(290, 80, 36, { mood: 'sleepy' })}
      ${dMoonBoat(190, 232, 1.5, false)}`, { seed: 31, showMoon: false }),
    pages: [
      {
        en: 'Tilly the turtle and Daisy the duck went to the sea. The night was quiet. The water was calm.',
        zh: '烏龜蒂莉和鴨子黛西來到海邊。夜晚好安靜。海水好平靜。',
        art: scene(`
          ${sea(205, 32)}${dSand}
          ${duck(60, 248, 1.1)}${turtle(135, 256, 1.2)}`, { seed: 32 }),
      },
      {
        en: '"Look," said Daisy. "The moon is in the water." The moon looked like a big silver plate.',
        zh: '「你看，」黛西說，「月亮在水裡耶。」月亮看起來像一個大大的銀盤子。',
        art: scene(`
          ${sea(205, 33)}${dMoonRef(300, 245)}${dSand}
          ${moonFace(300, 78, 36, { mood: 'awake' })}
          ${duck(60, 248, 1.1)}${turtle(135, 256, 1.2)}`, { seed: 33, showMoon: false }),
      },
      {
        en: 'They found a little boat. "Let us go to the moon," said Tilly. So they climbed in.',
        zh: '他們找到一艘小船。「我們去月亮那裡吧，」蒂莉說。於是他們爬上了船。',
        art: scene(`
          ${sea(205, 34)}${dMoonRef(320, 258)}${dSand}
          ${moonFace(320, 78, 34, { mood: 'awake' })}
          ${dMoonBoat(260, 238, 1.4, false)}`, { seed: 34, showMoon: false }),
      },
      {
        en: 'The boat went slowly across the sea. The wind was soft. The waves went up and down, up and down.',
        zh: '小船慢慢地划過海面。風輕輕的。海浪一上一下，一上一下。',
        art: scene(`
          ${sea(200, 35)}${dMoonRef(310, 250)}
          ${moonFace(310, 76, 36, { mood: 'awake' })}
          ${dMoonBoat(170, 232, 1.5, false)}`, { seed: 35, showMoon: false }),
      },
      {
        en: 'Soon they were in the light of the moon. It was warm and bright. Tilly yawned. Daisy yawned too.',
        zh: '不久，他們來到月光裡。月光又溫暖又明亮。蒂莉打了個哈欠。黛西也打了個哈欠。',
        art: scene(`
          ${sea(200, 36)}${dMoonRef(250, 244)}
          ${moonFace(250, 74, 44, { mood: 'awake' })}
          ${dMoonBoat(250, 236, 1.5, false)}`, { seed: 36, showMoon: false }),
      },
      {
        en: 'The boat floated back home. Tilly and Daisy fell asleep. Good night, Tilly. Good night, Daisy. Good night, moon.',
        zh: '小船漂回了家。蒂莉和黛西睡著了。晚安，蒂莉。晚安，黛西。晚安，月亮。',
        art: scene(`
          ${sea(205, 37)}${dMoonRef(200, 250)}
          ${moonFace(200, 74, 44, { mood: 'sleepy' })}
          ${dMoonBoat(200, 236, 1.5, true)}
          ${dZ(270, 170)}`, { seed: 37, showMoon: false }),
      },
    ],
  },
  {
    id: 'luna-says-sorry',
    title: "Luna Says Sorry",
    zhTitle: '露娜說對不起',
    minutes: 4,
    cover: scene(`
      ${tree(40, 250, 1.1)}${ground(240)}${flowers(41)}
      ${flower(200, 262, C.pink, 1.6)}
      ${fox(110, 264, 1.3)}
      ${bunny(290, 266, 1.1, { flip: true })}`, { seed: 41 }),
    pages: [
      {
        en: 'Luna the fox loved to run. Bunny had a new pink flower. It was the best flower in the forest.',
        zh: '狐狸露娜最愛跑步了。兔子有一朵新的粉紅色花。那是森林裡最漂亮的花。',
        art: scene(`
          ${tree(370, 250, 1.1)}${ground(240)}${flowers(42)}
          <path d="M40,236 h30 M30,250 h34 M44,264 h26" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
          ${fox(130, 264, 1.2)}
          ${flower(250, 262, C.pink, 1.5)}
          ${bunny(330, 266, 1, { flip: true })}`, { seed: 42 }),
      },
      {
        en: 'One night, Luna ran very fast. She did not see the flower. Crash! The flower fell down.',
        zh: '有一天晚上，露娜跑得非常快。她沒有看到那朵花。砰！花倒下來了。',
        art: scene(`
          ${ground(240)}${flowers(43)}
          <g transform="rotate(80 255 262)">${flower(255, 262, C.pink, 1.5)}</g>
          <path d="M40,236 h40 M30,250 h44 M44,264 h36" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>
          ${fox(170, 264, 1.2)}
          ${bunny(350, 268, 1, { flip: true })}
          <path d="M250,215 l-6,-12 M262,212 l2,-14 M272,218 l10,-10" stroke="${C.star}" stroke-width="2.5" stroke-linecap="round"/>`, { seed: 43 }),
      },
      {
        en: 'Bunny was sad. Luna felt bad. She looked down at her feet. She did not know what to say.',
        zh: '兔子好難過。露娜覺得很不好意思。她低頭看著自己的腳。她不知道該說什麼。',
        art: scene(`
          ${tree(40, 250, 1.1)}${ground(240)}${flowers(44)}
          <g transform="rotate(80 200 262)">${flower(200, 262, C.pink, 1.2)}</g>
          ${fox(100, 264, 1.3, { pose: 'sleep' })}
          ${bunny(300, 268, 1.1, { flip: true })}
          <ellipse cx="288" cy="226" rx="2.4" ry="4" fill="#8fd3ff"/>`, { seed: 44 }),
      },
      {
        en: '"I am sorry, Bunny," said Luna. "I ran too fast. I will help you." "Thank you," said Bunny.',
        zh: '「對不起，兔子，」露娜說，「我跑得太快了。我來幫你。」「謝謝你，」兔子說。',
        art: scene(`
          ${ground(240)}${flowers(45)}
          ${fox(140, 264, 1.4)}
          ${bunny(270, 268, 1.2, { flip: true })}
          <path d="M205,150 q-10,-14 -20,0 q10,16 20,22 q10,-6 20,-22 q-10,-14 -20,0 Z" fill="#ff8fa3" opacity=".9"/>`, { seed: 46 }),
      },
      {
        en: 'Together, they dug a little hole. Luna put in a new flower. Bunny gave it some water. Now the flower stood up tall.',
        zh: '他們一起挖了一個小洞。露娜種下一朵新花。兔子給它澆了一些水。現在，這朵花又挺直地站起來了。',
        art: scene(`
          ${tree(370, 250, 1)}${ground(240)}${flowers(47)}
          <ellipse cx="200" cy="268" rx="26" ry="6" fill="#5a4030"/>
          ${flower(200, 266, C.pink, 1.6)}
          ${fox(110, 266, 1.3)}
          ${bunny(295, 268, 1.1, { flip: true })}`, { seed: 47 }),
      },
      {
        en: 'The moon came up. Luna and Bunny sat by the flower. They were friends again. Good night, Luna. Good night, Bunny.',
        zh: '月亮升起來了。露娜和兔子坐在花旁邊。他們又是好朋友了。晚安，露娜。晚安，兔子。',
        art: scene(`
          ${ground(235)}${flowers(48)}
          ${flower(200, 262, C.pink, 1.6)}
          ${fox(120, 266, 1.3, { pose: 'sleep', eyes: 'closed' })}
          ${bunny(290, 268, 1.1, { flip: true, eyes: 'closed' })}
          ${dZ(320, 170)}`, { seed: 49 }),
      },
    ],
  },
  {
    id: 'quiet-game',
    title: "The Quiet Game",
    zhTitle: '安靜遊戲',
    minutes: 3,
    cover: dQuiet([true, true, true, true, false], 51),
    pages: [
      {
        en: 'One night, Bunny said, "Let us play a game. Who can be the quietest?" All the animals sat in a row.',
        zh: '有一天晚上，兔子說：「我們來玩一個遊戲。誰能最安靜？」所有的動物都坐成一排。',
        art: dQuiet([false, false, false, false, false], 52),
      },
      {
        en: '"One, two, three, go!" said Owl. Nobody said a word. The forest was very still.',
        zh: '「一、二、三，開始！」貓頭鷹說。沒有人說話。森林好安靜。',
        art: dQuiet([false, false, false, false, false], 53, speech(150, 118, 70, 'shhh...')),
      },
      {
        en: 'Bear was very quiet. His eyes got heavy. Soon Bear was asleep. Zzz.',
        zh: '熊好安靜。他的眼睛變得好重。不久，熊就睡著了。呼。',
        art: dQuiet([true, false, false, false, false], 54),
      },
      {
        en: 'Hedgehog was quiet too. Mouse was even quieter. One by one, they closed their eyes.',
        zh: '刺蝟也很安靜。老鼠更安靜。他們一個一個閉上了眼睛。',
        art: dQuiet([true, true, true, false, false], 55),
      },
      {
        en: 'Bunny tried not to sleep. But the night was so soft and quiet. Bunny yawned, and then Bunny slept.',
        zh: '兔子努力不睡著。可是夜晚好柔和、好安靜。兔子打了個哈欠，然後就睡著了。',
        art: dQuiet([true, true, true, true, false], 56),
      },
      {
        en: '"I win," whispered Owl. "Everyone is asleep. Good night, my friends." Then Owl closed both eyes, too.',
        zh: '「我贏了，」貓頭鷹輕聲說，「大家都睡著了。晚安，我的朋友們。」然後貓頭鷹也閉上了雙眼。',
        art: dQuiet([true, true, true, true, true], 57),
      },
    ],
  },
  {
    id: 'good-night-forest',
    title: "Good Night, Forest",
    zhTitle: '晚安，森林',
    minutes: 4,
    cover: scene(`
      ${tree(40, 255, 1.3)}${tree(100, 262, 1)}${tree(360, 255, 1.2)}
      ${ground(240)}${flowers(61)}
      ${bear(110, 266, 0.9, { eyes: 'closed' })}
      ${bunny(200, 268, 0.9, { eyes: 'closed' })}
      ${fox(290, 266, 1, { pose: 'sleep', eyes: 'closed' })}
      ${dZ(150, 150)}`, { seed: 61 }),
    pages: [
      {
        en: 'Good night, Bear. The big brown bear is tired. Sleep well in your warm bed.',
        zh: '晚安，熊。大棕熊累了。在你溫暖的床上好好睡吧。',
        art: scene(`
          ${tree(60, 250, 1.5)}${tree(340, 250, 1.3)}
          ${ground(245)}${flowers(62)}
          ${bear(200, 268, 1.4, { eyes: 'closed' })}
          ${dZ(240, 150)}`, { seed: 62 }),
      },
      {
        en: 'Good night, Bunny. The little bunny is cozy in the soft green grass.',
        zh: '晚安，兔子。小兔子在柔軟的綠草地上好舒服。',
        art: scene(`
          ${ground(240)}${flowers(63, 262, 24)}
          ${flower(110, 268, '#cfe8ff', 1.2)}${flower(300, 270, C.pink, 1.2)}
          ${bunny(205, 270, 1.5, { eyes: 'closed' })}`, { seed: 63 }),
      },
      {
        en: 'Good night, Owl. The wise owl is quiet now. No more hoo, hoo.',
        zh: '晚安，貓頭鷹。聰明的貓頭鷹現在安靜了。不再嗚，嗚地叫了。',
        art: scene(`
          ${tree(300, 300, 2.6)}
          ${branch(140, 160, 170)}
          ${owl(250, 158, 1.5)}${dOwlSleep(250, 158, 1.5)}
          ${ground(262)}`, { seed: 64 }),
      },
      {
        en: 'Good night, Whale in the sea. The big blue whale sleeps in the quiet water.',
        zh: '晚安，海裡的鯨魚。大藍鯨在安靜的海水裡睡著了。',
        art: scene(`
          ${sea(195, 65)}
          ${whale(205, 222, 1.5, { eyes: 'closed', spout: false })}
          ${dZ(290, 160)}`, { seed: 65 }),
      },
      {
        en: 'Good night, little stars. You shine up high. Close your sleepy eyes.',
        zh: '晚安，小星星。你們在高高的天上閃閃發亮。閉上你們想睡的眼睛吧。',
        art: scene(`
          ${starKid(100, 100, 0.9, { mood: 'sleepy' })}
          ${starKid(220, 70, 1.2, { mood: 'sleepy' })}
          ${starKid(320, 140, 0.8, { mood: 'sleepy' })}
          ${starKid(180, 190, 0.7, { mood: 'sleepy' })}
          ${ground(270)}`, { seed: 66, showMoon: false }),
      },
      {
        en: 'Good night, moon. You are big and round and kind. Thank you for the light.',
        zh: '晚安，月亮。你又大又圓又溫柔。謝謝你的光。',
        art: scene(`
          ${moonFace(200, 120, 70, { mood: 'sleepy' })}
          ${tree(40, 270, 1.2)}${tree(360, 270, 1.2)}
          ${ground(262)}`, { seed: 67, showMoon: false }),
      },
      {
        en: 'Good night, you. The forest is asleep now. Close your eyes and sleep tight. Good night.',
        zh: '晚安，你。森林現在都睡著了。閉上眼睛，睡個好覺。晚安。',
        art: scene(`
          <rect width="400" height="300" fill="#2b2a4d"/>
          <rect x="250" y="40" width="110" height="120" rx="6" fill="${C.skyLow}" stroke="#8a6244" stroke-width="6"/>
          <circle cx="270" cy="60" r="1.6" fill="#fff"/><circle cx="340" cy="72" r="1.4" fill="#fff"/><circle cx="268" cy="140" r="1.5" fill="#fff"/><circle cx="342" cy="146" r="1.6" fill="#fff"/>
          <path d="M305,40 V160 M250,100 H360" stroke="#8a6244" stroke-width="4"/>
          ${moonFace(305, 100, 24, { mood: 'sleepy' })}
          <rect y="255" width="400" height="45" fill="#3a3558"/>
          ${bed(150, 272, 1.7)}
          ${dZ(170, 150, 20)}`, { seed: 68, showMoon: false }),
      },
    ],
  },
);
