// Daily stories batch t (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with t to avoid clashing with other batches).
// Pinocchio: a wooden boy; nose = how long his nose is.
function tPino(x, y, s = 1, { nose = 6, arms = 'down', eyes = 'open', real = false } = {}) {
  const skin = real ? C.skin : '#e8b98a';
  return `${person(x, y, s, { skin, hair: '#4a2e1e', top: '#d9473f', dress: false, legs: '#e8c84a', hat: 'cap', hatColor: '#3f7a4a', arms, eyes })}
    <path d="M${x + 2 * s},${y - 59 * s} h${nose * s}" stroke="${skin}" stroke-width="${3.4 * s}" stroke-linecap="round"/>`;
}
function tGepetto(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#6a5a8a', hairStyle: 'bald', hair: C.hairGray, beard: '#e8e4dc', glasses: true, ...o });
}
function tWorkshop() {
  let tools = '';
  for (let i = 0; i < 4; i++) tools += `<rect x="${250 + i * 26}" y="70" width="6" height="${30 + (i % 2) * 14}" rx="2" fill="#7a7a86"/>`;
  return `<rect x="240" y="60" width="120" height="8" fill="#9a6b3f"/>${tools}`;
}
// Inside the whale: a dark curved belly with a little candle.
function tBelly() {
  return `<rect width="400" height="300" fill="#3a2430"/><path d="M0,40 Q200,-20 400,40 V0 H0 Z" fill="#5a3440"/><path d="M0,260 Q200,220 400,260 V300 H0 Z" fill="#5a3440"/>
    <rect x="196" y="200" width="8" height="22" fill="#f4f0e6"/><path d="M200,186 q6,8 0,14 q-6,-6 0,-14 Z" fill="#ffcf3f"/><circle cx="200" cy="196" r="30" fill="#ffcf3f" opacity=".15"/>`;
}
// Aladdin's magic lamp, and the genie rising from it in a puff of smoke.
function tLamp(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-8" rx="22" ry="10" fill="${C.gold}"/><path d="M18,-10 q18,-4 24,-14 l-4,-2 q-8,8 -20,8 Z" fill="${C.gold}"/>
    <path d="M-20,-10 q-14,-2 -14,-12 q0,-6 6,-6" stroke="${C.gold}" stroke-width="3" fill="none"/><ellipse cx="0" cy="-17" rx="10" ry="4" fill="#d9a83a"/><circle cx="0" cy="-22" r="3" fill="#d9a83a"/><rect x="-8" y="-2" width="16" height="4" rx="2" fill="#d9a83a"/></g>`;
}
function tGenie(x, y, s = 1, o = {}) {
  const smoke = `<path d="M${x - 4 * s},${y + 60 * s} q${-20 * s},${-20 * s} 0,${-36 * s} q${20 * s},${-14 * s} 0,${-30 * s}" stroke="#9fc4e8" stroke-width="${14 * s}" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return smoke + person(x, y, s, { adult: true, skin: '#6fa8dc', top: '#8a5ac4', tail: '#6fa8dc', hairStyle: 'bald', beard: '#2b2430', arms: 'up', ...o });
}
function tAladdin(x, y, s = 1, o = {}) {
  return person(x, y, s, { dress: false, top: '#f4f0e6', legs: '#c45a4a', hair: C.hairBlack, hat: 'cap', hatColor: '#c45a4a', ...o });
}
function tJasmine(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hairStyle: 'long', hair: C.hairBlack, top: '#4fb0a8', hat: 'crown', ...o });
}
function tSorcerer(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#3a2a4a', legs: '#2a1e2a', hat: 'pointy', hatColor: '#c43a3a', beard: C.hairBlack, ...o });
}
function tCave(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110,0 q0,-130 110,-130 q110,0 110,130 Z" fill="#8a7a6a"/><path d="M-50,0 q0,-70 50,-70 q50,0 50,70 Z" fill="#2e2420"/>
    ${[[-30, -10], [-10, -18], [12, -8], [28, -16]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6" fill="${C.gold}"/>`).join('')}</g>`;
}
function tPalace(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-70" width="140" height="70" fill="#f4ead8"/>
    <path d="M-40,-70 q40,-70 80,0 Z" fill="#e8c84a"/><path d="M-80,-70 v-30 q10,-22 20,0 v30 M60,-70 v-30 q10,-22 20,0 v30" fill="#f4ead8" stroke="#e8c84a" stroke-width="3"/>
    <path d="M-14,0 v-34 q14,-18 28,0 v34 Z" fill="#7a5a8a"/></g>`;
}
// Field furrows for the hare and hedgehog race.
function tField(y = 230) {
  let rows = `<rect y="${y}" width="400" height="${300 - y}" fill="#a8743f"/>`;
  for (let i = 0; i < 4; i++) rows += `<path d="M0,${y + 12 + i * 18} H400" stroke="#8b5a33" stroke-width="4"/>`;
  return rows;
}
// The brave little tailor: his belt says SEVEN AT ONE BLOW.
function tTailor(x, y, s = 1, o = {}) {
  return `${person(x, y, s, { adult: true, dress: false, top: '#5a8ac4', legs: '#4a4a5a', hair: C.hairBrown, hairStyle: 'curly', ...o })}
    <rect x="${x - 11 * s}" y="${y - 34 * s}" width="${22 * s}" height="${5 * s}" fill="#e8c84a"/>`;
}
function tGiant(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, dress: false, top: '#7a5a3a', legs: '#5a4a3a', hair: '#7a4a2a', beard: '#7a4a2a', ...o });
}
function tFlies(x, y) {
  return [[0, 0], [12, -8], [22, 4], [-10, -12], [6, 12], [-14, 6], [26, -12]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2.4" fill="#2a2a32"/>`).join('');
}
function tJam(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-8" width="40" height="10" rx="3" fill="#e8c88a"/><rect x="-18" y="-11" width="36" height="5" rx="2" fill="#c43a5a"/></g>`;
}

STORIES.push(
  {
    id: 'pinocchio',
    title: 'Pinocchio',
    zhTitle: '木偶奇遇記',
    category: 'folk',
    release: '2026-12-02',
    minutes: 6,
    cover: scene(`
      ${tWorkshop()}
      ${tGepetto(130, 272, 1.1)}
      ${tPino(240, 272, 1.05, { nose: 26 })}`, { seed: 1101, sky: 'indoor' }),
    pages: [
      {
        en: 'An old woodcarver named Geppetto made a puppet out of wood. He called him Pinocchio. "I wish you were a real boy," he said.',
        zh: '一位名叫傑佩托的老木匠，用木頭做了一個木偶。他叫他皮諾丘。「真希望你是個真正的男孩。」他說。',
        art: scene(`
          ${tWorkshop()}
          ${tGepetto(140, 272, 1.1, { arms: 'out' })}
          ${tPino(230, 272, 1, { eyes: 'closed' })}`, { seed: 1102, sky: 'indoor' }),
      },
      {
        en: 'That night, a fairy came. She touched the puppet with her wand, and Pinocchio could walk and talk!',
        zh: '那天晚上，一位仙子來了。她用魔杖碰了碰木偶，皮諾丘就會走路、會說話了！',
        art: scene(`
          ${tWorkshop()}
          ${jFairy(140, 272, 1)}${jSparkles(1103, 8, [160, 120, 300, 220])}
          ${tPino(250, 272, 1.1, { arms: 'up' })}`, { seed: 1103, sky: 'indoor' }),
      },
      {
        en: '"Be good and always tell the truth," said the fairy. "Then one day you will be a real boy."',
        zh: '「要乖，而且一定要說實話，」仙子說，「這樣有一天，你就會變成真正的男孩。」',
        art: scene(`
          ${tWorkshop()}
          ${jFairy(150, 272, 1)}
          ${tPino(250, 272, 1.1)}
          ${speech(170, 60, 120, 'Tell the truth!')}`, { seed: 1104, sky: 'indoor' }),
      },
      {
        en: 'But Pinocchio did not go to school. He went to see a puppet show and played all day. When the fairy asked where he had been, he told a lie.',
        zh: '可是皮諾丘沒有去上學。他跑去看木偶戲，玩了一整天。仙子問他去了哪裡，他說了謊。',
        art: scene(`
          ${ground(245, C.grassDay)}
          <rect x="230" y="110" width="140" height="120" fill="#c43a3a"/><rect x="245" y="125" width="110" height="80" fill="#3a2430"/>
          ${person(280, 200, 0.5, { top: '#4fb0a8' })}${person(320, 200, 0.5, { top: '#e8c84a' })}
          ${tPino(140, 266, 1.1, { arms: 'up' })}`, { seed: 1105, sky: 'day' }),
      },
      {
        en: 'His nose grew longer. He told another lie, and it grew even longer! "Every lie makes your nose grow," said the fairy.',
        zh: '他的鼻子變長了。他又說了一個謊，鼻子就變得更長！「每說一次謊，鼻子就會變長。」仙子說。',
        art: scene(`
          ${tWorkshop()}
          ${jFairy(310, 272, 1, { flip: true })}
          ${tPino(130, 272, 1.2, { nose: 60, eyes: 'closed' })}`, { seed: 1106, sky: 'indoor' }),
      },
      {
        en: 'Pinocchio said sorry, and his nose became small again. Then he heard sad news. Geppetto went to sea to look for him, and a huge whale swallowed him!',
        zh: '皮諾丘說了對不起，鼻子又變小了。這時他聽到一個壞消息：傑佩托出海去找他，被一條大鯨魚吞進肚子裡了！',
        art: scene(`
          ${sea(200, 1107)}
          ${whale(220, 220, 2)}
          ${tPino(70, 266, 0.9)}`, { seed: 1107, sky: 'dusk' }),
      },
      {
        en: 'Brave Pinocchio swam out to sea, and the whale swallowed him too. Inside, he found Geppetto! They lit a fire, the whale sneezed, and out they flew.',
        zh: '勇敢的皮諾丘游到海上，也被鯨魚吞了下去。他在鯨魚肚子裡找到了傑佩托！他們生了一把火，鯨魚打了個大噴嚏，就把他們噴出來了。',
        art: scene(`
          ${tBelly()}
          ${tGepetto(140, 262, 1, { arms: 'out' })}
          ${tPino(260, 262, 1, { arms: 'out' })}`, { seed: 1108, sky: 'indoor' }),
      },
      {
        en: 'Pinocchio took care of Geppetto every day and never told another lie. One morning he woke up as a real boy, and Geppetto hugged him tight.',
        zh: '皮諾丘每天照顧傑佩托，再也沒有說過謊。有一天早上，他醒來時變成了一個真正的男孩，傑佩托緊緊地抱住了他。',
        art: scene(`
          ${tWorkshop()}
          ${tGepetto(170, 272, 1.1, { arms: 'out' })}
          ${tPino(230, 272, 1.1, { nose: 3, real: true, arms: 'up' })}
          ${jSparkles(1109, 6, [180, 120, 300, 200])}`, { seed: 1109, sky: 'indoor' }),
      },
    ],
  },
  {
    id: 'aladdin',
    title: 'Aladdin and the Magic Lamp',
    zhTitle: '阿拉丁神燈',
    category: 'folk',
    release: '2026-12-03',
    minutes: 6,
    cover: scene(`
      ${ground(250, '#e8cf8f')}
      ${tLamp(150, 256, 1.6)}
      ${tGenie(260, 180, 1.4)}
      ${tAladdin(80, 270, 1.1)}`, { seed: 1111, sky: 'dusk' }),
    pages: [
      {
        en: 'Aladdin was a poor boy who lived with his mother in a busy city in the desert.',
        zh: '阿拉丁是個窮苦的男孩，和媽媽住在沙漠裡一座熱鬧的城市。',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tPalace(300, 250, 0.9)}
          ${tAladdin(110, 270, 1.1)}
          ${person(170, 270, 1.1, { adult: true, hairStyle: 'bun', top: '#c4a87a', hair: C.hairBlack })}`, { seed: 1112, sky: 'day' }),
      },
      {
        en: 'One day a sorcerer came. "Go into this cave and bring me an old lamp," he said. "You may keep the gold."',
        zh: '有一天，來了一個巫師。「到這個山洞裡，幫我拿一盞舊油燈出來，」他說，「裡面的金子都給你。」',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tCave(290, 252, 1)}
          ${tSorcerer(110, 270, 1.1, { arms: 'out' })}
          ${tAladdin(180, 270, 1)}`, { seed: 1113, sky: 'day' }),
      },
      {
        en: 'Aladdin found the lamp, but the sorcerer would not help him climb out. The rock rolled shut, and Aladdin was trapped in the dark.',
        zh: '阿拉丁找到了油燈，可是巫師不肯拉他出來。大石頭滾過來把洞口關上，阿拉丁被困在黑漆漆的山洞裡。',
        art: scene(`
          <rect width="400" height="300" fill="#2e2420"/>
          ${[[60, 250], [120, 262], [300, 255], [340, 266]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="8" fill="${C.gold}"/>`).join('')}
          ${tAladdin(200, 270, 1.1, { eyes: 'closed' })}${tLamp(250, 260, 0.9)}`, { seed: 1114, sky: 'indoor' }),
      },
      {
        en: 'He rubbed the dusty lamp to clean it. Whoosh! Out came a giant genie. "I am the genie of the lamp. What is your wish?"',
        zh: '他擦擦滿是灰塵的油燈，想把它擦乾淨。咻！一個巨大的精靈冒了出來。「我是神燈精靈。你有什麼願望？」',
        art: scene(`
          <rect width="400" height="300" fill="#2e2420"/>
          ${tLamp(150, 262, 1.2)}
          ${tGenie(250, 190, 1.5)}
          ${tAladdin(90, 270, 1, { arms: 'up' })}`, { seed: 1115, sky: 'indoor' }),
      },
      {
        en: '"Please take me home," said Aladdin. In a flash, he was home with his mother. With the genie\'s help, they never went hungry again.',
        zh: '「請帶我回家。」阿拉丁說。一眨眼，他就回到家和媽媽在一起了。有了精靈幫忙，他們再也沒有餓過肚子。',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tAladdin(130, 270, 1.1, { arms: 'up' })}
          ${person(190, 270, 1.1, { adult: true, hairStyle: 'bun', top: '#c4a87a', hair: C.hairBlack, arms: 'up' })}
          ${tGenie(300, 170, 1.1)}${jSparkles(1116, 6, [100, 80, 260, 180])}`, { seed: 1116, sky: 'day' }),
      },
      {
        en: 'Aladdin met the kind princess, and they fell in love. The genie built them a beautiful palace, and they were married.',
        zh: '阿拉丁認識了善良的公主，兩人相愛了。精靈為他們蓋了一座美麗的宮殿，他們就結婚了。',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tPalace(200, 250, 1.3)}
          ${tAladdin(150, 272, 1)}${tJasmine(250, 272, 1)}`, { seed: 1117, sky: 'day' }),
      },
      {
        en: 'But the sorcerer came back. "New lamps for old!" he called. The princess did not know the secret, and she gave him the magic lamp.',
        zh: '可是巫師回來了。「用新燈換舊燈喔！」他喊著。公主不知道神燈的祕密，就把神燈給了他。',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tPalace(320, 250, 0.8)}
          ${tSorcerer(120, 270, 1.1, { arms: 'out' })}${tLamp(170, 210, 0.8)}
          ${tJasmine(230, 272, 1)}
          ${speech(120, 120, 130, 'New lamps for old!')}`, { seed: 1118, sky: 'day' }),
      },
      {
        en: 'Clever Aladdin crept in while the sorcerer slept and took the lamp back. The genie sent the sorcerer far away, and Aladdin and the princess lived happily ever after.',
        zh: '聰明的阿拉丁趁巫師睡著時偷偷溜進去，把神燈拿了回來。精靈把巫師送到很遠很遠的地方，阿拉丁和公主從此過著幸福快樂的日子。',
        art: scene(`
          ${ground(250, '#e8cf8f')}
          ${tPalace(200, 250, 1.3)}
          ${tAladdin(130, 272, 1, { arms: 'up' })}${tLamp(160, 222, 0.6)}${tJasmine(260, 272, 1, { arms: 'up' })}
          ${jSparkles(1119, 8, [60, 40, 340, 140])}`, { seed: 1119, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'hare-and-hedgehog',
    title: 'The Hare and the Hedgehog',
    zhTitle: '兔子和刺蝟賽跑',
    category: 'grimm',
    release: '2026-12-04',
    minutes: 5,
    cover: scene(`
      ${tField(230)}
      ${bunny(130, 240, 1.4)}
      ${hedgehog(280, 244, 1.3, { flip: true })}`, { seed: 1121, sky: 'day' }),
    pages: [
      {
        en: 'One sunny morning, a little hedgehog went out to look at his turnip field.',
        zh: '一個晴朗的早上，一隻小刺蝟出門去看看他的蘿蔔田。',
        art: scene(`
          ${tField(230)}
          ${hedgehog(200, 244, 1.3)}`, { seed: 1122, sky: 'day' }),
      },
      {
        en: 'There he met the hare. "Your legs are so short and crooked," laughed the hare. "You must be very slow."',
        zh: '他在那裡遇到了野兔。「你的腿又短又彎，」野兔笑著說，「你一定跑得很慢。」',
        art: scene(`
          ${tField(230)}
          ${hedgehog(150, 244, 1.2)}
          ${bunny(260, 240, 1.4, { flip: true })}
          ${speech(260, 120, 80, 'Ha ha!')}`, { seed: 1123, sky: 'day' }),
      },
      {
        en: '"Let us have a race," said the hedgehog. "Down the field and back. I think I can win." The hare laughed even more.',
        zh: '「我們來賽跑吧，」刺蝟說，「跑到田的另一頭。我覺得我會贏。」野兔笑得更大聲了。',
        art: scene(`
          ${tField(230)}
          ${hedgehog(150, 244, 1.2)}
          ${bunny(260, 240, 1.4, { flip: true })}
          ${speech(150, 140, 90, 'A race!')}`, { seed: 1124, sky: 'day' }),
      },
      {
        en: 'The hedgehog ran home and told his wife his plan. She looked just like him. "Wait at the far end of the field," he said.',
        zh: '刺蝟跑回家，把計畫告訴太太。她長得跟他一模一樣。「你到田的另一頭等著。」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${hedgehog(160, 262, 1.2)}${hedgehog(240, 262, 1.2, { flip: true })}
          ${speech(200, 140, 90, 'A plan!')}`, { seed: 1125, sky: 'day' }),
      },
      {
        en: '"Ready, steady, go!" The hare ran like the wind. The hedgehog took only three steps and hid in the furrow.',
        zh: '「預備，開始！」野兔像風一樣衝出去。刺蝟只跑了三步，就躲進田溝裡。',
        art: scene(`
          ${tField(230)}
          ${bunny(300, 240, 1.3)}
          <path d="M210,226 h50 M230,214 h40 M250,236 h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
          ${hedgehog(80, 260, 0.9, { eyes: 'closed' })}`, { seed: 1126, sky: 'day' }),
      },
      {
        en: 'When the hare reached the end, Mrs. Hedgehog popped up. "I am here already!" The hare could not believe it.',
        zh: '野兔跑到終點時，刺蝟太太冒了出來。「我已經到了！」野兔簡直不敢相信。',
        art: scene(`
          ${tField(230)}
          ${bunny(220, 240, 1.3, { flip: false })}
          ${hedgehog(320, 248, 1.1, { flip: true })}
          ${speech(260, 140, 110, 'I am here already!')}`, { seed: 1127, sky: 'day' }),
      },
      {
        en: '"Again!" cried the hare, and he ran back. But the hedgehog was waiting there too. They raced again and again, until the hare was too tired to run.',
        zh: '「再比一次！」野兔大叫，又跑了回去。可是刺蝟也在那裡等著他。他們比了一次又一次，直到野兔累得跑不動了。',
        art: scene(`
          ${tField(230)}
          ${hedgehog(80, 248, 1.1)}
          ${bunny(200, 244, 1.3, { eyes: 'closed' })}
          ${speech(80, 140, 90, 'Here I am!')}`, { seed: 1128, sky: 'dusk' }),
      },
      {
        en: 'The hare never laughed at short legs again. And the two hedgehogs walked home together, smiling all the way.',
        zh: '野兔再也不敢笑別人腿短了。兩隻刺蝟一起走回家，一路上都笑咪咪的。',
        art: scene(`
          ${ground(245, C.grassDay)}${flowers(1129)}
          ${hedgehog(170, 262, 1.1)}${hedgehog(230, 262, 1.1)}
          ${bunny(340, 266, 0.9, { flip: true, eyes: 'closed' })}`, { seed: 1129, sky: 'dusk' }),
      },
    ],
  },
  {
    id: 'brave-little-tailor',
    title: 'The Brave Little Tailor',
    zhTitle: '勇敢的小裁縫',
    category: 'grimm',
    release: '2026-12-05',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${tGiant(290, 270, 2.2)}
      ${tTailor(110, 270, 1.1, { arms: 'up' })}`, { seed: 1131, sky: 'day' }),
    pages: [
      {
        en: 'A little tailor sat sewing by his window. He put some sweet jam on his bread, and seven flies came buzzing around it.',
        zh: '一個小裁縫坐在窗邊縫衣服。他在麵包上塗了甜甜的果醬，結果七隻蒼蠅嗡嗡嗡飛了過來。',
        art: scene(`
          <rect x="60" y="210" width="280" height="12" rx="4" fill="#9a6b3f"/>
          ${tJam(250, 210, 1.2)}${tFlies(255, 180)}
          ${tTailor(140, 272, 1.1)}`, { seed: 1132, sky: 'indoor' }),
      },
      {
        en: 'Swat! He hit them all with one blow. "Seven at one blow!" he cried. He was so proud that he put the words on his belt.',
        zh: '啪！他一下子就把牠們全打中了。「一下打死七個！」他大叫。他好得意，還把這句話寫在腰帶上。',
        art: scene(`
          <rect x="60" y="210" width="280" height="12" rx="4" fill="#9a6b3f"/>
          ${tJam(250, 210, 1.2)}
          ${tTailor(160, 272, 1.2, { arms: 'up' })}
          ${speech(170, 60, 140, 'Seven at one blow!')}`, { seed: 1133, sky: 'indoor' }),
      },
      {
        en: 'Then he went out to see the world. On a mountain he met a giant. The giant read the belt and thought he had beaten seven men!',
        zh: '接著他出門去看看世界。在一座山上，他遇到一個巨人。巨人看了腰帶，以為他一下子打敗了七個人！',
        art: scene(`
          ${ground(245, C.grassDay)}
          <path d="M0,245 L120,120 L240,245 Z" fill="#8a9a7a"/>
          ${tGiant(290, 270, 2.2)}
          ${tTailor(120, 270, 1)}`, { seed: 1134, sky: 'day' }),
      },
      {
        en: 'The giant squeezed a stone until water came out. The tailor squeezed a soft cheese from his pocket, and even more water came out!',
        zh: '巨人用力捏一顆石頭，捏到流出水來。小裁縫從口袋拿出一塊軟起司一捏，流出更多水來！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tGiant(290, 270, 2.2, { arms: 'out' })}${pStone(330, 170, 1.4)}
          ${tTailor(120, 270, 1, { arms: 'out' })}${lCheese(140, 205, 0.6)}`, { seed: 1135, sky: 'day' }),
      },
      {
        en: 'The giant threw a stone very high. The tailor threw a little bird, and it flew away and never came down. "You win," said the giant.',
        zh: '巨人把一顆石頭丟得好高。小裁縫丟出一隻小鳥，小鳥飛走了，再也沒有掉下來。「你贏了。」巨人說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${tGiant(290, 270, 2.2)}
          ${tTailor(120, 270, 1, { arms: 'up' })}${lBird(170, 80, 1.2)}`, { seed: 1136, sky: 'day' }),
      },
      {
        en: 'The king heard about the tailor. "Two wild giants scare my people," he said. "Stop them, and you may marry my daughter."',
        zh: '國王聽說了小裁縫的事。「有兩個野蠻的巨人一直嚇我的人民，」他說，「如果你能制伏他們，就可以娶我的女兒。」',
        art: scene(`
          ${castle(200, 240, 1)}
          ${person(120, 270, 1.1, { adult: true, dress: false, top: '#7a3a9a', hat: 'crown', beard: C.hairGray, hair: C.hairGray })}
          ${tTailor(280, 270, 1)}`, { seed: 1137, sky: 'day' }),
      },
      {
        en: 'The tailor found the giants asleep under a tree. He climbed up and dropped stones on them. Each giant thought the other one did it!',
        zh: '小裁縫發現兩個巨人在樹下睡覺。他爬上樹，把石頭丟到他們身上。兩個巨人都以為是對方丟的！',
        art: scene(`
          ${tree(200, 246, 2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${tGiant(90, 272, 1.6, { eyes: 'closed' })}${tGiant(320, 272, 1.6, { eyes: 'closed' })}
          ${tTailor(200, 175, 0.7)}${pStone(150, 190, 1)}`, { seed: 1138, sky: 'day' }),
      },
      {
        en: 'The giants argued and stomped off over the hills, and they never came back. The little tailor married the princess and became a king.',
        zh: '兩個巨人吵了起來，氣沖沖翻過山走了，再也沒有回來。小裁縫娶了公主，還當上了國王。',
        art: scene(`
          ${castle(200, 236, 0.9)}
          ${tTailor(160, 270, 1, { hat: 'crown' })}
          ${person(240, 270, 1, { adult: true, hairStyle: 'long', hair: C.hairGold, top: '#e88aa8', hat: 'crown' })}`, { seed: 1139, sky: 'dusk' }),
      },
    ],
  },
);
