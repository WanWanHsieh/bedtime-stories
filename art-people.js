// People and fairy-tale characters and places (classic stories). Same conventions as art.js:
// origin at the feet, facing right, flip=true faces left, eyes: 'closed' for sleeping.
Object.assign(C, {
  skin: '#f6d2b8', hairBrown: '#5a3b2a', hairGold: '#e8b84a', hairGray: '#c9c9d2', hairBlack: '#2b2430',
  red: '#d9473f', gold: '#f2c14e', wolf: '#8d97a8', wolfDark: '#6c7586', wolfLight: '#e3e6ec',
  pig: '#f6b6c4', pigDark: '#e58fa3', lion: '#e3a94b', mane: '#b8692a', swan: '#f7f7fb',
  donkey: '#9c9aa6', dog: '#c08a5a', brick: '#b5523b', straw: '#e6c66a', stick: '#9a6b3f',
});

// A person, front-facing, origin at the feet. Everything is optional:
//   hair: color, hairStyle: short | long | bun | braids | curly | bald
//   top: shirt or dress color, dress: true for a dress, legs: trouser color (when dress=false)
//   hood: cape color (Little Red Riding Hood), hat: crown | hunter | pointy | cap, hatColor
//   beard: color, glasses: true, tail: mermaid tail color (replaces legs), adult: taller body
//   arms: down | up (right arm raised, waving) | out (both arms forward, holding something)
function person(x, y, s = 1, o = {}) {
  const {
    eyes = 'open', skin = C.skin, hair = C.hairBrown, hairStyle = 'short', top = '#7aa6d9',
    dress = true, legs = '#4a5a7a', hood = null, hat = null, hatColor = '#3f7a4a', beard = null,
    glasses = false, tail = null, adult = false, arms = 'down', flip = false,
  } = o;
  const L = adult ? 28 : 18;
  const H = adult ? 40 : 30;
  const sh = -(L + H);
  const hy = sh - 13;
  const shut = eyes === 'closed';
  let back = '';
  let front = '';
  if (hood) {
    back += `<circle cx="0" cy="${hy}" r="17" fill="${hood}"/>
      <path d="M-12,${hy + 8} L-21,${-L + 2} L21,${-L + 2} L12,${hy + 8} Z" fill="${hood}"/>`;
  }
  if (hairStyle === 'long') back += `<ellipse cx="0" cy="${hy + 6}" rx="15" ry="19" fill="${hair}"/>`;
  if (hairStyle === 'braids') {
    back += `<rect x="-15" y="${hy}" width="5" height="22" rx="2.5" fill="${hair}"/><rect x="10" y="${hy}" width="5" height="22" rx="2.5" fill="${hair}"/>`;
  }
  // Legs and shoes, or a mermaid tail.
  const lower = tail
    ? `<path d="M-11,${-L - 4} Q-15,-10 0,-7 Q15,-10 11,${-L - 4} Z" fill="${tail}"/>
       <polygon points="0,-9 -13,2 0,-2 13,2" fill="${tail}"/>
       <path d="M-8,-18 q4,3 8,0 M-6,-12 q4,3 8,0" stroke="#fff" stroke-width="1" opacity=".4" fill="none"/>`
    : `<rect x="-8" y="${-L}" width="6" height="${L}" fill="${dress ? skin : legs}"/>
       <rect x="2" y="${-L}" width="6" height="${L}" fill="${dress ? skin : legs}"/>
       <ellipse cx="-5" cy="-1" rx="5" ry="3" fill="#3a2a24"/><ellipse cx="5" cy="-1" rx="5" ry="3" fill="#3a2a24"/>`;
  const body = dress && !tail
    ? `<path d="M-9,${sh} L9,${sh} L18,${-L + 3} L-18,${-L + 3} Z" fill="${top}"/>`
    : `<rect x="-10" y="${sh}" width="20" height="${H + (tail ? 0 : 2)}" rx="6" fill="${top}"/>`;
  const arm = (side, dx, dy) => `<path d="M${side * 9},${sh + 5} L${side * dx},${sh + dy}" stroke="${top}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="${side * (dx + 1)}" cy="${sh + dy + (dy < 0 ? -3 : 2)}" r="3.6" fill="${skin}"/>`;
  const armR = arms === 'up' ? arm(1, 17, -12) : arms === 'out' ? arm(1, 19, 16) : arm(1, 15, 22);
  const armL = arms === 'out' ? arm(-1, 19, 16) : arm(-1, 15, 22);
  // Hair on top of the head.
  if (hairStyle !== 'bald') {
    front += `<path d="M-13.5,${hy} Q-14,${hy - 16} 0,${hy - 15} Q14,${hy - 16} 13.5,${hy} Q8,${hy - 8} 0,${hy - 8} Q-8,${hy - 8} -13.5,${hy} Z" fill="${hair}"/>`;
  }
  if (hairStyle === 'bun') front += `<circle cx="0" cy="${hy - 15}" r="6" fill="${hair}"/>`;
  if (hairStyle === 'curly') {
    front += [-10, -4, 3, 9].map((dx, k) => `<circle cx="${dx}" cy="${hy - 11 - (k % 2) * 2}" r="5" fill="${hair}"/>`).join('');
  }
  if (glasses) {
    front += `<circle cx="-4.5" cy="${hy + 1}" r="3.6" stroke="#3a3a4a" stroke-width="1.2" fill="none"/>
      <circle cx="4.5" cy="${hy + 1}" r="3.6" stroke="#3a3a4a" stroke-width="1.2" fill="none"/>
      <path d="M-1,${hy + 1} h2" stroke="#3a3a4a" stroke-width="1.2"/>`;
  }
  if (beard) front += `<path d="M-11,${hy + 3} Q0,${hy + 24} 11,${hy + 3} Q0,${hy + 11} -11,${hy + 3} Z" fill="${beard}"/>`;
  if (hood) front += `<path d="M-15,${hy + 2} Q-15,${hy - 17} 0,${hy - 17} Q15,${hy - 17} 15,${hy + 2} Q12,${hy - 11} 0,${hy - 11} Q-12,${hy - 11} -15,${hy + 2} Z" fill="${hood}"/>`;
  if (hat === 'crown') {
    front += `<path d="M-9,${hy - 10} L-9,${hy - 21} L-4.5,${hy - 15} L0,${hy - 23} L4.5,${hy - 15} L9,${hy - 21} L9,${hy - 10} Z" fill="${C.gold}"/>
      <circle cx="0" cy="${hy - 13}" r="1.6" fill="${C.red}"/>`;
  } else if (hat === 'hunter') {
    front += `<rect x="-10" y="${hy - 24}" width="20" height="14" rx="4" fill="${hatColor}"/>
      <ellipse cx="0" cy="${hy - 10}" rx="17" ry="4" fill="${hatColor}"/>
      <path d="M8,${hy - 20} q8,-10 12,-2" stroke="${C.red}" stroke-width="2" fill="none"/>`;
  } else if (hat === 'pointy' || hat === 'cap') {
    const tall = hat === 'pointy' ? 34 : 22;
    front += `<polygon points="-13,${hy - 8} 0,${hy - 8 - tall} 13,${hy - 8}" fill="${hatColor}"/>
      ${hat === 'pointy' ? `<ellipse cx="0" cy="${hy - 8}" rx="19" ry="4" fill="${hatColor}"/>` : `<circle cx="0" cy="${hy - 8 - tall}" r="3" fill="#fff"/>`}`;
  }
  const mouth = `<path d="M-3,${hy + 6} q3,3 6,0" stroke="${C.ink}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  return wrap(x, y, s, flip, `${back}${lower}${body}${armL}${armR}
    <rect x="-3" y="${sh - 3}" width="6" height="5" fill="${skin}"/>
    <circle cx="0" cy="${hy}" r="13" fill="${skin}"/>
    ${eye(-4.5, hy + 1, shut, 1.9)}${eye(4.5, hy + 1, shut, 1.9)}${cheek(-8, hy + 5)}${cheek(8, hy + 5)}
    ${beard ? '' : mouth}${front}`);
}

// The big bad wolf: the fox drawing in grey, a bit bigger.
function wolf(x, y, s = 1, o = {}) {
  return fox(x, y, s * 1.15, { ...o, body: C.wolf, dark: C.wolfDark, light: C.wolfLight });
}

function pig(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-21,-24 q-9,-3 -5,-10 q4,-5 3,2" stroke="${C.pigDark}" stroke-width="2" fill="none"/>
    <rect x="-13" y="-11" width="7" height="11" rx="3" fill="${C.pigDark}"/><rect x="6" y="-11" width="7" height="11" rx="3" fill="${C.pigDark}"/>
    <ellipse cx="0" cy="-20" rx="22" ry="16" fill="${C.pig}"/>
    <polygon points="9,-40 12,-51 18,-42" fill="${C.pigDark}"/><polygon points="20,-42 27,-50 27,-38" fill="${C.pigDark}"/>
    <circle cx="18" cy="-30" r="13" fill="${C.pig}"/>
    <ellipse cx="29" cy="-27" rx="6" ry="5" fill="${C.pigDark}"/>
    <circle cx="27.3" cy="-27" r="1.1" fill="${C.ink}"/><circle cx="30.7" cy="-27" r="1.1" fill="${C.ink}"/>
    ${eye(20, -34, shut, 2)}${cheek(13, -26)}`);
}

