// SVG illustration building blocks. Every scene is a 400x300 viewBox.
const C = {
  sky: '#1d2b53', skyLow: '#2e3f73', hill: '#243f5c', hillFar: '#2c4a6b',
  tree: '#18304a', fox: '#ec8b3f', foxDark: '#c96a26', cream: '#fff2df',
  ink: '#2a1e1a', owl: '#8a6a4f', owlLight: '#c9a782', star: '#ffd95a',
  moon: '#fff4c4', grass: '#2f5a4f',
  // Daylight versions: ground(y, C.grassDay), tree(x, y, s, C.treeDay).
  grassDay: '#79c267', treeDay: '#3e9a55',
};

// Deterministic pseudo-random so the sky doesn't change between renders.
function rng(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function starPoints(R, r, n = 5) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 ? r : R;
    const a = (Math.PI / n) * i - Math.PI / 2;
    pts.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  return pts.join(' ');
}

function skyStars(seed = 7, count = 40, maxY = 180) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = rand() * 400, y = rand() * maxY, r = 0.6 + rand() * 1.4;
    out += `<circle class="twinkle" style="animation-delay:${(rand() * 4).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(0.5 + rand() * 0.5).toFixed(2)}"/>`;
  }
  return out;
}

function moon(x = 330, y = 60, r = 26) {
  return `<g><circle cx="${x}" cy="${y}" r="${r * 1.8}" fill="${C.moon}" opacity="0.08"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${C.moon}"/>
    <circle cx="${x + r * 0.45}" cy="${y - r * 0.2}" r="${r * 0.85}" fill="${C.sky}"/></g>`;
}

// color: C.tree for night scenes, C.treeDay in daylight.
function tree(x, y, s = 1, color = C.tree) {
  const trunk = color === C.tree ? '#132438' : '#7a5232';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-4" y="-14" width="8" height="16" fill="${trunk}"/>
    <polygon points="0,-90 -26,-40 26,-40" fill="${color}"/>
    <polygon points="0,-66 -32,-12 32,-12" fill="${color}"/></g>`;
}

function ground(y = 240, color = C.grass) {
  return `<path d="M0,${y} Q100,${y - 18} 200,${y} T400,${y} V300 H0 Z" fill="${color}"/>`;
}

// Fox origin is at its feet. flip=true faces left.
function fox(x, y, s = 1, { flip = false, pose = 'stand', eyes = 'open', body = C.fox, dark = C.foxDark, light = C.cream } = {}) {
  const sx = flip ? -s : s;
  const eye = eyes === 'closed'
    ? `<path d="M15,-50 q3,3 6,0" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="18" cy="-50" r="2.4" fill="${C.ink}"/><circle cx="18.8" cy="-50.8" r="0.8" fill="#fff"/>`;
  const head = pose === 'lookup'
    ? 'rotate(-18 10 -36)'
    : pose === 'sleep' ? 'rotate(14 10 -36)' : '';
  const arms = pose === 'lift'
    ? `<path d="M20,-28 Q46,-48 36,-80" stroke="${dark}" stroke-width="6" stroke-linecap="round" fill="none"/>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${sx} ${s})">
    <path d="M-16,-18 Q-54,-8 -48,-48 Q-32,-30 -14,-30 Z" fill="${body}"/>
    <circle cx="-47" cy="-45" r="6" fill="${light}"/>
    <rect x="-12" y="-12" width="7" height="12" rx="3" fill="${dark}"/>
    <rect x="6" y="-12" width="7" height="12" rx="3" fill="${dark}"/>
    <ellipse cx="0" cy="-22" rx="22" ry="17" fill="${body}"/>
    <ellipse cx="5" cy="-18" rx="11" ry="10" fill="${light}"/>
    <g transform="${head}">
      <polygon points="2,-56 6,-76 14,-60" fill="${body}"/>
      <polygon points="5,-60 6.5,-70 11,-61" fill="${C.ink}" opacity=".35"/>
      <polygon points="16,-60 25,-76 27,-56" fill="${body}"/>
      <circle cx="14" cy="-46" r="16" fill="${body}"/>
      <path d="M14,-42 Q26,-48 36,-43 Q28,-32 14,-34 Z" fill="${light}"/>
      <circle cx="35" cy="-43" r="2.8" fill="${C.ink}"/>
      ${eye}
      <circle cx="12" cy="-40" r="3" fill="#ff8f8f" opacity=".5"/>
    </g>${arms}</g>`;
}

function owl(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-16,-50 -12,-62 -6,-52" fill="${C.owl}"/>
    <polygon points="16,-50 12,-62 6,-52" fill="${C.owl}"/>
    <ellipse cx="0" cy="-28" rx="20" ry="28" fill="${C.owl}"/>
    <ellipse cx="0" cy="-18" rx="13" ry="15" fill="${C.owlLight}"/>
    <path d="M-10,-22 q3,3 6,0 M4,-22 q3,3 6,0 M-6,-14 q3,3 6,0" stroke="${C.owl}" stroke-width="1.2" fill="none"/>
    <circle cx="-8" cy="-40" r="8" fill="#fff"/><circle cx="8" cy="-40" r="8" fill="#fff"/>
    <circle cx="-7" cy="-40" r="4" fill="${C.ink}"/><circle cx="7" cy="-40" r="4" fill="${C.ink}"/>
    <circle cx="-6" cy="-41.5" r="1.3" fill="#fff"/><circle cx="8" cy="-41.5" r="1.3" fill="#fff"/>
    <polygon points="-3,-33 3,-33 0,-27" fill="#f2b33d"/>
    <path d="M-8,0 v4 M-4,0 v4 M4,0 v4 M8,0 v4" stroke="#f2b33d" stroke-width="2" stroke-linecap="round"/></g>`;
}

