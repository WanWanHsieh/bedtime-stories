// SVG illustration building blocks. Every scene is a 400x300 viewBox.
const C = {
  sky: '#1d2b53', skyLow: '#2e3f73', hill: '#243f5c', hillFar: '#2c4a6b',
  tree: '#18304a', fox: '#ec8b3f', foxDark: '#c96a26', cream: '#fff2df',
  ink: '#2a1e1a', owl: '#8a6a4f', owlLight: '#c9a782', star: '#ffd95a',
  moon: '#fff4c4', grass: '#2f5a4f',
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

function tree(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-4" y="-14" width="8" height="16" fill="#132438"/>
    <polygon points="0,-90 -26,-40 26,-40" fill="${C.tree}"/>
    <polygon points="0,-66 -32,-12 32,-12" fill="${C.tree}"/></g>`;
}

function ground(y = 240, color = C.grass) {
  return `<path d="M0,${y} Q100,${y - 18} 200,${y} T400,${y} V300 H0 Z" fill="${color}"/>`;
}

// Fox origin is at its feet. flip=true faces left.
function fox(x, y, s = 1, { flip = false, pose = 'stand', eyes = 'open' } = {}) {
  const sx = flip ? -s : s;
  const eye = eyes === 'closed'
    ? `<path d="M15,-50 q3,3 6,0" stroke="${C.ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="18" cy="-50" r="2.4" fill="${C.ink}"/><circle cx="18.8" cy="-50.8" r="0.8" fill="#fff"/>`;
  const head = pose === 'lookup'
    ? 'rotate(-18 10 -36)'
    : pose === 'sleep' ? 'rotate(14 10 -36)' : '';
  const arms = pose === 'lift'
    ? `<path d="M20,-28 Q46,-48 36,-80" stroke="${C.foxDark}" stroke-width="6" stroke-linecap="round" fill="none"/>`
    : '';
  return `<g transform="translate(${x} ${y}) scale(${sx} ${s})">
    <path d="M-16,-18 Q-54,-8 -48,-48 Q-32,-30 -14,-30 Z" fill="${C.fox}"/>
    <circle cx="-47" cy="-45" r="6" fill="${C.cream}"/>
    <rect x="-12" y="-12" width="7" height="12" rx="3" fill="${C.foxDark}"/>
    <rect x="6" y="-12" width="7" height="12" rx="3" fill="${C.foxDark}"/>
    <ellipse cx="0" cy="-22" rx="22" ry="17" fill="${C.fox}"/>
    <ellipse cx="5" cy="-18" rx="11" ry="10" fill="${C.cream}"/>
    <g transform="${head}">
      <polygon points="2,-56 6,-76 14,-60" fill="${C.fox}"/>
      <polygon points="5,-60 6.5,-70 11,-61" fill="${C.ink}" opacity=".35"/>
      <polygon points="16,-60 25,-76 27,-56" fill="${C.fox}"/>
      <circle cx="14" cy="-46" r="16" fill="${C.fox}"/>
      <path d="M14,-42 Q26,-48 36,-43 Q28,-32 14,-34 Z" fill="${C.cream}"/>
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

function scene(content, { seed = 1, showMoon = true } = {}) {
  return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.sky}"/><stop offset="1" stop-color="${C.skyLow}"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#skyg)"/>
    ${skyStars(seed)}
    ${showMoon ? moon() : ''}
    ${content}</svg>`;
}