function lion(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  const mane = Array.from({ length: 12 }, (_, k) => {
    const a = (Math.PI * 2 * k) / 12;
    return `<circle cx="${(14 + Math.cos(a) * 17).toFixed(1)}" cy="${(-48 + Math.sin(a) * 17).toFixed(1)}" r="8" fill="${C.mane}"/>`;
  }).join('');
  return wrap(x, y, s, flip, `
    <path d="M-24,-26 Q-42,-24 -40,-44" stroke="${C.lion}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="-40" cy="-46" r="5" fill="${C.mane}"/>
    <rect x="-18" y="-14" width="10" height="14" rx="4" fill="${C.lion}"/><rect x="6" y="-14" width="10" height="14" rx="4" fill="${C.lion}"/>
    <ellipse cx="-2" cy="-24" rx="26" ry="17" fill="${C.lion}"/>
    ${mane}
    <circle cx="14" cy="-48" r="15" fill="${C.lion}"/>
    <ellipse cx="21" cy="-42" rx="8" ry="6" fill="#f6dcae"/>
    <polygon points="24,-47 30,-47 27,-43" fill="${C.ink}"/>
    ${eye(17, -52, shut, 2.2)}${cheek(10, -43)}`);
}

// Swan origin is at the waterline.
function swan(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-26,-12 Q-34,-32 -14,-26 Q4,-34 16,-18 Q18,-2 0,-2 Q-22,-2 -26,-12 Z" fill="${C.swan}"/>
    <path d="M-10,-18 Q2,-26 10,-14" stroke="#dde0ea" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M10,-20 Q22,-36 12,-48 Q6,-58 16,-62" stroke="${C.swan}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="17" cy="-62" r="6.5" fill="${C.swan}"/>
    <path d="M22,-63 L31,-60 L22,-58 Z" fill="${C.beak}"/>
    ${eye(18, -64, shut, 1.7)}`);
}

function donkey(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-25,-36 Q-32,-26 -29,-16" stroke="${C.donkey}" stroke-width="3" fill="none"/>
    <circle cx="-29" cy="-15" r="3.5" fill="#55525e"/>
    ${[-18, -9, 9, 18].map((lx) => `<rect x="${lx - 3}" y="-26" width="6" height="26" fill="#7d7a87"/>`).join('')}
    <ellipse cx="0" cy="-34" rx="27" ry="14" fill="${C.donkey}"/>
    <path d="M14,-42 L24,-62 L36,-58 L26,-36 Z" fill="${C.donkey}"/>
    <ellipse cx="25" cy="-76" rx="3.5" ry="11" fill="${C.donkey}" transform="rotate(-10 25 -76)"/>
    <ellipse cx="32" cy="-76" rx="3.5" ry="11" fill="${C.donkey}" transform="rotate(12 32 -76)"/>
    <ellipse cx="33" cy="-58" rx="11" ry="9" fill="${C.donkey}"/>
    <ellipse cx="40" cy="-54" rx="6" ry="5" fill="#d8d4de"/>
    ${eye(31, -62, shut, 2)}`);
}