function branch(x, y, len = 120) {
  return `<path d="M${x},${y} q${len / 2},-8 ${len},4" stroke="#4a3626" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="${x + len * 0.8}" cy="${y - 6}" rx="10" ry="5" fill="${C.grass}"/>`;
}

// The little star character. mood: happy | sad | sleepy
function starKid(x, y, s = 1, { mood = 'happy', glow = 1 } = {}) {
  const eyes = mood === 'sleepy'
    ? `<path d="M-8,-2 q3,3 6,0 M2,-2 q3,3 6,0" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="-5" cy="-2" r="2.2" fill="${C.ink}"/><circle cx="5" cy="-2" r="2.2" fill="${C.ink}"/>`;
  const mouth = mood === 'sad'
    ? `<path d="M-4,7 q4,-4 8,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
    : `<path d="M-4,5 q4,4 8,0" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  const tear = mood === 'sad' ? `<ellipse cx="-7" cy="4" rx="1.6" ry="2.6" fill="#8fd3ff"/>` : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle class="glow" r="46" fill="${C.star}" opacity="${0.12 * glow}"/>
    <circle r="30" fill="${C.star}" opacity="${0.18 * glow}"/>
    <polygon points="${starPoints(24, 11)}" fill="${C.star}" stroke="#f4b72e" stroke-width="2" stroke-linejoin="round"/>
    ${eyes}${mouth}${tear}
    <circle cx="-9" cy="4" r="2.5" fill="#ff9f7a" opacity=".5"/><circle cx="9" cy="4" r="2.5" fill="#ff9f7a" opacity=".5"/></g>`;
}

function fallingTrail(x1, y1, x2, y2) {
  return `<path d="M${x1},${y1} L${x2},${y2}" stroke="${C.star}" stroke-width="3" stroke-linecap="round" opacity=".5" stroke-dasharray="2 8"/>`;
}

function flowers(seed, y = 270, count = 10) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = 10 + rand() * 380, yy = y + rand() * 20;
    out += `<circle cx="${x.toFixed(0)}" cy="${yy.toFixed(0)}" r="2.5" fill="${rand() > .5 ? '#f7c6d9' : '#cfe8ff'}" opacity=".8"/>`;
  }
  return out;
}

function speech(x, y, w, text) {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="#fff" opacity=".92"/>
    <text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" font-size="14" font-family="Andika, sans-serif" fill="${C.ink}">${text}</text></g>`;
}

