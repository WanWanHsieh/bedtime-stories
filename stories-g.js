// Classic stories batch g. Appends to STORIES from stories.js.
// Small helpers (prefixed g) kept in this file.
const gDay = () => `<rect width="400" height="300" fill="#f4b94a" opacity=".12"/>`;
const gZ = (x, y, s = 18) => `<text x="${x}" y="${y}" font-size="${s}" fill="${C.cream}" opacity=".75" font-family="Andika, sans-serif">z z z</text>`;
const gWind = (x, y, w = 70) => [0, 14, 28].map((d, k) => `<path d="M${x},${y + d} h${w - k * 10} q10,0 10,-7 q0,-6 -8,-5" stroke="${C.cream}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".6"/>`).join('');
const gFinish = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-3" y="-80" width="6" height="80" fill="#e6e0d0"/>
  <rect x="3" y="-80" width="36" height="20" fill="#fff"/>
  ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${3 + i * 6}" y="${-80 + (i % 2) * 10}" width="6" height="10" fill="${C.ink}"/>`).join('')}
  </g>`;
let gNetN = 0;
const gNet = (x, y, s = 1) => {
  const id = 'gnet' + (gNetN++);
  let l = '';
  for (let i = -140; i <= 140; i += 14) l += `<path d="M${i},0 L${i + 90},-90 M${i},-90 L${i + 90},0" stroke="#e8d9ae" stroke-width="1.6" fill="none"/>`;
  const dome = 'M-62,0 Q-62,-95 0,-95 Q62,-95 62,0 Z';
  return `<g transform="translate(${x} ${y}) scale(${s})"><clipPath id="${id}"><path d="${dome}"/></clipPath>
    <path d="${dome}" fill="#e8d9ae" opacity=".12"/><g clip-path="url(#${id})" opacity=".8">${l}</g>
    <path d="${dome}" stroke="#e8d9ae" stroke-width="2.5" fill="none"/></g>`;
};
const gTable = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-44" width="140" height="8" rx="3" fill="#a87b4f"/>
  <rect x="-62" y="-36" width="7" height="36" fill="#8a6244"/><rect x="55" y="-36" width="7" height="36" fill="#8a6244"/></g>`;