function dog(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-17,-20 Q-26,-30 -20,-38" stroke="${C.dog}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="-13" y="-12" width="6" height="12" rx="3" fill="#9c6c43"/><rect x="7" y="-12" width="6" height="12" rx="3" fill="#9c6c43"/>
    <ellipse cx="0" cy="-17" rx="18" ry="11" fill="${C.dog}"/>
    <circle cx="16" cy="-30" r="11" fill="${C.dog}"/>
    <ellipse cx="25" cy="-26" rx="6.5" ry="5" fill="#ecd2b4"/>
    <ellipse cx="29" cy="-28" rx="2.6" ry="2" fill="${C.ink}"/>
    <ellipse cx="10" cy="-30" rx="4" ry="9" fill="#8a5a36"/>
    ${eye(18, -33, shut, 1.9)}`);
}

function rooster(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-2,0 v-8 M4,0 v-8" stroke="${C.beak}" stroke-width="2.4"/>
    <path d="M-12,-18 Q-26,-34 -16,-40 Q-14,-30 -8,-26" fill="#2f6b4f"/>
    <path d="M-12,-16 Q-30,-24 -24,-34 Q-18,-24 -8,-22" fill="#3d8a5f"/>
    <ellipse cx="0" cy="-17" rx="13" ry="10" fill="#c0503a"/>
    <circle cx="9" cy="-30" r="7" fill="#c0503a"/>
    <path d="M5,-36 q1,-5 3,-1 q1,-5 3,-1 q1,-4 3,0" fill="${C.red}" stroke="${C.red}" stroke-width="2"/>
    <polygon points="15,-31 21,-29 15,-27" fill="${C.gold}"/>
    <ellipse cx="14" cy="-24" rx="1.8" ry="3" fill="${C.red}"/>
    ${eye(10, -31, shut, 1.5)}`);
}

