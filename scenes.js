// Rooms for "find it in the picture". Drawn in a 400×300 box.
// big: furniture drawn in the picture that can be tapped (<g data-w="...">).
// items: small things shown as emoji, shuffled into the slots each round; fixed: emoji that always sit in one place.
const WINDOW = (x, y, w, h, glass) => `<g data-w="window" class="hit"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="${glass}"/><path d="M${x + w / 2} ${y + 6}V${y + h - 6}M${x + 6} ${y + h / 2}H${x + w - 6}" stroke="#fff" stroke-width="4"/></g>`;
const DOOR = (x) => `<g data-w="door" class="hit"><rect x="${x}" y="70" width="55" height="140" fill="#9a6235"/><rect x="${x + 7}" y="80" width="41" height="55" fill="#ad7444"/><rect x="${x + 7}" y="145" width="41" height="55" fill="#ad7444"/><circle cx="${x + 43}" cy="145" r="4" fill="#f2c14e"/></g>`;
const PLANKS = (wall, floor, line) => `<rect width="400" height="210" fill="${wall}"/><rect y="210" width="400" height="90" fill="${floor}"/><path d="M0 240H400M0 270H400" stroke="${line}" stroke-width="2"/><rect y="205" width="400" height="6" fill="#fff" opacity=".6"/>`;

