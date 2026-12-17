// Places for "find it in the picture": rooms, outdoor places and story places. Drawn in a 400×300 box.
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

// Outdoor places. Everything to find here is a word from the stories.
const TREE = (x, y, s = 1) => `<g data-w="tree" class="hit"><rect x="${x - 6 * s}" y="${y + 40 * s}" width="${12 * s}" height="${45 * s}" fill="#8b5a2b"/><circle cx="${x}" cy="${y + 20 * s}" r="${32 * s}" fill="#4caf50"/><circle cx="${x - 20 * s}" cy="${y + 38 * s}" r="${20 * s}" fill="#43a047"/><circle cx="${x + 20 * s}" cy="${y + 38 * s}" r="${20 * s}" fill="#43a047"/></g>`;
const PINE = (x, y, s = 1) => `<g data-w="tree" class="hit"><rect x="${x - 6 * s}" y="${y + 110 * s}" width="${12 * s}" height="${30 * s}" fill="#7a4a24"/><path d="M${x} ${y}L${x + 40 * s} ${y + 70 * s}H${x - 40 * s}ZM${x} ${y + 35 * s}L${x + 48 * s} ${y + 115 * s}H${x - 48 * s}Z" fill="#2e7d4f"/></g>`;
const SUN = (x, y) => `<g data-w="sun" class="hit"><circle cx="${x}" cy="${y}" r="24" fill="#ffd54f"/><circle cx="${x}" cy="${y}" r="32" fill="#ffd54f" opacity=".3"/></g>`;
const CLOUD = (x, y) => `<g fill="#fff" opacity=".9"><circle cx="${x}" cy="${y}" r="14"/><circle cx="${x + 16}" cy="${y - 6}" r="17"/><circle cx="${x + 34}" cy="${y}" r="13"/></g>`;

ROOMS.push(
  {
    id: 'farm', name: '農場', icon: '🚜',
    svg: '<rect width="400" height="300" fill="#bfe6ff"/>' + CLOUD(150, 40) + SUN(350, 48) +
      '<path d="M0 175Q100 140 200 170T400 165V300H0Z" fill="#9ed36a"/><rect y="185" width="400" height="115" fill="#8bc95a"/>' +
      '<rect x="25" y="95" width="105" height="90" fill="#d9534f"/><path d="M15 100L77 55L140 100Z" fill="#a33b37"/><rect x="60" y="130" width="35" height="55" fill="#fff"/><path d="M60 130L95 185M95 130L60 185" stroke="#d9534f" stroke-width="4"/>' +
      TREE(300, 95) +
      '<path d="M150 200H400M150 188H400" stroke="#c8a165" stroke-width="5"/><path d="M160 180v28M210 180v28M260 180v28M310 180v28M360 180v28" stroke="#b08850" stroke-width="7"/>',
    big: ['sun', 'tree'],
    fixed: [],
    items: ['cow', 'pig', 'hen', 'sheep', 'horse', 'duck', 'egg', 'dog', 'cat', 'mouse', 'straw', 'carrot', 'apple'],
    slots: [[40, 220], [100, 225], [160, 240], [220, 228], [280, 240], [345, 228], [40, 270], [100, 270], [165, 270], [230, 270], [295, 270], [360, 270], [220, 120]],
  },
  {
    id: 'forest', name: '森林', icon: '🌲',
    svg: '<rect width="400" height="300" fill="#d8f0e0"/>' + CLOUD(170, 30) +
      '<rect y="190" width="400" height="110" fill="#6fbf5a"/><path d="M0 240H400" stroke="#62ad4f" stroke-width="3"/>' +
      PINE(45, 40) + PINE(140, 60, 0.9) + PINE(265, 45) + PINE(365, 55, 0.95),
    big: ['tree'],
    fixed: [],
    items: ['bear', 'fox', 'owl', 'rabbit', 'wolf', 'bird', 'mushroom', 'flower', 'leaf', 'hedgehog', 'butterfly', 'frog'],
    slots: [[205, 90], [210, 160], [320, 110], [40, 220], [110, 225], [190, 220], [255, 225], [325, 220], [70, 270], [140, 270], [210, 270], [280, 270], [355, 270]],
  },
  {
    id: 'beach', name: '海邊', icon: '🏖️',
    svg: '<rect width="400" height="120" fill="#aee3ff"/>' + CLOUD(250, 40) + SUN(60, 50) +
      '<g data-w="sea" class="hit"><rect y="105" width="400" height="80" fill="#3fa3d9"/><path d="M0 125q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0M0 155q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" fill="none" stroke="#8fd0f3" stroke-width="3"/></g>' +
      '<path d="M0 178Q200 165 400 178V300H0Z" fill="#f4dca5"/>',
    big: ['sun', 'sea'],
    fixed: [],
    items: ['fish', 'whale', 'boat', 'shell', 'turtle', 'bird', 'ball', 'hat', 'umbrella'],
    slots: [[110, 140], [220, 145], [330, 140], [170, 50], [330, 70], [40, 215], [115, 220], [190, 215], [265, 222], [340, 215], [75, 268], [155, 270], [235, 268], [315, 270]],
  },
  {
    id: 'park', name: '公園', icon: '🌳',
    svg: '<rect width="400" height="300" fill="#c9ecff"/>' + CLOUD(190, 40) + CLOUD(320, 60) +
      '<rect y="150" width="400" height="150" fill="#93d06b"/><path d="M120 300Q160 220 260 200T400 190" fill="none" stroke="#efdcb0" stroke-width="26"/>' +
      TREE(65, 70, 1.1) +
      '<g data-w="pond" class="hit"><ellipse cx="300" cy="245" rx="70" ry="26" fill="#5bb6e6"/><ellipse cx="290" cy="240" rx="40" ry="10" fill="#8fd0f3"/></g>',
    big: ['tree', 'pond'],
    fixed: [],
    items: ['ball', 'dog', 'bird', 'flower', 'butterfly', 'duck', 'frog', 'apple', 'cat', 'rabbit', 'cookie'],
    slots: [[150, 60], [250, 95], [180, 150], [260, 160], [360, 150], [40, 225], [120, 210], [200, 205], [300, 245], [380, 245], [60, 270], [200, 270]],
  },
);

