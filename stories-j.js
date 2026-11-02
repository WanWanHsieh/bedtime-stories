// Daily stories batch j (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with j to avoid clashing with other batches).
const jDay = '<rect width="400" height="300" fill="#ffc87a" opacity=".2"/>';

function jSparkle(x, y, s = 1) {
  return wrap(x, y, s, false, `<polygon points="0,-9 2.4,-2.4 9,0 2.4,2.4 0,9 -2.4,2.4 -9,0 -2.4,-2.4" fill="#fff3b0"/>
    <circle r="12" fill="${C.star}" opacity=".18"/>`);
}
function jSparkles(seed, n = 8, box = [20, 40, 380, 220]) {
  const r = rng(seed);
  let o = '';
  for (let i = 0; i < n; i++) o += jSparkle(box[0] + r() * (box[2] - box[0]), box[1] + r() * (box[3] - box[1]), 0.5 + r() * 0.7);
  return o;
}
function jRoom(wall = '#5a4570', floor = '#36284a') {
  return `<rect width="400" height="300" fill="${wall}"/>
    <rect y="240" width="400" height="60" fill="${floor}"/><path d="M0,240H400" stroke="#241a38" stroke-width="3"/>`;
}
function jWindow(x, y, w, h, night = true) {
  return `<rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="4" fill="#d9b98f"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${night ? '#1d2b53' : '#8fc4ee'}"/>
    ${night ? `<circle cx="${x + w * 0.7}" cy="${y + h * 0.3}" r="6" fill="${C.moon}"/><circle cx="${x + w * 0.25}" cy="${y + h * 0.55}" r="1.6" fill="#fff"/>` : ''}
    <path d="M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}" stroke="#d9b98f" stroke-width="4"/>`;
}
function jHall(night = true) {
  return `<rect width="400" height="300" fill="${night ? '#6e5e84' : '#d8c4a0'}"/>
    <path d="M0,60H400 M0,120H400 M0,180H400" stroke="#5c4d72" stroke-width="2" opacity=".6"/>
    <path d="M40,238 V110 Q70,70 100,110 V238 Z M300,238 V110 Q330,70 360,110 V238 Z" fill="${night ? '#3c3052' : '#b98b5e'}"/>
    <path d="M52,238 V114 Q70,86 88,114 V238 Z M312,238 V114 Q330,86 348,114 V238 Z" fill="${night ? '#1d2b53' : '#8fc4ee'}"/>
    <rect y="238" width="400" height="62" fill="${night ? '#463652' : '#9a7048'}"/><path d="M0,238H400" stroke="#33253d" stroke-width="3"/>`;
}
function jChandelier(x, y) {
  return `<path d="M${x},0 V${y}" stroke="#c99a2a" stroke-width="2"/>
    <path d="M${x - 34},${y + 8} Q${x},${y + 24} ${x + 34},${y + 8}" stroke="#c99a2a" stroke-width="4" fill="none"/>
    ${[-30, -15, 0, 15, 30].map((d) => `<rect x="${x + d - 2}" y="${y - 6}" width="4" height="12" fill="#f4ecd8"/><circle cx="${x + d}" cy="${y - 10}" r="3.5" fill="${C.star}"/>`).join('')}`;
}
function jPumpkin(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <ellipse cx="0" cy="-24" rx="34" ry="24" fill="#f08a2a"/>
    <ellipse cx="-18" cy="-24" rx="14" ry="24" fill="#e57a1c"/><ellipse cx="18" cy="-24" rx="14" ry="24" fill="#e57a1c"/>
    <ellipse cx="0" cy="-24" rx="14" ry="24" fill="#f6a03e"/>
    <rect x="-3" y="-54" width="6" height="12" rx="2" fill="#4f8a3a"/>`);
}
// A coach: pumpkin=true is the fairy's golden pumpkin coach, false is the king's red coach.
function jPumpkinCoach(x, y, s = 1, { pumpkin = true } = {}) {
  const wheel = (cx) => `<circle cx="${cx}" cy="-14" r="14" fill="#7a5a2a"/><circle cx="${cx}" cy="-14" r="10" fill="none" stroke="${C.gold}" stroke-width="2.5"/>
    <path d="M${cx - 10},-14 h20 M${cx},-24 v20 M${cx - 7},-21 l14,14 M${cx - 7},-7 l14,-14" stroke="${C.gold}" stroke-width="1.5"/>`;
  const body = pumpkin
    ? `<ellipse cx="0" cy="-44" rx="46" ry="30" fill="#f4a63a"/>
       <ellipse cx="-22" cy="-44" rx="16" ry="30" fill="#e8921f"/><ellipse cx="22" cy="-44" rx="16" ry="30" fill="#e8921f"/>
       <ellipse cx="0" cy="-44" rx="16" ry="30" fill="#f8bb55"/>
       <rect x="-3" y="-80" width="6" height="12" rx="2" fill="#4f8a3a"/>`
    : `<rect x="-44" y="-62" width="88" height="46" rx="14" fill="#c9473f"/>
       <path d="M-44,-62 Q0,-84 44,-62" fill="${C.gold}"/><rect x="-44" y="-26" width="88" height="5" fill="${C.gold}"/>`;
  return wrap(x, y, s, false, `${wheel(-26)}${wheel(26)}${body}
    <rect x="-14" y="-56" width="28" height="22" rx="8" fill="${C.window}"/>
    <path d="M0,-56 v22" stroke="#e8b94a" stroke-width="2"/>
    <path d="M44,-30 h14" stroke="${C.gold}" stroke-width="3"/>`);
}
function jSlipper(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-13,0 Q-15,-9 -9,-13 L-4,-24 L2,-14 Q14,-12 16,0 Z" fill="#cfeeff" opacity=".9" stroke="#8fc8ee" stroke-width="1.5"/>
    <path d="M-10,-8 q4,-3 8,0" stroke="#fff" stroke-width="1.5" fill="none"/>
    <rect x="-13" y="-2" width="5" height="3" fill="#8fc8ee"/>
    <polygon points="14,-22 15.5,-18 20,-17 15.5,-15.5 14,-11 12.5,-15.5 8,-17 12.5,-18" fill="#fff3b0"/>`);
}
function jClock(x, y, r = 36) {
  return `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="${C.gold}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fbf6e8"/>
    ${Array.from({ length: 12 }, (_, k) => {
      const a = (Math.PI * 2 * k) / 12;
      return `<circle cx="${(x + Math.sin(a) * (r - 6)).toFixed(1)}" cy="${(y - Math.cos(a) * (r - 6)).toFixed(1)}" r="1.8" fill="${C.ink}"/>`;
    }).join('')}
    <path d="M${x},${y} V${y - r + 9} M${x},${y} V${y - r + 20}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="${C.ink}"/>`;
}
function jSteps() {
  return `<rect x="250" y="225" width="150" height="15" fill="#8d7ba6"/><rect x="290" y="210" width="110" height="15" fill="#9c8ab4"/>
    <rect x="330" y="195" width="70" height="15" fill="#aa98c2"/>`;
}
function jBroom(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 L12,-62" stroke="#9a6b3f" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-8,-2 L10,0 L6,-16 L-4,-14 Z" fill="#d9b24c"/>`);
}
// Fairy godmother: wings, long white hair, a wand with a spark. Arms are raised.
function jFairy(x, y, s = 1, { flip = false } = {}) {
  const wings = wrap(x, y, s, flip, `
    <ellipse cx="-26" cy="-86" rx="11" ry="26" fill="#cfe8ff" opacity=".7" transform="rotate(28 -26 -86)"/>
    <ellipse cx="26" cy="-86" rx="11" ry="26" fill="#cfe8ff" opacity=".7" transform="rotate(-28 26 -86)"/>
    <ellipse cx="-27" cy="-64" rx="8" ry="16" fill="#cfe8ff" opacity=".55" transform="rotate(52 -27 -64)"/>`);
  const wand = wrap(x, y, s, flip, `<path d="M18,-83 L38,-108" stroke="#8a6a3a" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="translate(39 -110)"><polygon points="0,-9 2.4,-2.4 9,0 2.4,2.4 0,9 -2.4,2.4 -9,0 -2.4,-2.4" fill="#fff3b0"/></g>`);
  return `${wings}${person(x, y, s, { adult: true, hairStyle: 'long', hair: '#efeff6', top: '#f4a7c2', arms: 'up', flip })}${wand}`;
}
const jCinder = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'bun', hair: C.hairGold, top: '#a89a86', ...o });
const jGownCinder = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'bun', hair: C.hairGold, top: '#7cc0f0', ...o });
const jSis1 = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'curly', hair: '#c0603a', top: '#e85d75', ...o });
const jSis2 = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'long', hair: C.hairBlack, top: '#c48fe8', ...o });
const jPrince = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'crown', top: '#4a6aa8', legs: '#33405a', ...o });
const jKing = (x, y, s, o = {}) => person(x, y, s, { adult: true, hat: 'crown', beard: C.hairGray, hair: C.hairGray, top: '#8a3a5a', ...o });
const jPrincess = (x, y, s, o = {}) => person(x, y, s, { hairStyle: 'long', hair: C.hairGold, hat: 'crown', top: '#e58fa3', ...o });
// Sleeping in a bed: only the head shows above the pillow (clipped), the blanket covers the rest.
let jClipN = 0;
function jSleeper(x, y, s = 1, o = {}, color = '#7c8fd1') {
  const id = `jclip${jClipN++}`;
  return wrap(x, y, s, false, `
    <clipPath id="${id}"><rect x="-70" y="-90" width="140" height="68"/></clipPath>
    <rect x="-60" y="-40" width="10" height="40" rx="3" fill="#8a6244"/>
    <rect x="50" y="-26" width="10" height="26" rx="3" fill="#8a6244"/>
    <rect x="-54" y="-24" width="108" height="14" rx="4" fill="#fff"/>
    <ellipse cx="-38" cy="-28" rx="16" ry="7" fill="#fff"/>
    <g clip-path="url(#${id})">${person(-38, 29, 1, { eyes: 'closed', ...o })}</g>
    <rect x="-22" y="-26" width="76" height="18" rx="6" fill="${color}"/>
    <path d="M-22,-22 h76" stroke="#fff" stroke-width="2" opacity=".4"/>`);
}
function jBeans(x, y, s = 1) {
  return wrap(x, y, s, false, [[-8, -2, -20], [0, -5, 10], [8, -1, 30], [-3, 3, 70], [5, 4, -40]].map(([bx, by, r]) =>
    `<ellipse cx="${bx}" cy="${by}" rx="4.5" ry="2.8" fill="#7ac35a" stroke="#4f8a3a" stroke-width="1" transform="rotate(${r} ${bx} ${by})"/>`).join(''));
}
function jBeanstalk(x, y0, y1, w = 14) {
  const n = Math.max(2, Math.round((y0 - y1) / 40));
  const step = (y0 - y1) / n;
  let d = `M${x},${y0}`;
  let leaves = '';
  for (let i = 1; i <= n; i++) {
    const yy = y0 - step * i;
    const dir = i % 2 ? 1 : -1;
    d += ` Q${x + dir * 20},${yy + step / 2} ${x},${yy}`;
    leaves += `<path d="M${x},${yy + 12} q${dir * 26},-18 ${dir * 40},2 q${dir * -18},14 ${dir * -40},-2 Z" fill="#4fa352"/>`;
  }
  return `<path d="${d}" stroke="#3a8a45" stroke-width="${w}" fill="none" stroke-linecap="round"/>
    <path d="${d}" stroke="#6bc26a" stroke-width="${w / 4}" fill="none" stroke-linecap="round" opacity=".6"/>${leaves}`;
}
function jCloudFloor() {
  return `<rect y="268" width="400" height="32" fill="${C.cloud}"/>${[20, 90, 170, 250, 330, 395].map((cx, k) => cloud(cx, 272, 1.5 + (k % 2) * 0.3)).join('')}`;
}
const jJack = (x, y, s, o = {}) => person(x, y, s, { dress: false, top: '#d9a05a', legs: '#5a6a8a', hair: C.hairBrown, ...o });
const jMother = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairBrown, top: '#9a7fc4', ...o });
const jOldMan = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'pointy', hatColor: '#6a4a2a', hairStyle: 'bald', beard: '#e8e8ee', top: '#7a5a8a', legs: '#4a3a2a', ...o });
const jGiant = (x, y, s = 2, o = {}) => person(x, y, s, { adult: true, dress: false, hair: '#6a4a2a', beard: '#7a4a2a', top: '#8a5a3a', legs: '#4a3a2a', ...o });
function jCow(x, y, s = 1, { flip = false } = {}) {
  return wrap(x, y, s, flip, `
    <path d="M-28,-40 Q-38,-30 -34,-16" stroke="#4a3a34" stroke-width="3" fill="none"/>
    <rect x="-22" y="-24" width="8" height="24" rx="3" fill="#e8e2dc"/><rect x="-10" y="-24" width="8" height="24" rx="3" fill="#d9d2cb"/>
    <rect x="8" y="-24" width="8" height="24" rx="3" fill="#e8e2dc"/><rect x="18" y="-24" width="8" height="24" rx="3" fill="#d9d2cb"/>
    <ellipse cx="0" cy="-34" rx="30" ry="17" fill="#fbf7f0"/>
    <ellipse cx="-12" cy="-38" rx="8" ry="6" fill="#4a3a34"/><ellipse cx="10" cy="-28" rx="7" ry="5" fill="#4a3a34"/>
    <path d="M24,-50 l-3,-9 M36,-50 l3,-9" stroke="#e9d7a8" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="30" cy="-44" rx="12" ry="13" fill="#fbf7f0"/>
    <ellipse cx="19" cy="-46" rx="5" ry="3" fill="#4a3a34" transform="rotate(-25 19 -46)"/>
    <ellipse cx="38" cy="-38" rx="8" ry="6.5" fill="#f4a7b9"/>
    <circle cx="36" cy="-38" r="1.2" fill="#c8607a"/><circle cx="41" cy="-38" r="1.2" fill="#c8607a"/>
    ${eye(31, -49, false, 2)}${cheek(26, -42)}`);
}
function jGoldenEgg(x, y, s = 1) {
  return wrap(x, y, s, false, `<circle cy="-8" r="16" fill="${C.star}" opacity=".2"/>
    <ellipse cx="0" cy="-8" rx="7" ry="9" fill="${C.gold}" stroke="#c99a2a" stroke-width="1.2"/>
    <path d="M-3,-13 q1,-4 4,-4" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
}
function jHen(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-4,0 v-8 M4,0 v-8" stroke="${C.beak}" stroke-width="2.4"/>
    <path d="M-14,-18 Q-30,-30 -22,-40 Q-16,-30 -10,-26 Z" fill="#e8d28a"/>
    <ellipse cx="0" cy="-18" rx="15" ry="12" fill="#f6e7b5"/>
    <path d="M-6,-18 Q4,-10 12,-20 Q4,-25 -6,-18 Z" fill="#e8d28a"/>
    <circle cx="11" cy="-31" r="8" fill="#f6e7b5"/>
    <path d="M6,-38 q1,-5 3,-1 q1,-5 3,-1 q1,-4 3,0" fill="${C.red}" stroke="${C.red}" stroke-width="2"/>
    <polygon points="18,-32 25,-30 18,-28" fill="${C.gold}"/>
    <ellipse cx="16" cy="-25" rx="2" ry="3.2" fill="${C.red}"/>
    ${eye(12, -32, shut, 1.6)}`);
}
function jTable(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-48" y="-38" width="96" height="9" rx="3" fill="#b88a55"/>
    <rect x="-40" y="-29" width="7" height="29" fill="#9a6b3f"/><rect x="33" y="-29" width="7" height="29" fill="#9a6b3f"/>`);
}
const jTom = (x, y, s, o = {}) => person(x, y, s, { dress: false, top: '#d9a05a', legs: '#5a6a8a', ...o });
const jGrandpa = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'cap', hatColor: '#8a6a3a', hair: C.hairGray, beard: C.hairGray, top: '#5a7a4a', legs: '#5a4a3a', ...o });
const jVillager1 = (x, y, s, o = {}) => person(x, y, s, { adult: true, dress: false, hat: 'hunter', hatColor: '#7a5a3a', beard: '#6a4a32', top: '#7a6a9a', legs: '#4a3a3a', ...o });
const jVillager2 = (x, y, s, o = {}) => person(x, y, s, { adult: true, hairStyle: 'bun', hair: C.hairBlack, top: '#c4688a', ...o });
function jCrook(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M0,0 V-62 q0,-12 10,-10 q8,2 4,10" stroke="#9a6b3f" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
}
function jBoots(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-20,0 V-24 H-8 V-8 Q4,-8 6,0 Z" fill="#7a4a2a"/><path d="M-20,-24 H-8 V-20 H-20 Z" fill="#e8c06a"/>
    <path d="M10,0 V-24 H22 V-8 Q34,-8 36,0 Z" fill="#7a4a2a"/><path d="M10,-24 H22 V-20 H10 Z" fill="#e8c06a"/>`);
}
function jBag(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-14,0 Q-20,-20 -8,-30 L8,-30 Q20,-20 14,0 Z" fill="#b8905a"/>
    <path d="M-9,-30 q9,6 18,0" stroke="#7a5a30" stroke-width="3" fill="none"/>
    <path d="M-8,-12 q8,5 16,0" stroke="#9a7240" stroke-width="1.5" fill="none"/>`);
}
// Puss in Boots: a cat with boots and a feathered hat. Origin at the feet, face right.
function jPuss(x, y, s = 1, { flip = false, eyes = 'open', hat = true } = {}) {
  const boots = `<path d="M-14,0 V-16 H-3 V-4 Q4,-4 5,0 Z" fill="#7a4a2a"/><path d="M-14,-16 H-3 V-12 H-14 Z" fill="#e8c06a"/>
    <path d="M3,0 V-16 H14 V-4 Q21,-4 22,0 Z" fill="#7a4a2a"/><path d="M3,-16 H14 V-12 H3 Z" fill="#e8c06a"/>`;
  const cap = hat ? `<ellipse cx="13" cy="-54" rx="17" ry="4" fill="#4a3a6a"/><path d="M4,-54 Q13,-70 22,-54 Z" fill="#4a3a6a"/>
    <path d="M18,-62 q10,-12 16,-4" stroke="${C.red}" stroke-width="3" fill="none" stroke-linecap="round"/>` : '';
  return `${cat(x, y, s, { flip, eyes })}${wrap(x, y, s, flip, boots + cap)}`;
}
function jRiverBand() {
  return `<path d="M0,256 Q100,250 200,256 T400,256 V300 H0 Z" fill="#3f78b8" opacity=".78"/>
    <path d="M20,272 q12,-6 24,0 t24,0 M150,284 q12,-6 24,0 t24,0 M280,270 q12,-6 24,0 t24,0" stroke="#a9d3f5" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
}
function jPoof(x, y, s = 1) {
  return wrap(x, y, s, false, `<g fill="#fff" opacity=".75"><circle cx="-16" cy="0" r="10"/><circle cx="0" cy="-8" r="13"/><circle cx="16" cy="0" r="10"/></g>`);
}