function castle(x, y, s = 1) {
  const tower = (tx, roof) => `
    <rect x="${tx - 15}" y="-100" width="30" height="100" fill="#c9c3d9"/>
    <polygon points="${tx - 19},-100 ${tx},-136 ${tx + 19},-100" fill="${roof}"/>
    <path d="M${tx},-136 v-14" stroke="#6a5a7a" stroke-width="2"/><polygon points="${tx},-150 ${tx + 12},-146 ${tx},-142" fill="${C.red}"/>
    <rect x="${tx - 5}" y="-82" width="10" height="14" rx="5" fill="${C.window}"/>`;
  return wrap(x, y, s, false, `
    <rect x="-55" y="-72" width="110" height="72" fill="#d6d0e4"/>
    ${[-55, -33, -11, 11, 33].map((bx) => `<rect x="${bx}" y="-82" width="12" height="10" fill="#d6d0e4"/>`).join('')}
    ${tower(-62, '#e58fa3')}${tower(62, '#7c8fd1')}
    <path d="M-16,0 V-28 Q0,-46 16,-28 V0 Z" fill="#4a3a52"/>
    <rect x="-35" y="-56" width="12" height="16" rx="6" fill="${C.window}"/><rect x="23" y="-56" width="12" height="16" rx="6" fill="${C.window}"/>`);
}

function candyHouse(x, y, s = 1) {
  const dots = ['#e85d75', '#5dc1e8', '#f2c14e', '#8fd18f', '#c48fe8'];
  return wrap(x, y, s, false, `
    <rect x="-40" y="-54" width="80" height="54" fill="#b07a4a"/>
    <polygon points="-50,-52 0,-94 50,-52" fill="#f4a7c2"/>
    <path d="M-50,-52 ${'q6.25,8 12.5,0 '.repeat(8)}" fill="#fff"/>
    ${dots.map((c, k) => `<circle cx="${-30 + k * 15}" cy="-66" r="4" fill="${c}"/>`).join('')}
    ${dots.map((c, k) => `<circle cx="${-34 + k * 17}" cy="-8" r="3.5" fill="${c}"/>`).join('')}
    <rect x="-28" y="-42" width="18" height="16" rx="3" fill="${C.window}"/>
    <path d="M6,0 V-28 Q16,-38 26,-28 V0 Z" fill="#8a5a36"/>
    <path d="M-62,0 V-26" stroke="#fff" stroke-width="3"/><circle cx="-62" cy="-32" r="9" fill="#e85d75"/>
    <path d="M-66,-32 a4,4 0 1 1 8,0" stroke="#fff" stroke-width="2" fill="none"/>
    <path d="M62,0 V-22" stroke="#fff" stroke-width="3"/><circle cx="62" cy="-28" r="8" fill="#5dc1e8"/>`);
}

