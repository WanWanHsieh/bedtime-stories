// Daily stories batch k (each has a release date). Appends to STORIES from stories.js.
// Helpers (prefixed with k to avoid clashing with other batches).
const kDay = '<rect width="400" height="300" fill="#ffc87a" opacity=".16"/>';
const kDW = [['#d9473f', '#4f86d6'], ['#3f7a4a', '#e8b84a'], ['#7c8fd1', '#d9473f'], ['#e8b84a', '#5a9a5a'], ['#c48fe8', '#4f86d6'], ['#f4a7c2', '#7a5a9a'], ['#5dc1e8', '#e58f4a']];
const kFolkPal = [['#e58f4a', '#2b2430', 'short'], ['#7aa6d9', '#5a3b2a', 'bun'], ['#8fd18f', '#e8b84a', 'braids'], ['#c48fe8', '#2b2430', 'curly'], ['#f4a7c2', '#5a3b2a', 'long'], ['#e8b84a', '#c9c9d2', 'short']];

function kHall(night = true) {
  return `<rect width="400" height="300" fill="${night ? '#5b4a7a' : '#d8c4a0'}"/>
    <rect width="400" height="26" fill="${night ? '#4a3a66' : '#bfa57c'}"/>
    ${[100, 220].map((wx) => `<rect x="${wx - 5}" y="33" width="50" height="95" rx="25" fill="#d9b98f"/><rect x="${wx}" y="38" width="40" height="85" rx="20" fill="${night ? '#1d2b53' : '#8fc4ee'}"/>${night ? `<circle cx="${wx + 20}" cy="70" r="2" fill="#fff"/><circle cx="${wx + 28}" cy="90" r="1.6" fill="#fff"/>` : ''}`).join('')}
    <path d="M0,0 L34,0 Q26,120 40,230 L0,230 Z" fill="#a8384a"/><path d="M400,0 L366,0 Q374,120 360,230 L400,230 Z" fill="#a8384a"/>
    <rect y="240" width="400" height="60" fill="${night ? '#3b2d52' : '#9a7048'}"/><path d="M0,240H400" stroke="#2a1e3d" stroke-width="3"/>`;
}
function kCabin(night = false) {
  let planks = '';
  for (let i = 40; i < 400; i += 40) planks += `<path d="M${i},0 V245" stroke="#6a4a32" stroke-width="2"/>`;
  return `<rect width="400" height="300" fill="#8a6244"/>${planks}
    <rect y="245" width="400" height="55" fill="#5a3f2b"/><path d="M0,245H400" stroke="#3f2b1d" stroke-width="3"/>
    <rect x="300" y="45" width="66" height="76" rx="3" fill="#d9b98f"/><rect x="305" y="50" width="56" height="66" fill="${night ? '#1d2b53' : '#8fc4ee'}"/>
    ${night ? `<circle cx="340" cy="80" r="11" fill="${C.moon}"/><circle cx="346" cy="77" r="9" fill="#1d2b53"/>` : ''}
    <path d="M333,50 V116 M305,83 H361" stroke="#d9b98f" stroke-width="3"/>
    ${night ? '<rect width="400" height="300" fill="#1d1530" opacity=".3"/>' : ''}`;
}
function kMirror(x, y, s = 1, { face = false, glow = false, broken = false } = {}) {
  return wrap(x, y, s, false, `
    ${glow ? '<ellipse cx="0" cy="-72" rx="50" ry="66" fill="#e6d5ff" opacity=".28"/>' : ''}
    <path d="M-24,0 L-10,-30 M24,0 L10,-30" stroke="#9a7a2a" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="0" cy="-72" rx="32" ry="50" fill="#d6aa3a"/>
    <ellipse cx="0" cy="-72" rx="26" ry="44" fill="${broken ? '#7f95b8' : '#a9c9f0'}"/>
    ${face ? `<ellipse cx="0" cy="-72" rx="18" ry="24" fill="#efe4ff" opacity=".85"/>${eye(-7, -78, false, 2.3, '#5a3a8a')}${eye(7, -78, false, 2.3, '#5a3a8a')}<path d="M-6,-64 q6,6 12,0" stroke="#5a3a8a" stroke-width="1.6" fill="none" stroke-linecap="round"/>` : ''}
    ${broken ? '<path d="M-3,-116 L3,-92 L-9,-74 L5,-52 L-1,-30 M3,-92 L18,-84 M-9,-74 L-22,-80 M5,-52 L16,-46" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><polygon points="-26,-72 -14,-96 -10,-70" fill="#2a2548" opacity=".55"/>' : ''}`);
}
function kShards(x, y) {
  return `<g fill="#bcd6f2" opacity=".9"><polygon points="${x},${y} ${x + 12},${y - 3} ${x + 6},${y + 5}"/><polygon points="${x + 24},${y + 4} ${x + 34},${y} ${x + 32},${y + 8}"/><polygon points="${x - 18},${y + 6} ${x - 8},${y + 3} ${x - 12},${y + 10}"/><polygon points="${x + 48},${y - 2} ${x + 56},${y - 5} ${x + 55},${y + 3}"/></g>`;
}
function kApple(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M0,-15 q1,-6 4,-8" stroke="#5a3b2a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="5" cy="-21" rx="5" ry="2.5" fill="#5a9a4a" transform="rotate(-25 5 -21)"/>
    <circle cx="-4" cy="-8" r="8" fill="#d9473f"/><circle cx="4" cy="-8" r="8" fill="#d9473f"/>
    <path d="M-8,-12 q2,-4 5,-4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>`);
}
function kAnger(x, y) {
  return `<path d="M${x - 14},${y + 6} l-8,-6 M${x},${y} v-10 M${x + 14},${y + 6} l8,-6" stroke="${C.red}" stroke-width="3" stroke-linecap="round"/>`;
}
function kQueen(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', hairStyle: 'long', hair: C.hairBlack, top: '#7a2f6a', ...o });
}
function kOldWoman(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hood: '#6b6b78', hair: C.hairGray, hairStyle: 'short', top: '#58586a', ...o });
}
function kSnow(x, y, s = 1, o = {}) {
  return person(x, y, s, { hair: C.hairBlack, hairStyle: 'short', top: '#4f86d6', ...o });
}
function kPrince(x, y, s = 1, o = {}) {
  return person(x, y, s, { adult: true, hat: 'crown', dress: false, top: '#7c8fd1', legs: '#4a5a7a', hair: C.hairGold, ...o });
}
function kDwarf(x, y, s = 1, i = 0, o = {}) {
  const [hc, top] = kDW[i % kDW.length];
  return person(x, y, s * 0.62, { hat: 'cap', hatColor: hc, beard: '#f1f0f4', dress: false, top, legs: '#6a4a32', hair: '#c9c9d2', ...o });
}
// A person lying on their back (feet at the right end, head to the left).
function kLie(x, y, s = 1, o = {}) {
  return `<g transform="translate(${x} ${y}) rotate(-90)">${person(0, 0, s, o)}</g>`;
}
function kBedHead(x, y, s = 1, { hair = C.hairBlack, hat = null, eyes = 'closed' } = {}) {
  const hx = x - 38 * s, hy = y - 34 * s;
  return wrap(hx, hy, s, false, `
    <circle r="11" fill="${C.skin}"/>
    <path d="M-11,0 Q-12,-13 0,-12 Q12,-13 11,0 Q6,-7 0,-7 Q-6,-7 -11,0 Z" fill="${hair}"/>
    ${hat === 'crown' ? `<path d="M-8,-9 L-8,-18 L-4,-13 L0,-20 L4,-13 L8,-18 L8,-9 Z" fill="${C.gold}"/>` : hat ? `<polygon points="-10,-7 0,-26 10,-7" fill="${hat}"/><circle cx="0" cy="-26" r="2.4" fill="#fff"/>` : ''}
    ${eye(-4, 1, eyes === 'closed', 1.7)}${eye(4, 1, eyes === 'closed', 1.7)}${cheek(-7, 4)}${cheek(7, 4)}`);
}
function kFlowerBed(x, y, w) {
  let o = `<rect x="${x}" y="${y}" width="${w}" height="14" rx="5" fill="#8a6244"/><rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="7" rx="3" fill="#c9a06a"/>`;
  const cols = ['#f4a7b9', '#fff2df', '#f2c14e', '#c48fe8'];
  for (let i = 0; i < w / 14; i++) o += `<circle cx="${x + 5 + i * 14}" cy="${y + 2}" r="4.5" fill="${cols[i % 4]}"/><circle cx="${x + 5 + i * 14}" cy="${y + 2}" r="1.6" fill="#e8b84a"/>`;
  return o;
}
function kLanterns(y = 80) {
  const cols = ['#e85d75', '#f2c14e', '#5dc1e8', '#8fd18f', '#f4a7c2', '#c48fe8'];
  let o = `<path d="M0,${y} Q200,${y + 34} 400,${y}" stroke="#6a5a4a" stroke-width="2" fill="none"/>`;
  for (let i = 0; i < 8; i++) {
    const t = (i + 0.5) / 8, lx = t * 400, ly = y + 68 * t * (1 - t);
    o += `<ellipse cx="${lx.toFixed(0)}" cy="${(ly + 10).toFixed(0)}" rx="7" ry="9" fill="${cols[i % 6]}"/><ellipse cx="${lx.toFixed(0)}" cy="${(ly + 10).toFixed(0)}" rx="7" ry="9" fill="#fff" opacity=".25"/>`;
  }
  return o;
}
function kBunting(y = 60) {
  const cols = [C.red, C.gold, '#5dc1e8', '#8fd18f', '#f4a7c2'];
  let o = `<path d="M0,${y} Q200,${y + 30} 400,${y}" stroke="#6a5a4a" stroke-width="2" fill="none"/>`;
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10, fx = t * 400, fy = y + 60 * t * (1 - t);
    o += `<polygon points="${(fx - 9).toFixed(0)},${fy.toFixed(0)} ${(fx + 9).toFixed(0)},${fy.toFixed(0)} ${fx.toFixed(0)},${(fy + 18).toFixed(0)}" fill="${cols[i % 5]}"/>`;
  }
  return o;
}
function kSky() {
  return `<rect width="400" height="300" fill="#8fc8ee"/><rect y="140" width="400" height="160" fill="#c8e6f7" opacity=".7"/>
    <circle cx="340" cy="52" r="22" fill="#fff0a8"/><circle cx="340" cy="52" r="34" fill="#fff0a8" opacity=".3"/>
    ${cloud(80, 56, 0.8)}${cloud(210, 90, 0.6)}
    <path d="M0,215 Q90,170 190,208 T400,196 V300 H0 Z" fill="#8fbf8a"/>`;
}
function kTree(x, y, s = 1) {
  return wrap(x, y, s, false, `<rect x="-5" y="-40" width="10" height="42" fill="#7a5a3a"/><circle cx="0" cy="-58" r="26" fill="#4f9a55"/><circle cx="-16" cy="-44" r="16" fill="#4f9a55"/><circle cx="16" cy="-44" r="16" fill="#4f9a55"/>`);
}
function kGlint(x, y, r = 5) {
  return `<path d="M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r} Z" fill="#fff6a8"/>`;
}
function kEmperor(x, y, s = 1, { mode = 'robe', ...o } = {}) {
  const shirt = mode === 'shirt';
  const base = person(x, y, s, { adult: true, hat: 'crown', hair: C.hairGray, top: shirt ? '#f7f3ff' : '#8a3fb0', ...o });
  if (!shirt) return base;
  return base + wrap(x, y, s, o.flip, '<path d="M-17,-25 L17,-25 L15,-5 L-15,-5 Z" fill="#f7f3ff"/><path d="M-16,-9 H16" stroke="#7c8fd1" stroke-width="2.5"/>');
}
function kTrickster(x, y, s = 1, i = 0, o = {}) {
  const cols = [['#2f8a7a', '#c9873a'], ['#c9473f', '#4a5a9a']];
  const [hc, top] = cols[i % 2];
  return person(x, y, s, { adult: true, hat: 'pointy', hatColor: hc, hair: C.hairBlack, dress: false, top, legs: '#3a3a4a', ...o });
}
function kFolk(x, y, s = 1, i = 0, o = {}) {
  const [top, hair, hs] = kFolkPal[i % kFolkPal.length];
  return person(x, y, s, { top, hair, hairStyle: hs, dress: i % 2 === 0, legs: '#4a5a7a', adult: i % 3 === 0, ...o });
}
function kLoom(x, y, s = 1) {
  let threads = '';
  for (let i = -34; i <= 34; i += 6) threads += `<path d="M${i},-74 V-20" stroke="#e9dcc0" stroke-width="1.2" opacity=".85"/>`;
  return wrap(x, y, s, false, `
    <rect x="-42" y="-86" width="8" height="86" fill="#8a5a36"/><rect x="34" y="-86" width="8" height="86" fill="#8a5a36"/>
    <rect x="-42" y="-86" width="84" height="8" rx="3" fill="#6a4426"/><rect x="-42" y="-24" width="84" height="8" rx="3" fill="#6a4426"/>
    ${threads}<rect x="-30" y="-8" width="60" height="8" rx="3" fill="#a87a4a"/>`);
}
function kThink(x, y, txt = '?') {
  return `<circle cx="${x - 22}" cy="${y + 26}" r="3" fill="#fff"/><circle cx="${x - 12}" cy="${y + 14}" r="5" fill="#fff"/><ellipse cx="${x}" cy="${y - 6}" rx="22" ry="17" fill="#fff"/>
    <text x="${x}" y="${y + 1}" text-anchor="middle" font-size="20" font-family="Andika, sans-serif" fill="${C.ink}">${txt}</text>`;
}
function kWardrobe(x, y, s = 1) {
  const cols = ['#d9473f', '#4f86d6', '#e8b84a', '#5a9a5a', '#c48fe8', '#f4a7c2', '#e58f4a'];
  return wrap(x, y, s, false, `
    <rect x="-46" y="-120" width="92" height="120" rx="4" fill="#8a5a36"/><rect x="-40" y="-114" width="80" height="108" fill="#3a2a22"/>
    ${cols.map((c, k) => `<rect x="${-39 + k * 11}" y="-100" width="10" height="${64 + (k % 3) * 8}" rx="2" fill="${c}"/>`).join('')}
    <rect x="-46" y="-124" width="92" height="6" rx="2" fill="#6a4426"/>`);
}
function kGoat(x, y, s = 1, { flip = false, eyes = 'open', fur = '#efe9dc', dark = '#b3aa98' } = {}) {
  const shut = eyes === 'closed';
  return wrap(x, y, s, flip, `
    <path d="M-23,-32 q-8,-2 -6,-12" stroke="${fur}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[-16, -6, 8, 18].map((lx) => `<rect x="${lx - 2.5}" y="-20" width="5" height="20" fill="${dark}"/><rect x="${lx - 3}" y="-4" width="6" height="4" fill="#4a3a34"/>`).join('')}
    <ellipse cx="0" cy="-28" rx="25" ry="13" fill="${fur}"/>
    <path d="M12,-34 L20,-54 L31,-48 L25,-28 Z" fill="${fur}"/>
    <path d="M28,-62 q-9,-12 -3,-20 M33,-62 q-3,-14 5,-18" stroke="#c9b48a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="29" cy="-53" rx="11" ry="9" fill="${fur}"/>
    <ellipse cx="38" cy="-50" rx="6.5" ry="5.5" fill="#f6f1e6"/><circle cx="41" cy="-51" r="1.4" fill="${C.ink}"/>
    <ellipse cx="21" cy="-58" rx="7" ry="3" fill="${dark}" transform="rotate(25 21 -58)"/>
    <path d="M34,-45 l-1,10 l5,-9 Z" fill="${dark}"/>
    ${eye(30, -56, shut, 2)}${cheek(27, -50)}`);
}
function kTroll(x, y, s = 1, { flip = false, eyes = 'open', mood = 'grumpy', arms = 'down' } = {}) {
  const G = '#7f9d6c', D = '#5f7d52', shut = eyes === 'closed';
  const brows = mood === 'grumpy' || mood === 'shout' ? `<path d="M-13,-68 L-3,-64 M13,-68 L3,-64" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`
    : mood === 'sad' ? `<path d="M-13,-64 L-3,-68 M13,-64 L3,-68" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>` : '';
  const mouth = mood === 'grumpy' ? `<path d="M-6,-47 q6,-5 12,0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/><polygon points="-5,-48 -3,-43 -1,-48" fill="#fff"/><polygon points="1,-48 3,-43 5,-48" fill="#fff"/>`
    : mood === 'shout' ? `<ellipse cx="0" cy="-46" rx="7" ry="5.5" fill="#5a2a2a"/>`
      : mood === 'sad' ? `<path d="M-5,-46 q5,-3 10,0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`
        : `<path d="M-6,-48 q6,6 12,0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const armPaths = arms === 'up'
    ? `<path d="M-19,-40 L-32,-68 M19,-40 L32,-68" stroke="${G}" stroke-width="9" stroke-linecap="round"/>`
    : `<path d="M-20,-38 L-27,-14 M20,-38 L27,-14" stroke="${G}" stroke-width="9" stroke-linecap="round"/>`;
  return wrap(x, y, s, flip, `
    <rect x="-14" y="-16" width="11" height="16" fill="${D}"/><rect x="3" y="-16" width="11" height="16" fill="${D}"/>
    <ellipse cx="-9" cy="-1" rx="9" ry="4" fill="#4a3a34"/><ellipse cx="9" cy="-1" rx="9" ry="4" fill="#4a3a34"/>
    ${armPaths}
    <ellipse cx="0" cy="-32" rx="23" ry="22" fill="#7a5a3f"/><path d="M-12,-24 q12,8 24,0" stroke="#5a3f2b" stroke-width="2.5" fill="none"/>
    <ellipse cx="-17" cy="-59" rx="6" ry="4.5" fill="${G}"/><ellipse cx="17" cy="-59" rx="6" ry="4.5" fill="${G}"/>
    <circle cx="0" cy="-58" r="16" fill="${G}"/>
    <path d="M-9,-72 l-3,-9 l7,5 l2,-9 l4,9 l6,-6 l-1,10 Z" fill="${D}"/>
    <ellipse cx="0" cy="-55" rx="5.5" ry="4.5" fill="${D}"/>
    ${eye(-7, -61, shut, 2.6)}${eye(7, -61, shut, 2.6)}${cheek(-11, -52)}${cheek(11, -52)}
    ${brows}${mouth}`);
}
function kRiver(y = 236) {
  return `<rect y="${y}" width="400" height="${300 - y}" fill="#3f78b8"/>
    <path d="M110,262 q12,-6 24,0 t24,0 M200,278 q12,-6 24,0 t24,0 M130,290 q12,-6 24,0 t24,0" stroke="#d9efff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".6"/>`;
}
function kWaterFront(y = 276) {
  return `<rect y="${y}" width="400" height="${300 - y}" fill="#3f78b8" opacity=".78"/>
    <path d="M150,${y + 4} q12,-6 24,0 t24,0 t24,0 M110,${y + 16} q12,-6 24,0 t24,0" stroke="#d9efff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
}
function kTufts(x0, x1, y, seed, n = 14, flowersToo = true) {
  const r = rng(seed);
  let o = '';
  for (let i = 0; i < n; i++) {
    const tx = x0 + r() * (x1 - x0), ty = y + r() * 8;
    o += `<path d="M${tx.toFixed(0)},${ty.toFixed(0)} l-3,-9 M${tx.toFixed(0)},${ty.toFixed(0)} v-11 M${tx.toFixed(0)},${ty.toFixed(0)} l3,-9" stroke="#3f8a45" stroke-width="2" stroke-linecap="round"/>`;
    if (flowersToo && i % 3 === 0) o += `<circle cx="${(tx + 5).toFixed(0)}" cy="${(ty - 3).toFixed(0)}" r="3" fill="${['#f4a7b9', '#fff2df', '#f2c14e'][i % 3]}"/>`;
  }
  return o;
}
function kBanks() {
  return `<path d="M0,222 Q60,214 118,236 L118,300 H0 Z" fill="#8a6a44"/><path d="M0,222 Q60,214 118,236" stroke="#b6b26a" stroke-width="9" fill="none"/>
    <path d="M400,222 Q340,214 282,236 L282,300 H400 Z" fill="#7a5a3a"/><path d="M400,222 Q340,214 282,236" stroke="#5fae5a" stroke-width="10" fill="none"/>
    ${kTufts(300, 390, 228, 3)}`;
}
function kBridge() {
  let posts = '';
  for (let px = 105; px <= 295; px += 38) posts += `<rect x="${px - 2}" y="210" width="4" height="22" fill="#6a4426"/>`;
  return `<rect x="108" y="238" width="6" height="58" fill="#6a4426"/><rect x="286" y="238" width="6" height="58" fill="#6a4426"/>
    ${posts}<path d="M103,214 H297" stroke="#a87a4a" stroke-width="3"/>
    <rect x="92" y="231" width="216" height="9" rx="2" fill="#a87a4a"/><path d="M92,236 H308" stroke="#7a5430" stroke-width="1.5"/>`;
}
function kSplash(x, y, s = 1) {
  return wrap(x, y, s, false, `
    <path d="M-26,0 Q-22,-26 -10,-30 Q-8,-14 -4,-8 Q0,-34 6,-40 Q8,-18 12,-10 Q20,-26 28,-22 Q26,-8 30,0 Z" fill="#d9efff" opacity=".9"/>
    <g fill="#bfe3ff"><circle cx="-32" cy="-34" r="4"/><circle cx="-18" cy="-50" r="3.4"/><circle cx="2" cy="-58" r="4.4"/><circle cx="22" cy="-48" r="3.4"/><circle cx="36" cy="-32" r="4"/></g>`);
}
function kZ(x, y) {
  return `<text x="${x}" y="${y}" font-size="18" fill="${C.cream}" opacity=".8" font-family="Andika, sans-serif">z z z</text>`;
}
// Seven tiny beds in a row (Snow White's cabin), each with a sleeping dwarf head.
function kDwarfBeds(y, withHeads = true) {
  const blank = ['#d9473f', '#4f86d6', '#e8b84a', '#5a9a5a', '#c48fe8', '#f4a7c2', '#e58f4a'];
  return blank.map((c, i) => {
    const bx = 36 + i * 54;
    return bed(bx, y, 0.42, c) + (withHeads ? kBedHead(bx, y, 0.42, { hair: '#c9c9d2', hat: kDW[i][0] }) : '');
  }).join('');
}

STORIES.push(
  {
    id: 'snow-white',
    title: 'Snow White',
    zhTitle: '白雪公主',
    category: 'grimm',
    release: '2026-11-05',
    minutes: 6,
    cover: scene(`
      ${tree(40, 250, 1.2, C.treeDay)}${tree(365, 250, 1.1, C.treeDay)}
      ${ground(245, C.grassDay)}
      ${kDwarf(70, 264, 1.1, 0)}${kDwarf(112, 266, 1.1, 1)}
      ${kSnow(210, 266, 1.5)}
      ${kApple(330, 268, 2.2)}`, { seed: 501, sky: 'day' }),
    pages: [
      {
        en: 'Long ago, a kind girl named Snow White lived in a castle with the queen. Each day the queen asked her magic mirror, "Mirror, mirror, on the wall, who is the most beautiful of all?"',
        zh: '很久很久以前，有個善良的女孩叫白雪公主，和王后一起住在城堡裡。王后每天都問她的魔鏡：「魔鏡，魔鏡，牆上的魔鏡，誰是世界上最美麗的人？」',
        art: scene(`
          ${kHall(false)}
          ${kSnow(50, 270, 0.85)}
          ${kQueen(155, 270, 1.3)}
          ${kMirror(300, 272, 1.25, { face: true, glow: true })}`, { seed: 502, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'For a long time the mirror said, "You are, my queen." But one day it said, "Snow White is more beautiful." The queen felt jealous. Snow White felt afraid, so she ran into the forest.',
        zh: '很長一段時間，魔鏡都說：「是您，我的王后。」可是有一天，它說：「白雪公主更美麗。」王后心裡很嫉妒。白雪公主覺得害怕，就跑進了森林裡。',
        art: scene(`
          ${kHall(false)}
          ${kSnow(50, 270, 0.85, { arms: 'up' })}
          ${kQueen(155, 270, 1.3, { arms: 'up' })}${kAnger(155, 124)}
          ${kMirror(300, 272, 1.25, { face: true, glow: true })}`, { seed: 503, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Snow White ran deep into the forest. She found a tiny house with seven tiny beds. She was so tired that she lay down and fell asleep.',
        zh: '白雪公主跑進森林深處。她發現一間小小的房子，裡面有七張小小的床。她累壞了，就躺下來睡著了。',
        art: scene(`
          ${kCabin()}
          ${kDwarfBeds(228, false)}
          ${bed(200, 278, 1.3, '#f4a7c2')}${kBedHead(200, 278, 1.3)}
          ${kZ(262, 215)}`, { seed: 504, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Seven dwarfs came home and found Snow White. She told them her story. "You can stay with us," they said kindly. "But do not open the door to strangers."',
        zh: '七個小矮人下工回家，發現了白雪公主。她把自己的故事告訴他們。「你可以留下來跟我們住，」他們親切地說，「可是不要替陌生人開門。」',
        art: scene(`
          ${kCabin()}
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => kDwarf(26 + i * 44, 272, 1.0, i)).join('')}
          ${kSnow(352, 272, 1.0, { flip: true })}`, { seed: 505, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'The mirror told the queen where Snow White was. The queen wore old clothes and brought a magic red apple. Snow White took one bite and fell into a deep sleep. The queen hurried away.',
        zh: '魔鏡告訴王后白雪公主在哪裡。王后穿上破舊的衣服，帶著一顆神奇的紅蘋果來了。白雪公主咬了一口，就沉沉地睡著了。王后匆匆離開。',
        art: scene(`
          ${tree(30, 250, 1.1, C.treeDay)}${house(335, 258, 1.5)}
          ${ground(245, C.grassDay)}
          ${kOldWoman(105, 268, 1.3, { arms: 'out' })}
          ${kApple(152, 212, 1.1)}
          ${kSnow(205, 268, 1.1, { flip: true, arms: 'out' })}`, { seed: 506, sky: 'day' }),
      },
      {
        en: 'The dwarfs came home and could not wake her. They made a soft bed with flowers. They watched over her day and night, and kept her safe.',
        zh: '小矮人回到家，怎麼也叫不醒她。他們用花朵做了一張柔軟的床。他們日夜守著她，保護她的平安。',
        art: scene(`
          ${tree(370, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(8)}
          ${[0, 1, 2].map((i) => kDwarf(40 + i * 40, 258, 1.0, i)).join('')}
          ${[3, 4, 5, 6].map((i) => kDwarf(298 + (i - 3) * 30, 258, 1.0, i, { flip: true })).join('')}
          ${kFlowerBed(150, 252, 110)}
          ${kLie(262, 249, 0.95, { hair: C.hairBlack, top: '#4f86d6', eyes: 'closed' })}`, { seed: 507, sky: 'day' }),
      },
      {
        en: 'One day a prince walked by. He saw Snow White and said softly, "Please wake up." Snow White opened her eyes and smiled. The apple spell was gone!',
        zh: '有一天，一位王子經過。他看見白雪公主，輕輕地說：「請醒來吧。」白雪公主睜開眼睛，笑了。蘋果的魔法消失了！',
        art: scene(`
          ${tree(370, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(9)}
          ${kPrince(95, 262, 1.2)}
          ${kFlowerBed(150, 252, 110)}
          ${kLie(262, 249, 0.95, { hair: C.hairBlack, top: '#4f86d6' })}
          ${[0, 1, 2].map((i) => kDwarf(305 + i * 30, 258, 1.0, i, { flip: true, arms: 'up' })).join('')}`, { seed: 508, sky: 'day' }),
      },
      {
        en: 'At the castle, the magic mirror broke into pieces. The queen was not jealous any more. She went far away, and she was never mean again.',
        zh: '在城堡裡，魔鏡碎成了好多片。王后不再嫉妒了。她離開到很遠的地方，再也沒有使壞過。',
        art: scene(`
          ${kHall(false)}
          ${kMirror(290, 272, 1.25, { broken: true })}${kShards(250, 268)}
          ${kQueen(120, 272, 1.3, { flip: true })}`, { seed: 509, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'The dwarfs sang, the prince danced, and Snow White laughed. They all had a big party with cake and music.',
        zh: '小矮人唱歌，王子跳舞，白雪公主哈哈大笑。大家一起開了一場盛大的派對，有蛋糕，還有音樂。',
        art: scene(`
          ${tree(30, 250, 1.2, C.treeDay)}${tree(372, 250, 1.2, C.treeDay)}
          ${ground(245, C.grassDay)}${kLanterns(70)}
          ${[0, 1, 2, 3].map((i) => kDwarf(30 + i * 36, 262, 1.0, i, { arms: 'up' })).join('')}
          ${kSnow(200, 268, 1.2, { arms: 'up' })}
          ${kPrince(265, 268, 1.1, { flip: true, arms: 'up' })}
          ${[4, 5, 6].map((i) => kDwarf(320 + (i - 4) * 32, 262, 1.0, i, { flip: true, arms: 'up' })).join('')}`, { seed: 510, sky: 'day' }),
      },
      {
        en: 'That night, everyone was tired and happy. Snow White and the dwarfs went to bed in the little house. Good night, Snow White. Sleep well.',
        zh: '那天晚上，大家又累又快樂。白雪公主和小矮人們在小房子裡上床睡覺。晚安，白雪公主。好好睡。',
        art: scene(`
          ${kCabin(true)}
          ${kDwarfBeds(228)}
          ${bed(200, 278, 1.3, '#f4a7c2')}${kBedHead(200, 278, 1.3)}
          ${kZ(262, 215)}`, { seed: 511, showMoon: false }),
      },
    ],
  },
  {
    id: 'emperors-new-clothes',
    title: "The Emperor's New Clothes",
    zhTitle: '國王的新衣',
    category: 'andersen',
    release: '2026-11-06',
    minutes: 6,
    cover: scene(`
      ${kSky()}${ground(245, '#6fae5a')}
      ${kTrickster(95, 264, 1.0, 0, { arms: 'up' })}${kTrickster(315, 264, 1.0, 1, { arms: 'up', flip: true })}
      ${kEmperor(205, 268, 1.5, { mode: 'shirt', arms: 'up' })}
      ${kGlint(130, 150, 6)}${kGlint(285, 140, 5)}`, { seed: 521, showMoon: false }),
    pages: [
      {
        en: 'Long ago, there was an emperor who loved new clothes. He had a different suit for every hour of the day.',
        zh: '很久以前，有一位國王好愛新衣服。他一天裡每一個鐘頭都換一套不同的衣服。',
        art: scene(`
          ${kHall(false)}
          ${kWardrobe(305, 272, 1.15)}
          ${kEmperor(150, 270, 1.3, { arms: 'out' })}`, { seed: 522, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'One day, two tricksters came to town. "We can make magic cloth," they said. "Only clever people can see it."',
        zh: '有一天，兩個騙子來到城裡。「我們會織神奇的布，」他們說，「只有聰明的人才看得見。」',
        art: scene(`
          ${kSky()}${house(60, 215, 1.0)}${house(350, 210, 0.9)}
          ${ground(245, '#6fae5a')}
          ${kTrickster(75, 266, 1.2, 0, { arms: 'up' })}${kTrickster(145, 268, 1.2, 1, { arms: 'up' })}
          ${kGlint(105, 160, 6)}${kGlint(120, 140, 4)}${kGlint(88, 138, 4)}
          ${kEmperor(300, 268, 1.3, { flip: true })}`, { seed: 523, showMoon: false }),
      },
      {
        en: 'The emperor gave them gold and silk. They sat at their looms and pretended to weave all day and all night. But the looms were empty!',
        zh: '國王給了他們金子和絲線。他們坐在織布機前，假裝日夜不停地織布。可是織布機上什麼都沒有！',
        art: scene(`
          ${kHall(false)}
          ${kLoom(95, 270, 1.4)}${kLoom(280, 270, 1.4)}
          ${kTrickster(170, 270, 1.2, 0, { arms: 'out' })}${kTrickster(345, 270, 1.2, 1, { arms: 'out', flip: true })}
          ${kGlint(100, 190, 5)}${kGlint(285, 175, 5)}`, { seed: 524, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'The emperor sent his old helper to look. The helper saw nothing at all! "I must not say so," he thought. "People will think I am silly." "It is lovely!" he said.',
        zh: '國王派年老的助手去看看。助手什麼也沒看見！他心想：「我不能說出來，人們會以為我很笨。」他說：「真漂亮！」',
        art: scene(`
          ${kHall(false)}
          ${kLoom(310, 270, 1.4)}
          ${kTrickster(65, 270, 1.2, 0, { arms: 'out' })}${kTrickster(120, 270, 1.2, 1, { arms: 'up' })}
          ${person(220, 270, 1.2, { adult: true, glasses: true, hair: C.hairGray, hairStyle: 'short', top: '#3f7a4a', arms: 'up' })}
          ${kThink(220, 100)}`, { seed: 525, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'Soon the whole town talked about the magic cloth. Nobody wanted to look silly, so everyone said, "How beautiful!" Even the emperor said it, but he saw nothing too.',
        zh: '很快，全城的人都在談論那塊神奇的布。沒有人想被當成笨蛋，所以大家都說：「好美啊！」連國王也這麼說，可是他其實也什麼都沒看見。',
        art: scene(`
          ${kSky()}${house(50, 215, 0.9)}${house(350, 212, 0.9)}
          ${ground(245, '#6fae5a')}
          ${kFolk(40, 268, 1.0, 1, { arms: 'up' })}${kFolk(100, 266, 1.0, 2, { arms: 'up' })}
          ${kEmperor(205, 268, 1.2, { arms: 'up' })}
          ${kFolk(300, 266, 1.0, 3, { arms: 'up', flip: true })}${kFolk(360, 268, 1.0, 4, { arms: 'up', flip: true })}
          ${kGlint(150, 150, 5)}${kGlint(260, 140, 5)}`, { seed: 526, showMoon: false }),
      },
      {
        en: 'The tricksters pretended to sew a new suit. "It is as light as air," they said. The emperor stood in his long white nightshirt while they pretended to dress him.',
        zh: '騙子假裝縫好了一套新衣服。「它輕得像空氣一樣，」他們說。國王穿著長長的白色睡衣站著，他們假裝幫他穿上衣服。',
        art: scene(`
          ${kHall(false)}
          ${kTrickster(95, 270, 1.2, 0, { arms: 'out' })}
          ${kEmperor(200, 270, 1.3, { mode: 'shirt', arms: 'out' })}
          ${kTrickster(305, 270, 1.2, 1, { arms: 'out', flip: true })}
          ${kGlint(150, 200, 6)}${kGlint(250, 195, 6)}${kGlint(200, 120, 4)}`, { seed: 527, showMoon: false, sky: 'indoor' }),
      },
      {
        en: 'The emperor walked in a big parade. People lined the streets and cheered. "Oh, what a wonderful suit!" they all said.',
        zh: '國王走在盛大的遊行隊伍裡。人們站滿街道，大聲歡呼。「哇，多漂亮的衣服！」大家都說。',
        art: scene(`
          ${kSky()}${ground(245, '#6fae5a')}${kBunting(40)}
          <path d="M0,276 Q200,262 400,276" stroke="#e0c99a" stroke-width="22" opacity=".6" fill="none"/>
          ${kFolk(30, 262, 0.9, 0, { arms: 'up' })}${kFolk(78, 264, 0.9, 1, { arms: 'up' })}${kFolk(126, 262, 0.9, 2, { arms: 'up' })}
          ${kEmperor(205, 272, 1.3, { mode: 'shirt' })}
          ${kFolk(282, 262, 0.9, 3, { arms: 'up', flip: true })}${kFolk(330, 264, 0.9, 4, { arms: 'up', flip: true })}${kFolk(375, 262, 0.9, 5, { arms: 'up', flip: true })}`, { seed: 528, showMoon: false }),
      },
      {
        en: 'Then a small child said, "But he has no clothes on!" The people giggled. Then they all laughed and said, "It is true!"',
        zh: '這時，一個小孩說：「可是他沒有穿衣服啊！」人們先是偷笑，接著大家都笑了起來，說：「真的耶！」',
        art: scene(`
          ${kSky()}${ground(245, '#6fae5a')}${kBunting(40)}
          ${person(90, 268, 0.9, { hair: C.hairGold, hairStyle: 'braids', top: '#e85d75', arms: 'up' })}
          ${kEmperor(250, 272, 1.3, { mode: 'shirt', flip: true })}
          ${kFolk(330, 264, 0.9, 3, { arms: 'up', flip: true })}${kFolk(375, 266, 0.9, 1, { arms: 'up', flip: true })}
          ${kFolk(160, 262, 0.9, 2, { arms: 'up' })}
          <text x="62" y="170" font-size="28" fill="${C.red}" font-family="Andika, sans-serif">!</text>`, { seed: 529, showMoon: false }),
      },
      {
        en: 'The emperor felt shy for a moment. Then he laughed at himself too. "I was silly," he said. "From now on, I will listen to honest people." The tricksters ran away.',
        zh: '國王一下子覺得不好意思。接著他也笑自己。「我真傻，」他說，「從現在起，我要聽誠實的人說話。」騙子們跑掉了。',
        art: scene(`
          ${kSky()}${ground(245, '#6fae5a')}${kBunting(40)}
          ${kFolk(40, 264, 0.9, 0, { arms: 'up' })}${kFolk(95, 266, 0.9, 1, { arms: 'up' })}
          ${kEmperor(190, 272, 1.3, { mode: 'shirt', arms: 'up', eyes: 'closed' })}
          ${kFolk(280, 264, 0.9, 2, { arms: 'up', flip: true })}
          ${kTrickster(338, 258, 0.7, 0, { arms: 'up' })}${kTrickster(378, 260, 0.7, 1, { arms: 'up' })}`, { seed: 530, showMoon: false }),
      },
      {
        en: 'That night, the emperor went to bed in his soft nightshirt. He smiled and closed his eyes. Good night, kind emperor.',
        zh: '那天晚上，國王穿著柔軟的睡衣上床睡覺。他微笑著閉上眼睛。晚安，善良的國王。',
        art: scene(`
          ${kCabin(true)}
          <rect width="400" height="245" fill="#6a5a8a" opacity=".5"/><rect y="245" width="400" height="55" fill="#3b2d52"/>
          ${bed(200, 276, 1.4, '#8a3fb0')}${kBedHead(200, 276, 1.4, { hair: C.hairGray, hat: 'crown' })}
          ${kZ(268, 215)}`, { seed: 531, showMoon: false }),
      },
    ],
  },
  {
    id: 'three-billy-goats-gruff',
    title: "The Three Billy Goats Gruff",
    zhTitle: '三隻山羊嘎嘎嘎',
    category: 'folk',
    release: '2026-11-07',
    minutes: 5,
    cover: scene(`
      ${kSky()}${kRiver(236)}
      ${kTroll(200, 296, 0.75, { mood: 'grumpy' })}${kWaterFront(278)}
      ${kBanks()}${kBridge()}
      ${kGoat(140, 231, 0.6)}${kGoat(192, 231, 0.85)}${kGoat(258, 231, 1.15)}`, { seed: 541, showMoon: false }),
    pages: [
      {
        en: 'Three billy goats lived on a dry hill: Little Goat, Middle Goat, and Big Goat. Across the river, the grass was green and sweet. They wanted to cross the bridge.',
        zh: '三隻公山羊住在一座乾乾的山丘上：小山羊、中山羊和大山羊。河的對岸，青草又綠又甜。他們想過橋去。',
        art: scene(`
          ${kSky()}${kRiver(236)}${kBanks()}${kBridge()}
          ${kGoat(38, 226, 0.6)}${kGoat(100, 232, 0.85)}${kGoat(180, 232, 1.15)}`, { seed: 542, showMoon: false }),
      },
      {
        en: 'But a grumpy troll lived under the bridge. He liked quiet, and he did not like visitors. The goats were a little afraid.',
        zh: '可是橋下住著一個脾氣壞的山怪。他喜歡安靜，不喜歡有人來。山羊們有點害怕。',
        art: scene(`
          ${kSky()}${kRiver(236)}
          ${kTroll(200, 297, 0.8, { mood: 'grumpy' })}${kWaterFront(280)}
          ${kBanks()}${kBridge()}
          ${kGoat(35, 226, 0.6)}${kGoat(80, 228, 0.85)}`, { seed: 543, showMoon: false }),
      },
      {
        en: 'Little Goat went first. Trip-trap, trip-trap! "Who is that trip-trapping over my bridge?" roared the troll. "I am so small," said Little Goat. "Please wait for my bigger brother." "Oh, go on," grumbled the troll.',
        zh: '小山羊先上橋。嗒嗒，嗒嗒！「是誰在我的橋上嗒嗒嗒地走？」山怪吼道。小山羊說：「我好小喔。請等我的哥哥來吧。」「哼，走吧，」山怪嘟囔著。',
        art: scene(`
          ${kSky()}${kRiver(236)}
          ${kTroll(200, 297, 0.8, { mood: 'shout', arms: 'up' })}${kWaterFront(280)}
          ${kBanks()}${kBridge()}
          ${kGoat(25, 226, 0.85)}${kGoat(88, 232, 1.1)}
          ${kGoat(200, 231, 0.6)}`, { seed: 544, showMoon: false }),
      },
      {
        en: 'Next came Middle Goat. Trip-trap, trip-trap! "Who is that trip-trapping over my bridge?" roared the troll. "Wait for my big brother," said Middle Goat. "Oh, go on," said the troll.',
        zh: '接著中山羊來了。嗒嗒，嗒嗒！「是誰在我的橋上嗒嗒嗒地走？」山怪吼道。中山羊說：「請等我的大哥來吧。」「哼，走吧，」山怪說。',
        art: scene(`
          ${kSky()}${kRiver(236)}
          ${kTroll(200, 297, 0.8, { mood: 'shout', arms: 'up' })}${kWaterFront(280)}
          ${kBanks()}${kBridge()}
          ${kGoat(70, 230, 1.15)}
          ${kGoat(195, 231, 0.85)}
          ${kGoat(340, 226, 0.6, { flip: true })}`, { seed: 545, showMoon: false }),
      },
      {
        en: 'Then Big Goat came. Trip-trap, trip-trap! The troll jumped onto the bridge. "No one is passing today!" he roared. Big Goat lowered his horns.',
        zh: '接著大山羊來了。嗒嗒，嗒嗒！山怪跳上橋。「今天誰也別想過去！」他大吼。大山羊低下頭，亮出了角。',
        art: scene(`
          ${kSky()}${kRiver(236)}${kBanks()}${kBridge()}
          ${kGoat(325, 226, 0.6, { flip: true })}${kGoat(370, 228, 0.85, { flip: true })}
          ${kGoat(135, 232, 1.3)}
          ${kTroll(265, 232, 1.0, { flip: true, mood: 'shout' })}`, { seed: 546, showMoon: false }),
      },
      {
        en: 'Big Goat gave one big push. The troll flew off the bridge. Splash! He fell into the river and swam away.',
        zh: '大山羊用力一頂，山怪飛出了橋外。撲通！他掉進河裡，游走了。',
        art: scene(`
          ${kSky()}${kRiver(236)}
          ${kTroll(245, 298, 0.8, { mood: 'shout', arms: 'up' })}${kWaterFront(275)}
          ${kBanks()}${kBridge()}${kSplash(245, 262, 1.1)}
          ${kGoat(325, 226, 0.6, { flip: true })}${kGoat(370, 228, 0.85, { flip: true })}
          ${kGoat(150, 232, 1.3)}`, { seed: 547, showMoon: false }),
      },
      {
        en: 'The three goats walked across the bridge. They ate the green grass until their tummies were round. "Yum," said Little Goat. "This is the best grass ever."',
        zh: '三隻山羊走過橋去。他們吃著綠綠的青草，一直吃到肚子圓滾滾。「好好吃，」小山羊說，「這是最好吃的草。」',
        art: scene(`
          ${kSky()}${kTree(40, 232, 1.0)}${kTree(365, 228, 1.1)}
          ${ground(235, '#5fae5a')}${kTufts(10, 390, 250, 7, 30)}
          ${kGoat(70, 266, 0.7)}${kGoat(160, 268, 1.0)}${kGoat(270, 270, 1.35)}`, { seed: 548, showMoon: false }),
      },
      {
        en: 'Later the troll came back. He was wet and quiet. "I am sorry I was grumpy," he said. "May I have some grass too?" "Of course," said the goats. "There is plenty for all."',
        zh: '後來，山怪回來了。他全身濕答答的，安安靜靜。「對不起，我剛剛脾氣太壞了，」他說，「我也可以吃一點草嗎？」「當然可以，」山羊們說，「草夠大家吃。」',
        art: scene(`
          ${kSky()}${kRiver(236)}${kBanks()}${kBridge()}
          ${kTroll(150, 232, 1.0, { mood: 'sad' })}
          ${kGoat(215, 231, 0.6, { flip: true })}${kGoat(275, 230, 0.85, { flip: true })}${kGoat(348, 228, 1.15, { flip: true })}`, { seed: 549, showMoon: false }),
      },
      {
        en: 'The sun went down. The goats and the troll lay on the soft grass with full tummies. The troll was not grumpy any more. Good night, goats. Good night, troll.',
        zh: '太陽下山了。山羊們和山怪躺在柔軟的草地上，肚子飽飽的。山怪不再壞脾氣了。晚安，山羊。晚安，山怪。',
        art: scene(`
          ${tree(30, 250, 1.2, C.treeDay)}${tree(372, 250, 1.1, C.treeDay)}
          ${ground(245, C.grassDay)}${flowers(6)}
          ${kGoat(75, 266, 0.7, { eyes: 'closed' })}${kGoat(145, 268, 1.0, { eyes: 'closed' })}
          ${kTroll(225, 268, 0.9, { eyes: 'closed', mood: 'happy' })}
          ${kGoat(330, 270, 1.3, { eyes: 'closed', flip: true })}
          ${kZ(240, 150)}`, { seed: 550, sky: 'dusk' }),
      },
    ],
  },
);