STORIES.push(
  {
    id: 'cinderella',
    title: "Cinderella",
    zhTitle: '灰姑娘',
    category: 'perrault',
    release: '2026-11-01',
    // Word-card meanings that differ from DICT in this story.
    senses: { ball: '舞會' },
    minutes: 6,
    cover: scene(`
      ${castle(90, 246, 0.8)}${ground(245)}
      ${jPumpkinCoach(310, 268, 1.1)}
      ${jGownCinder(200, 270, 1.7, { arms: 'up' })}
      ${jSparkles(301, 9, [30, 40, 380, 210])}`, { seed: 301 }),
    pages: [
      {
        en: 'Long ago, a kind girl named Cinderella lived with her two stepsisters. They were bossy and a little silly. "Cinderella, bring my hat!" they called all day.',
        zh: '很久很久以前，有個善良的女孩叫灰姑娘，和兩個繼姊住在一起。她們愛使喚人，又有點傻氣。她們整天喊著：「灰姑娘，把我的帽子拿來！」',
        art: scene(`
          ${jRoom('#e6d2ae', '#b98b5e')}${jWindow(30, 60, 70, 90, false)}
          ${jCinder(140, 276, 1.3)}${jBroom(184, 276, 1.3)}
          ${jSis1(280, 276, 1.2, { flip: true, arms: 'up' })}${jSis2(350, 276, 1.2, { flip: true })}
          `, { seed: 311, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'One day, a letter came. The prince was having a ball at the castle! The sisters danced around the room, but Cinderella had no dress to wear.',
        zh: '有一天，來了一封信。王子要在城堡裡舉辦舞會！繼姊們在房間裡跳來跳去，但灰姑娘沒有衣服可以穿。',
        art: scene(`
          ${jRoom('#e6d2ae', '#b98b5e')}${jWindow(300, 60, 70, 90, false)}
          ${jSis1(120, 276, 1.2, { arms: 'up' })}${jSis2(220, 276, 1.2, { arms: 'out', flip: true })}
          ${jCinder(330, 276, 1.2, { flip: true })}
          <rect x="146" y="120" width="30" height="20" rx="2" fill="#fff" transform="rotate(-10 160 130)"/><path d="M146,122 l15,10 l15,-10" stroke="#c99a7a" stroke-width="1.5" fill="none" transform="rotate(-10 160 130)"/>
          `, { seed: 312, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'That night, the sisters went to the ball. Cinderella sat alone by the window and felt sad. Then a soft light filled the room, and a fairy stood there.',
        zh: '那天晚上，繼姊們去了舞會。灰姑娘一個人坐在窗邊，覺得好難過。這時，一道柔和的光照亮了房間，一位仙女站在那裡。',
        art: scene(`
          ${jRoom('#4a3a63', '#2c2040')}${jWindow(150, 50, 90, 100, true)}
          <circle cx="285" cy="190" r="70" fill="${C.star}" opacity=".16"/>
          ${jCinder(100, 276, 1.3)}
          ${jFairy(290, 276, 1.15, { flip: true })}
          ${jSparkles(313, 4, [335, 100, 390, 250])}`, { seed: 313, showMoon: false }),
      },
      {
        en: '"I am your fairy godmother," she said. "You will go to the ball!" She waved her wand, and a big pumpkin turned into a golden coach.',
        zh: '「我是你的仙女教母，」她說，「你可以去參加舞會！」她揮了揮魔杖，一顆大南瓜就變成了金色的馬車。',
        art: scene(`
          ${tree(30, 250, 1.2)}${ground(245)}
          ${jCinder(65, 268, 1.2)}
          ${jFairy(165, 270, 1.15)}
          ${jPumpkinCoach(300, 268, 1.25)}${jPumpkin(372, 266, 0.55)}
          ${jSparkles(314, 10, [200, 90, 380, 230])}`, { seed: 314 }),
      },
      {
        en: 'Next, the wand touched Cinderella. Her old dress became a beautiful blue gown, and she wore little glass slippers. "Come home before midnight," said the fairy.',
        zh: '接著，魔杖碰了碰灰姑娘。她的舊衣服變成了漂亮的藍色禮服，腳上還穿著小小的玻璃鞋。「午夜以前要回家喔，」仙女說。',
        art: scene(`
          ${ground(245)}${flowers(5)}
          ${jFairy(95, 270, 1.15)}
          ${jGownCinder(255, 270, 1.5, { arms: 'up' })}
          ${jSlipper(350, 268, 1.2)}
          ${jSparkles(315, 5, [305, 120, 395, 215])}`, { seed: 315 }),
      },
      {
        en: 'At the castle, everyone looked at the pretty girl. The prince walked up and asked, "Will you dance with me?" They danced and danced.',
        zh: '在城堡裡，大家都看著這位漂亮的女孩。王子走過來問：「你願意和我跳舞嗎？」他們跳了又跳。',
        art: scene(`
          ${jHall()}${jChandelier(200, 50)}
          ${jPrince(160, 272, 1.25, { arms: 'out' })}
          ${jGownCinder(240, 272, 1.25, { arms: 'out', flip: true })}
          ${jSparkles(316, 8, [90, 70, 320, 150])}`, { seed: 316, showMoon: false }),
      },
      {
        en: 'Then the clock began to ring. Bong! Bong! It was almost midnight! Cinderella ran down the stairs, and one glass slipper fell off her foot.',
        zh: '這時，時鐘開始響了。噹！噹！快要半夜了！灰姑娘跑下樓梯，有一隻玻璃鞋從她的腳上掉了下來。',
        art: scene(`
          ${jHall()}${jClock(150, 70, 36)}${jSteps()}
          ${jSlipper(272, 225, 1.1)}
          ${jGownCinder(170, 272, 1.25, { flip: true, arms: 'up' })}`, { seed: 317, showMoon: false }),
      },
      {
        en: 'The prince found the little slipper. "I will find the girl who wears this," he said. He went from house to house, and every girl tried it on.',
        zh: '王子找到了那隻小鞋子。「我要找到穿這隻鞋的女孩，」他說。他一家一家地走，每個女孩都試穿了。',
        art: scene(`
          ${ground(245, C.grassDay)}${house(70, 252, 1.2)}${house(350, 252, 1)}
          ${jPrince(180, 270, 1.2, { arms: 'out' })}
          ${jSlipper(204, 220, 1.3)}
          ${person(290, 270, 1, { hairStyle: 'braids', hair: C.hairBrown, top: '#7ac39a', flip: true })}
          `, { seed: 318, sky: 'day' }),
      },
      {
        en: 'At last he came to Cinderella\'s house. The slipper fit her foot! Her stepsisters said sorry, and Cinderella forgave them with a smile.',
        zh: '最後，他來到灰姑娘的家。鞋子正好合她的腳！繼姊們說了對不起，灰姑娘笑著原諒了她們。',
        art: scene(`
          ${ground(245, C.grassDay)}${house(60, 252, 1.2)}
          ${jPrince(150, 272, 1.2, { arms: 'out' })}${jSlipper(176, 222, 1.3)}
          ${jCinder(235, 272, 1.25, { flip: true })}
          ${jSis1(310, 272, 1.05, { flip: true })}${jSis2(366, 272, 1.05, { flip: true })}
          `, { seed: 319, sky: 'day' }),
      },
      {
        en: 'The prince and Cinderella became good friends, and they were very happy. That night, Cinderella lay in bed with a warm heart. Good night, Cinderella.',
        zh: '王子和灰姑娘成了好朋友，他們很快樂。那天晚上，灰姑娘躺在床上，心裡暖暖的。晚安，灰姑娘。',
        art: scene(`
          ${jRoom('#4a3a63', '#2c2040')}${jWindow(270, 50, 90, 100, true)}
          ${jSleeper(160, 272, 1.7, { hairStyle: 'bun', hair: C.hairGold, top: '#7cc0f0' })}
          ${jSlipper(330, 272, 1.2)}`, { seed: 320, showMoon: false }),
      },
    ],
  },
  {
    id: 'boy-who-cried-wolf',
    title: "The Boy Who Cried Wolf",
    zhTitle: '放羊的孩子',
    category: 'aesop',
    release: '2026-11-02',
    minutes: 5,
    cover: scene(`
      <path d="M0,200 Q100,150 200,190 T400,175 V300 H0 Z" fill="${'#8fc97f'}"/>
      ${ground(248, C.grassDay)}
      ${sheep(80, 268, 1.1)}${sheep(330, 270, 1.2, { flip: true })}${sheep(270, 282, 0.9)}
      ${jTom(185, 272, 1.5, { arms: 'up' })}
      ${speech(130, 70, 110, 'Wolf! Wolf!')}
      `, { seed: 331, sky: 'day' }),
    pages: [
      {
        en: 'Tom was a shepherd boy. Every day, he took his sheep up the hill. The sheep ate grass, and Tom sat under a tree. It was very quiet.',
        zh: '湯姆是一個牧羊的男孩。每天，他都帶著羊群上山丘。羊吃著草，湯姆坐在樹下。四周好安靜。',
        art: scene(`
          <path d="M0,200 Q100,150 200,190 T400,175 V300 H0 Z" fill="${'#8fc97f'}"/>
          ${ground(248, C.grassDay)}${tree(60, 252, 1.5, C.treeDay)}
          ${jTom(125, 272, 1.3)}${jCrook(152, 272, 1.2)}
          ${sheep(230, 268, 1.2)}${sheep(310, 276, 1.1, { flip: true })}${sheep(365, 266, 0.9)}
          `, { seed: 332, sky: 'day' }),
      },
      {
        en: 'Tom was bored. Then he had an idea. "Wolf! Wolf!" he shouted. "A wolf is coming!"',
        zh: '湯姆覺得好無聊。後來他想到一個點子。「狼來了！狼來了！」他大喊。「有一隻狼來了！」',
        art: scene(`
          ${ground(248, C.grassDay)}${house(50, 215, 0.6)}${house(100, 218, 0.5)}
          ${jTom(240, 272, 1.6, { arms: 'up' })}
          ${speech(150, 60, 110, 'Wolf! Wolf!')}
          ${sheep(110, 276, 1.1)}${sheep(340, 270, 1.1, { flip: true })}
          `, { seed: 333, sky: 'day' }),
      },
      {
        en: 'The people in the village ran up the hill. But there was no wolf. Tom laughed. "It was only a joke!" The people were not happy.',
        zh: '村子裡的人跑上山丘。可是根本沒有狼。湯姆哈哈大笑。「只是開玩笑的！」大家都不開心。',
        art: scene(`
          ${ground(248, C.grassDay)}
          ${jVillager1(80, 270, 1.15)}${jVillager2(160, 270, 1.15)}
          ${jTom(310, 272, 1.3, { flip: true, arms: 'up' })}
          ${sheep(235, 280, 0.9)}${sheep(375, 262, 0.8, { flip: true })}
          `, { seed: 334, sky: 'day' }),
      },
      {
        en: 'Later, Tom was bored again. "Wolf! Wolf!" he shouted. The people ran up the hill again. There was no wolf, and Tom laughed again.',
        zh: '後來，湯姆又覺得無聊了。「狼來了！狼來了！」他大喊。大家又跑上山丘。還是沒有狼，湯姆又笑了。',
        art: scene(`
          ${ground(248, C.grassDay)}
          ${jTom(100, 272, 1.5, { arms: 'up' })}
          ${speech(30, 60, 110, 'Wolf! Wolf!')}
          ${jVillager1(280, 250, 0.7, { flip: true })}${jVillager2(330, 252, 0.7, { flip: true })}
          ${sheep(190, 276, 1.1)}
          `, { seed: 335, sky: 'day' }),
      },
      {
        en: 'That evening, a real wolf came out of the woods! "Wolf! Wolf! Please help!" cried Tom. But nobody came. "It is only Tom and his jokes," they said.',
        zh: '那天傍晚，一隻真的狼從樹林裡走了出來！「狼來了！狼來了！請幫幫我！」湯姆大叫。可是沒有人來。「又是湯姆在開玩笑，」大家說。',
        art: scene(`
          ${tree(340, 250, 1.6, C.treeDay)}${tree(385, 245, 1.3, C.treeDay)}${ground(248, C.grassDay)}
          ${house(40, 225, 0.55)}
          ${jTom(110, 272, 1.5, { arms: 'up' })}
          ${speech(30, 50, 120, 'Wolf! Help!')}
          ${sheep(210, 276, 1.1)}${wolf(300, 270, 1, { flip: true })}`, { seed: 336, sky: 'dusk' }),
      },
      {
        en: 'The wolf ran at the sheep. The sheep were scared and ran into the woods. Tom was scared too. He ran to get his grandpa.',
        zh: '狼朝著羊群衝過去。羊嚇壞了，跑進了樹林。湯姆也很害怕。他跑去找爺爺。',
        art: scene(`
          ${tree(310, 250, 1.8, C.treeDay)}${tree(365, 248, 1.5, C.treeDay)}${ground(248, C.grassDay)}
          ${jTom(60, 272, 1.4, { flip: true, arms: 'up' })}
          ${wolf(170, 270, 0.95)}
          ${sheep(260, 274, 0.9)}${sheep(320, 282, 0.9)}`, { seed: 337, sky: 'dusk' }),
      },
      {
        en: 'Grandpa heard Tom and came quickly. He shouted loudly, and the wolf ran away. Then Grandpa and Tom went into the woods to look for the sheep.',
        zh: '爺爺聽到湯姆的聲音，很快就趕來了。他大聲吼叫，狼就跑走了。然後爺爺和湯姆走進樹林，去找羊。',
        art: scene(`
          ${tree(360, 252, 1.7, C.treeDay)}${ground(248, C.grassDay)}
          ${jGrandpa(110, 272, 1.4, { arms: 'up' })}
          ${jTom(180, 274, 1.2)}
          ${wolf(310, 266, 0.8)}`, { seed: 338, sky: 'dusk' }),
      },
      {
        en: 'They found all the sheep, safe and sound. "I am sorry, Grandpa," said Tom. "I told lies, and nobody believed me." "People believe you when you always tell the truth," said Grandpa.',
        zh: '他們找到了所有的羊，大家都平平安安。「對不起，爺爺，」湯姆說，「我說了謊，結果沒有人相信我。」「你一直說真話，大家才會相信你，」爺爺說。',
        art: scene(`
          ${tree(40, 250, 1.8, C.treeDay)}${tree(100, 246, 1.4, C.treeDay)}${tree(360, 250, 1.8, C.treeDay)}${ground(248, C.grassDay)}
          ${jGrandpa(150, 272, 1.4)}${jTom(225, 274, 1.2, { flip: true })}
          ${sheep(75, 278, 0.9)}${sheep(300, 270, 1)}${sheep(345, 282, 0.9, { flip: true })}${sheep(30, 264, 0.8)}
          `, { seed: 339, sky: 'day' }),
      },
      {
        en: 'Tom said sorry to the people in the village, too. After that, he always told the truth. The people smiled and said, "We believe you, Tom."',
        zh: '湯姆也向村子裡的人道歉。從那以後，他總是說真話。大家笑著說：「湯姆，我們相信你。」',
        art: scene(`
          ${ground(248, C.grassDay)}${house(60, 228, 0.8)}${house(350, 230, 0.7)}
          ${jTom(140, 272, 1.3)}
          ${jVillager1(235, 270, 1.2, { flip: true })}${jVillager2(305, 270, 1.2, { flip: true })}
          `, { seed: 340, sky: 'day' }),
      },
      {
        en: 'That night, the sheep were safe and warm. Tom lay in his bed and closed his eyes. Good night, Tom. Good night, sheep.',
        zh: '那天晚上，羊都平平安安、暖暖和和的。湯姆躺在床上，閉上了眼睛。晚安，湯姆。晚安，小羊。',
        art: scene(`
          ${jRoom('#4a3a63', '#2c2040')}${jWindow(270, 50, 90, 100, true)}
          ${jSleeper(160, 272, 1.7, {}, '#c9a24a')}
          ${sheep(320, 280, 1, { eyes: 'closed' })}`, { seed: 341, showMoon: false }),
      },
    ],
  },
  {
    id: 'jack-and-the-beanstalk',
    title: "Jack and the Beanstalk",
    zhTitle: '傑克與魔豆',
    category: 'folk',
    release: '2026-11-03',
    minutes: 6,
    cover: scene(`
      ${jBeanstalk(215, 275, 70, 16)}
      ${cloud(90, 90, 1.4)}${cloud(330, 70, 1.2)}
      ${castle(300, 78, 0.45)}${cloud(305, 84, 1.1)}
      ${ground(250, C.grassDay)}
      ${jJack(110, 272, 1.5, { arms: 'up' })}
      `, { seed: 351, sky: 'day' }),
    pages: [
      {
        en: 'Jack and his mother were poor. They had only one cow. One day, Mother said, "Jack, please take our cow to the market and sell her."',
        zh: '傑克和媽媽很窮。他們只有一頭乳牛。有一天，媽媽說：「傑克，請你把我們的牛牽到市場去賣掉。」',
        art: scene(`
          ${ground(245, C.grassDay)}${house(70, 252, 1.4)}
          ${jMother(185, 270, 1.3)}${jJack(250, 272, 1.2, { flip: true })}${jCow(335, 270, 1.2, { flip: true })}
          `, { seed: 352, sky: 'day' }),
      },
      {
        en: 'On the road, Jack met an old man. "I will give you five magic beans for your cow," said the old man. Jack said yes.',
        zh: '在路上，傑克遇到一位老先生。「我用五顆魔豆跟你換你的牛，」老先生說。傑克答應了。',
        art: scene(`
          <path d="M-20,300 Q150,230 420,262 L420,300 Z" fill="#7a6a4a"/>${ground(245, C.grassDay)}
          ${jJack(110, 272, 1.3)}${jCow(55, 280, 0.9)}
          ${jOldMan(280, 272, 1.3, { flip: true, arms: 'out' })}${jBeans(250, 218, 1.3)}
          `, { seed: 353, sky: 'day' }),
      },
      {
        en: 'Mother was surprised. "Only beans?" she said. She put the beans outside the window and sighed. Jack went to bed.',
        zh: '媽媽嚇了一跳。「只有豆子？」她說。她把豆子丟到窗外，嘆了一口氣。傑克去睡覺了。',
        art: scene(`
          ${jRoom('#e6d2ae', '#b98b5e')}${jWindow(250, 60, 110, 100, false)}
          ${jMother(200, 276, 1.3, { arms: 'out' })}${jBeans(375, 190, 1)}
          ${jJack(80, 276, 1.2)}
          `, { seed: 354, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'In the morning, a huge beanstalk stood in the garden. It went up, up, up into the clouds! Jack began to climb.',
        zh: '早上，花園裡長出了一株好大好大的豆莖。它一直往上、往上、往上，長進了雲裡！傑克開始往上爬。',
        art: scene(`
          ${cloud(300, 40, 1.2)}${cloud(100, 55, 1)}
          ${jBeanstalk(290, 275, -10, 16)}
          ${ground(245, C.grassDay)}${house(50, 252, 1.1)}
          ${jJack(190, 272, 1.3, { arms: 'up' })}
          `, { seed: 355, sky: 'day' }),
      },
      {
        en: 'At the top, Jack saw a big castle in the clouds. The door was very, very big. Jack walked in and said, "Hello?"',
        zh: '到了上面，傑克看到雲上有一座大城堡。門非常非常大。傑克走了進去，說：「哈囉？」',
        art: scene(`
          ${castle(270, 262, 1.4)}
          ${jCloudFloor()}
          ${jJack(120, 268, 1.3, { arms: 'up' })}
          `, { seed: 356, showMoon: false, sky: 'day' }),
      },
      {
        en: 'Then the floor shook. Boom! Boom! A giant came in. "Fee-fi-fo-fum," he said in a grumpy voice. "Who is in my castle?"',
        zh: '這時，地板搖了起來。碰！碰！一個巨人走了進來。「菲－菲－佛－發姆，」他用生氣的聲音說。「誰在我的城堡裡？」',
        art: scene(`
          ${jHall(false)}
          ${jJack(90, 274, 1.1)}
          ${jGiant(285, 280, 2.1, { flip: true })}
          ${speech(210, 14, 160, 'Fee-fi-fo-fum!')}`, { seed: 357, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Jack was not afraid for long. The giant looked sad. "I am lonely," said the giant. "Nobody comes to visit me." "I will be your friend," said Jack.',
        zh: '傑克沒有害怕多久。巨人看起來很難過。「我好孤單，」巨人說，「沒有人來找我玩。」「我來當你的朋友，」傑克說。',
        art: scene(`
          ${jHall(false)}
          ${jJack(110, 276, 1.2, { arms: 'up' })}
          ${jGiant(280, 282, 2.1, { flip: true })}`, { seed: 358, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Jack and the giant had tea and played games. Then the giant showed Jack his hen. It laid a golden egg! "This is a gift for my new friend," said the giant.',
        zh: '傑克和巨人一起喝茶、玩遊戲。接著，巨人給傑克看他的母雞。牠生了一顆金蛋！「這是送給我新朋友的禮物，」巨人說。',
        art: scene(`
          ${jHall(false)}
          ${jJack(80, 276, 1.2)}
          ${jGiant(335, 284, 1.9, { flip: true })}
          ${jHen(200, 198, 1.2)}${jGoldenEgg(236, 198, 1.2)}
          ${jTable(195, 262, 1.7)}${teacup(135, 198, 0.5)}`, { seed: 359, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Jack said thank you and climbed down the beanstalk with the hen. Mother was so happy! Now they had food and money. Jack visited his friend the giant again and again.',
        zh: '傑克說了謝謝，帶著母雞爬下豆莖。媽媽好開心！現在他們有食物，也有錢了。傑克一次又一次地去拜訪他的朋友巨人。',
        art: scene(`
          ${jBeanstalk(365, 275, 0, 14)}${cloud(300, 30, 0.9)}
          ${ground(248, C.grassDay)}${house(50, 255, 1.2)}
          ${jMother(150, 272, 1.25)}${jHen(215, 272, 1.2, { flip: true })}${jGoldenEgg(250, 272, 1.2)}
          ${jJack(285, 272, 1.2, { flip: true, arms: 'up' })}
          `, { seed: 360, sky: 'day' }),
      },
      {
        en: 'That night, Jack looked at the stars and thought of his friend in the clouds. Then he fell asleep with a smile. Good night, Jack.',
        zh: '那天晚上，傑克看著星星，想著雲上的朋友。然後他帶著微笑睡著了。晚安，傑克。',
        art: scene(`
          ${jRoom('#4a3a63', '#2c2040')}${jWindow(270, 50, 90, 100, true)}
          ${jSleeper(150, 272, 1.7, { hair: C.hairBrown, top: '#d9a05a' })}
          ${jHen(335, 280, 1.2, { eyes: 'closed' })}`, { seed: 361, showMoon: false }),
      },
    ],
  },
  {
    id: 'puss-in-boots',
    title: "Puss in Boots",
    zhTitle: '穿靴子的貓',
    category: 'perrault',
    release: '2026-11-04',
    minutes: 6,
    cover: scene(`
      ${castle(300, 250, 0.9)}${ground(245, C.grassDay)}
      ${jPuss(150, 272, 2.2)}
      ${jSparkles(371, 5, [30, 30, 150, 110])}`, { seed: 371, sky: 'day' }),
    pages: [
      {
        en: 'A young man had no money and no home. All he had was a cat. "What can I do with a cat?" he said sadly.',
        zh: '有一個年輕人沒有錢，也沒有家。他只有一隻貓。「我拿一隻貓能做什麼呢？」他難過地說。',
        art: scene(`
          ${ground(245, C.grassDay)}${cottage(310, 252, 1, { material: 'sticks' })}
          ${person(120, 270, 1.3, { dress: false, top: '#b89a6a', legs: '#6a5a4a' })}
          ${cat(210, 270, 1.3, { flip: true })}
          `, { seed: 372, sky: 'day' }),
      },
      {
        en: 'The cat said, "Do not worry, master. Please give me a pair of boots and a bag, and I will help you." The young man was surprised, but he said yes.',
        zh: '貓說：「別擔心，主人。請給我一雙靴子和一個袋子，我來幫你。」年輕人很驚訝，但他答應了。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${person(110, 270, 1.3, { dress: false, top: '#b89a6a', legs: '#6a5a4a', arms: 'out' })}
          ${jBoots(200, 272, 1.2)}${jBag(250, 272, 1.2)}
          ${cat(320, 270, 1.4, { flip: true })}
          `, { seed: 373, sky: 'day' }),
      },
      {
        en: 'Puss put on the boots and walked tall. He caught a rabbit and took it to the king. "This is a gift from my master," he said.',
        zh: '貓穿上靴子，抬頭挺胸地走著。他抓到一隻兔子，帶去給國王。「這是我主人送您的禮物，」他說。',
        art: scene(`
          ${castle(32, 236, 0.5)}${ground(245, C.grassDay)}
          ${jPuss(170, 270, 1.4)}${jBag(120, 272, 1)}${bunny(235, 270, 0.9)}
          ${jKing(310, 270, 1.3, { flip: true })}
          `, { seed: 374, sky: 'day' }),
      },
      {
        en: 'One day, Puss said, "Master, take a swim in the river today." Soon the king\'s coach came by. "Help!" cried Puss. The king gave the young man fine new clothes.',
        zh: '有一天，貓說：「主人，今天去河裡游泳吧。」不久，國王的馬車經過。「救命啊！」貓大叫。國王送給年輕人一套漂亮的新衣服。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${jPumpkinCoach(310, 252, 1, { pumpkin: false })}
          ${jPuss(80, 266, 1.3)}
          ${person(190, 262, 1.2, { dress: false, top: '#b89a6a', legs: '#6a5a4a', arms: 'up' })}
          ${jRiverBand()}
          `, { seed: 375, sky: 'day' }),
      },
      {
        en: 'The young man looked very nice in his new clothes. The princess smiled at him. "Come with us," said the king. Puss ran ahead on the road.',
        zh: '年輕人穿上新衣服，看起來很帥。公主對他微笑。「跟我們一起來吧，」國王說。貓在前面的路上跑著。',
        art: scene(`
          ${ground(245, C.grassDay)}
          ${jPumpkinCoach(75, 262, 0.95, { pumpkin: false })}
          ${person(180, 270, 1.3, { dress: false, top: '#5a6fd1', legs: '#3a3a6a' })}
          ${jPrincess(245, 270, 1.2, { flip: true })}
          ${jPuss(340, 268, 1, {})}
          `, { seed: 376, sky: 'day' }),
      },
      {
        en: 'Puss ran to a big castle. An ogre lived there. "I hear you can change into any animal," said Puss. "Can you become a lion?" Roar! The ogre became a lion.',
        zh: '貓跑到一座大城堡。城堡裡住著一個食人魔。「我聽說你可以變成任何動物，」貓說，「你可以變成獅子嗎？」吼！食人魔變成了獅子。',
        art: scene(`
          ${castle(85, 250, 1.1)}${ground(245, C.grassDay)}
          ${jPuss(120, 270, 1.2)}
          ${lion(300, 268, 1.7, { flip: true })}
          ${jPoof(230, 215, 1)}`, { seed: 377, sky: 'day' }),
      },
      {
        en: '"Can you become a tiny mouse?" asked Puss. Pop! The ogre became a mouse. The mouse was scared. It ran out of the castle into the woods and never came back.',
        zh: '「你可以變成一隻小老鼠嗎？」貓問。啪！食人魔變成了老鼠。老鼠嚇壞了。牠跑出城堡，跑進樹林裡，再也沒有回來。',
        art: scene(`
          ${castle(70, 250, 1)}${tree(350, 252, 1.7, C.treeDay)}${tree(390, 248, 1.3, C.treeDay)}${ground(245, C.grassDay)}
          ${jPuss(135, 270, 1.3)}
          ${mouse(285, 268, 1.2)}${jPoof(250, 262, 0.6)}`, { seed: 378, sky: 'day' }),
      },
      {
        en: 'Now the castle was empty. The king\'s coach came, and Puss said, "Welcome to my master\'s castle!" They all sat down to a nice dinner together.',
        zh: '現在城堡空了。國王的馬車來了，貓說：「歡迎來到我主人的城堡！」大家一起坐下來吃了一頓豐盛的晚餐。',
        art: scene(`
          ${jHall(false)}${jChandelier(200, 50)}
          ${jKing(120, 262, 1.2)}${person(195, 262, 1.2, { dress: false, top: '#5a6fd1', legs: '#3a3a6a' })}${jPrincess(262, 262, 1.2, { flip: true })}
          ${jTable(190, 285, 1.9)}${bowl(130, 217, 1, '#e85d75')}${bowl(190, 217, 1, '#7c8fd1')}${teacup(255, 217, 0.5)}
          ${jPuss(350, 272, 1.2, { flip: true })}`, { seed: 379, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'The young man and the princess talked and laughed. They became good friends. Puss was happy to see his master smile.',
        zh: '年輕人和公主一邊聊天，一邊笑。他們成了好朋友。貓看到主人在笑，也很開心。',
        art: scene(`
          ${castle(320, 240, 0.8)}${ground(245, C.grassDay)}${flowers(7)}
          ${person(110, 270, 1.3, { dress: false, top: '#5a6fd1', legs: '#3a3a6a', arms: 'up' })}
          ${jPrincess(180, 270, 1.3, { flip: true })}
          ${jPuss(270, 272, 1.1, { flip: true })}
          `, { seed: 380, sky: 'day' }),
      },
      {
        en: 'That night, the young man gave Puss a soft bed and warm milk. Puss put his boots by the bed. He curled up and went to sleep. Good night, Puss.',
        zh: '那天晚上，年輕人給貓一張軟軟的床和熱牛奶。貓把靴子放在床邊。他蜷起身體睡著了。晚安，貓。',
        art: scene(`
          ${jRoom('#4a3a63', '#2c2040')}${jWindow(270, 50, 90, 100, true)}
          ${bed(150, 272, 1.7, '#e58fa3')}${cat(150, 232, 1, { eyes: 'closed' })}
          ${jBoots(280, 276, 1)}`, { seed: 381, showMoon: false }),
      },
    ],
  },
);