// Backgrounds for scene({ sky }). Pick the one the story's moment calls for:
//   night (default: stars + moon), day (blue sky, sun, clouds), dusk (sunset), indoor (wall and
//   wooden floor with a window), underwater (sea, light rays, bubbles), snow (pale winter sky).
// Each kind has its own gradient id, so many scenes on one page never borrow each other's colors.
const SKIES = {
  night: ['#1d2b53', '#2e3f73'],
  day: ['#6fb8ec', '#cdeafc'],
  dusk: ['#4b3f7a', '#f2a272'],
  indoor: ['#efe0c6', '#e2cba6'],
  underwater: ['#2a86bf', '#0d3f66'],
  snow: ['#a9c3df', '#eef4fb'],
};

function backdrop(sky, seed, showMoon) {
  const rand = rng(seed);
  if (sky === 'night') return skyStars(seed) + (showMoon ? moon() : '');
  if (sky === 'day') {
    return `<circle cx="330" cy="58" r="40" fill="#fff6c8" opacity=".35"/><circle cx="330" cy="58" r="24" fill="#ffe27a"/>
      ${cloud(80 + rand() * 40, 60 + rand() * 20, 0.8)}${cloud(220 + rand() * 30, 40 + rand() * 20, 0.6)}`;
  }
  if (sky === 'dusk') {
    return `<circle cx="300" cy="200" r="60" fill="#ffd08a" opacity=".35"/><circle cx="300" cy="200" r="34" fill="#ffb86b"/>
      ${skyStars(seed, 10, 90)}`;
  }
  if (sky === 'indoor') {
    return `<rect y="225" width="400" height="75" fill="#b98b5e"/>
      ${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M0,${235 + k * 12} H400" stroke="#a37750" stroke-width="1.5"/>`).join('')}
      <rect y="220" width="400" height="6" fill="#d9bf98"/>
      <rect x="40" y="40" width="80" height="90" rx="4" fill="#bfe3f7" stroke="#fff" stroke-width="6"/>
      <path d="M80,40 V130 M40,85 H120" stroke="#fff" stroke-width="4"/>`;
  }
  if (sky === 'underwater') {
    let out = [60, 170, 290].map((x) => `<polygon points="${x},0 ${x + 40},0 ${x + 90},300 ${x + 10},300" fill="#fff" opacity=".07"/>`).join('');
    for (let i = 0; i < 14; i++) {
      out += `<circle cx="${(rand() * 400).toFixed(0)}" cy="${(rand() * 260).toFixed(0)}" r="${(1.5 + rand() * 4).toFixed(1)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
    }
    return out + `<path d="M0,270 Q100,255 200,270 T400,268 V300 H0 Z" fill="#e8d6a8"/>`;
  }
  if (sky === 'snow') return snow(seed, 30) + `<circle cx="320" cy="60" r="20" fill="#fff" opacity=".7"/>`;
  return '';
}

// Every scene gets its own gradient id. Shared ids broke the reader: the shelf (hidden while
// reading) holds covers with the same id, the page's url(#id) resolved to the hidden one,
// and a gradient inside display:none is not painted, so the sky showed the dark page behind.
let sceneCount = 0;

function scene(content, { seed = 1, showMoon = true, sky = 'night' } = {}) {
  const [top, bottom] = SKIES[sky] || SKIES.night;
  const id = `sky-${SKIES[sky] ? sky : 'night'}-${++sceneCount}`;
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#${id})"/>
    ${backdrop(sky, seed, showMoon)}
    ${content}</svg>`;
}

// ---------- More characters (all face right, origin at the feet; flip=true faces left) ----------
Object.assign(C, {
  bear: '#a0714c', bearLight: '#dcb68e', bunny: '#f1ece6', pink: '#f4a7b9',
  cat: '#9aa3b8', catDark: '#7a8398', mouse: '#bdb5cc', turtle: '#5f9e5c', turtleSkin: '#b4d68f',
  duck: '#ffd24a', beak: '#f39a3d', hedgehog: '#6e523d', whale: '#5b8fd6', whaleLight: '#a9c8f0',
  sea: '#20406f', seaLight: '#2d5690', cloud: '#e4e9f7', house: '#c96f4a', wall: '#f0dcc0',
  window: '#ffd27a', firefly: '#d9ff7a',
});

function eye(x, y, closed, r = 2.4, color = C.ink) {
  return closed
    ? `<path d="M${x - 3},${y} q3,3 6,0" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>`;
}

function cheek(x, y) {
  return `<circle cx="${x}" cy="${y}" r="3" fill="#ff8f8f" opacity=".45"/>`;
}

function wrap(x, y, s, flip, inner) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${inner}</g>`;
}