const ROOMS = [
  {
    id: 'bedroom', name: '臥室', icon: '🛏️',
    svg: PLANKS('#e9d3f0', '#c99566', '#b07f52') +
      WINDOW(30, 35, 100, 80, '#2c3e74') +
      '<circle cx="50" cy="55" r="1.5" fill="#fff"/><circle cx="112" cy="98" r="1.5" fill="#fff"/>' +
      DOOR(335) +
      '<rect x="200" y="62" width="100" height="6" fill="#8b5a2b"/>' +
      '<rect x="95" y="175" width="45" height="45" fill="#a8743f"/><rect x="100" y="185" width="35" height="12" fill="#bf8a52"/>' +
      '<g data-w="bed" class="hit"><rect x="150" y="120" width="14" height="110" rx="4" fill="#8b5a2b"/><rect x="150" y="185" width="170" height="35" rx="4" fill="#8b5a2b"/><rect x="306" y="170" width="14" height="60" rx="4" fill="#8b5a2b"/><rect x="164" y="168" width="142" height="22" rx="6" fill="#fff"/>' +
      '<g data-w="pillow" class="hit"><rect x="168" y="150" width="44" height="22" rx="10" fill="#fdfdfd" stroke="#d8d8d8"/></g>' +
      '<g data-w="blanket" class="hit"><rect x="215" y="160" width="95" height="34" rx="8" fill="#5b9bd5"/><path d="M225 170h75M225 182h75" stroke="#8fc0ec" stroke-width="3"/></g></g>',
    big: ['window', 'door', 'bed', 'pillow', 'blanket'],
    fixed: [{ w: 'moon', at: [95, 62] }, { w: 'clock', at: [250, 108] }],
    items: ['socks', 'book', 'ball', 'toy', 'shoes', 'hat', 'doll', 'car'],
    slots: [[220, 48], [280, 48], [117, 160], [40, 250], [95, 270], [165, 262], [235, 270], [300, 255], [360, 270]],
  },
  {
    id: 'kitchen', name: '廚房', icon: '🍳',
    svg: '<rect width="400" height="210" fill="#fff3d6"/><rect y="210" width="400" height="90" fill="#e4e4e4"/>' +
      '<path d="M0 240H400M0 270H400M50 210V300M100 210V300M150 210V300M200 210V300M250 210V300M300 210V300M350 210V300" stroke="#cfcfcf" stroke-width="2"/>' +
      WINDOW(175, 30, 100, 70, '#a8dcff') +
      '<rect x="10" y="80" width="150" height="6" fill="#8b5a2b"/>' +
      '<rect x="0" y="150" width="140" height="60" fill="#c0895a"/><rect x="0" y="145" width="145" height="8" fill="#eee"/><path d="M45 160v40M95 160v40" stroke="#a8743f" stroke-width="2"/>' +
      '<g data-w="table" class="hit"><rect x="190" y="180" width="150" height="10" rx="3" fill="#b5733d"/><rect x="200" y="190" width="8" height="50" fill="#9a6235"/><rect x="322" y="190" width="8" height="50" fill="#9a6235"/></g>' +
      '<g data-w="chair" class="hit"><rect x="378" y="140" width="8" height="100" fill="#d08b3e"/><rect x="345" y="195" width="41" height="8" fill="#d08b3e"/><rect x="348" y="203" width="6" height="37" fill="#d08b3e"/></g>',
    big: ['window', 'table', 'chair'],
    fixed: [],
    items: ['cup', 'spoon', 'fork', 'bowl', 'plate', 'apple', 'banana', 'orange', 'carrot', 'milk', 'bread', 'egg', 'cheese', 'cookie', 'basket'],
    slots: [[32, 68], [85, 68], [138, 68], [30, 133], [75, 133], [125, 133], [220, 167], [275, 167], [325, 167], [40, 265], [130, 270], [230, 270], [345, 270]],
  },
  {
    id: 'bathroom', name: '浴室', icon: '🛁',
    svg: '<rect width="400" height="210" fill="#d6eef8"/><path d="M0 40H400M0 80H400M0 120H400M0 160H400M0 200H400M50 0V210M100 0V210M150 0V210M200 0V210M250 0V210M300 0V210M350 0V210" stroke="#c2e2f0" stroke-width="2"/>' +
      '<rect y="210" width="400" height="90" fill="#9fc5d6"/><path d="M0 245H400M0 275H400" stroke="#8ab4c6" stroke-width="2"/>' +
      '<g data-w="mirror" class="hit"><ellipse cx="110" cy="70" rx="40" ry="45" fill="#e9f6ff" stroke="#c9a26b" stroke-width="6"/><path d="M90 50l20-15M88 70l32-25" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>' +
      '<rect x="60" y="140" width="100" height="10" rx="3" fill="#fff"/><rect x="70" y="150" width="80" height="60" fill="#f0e0c8"/><path d="M110 150v60" stroke="#d9c4a6" stroke-width="2"/>' +
      '<rect x="200" y="160" width="190" height="55" rx="20" fill="#fff" stroke="#d0d0d0" stroke-width="2"/><rect x="215" y="200" width="10" height="16" fill="#ccc"/><rect x="365" y="200" width="10" height="16" fill="#ccc"/>' +
      '<path d="M210 70H300" stroke="#999" stroke-width="4" stroke-linecap="round"/>' +
      '<g data-w="towel" class="hit"><rect x="230" y="72" width="45" height="62" rx="3" fill="#f28c8c"/><path d="M230 120h45M230 126h45" stroke="#fff" stroke-width="3"/></g>' +
      '<rect x="305" y="60" width="90" height="6" fill="#8b5a2b"/>',
    big: ['mirror', 'towel'],
    fixed: [],
    items: ['toothbrush', 'soap', 'duck', 'bottle', 'cup', 'basket', 'socks', 'shirt'],
    slots: [[75, 128], [145, 128], [225, 150], [365, 150], [322, 48], [370, 48], [40, 265], [120, 270], [200, 270], [300, 270], [370, 262]],
  },
  {
    id: 'living', name: '客廳', icon: '🛋️',
    svg: PLANKS('#f6e3c7', '#b98a5e', '#a37650') +
      WINDOW(40, 40, 90, 75, '#a8dcff') +
      DOOR(340) +
      '<rect x="250" y="85" width="85" height="6" fill="#8b5a2b"/>' +
      '<g data-w="lamp" class="hit"><path d="M95 130V215" stroke="#555" stroke-width="4"/><path d="M73 132H117L106 100H84Z" fill="#ffd166"/><ellipse cx="95" cy="216" rx="15" ry="4" fill="#555"/></g>' +
      '<g data-w="sofa" class="hit"><rect x="140" y="118" width="170" height="52" rx="14" fill="#e07a5f"/><rect x="130" y="160" width="190" height="35" rx="10" fill="#d06a50"/><rect x="120" y="140" width="25" height="65" rx="10" fill="#c45d44"/><rect x="305" y="140" width="25" height="65" rx="10" fill="#c45d44"/></g>' +
      '<rect x="160" y="225" width="130" height="8" fill="#8b5a2b"/><rect x="168" y="233" width="6" height="25" fill="#8b5a2b"/><rect x="276" y="233" width="6" height="25" fill="#8b5a2b"/>',
    big: ['window', 'door', 'lamp', 'sofa'],
    fixed: [{ w: 'clock', at: [210, 60] }],
    items: ['book', 'phone', 'flower', 'plant', 'ball', 'toy', 'car', 'umbrella', 'key', 'box', 'pen', 'pencil', 'paper', 'cookie', 'doll'],
    slots: [[180, 150], [270, 150], [175, 212], [225, 212], [275, 212], [266, 73], [320, 73], [40, 262], [125, 270], [320, 270], [370, 262]],
  },
];
