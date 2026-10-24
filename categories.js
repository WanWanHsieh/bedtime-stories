// Shelf categories, in display order. New stories set `category` themselves; the original
// stories are assigned here by id.
const CATEGORIES = [
  { id: 'stars', name: '星星與月亮', en: 'Stars & Moon' },
  { id: 'friends', name: '動物好朋友', en: 'Animal Friends' },
  { id: 'sleepy', name: '晚安好夢', en: 'Sleepy Time' },
  { id: 'grimm', name: '格林童話', en: 'Grimm' },
  { id: 'andersen', name: '安徒生童話', en: 'Andersen' },
  { id: 'perrault', name: '佩羅童話', en: 'Perrault' },
  { id: 'aesop', name: '伊索寓言', en: 'Aesop' },
  { id: 'folk', name: '民間故事', en: 'Folk Tales' },
];

const ORIGINAL_CATEGORY = {
  stars: ['luna-lost-star', 'moon-blanket', 'milo-cheese-moon', 'five-little-stars', 'moon-boat', 'sleepy-cloud'],
  friends: ['hattie-hug', 'luna-says-sorry', 'kiki-missing-sock', 'firefly-light', 'quiet-game', 'tilly-slow-walk', 'pip-night-garden'],
  sleepy: ['benny-cant-sleep', 'bear-honey-dream', 'mouse-new-bed', 'daisy-bath-time', 'owl-night-job', 'good-night-forest', 'little-whale-song', 'first-snow'],
};

for (const [cat, ids] of Object.entries(ORIGINAL_CATEGORY)) {
  for (const s of STORIES) if (ids.includes(s.id)) s.category = cat;
}