// Story places: a picture from the story itself, with things from that story to find.
// They open once the story has been heard. page: which picture to use; icons: emoji only for this place.
// Leave out things the picture already shows (tapping the drawing does nothing).
ROOMS.push(
  {
    id: 'cinderella', story: 'cinderella', page: 5,
    items: ['fairy', 'slipper', 'pumpkin', 'clock', 'dress', 'hat', 'letter', 'wand', 'heart'],
    slots: [[40, 60], [110, 90], [280, 90], [360, 60], [50, 170], [345, 170], [40, 265], [120, 265], [200, 265], [280, 265], [360, 265]],
  },
  {
    id: 'three-little-pigs', story: 'three-little-pigs', page: 0,
    items: ['wolf', 'straw', 'sticks', 'brick', 'house'],
    slots: [[40, 100], [120, 105], [200, 60], [255, 120], [375, 95], [195, 160], [270, 165], [120, 160]],
  },
  {
    id: 'goldilocks', story: 'goldilocks', page: 3,
    items: ['bear', 'chair', 'bed', 'door', 'house'],
    slots: [[160, 60], [240, 60], [310, 100], [370, 60], [40, 170], [40, 262], [120, 265], [200, 265], [270, 265], [380, 240]],
  },
  {
    id: 'little-red-riding-hood', story: 'little-red-riding-hood', page: 0,
    items: ['wolf', 'grandma', 'basket', 'cake', 'tea', 'mouse', 'bed'],
    slots: [[60, 105], [150, 60], [200, 95], [270, 105], [160, 180], [160, 250], [40, 268], [300, 268], [380, 268]],
  },
  {
    id: 'jack-and-the-beanstalk', story: 'jack-and-the-beanstalk', page: 3,
    items: ['cow', 'beans', 'castle', 'hen', 'egg', 'money', 'tea'],
    slots: [[40, 120], [130, 90], [190, 60], [365, 140], [365, 240], [120, 268], [210, 268], [40, 270]],
  },
  {
    id: 'frog-prince', story: 'frog-prince', page: 2,
    items: ['ball', 'prince', 'king', 'castle', 'bed'],
    icons: { ball: '🟡' },
    slots: [[150, 55], [230, 80], [150, 140], [220, 150], [370, 250], [40, 272], [120, 272], [240, 272]],
  },
  {
    id: 'enormous-turnip', story: 'enormous-turnip', page: 0,
    items: ['grandma', 'dog', 'cat', 'mouse', 'bowl', 'pot'],
    slots: [[50, 150], [200, 100], [270, 140], [40, 240], [230, 205], [300, 215], [200, 275], [290, 275]],
  },
  {
    id: 'north-wind-and-sun', story: 'north-wind-and-sun', page: 1,
    items: ['leaf', 'flower', 'hat', 'bird', 'butterfly', 'umbrella'],
    slots: [[150, 160], [300, 150], [370, 200], [120, 230], [300, 230], [40, 275], [150, 280], [370, 270]],
  },
  {
    id: 'golden-goose', story: 'golden-goose', page: 5,
    items: ['goose', 'bread', 'feather', 'heart', 'cake', 'horse'],
    slots: [[40, 140], [50, 220], [360, 140], [350, 220], [200, 275], [40, 280], [360, 280], [200, 60]],
  },
  {
    id: 'crow-and-pitcher', story: 'crow-and-pitcher', page: 1,
    items: ['stone', 'flower', 'butterfly', 'bird', 'apple', 'leaf'],
    slots: [[40, 200], [100, 235], [345, 200], [345, 270], [50, 275], [150, 280], [260, 100], [180, 60]],
  },
  {
    id: 'stone-soup', story: 'stone-soup', page: 0,
    items: ['carrot', 'cabbage', 'pot', 'spoon', 'bowl', 'dog'],
    slots: [[150, 110], [255, 110], [30, 190], [375, 190], [40, 272], [120, 275], [275, 275], [360, 275]],
  },
  {
    id: 'sky-is-falling', story: 'sky-is-falling', page: 1,
    items: ['acorn', 'duck', 'goose', 'turkey', 'fox', 'owl'],
    slots: [[150, 240], [300, 240], [370, 195], [360, 272], [60, 275], [140, 90], [200, 60], [145, 170]],
  },
  {
    id: 'magic-porridge-pot', story: 'magic-porridge-pot', page: 3,
    items: ['spoon', 'cup', 'bread', 'apple', 'cat', 'mouse'],
    slots: [[200, 60], [300, 80], [180, 140], [260, 140], [150, 250], [250, 250], [30, 165], [370, 120]],
  },
  {
    id: 'milkmaid-and-pail', story: 'milkmaid-and-pail', page: 0,
    items: ['hen', 'egg', 'dress', 'sheep', 'dog', 'flower'],
    slots: [[40, 140], [150, 120], [350, 160], [360, 240], [180, 275], [300, 280], [60, 280], [230, 60]],
  },
  {
    id: 'bundle-of-sticks', story: 'bundle-of-sticks', page: 0,
    items: ['sticks', 'dog', 'cat', 'hen', 'apple', 'basket'],
    slots: [[40, 180], [40, 265], [260, 260], [340, 275], [150, 60], [250, 90], [300, 130]],
  },
  {
    id: 'belling-the-cat', story: 'belling-the-cat', page: 0,
    items: ['bell', 'cheese', 'cookie', 'book', 'ball', 'cup'],
    slots: [[200, 60], [300, 80], [180, 150], [30, 170], [40, 275], [220, 275], [200, 215]],
  },
  {
    id: 'peter-rabbit', story: 'peter-rabbit', page: 0,
    items: ['carrot', 'cabbage', 'butterfly', 'bird', 'flower', 'mushroom'],
    slots: [[190, 110], [260, 150], [355, 160], [30, 272], [150, 275], [230, 280], [40, 60]],
  },
  {
    id: 'ant-and-dove', story: 'ant-and-dove', page: 3,
    items: ['leaf', 'apple', 'flower', 'mushroom', 'butterfly', 'hat'],
    slots: [[50, 150], [60, 260], [240, 270], [360, 270], [220, 90], [100, 70]],
  },
  {
    id: 'wolf-in-sheeps-clothing', story: 'wolf-in-sheeps-clothing', page: 2,
    items: ['sheep', 'dog', 'flower', 'bird', 'butterfly', 'mushroom'],
    slots: [[40, 160], [40, 265], [290, 268], [365, 265], [120, 70], [270, 80]],
  },
  {
    id: 'fox-and-crow', story: 'fox-and-crow', page: 1,
    items: ['bird', 'butterfly', 'flower', 'mushroom', 'apple', 'rabbit'],
    slots: [[40, 80], [150, 70], [210, 200], [250, 272], [370, 272], [50, 282]],
  },
  {
    id: 'frog-and-ox', story: 'frog-and-ox', page: 0,
    items: ['duck', 'fish', 'turtle', 'bird', 'butterfly', 'flower'],
    slots: [[250, 120], [180, 60], [60, 270], [150, 270], [215, 262], [365, 200], [300, 180]],
  },
  {
    id: 'dog-in-manger', story: 'dog-in-manger', page: 1,
    items: ['hen', 'pig', 'horse', 'sheep', 'cat', 'mouse'],
    slots: [[40, 130], [130, 80], [250, 90], [260, 272], [345, 272], [110, 282]],
  },
  {
    id: 'pinocchio', story: 'pinocchio', page: 0,
    items: ['clock', 'book', 'cup', 'cat', 'fish', 'apple'],
    slots: [[190, 60], [200, 150], [300, 160], [360, 200], [40, 180], [50, 265], [310, 265], [370, 270]],
  },
  {
    id: 'aladdin', story: 'aladdin', page: 0,
    items: ['money', 'apple', 'cat', 'bird', 'cup', 'key'],
    slots: [[40, 140], [150, 80], [230, 150], [230, 272], [300, 275], [370, 272], [50, 272]],
  },
  {
    id: 'hare-and-hedgehog', story: 'hare-and-hedgehog', page: 0,
    items: ['carrot', 'cabbage', 'butterfly', 'bird', 'mushroom', 'flower'],
    slots: [[60, 140], [150, 100], [300, 140], [60, 265], [140, 270], [270, 270], [350, 265]],
  },
  {
    id: 'brave-little-tailor', story: 'brave-little-tailor', page: 0,
    items: ['bread', 'cheese', 'cup', 'button', 'shirt', 'key'],
    slots: [[190, 80], [300, 80], [360, 150], [40, 180], [230, 270], [320, 270], [70, 272]],
  },
  {
    id: 'fox-and-stork', story: 'fox-and-stork', page: 0,
    items: ['cup', 'spoon', 'apple', 'butterfly', 'mushroom', 'bird'],
    slots: [[200, 60], [40, 120], [360, 110], [230, 200], [40, 275], [200, 280], [330, 285]],
  },
  {
    id: 'goose-golden-eggs', story: 'goose-golden-eggs', page: 0,
    items: ['cup', 'money', 'basket', 'hen', 'feather', 'flower'],
    slots: [[200, 60], [40, 130], [250, 150], [370, 270], [40, 275], [150, 285], [280, 285]],
  },
  {
    id: 'king-midas', story: 'king-midas', page: 0,
    items: ['key', 'cup', 'cookie', 'book', 'clock', 'money'],
    slots: [[60, 60], [200, 60], [340, 60], [40, 180], [360, 190], [60, 275], [300, 280]],
  },
  {
    id: 'momotaro', story: 'momotaro', page: 0,
    items: ['shirt', 'basket', 'fish', 'duck', 'leaf', 'shell'],
    slots: [[60, 60], [200, 60], [340, 110], [40, 150], [180, 175], [60, 275], [340, 280]],
  },
  {
    id: 'magic-paintbrush', story: 'magic-paintbrush', page: 0,
    items: ['pencil', 'cup', 'shell', 'pen', 'bottle', 'cookie'],
    slots: [[60, 60], [200, 60], [340, 60], [40, 180], [360, 200], [60, 280], [300, 280]],
  },
  {
    id: 'androcles-and-lion', story: 'androcles-and-lion', page: 0,
    items: ['bird', 'mushroom', 'leaf', 'apple', 'stone', 'butterfly'],
    slots: [[60, 60], [200, 50], [340, 60], [40, 200], [360, 220], [80, 280], [300, 285]],
  },
  {
    id: 'monkey-and-crocodile', story: 'monkey-and-crocodile', page: 0,
    items: ['banana', 'fish', 'duck', 'boat', 'shell', 'frog'],
    slots: [[200, 50], [340, 60], [250, 130], [370, 170], [40, 285], [170, 285], [330, 290]],
  },
  {
    id: 'selfish-giant', story: 'selfish-giant', page: 0,
    items: ['ball', 'bird', 'butterfly', 'apple', 'toy', 'hat'],
    slots: [[60, 60], [200, 60], [40, 180], [180, 190], [240, 285], [60, 285], [370, 285]],
  },
  {
    id: 'nightingale', story: 'nightingale', page: 0,
    items: ['lamp', 'cup', 'key', 'book', 'bell', 'flower'],
    slots: [[60, 60], [300, 60], [100, 170], [300, 200], [370, 150], [210, 280], [330, 285]],
  },
  {
    id: 'twelve-dancing-princesses', story: 'twelve-dancing-princesses', page: 0,
    items: ['slipper', 'shoes', 'key', 'clock', 'heart', 'letter'],
    slots: [[60, 60], [200, 50], [340, 60], [140, 150], [270, 150], [60, 285], [340, 285]],
  },
  {
    id: 'the-mitten', story: 'the-mitten', page: 1,
    items: ['hat', 'socks', 'bird', 'ball', 'coat', 'rabbit'],
    slots: [[60, 60], [200, 50], [150, 150], [200, 285], [60, 285], [340, 285], [380, 170]],
  },
  {
    id: 'mother-holle', story: 'mother-holle', page: 1,
    items: ['flower', 'butterfly', 'bird', 'basket', 'apple', 'egg'],
    slots: [[120, 60], [230, 50], [300, 130], [110, 170], [370, 200], [60, 285], [330, 285]],
  },
  {
    id: 'twelve-months', story: 'twelve-months', page: 6,
    items: ['bird', 'butterfly', 'basket', 'apple', 'hat', 'cat'],
    slots: [[60, 50], [200, 50], [200, 150], [330, 110], [40, 285], [200, 285], [330, 285]],
  },
  {
    id: 'miller-son-donkey', story: 'miller-son-donkey', page: 6,
    items: ['hat', 'bird', 'apple', 'basket', 'dog', 'bread'],
    slots: [[60, 60], [200, 50], [340, 80], [60, 180], [330, 180], [60, 285], [200, 285]],
  },
  {
    id: 'issun-boshi', story: 'issun-boshi', page: 0,
    items: ['cup', 'bowl', 'book', 'clock', 'rice', 'lamp'],
    slots: [[60, 60], [200, 60], [340, 60], [40, 200], [370, 200], [60, 285], [340, 285]],
  },
  {
    id: 'lion-and-hare', story: 'lion-and-hare', page: 2,
    items: ['carrot', 'mushroom', 'leaf', 'butterfly', 'stone', 'bird'],
    slots: [[60, 60], [200, 50], [140, 180], [270, 180], [200, 285], [60, 285], [340, 285]],
  },
  {
    id: 'blind-men-elephant', story: 'blind-men-elephant', page: 0,
    items: ['banana', 'hat', 'basket', 'bird', 'bell', 'orange'],
    slots: [[60, 50], [200, 50], [340, 60], [130, 140], [260, 140], [200, 290], [370, 290]],
  },
  {
    id: 'why-sea-salty', story: 'why-sea-salty', page: 6,
    items: ['shell', 'turtle', 'whale', 'stone', 'bottle', 'key'],
    slots: [[60, 50], [200, 50], [350, 170], [60, 200], [60, 285], [240, 285], [370, 285]],
  },
  {
    id: 'stonecutter', story: 'stonecutter', page: 6,
    items: ['bird', 'hat', 'cup', 'bread', 'apple', 'basket'],
    slots: [[60, 50], [340, 60], [60, 180], [300, 200], [300, 285], [60, 285], [370, 285]],
  },
  {
    id: 'snow-queen', story: 'snow-queen', page: 0,
    items: ['book', 'cup', 'cat', 'ball', 'toy', 'clock'],
    slots: [[200, 40], [200, 130], [30, 60], [380, 60], [60, 280], [330, 280], [380, 230]],
  },
  {
    id: 'star-money', story: 'star-money', page: 1,
    items: ['bird', 'flower', 'butterfly', 'basket', 'apple', 'shoes'],
    slots: [[60, 60], [200, 50], [120, 150], [300, 150], [60, 285], [200, 290], [340, 285]],
  },
  {
    id: 'hans-in-luck', story: 'hans-in-luck', page: 3,
    items: ['hat', 'egg', 'bird', 'apple', 'basket', 'milk'],
    slots: [[60, 60], [200, 50], [340, 80], [60, 170], [330, 170], [200, 290], [360, 290]],
  },
  {
    id: 'wolf-and-crane', story: 'wolf-and-crane', page: 2,
    items: ['fish', 'leaf', 'stone', 'flower', 'bird', 'mushroom'],
    slots: [[60, 60], [200, 50], [340, 80], [60, 180], [200, 160], [200, 290], [360, 290]],
  },
  {
    id: 'bear-stumpy-tail', story: 'bear-stumpy-tail', page: 1,
    items: ['apple', 'hat', 'socks', 'bird', 'stone', 'leaf'],
    slots: [[60, 60], [200, 50], [60, 170], [300, 160], [60, 285], [200, 290], [340, 285]],
  },
  {
    id: 'tiger-and-persimmon', story: 'tiger-and-persimmon', page: 2,
    items: ['cup', 'bowl', 'blanket', 'toy', 'lamp', 'spoon'],
    slots: [[60, 60], [200, 50], [60, 170], [330, 200], [60, 285], [300, 285], [370, 120]],
  },
  {
    id: 'three-wishes', story: 'three-wishes', page: 0,
    items: ['bird', 'butterfly', 'apple', 'mushroom', 'leaf', 'flower'],
    slots: [[60, 60], [200, 50], [200, 150], [360, 200], [60, 285], [200, 290], [340, 285]],
  },
  {
    id: 'sparrow-gift', story: 'sparrow-gift', page: 0,
    items: ['cup', 'rice', 'book', 'lamp', 'clock', 'bell'],
    slots: [[60, 60], [260, 60], [340, 120], [60, 200], [300, 220], [60, 285], [340, 285]],
  },
  {
    id: 'fox-and-goat', story: 'fox-and-goat', page: 1,
    items: ['shell', 'leaf', 'stone', 'bottle', 'cup', 'flower'],
    slots: [[40, 150], [360, 150], [40, 230], [360, 230], [150, 280], [260, 285], [60, 290]],
  },
  {
    id: 'two-goats-bridge', story: 'two-goats-bridge', page: 0,
    items: ['fish', 'duck', 'boat', 'flower', 'bird', 'leaf'],
    slots: [[60, 60], [200, 50], [140, 270], [270, 280], [30, 210], [370, 200], [340, 120]],
  },
  {
    id: 'monkeys-and-moon', story: 'monkeys-and-moon', page: 0,
    items: ['banana', 'leaf', 'bird', 'stone', 'cup', 'apple'],
    slots: [[60, 140], [340, 140], [60, 220], [340, 230], [60, 285], [340, 285], [150, 140]],
  },
  {
    id: 'honest-woodcutter', story: 'honest-woodcutter', page: 0,
    items: ['fish', 'duck', 'shell', 'leaf', 'flower', 'bird'],
    slots: [[240, 280], [330, 270], [60, 285], [200, 60], [80, 180], [340, 60], [180, 150]],
  },
  {
    id: 'bear-and-travelers', story: 'bear-and-travelers', page: 0,
    items: ['apple', 'mushroom', 'bird', 'leaf', 'hat', 'basket'],
    slots: [[60, 60], [200, 60], [140, 160], [60, 285], [200, 290], [370, 285], [250, 170]],
  },
  {
    id: 'talkative-tortoise', story: 'talkative-tortoise', page: 0,
    items: ['fish', 'frog', 'duck', 'leaf', 'flower', 'butterfly'],
    slots: [[120, 270], [280, 268], [370, 220], [30, 220], [60, 60], [200, 50], [340, 80]],
  },
  {
    id: 'little-pine-tree', story: 'little-pine-tree', page: 0,
    items: ['bird', 'mushroom', 'acorn', 'butterfly', 'flower', 'rabbit'],
    slots: [[60, 60], [300, 60], [120, 280], [130, 160], [280, 285], [370, 285], [40, 285]],
  },
  {
    id: 'love-like-salt', story: 'love-like-salt', page: 2,
    items: ['cup', 'spoon', 'fork', 'egg', 'cheese', 'pot'],
    slots: [[60, 60], [200, 60], [340, 160], [370, 280], [40, 290], [300, 60], [180, 160]],
  },
  {
    id: 'mice-and-elephants', story: 'mice-and-elephants', page: 0,
    items: ['banana', 'leaf', 'bird', 'cheese', 'stone', 'flower'],
    slots: [[60, 60], [200, 50], [340, 80], [60, 180], [330, 160], [60, 285], [370, 285]],
  },
  {
    id: 'lad-and-north-wind', story: 'lad-and-north-wind', page: 1,
    items: ['bread', 'cup', 'egg', 'basket', 'hat', 'milk'],
    slots: [[60, 60], [200, 50], [60, 180], [330, 200], [60, 285], [300, 285], [370, 170]],
  },
  {
    id: 'seven-ravens', story: 'seven-ravens', page: 2,
    items: ['bird', 'apple', 'flower', 'butterfly', 'basket', 'mushroom'],
    slots: [[60, 60], [200, 50], [100, 170], [300, 170], [60, 285], [200, 290], [370, 285]],
  },
  {
    id: 'fox-and-cat', story: 'fox-and-cat', page: 1,
    items: ['bird', 'mouse', 'leaf', 'mushroom', 'apple', 'butterfly'],
    slots: [[60, 60], [200, 50], [340, 80], [200, 160], [60, 285], [370, 285], [210, 285]],
  },
  {
    id: 'rabbit-in-moon', story: 'rabbit-in-moon', page: 0,
    items: ['carrot', 'apple', 'banana', 'leaf', 'mushroom', 'flower'],
    slots: [[60, 60], [340, 60], [60, 180], [330, 180], [60, 285], [370, 285], [200, 285]],
  },
  {
    id: 'oak-and-reed', story: 'oak-and-reed', page: 0,
    items: ['fish', 'duck', 'frog', 'leaf', 'bird', 'butterfly'],
    slots: [[300, 285], [200, 285], [60, 285], [220, 200], [60, 60], [220, 60], [340, 150]],
  },
  {
    id: 'dog-and-wolf', story: 'dog-and-wolf', page: 1,
    items: ['ball', 'shoes', 'hat', 'cup', 'key', 'cat'],
    slots: [[60, 60], [200, 60], [40, 200], [230, 170], [200, 290], [60, 290], [370, 290]],
  },
  {
    id: 'golden-key', story: 'golden-key', page: 1,
    items: ['hat', 'socks', 'bird', 'cup', 'stone', 'leaf'],
    slots: [[60, 60], [200, 50], [60, 180], [300, 180], [60, 285], [330, 285], [370, 120]],
  },
  {
    id: 'grandpa-wooden-bowl', story: 'grandpa-wooden-bowl', page: 0,
    items: ['spoon', 'cup', 'clock', 'book', 'lamp', 'cat'],
    slots: [[200, 60], [60, 60], [40, 180], [200, 160], [360, 180], [60, 285], [340, 285]],
  },
  {
    id: 'anansi-pot-of-wisdom', story: 'anansi-pot-of-wisdom', page: 0,
    items: ['banana', 'leaf', 'bird', 'butterfly', 'stone', 'mushroom'],
    slots: [[60, 60], [200, 50], [60, 180], [330, 200], [60, 285], [370, 285], [300, 285]],
  },
  {
    id: 'peacock-and-crane', story: 'peacock-and-crane', page: 0,
    items: ['flower', 'butterfly', 'leaf', 'stone', 'egg', 'bird'],
    slots: [[60, 60], [210, 50], [40, 200], [370, 200], [60, 285], [370, 285], [210, 285]],
  },
  {
    id: 'why-sky-far-away', story: 'why-sky-far-away', page: 0,
    items: ['bowl', 'cup', 'basket', 'dog', 'bird', 'banana'],
    slots: [[60, 180], [300, 180], [370, 285], [60, 285], [220, 160], [280, 285], [370, 150]],
  },
  {
    id: 'stone-in-road', story: 'stone-in-road', page: 0,
    items: ['carrot', 'cabbage', 'apple', 'bird', 'flower', 'hat'],
    slots: [[60, 60], [200, 50], [60, 180], [300, 180], [60, 290], [340, 290], [370, 110]],
  },
  {
    id: 'little-penguin-night', story: 'little-penguin-night', page: 0,
    items: ['fish', 'hat', 'socks', 'shell', 'stone', 'blanket'],
    slots: [[60, 200], [330, 200], [60, 285], [330, 285], [40, 120], [370, 140], [250, 290]],
  },
  {
    id: 'sun-and-moon-swap', story: 'sun-and-moon-swap', page: 0,
    items: ['flower', 'bird', 'butterfly', 'leaf', 'owl', 'house'],
    slots: [[60, 285], [200, 220], [120, 200], [200, 285], [300, 210], [340, 285], [40, 200]],
  },
  {
    id: 'hare-and-many-friends', story: 'hare-and-many-friends', page: 0,
    items: ['carrot', 'apple', 'cabbage', 'bird', 'basket', 'butterfly'],
    slots: [[40, 100], [360, 110], [120, 150], [290, 150], [60, 285], [200, 285], [330, 285]],
  },
  {
    id: 'boy-and-filberts', story: 'boy-and-filberts', page: 0,
    items: ['cup', 'bowl', 'spoon', 'bread', 'apple', 'plate'],
    slots: [[345, 110], [345, 170], [45, 160], [255, 192], [60, 285], [190, 285], [330, 285]],
  },
  {
    id: 'straw-coal-bean', story: 'straw-coal-bean', page: 0,
    items: ['bird', 'butterfly', 'leaf', 'flower', 'mushroom', 'acorn'],
    slots: [[50, 100], [140, 70], [215, 125], [280, 170], [60, 285], [170, 288], [250, 288]],
  },
  {
    id: 'three-feathers', story: 'three-feathers', page: 0,
    items: ['key', 'bell', 'book', 'bird', 'butterfly', 'apple'],
    slots: [[40, 120], [360, 120], [35, 200], [365, 200], [60, 288], [200, 290], [340, 288]],
  },
  {
    id: 'five-peas-in-a-pod', story: 'five-peas-in-a-pod', page: 0,
    items: ['butterfly', 'bird', 'cookie', 'apple', 'carrot', 'cabbage'],
    slots: [[40, 110], [120, 135], [200, 105], [280, 135], [360, 110], [40, 285], [360, 285]],
  },
  {
    id: 'chipmunk-stripes', story: 'chipmunk-stripes', page: 0,
    items: ['acorn', 'leaf', 'mushroom', 'bird', 'butterfly', 'flower'],
    slots: [[40, 100], [150, 112], [330, 115], [60, 288], [150, 290], [250, 290], [340, 288]],
  },
  {
    id: 'magic-pear-tree', story: 'magic-pear-tree', page: 0,
    items: ['apple', 'orange', 'banana', 'basket', 'bread', 'cake'],
    slots: [[40, 110], [210, 115], [360, 115], [60, 288], [150, 290], [250, 290], [340, 288]],
  },
  {
    id: 'frog-in-the-well', story: 'frog-in-the-well', page: 5,
    items: ['bird', 'butterfly', 'boat', 'fish', 'flower', 'leaf'],
    slots: [[40, 140], [130, 145], [210, 150], [270, 110], [60, 205], [170, 208], [60, 288]],
  },
  {
    id: 'little-lighthouse', story: 'little-lighthouse', page: 0,
    items: ['boat', 'fish', 'whale', 'shell', 'bird', 'turtle'],
    slots: [[245, 115], [330, 150], [205, 175], [235, 258], [315, 285], [368, 248], [190, 290]],
  },
  {
    id: 'ladybug-leaf-boat', story: 'ladybug-leaf-boat', page: 0,
    items: ['duck', 'frog', 'fish', 'butterfly', 'bird', 'turtle'],
    slots: [[100, 110], [200, 115], [290, 120], [170, 215], [250, 235], [330, 218], [200, 285]],
  },
  {
    id: 'gnat-and-bull', story: 'gnat-and-bull', page: 0,
    items: ['butterfly', 'bird', 'apple', 'ball', 'basket', 'hat'],
    slots: [[50, 90], [200, 62], [350, 100], [40, 200], [360, 205], [60, 288], [340, 288]],
  },
  {
    id: 'donkey-and-salt', story: 'donkey-and-salt', page: 0,
    items: ['bird', 'butterfly', 'apple', 'carrot', 'bread', 'ball'],
    slots: [[50, 70], [200, 62], [350, 90], [355, 205], [60, 175], [330, 288], [190, 290]],
  },
  {
    id: 'wren-and-bear', story: 'wren-and-bear', page: 0,
    items: ['butterfly', 'acorn', 'mushroom', 'flower', 'apple', 'ball'],
    slots: [[40, 80], [110, 60], [365, 150], [40, 130], [330, 288], [195, 292], [375, 60]],
  },
  {
    id: 'poor-brother-turnip', story: 'poor-brother-turnip', page: 1,
    items: ['bird', 'butterfly', 'apple', 'carrot', 'cabbage', 'ball'],
    slots: [[40, 60], [200, 40], [360, 60], [40, 150], [365, 150], [60, 290], [350, 290]],
  },
  {
    id: 'happy-family', story: 'happy-family', page: 0,
    items: ['butterfly', 'bird', 'apple', 'mushroom', 'ball', 'cookie'],
    slots: [[60, 40], [200, 35], [340, 40], [90, 170], [310, 170], [40, 288], [360, 288]],
  },
  {
    id: 'badger-and-kettle', story: 'badger-and-kettle', page: 0,
    items: ['bird', 'butterfly', 'apple', 'mushroom', 'basket', 'ball'],
    slots: [[150, 60], [260, 70], [350, 110], [350, 210], [40, 288], [190, 290], [330, 288]],
  },
  {
    id: 'kind-man-and-swallow', story: 'kind-man-and-swallow', page: 0,
    items: ['butterfly', 'apple', 'ball', 'basket', 'cat', 'hat'],
    slots: [[60, 70], [190, 60], [330, 70], [60, 200], [190, 110], [330, 288], [190, 290]],
  },
  {
    id: 'turtle-shell-lines', story: 'turtle-shell-lines', page: 0,
    items: ['butterfly', 'flower', 'mushroom', 'apple', 'ball', 'bread'],
    slots: [[40, 130], [200, 140], [365, 60], [355, 205], [250, 208], [40, 200], [300, 150]],
  },
  {
    id: 'hedgehog-leaf-bed', story: 'hedgehog-leaf-bed', page: 0,
    items: ['butterfly', 'bird', 'apple', 'mushroom', 'acorn', 'ball'],
    slots: [[50, 60], [170, 60], [60, 150], [230, 170], [40, 288], [230, 290], [375, 288]],
  },
  {
    id: 'bear-bunny-kite', story: 'bear-bunny-kite', page: 0,
    items: ['butterfly', 'bird', 'apple', 'cookie', 'ball', 'cat'],
    slots: [[50, 100], [200, 100], [350, 110], [225, 190], [365, 215], [200, 290], [375, 290]],
  },
  {
    id: 'ole-the-dream-bringer', story: 'ole-the-dream-bringer', page: 0,
    items: ['pillow', 'book', 'clock', 'socks', 'toy', 'lamp'],
    slots: [[60, 60], [200, 50], [330, 150], [40, 200], [340, 285], [60, 285], [370, 60]],
  },
  {
    id: 'bat-birds-beasts', story: 'bat-birds-beasts', page: 0,
    items: ['apple', 'leaf', 'mushroom', 'butterfly', 'stone', 'flower'],
    slots: [[60, 60], [210, 50], [340, 90], [200, 170], [60, 285], [210, 290], [370, 290]],
  },
  {
    id: 'lions-whisker', story: 'lions-whisker', page: 0,
    items: ['bowl', 'cup', 'basket', 'banana', 'bird', 'hat'],
    slots: [[60, 60], [210, 50], [40, 200], [200, 170], [60, 285], [370, 285], [370, 120]],
  },
  {
    id: 'kintaro', story: 'kintaro', page: 0,
    items: ['apple', 'mushroom', 'leaf', 'fish', 'acorn', 'butterfly'],
    slots: [[60, 60], [200, 50], [340, 70], [150, 170], [40, 285], [230, 290], [370, 290]],
  },
  {
    id: 'mole-first-sunrise', story: 'mole-first-sunrise', page: 0,
    items: ['carrot', 'stone', 'acorn', 'leaf', 'mushroom', 'shell'],
    slots: [[60, 60], [200, 50], [340, 60], [60, 180], [330, 180], [60, 285], [340, 285]],
  },
);