function bear(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <rect x="-16" y="-14" width="11" height="14" rx="5" fill="${C.bear}"/>
    <rect x="6" y="-14" width="11" height="14" rx="5" fill="${C.bear}"/>
    <ellipse cx="0" cy="-30" rx="26" ry="27" fill="${C.bear}"/>
    <ellipse cx="4" cy="-25" rx="15" ry="16" fill="${C.bearLight}"/>
    <circle cx="-4" cy="-83" r="8" fill="${C.bear}"/><circle cx="-4" cy="-83" r="4" fill="${C.bearLight}"/>
    <circle cx="24" cy="-83" r="8" fill="${C.bear}"/><circle cx="24" cy="-83" r="4" fill="${C.bearLight}"/>
    <circle cx="10" cy="-66" r="20" fill="${C.bear}"/>
    <ellipse cx="22" cy="-60" rx="10" ry="8" fill="${C.bearLight}"/>
    <ellipse cx="28" cy="-63" rx="3.5" ry="2.6" fill="${C.ink}"/>
    ${eye(14, -71, shut)}${cheek(9, -60)}`);
}

function bunny(x, y, s = 1, { flip = false, eyes = 'open', fur = C.bunny } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <circle cx="-17" cy="-18" r="6" fill="#fff"/>
    <ellipse cx="0" cy="-19" rx="18" ry="17" fill="${fur}"/>
    <ellipse cx="10" cy="-3" rx="8" ry="4" fill="${fur}"/>
    <ellipse cx="2" cy="-74" rx="5" ry="17" fill="${fur}" transform="rotate(-12 2 -60)"/>
    <ellipse cx="2" cy="-74" rx="2.4" ry="12" fill="${C.pink}" transform="rotate(-12 2 -60)"/>
    <ellipse cx="13" cy="-74" rx="5" ry="17" fill="${fur}" transform="rotate(10 13 -60)"/>
    <ellipse cx="13" cy="-74" rx="2.4" ry="12" fill="${C.pink}" transform="rotate(10 13 -60)"/>
    <circle cx="9" cy="-45" r="14" fill="${fur}"/>
    <ellipse cx="21" cy="-43" rx="2.5" ry="2" fill="${C.pink}"/>
    ${eye(14, -48, shut, 2.2)}${cheek(10, -40)}`);
}

function cat(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-16,-16 Q-40,-30 -28,-58" stroke="${C.cat}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="-12" y="-12" width="7" height="12" rx="3" fill="${C.catDark}"/>
    <rect x="6" y="-12" width="7" height="12" rx="3" fill="${C.catDark}"/>
    <ellipse cx="0" cy="-20" rx="20" ry="15" fill="${C.cat}"/>
    <polygon points="2,-50 5,-66 13,-54" fill="${C.cat}"/>
    <polygon points="15,-54 23,-66 24,-48" fill="${C.cat}"/>
    <circle cx="13" cy="-42" r="14" fill="${C.cat}"/>
    <path d="M20,-38 l14,-3 M20,-36 l14,2" stroke="#e8ecf5" stroke-width="1" opacity=".8"/>
    <polygon points="23,-41 27,-41 25,-38" fill="${C.pink}"/>
    ${eye(17, -46, shut, 2.2)}${cheek(12, -36)}`);
}

function mouse(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-13,-8 Q-30,-2 -28,-16 Q-26,-26 -36,-24" stroke="${C.pink}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-11" rx="14" ry="11" fill="${C.mouse}"/>
    <circle cx="6" cy="-31" r="8" fill="${C.mouse}"/><circle cx="6" cy="-31" r="4.5" fill="${C.pink}"/>
    <path d="M2,-24 Q12,-34 24,-20 Q12,-12 2,-16 Z" fill="${C.mouse}"/>
    <circle cx="24" cy="-20" r="2" fill="${C.pink}"/>
    ${eye(13, -23, shut, 1.8)}`);
}