const gGirlInBed = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${bed(0, 0, 1, '#e8869a')}
  <circle cx="-37" cy="-36" r="9" fill="${C.skin}"/>
  <path d="M-46,-37 Q-46,-48 -37,-47 Q-28,-48 -28,-37 Q-34,-42 -46,-37 Z" fill="${C.hairGold}"/>
  <path d="M-41,-35 q2,2 4,0 M-35,-35 q2,2 4,0" stroke="${C.ink}" stroke-width="1.2" fill="none"/>
  <rect x="-26" y="-33" width="80" height="24" rx="7" fill="#e8869a"/></g>`;

STORIES.push(
  {
    id: 'tortoise-and-hare',
    title: 'The Tortoise and the Hare',
    zhTitle: '龜兔賽跑',
    category: 'aesop',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${gFinish(330, 245)}
      ${bunny(100, 262, 1.1, { fur: '#c9a27e' })}
      ${turtle(230, 262, 1.5)}`, { seed: 101, sky: 'day' }),
    pages: [
      {
        en: 'Hare was the fastest animal in the forest. He liked to tell everyone, "I am so fast! No one can run like me!"',
        zh: '兔子是森林裡跑得最快的動物。他很愛告訴大家：「我好快！沒有人跑得像我一樣快！」',
        art: scene(`
          ${tree(50, 250, 1.2, C.treeDay)}${tree(360, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(210, 262, 1.5, { fur: '#c9a27e' })}`, { seed: 102, sky: 'day' }),
      },
      {
        en: '"I am slow," said Tortoise, "but I can win a race." Hare laughed and laughed. "You? Ha ha! Let us see!"',
        zh: '「我很慢，」烏龜說，「可是我可以贏一場比賽。」兔子哈哈大笑。「你嗎？哈哈！那就來比比看！」',
        art: scene(`
          ${tree(360, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(110, 262, 1.4, { fur: '#c9a27e', eyes: 'closed' })}
          ${turtle(280, 262, 1.5, { flip: true })}`, { seed: 103, sky: 'day' }),
      },
      {
        en: 'The next morning, the animals came to watch. The race was from the big tree to the red flag on the hill.',
        zh: '第二天早上，動物們都來看比賽。比賽是從大樹跑到山丘上的紅旗。',
        art: scene(`
          ${tree(40, 255, 1.3, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${gFinish(350, 250)}
          ${bunny(85, 264, 1.1, { fur: '#c9a27e' })}
          ${turtle(190, 264, 1.2)}
          ${duck(265, 266, 0.8, { flip: true })}`, { seed: 104, sky: 'day' }),
      },
      {
        en: '"Ready, set, go!" Hare ran off like the wind. Tortoise walked step by step. He did not stop.',
        zh: '「各就各位，預備，開始！」兔子像風一樣跑走了。烏龜一步一步慢慢走，他沒有停下來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${gWind(150, 190, 70)}
          ${bunny(300, 262, 1.1, { fur: '#c9a27e' })}
          ${turtle(80, 264, 1.4)}`, { seed: 105, sky: 'day' }),
      },
      {
        en: 'Soon Hare was far, far ahead. He looked back. He could not see Tortoise. "I have lots of time," he said. "I will take a nap."',
        zh: '不一會兒，兔子已經遠遠領先。他回頭看，看不到烏龜。「我有很多時間，」他說，「我來睡個午覺。」',
        art: scene(`
          ${tree(260, 262, 1.8, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(170, 264, 1.2, { fur: '#c9a27e', flip: true })}
          ${turtle(40, 266, 0.6)}`, { seed: 106, sky: 'day' }),
      },
      {
        en: 'Hare lay down under a big tree and fell asleep. Zzz. Tortoise kept walking, slow and steady, right past him.',
        zh: '兔子躺在大樹下，睡著了。呼呼呼。烏龜繼續走，不快也不停，從他身邊走了過去。',
        art: scene(`
          ${tree(300, 262, 1.8, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(300, 266, 1.2, { fur: '#c9a27e', eyes: 'closed' })}
          ${gZ(345, 205)}
          ${turtle(130, 266, 1.4)}`, { seed: 107, sky: 'day' }),
      },
      {
        en: 'Tortoise was tired, but he did not give up. He could see the red flag on the hill. The animals cheered, "Come on, Tortoise!"',
        zh: '烏龜很累，可是他沒有放棄。他看見山丘上的紅旗了。動物們大聲加油：「加油，烏龜！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${gFinish(350, 250)}
          ${turtle(240, 266, 1.5)}
          ${duck(110, 268, 0.9)}${sheep(60, 266, 0.9)}`, { seed: 108, sky: 'day' }),
      },
      {
        en: 'Then Hare woke up. He jumped up and ran as fast as he could. But it was too late. Tortoise had already crossed the line!',
        zh: '這時兔子醒了。他跳起來，用最快的速度跑。可是太晚了，烏龜已經跑過終點線了！',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${gFinish(330, 250)}
          ${turtle(290, 266, 1.5)}
          ${bunny(130, 264, 1.1, { fur: '#c9a27e' })}
          ${gWind(30, 190, 60)}`, { seed: 109, sky: 'day' }),
      },
      {
        en: '"You win, Tortoise," said Hare. "I am sorry I laughed at you." Tortoise smiled. "Slow and steady wins the race."',
        zh: '「你贏了，烏龜，」兔子說，「對不起，我笑了你。」烏龜笑了笑。「慢慢來、不放棄，就能贏。」',
        art: scene(`
          ${tree(350, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bunny(110, 264, 1.4, { fur: '#c9a27e' })}
          ${turtle(260, 266, 1.6, { flip: true })}`, { seed: 110, sky: 'day' }),
      },
      {
        en: 'That night, the two friends lay down side by side under the stars. They were tired and happy. Good night, Hare. Good night, Tortoise.',
        zh: '那天晚上，兩個好朋友並排躺在星星底下。他們又累又開心。晚安，兔子。晚安，烏龜。',
        art: scene(`
          ${ground(235)}
          ${bunny(160, 262, 1.3, { fur: '#c9a27e', eyes: 'closed' })}
          ${turtle(250, 264, 1.5, { flip: true, eyes: 'closed' })}
          ${gZ(190, 170)}`, { seed: 111 }),
      },
    ],
  },
  {
    id: 'lion-and-mouse',
    title: 'The Lion and the Mouse',
    zhTitle: '獅子與老鼠',
    category: 'aesop',
    minutes: 5,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${lion(150, 264, 1.6)}
      ${mouse(290, 264, 1.6, { flip: true })}`, { seed: 121, sky: 'day' }),
    pages: [
      {
        en: 'One warm afternoon, a big lion lay down under a tree and fell asleep. He was the king of the forest.',
        zh: '一個溫暖的下午，一隻大獅子躺在樹下睡著了。他是森林裡的大王。',
        art: scene(`
          ${tree(310, 255, 1.6, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${lion(190, 266, 1.6, { eyes: 'closed' })}
          ${gZ(235, 150)}`, { seed: 122, sky: 'day' }),
      },
      {
        en: 'A tiny mouse ran past. She did not see the lion, and she ran right over his big paw. The lion woke up. "Who is this?" he said.',
        zh: '一隻小小的老鼠跑過來。她沒看到獅子，一路跑過他的大腳掌。獅子醒了。「這是誰呀？」他說。',
        art: scene(`
          ${tree(340, 255, 1.4, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${lion(270, 266, 1.6, { flip: true })}
          ${mouse(95, 266, 1.8)}`, { seed: 123, sky: 'day' }),
      },
      {
        en: '"Please let me go," said the mouse. "One day I will help you." The lion laughed. "You are so small. How can you help me?"',
        zh: '「請放我走，」老鼠說，「總有一天我會幫你。」獅子笑了。「你那麼小，怎麼幫我呢？」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${lion(120, 266, 1.6)}
          ${mouse(300, 266, 1.8, { flip: true })}`, { seed: 124, sky: 'day' }),
      },
      {
        en: 'But the lion had a kind heart. He lifted his paw and let the mouse go. "Thank you, thank you!" she said, and ran home.',
        zh: '不過獅子心地很好。他抬起腳掌，讓老鼠走了。「謝謝你，謝謝你！」她說，然後跑回家。',
        art: scene(`
          ${tree(50, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${lion(120, 266, 1.5)}
          ${mouse(300, 266, 1.4)}
          ${gWind(220, 235, 40)}`, { seed: 125, sky: 'day' }),
      },
      {
        en: 'A few days later, the lion walked through the forest. Oh no! A hunter had left a big net, and the lion was stuck inside.',
        zh: '幾天以後，獅子走在森林裡。糟了！獵人留下一張大網，獅子被困在裡面了。',
        art: scene(`
          ${tree(40, 255, 1.3, C.treeDay)}${tree(365, 255, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${lion(200, 266, 1.4)}
          ${gNet(200, 275, 1.6)}`, { seed: 126, sky: 'day' }),
      },
      {
        en: '"Help!" called the lion in a big, sad voice. The little mouse heard him. She came running as fast as she could.',
        zh: '「救命！」獅子用又大又難過的聲音喊。小老鼠聽到了。她用最快的速度跑過來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${lion(250, 266, 1.4, { flip: true })}
          ${gNet(250, 275, 1.6)}
          ${mouse(70, 266, 1.6)}`, { seed: 127, sky: 'day' }),
      },
      {
        en: '"Do not worry, Lion," said the mouse. "I am here." She began to chew the ropes. Nibble, nibble, nibble.',
        zh: '「別擔心，獅子，」老鼠說，「我來了。」她開始咬繩子。啃，啃，啃。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${lion(250, 266, 1.4, { flip: true })}
          ${gNet(250, 275, 1.6)}
          ${mouse(135, 268, 1.6)}`, { seed: 128, sky: 'day' }),
      },
      {
        en: 'Soon the ropes came apart, and the net fell open. The lion was free! "You were right," he said. "Small friends can be big helpers."',
        zh: '不久，繩子斷了，網子散開來。獅子自由了！「你說得對，」他說，「小朋友也能幫大忙。」',
        art: scene(`
          ${tree(350, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          <path d="M60,270 Q130,262 200,272" stroke="#d8c9a0" stroke-width="2" fill="none" opacity=".6"/>
          ${lion(120, 266, 1.5)}
          ${mouse(260, 266, 1.8, { flip: true })}`, { seed: 129, sky: 'day' }),
      },
      {
        en: 'From that day on, the lion and the mouse were best friends. They walked together under the stars and talked about their day.',
        zh: '從那天起，獅子和老鼠成了最好的朋友。他們一起在星星底下散步，聊著今天發生的事。',
        art: scene(`
          ${tree(40, 255, 1.1)}${tree(365, 255, 1)}
          ${ground(245)}
          ${lion(150, 266, 1.4)}
          ${mouse(260, 266, 1.6)}`, { seed: 130 }),
      },
      {
        en: 'Now it was time to sleep. The big lion and the little mouse lay close together. Good night, Lion. Good night, Mouse.',
        zh: '現在是睡覺的時間了。大獅子和小老鼠靠在一起躺著。晚安，獅子。晚安，老鼠。',
        art: scene(`
          ${ground(235)}
          ${lion(180, 266, 1.5, { eyes: 'closed' })}
          ${mouse(270, 268, 1.6, { flip: true, eyes: 'closed' })}
          ${gZ(150, 150)}`, { seed: 131 }),
      },
    ],
  },
  {
    id: 'three-little-pigs',
    title: 'The Three Little Pigs',
    zhTitle: '三隻小豬',
    category: 'folk',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${cottage(300, 262, 1.4)}
      ${pig(70, 264, 1.4)}${pig(140, 266, 1.3)}${pig(205, 268, 1.2)}`, { seed: 141, sky: 'day' }),
    pages: [
      {
        en: 'Once upon a time, three little pigs left home. It was time to build a house of their own. Mama Pig waved good-bye.',
        zh: '很久很久以前，三隻小豬離開了家。是時候蓋自己的房子了。豬媽媽揮手跟他們說再見。',
        art: scene(`
          ${tree(50, 255, 1.2, C.treeDay)}${tree(355, 255, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${pig(100, 264, 1.5)}${pig(205, 266, 1.4)}${pig(300, 268, 1.3)}`, { seed: 142, sky: 'day' }),
      },
      {
        en: 'The first little pig was in a hurry. He made a house of straw. It was done in one day. "Now I can play!" he said.',
        zh: '第一隻小豬很急。他用稻草蓋了一間房子，一天就蓋好了。「現在我可以玩了！」他說。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(260, 264, 1.8, { material: 'straw' })}
          ${pig(110, 266, 1.6)}`, { seed: 143, sky: 'day' }),
      },
      {
        en: 'The second little pig made a house of sticks. It took a little more time. "That is good enough," he said, and went to play.',
        zh: '第二隻小豬用樹枝蓋房子。花了多一點點時間。「這樣就夠好了，」他說，然後去玩了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(260, 264, 1.8, { material: 'sticks' })}
          ${pig(110, 266, 1.6)}`, { seed: 144, sky: 'day' }),
      },
      {
        en: 'The third little pig worked all day. He made a house of bricks, one by one. It was hard work, but it was a strong, warm house.',
        zh: '第三隻小豬工作了一整天。他用磚頭一塊一塊蓋房子。這工作很辛苦，但那是一間堅固又溫暖的房子。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(260, 264, 1.8, { material: 'bricks' })}
          ${pig(110, 266, 1.6)}`, { seed: 145, sky: 'day' }),
      },
      {
        en: 'One evening, a wolf came to the house of straw. "Little pig, let me in!" "No, no!" "Then I will huff and I will puff, and I will blow your house down!"',
        zh: '一天傍晚，一隻狼來到稻草房子。「小豬，讓我進去！」「不要，不要！」「那我要呼呼地吹氣，把你的房子吹倒！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(290, 264, 1.8, { material: 'straw' })}
          ${wolf(100, 268, 1.3)}
          ${gWind(175, 205, 70)}
          ${pig(235, 268, 0.9, { flip: true })}`, { seed: 146, sky: 'dusk' }),
      },
      {
        en: 'Whoosh! The straw house flew away. The little pig ran to his brother. Then the wolf came to the house of sticks. "I will huff and I will puff!"',
        zh: '咻！稻草房子飛走了。小豬跑去找哥哥。接著狼來到樹枝房子。「我要呼呼地吹氣！」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(300, 264, 1.7, { material: 'sticks' })}
          ${wolf(90, 268, 1.3)}
          ${gWind(165, 205, 70)}
          ${pig(250, 272, 0.9, { flip: true })}${pig(200, 274, 0.9, { flip: true })}`, { seed: 147, sky: 'dusk' }),
      },
      {
        en: 'Whoosh! The house of sticks fell down too. The two little pigs ran as fast as they could to the brick house of their brother.',
        zh: '咻！樹枝房子也倒了。兩隻小豬用最快的速度，跑到弟弟的磚頭房子。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(320, 264, 1.5, { material: 'bricks' })}
          <path d="M40,270 l26,-8 M80,274 l24,-10 M60,280 l28,-6" stroke="${C.stick}" stroke-width="5" stroke-linecap="round"/>
          ${pig(150, 270, 1.3)}${pig(230, 272, 1.3)}
          ${gWind(30, 195, 60)}`, { seed: 148, sky: 'dusk' }),
      },
      {
        en: 'The wolf came to the brick house. "I will huff and I will puff, and I will blow your house down!" The three pigs were safe inside.',
        zh: '狼來到磚頭房子。「我要呼呼地吹氣，把你的房子吹倒！」三隻小豬安安全全地待在裡面。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(290, 266, 2.2, { material: 'bricks' })}
          ${wolf(100, 268, 1.3)}
          ${gWind(170, 205, 70)}`, { seed: 149, sky: 'dusk' }),
      },
      {
        en: 'The wolf huffed and puffed, and huffed and puffed. But the brick house did not move. The wolf was so tired. He sat down.',
        zh: '狼呼呼地吹了又吹。可是磚頭房子動也不動。狼累壞了，他坐了下來。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${cottage(300, 266, 2.2, { material: 'bricks' })}
          ${wolf(130, 270, 1.3, { eyes: 'closed' })}
          <path d="M120,150 q6,-8 12,0 M150,155 q6,-8 12,0" stroke="${C.cream}" stroke-width="2" fill="none" opacity=".6"/>`, { seed: 150, sky: 'dusk' }),
      },
      {
        en: '"This house is too strong," said the wolf. He went home slowly. The three little pigs lay in their warm beds. Good night, little pigs.',
        zh: '「這間房子太堅固了，」狼說。他慢慢走回家。三隻小豬躺在溫暖的床上。晚安，小豬們。',
        art: scene(`
          ${ground(245)}
          ${cottage(110, 264, 1.8, { material: 'bricks' })}
          ${wolf(305, 268, 1.1, { flip: true })}
          ${pig(185, 266, 0.8, { eyes: 'closed' })}${pig(225, 268, 0.8, { eyes: 'closed' })}${pig(265, 270, 0.8, { eyes: 'closed' })}
          ${gZ(190, 190, 15)}`, { seed: 151 }),
      },
    ],
  },
  {
    id: 'goldilocks',
    title: 'Goldilocks and the Three Bears',
    zhTitle: '金髮女孩與三隻熊',
    category: 'folk',
    minutes: 6,
    cover: scene(`
      ${ground(245, C.grassDay)}
      ${bear(90, 264, 1.1)}${bear(160, 266, 0.9)}${bear(210, 268, 0.6)}
      ${person(310, 266, 1.3, { hairStyle: 'curly', hair: C.hairGold, top: '#e85d75' })}`, { seed: 161, sky: 'day' }),
    pages: [
      {
        en: 'Once upon a time, three bears lived in a little house in the forest. There was Papa Bear, Mama Bear, and Baby Bear.',
        zh: '很久很久以前，三隻熊住在森林裡的一間小房子。有熊爸爸、熊媽媽，還有熊寶寶。',
        art: scene(`
          ${tree(40, 255, 1.2, C.treeDay)}${tree(365, 255, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${bear(110, 264, 1.2)}${bear(200, 266, 1)}${bear(270, 268, 0.65)}`, { seed: 162, sky: 'day' }),
      },
      {
        en: 'One morning, Mama Bear made porridge. It was too hot to eat. "Let us go for a walk," said Papa Bear, "while it gets cool."',
        zh: '一天早上，熊媽媽煮了一鍋燕麥粥。粥太燙了，沒辦法吃。「我們去散步吧，」熊爸爸說，「等它涼一點。」',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${house(100, 255, 1.3)}
          ${bear(240, 266, 1.1)}${bear(310, 268, 0.9)}${bear(355, 270, 0.6)}`, { seed: 163, sky: 'day' }),
      },
      {
        en: 'A girl named Goldilocks came walking by. She saw the little house. The door was open. "Hello?" she called. No one was home.',
        zh: '一個叫金髮女孩的小女孩走過來。她看到那間小房子，門是開著的。「哈囉？」她喊。家裡沒有人。',
        art: scene(`
          ${tree(50, 255, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}
          ${house(290, 255, 1.4)}
          ${person(120, 266, 1.4, { hairStyle: 'curly', hair: C.hairGold, top: '#e85d75' })}`, { seed: 164, sky: 'day' }),
      },
      {
        en: 'On the table were three bowls of porridge. The big bowl was too hot. The middle bowl was too cold. The little bowl was just right!',
        zh: '桌上有三碗燕麥粥。大碗太燙，中碗太冷，小碗剛剛好！',
        art: scene(`
          
          ${gTable(200, 220, 1.7)}
          ${bowl(110, 138, 1.9, '#7c8fd1')}${bowl(205, 138, 1.5, '#8fd18f')}${bowl(275, 138, 1.1, '#f2c14e')}
          ${person(350, 268, 1.1, { hairStyle: 'curly', hair: C.hairGold, top: '#e85d75', flip: true })}`, { seed: 165, sky: 'indoor' }),
      },
      {
        en: 'Goldilocks ate it all up. Then she saw three chairs. The big chair was too hard. The middle chair was too soft. The little chair was just right.',
        zh: '金髮女孩把粥吃光了。接著她看見三張椅子。大椅子太硬，中椅子太軟，小椅子剛剛好。',
        art: scene(`
          
          ${chair(90, 264, 2.2)}${chair(170, 264, 1.7)}${chair(240, 264, 1.1)}
          ${person(330, 268, 1.3, { hairStyle: 'curly', hair: C.hairGold, top: '#e85d75', flip: true })}`, { seed: 166, sky: 'indoor' }),
      },
      {
        en: 'Goldilocks felt sleepy. Upstairs, she found three beds. The big bed was too high. The middle bed was too soft. The little bed was just right. She fell asleep.',
        zh: '金髮女孩覺得好睏。到了樓上，她發現三張床。大床太高，中床太軟，小床剛剛好。她睡著了。',
        art: scene(`
          
          ${bed(65, 266, 1.05, '#7c8fd1')}${bed(200, 266, 1, '#8fd18f')}
          ${gGirlInBed(335, 266, 0.85)}`, { seed: 167, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'The three bears came home. "Someone ate my porridge!" said Papa Bear. "Someone ate my porridge," said Mama Bear. "Someone ate it all up!" said Baby Bear.',
        zh: '三隻熊回到家。「有人吃了我的粥！」熊爸爸說。「有人吃了我的粥，」熊媽媽說。「有人把我的粥全吃光了！」熊寶寶說。',
        art: scene(`
          
          ${gTable(250, 220, 1.4)}
          ${bowl(190, 163, 1.5, '#7c8fd1')}${bowl(250, 163, 1.3, '#8fd18f')}${bowl(305, 163, 1, '#f2c14e')}
          ${bear(60, 266, 1.1)}${bear(125, 268, 0.9)}${bear(165, 270, 0.55)}`, { seed: 168, sky: 'indoor' }),
      },
      {
        en: 'The bears went upstairs. "Someone is sleeping in my bed!" said Baby Bear. There was a girl with golden hair, fast asleep.',
        zh: '熊一家走上樓。「有人睡在我的床上！」熊寶寶說。有一個金色頭髮的女孩，睡得好熟。',
        art: scene(`
          
          ${gGirlInBed(300, 266, 1.1)}
          ${bear(50, 268, 1.1)}${bear(112, 270, 0.9)}${bear(160, 272, 0.6)}`, { seed: 169, sky: 'indoor', showMoon: false }),
      },
      {
        en: 'Goldilocks woke up. "I am so sorry!" she said. The bears smiled. "It is okay," said Baby Bear. "Please knock next time." "I will," she said.',
        zh: '金髮女孩醒了。「真對不起！」她說。熊一家笑了。「沒關係，」熊寶寶說，「下次請先敲門。」「我會的，」她說。',
        art: scene(`
          
          ${person(110, 268, 1.5, { hairStyle: 'curly', hair: C.hairGold, top: '#e85d75', arms: 'up' })}
          ${bear(230, 266, 1.1, { flip: true })}${bear(295, 268, 0.9, { flip: true })}${bear(345, 270, 0.6, { flip: true })}`, { seed: 170, sky: 'indoor' }),
      },
      {
        en: 'Goldilocks went home and climbed into her own bed. The bears said good night too. The stars were out. Good night, Goldilocks.',
        zh: '金髮女孩回到家，爬上自己的床。熊一家也說了晚安。星星都出來了。晚安，金髮女孩。',
        art: scene(`
          <rect x="0" y="236" width="400" height="64" fill="#5a4a3a"/>
          ${gGirlInBed(200, 262, 1.4)}
          ${gZ(150, 150)}`, { seed: 171 }),
      },
    ],
  },
);