// The three little pigs' houses. material: straw | sticks | bricks
function cottage(x, y, s = 1, { material = 'bricks' } = {}) {
  const wall = { straw: C.straw, sticks: C.stick, bricks: C.brick }[material];
  let pattern = '';
  if (material === 'straw') {
    for (let i = -32; i <= 32; i += 6) pattern += `<path d="M${i},-46 v44" stroke="#c9a54a" stroke-width="1.5"/>`;
  } else if (material === 'sticks') {
    for (let i = -30; i <= 30; i += 10) pattern += `<rect x="${i - 3}" y="-48" width="6" height="48" rx="3" fill="#7d5532"/>`;
  } else {
    for (let r = 0; r < 6; r++) {
      pattern += `<path d="M-36,${-8 * r - 8} h72" stroke="#8e3d2c" stroke-width="1.2"/>`;
      for (let i = -36 + (r % 2) * 9; i < 36; i += 18) pattern += `<path d="M${i},${-8 * r} v-8" stroke="#8e3d2c" stroke-width="1.2"/>`;
    }
  }
  const roof = { straw: '#d9b24c', sticks: '#6e4a2a', bricks: '#7a3a2c' }[material];
  return wrap(x, y, s, false, `
    <rect x="-36" y="-48" width="72" height="48" fill="${wall}"/>${pattern}
    <polygon points="-46,-46 0,-84 46,-46" fill="${roof}"/>
    <path d="M-6,0 V-24 Q4,-32 14,-24 V0 Z" fill="#4a3a2a"/>
    <rect x="-28" y="-38" width="14" height="14" rx="2" fill="${C.window}"/>`);
}

function bowl(x, y, s = 1, color = '#7c8fd1') {
  return wrap(x, y, s, false, `
    <path d="M-14,-12 Q-13,0 0,0 Q13,0 14,-12 Z" fill="${color}"/>
    <ellipse cx="0" cy="-12" rx="14" ry="3" fill="#f1e2c4"/>
    <path d="M-4,-18 q2,-4 0,-8 M4,-18 q2,-4 0,-8" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/>`);
}

function chair(x, y, s = 1, color = '#9a6b3f') {
  return wrap(x, y, s, false, `
    <rect x="-14" y="-50" width="5" height="50" fill="${color}"/>
    <rect x="-14" y="-24" width="28" height="5" rx="2" fill="${color}"/>
    <rect x="10" y="-24" width="4" height="24" fill="${color}"/>`);
}

// A tall stack of mattresses (The Princess and the Pea).
function mattresses(x, y, s = 1, n = 8) {
  const colors = ['#e58fa3', '#7c8fd1', '#8fd18f', '#f2c14e', '#c48fe8', '#5dc1e8', '#f4a7c2', '#e8b84a'];
  let out = `<rect x="-46" y="-14" width="6" height="14" fill="#8a6244"/><rect x="40" y="-14" width="6" height="14" fill="#8a6244"/>`;
  for (let i = 0; i < n; i++) out += `<rect x="-48" y="${-14 - (i + 1) * 9}" width="96" height="9" rx="4" fill="${colors[i % colors.length]}"/>`;
  return wrap(x, y, s, false, out);
}

function shoe(x, y, s = 1, color = C.red) {
  return wrap(x, y, s, false, `
    <path d="M-12,0 Q-14,-10 -6,-10 L2,-8 Q12,-6 13,0 Z" fill="${color}"/>
    <path d="M-6,-10 q3,-4 6,0" stroke="#fff" stroke-width="1.2" fill="none"/>`);
}

function rock(x, y, s = 1) {
  return wrap(x, y, s, false, `<path d="M-34,0 Q-34,-22 -12,-26 Q8,-32 24,-20 Q36,-12 34,0 Z" fill="#6b7389"/>
    <path d="M-20,-16 q10,-6 20,-2" stroke="#8a92a8" stroke-width="2" fill="none"/>`);
}