function turtle(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <ellipse cx="-14" cy="-3" rx="6" ry="4" fill="${C.turtleSkin}"/>
    <ellipse cx="14" cy="-3" rx="6" ry="4" fill="${C.turtleSkin}"/>
    <circle cx="30" cy="-14" r="9" fill="${C.turtleSkin}"/>
    <path d="M-28,-4 Q-26,-38 0,-38 Q26,-38 28,-4 Z" fill="${C.turtle}"/>
    <path d="M-12,-8 L-8,-26 L8,-26 L12,-8 M-8,-26 L-20,-14 M8,-26 L20,-14" stroke="#4a8048" stroke-width="2" fill="none"/>
    ${eye(33, -16, shut, 1.9)}${cheek(30, -10)}`);
}

function duck(x, y, s = 1, { flip = false, eyes = 'open', feather = C.duck } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-6,0 v-4 M4,0 v-4" stroke="${C.beak}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-20,-18 Q-26,-30 -14,-28 Q0,-34 14,-24 Q18,-6 0,-4 Q-18,-4 -20,-18 Z" fill="${feather}"/>
    <path d="M-8,-20 Q2,-26 8,-16" stroke="#e8b52c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="12" cy="-36" r="10" fill="${feather}"/>
    <path d="M20,-37 Q30,-36 28,-31 Q22,-30 19,-32 Z" fill="${C.beak}"/>
    ${eye(14, -39, shut, 1.9)}${cheek(12, -32)}`);
}

function hedgehog(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  let spikes = '';
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (0.98 - i * 0.075);
    spikes += `${(Math.cos(a) * 24 - 4).toFixed(1)},${(-Math.sin(a) * 22 - 6).toFixed(1)} `;
    spikes += `${(Math.cos(a - 0.04) * 34 - 4).toFixed(1)},${(-Math.sin(a - 0.04) * 31 - 6).toFixed(1)} `;
  }
  return wrap(x, y, s, flip, `
    <polygon points="-30,-4 ${spikes}20,-6" fill="${C.hedgehog}"/>
    <ellipse cx="-4" cy="-14" rx="24" ry="14" fill="${C.hedgehog}"/>
    <path d="M8,-26 Q30,-22 34,-12 Q26,-2 8,-4 Z" fill="${C.bearLight}"/>
    <circle cx="34" cy="-12" r="2.6" fill="${C.ink}"/>
    <rect x="-12" y="-6" width="6" height="6" rx="3" fill="${C.hedgehog}"/><rect x="6" y="-6" width="6" height="6" rx="3" fill="${C.hedgehog}"/>
    ${eye(20, -16, shut, 2)}${cheek(16, -9)}`);
}

// Whale origin is its belly at the waterline.
function whale(x, y, s = 1, { flip = false, eyes = 'open', spout = true } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    ${spout ? `<path d="M10,-46 q-6,-14 -14,-16 M10,-46 q2,-16 0,-22 M10,-46 q8,-12 16,-14" stroke="${C.whaleLight}" stroke-width="3" fill="none" stroke-linecap="round"/>` : ''}
    <path d="M-50,-16 L-66,-32 L-62,-12 L-68,4 Z" fill="${C.whale}"/>
    <path d="M-52,-10 Q-40,-46 4,-46 Q40,-46 44,-14 Q46,4 0,4 Q-40,4 -52,-10 Z" fill="${C.whale}"/>
    <path d="M-30,0 Q0,-4 40,-6 Q40,4 0,4 Q-26,4 -30,0 Z" fill="${C.whaleLight}"/>
    ${eye(24, -20, shut, 2.6)}${cheek(30, -12)}`);
}

function sheep(x, y, s = 1, { flip = false, eyes = 'open' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <rect x="-12" y="-12" width="5" height="12" fill="#4a3c3a"/><rect x="8" y="-12" width="5" height="12" fill="#4a3c3a"/>
    <g fill="#f4f1ec"><circle cx="-14" cy="-22" r="10"/><circle cx="0" cy="-28" r="12"/><circle cx="14" cy="-22" r="10"/><circle cx="0" cy="-16" r="12"/></g>
    <ellipse cx="22" cy="-30" rx="8" ry="10" fill="#4a3c3a"/>
    <ellipse cx="16" cy="-36" rx="5" ry="2.5" fill="#4a3c3a" transform="rotate(-20 16 -36)"/>
    ${eye(24, -32, shut, 1.6, '#fff')}`);
}

function firefly(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <circle r="10" fill="${C.firefly}" opacity=".18"/><circle r="5" fill="${C.firefly}" opacity=".35"/>
    <circle r="2.6" fill="${C.firefly}"/>`);
}

function fireflies(seed, count = 8, box = [20, 120, 380, 240]) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    out += firefly(box[0] + rand() * (box[2] - box[0]), box[1] + rand() * (box[3] - box[1]), 0.7 + rand() * 0.6);
  }
  return out;
}

function cloud(x, y, s = 1, { face = false, eyes = 'closed' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, false, `
    <g fill="${C.cloud}"><circle cx="-26" cy="0" r="16"/><circle cx="0" cy="-10" r="22"/><circle cx="26" cy="-2" r="17"/>
    <rect x="-42" y="0" width="84" height="14" rx="7"/></g>
    ${face ? `${eye(-8, -2, shut, 2)}${eye(8, -2, shut, 2)}<path d="M-3,5 q3,3 6,0" stroke="${C.ink}" stroke-width="1.5" fill="none" stroke-linecap="round"/>${cheek(-13, 4)}${cheek(13, 4)}` : ''}`);
}

// A full moon with a face. mood: sleepy | awake
function moonFace(x, y, r = 40, { mood = 'sleepy' } = {}) {
  const shut = mood === 'sleepy';
  const k = r / 40;
  return `<g transform="translate(${x} ${y})">
    <circle r="${r * 1.7}" fill="${C.moon}" opacity=".08"/><circle r="${r}" fill="${C.moon}"/>
    <circle cx="${-16 * k}" cy="${18 * k}" r="${5 * k}" fill="#efe2a6"/><circle cx="${20 * k}" cy="${-22 * k}" r="${4 * k}" fill="#efe2a6"/>
    <g transform="scale(${k * 1.6})">${eye(-7, -2, shut, 2)}${eye(7, -2, shut, 2)}
    <path d="M-4,6 q4,4 8,0" stroke="${C.ink}" stroke-width="1.5" fill="none" stroke-linecap="round"/>${cheek(-12, 4)}${cheek(12, 4)}</g></g>`;
}

function house(x, y, s = 1, { lit = true } = {}) {
  return wrap(x, y, s, false, `
    <rect x="-34" y="-50" width="68" height="50" fill="${C.wall}"/>
    <polygon points="-44,-48 0,-86 44,-48" fill="${C.house}"/>
    <rect x="18" y="-86" width="10" height="20" fill="${C.house}"/>
    <rect x="-24" y="-38" width="18" height="18" rx="2" fill="${lit ? C.window : '#4a5a7a'}"/>
    <path d="M-15,-38 v18 M-24,-29 h18" stroke="${C.wall}" stroke-width="2"/>
    <rect x="6" y="-30" width="16" height="30" rx="8" fill="${C.house}"/>`);
}

function sea(y = 220, seed = 1) {
  const rand = rng(seed);
  let glints = '';
  for (let i = 0; i < 12; i++) {
    const gx = rand() * 400, gy = y + 12 + rand() * (290 - y);
    glints += `<path d="M${gx.toFixed(0)},${gy.toFixed(0)} h${(6 + rand() * 12).toFixed(0)}" stroke="${C.moon}" stroke-width="2" stroke-linecap="round" opacity=".35"/>`;
  }
  return `<path d="M0,${y} Q50,${y - 8} 100,${y} T200,${y} T300,${y} T400,${y} V300 H0 Z" fill="${C.sea}"/>
    <path d="M0,${y + 30} Q50,${y + 22} 100,${y + 30} T200,${y + 30} T300,${y + 30} T400,${y + 30} V300 H0 Z" fill="${C.seaLight}" opacity=".5"/>${glints}`;
}

function flower(x, y, color = C.pink, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M0,0 v-22" stroke="${C.turtle}" stroke-width="2.5"/>
    <ellipse cx="5" cy="-10" rx="5" ry="2.5" fill="${C.turtle}" transform="rotate(-30 5 -10)"/>
    <g fill="${color}"><circle cx="0" cy="-30" r="5"/><circle cx="7" cy="-24" r="5"/><circle cx="-7" cy="-24" r="5"/><circle cx="4" cy="-17" r="5"/><circle cx="-4" cy="-17" r="5"/></g>
    <circle cx="0" cy="-23" r="4" fill="${C.star}"/>`);
}

function mushroom(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <rect x="-6" y="-16" width="12" height="16" rx="4" fill="${C.cream}"/>
    <path d="M-20,-14 Q-18,-36 0,-36 Q18,-36 20,-14 Z" fill="#d9534f"/>
    <circle cx="-8" cy="-26" r="3" fill="#fff"/><circle cx="6" cy="-30" r="2.5" fill="#fff"/><circle cx="10" cy="-20" r="2" fill="#fff"/>`);
}

function snowman(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <circle cx="0" cy="-22" r="22" fill="#f4f7ff"/><circle cx="0" cy="-60" r="16" fill="#f4f7ff"/>
    <circle cx="-5" cy="-63" r="2" fill="${C.ink}"/><circle cx="5" cy="-63" r="2" fill="${C.ink}"/>
    <polygon points="0,-58 14,-56 0,-54" fill="${C.beak}"/>
    <path d="M-14,-48 q14,8 28,0" stroke="#d9534f" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="0" cy="-30" r="2" fill="${C.ink}"/><circle cx="0" cy="-18" r="2" fill="${C.ink}"/>`);
}

function snow(seed, count = 40) {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    out += `<circle cx="${(rand() * 400).toFixed(0)}" cy="${(rand() * 300).toFixed(0)}" r="${(1.2 + rand() * 2).toFixed(1)}" fill="#fff" opacity=".85"/>`;
  }
  return out;
}

function boat(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-40,-14 L40,-14 L28,4 L-28,4 Z" fill="${C.house}"/>
    <path d="M0,-14 V-70" stroke="#6a4a32" stroke-width="3"/>
    <polygon points="2,-68 34,-22 2,-22" fill="${C.cream}"/>`);
}

function honeyPot(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-16,-30 Q-22,-14 -14,0 H14 Q22,-14 16,-30 Z" fill="#d9a441"/>
    <rect x="-18" y="-36" width="36" height="8" rx="4" fill="#b98330"/>
    <path d="M-10,-30 q0,10 4,10 q4,0 4,-10" fill="${C.star}"/>`);
}

function bed(x, y, s = 1, color = '#7c8fd1') {
  return wrap(x, y, s, false, `
    <rect x="-60" y="-40" width="10" height="40" rx="3" fill="#8a6244"/>
    <rect x="50" y="-26" width="10" height="26" rx="3" fill="#8a6244"/>
    <rect x="-54" y="-24" width="108" height="14" rx="4" fill="#fff"/>
    <ellipse cx="-38" cy="-28" rx="14" ry="7" fill="#fff"/>
    <rect x="-24" y="-30" width="78" height="20" rx="6" fill="${color}"/>`);
}

function teacup(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <ellipse cx="0" cy="0" rx="34" ry="6" fill="#dfe6f5"/>
    <path d="M24,-24 q14,0 12,10 q-2,8 -14,6" stroke="#f4f7ff" stroke-width="4" fill="none"/>
    <path d="M-26,-30 Q-24,-2 0,-2 Q24,-2 26,-30 Z" fill="#f4f7ff"/>
    <ellipse cx="0" cy="-30" rx="26" ry="5" fill="#cfd8ee"/>
    <path d="M-16,-16 q4,-4 8,0 q4,4 8,0 q4,-4 8,0" stroke="${C.pink}" stroke-width="2" fill="none"/>`);
}
