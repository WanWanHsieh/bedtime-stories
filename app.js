const $ = (id) => document.getElementById(id);
const synth = window.speechSynthesis;

const state = { story: null, page: 0, playing: false, token: 0, voices: [], zhVoices: [], word: null, found: new Set() };

function load(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

// Saved records can be damaged (edited by hand, half written, left by an old version). Each kind
// goes through a check that keeps the good parts and drops the rest, so the page always opens.
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const listOf = (type) => (v) => (Array.isArray(v) ? v.filter((x) => typeof x === type) : []);
const texts = listOf('string');
const numbers = listOf('number');
const entries = (v, ok, fix = (x) => x) => (isObj(v)
  ? Object.fromEntries(Object.entries(v).filter(([, x]) => ok(x)).map(([k, x]) => [k, fix(x)])) : {});
function loadJson(key, check) {
  let v = null;
  try { v = JSON.parse(load(key, 'null')); } catch {}
  return check(v);
}

// ---------- Reader count ----------
// Each open page sends an anonymous random id to bedtime_ping() (stats.js): once as a visit,
// then every minute as "still here". Shown under the shelf as online now / readers so far.
// Nothing personal is sent, and the page works the same if the counter is unreachable.
function visitorId() {
  let id = load('visitor', '');
  if (!/^[0-9a-f-]{36}$/.test(id)) {
    id = crypto.randomUUID ? crypto.randomUUID()
      : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (d) => (d ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (d / 4)))).toString(16));
    save('visitor', id);
  }
  return id;
}

let firstPing = true;
async function ping() {
  if (typeof STATS === 'undefined' || document.hidden) return;
  try {
    const res = await fetch(`${STATS.url}/rest/v1/rpc/bedtime_ping`, {
      method: 'POST',
      headers: { apikey: STATS.key, Authorization: `Bearer ${STATS.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ v: visitorId(), new_visit: firstPing }),
    });
    if (!res.ok) return;
    firstPing = false;
    const s = await res.json();
    $('reader-stats').innerHTML =
      `<span class="dot"></span>目前 <b>${Number(s.online) || 0}</b> 人在看故事　·　累積 <b>${Number(s.visitors) || 0}</b> 位小讀者`;
    $('reader-stats').hidden = false;
  } catch {}
}
ping();
setInterval(ping, 60000);
// The about footer shows the same version and date as the settings panel.
$('about-ver').textContent = document.querySelector('.version').textContent;
document.addEventListener('visibilitychange', () => { if (!document.hidden) ping(); });

// ---------- Daily release ----------
// Stories with a `release` date ('YYYY-MM-DD') appear on that day (the device's local date).
// ?preview=all shows them early, for checking before they go live.
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function daysSince(date) {
  return Math.round((Date.parse(today()) - Date.parse(date)) / 86400000);
}

const showAll = new URLSearchParams(location.search).get('preview') === 'all';

function available() {
  return STORIES.filter((s) => showAll || !s.release || s.release <= today());
}

// ---------- Shelf ----------
function bookHtml(s) {
  const isNew = s.release && daysSince(s.release) <= 2;
  const part = partHeard(s);
  return `
    <button class="book" data-id="${s.id}">
      ${isNew ? '<span class="new-badge">NEW</span>' : ''}
      ${part ? `<span class="part-badge">🎧 還沒聽完 ${part} / ${s.pages.length}</span>` : ''}
      ${s.cover}
      <div class="book-info">
        <div class="book-title">${s.title}</div>
        <div class="book-meta">${s.zhTitle}</div>
        <div class="book-meta">${s.pages.length} 頁 · 約 ${s.minutes} 分鐘</div>
      </div>
    </button>`;
}

const SPINE_COLORS = {
  all: '#ffd95a', solid: '#ff9d7a', stars: '#f2c14e', friends: '#7fb77e', sleepy: '#9b8fd6', grimm: '#e0875a',
  andersen: '#6fb3c8', perrault: '#e38fae', aesop: '#c9a46a', folk: '#7d9be0',
};
// Extra height on top of what the name needs, so the row of books is uneven like a real shelf.
const SPINE_HEIGHTS = [14, 2, 10, 0, 16, 6, 4, 12, 8];

// Hero: the cottage window pulses when a story came out in the last 3 days, and the
// "continue" button reopens the story the child left part-way through.
function lastRead() {
  return loadJson('last', (v) => (isObj(v) && Number.isInteger(v.page) ? v : null));
}
function renderHero(stories) {
  $('hero-window').classList.toggle('glow', stories.some((s) => s.release && daysSince(s.release) <= 2));
  const last = lastRead();
  const story = last && stories.find((s) => s.id === last.id);
  const ok = story && last.page > 0 && last.page < story.pages.length;
  $('continue-btn').hidden = !ok;
  if (ok) $('continue-btn').textContent = `▶ 繼續聽〈${story.zhTitle}〉第 ${last.page + 1} 頁`;
}
let resumePage = null;
$('continue-btn').onclick = () => {
  const last = lastRead();
  if (!last) return;
  resumePage = last.page;
  location.hash = `#${last.id}`;
};

// The shelf is grouped by category, with spines on top to show one category or all.
function renderShelf() {
  const stories = available();
  const groups = CATEGORIES
    .map((c) => ({ ...c, stories: stories.filter((s) => s.category === c.id) }))
    .filter((g) => g.stories.length);
  // Stories with 3D pictures get a spine of their own, newest first. They also stay in their own
  // category, so 全部 doesn't list them twice.
  const solid = [...STORIES_3D].reverse().map((id) => stories.find((s) => s.id === id)).filter(Boolean);
  if (solid.length) groups.unshift({ id: 'solid', name: '立體故事', en: '3D Stories', stories: solid });
  let cat = load('cat', 'all');
  if (!groups.some((g) => g.id === cat)) cat = 'all';
  // Each category is a book spine standing on a shelf; heights vary so the row looks like real books.
  const spine = (id, name, n, i) =>
    `<button class="chip spine${id === cat ? ' on' : ''}" data-cat="${id}" aria-pressed="${id === cat}" style="--spine:${SPINE_COLORS[id] || SPINE_COLORS.all};--h:${name.length * 19 + 52 + SPINE_HEIGHTS[i % SPINE_HEIGHTS.length]}px"><b>${name}</b><span>${n}</span></button>`;
  $('cats').innerHTML = spine('all', '全部', stories.length, 0) + groups.map((g, i) => spine(g.id, g.name, g.stories.length, i + 1)).join('');
  renderHero(stories);
  // Stories released in the last week also get their own row at the top, newest first.
  const latest = stories
    .filter((s) => s.release && daysSince(s.release) < 7)
    .sort((a, b) => b.release.localeCompare(a.release));
  const section = (name, en, list) => `
      <section class="cat-section">
        <h2 class="cat-title">${name}<span>${en}</span></h2>
        <div class="books">${list.map(bookHtml).join('')}</div>
      </section>`;
  $('books').innerHTML =
    (cat === 'all' && latest.length ? section('最新故事', 'New this week', latest) : '') +
    groups.filter((g) => (cat === 'all' ? g.id !== 'solid' : g.id === cat)).map((g) => section(g.name, g.en, g.stories)).join('');
}

// A new day may have unlocked a story while the app sat in the background.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !$('shelf').hidden) renderShelf();
});

$('cats').onclick = (e) => {
  const c = e.target.closest('.chip');
  if (!c) return;
  save('cat', c.dataset.cat);
  renderShelf();
};
$('books').onclick = (e) => {
  const b = e.target.closest('.book');
  if (!b) return;
  if (load('cat', 'all') === 'solid') set3d(true); // picked from the 3D shelf: open it in 3D right away
  location.hash = `#${b.dataset.id}`;
};
// The chips get their backdrop only when pinned (the spot above them has scrolled away).
// Pinned spines lie down and get shorter; a bottom margin makes up the difference so the
// stories below don't jump up.
let catsHeight = 0;
function updateStuck() {
  const bar = $('cats-bar');
  const stuck = $('cats-sentinel').getBoundingClientRect().top < 0;
  if (!stuck) catsHeight = bar.offsetHeight;
  bar.classList.toggle('stuck', stuck);
  bar.style.marginBottom = stuck && catsHeight ? `${Math.max(0, catsHeight - bar.offsetHeight)}px` : '';
}
window.addEventListener('scroll', updateStuck, { passive: true });
// A reload or returning from a story can restore the scroll position without a scroll event.
window.addEventListener('pageshow', updateStuck);

// ---------- Sticker book ----------
// Pages heard all the way through, per story and language, kept on this device:
// { storyId: { en: [page numbers], zh: [...] } }. Every page in English → half a sticker,
// every page in Chinese as well → the full-colour sticker.
let heard = loadJson('heard', (v) => entries(v, isObj, (h) => entries(h, Array.isArray, numbers)));

function stickerState(story) {
  const h = heard[story.id] || {};
  const n = story.pages.length;
  // Count only pages the story still has, in case a story is ever shortened.
  const all = (lang) => (h[lang] || []).filter((i) => i < n).length >= n;
  const en = all('en');
  const zh = all('zh');
  return { en, zh, full: en && zh, level: en + zh };
}

// Modes: en, zh, both (English above Chinese), zhen (Chinese above English).
const bilingual = (mode) => mode === 'both' || mode === 'zhen';

function markHeard(story, page, mode) {
  const h = (heard[story.id] ||= {});
  for (const lang of bilingual(mode) ? ['en', 'zh'] : [mode]) {
    if (!(h[lang] ||= []).includes(page)) h[lang].push(page);
  }
  save('heard', JSON.stringify(heard));
}

// Stories whose five treasures were all found: their sticker gets a shiny gold frame.
let shiny = loadJson('shiny', texts);

// Started but not heard to the end in any language: how many pages were heard (0 = not started or done).
function partHeard(story) {
  const h = heard[story.id];
  if (!h || stickerState(story).level) return 0;
  const n = story.pages.length;
  return new Set([...(h.en || []), ...(h.zh || [])].filter((i) => i < n)).size;
}

const fullCount = () => available().filter((s) => stickerState(s).full).length;

// Stickers are drawn at any size and position; once on screen, each is cropped to its drawing.
const stickerBoxes = {};
function stickerSvg(story) {
  const k = STICKERS[story.id];
  if (!k) return `<div class="stk-cover">${story.cover}</div>`;
  return `<svg class="stk-art" data-fit="${story.id}" viewBox="-150 -200 300 300" aria-hidden="true"><g>${k.art()}</g></svg>`;
}
function fitStickers(root) {
  root.querySelectorAll('svg[data-fit]').forEach((svg) => {
    const id = svg.dataset.fit;
    let b = stickerBoxes[id];
    if (!b) {
      try { b = svg.firstElementChild.getBBox(); } catch { return; }
      if (!b.width) return;
      stickerBoxes[id] = b;
    }
    const side = Math.max(b.width, b.height) * 1.12;
    svg.setAttribute('viewBox', `${b.x + b.width / 2 - side / 2} ${b.y + b.height / 2 - side / 2} ${side} ${side}`);
  });
}

// A half sticker is a grey copy with the colour copy showing on its left half.
function stickerPic(story, big = false) {
  const st = stickerState(story);
  const cls = st.full ? 'full' : st.level ? 'half' : 'locked';
  const art = stickerSvg(story);
  const gold = shiny.includes(story.id);
  const sparkles = gold ? '<span class="stk-sparkle s1">✦</span><span class="stk-sparkle s2">✦</span><span class="stk-sparkle s3">✦</span>' : '';
  return `<div class="stk-pic ${cls}${gold ? ' shiny' : ''}${big ? ' big' : ''}">${art}${cls === 'half' ? `<div class="stk-color">${art}</div>` : ''}${st.full ? '<span class="stk-star">★</span>' : ''}${sparkles}</div>`;
}

const stickerName = (story) => STICKERS[story.id]?.name || story.zhTitle;

function updateStickerBtn() {
  $('stk-btn-n').textContent = `${fullCount()}/${available().length}`;
}

function renderStickers() {
  const stories = available();
  const n = fullCount();
  const gold = stories.filter((s) => shiny.includes(s.id)).length;
  $('stk-count').textContent = `全彩貼紙 ${n} / ${stories.length}${gold ? ` · 閃亮 ${gold}` : ''}`;
  const groups = CATEGORIES
    .map((c) => ({ ...c, stories: stories.filter((s) => s.category === c.id) }))
    .filter((g) => g.stories.length);
  const done = groups.filter((g) => g.stories.every((s) => stickerState(s).full));
  $('badges').innerHTML =
    STICKER_BADGES.map((b) => `
      <div class="badge${n >= b.n ? ' on' : ''}">
        <span class="badge-icon">${b.icon}</span>
        <span class="badge-name">${n >= b.n ? b.name : `集滿 ${b.n} 張`}</span>
      </div>`).join('') +
    done.map((g) => `
      <div class="badge on">
        <span class="badge-icon">🏅</span>
        <span class="badge-name">${g.name}全收集</span>
      </div>`).join('');
  $('stk-list').innerHTML = groups.map((g) => {
    const got = g.stories.filter((s) => stickerState(s).full).length;
    return `
      <section class="cat-section">
        <h2 class="cat-title">${g.name}<span>${got} / ${g.stories.length}</span></h2>
        <div class="stk-grid">${g.stories.map((s) => {
          const st = stickerState(s);
          const need = st.full ? '' : st.en ? '還差中文' : st.zh ? '還差英文' : s.zhTitle;
          return `
            <button class="stk" data-id="${s.id}">
              ${stickerPic(s)}
              <span class="stk-name">${st.level ? stickerName(s) : '？？？'}</span>
              ${need ? `<span class="stk-need">${need}</span>` : ''}
            </button>`;
        }).join('')}</div>
      </section>`;
  }).join('');
  fitStickers($('stk-list'));
}

$('stk-btn').onclick = () => (location.hash = '#stickers');
$('stk-home').onclick = () => (location.hash = '');
$('stk-list').onclick = (e) => {
  const b = e.target.closest('.stk');
  if (b) location.hash = `#${b.dataset.id}`;
};

// What the sticker means after a page was heard; `before` is the state from before that page.
function stickerNews(story, before) {
  const st = stickerState(story);
  const name = `「${stickerName(story)}」`;
  let text;
  if (st.full) text = before.full ? `${name}貼紙已經在貼紙簿裡了` : `🎉 得到${name}全彩貼紙！`;
  else if (st.en) text = `英文聽完了！${name}貼紙亮了一半。把模式換成「中文」再聽一次，就會變全彩`;
  else if (st.zh) text = `中文聽完了！${name}貼紙亮了一半。把模式換成「英文」再聽一次，就會變全彩`;
  else text = '每一頁都聽完，就能收集這個故事主角的貼紙';
  if (st.full && !before.full) {
    const badge = STICKER_BADGES.find((b) => b.n === fullCount());
    if (badge) text += `<br>還得到徽章 ${badge.icon}「${badge.name}」！`;
  }
  return text;
}

function showStickerPop(story, before) {
  $('stk-pop-pic').innerHTML = stickerPic(story, true);
  $('stk-pop-text').innerHTML = stickerNews(story, before);
  $('stk-pop').hidden = false;
  fitStickers($('stk-pop'));
}
$('stk-pop-ok').onclick = () => ($('stk-pop').hidden = true);
$('stk-pop-book').onclick = () => { $('stk-pop').hidden = true; location.hash = '#stickers'; };

// ---------- Key word warm-up ----------
// Before a story starts for the first time: its five key words (keywords.js) as cards, then a
// listen-and-choose quiz. Stories already warmed up on this device open straight to page 1;
// the Aa button reopens the warm-up any time.
let warmed = loadJson('warmed', texts);
const warm = { story: null, step: 0, quiz: [], firstTry: 0 };
const WORDS = 5;

const wordRe = (w) => new RegExp(`\\b${w}\\b`, 'i');
// The sentence of the story the word first appears in.
function exampleOf(story, w) {
  const p = story.pages.find((pg) => wordRe(w).test(pg.en));
  if (!p) return '';
  return ((p.en.match(/[^.!?]+[.!?]+["']?/g) || [p.en]).find((x) => wordRe(w).test(x)) || p.en).trim();
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function openWarm(story) {
  const words = KEYWORDS[story.id];
  if (!words) return;
  warm.story = story;
  warm.step = 0;
  warm.firstTry = 0;
  // Each question: the word, its meaning and two other key words' meanings, in random order.
  warm.quiz = shuffle(words).map((w) => ({
    word: w,
    options: shuffle([w, ...shuffle(words.filter((x) => x !== w)).slice(0, 2)]),
    missed: false,
  }));
  $('warm').hidden = false;
  renderWarm();
}

function closeWarm() {
  if ($('warm').hidden) return;
  $('warm').hidden = true;
  stop();
  if (warm.story && !warmed.includes(warm.story.id)) {
    warmed.push(warm.story.id);
    save('warmed', JSON.stringify(warmed));
  }
}

function sayLine(text) {
  if (!synth) return;
  stop();
  synth.speak(makeUtterance(text, Number($('rate').value)));
}

const speakerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
// A word's meaning without its grammar note (「跳（jump 的過去式）」→「跳」), which would give
// quiz answers away; the card shows the note separately.
function meaning(w, withNote = false) {
  const zh = wordInfo(w, warm.story)[1] || '';
  const main = zh.split('（')[0];
  const note = withNote && main !== zh ? `<span class="warm-note">${escapeHtml(zh.slice(main.length))}</span>` : '';
  return `<span class="${$('bpmf').checked ? 'bpmf' : ''}">${zhHtml(main, zh)}</span>${note}`;
}

function renderWarm() {
  const { story, step } = warm;
  const words = KEYWORDS[story.id];
  const body = $('warm-body');
  const cards = step >= 1 && step <= WORDS;
  const quiz = step > WORDS && step <= WORDS * 2;
  $('warm-step').textContent = cards ? `單字 ${step} / ${WORDS}` : quiz ? `小測驗 ${step - WORDS} / ${WORDS}` : '';
  $('warm-skip').hidden = step > WORDS * 2;

  if (step === 0) {
    body.innerHTML = `
      <h2 class="warm-title">暖身：認識 ${WORDS} 個重點單字</h2>
      <p class="warm-sub">先認識故事裡的重要單字。聽故事的時候，這些字會在故事裡發亮，找到就點一下，收進寶箱！</p>
      <div class="warm-chips">${words.map((w) => `<span class="warm-chip">${w}</span>`).join('')}</div>
      <div class="warm-actions"><button class="pill" data-go="1">開始</button></div>`;
  } else if (cards) {
    const w = words[step - 1];
    const [kk] = DICT[w] || [];
    const ex = exampleOf(story, w);
    body.innerHTML = `
      <div class="warm-word">${w}</div>
      <div class="warm-kk">${kk ? `[${kk}]` : ''}</div>
      <div class="warm-zh">${meaning(w, true)}</div>
      <button class="warm-say" data-say="${w}" aria-label="聽發音">${speakerIcon}</button>
      ${ex ? `<button class="warm-ex" data-line="${escapeHtml(ex)}">
        <span class="warm-ex-label">${speakerIcon}故事裡的句子</span>
        <span>${escapeHtml(ex).replace(wordRe(w), (m) => `<b>${m}</b>`)}</span>
      </button>` : ''}
      <div class="warm-actions">
        ${step > 1 ? `<button class="pill ghost" data-go="${step - 1}">上一個</button>` : ''}
        <button class="pill" data-go="${step + 1}">${step === WORDS ? '開始小測驗' : '下一個'}</button>
      </div>`;
    sayWord(w);
  } else if (quiz) {
    const q = warm.quiz[step - WORDS - 1];
    body.innerHTML = `
      <h2 class="warm-title">聽聽看，這是哪個意思？</h2>
      <button class="warm-say big" data-say="${q.word}" aria-label="再聽一次">${speakerIcon}</button>
      <div class="warm-options">${q.options.map((o) => `<button class="warm-opt" data-opt="${o}"><span class="opt-en">${o}</span>${meaning(o)}</button>`).join('')}</div>
      <p id="warm-feedback" class="warm-feedback"></p>`;
    sayWord(q.word);
  } else {
    words.forEach((w) => learnWord(w, story));
    const n = warm.firstTry;
    body.innerHTML = `
      <div class="warm-done">${n === WORDS ? '🏆' : n >= 3 ? '🌟' : '👍'}</div>
      <h2 class="warm-title">暖身完成！</h2>
      <p class="warm-sub">第一次就答對 ${n} / ${WORDS} 題。${n === WORDS ? '全部答對，好厲害！' : ''}聽故事的時候，找找看發亮的單字寶物喔！</p>
      <div class="warm-actions"><button class="pill" data-start>開始聽故事</button></div>`;
  }
}

$('warm-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.go) {
    warm.step = Number(b.dataset.go);
    renderWarm();
  } else if (b.dataset.say) {
    sayWord(b.dataset.say);
  } else if (b.dataset.line) {
    sayLine(b.dataset.line);
  } else if (b.dataset.opt) {
    const q = warm.quiz[warm.step - WORDS - 1];
    if (b.dataset.opt === q.word) {
      if (!q.missed) warm.firstTry++;
      b.classList.add('right');
      $('warm-body').querySelectorAll('.warm-opt').forEach((o) => (o.disabled = true));
      $('warm-feedback').textContent = q.missed ? '對了！' : '答對了！🎉';
      setTimeout(() => {
        if ($('warm').hidden || warm.quiz[warm.step - WORDS - 1] !== q) return;
        warm.step++;
        renderWarm();
      }, 1100);
    } else {
      q.missed = true;
      b.classList.add('wrong');
      b.disabled = true;
      $('warm-feedback').textContent = '再聽一次，試試別的答案';
      sayWord(q.word);
    }
  } else if ('start' in b.dataset) {
    closeWarm();
    play();
  }
};
$('warm-skip').onclick = closeWarm;
$('warm-btn').onclick = () => openWarm(state.story);

// ---------- Treasure hunt ----------
// The story's five key words glow in the English text; tapping one puts it in the treasure box.
// Each time a story is opened the hunt starts over, so it can be played again.
const keyOf = (text) => text.replace(/[^A-Za-z']/g, '').replace(/^'+|'+$/g, '').toLowerCase();

function updateTreasure() {
  const words = KEYWORDS[state.story.id] || [];
  const box = $('treasure');
  box.hidden = !words.length || $('lang').value === 'zh';
  const n = words.filter((w) => state.found.has(w)).length;
  box.classList.toggle('done', n === words.length);
  $('treasure-n').textContent = n === words.length ? `${n} / ${words.length} ✓` : `${n} / ${words.length}`;
  renderTreasureList();
}

// The list of found words (not found = ？) is kept in sync, so it is current even while it is open.
function renderTreasureList() {
  const words = KEYWORDS[state.story.id] || [];
  $('treasure-list').innerHTML = words.map((w) =>
    `<span class="${state.found.has(w) ? 'got' : ''}">${state.found.has(w) ? w : '？'}</span>`).join('');
}

// Little sounds made in the browser (no audio files): a ding for each treasure, a short tune
// when all five are found. Played alongside the narration without interrupting it.
let audioCtx = null;
function tone(freq, start, length, volume = 0.18) {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime + start;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + length);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + length + 0.05);
  } catch {}
}
const ding = () => { tone(1318, 0, 0.35); tone(1976, 0.08, 0.5, 0.12); };
const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, i === 3 ? 0.8 : 0.3, 0.16));

// A gem flies from the word into the treasure box.
function flyGem(span) {
  const from = span.getBoundingClientRect();
  const to = $('treasure').getBoundingClientRect();
  const gem = document.createElement('span');
  gem.className = 'fly-gem';
  gem.textContent = '💎';
  gem.style.left = `${from.left + from.width / 2}px`;
  gem.style.top = `${from.top + from.height / 2}px`;
  document.body.append(gem);
  requestAnimationFrame(() => {
    gem.style.transform = `translate(${to.left + 18 - (from.left + from.width / 2)}px, ${to.top + to.height / 2 - (from.top + from.height / 2)}px) scale(.6)`;
    gem.style.opacity = '0.4';
  });
  setTimeout(() => gem.remove(), 750);
}

function collect(span) {
  const key = keyOf(span.textContent);
  if (state.found.has(key)) return;
  state.found.add(key);
  learnWord(key, state.story);
  renderTreasureList(); // show the new word at once if the list is open
  ding();
  if (!$('treasure').hidden) flyGem(span);
  $('en').querySelectorAll('.w.treasure').forEach((w) => {
    if (keyOf(w.textContent) !== key) return;
    w.classList.replace('treasure', 'found');
    w.classList.add('pop');
  });
  // The box bumps when the gem lands.
  setTimeout(() => {
    $('treasure').classList.remove('bump');
    void $('treasure').offsetWidth; // restart the bump animation
    $('treasure').classList.add('bump');
    updateTreasure();
  }, 650);
  const words = KEYWORDS[state.story.id] || [];
  if (words.every((w) => state.found.has(w))) {
    const story = state.story;
    const first = !shiny.includes(story.id);
    if (first) {
      shiny.push(story.id);
      save('shiny', JSON.stringify(shiny));
    }
    $('treasure-toast-pic').innerHTML = first ? stickerPic(story) : '';
    $('treasure-toast-sub').textContent = first ? `「${stickerName(story)}」貼紙變成閃亮金色了！` : '你是單字小偵探！';
    setTimeout(() => {
      if (state.story !== story || $('reader').hidden) return;
      fanfare();
      $('treasure-toast').hidden = false;
      fitStickers($('treasure-toast'));
      clearTimeout(collect.timer);
      collect.timer = setTimeout(() => ($('treasure-toast').hidden = true), first ? 4500 : 2800);
    }, 650);
  }
}
$('treasure-toast').onclick = () => ($('treasure-toast').hidden = true);
$('treasure').onclick = () => {
  renderTreasureList();
  $('treasure-list').hidden = !$('treasure-list').hidden;
};

// ---------- Daily review ----------
// Words learned in a warm-up or caught in the treasure hunt come back for review 1, 3 and 7 days
// later (spaced repetition). Kept on this device: { word: { story, stage, due } }; stage counts
// the reviews passed, and a word is mastered after the third.
const REVIEW_GAPS = [1, 3, 7];
const REVIEW_MAX = 5;
let learned = loadJson('learned', (v) => entries(v, (x) => isObj(x)
  && typeof x.story === 'string' && Number.isInteger(x.stage) && typeof x.due === 'string'));
let streak = loadJson('streak', (v) => (isObj(v) && Number.isInteger(v.days) && typeof v.last === 'string'
  ? v : { days: 0, last: '' }));

function addDays(date, n) {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function learnWord(w, story) {
  if (learned[w]) return;
  const before = levelOf(chestWords().length);
  learned[w] = { story: story.id, stage: 0, due: addDays(today(), REVIEW_GAPS[0]) };
  save('learned', JSON.stringify(learned));
  const after = levelOf(chestWords().length);
  if (after > before) showLevelUp(after);
}

const dueWords = () => Object.keys(learned)
  .filter((w) => learned[w].stage < REVIEW_GAPS.length && learned[w].due <= today() && storyOf(learned[w].story))
  .sort((a, b) => learned[a].due.localeCompare(learned[b].due))
  .slice(0, REVIEW_MAX);

// A streak counts days in a row with the review done; a missed day starts it again.
function streakDays() {
  return streak.last === today() || streak.last === addDays(today(), -1) ? streak.days : 0;
}

function updateReviewBtn() {
  const due = dueWords().length;
  const any = Object.keys(learned).length;
  const btn = $('review-btn');
  const days = streakDays();
  // The big card only shows when there is something to review.
  btn.hidden = !due;
  btn.disabled = !due;
  btn.classList.toggle('hot', !!due);
  if (due) {
    btn.innerHTML = `<span class="hub-icon" aria-hidden="true">📅</span><span class="hub-text"><span class="hub-title"><b>今日複習</b>${days ? `<span class="hub-streak">🔥 ${days} 天</span>` : ''}</span><small>今天有 ${due} 個單字等你</small></span><span class="hub-go" aria-hidden="true">›</span>`;
  }
  const finished = any && !due && streak.last === today();
  $('review-done').hidden = !finished;
  if (finished) $('review-done').textContent = `✅ 今天複習完成${days ? ` · 🔥 ${days} 天` : ''}`;
}

const review = { list: [], i: 0, right: 0 };

function openReview() {
  const words = dueWords();
  if (!words.length) return;
  const pool = [...new Set(Object.values(KEYWORDS).flat())];
  const mainOf = (w) => (wordInfo(w, storyOf(learned[w]?.story))[1] || '').split('（')[0];
  // Alternate: hear the word and pick its meaning, or see the meaning and pick the word.
  review.list = shuffle(words).map((w, i) => {
    const others = shuffle(pool.filter((x) => x !== w && mainOf(x) !== mainOf(w))).slice(0, 2);
    return { word: w, type: i % 2 ? 'word' : 'meaning', options: shuffle([w, ...others]), missed: false };
  });
  review.i = 0;
  review.right = 0;
  $('review').hidden = false;
  renderReview();
}

function closeReview() {
  $('review').hidden = true;
  stop();
  updateReviewBtn();
}

function renderReview() {
  const body = $('review-body');
  const q = review.list[review.i];
  $('review-step').textContent = q ? `複習 ${review.i + 1} / ${review.list.length}` : '';
  if (!q) {
    const n = review.right;
    const days = streakDays();
    body.innerHTML = `
      <div class="warm-done">${days >= 3 ? '🔥' : '🌟'}</div>
      <h2 class="warm-title">今天的複習完成了！</h2>
      <p class="warm-sub">第一次就答對 ${n} / ${review.list.length} 題。${days ? `已經連續 ${days} 天複習，` : ''}明天再來喔！</p>
      <div class="warm-actions"><button class="pill" data-close>好</button></div>`;
    return;
  }
  const story = storyOf(learned[q.word].story);
  const pic = `<div class="review-pic">${stickerSvg(story)}</div><div class="review-from">〈${story.zhTitle}〉</div>`;
  if (q.type === 'meaning') {
    body.innerHTML = `
      ${pic}
      <h2 class="warm-title">聽聽看，這是哪個意思？</h2>
      <button class="warm-say big" data-say="${q.word}" aria-label="再聽一次">${speakerIcon}</button>
      <div class="warm-options">${q.options.map((o) => `<button class="warm-opt" data-opt="${o}">${meaningIn(o, story)}</button>`).join('')}</div>
      <p class="warm-feedback review-feedback"></p>`;
    sayWord(q.word);
  } else {
    body.innerHTML = `
      ${pic}
      <h2 class="warm-title">「${escapeHtml(meaningText(q.word, story))}」的英文是哪一個？</h2>
      <div class="warm-options">${q.options.map((o) => `<button class="warm-opt en-opt" data-opt="${o}">${o}</button>`).join('')}</div>
      <p class="warm-feedback review-feedback"></p>`;
  }
  fitStickers(body);
}

const meaningText = (w, story) => (wordInfo(w, story)[1] || '').split('（')[0];
function meaningIn(w, story) {
  const zh = wordInfo(w, story)[1] || '';
  return `<span class="${$('bpmf').checked ? 'bpmf' : ''}">${zhHtml(zh.split('（')[0], zh)}</span>`;
}

$('review-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.say) return sayWord(b.dataset.say);
  if ('close' in b.dataset) return closeReview();
  if (!b.dataset.opt) return;
  const q = review.list[review.i];
  const feedback = $('review-body').querySelector('.review-feedback');
  if (b.dataset.opt === q.word) {
    b.classList.add('right');
    $('review-body').querySelectorAll('.warm-opt').forEach((o) => (o.disabled = true));
    feedback.textContent = q.missed ? '對了！' : '答對了！🎉';
    sayWord(q.word);
    // Right the first time: move on to the next gap. Missed: see it again tomorrow.
    const item = learned[q.word];
    if (q.missed) item.due = addDays(today(), 1);
    else {
      review.right++;
      item.stage++;
      if (item.stage < REVIEW_GAPS.length) item.due = addDays(today(), REVIEW_GAPS[item.stage]);
    }
    save('learned', JSON.stringify(learned));
    // Last question answered: count the streak right away, even if the child closes early.
    if (review.i === review.list.length - 1 && streak.last !== today()) {
      streak = { days: streakDays() + 1, last: today() };
      save('streak', JSON.stringify(streak));
    }
    setTimeout(() => {
      if ($('review').hidden || review.list[review.i] !== q) return;
      review.i++;
      renderReview();
    }, 1200);
  } else {
    q.missed = true;
    b.classList.add('wrong');
    b.disabled = true;
    feedback.textContent = '再想想看，試試別的答案';
    if (q.type === 'meaning') sayWord(q.word);
  }
};
$('review-btn').onclick = openReview;
$('review-close').onclick = closeReview;

// ---------- Word chest and detective level ----------
// Every word learned (warm-up or treasure hunt) goes into the chest; the more words, the higher
// the detective level. Words keep the order they were found in.
const LEVELS = [
  { n: 0, icon: '🔎', name: '見習偵探' },
  { n: 5, icon: '🕵️', name: '單字小偵探' },
  { n: 15, icon: '🔍', name: '單字偵探' },
  { n: 30, icon: '🎩', name: '大偵探' },
  { n: 60, icon: '🏅', name: '名偵探' },
  { n: 100, icon: '👑', name: '單字王' },
];
const storyOf = (id) => (id === 'home' ? HOME_STORY : STORIES.find((s) => s.id === id));
const chestWords = () => Object.keys(learned).filter((w) => storyOf(learned[w].story));
const levelOf = (n) => LEVELS.reduce((at, l, i) => (n >= l.n ? i : at), 0);
const levelLabel = (i) => `Lv${i} ${LEVELS[i].icon} ${LEVELS[i].name}`;

function updateChestBtn() {
  const n = chestWords().length;
  $('chest-btn-n').textContent = `${n} 字`;
}

function renderChest() {
  const words = chestWords();
  const n = words.length;
  const lv = levelOf(n);
  const next = LEVELS[lv + 1];
  $('chest-count').textContent = `${n} 個單字`;
  const from = LEVELS[lv].n;
  const pct = next ? Math.round(((n - from) / (next.n - from)) * 100) : 100;
  $('detective').innerHTML = `
    <div class="det-icon">${LEVELS[lv].icon}</div>
    <div class="det-main">
      <div class="det-name">Lv${lv} ${LEVELS[lv].name}</div>
      <div class="det-bar"><span style="width:${pct}%"></span></div>
      <div class="det-next">${next ? `再找 ${next.n - n} 個單字，升級成「${next.name}」${next.icon}` : '最高等級！你是單字王！'}</div>
    </div>`;
  $('chest-sheet').hidden = n < 3;
  if (!n) {
    $('chest-list').innerHTML = '<p class="chest-empty">寶箱還是空的。<br>聽故事時點一下發亮的單字，就能收進寶箱喔！</p>';
    return;
  }
  // Group by story, in the order the stories were first found in.
  const groups = [];
  for (const w of words) {
    const id = learned[w].story;
    let g = groups.find((x) => x.id === id);
    if (!g) groups.push((g = { id, words: [] }));
    g.words.push(w);
  }
  const bpmf = $('bpmf').checked ? 'bpmf' : '';
  $('chest-list').innerHTML = groups.map((g) => {
    const story = storyOf(g.id);
    return `
      <section class="cat-section">
        <h2 class="cat-title">〈${story.zhTitle}〉<span>${g.words.length}</span></h2>
        <div class="chest-grid">${g.words.map((w) => {
          const [kk, zh = ''] = wordInfo(w, story);
          const star = learned[w].stage >= REVIEW_GAPS.length ? '<span class="chest-star" aria-label="已經學會">⭐</span>' : '';
          return `<button class="chest-word" data-say="${w}">${star}<span class="chest-en">${w}</span>${kk ? `<span class="chest-kk">[${kk}]</span>` : ''}<span class="chest-zh ${bpmf}">${zhHtml(zh.split('（')[0], zh)}</span></button>`;
        }).join('')}</div>
      </section>`;
  }).join('');
}

function showLevelUp(lv) {
  const hash = location.hash;
  setTimeout(() => {
    if (location.hash !== hash) return; // left that screen meanwhile
    $('level-pop-icon').textContent = LEVELS[lv].icon;
    $('level-pop-text').innerHTML = `升級了！<br>你現在是 <b>Lv${lv} ${LEVELS[lv].name}</b>`;
    $('level-pop').hidden = false;
    fanfare();
  }, 1500);
}

$('chest-btn').onclick = () => (location.hash = '#words');
$('chest-home').onclick = () => (location.hash = '');
$('chest-list').onclick = (e) => {
  const b = e.target.closest('.chest-word');
  if (!b) return;
  b.classList.remove('pop');
  void b.offsetWidth;
  b.classList.add('pop');
  sayWord(b.dataset.say);
};
$('level-pop-chest').onclick = () => { $('level-pop').hidden = true; location.hash = '#words'; };
$('level-pop-ok').onclick = () => ($('level-pop').hidden = true);

// ---------- Find it in the picture ----------
// A room picture (scenes.js) full of everyday things (home.js). The child hears "Find the sock"
// and taps it in the picture; five things a round. One room a day, and any room can be played again.
// Saved: homeDone { date, rooms } (rooms finished today), homeDays (days played).
const HOME_STORY = {
  id: 'home', zhTitle: '看圖找到的', cover: '<span class="home-cover">🏠</span>',
  senses: Object.fromEntries(HOME_WORDS.map((h) => [h.w, h.zh])),
};
const HOME_ROUND = 5;
const HOME_BADGES = [3, 7, 30];
let homeDone = loadJson('homeDone', (v) => (isObj(v) ? { ...v, rooms: texts(v.rooms) } : { date: '', rooms: [] }));
let homeDays = Number(load('homeDays', '0')) || 0;
let recent = loadJson('recent', texts);
const homeOf = (w) => HOME_WORDS.find((h) => h.w === w);
const roomStory = (r) => r.story && available().find((s) => s.id === r.story);
const roomName = (r) => (r.story ? `〈${roomStory(r).zhTitle}〉` : r.name);
const roomIcon = (r) => (r.story ? '📖' : r.icon);
const openRooms = () => ROOMS.filter((r) => !r.story || (roomStory(r) && stickerState(roomStory(r)).level));
const roomsToday = () => (homeDone.date === today() ? homeDone.rooms : []);
const nextRoom = (room) => {
  const list = openRooms();
  return list[(list.indexOf(room) + 1) % list.length];
};
// Today's place stays the same all day: a story heard lately if it has a place, otherwise the next in turn.
function roomOfDay() {
  if (homeDone.date !== today() || !openRooms().some((r) => r.id === homeDone.pick)) {
    const list = openRooms();
    const fresh = recent.map((id) => list.find((r) => r.story === id)).find(Boolean);
    const pick = fresh || list[Math.floor(new Date(`${today()}T12:00:00`).getTime() / 86400000) % list.length];
    homeDone = { date: today(), rooms: roomsToday(), pick: pick.id };
    save('homeDone', JSON.stringify(homeDone));
  }
  return ROOMS.find((r) => r.id === homeDone.pick);
}
// The story picture, with its ids renamed so they don't clash with the same picture in the reader.
function sceneArt(r) {
  if (!r.story) return `<svg viewBox="0 0 400 300" aria-hidden="true">${r.svg}</svg>`;
  return roomStory(r).pages[r.page].art.replace(/id="([^"]+)"/g, 'id="sc-$1"').replace(/url\(#/g, 'url(#sc-').replace(/href="#/g, 'href="#sc-');
}
const thingIcon = (r, w) => r.icons?.[w] || homeOf(w).icon;
const game = { room: null, targets: [], i: 0, wait: false };

// One game card in the game area: big icon, name, one line about it, and today's surprise.
function gameCard(icon, title, desc, game, ok = true) {
  const got = giftsToday().includes(game);
  const badge = !ok ? '' : got ? '<span class="gc-badge got">✅ 今天的小驚喜拿到了</span>' : '<span class="gc-badge">🎁 玩完拿小驚喜</span>';
  return `<span class="gc-icon" aria-hidden="true">${icon}</span><span class="gc-text"><b class="gc-title">${title}</b><small class="gc-desc">${desc}</small>${badge}</span>`;
}
function updateHomeCard() {
  const r = roomOfDay();
  const done = roomsToday().includes(r.id);
  const days = homeDays ? ` · 玩了 ${homeDays} 天` : '';
  $('home-btn').classList.toggle('hot', !giftsToday().includes('find'));
  $('home-btn').innerHTML = done
    ? gameCard('✅', `今天找完${roomName(r)}了`, `點我玩別的地方${days}`, 'find')
    : gameCard('🔍', '今日找找看', `${roomIcon(r)} ${roomName(r)}：找出 ${HOME_ROUND} 樣東西${days}`, 'find');
}

function openHome(room) {
  game.room = room;
  game.i = 0;
  game.wait = false;
  const placed = [
    ...shuffle(room.items).slice(0, room.slots.length).map((w, k) => ({ w, at: room.slots[k] })),
    ...(room.fixed || []),
  ];
  // Words she has learned come first, the least practised (lowest review stage) before the rest.
  const all = shuffle([...placed.map((p) => p.w), ...(room.big || [])]);
  const known = all.filter((w) => learned[w]).sort((a, b) => learned[a].stage - learned[b].stage);
  game.targets = shuffle([...known, ...all.filter((w) => !learned[w])].slice(0, HOME_ROUND));
  $('home-title').textContent = `🔍 ${roomIcon(room)} ${roomName(room)}`;
  $('home-task').hidden = false;
  $('home-body').innerHTML = `
    <div class="find-ask">
      <button class="warm-say" data-say aria-label="再聽一次">${speakerIcon}</button>
      <div><div class="find-word"></div><div class="find-zh"></div></div>
    </div>
    <div class="scene">
      ${sceneArt(room)}
      ${placed.map((p) => `<button class="thing" data-w="${p.w}" style="left:${p.at[0] / 4}%;top:${p.at[1] / 3}%" aria-label="${p.w}">${thingIcon(room, p.w)}</button>`).join('')}
    </div>
    <p class="find-note"></p>`;
  askNext();
}

function askNext() {
  const w = game.targets[game.i];
  const body = $('home-body');
  $('home-step').textContent = `${game.i + 1} / ${HOME_ROUND}`;
  body.querySelector('.find-word').textContent = `Find the ${w}!`;
  body.querySelector('.find-zh').innerHTML = `找找看：<span class="${$('bpmf').checked ? 'bpmf' : ''}">${zhHtml(homeOf(w).zh)}</span>`;
  body.querySelector('.find-note').textContent = '';
  sayWord(`Find the ${w}`);
}

function finishHome() {
  const room = game.room;
  const first = !roomsToday().length;
  homeDone = { ...homeDone, date: today(), rooms: [...new Set([...roomsToday(), room.id])] };
  save('homeDone', JSON.stringify(homeDone));
  if (first) {
    homeDays++;
    save('homeDays', String(homeDays));
  }
  fanfare();
  const badge = first && HOME_BADGES.includes(homeDays) ? `<p class="home-badge">🏅 已經玩了 ${homeDays} 天，得到「找東西小偵探」徽章！</p>` : '';
  $('home-step').textContent = '';
  $('home-body').innerHTML = `
    <div class="home-icon pop">🎉</div>
    <h2 class="warm-title">${roomName(room)}的 ${HOME_ROUND} 樣東西都找到了！</h2>
    <div class="find-got">${game.targets.map((w) => `<button class="chest-word" data-word="${w}"><span class="find-got-icon">${thingIcon(room, w)}</span><span class="chest-en">${w}</span><span class="chest-kk">[${DICT[w][0]}]</span></button>`).join('')}</div>
    <p class="warm-sub">這些單字都收進單字寶箱了！</p>
    ${badge}
    ${giveGift('find')}
    <div class="warm-actions">
      <button class="pill" data-close>好</button>
      ${nextRoom(room) !== room ? `<button class="pill ghost" data-next>換${roomName(nextRoom(room))}再玩</button>` : ''}
    </div>`;
  fitStickers($('home-body'));
}

$('home-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (b && 'say' in b.dataset) return askNext();
  if (b && b.dataset.word) return sayWord(b.dataset.word);
  if (b && 'close' in b.dataset) return closeHome();
  if (b && 'next' in b.dataset) return openHome(nextRoom(game.room));
  const el = e.target.closest('[data-w]');
  const w = game.targets[game.i];
  if (!el || !w || game.wait) return;
  const note = $('home-body').querySelector('.find-note');
  // A tap inside the bed counts for the bed even when it lands on the pillow.
  const hit = e.target.closest(`[data-w="${w}"]`);
  if (hit) {
    hit.classList.add('got');
    ding();
    learnWord(w, HOME_STORY);
    note.textContent = `找到了！${w} 🎉`;
    sayWord(w);
    game.wait = true;
    setTimeout(() => {
      if ($('home-task').hidden || game.targets[game.i] !== w) return;
      game.wait = false;
      game.i++;
      if (game.i < game.targets.length) askNext();
      else finishHome();
    }, 1300);
  } else {
    const other = el.dataset.w;
    el.classList.remove('nope');
    void el.getBoundingClientRect();
    el.classList.add('nope');
    note.textContent = `這是 ${other}（${homeOf(other).zh}），再找找看！`;
    sayWord(other);
  }
};
function closeHome() {
  $('home-task').hidden = true;
  stop();
  updateHomeCard();
  updateChestBtn();
  if (!$('games').hidden) renderGames();
}
$('home-btn').onclick = () => {
  const r = roomOfDay();
  openHome(roomsToday().includes(r.id) ? nextRoom(r) : r);
};
$('home-close').onclick = closeHome;
$('end-find').onclick = () => openHome(ROOMS.find((r) => r.story === state.story.id));

function route() {
  stop();
  const m = location.hash.match(/^#([\w-]+)$/);
  const story = m && available().find((s) => s.id === m[1]);
  if (!story) resumePage = null;
  $('the-end').hidden = true;
  $('all').hidden = true;
  $('stk-pop').hidden = true;
  $('warm').hidden = true;
  $('review').hidden = true;
  $('match').hidden = true;
  $('spell').hidden = true;
  $('listen').hidden = true;
  $('level-pop').hidden = true;
  $('home-task').hidden = true;
  $('treasure-toast').hidden = true;
  const book = location.hash === '#stickers';
  const chest = location.hash === '#words';
  const games = location.hash === '#games';
  $('stickers').hidden = !book;
  $('chest').hidden = !chest;
  $('games').hidden = !games;
  if (story) {
    state.story = story;
    state.page = resumePage !== null && resumePage < story.pages.length ? resumePage : 0;
    resumePage = null;
    state.found = new Set();
    $('treasure-list').hidden = true;
    $('shelf').hidden = true;
    $('reader').hidden = false;
    $('r-title').textContent = story.title;
    if (art3d === 'failed') art3d = ''; // another story, another try
    renderPage();
    if (!warmed.includes(story.id)) openWarm(story);
  } else if (book || chest || games) {
    $('reader').hidden = true;
    $('shelf').hidden = true;
    if (book) renderStickers();
    else if (chest) renderChest();
    else renderGames();
  } else {
    $('reader').hidden = true;
    $('shelf').hidden = false;
    renderShelf();
    if (home3d === 'failed') home3d = ''; // back on the shelf, another try
    showHome();
    updateStickerBtn();
    updateChestBtn();
    updateReviewBtn();
    updateGamesBtn();
  }
  window.scrollTo(0, 0);
  updateStuck();
}

// ---------- 3D pictures (立體模式) ----------
// Only these stories have 3D scenes (scenes3d/<id>.js). The files load when 立體 is first used.
const STORIES_3D = ['luna-lost-star', 'quiet-game', 'owl-night-job', 'luna-says-sorry', 'milo-cheese-moon', 'moon-blanket', 'bear-honey-dream', 'hattie-hug', 'mouse-new-bed', 'pip-night-garden',
  'five-little-stars', 'shy-little-star', 'fox-and-grapes',
  'fox-and-crow', 'fox-and-stork', 'hare-and-hedgehog',
  'tilly-slow-walk', 'sleepy-cloud', 'crow-and-pitcher',
  'moon-boat', 'daisy-bath-time', 'tortoise-and-hare',
  'firefly-light', 'first-snow', 'duck-turtle-picnic',
  'little-whale-song', 'benny-cant-sleep', 'good-night-forest',
  'kiki-missing-sock', 'frog-and-ox', 'lion-and-mouse',
  'rainy-night-fort', 'peter-rabbit', 'north-wind-and-sun',
  'town-and-country-mouse', 'belling-the-cat', 'ant-and-dove', 'dog-and-reflection', 'dog-in-manger', 'milkmaid-and-pail',
  'bundle-of-sticks', 'androcles-and-lion', 'goose-golden-eggs', 'boy-who-cried-wolf', 'wolf-in-sheeps-clothing',
  'miller-son-donkey', 'ant-and-grasshopper', 'little-red-riding-hood', 'wolf-and-crane', 'enormous-turnip', 'bear-stumpy-tail', 'three-billy-goats-gruff', 'lion-and-hare'];
let want3d = load('view3d', '0') === '1';
let art3d = ''; // '', 'loading', 'ready' (Three.js and art3d.js are in) or 'failed'

function showArt(p) {
  const story = state.story;
  const has = STORIES_3D.includes(story.id);
  let on = false;
  if (has && want3d && (!art3d || art3d === 'ready')) {
    // Files already in: show at once. Otherwise fetch them and keep the flat picture meanwhile.
    if (typeof Art3D !== 'undefined' && Art3D.has(story.id)) art3d = 'ready';
    else load3d(story.id);
  }
  if (has && want3d && art3d === 'ready') {
    try {
      Art3D.show($('art'), story.id, state.page, `立體插圖：${p.zh}`, fail3d);
      on = true;
    } catch {
      art3d = 'failed';
    }
  }
  if (!on) $('art').innerHTML = p.art;
  $('art').classList.toggle('is3d', on);
  update3dSwitch(has);
}

function update3dSwitch(has) {
  $('view3d').hidden = !has;
  const failed = art3d === 'failed';
  $('view-flat').setAttribute('aria-pressed', String(!want3d || failed));
  $('view-solid').setAttribute('aria-pressed', String(want3d && !failed));
  const tip = !has || !want3d ? '' : failed ? '立體畫面打不開，先看平面的' : art3d === 'loading' ? '立體畫面準備中…' : '左右拖曳可以轉動，點點看角色';
  if ($('view3d-tip').textContent !== tip) $('view3d-tip').textContent = tip; // unchanged: screen readers stay quiet
  $('view3d-tip').hidden = !tip;
}

// The shelf and a story may ask for the same file at the same time: it is fetched once.
const scripts3d = {};
function addScript(src) {
  return (scripts3d[src] ||= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = () => { s.remove(); no(new Error(`cannot load ${src}`)); };
    document.head.append(s);
  }).catch((e) => { delete scripts3d[src]; throw e; }));
}

async function get3d(id) {
  if (typeof THREE === 'undefined') await addScript('vendor/three-lite.js');
  if (typeof Art3D === 'undefined') await addScript('art3d.js');
  if (!Art3D.has(id)) await addScript(`scenes3d/${id}.js`);
  if (!Art3D.has(id)) throw new Error(`no scenes for ${id}`);
}

async function load3d(id) {
  art3d = 'loading';
  try {
    await get3d(id);
    art3d = 'ready';
  } catch {
    art3d = state.story?.id === id ? 'failed' : ''; // moved on to another story meanwhile: that one gets its own try
  }
  redrawArt();
}

// Phones often take the graphics memory back while the page is in the background.
// Try once more when the page is looked at; a second loss within a minute means the device can't cope.
let lost3d = -Infinity;
function fail3d() {
  if (document.hidden) {
    document.addEventListener('visibilitychange', fail3d, { once: true });
    return;
  }
  const again = Date.now() - lost3d < 60000;
  lost3d = Date.now();
  if (!$('shelf').hidden) {
    if (again) home3d = 'failed';
    showHome();
  } else {
    if (again) art3d = 'failed';
    redrawArt();
  }
}

// Changes only the picture, so reading aloud and the word card carry on.
function redrawArt() {
  if (state.story && !$('reader').hidden) showArt(state.story.pages[state.page]);
}

function set3d(on) {
  want3d = on;
  save('view3d', on ? '1' : '0');
  if (art3d === 'failed') art3d = ''; // pressing 立體 again tries once more
  redrawArt();
}
$('view-flat').onclick = () => set3d(false);
$('view-solid').onclick = () => set3d(true);

// The shelf's picture: a little island to play with (scenes3d/home.js). Its choice is kept apart from
// the stories'. The drawn picture stays underneath, so it shows while loading and when 3D can't open.
let homeSolid = load('home3d', navigator.connection?.saveData ? '0' : '1') === '1';
let home3d = ''; // '', 'loading' or 'failed'
function showHome() {
  let on = false;
  if (homeSolid && home3d !== 'failed') {
    if (typeof Art3D !== 'undefined' && Art3D.has('home')) {
      try {
        const fresh = $('hero-window').classList.contains('glow');
        Art3D.show($('hero3d'), 'home', 0, '立體小島：小狐狸露娜和朋友們在小屋旁邊', fail3d, { fresh });
        on = true;
      } catch {
        home3d = 'failed';
      }
    } else if (!home3d) loadHome();
  }
  if (!on) $('hero3d').innerHTML = '';
  $('hero').classList.toggle('is3d', on);
  const solid = homeSolid && home3d !== 'failed';
  $('hero').classList.toggle('tall', solid); // room for the island, also while it loads, so nothing jumps
  $('home-flat').setAttribute('aria-pressed', String(!solid));
  $('home-solid').setAttribute('aria-pressed', String(solid));
}
async function loadHome() {
  home3d = 'loading';
  try {
    await get3d('home');
    home3d = '';
  } catch {
    home3d = 'failed';
  }
  if (!$('shelf').hidden) showHome();
}
function setHome3d(on) {
  homeSolid = on;
  save('home3d', on ? '1' : '0');
  if (home3d === 'failed') home3d = ''; // pressing 立體 again tries once more
  showHome();
}
$('home-flat').onclick = () => setHome3d(false);
$('home-solid').onclick = () => setHome3d(true);
// Knocking at the cottage opens the 3D stories.
$('hero3d').addEventListener('tap3d', (e) => {
  if (e.detail !== 'house') return;
  save('cat', 'solid');
  renderShelf();
  $('cats-sentinel').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

// ---------- Reader ----------
function renderPage() {
  const { story, page } = state;
  state.resume = null;
  // Just peeking at page 1 of another story must not wipe out the place in the one left part-way.
  if (page > 0 || lastRead()?.id === story.id) save('last', JSON.stringify({ id: story.id, page }));
  const p = story.pages[page];
  showArt(p);
  renderDots();

  // Wrap each word in a span that remembers its character range for boundary highlighting.
  // Key words still to be found glow (treasure hunt); found ones keep a small star.
  const words = KEYWORDS[story.id] || [];
  let html = '';
  let last = 0;
  for (const m of p.en.matchAll(/\S+/g)) {
    html += escapeHtml(p.en.slice(last, m.index));
    const key = keyOf(m[0]);
    const t = words.includes(key) ? (state.found.has(key) ? ' found' : ' treasure') : '';
    html += `<span class="w${t}" data-s="${m.index}" data-e="${m.index + m[0].length}">${escapeHtml(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  $('en').innerHTML = html;
  $('zh-text').innerHTML = zhHtml(p.zh || '');
  $('zh-text').classList.toggle('bpmf', $('bpmf').checked);
  // The mode decides both what is shown and what is read aloud.
  const mode = $('lang').value;
  $('en').hidden = mode === 'zh';
  $('hint').hidden = mode === 'zh';
  $('zh-text').hidden = mode === 'en';
  // Chinese leads in 中文 and 中英 mode: it is shown first and larger.
  const zhFirst = mode === 'zh' || mode === 'zhen';
  $('reader').classList.toggle('zh-first', zhFirst);
  updateTreasure();
  if (zhFirst) $('en').before($('zh-text'));
  else $('zh-text').before($('en'));
  hideWord();

  $('prev').disabled = page === 0;
  $('next').disabled = page === story.pages.length - 1;
}

// One dot per page under the title: half lit = heard in one language, fully lit = heard in both.
// The current page has a ring; tap a dot to jump to that page.
function renderDots() {
  const { story, page } = state;
  const h = heard[story.id] || {};
  const dots = story.pages.map((_, i) => {
    const en = (h.en || []).includes(i);
    const zh = (h.zh || []).includes(i);
    const cls = en && zh ? ' pg-full' : en ? ' pg-en' : zh ? ' pg-zh' : '';
    const what = en && zh ? '英文和中文都聽過' : en ? '英文聽過' : zh ? '中文聽過' : '還沒聽過';
    return `<button class="pg-dot${cls}${i === page ? ' cur' : ''}" data-pg="${i}" aria-label="第 ${i + 1} 頁，${what}" title="第 ${i + 1} 頁：${what}"></button>`;
  }).join('');
  $('r-progress').innerHTML = `<span class="pg-num">${page + 1} / ${story.pages.length}</span><span class="pg-dots">${dots}</span>`;
}
$('r-progress').onclick = (e) => {
  const b = e.target.closest('.pg-dot');
  if (b) go(Number(b.dataset.pg) - state.page);
};

function escapeHtml(s) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// One element per Chinese character, indexed for highlighting. With 注音 on, the symbols are
// stacked vertically to the right of the character, as in Taiwanese school books.
function bpmfHtml(zy) {
  const light = zy.startsWith('˙');
  const tone = zy.match(/[ˊˇˋ]$/)?.[0] || '';
  const syms = [...zy.replace(/^˙|[ˊˇˋ]$/g, '')];
  return `<span class="b">${light ? '<span class="lt">˙</span>' : ''}${syms.map((s) => `<span>${s}</span>`).join('')}${tone ? `<span class="t">${tone}</span>` : ''}</span>`;
}

// `source` is the full text that `text` starts with, when only its beginning is shown.
function zhHtml(text, source = text) {
  const zy = $('bpmf').checked && ZHUYIN[source] ? ZHUYIN[source].split(' ') : [];
  const cells = [...text].map((ch, i) => zy[i]
    ? `<span class="c" data-i="${i}"><span class="h">${escapeHtml(ch)}</span>${bpmfHtml(zy[i])}</span>`
    : `<span class="c" data-i="${i}">${escapeHtml(ch)}</span>`);
  // Keep punctuation off the start of a line: closing marks stick to the previous character,
  // opening marks to the next one.
  const groups = [];
  let open = '';
  [...text].forEach((ch, i) => {
    if (/[「『（(]/.test(ch)) open += cells[i];
    else if (/[，。！？、」』）),.!?：；]/.test(ch) && groups.length) groups[groups.length - 1] += cells[i];
    else { groups.push(open + cells[i]); open = ''; }
  });
  if (open) groups.push(open);
  return groups.map((g) => `<span class="g">${g}</span>`).join('');
}

// Highlights the word at charIndex. Some voices report positions on a space or punctuation
// between words; then the word just before it stays lit instead of the highlight vanishing.
function highlight(charIndex) {
  const words = [...$('en').querySelectorAll('.w')];
  let target = words[0];
  for (const w of words) if (+w.dataset.s <= charIndex) target = w;
  const at = words.indexOf(target);
  words.forEach((w, k) => {
    w.classList.toggle('on', k === at);
    // Words already read keep a soft color, like karaoke.
    w.classList.toggle('read', k < at);
  });
}

// 整句 mode: the whole sentence is lit, everything before it on the page keeps the read color.
function highlightSentence(c) {
  const end = c.start + [...c.text].length;
  if (c.lang === 'zh') {
    for (const el of $('zh-text').querySelectorAll('.c')) {
      const i = +el.dataset.i;
      el.classList.toggle('on', i >= c.start && i < end);
      el.classList.toggle('read', i < c.start);
    }
  } else {
    for (const w of $('en').querySelectorAll('.w')) {
      const s = +w.dataset.s;
      w.classList.toggle('on', s >= c.start && s < c.start + c.text.length);
      w.classList.toggle('read', s < c.start);
    }
  }
}

// ?debug=1 shows what the voice reports (start, word positions, end) at the bottom of the
// page, to diagnose read-along drift on a particular phone.
const DEBUG = new URLSearchParams(location.search).get('debug') === '1';
function dlog(msg) {
  if (!DEBUG) return;
  let box = document.getElementById('debug-log');
  if (!box) {
    box = document.createElement('pre');
    box.id = 'debug-log';
    box.className = 'debug-log';
    document.body.appendChild(box);
  }
  box.textContent = (box.textContent + msg + '\n').split('\n').slice(-40).join('\n');
  box.scrollTop = box.scrollHeight;
}

function highlightZh(start, len, readFrom = start) {
  for (const c of $('zh-text').querySelectorAll('.c')) {
    const i = +c.dataset.i;
    c.classList.toggle('on', i >= start && i < start + len);
    // Characters already read in this sentence keep a soft color, like karaoke.
    c.classList.toggle('read', i >= readFrom && i < start);
  }
}

// Chinese voices report whole words (每天, 晚上...), so step through the word one character
// at a time instead of jumping the highlight in blocks.
function stepZh(c, from, len, rate, token, timers) {
  timers.forEach(clearTimeout);
  timers.length = 0;
  const perChar = pace.zhChar / rate;
  for (let j = 0; j < len; j++) {
    timers.push(setTimeout(() => {
      if (token === state.token) highlightZh(c.start + from + j, 1, 0);
    }, j * perChar));
  }
}

function clearHighlight() {
  document.querySelectorAll('#en .w.on, #en .w.read, #zh-text .c.on, #zh-text .c.read').forEach((w) => w.classList.remove('on', 'read'));
}

function go(delta) {
  const n = state.page + delta;
  if (n < 0 || n >= state.story.pages.length) return;
  const wasPlaying = state.playing;
  stop();
  state.page = n;
  renderPage();
  if (wasPlaying) play();
}

// ---------- Speech ----------
function makeUtterance(text, rate, pitch = 1, lang = 'en') {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'zh' ? 'zh-TW' : 'en-US';
  u.rate = rate;
  u.pitch = pitch;
  const [list, select] = lang === 'zh' ? [state.zhVoices, 'zh-voice'] : [state.voices, 'voice'];
  const v = list.find((x) => voiceId(x) === $(select).value);
  if (v) u.voice = v;
  return u;
}

// Split a page into narration sentences and quoted dialogue, each with its offset in the page text,
// so they can be read with different tones and natural pauses in between.
const SPLIT = {
  en: { quote: /"[^"]*"[,.!?]?|[^"]+/g, open: '"', sentence: /[^.!?]+[.!?]*/g, end: /[.!?]$/ },
  zh: { quote: /「[^」]*」[，。！？]?|[^「」]+/g, open: '「', sentence: /[^。！？]+[。！？]*/g, end: /[。！？]$/ },
};

function chunks(text, lang = 'en') {
  const rule = SPLIT[lang];
  const out = [];
  for (const seg of text.matchAll(rule.quote)) {
    const quoted = seg[0].startsWith(rule.open);
    const parts = quoted ? [seg] : [...seg[0].matchAll(rule.sentence)].map((m) => ({ 0: m[0], index: seg.index + m.index }));
    for (const p of parts) {
      const lead = p[0].length - p[0].trimStart().length;
      const t = p[0].trim();
      if (t) out.push({ text: t, start: p.index + lead, quoted, lang, src: text });
    }
  }
  return out;
}

function play() {
  if (!synth) { $('en').insertAdjacentHTML('afterend', '<p class="hint">這個瀏覽器不支援朗讀，建議用 Chrome、Edge 或 Safari。</p>'); return; }
  synth.cancel();
  const token = ++state.token;
  state.playing = true;
  setPlayIcon();
  const p = state.story.pages[state.page];
  const mode = $('lang').value;
  state.playMode = mode;
  const list = [];
  const en = mode === 'zh' ? [] : chunks(p.en, 'en');
  const zh = mode === 'en' || !p.zh ? [] : chunks(p.zh, 'zh');
  list.push(...(mode === 'zhen' ? [...zh, ...en] : [...en, ...zh]));
  const r = state.resume;
  state.resume = null;
  const from = r && r.story === state.story && r.page === state.page && r.mode === mode ? r.at : 0;
  speakChunks(list, from, token);
}

// Chinese is spoken with polyphone fixes (say.js); English as written.
function sayText(c) {
  return c.lang === 'zh' ? sayZh(c.src, c.start, c.text) : c.text;
}

function speakChunks(list, i, token) {
  if (token !== state.token) return;
  if (i >= list.length) return pageDone(token);
  state.at = i;
  const c = list[i];
  const zh = c.lang === 'zh';
  // Chinese voices sound sleepy at the English rate, so nudge them up a little.
  const rate = +$('rate').value * (zh ? 1.15 : 1);
  // Characters speak a little higher and livelier than the calm narrator.
  const u = c.quoted ? makeUtterance(sayText(c), rate * 1.05, 1.2, c.lang) : makeUtterance(sayText(c), rate, 0.95, c.lang);
  clearHighlight();
  // 整句 mode lights the whole sentence being read: its start and end are exact, so it never
  // drifts on voices whose word positions are off (as on some phones).
  const byWord = $('hl').value !== 'sentence';
  if (!byWord) highlightSentence(c);
  else if (zh) highlightZh(c.start, 1, 0);
  else highlight(c.start);
  dlog(`▶ ${c.lang} ${u.voice ? u.voice.name : '(default)'} rate ${rate.toFixed(2)} 「${c.text.slice(0, 24)}」`);
  const t0 = performance.now();
  // Many voices (Edge online voices, Google voices) never report word boundaries, so the
  // highlight moves on an estimated schedule until the voice reports real positions.
  // The schedule starts when the voice actually starts talking, not when it is asked to.
  let timers = [];
  const steps = [];
  let reported = false;
  let started = 0;
  // iPhone voices report positions in bursts (several words within a few ms, then nothing for
  // half a second), so reported words wait in a queue and are shown one after another, each
  // held for about as long as it takes to say; a report that comes later than that is shown
  // right away.
  const queue = [];
  let shownUntil = 0;
  let pumpTimer = null;
  let lastReport = -1e9;
  let catchUp = false;
  const hanCount = (s) => [...s].filter((ch) => /\p{Script=Han}/u.test(ch)).length;
  const wordTime = (w) => zh
    ? hanCount(w.text) * pace.zhChar / rate
    : (90 + 62 * w.text.replace(/[^A-Za-z]/g, '').length) * pace.en / rate;
  const pump = () => {
    pumpTimer = null;
    if (token !== state.token || !queue.length) return;
    const now = performance.now();
    if (now < shownUntil) { pumpTimer = setTimeout(pump, shownUntil - now); return; }
    const w = queue.shift();
    if (zh) stepZh(c, w.i, w.len, rate, token, steps);
    else highlight(c.start + w.i);
    // Slightly shorter than the estimate, so the highlight never lags behind the voice; when
    // catching up on a backlog, move on quickly.
    shownUntil = now + (catchUp ? 120 : wordTime(w) * 0.85);
    if (!queue.length) catchUp = false;
    if (queue.length) pumpTimer = setTimeout(pump, shownUntil - now);
  };
  const startEstimate = () => {
    if (started || token !== state.token) return;
    started = performance.now();
    if (!reported && byWord) timers = estimateHighlight(c, rate, token);
  };
  u.onstart = () => { dlog(`  start +${Math.round(performance.now() - t0)}ms`); startEstimate(); };
  const noStartEvent = setTimeout(startEstimate, 600);
  u.onboundary = (e) => {
    dlog(`  +${Math.round(performance.now() - t0)}ms ${e.name} ${e.charIndex}/${e.charLength ?? '-'} 「${c.text.substr(e.charIndex, e.charLength || 2)}」`);
    if (token !== state.token || e.name === 'sentence') return;
    if (!byWord) { if (!reported) { reported = true; markPrecise($(zh ? 'zh-voice' : 'voice').value); } return; }
    const now = performance.now();
    if (!started) started = now;
    if (!reported) {
      reported = true;
      timers.forEach(clearTimeout);
      markPrecise($(zh ? 'zh-voice' : 'voice').value);
    }
    const len = e.charLength || (zh ? 1 : (c.text.slice(e.charIndex).match(/^\S+/) || [''])[0].length);
    const text = c.text.substr(e.charIndex, len);
    // Some voices report punctuation (「，」「。」) as words; there is nothing to light up.
    if (!/[\p{Script=Han}A-Za-z0-9]/u.test(text)) return;
    // A report that comes on its own is shown at once (voices with good timing stay exact);
    // only reports arriving in the same burst are spread out.
    const inBurst = now - lastReport < 80;
    lastReport = now;
    // If words from the last burst are still waiting, the voice is already past them: show them
    // quickly instead of skipping, then this one.
    if (!inBurst) {
      catchUp = queue.length > 0;
      shownUntil = 0;
      clearTimeout(pumpTimer);
      pumpTimer = null;
    }
    queue.push({ i: e.charIndex, len, text });
    if (!pumpTimer) pump();
  };
  let finished = false;
  const finish = (failed) => {
    if (finished) return;
    finished = true;
    clearTimeout(noStartEvent);
    clearTimeout(pumpTimer);
    timers.forEach(clearTimeout);
    steps.forEach(clearTimeout);
    if (token !== state.token) return;
    // With word reports, learn this voice's speed from how long the whole sentence took (the
    // report times themselves are too bunched up on phones to measure from).
    if (reported && started && !failed && byWord) {
      const took = performance.now() - started;
      if (zh) {
        const units = hanCount(c.text) + 0.9 * (c.text.match(/[，、；：]/g) || []).length;
        if (units >= 4) pace.zhChar = clamp(0.6 * pace.zhChar + 0.4 * (took * rate / units), 90, 420);
      } else {
        const est = schedule(c, rate).total;
        if (est > 300) pace.en = clamp(pace.en * (0.6 + 0.4 * (took / est)), 0.4, 3);
      }
      savePace();
    }
    // Without word reports, compare how long the sentence really took with the estimate and
    // adjust, so the estimated highlight keeps in step with this voice from now on.
    if (!reported && started && !failed) {
      const long = zh ? [...c.text].length >= 6 : [...c.text.matchAll(/\S+/g)].length >= 3;
      if (long) markEstimated($(zh ? 'zh-voice' : 'voice').value);
      const est = schedule(c, rate).total;
      if (est > 300) {
        pace[c.lang] = clamp(pace[c.lang] * ((performance.now() - started) / est), 0.4, 3);
        savePace();
      }
    }
    const next = list[i + 1];
    // Breathe after a narrated sentence; flow quickly from a quote into "said Owl."
    // A longer pause before switching from English to Chinese.
    const pause = next && next.lang !== c.lang ? 800 : !c.quoted && SPLIT[c.lang].end.test(c.text) ? 450 : 180;
    setTimeout(() => speakChunks(list, i + 1, token), pause);
  };
  u.onend = () => { dlog(`  end +${Math.round(performance.now() - t0)}ms`); finish(false); };
  // Online voices sometimes fail mid-story (network); carry on with the next sentence.
  u.onerror = (e) => { dlog(`  error ${e && e.error}`); finish(true); };
  // Chrome can garbage-collect an utterance that nothing refers to while it is speaking, and
  // then its events (word positions, end) never arrive.
  state.utterance = u;
  synth.speak(u);
}

// Reading speed learned while playing: pace.en / pace.zh scale the estimated schedule for voices
// that don't report positions (>1 means the voice is slower than estimated); pace.zhChar is the
// time per Chinese character at rate 1, learned from voices that report whole words.
const pace = { en: 1, zh: 1, zhChar: 185 };

function clamp(x, lo, hi) {
  return Math.min(hi, Math.max(lo, x));
}

// The learned speed is remembered per pair of voices, so the next story starts in step.
function paceKey() {
  return `pace:${$('voice').value}|${$('zh-voice').value}`;
}

function savePace() {
  save(paceKey(), JSON.stringify(pace));
}

function loadPace() {
  Object.assign(pace, { en: 1, zh: 1, zhChar: 185 });
  Object.assign(pace, loadJson(paceKey(), (v) => entries(v, (x) => Number.isFinite(x) && x > 0)));
}

// Estimated start time of each word (English) or character (Chinese) in a sentence, in ms.
function schedule(c, rate) {
  const k = pace[c.lang] / rate;
  const steps = [];
  let t = 0;
  if (c.lang === 'zh') {
    [...c.text].forEach((ch, i) => {
      if (/\p{Script=Han}/u.test(ch)) { steps.push([t, i]); t += 240 * k; }
      else if (/[，、；：]/.test(ch)) t += 220 * k;
    });
  } else {
    for (const m of c.text.matchAll(/\S+/g)) {
      steps.push([t, m.index]);
      t += (90 + 62 * m[0].replace(/[^A-Za-z]/g, '').length) * k;
      if (/[,;:]["]?$/.test(m[0])) t += 220 * k;
    }
  }
  return { steps, total: t };
}

function estimateHighlight(c, rate, token) {
  return schedule(c, rate).steps.map(([at, i]) => setTimeout(() => {
    if (token !== state.token) return;
    if (c.lang === 'zh') highlightZh(c.start + i, 1, 0);
    else highlight(c.start + i);
  }, at));
}

function pageDone(token) {
  clearHighlight();
  const story = state.story;
  const before = stickerState(story);
  markHeard(story, state.page, state.playMode);
  renderDots();
  const gained = stickerState(story).level > before.level;
  const last = state.page === story.pages.length - 1;
  if (last) {
    state.playing = false;
    setPlayIcon();
    setTimeout(() => {
      if (token !== state.token) return;
      $('end-sticker').innerHTML = `${stickerPic(story, true)}<p class="${gained ? 'stk-new' : ''}">${stickerNews(story, before)}</p>`;
      save('last', 'null'); // finished: nothing to continue
      recent = [story.id, ...recent.filter((id) => id !== story.id)].slice(0, 5);
      save('recent', JSON.stringify(recent));
      const place = ROOMS.find((r) => r.story === story.id);
      $('end-find').hidden = !place || !stickerState(story).level;
      $('end-find').textContent = `🔍 去〈${story.zhTitle}〉裡找找看`;
      $('the-end').hidden = false;
      fitStickers($('end-sticker'));
    }, 800);
    return;
  }
  // Finishing the last page still missing (heard out of order) earns the sticker mid-story.
  if (gained) showStickerPop(story, before);
  if ($('auto').checked) {
    // A short pause between pages feels calmer at bedtime.
    setTimeout(() => {
      if (token !== state.token) return;
      state.page++;
      renderPage();
      play();
    }, 1500);
  } else {
    state.playing = false;
    setPlayIcon();
  }
}

// The pause button remembers which sentence was being read, so ▶ goes on from there.
function pause() {
  state.resume = { story: state.story, page: state.page, mode: state.playMode, at: state.at };
  stop();
}

function stop() {
  state.token++;
  state.playing = false;
  if (synth) synth.cancel();
  clearHighlight();
  setPlayIcon();
}

function setPlayIcon() {
  $('play').classList.toggle('playing', state.playing);
  $('play').setAttribute('aria-label', state.playing ? '暫停' : '朗讀');
}

function sayWord(word, span = null) {
  if (!synth) return;
  stop();
  if (span) span.classList.add('on');
  const u = makeUtterance(word, 0.6);
  const token = state.token;
  u.onend = () => { if (token === state.token && span) span.classList.remove('on'); };
  synth.speak(u);
}

// KK and meaning of a word; a story can give a word its own meaning (`senses`, e.g. ball = 舞會).
function wordInfo(w, story = state.story) {
  const [kk, zh] = DICT[w] || [];
  return [kk, story?.senses?.[w] || zh];
}
function showWord(span) {
  const word = span.textContent.replace(/[^A-Za-z']/g, '').replace(/^'+|'+$/g, '');
  if (!word) return;
  const [kk, zh] = wordInfo(word.toLowerCase());
  $('wc-word').textContent = word;
  $('wc-kk').textContent = kk ? `[${kk}]` : '';
  $('wc-zh').innerHTML = zhHtml(zh || '');
  $('wc-zh').classList.toggle('bpmf', $('bpmf').checked);
  $('word-card').hidden = false;
  $('hint').hidden = true;
  state.word = { word, span };
  sayWord(word, span);
}

function hideWord() {
  $('word-card').hidden = true;
  // There are no English words to tap in Chinese-only mode.
  $('hint').hidden = $('lang').value === 'zh';
  state.word = null;
}

// Voices that have reported word positions get a ✓: with them the highlight follows the voice
// exactly. Voices that read a whole sentence without reporting any (Chrome's Google voices)
// are marked as estimated, and a tip suggests switching.
function voiceSet(key) {
  try { return new Set(JSON.parse(load(key, '[]'))); } catch { return new Set(); }
}

function markVoice(key, name) {
  const set = voiceSet(key);
  if (!name || set.has(name)) return;
  set.add(name);
  save(key, JSON.stringify([...set]));
  fillVoices('voice', state.voices, 'voice');
  fillVoices('zh-voice', state.zhVoices, 'zhVoice');
}

const markPrecise = (name) => markVoice('precise', name);

function markEstimated(name) {
  if (voiceSet('precise').has(name)) return;
  markVoice('estimated', name);
  showSyncTip();
}

function showSyncTip() {
  if (load('syncTipClosed', '') === '1') return;
  $('sync-tip').hidden = false;
}

// Voices are told apart by voiceURI: on iPad the same voice can be installed twice (standard
// and enhanced) under the same name.
const voiceId = (v) => v.voiceURI || v.name;

function inSet(set, v) {
  return set.has(voiceId(v)) || set.has(v.name);
}

function voiceLabel(v) {
  const quality = /premium/i.test(v.voiceURI) ? '（高品質）' : /enhanced/i.test(v.voiceURI) ? '（加強版）'
    : /compact/i.test(v.voiceURI) ? '（標準）' : '';
  return v.name.replace(/^Microsoft /, '') + quality;
}

function fillVoices(select, voices, key) {
  const saved = $(select).value || load(key, '');
  const precise = voiceSet('precise');
  const estimated = voiceSet('estimated');
  const mark = (v) => inSet(precise, v) ? ' ✓' : inSet(estimated, v) ? '（跟讀較不準）' : '';
  // If two voices would still read the same, add their language to tell them apart.
  const count = {};
  voices.forEach((v) => (count[voiceLabel(v)] = (count[voiceLabel(v)] || 0) + 1));
  $(select).innerHTML = voices
    .map((v) => `<option value="${escapeHtml(voiceId(v))}">${escapeHtml(voiceLabel(v))}${count[voiceLabel(v)] > 1 ? ` · ${escapeHtml(v.lang)}` : ''}${mark(v)}</option>`)
    .join('');
  // Older versions saved the voice name; match either.
  const match = voices.find((v) => voiceId(v) === saved) || voices.find((v) => v.name === saved);
  if (match) $(select).value = voiceId(match);
}

function loadVoices() {
  if (!synth) return;
  const all = synth.getVoices();
  const lang = (v) => v.lang.replace('_', '-');
  // iOS/macOS ship joke voices (Bubbles, Zarvox...) and old robotic ones; hide them.
  const novelty = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|grandma|grandpa|rocko|shelley|sandy|flo\b|eddy|reed/i;
  const natural = (v) => (/premium|enhanced|natural|neural|online/i.test(v.name + v.voiceURI) ? 6 : 0);
  // Prefer voices that report word positions (so the highlight is exact): ones already seen
  // doing it, and local voices. Chrome's Google voices never report them, so they go last.
  const precise = voiceSet('precise');
  const estimated = voiceSet('estimated');
  const sync = (v) => (inSet(precise, v) ? 10 : 0) + (inSet(estimated, v) ? -10 : 0) +
    (v.localService ? 4 : 0) + (/^Google/i.test(v.name) ? -12 : 0);
  // Then the more natural-sounding voices.
  const score = (v) => sync(v) + natural(v) +
    (/ava|zoe|samantha|aria|jenny|emma/i.test(v.name) ? 3 : 0) +
    (/en-US/i.test(lang(v)) ? 2 : 0);
  const unique = (list) => list.filter((v, i) => list.findIndex((x) => voiceId(x) === voiceId(v)) === i);
  state.voices = unique(all.filter((v) => lang(v).startsWith('en') && !novelty.test(v.name))).sort((a, b) => score(b) - score(a));
  // Taiwan Mandarin first; mainland voices only as a fallback.
  const zhScore = (v) => sync(v) + natural(v) +
    (/meijia|美佳|hsiaochen|曉臻|hsiaoyu|曉雨|yunjhe|雲哲|hanhan|yating/i.test(v.name) ? 3 : 0) +
    (/zh-TW|zh-Hant/i.test(lang(v)) ? 8 : 0);
  state.zhVoices = unique(all.filter((v) => /^(zh|cmn)/i.test(lang(v)) && !/HK|yue/i.test(lang(v)))).sort((a, b) => zhScore(b) - zhScore(a));
  fillVoices('voice', state.voices, 'voice');
  fillVoices('zh-voice', state.zhVoices, 'zhVoice');
  loadPace();
}

// ---------- Wiring ----------
$('play').onclick = () => (state.playing ? pause() : play());
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
$('home').onclick = () => (location.hash = '');
$('back-shelf').onclick = () => (location.hash = '');
$('end-book').onclick = () => (location.hash = '#stickers');
$('again').onclick = () => {
  $('the-end').hidden = true;
  state.page = 0;
  renderPage();
  play();
};
$('all-btn').onclick = () => {
  stop();
  $('all-list').innerHTML = state.story.pages.map((p, i) => `
    <li><button class="all-item${i === state.page ? ' current' : ''}" data-i="${i}">
      <span class="all-no">${i + 1}</span>
      <span class="all-en">${escapeHtml(p.en)}</span>
      <span class="all-zh${$('bpmf').checked ? ' bpmf' : ''}">${zhHtml(p.zh || '')}</span>
    </button></li>`).join('');
  $('all').hidden = false;
  $('all-list').querySelector('.current')?.scrollIntoView({ block: 'nearest' });
};
$('all-list').onclick = (e) => {
  const b = e.target.closest('.all-item');
  if (!b) return;
  state.page = +b.dataset.i;
  renderPage();
  $('all').hidden = true;
};
$('all-close').onclick = () => ($('all').hidden = true);
$('all').onclick = (e) => { if (e.target === $('all')) $('all').hidden = true; };
$('settings-btn').onclick =() => ($('settings').hidden = !$('settings').hidden);
$('en').onclick = (e) => {
  const w = e.target.closest('.w');
  if (!w) return;
  // Catching a treasure while the story is being read keeps the reading going.
  if (w.classList.contains('treasure')) {
    collect(w);
    if (state.playing) return;
  }
  showWord(w);
};
$('wc-say').onclick = () => state.word && sayWord(state.word.word, state.word.span);
$('wc-close').onclick = hideWord;
$('sync-change').onclick = () => {
  stop();
  $('sync-tip').hidden = true;
  $('settings').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  $($('lang').value === 'zh' ? 'zh-voice' : 'voice').focus();
};
$('sync-close').onclick = () => {
  $('sync-tip').hidden = true;
  save('syncTipClosed', '1');
};

// One place switches night mode: html.night, both controls (shelf button + settings checkbox).
function applyNight(on) {
  document.documentElement.classList.toggle('night', on);
  $('night').checked = on;
  $('night-btn').setAttribute('aria-pressed', on ? 'true' : 'false');
  $('night-btn').classList.toggle('on', on);
}
$('night-btn').onclick = () => {
  const on = !$('night').checked;
  save('night', on ? '1' : '0');
  applyNight(on);
};
for (const id of ['rate', 'auto', 'lang', 'bpmf', 'hl', 'night']) {
  const el = $(id);
  const saved = load(id, null);
  if (el.type === 'checkbox') {
    if (saved !== null) el.checked = saved === '1';
  } else if ([...el.options].some((o) => o.value === saved)) {
    // Ignore values saved from an older set of options.
    el.value = saved;
  }
  el.onchange = () => {
    save(id, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value);
    if (id === 'night') applyNight(el.checked);
    if (['lang', 'bpmf'].includes(id) && state.story) {
      stop();
      renderPage();
    }
  };
}
applyNight($('night').checked);
$('settings-sheet').onclick = () => { $('settings').hidden = true; stop(); storySheet(); };
$('voice').onchange = () => { save('voice', $('voice').value); loadPace(); };
$('zh-voice').onchange = () => { save('zhVoice', $('zh-voice').value); loadPace(); };

document.addEventListener('keydown', (e) => {
  if ($('reader').hidden || e.target.tagName === 'SELECT') return;
  const overlays = ['warm', 'review', 'all', 'the-end', 'stk-pop', 'match', 'spell', 'listen', 'home-task', 'sheet', 'level-pop'];
  if (overlays.some((id) => !$(id).hidden)) return;
  if (e.key === 'ArrowRight') go(1);
  else if (e.key === 'ArrowLeft') go(-1);
  else if (e.key === ' ') { e.preventDefault(); state.playing ? pause() : play(); }
});

let touchX = null;
$('art').addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
$('art').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  // In 3D a sideways drag turns the scene; pages turn with the buttons.
  if ($('art').classList.contains('is3d')) { touchX = null; return; }
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  touchX = null;
});

if (synth) {
  loadVoices();
  synth.onvoiceschanged = loadVoices;
}
// ---------- Memory match game (word chest) ----------
// Flip two cards at a time to match each learned English word with its Chinese meaning.
const MATCH_PAIRS = 6;
const match = { cards: [], open: [], pairs: 0, flips: 0, busy: false, round: 0 };

function openMatch() {
  const words = chestWords();
  const mainOf = (w) => meaningText(w, storyOf(learned[w].story));
  // Prefer words that are not learned yet, then fill up with random others; no two with the same meaning.
  const pick = [];
  for (const w of [...shuffle(words.filter((x) => learned[x].stage < REVIEW_GAPS.length)), ...shuffle(words)]) {
    if (pick.length >= MATCH_PAIRS) break;
    if (!pick.includes(w) && mainOf(w) && !pick.some((p) => mainOf(p) === mainOf(w))) pick.push(w);
  }
  // Chinese cards always show 注音 (young readers) and the word's icon when there is one.
  match.cards = shuffle(pick.flatMap((w) => {
    const story = storyOf(learned[w].story);
    const full = wordInfo(w, story)[1] || '';
    return [{ w, side: 'en' }, { w, side: 'zh', zh: mainOf(w), html: zhHtml(mainOf(w), full), icon: homeOf(w)?.icon || '' }];
  }));
  match.open = [];
  match.pairs = pick.length;
  match.flips = 0;
  match.busy = false;
  match.round++;
  match.gift = '';
  $('match').hidden = false;
  renderMatch();
}

function renderMatch() {
  const done = match.cards.filter((c) => c.done).length / 2;
  $('match-step').textContent = `配對 ${done} / ${match.pairs}`;
  if (done === match.pairs) {
    $('match-body').innerHTML = `
      <div class="warm-done">🃏</div>
      <h2 class="warm-title">全部配對成功！</h2>
      <p class="warm-sub">一共翻了 ${match.flips} 次。${match.flips <= match.pairs + 2 ? '記性超好！' : '越玩會越快喔！'}</p>
      ${match.gift}
      <div class="warm-actions"><button class="pill" data-again>再玩一次</button><button class="pill" data-close>好</button></div>`;
    fitStickers($('match-body'));
    return;
  }
  $('match-body').innerHTML = `<p class="warm-sub">翻開兩張牌，找出英文和中文意思一樣的一對。</p>
    <div class="match-grid">${match.cards.map((c, i) => {
      const up = c.done || match.open.includes(i);
      const face = c.side === 'en' ? `<span class="mc-en">${c.w}</span>` : `${c.icon ? `<span class="mc-icon">${c.icon}</span>` : ''}<span class="mc-zh bpmf">${c.html}</span>`;
      return `<button class="mcard${up ? ' up' : ''}${c.done ? ' done' : ''}${i === match.fresh ? ' fresh' : ''}" data-i="${i}" aria-label="${up ? (c.side === 'en' ? c.w : escapeHtml(c.zh)) : '蓋著的牌'}">${up ? face : '<span class="mc-back">★</span>'}</button>`;
    }).join('')}</div>`;
  // Only the card just turned over flips; the others (and the matched ones) stay still.
  match.fresh = -1;
}

function closeMatch() {
  $('match').hidden = true;
  stop();
  if (!$('games').hidden) renderGames();
}

$('match-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if ('close' in b.dataset) return closeMatch();
  if ('again' in b.dataset) return openMatch();
  const i = Number(b.dataset.i);
  const card = match.cards[i];
  if (match.busy || !card || card.done || match.open.includes(i)) return;
  match.open.push(i);
  match.fresh = i;
  sayWord(card.w);
  renderMatch();
  if (match.open.length < 2) return;
  match.flips++;
  const [a, c] = match.open.map((k) => match.cards[k]);
  if (a.w === c.w) {
    a.done = c.done = true;
    match.open = [];
    tone(784, 0, 0.25, 0.12);
    const all = match.cards.every((x) => x.done);
    if (all) match.gift = giveGift('match');
    setTimeout(() => { if (!$('match').hidden) { renderMatch(); if (all) fanfare(); } }, all ? 700 : 0);
    if (!all) {
      match.fresh = i;
      renderMatch();
    }
  } else {
    match.busy = true;
    const round = match.round;
    setTimeout(() => {
      if (round !== match.round) return; // a new game started meanwhile
      match.open = [];
      match.busy = false;
      if (!$('match').hidden) renderMatch();
    }, 1100);
  }
};
$('match-close').onclick = closeMatch;
$('match-btn').onclick = openMatch;

// ---------- Spelling game (word chest) ----------
// Hear a word, see its meaning (注音 + icon), and tap the letter tiles in order to spell it.
const SPELL_ROUNDS = 5;
const spell = { list: [], i: 0, right: 0, filled: [], tiles: [], missed: false, busy: false };
const spellable = (w) => /^[a-z]{3,8}$/.test(w);

function openSpell() {
  const words = chestWords().filter(spellable);
  // Words already learned (⭐) first, then the rest.
  const done = (w) => learned[w].stage >= REVIEW_GAPS.length;
  spell.list = [...shuffle(words.filter(done)), ...shuffle(words.filter((w) => !done(w)))].slice(0, SPELL_ROUNDS);
  spell.i = 0;
  spell.right = 0;
  spell.gift = '';
  $('spell').hidden = false;
  startSpellWord();
}

function startSpellWord() {
  const w = spell.list[spell.i];
  spell.filled = [];
  spell.missed = false;
  spell.busy = false;
  if (w) {
    let order = shuffle([...w].map((ch, k) => ({ ch, k })));
    if (order.map((t) => t.ch).join('') === w) order = [...order.slice(1), order[0]];
    spell.tiles = order.map((t) => ({ ch: t.ch, used: false }));
  }
  renderSpell();
  if (w) sayWord(w);
}

function renderSpell(feedback = '') {
  const w = spell.list[spell.i];
  $('spell-step').textContent = w ? '拼字 ' + (spell.i + 1) + ' / ' + spell.list.length : '';
  if (!w) {
    const all = spell.right === spell.list.length;
    $('spell-body').innerHTML = '<div class="warm-done">🔤</div><h2 class="warm-title">拼字完成！</h2>' +
      '<p class="warm-sub">一次就拼對 ' + spell.right + ' / ' + spell.list.length + ' 個字。' + (all ? '全部拼對，好厲害！' : '多練幾次會越來越熟喔！') + '</p>' +
      spell.gift + '<div class="warm-actions"><button class="pill" data-again>再玩一次</button><button class="pill" data-close>好</button></div>';
    fitStickers($('spell-body'));
    return;
  }
  const story = storyOf(learned[w].story);
  const full = wordInfo(w, story)[1] || '';
  const icon = homeOf(w)?.icon;
  const slots = [...w].map((_, k) => {
    const t = spell.filled[k];
    return '<button class="spell-slot' + (t !== undefined ? ' on' : '') + '" data-slot="' + k + '">' + (t !== undefined ? spell.tiles[t].ch : '') + '</button>';
  }).join('');
  const tiles = spell.tiles.map((t, k) => '<button class="spell-tile" data-tile="' + k + '"' + (t.used ? ' disabled' : '') + '>' + t.ch + '</button>').join('');
  $('spell-body').innerHTML =
    (icon ? '<div class="spell-icon">' + icon + '</div>' : '<div class="review-pic">' + stickerSvg(story) + '</div>') +
    '<div class="spell-zh bpmf">' + zhHtml(meaningText(w, story), full) + '</div>' +
    '<button class="warm-say" data-say="' + w + '" aria-label="再聽一次">' + speakerIcon + '</button>' +
    '<div class="spell-slots">' + slots + '</div>' +
    '<div class="spell-tiles">' + tiles + '</div>' +
    '<p class="warm-feedback spell-feedback">' + feedback + '</p>' +
    '<div class="warm-actions"><button class="pill" data-hint>💡 提示</button></div>';
  fitStickers($('spell-body'));
}

// Index of the first wrong letter (or how many are filled when all are right so far).
function spellRightSoFar(w) {
  let k = 0;
  while (k < spell.filled.length && spell.tiles[spell.filled[k]].ch === w[k]) k++;
  return k;
}
function spellKeep(k) {
  for (const t of spell.filled.slice(k)) spell.tiles[t].used = false;
  spell.filled = spell.filled.slice(0, k);
}

function checkSpell() {
  const w = spell.list[spell.i];
  if (spell.filled.length < w.length) return;
  const box = () => $('spell-body').querySelector('.spell-slots');
  spell.busy = true;
  if (spellRightSoFar(w) === w.length) {
    if (!spell.missed) spell.right++;
    renderSpell(spell.missed ? '拼對了！' : '一次就拼對！🎉');
    box().classList.add('right');
    sayWord(w);
    setTimeout(() => {
      if ($('spell').hidden || spell.list[spell.i] !== w) return;
      spell.i++;
      if (spell.i === spell.list.length) {
        spell.gift = giveGift('spell');
        fanfare();
      }
      startSpellWord();
    }, 1500);
  } else {
    spell.missed = true;
    box().classList.add('wrong');
    $('spell-body').querySelector('.spell-feedback').textContent = '差一點點！再試一次';
    setTimeout(() => {
      if ($('spell').hidden || spell.list[spell.i] !== w) return;
      // Keep the letters that are already right, give back the rest.
      spellKeep(spellRightSoFar(w));
      spell.busy = false;
      renderSpell('差一點點！再試一次');
    }, 900);
  }
}

function closeSpell() {
  $('spell').hidden = true;
  stop();
  if (!$('games').hidden) renderGames();
}

$('spell-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.say) return sayWord(b.dataset.say);
  if ('close' in b.dataset) return closeSpell();
  if ('again' in b.dataset) return openSpell();
  const w = spell.list[spell.i];
  if (!w || spell.busy) return;
  if (b.dataset.tile !== undefined) {
    const k = Number(b.dataset.tile);
    if (spell.tiles[k].used || spell.filled.length >= w.length) return;
    spell.tiles[k].used = true;
    spell.filled.push(k);
    tone(660, 0, 0.08, 0.08);
    renderSpell();
    checkSpell();
  } else if (b.dataset.slot !== undefined) {
    // Tap a filled box to take that letter (and the ones after it) back.
    const k = Number(b.dataset.slot);
    if (k >= spell.filled.length) return;
    spellKeep(k);
    renderSpell();
  } else if ('hint' in b.dataset) {
    // Keep the right letters so far, then put in the next right letter.
    spell.missed = true;
    const k = spellRightSoFar(w);
    spellKeep(k);
    const t = spell.tiles.findIndex((x) => !x.used && x.ch === w[k]);
    spell.tiles[t].used = true;
    spell.filled.push(t);
    renderSpell();
    checkSpell();
  }
};
$('spell-close').onclick = closeSpell;
$('spell-btn').onclick = openSpell;

// ---------- Listen and pick the word (word chest) ----------
// Hear a word and pick its spelling from three English cards (reading practice; the warm-up
// already does sound → meaning). A right pick shows KK, the meaning with 注音 and reads the
// story sentence. A wrong card just dims, with no penalty. Practice only: `learned` is not changed.
const LISTEN_ROUNDS = 5;
const listen = { list: [], i: 0, right: 0, picked: [], solved: false, gift: '' };

function openListen() {
  const words = chestWords();
  if (words.length < 3) return;
  const mainOf = (w) => meaningText(w, storyOf(learned[w].story));
  // Words without ⭐ first, then the rest.
  const notYet = (w) => learned[w].stage < REVIEW_GAPS.length;
  const order = [...shuffle(words.filter(notYet)), ...shuffle(words.filter((w) => !notYet(w)))];
  listen.list = order.slice(0, LISTEN_ROUNDS).map((w) => {
    // Two other words that do not mean the same; a tiny chest falls back to any others.
    const others = shuffle(words.filter((x) => x !== w));
    const pick = others.filter((x) => mainOf(x) !== mainOf(w)).slice(0, 2);
    for (const x of others) if (pick.length < 2 && !pick.includes(x)) pick.push(x);
    return { w, options: shuffle([w, ...pick]), missed: false };
  });
  listen.i = 0;
  listen.right = 0;
  listen.gift = '';
  $('listen').hidden = false;
  startListenWord();
}

function startListenWord() {
  listen.picked = [];
  listen.solved = false;
  renderListen();
  const q = listen.list[listen.i];
  if (q) sayWord(q.w);
}

const listenExample = (w) => {
  const story = storyOf(learned[w].story);
  return story.pages ? exampleOf(story, w) : '';
};

// The word, then the story sentence it comes from.
function sayWordAndLine(w, line) {
  if (!synth) return;
  stop();
  synth.speak(makeUtterance(w, 0.6));
  if (line) synth.speak(makeUtterance(line, Number($('rate').value)));
}

function renderListen(feedback = '') {
  const q = listen.list[listen.i];
  $('listen-step').textContent = q ? `聽音選字 ${listen.i + 1} / ${listen.list.length}` : '';
  const body = $('listen-body');
  if (!q) {
    const n = listen.right;
    const all = n === listen.list.length;
    body.innerHTML = `
      <div class="warm-done">${all ? '🏆' : '👂'}</div>
      <h2 class="warm-title">聽音選字完成！</h2>
      <p class="warm-sub">第一次就選對 ${n} / ${listen.list.length} 個字。${all ? '耳朵好靈，好厲害！' : '多聽幾次會越來越熟喔！'}</p>
      ${listen.gift}
      <div class="warm-actions"><button class="pill" data-again>再玩一次</button><button class="pill" data-close>好</button></div>`;
    fitStickers(body);
    return;
  }
  const cards = q.options.map((o) => {
    const cls = listen.solved && o === q.w ? ' right' : listen.picked.includes(o) ? ' wrong' : listen.solved ? ' off' : '';
    const off = listen.solved || listen.picked.includes(o);
    return `<button class="listen-opt${cls}" data-opt="${o}"${off ? ' disabled' : ''}>${o}</button>`;
  }).join('');
  let reveal = '';
  if (listen.solved) {
    const story = storyOf(learned[q.w].story);
    const [kk, full = ''] = wordInfo(q.w, story);
    const icon = homeOf(q.w)?.icon;
    const ex = listenExample(q.w);
    reveal = `<div class="listen-reveal">
        <div class="listen-kk">${kk ? `[${kk}]` : ''}</div>
        <div class="listen-zh">${icon ? `<span class="listen-icon">${icon}</span>` : ''}<span class="bpmf">${zhHtml(meaningText(q.w, story), full)}</span></div>
        ${ex ? `<button class="warm-ex" data-line="${escapeHtml(ex)}">
          <span class="warm-ex-label">${speakerIcon}〈${escapeHtml(story.zhTitle)}〉裡的句子</span>
          <span>${escapeHtml(ex).replace(wordRe(q.w), (m) => `<b>${m}</b>`)}</span>
        </button>` : ''}
      </div>
      <div class="warm-actions"><button class="pill" data-next>${listen.i + 1 === listen.list.length ? '完成' : '下一題'}</button></div>`;
  }
  body.innerHTML = `
    <h2 class="warm-title">${listen.solved ? (q.missed ? '找到了！' : '一次就選對！🎉') : '聽聽看，是哪一個字？'}</h2>
    <button class="warm-say big" data-say="${q.w}" aria-label="再聽一次">${speakerIcon}</button>
    <div class="listen-opts">${cards}</div>
    <p class="warm-feedback listen-feedback">${feedback}</p>
    ${reveal}`;
}

function closeListen() {
  $('listen').hidden = true;
  stop();
  if (!$('games').hidden) renderGames();
}

$('listen-body').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.say) return sayWord(b.dataset.say);
  if (b.dataset.line) return sayLine(b.dataset.line);
  if ('close' in b.dataset) return closeListen();
  if ('again' in b.dataset) return openListen();
  const q = listen.list[listen.i];
  if (!q) return;
  if ('next' in b.dataset) {
    listen.i++;
    if (listen.i === listen.list.length) {
      listen.gift = giveGift('listen');
      fanfare();
    }
    return startListenWord();
  }
  if (!b.dataset.opt || listen.solved) return;
  const o = b.dataset.opt;
  if (o === q.w) {
    listen.solved = true;
    if (!q.missed) listen.right++;
    tone(784, 0, 0.25, 0.12);
    renderListen();
    sayWordAndLine(q.w, listenExample(q.w));
  } else {
    q.missed = true;
    listen.picked.push(o);
    renderListen('再聽一次看看 👂');
    sayWord(q.w);
  }
};
$('listen-close').onclick = closeListen;
$('listen-btn').onclick = openListen;

// ---------- Game area and little story pictures ----------
// 找找看, 對對碰, 拼字 and 聽音選字 live in one place. Each game, the first time it is finished each day,
// gives a surprise: a little picture from a story (MINIS in minis.js), kept in a collection.
const GAMES = ['find', 'match', 'spell', 'listen'];
let minis = loadJson('minis', texts);
let gifts = loadJson('gifts', (v) => (isObj(v) && Array.isArray(v.games) ? { ...v, games: texts(v.games) } : {}));
const giftsToday = () => (gifts.date === today() ? gifts.games : []);
const miniStory = (m) => available().find((s) => s.id === m.story);
const miniSvg = (m) => `<svg class="stk-art" data-fit="mini-${m.id}" viewBox="-150 -200 300 300" aria-hidden="true"><g>${m.art()}</g></svg>`;

// Returns the surprise for the finish screen ('' if this game already gave one today).
function giveGift(gameId) {
  if (giftsToday().includes(gameId)) return '';
  gifts = { date: today(), games: [...giftsToday(), gameId] };
  save('gifts', JSON.stringify(gifts));
  const left = MINIS.filter((m) => !minis.includes(m.id) && miniStory(m));
  if (!left.length) return '<p class="home-badge">🎁 所有小插圖都收集完了，好厲害！</p>';
  // Pictures from stories she has already heard come first.
  const heardOnes = left.filter((m) => stickerState(miniStory(m)).level);
  const pool = heardOnes.length ? heardOnes : left;
  const m = pool[Math.floor(Math.random() * pool.length)];
  minis.push(m.id);
  save('minis', JSON.stringify(minis));
  return `<div class="gift">
      <div class="gift-title">🎁 今天的小驚喜！</div>
      <div class="stk-pic full big pop">${miniSvg(m)}</div>
      <p class="warm-sub">得到〈${miniStory(m).zhTitle}〉的小插圖：<b>${m.name}</b></p>
    </div>`;
}

function updateGamesBtn() {
  const left = GAMES.filter((g) => !giftsToday().includes(g)).length;
  $('games-btn').classList.toggle('hot', left > 0);
  $('games-btn').innerHTML = `<span class="hub-icon" aria-hidden="true">🎮</span><span class="hub-text"><b>遊戲區</b><small>${left ? `🎁 ${left}` : '✅'}</small></span>`;
}

function renderGames() {
  updateHomeCard();
  const words = chestWords();
  const canMatch = words.length >= 4;
  const canSpell = words.filter(spellable).length >= 3;
  $('match-btn').disabled = !canMatch;
  $('match-btn').classList.toggle('hot', canMatch && !giftsToday().includes('match'));
  $('match-btn').innerHTML = gameCard('🃏', '對對碰', canMatch ? '翻牌，把英文和中文配成一對' : '單字寶箱有 4 個單字就能玩', 'match', canMatch);
  $('spell-btn').disabled = !canSpell;
  $('spell-btn').classList.toggle('hot', canSpell && !giftsToday().includes('spell'));
  $('spell-btn').innerHTML = gameCard('🔤', '拼字小遊戲', canSpell ? '聽發音，把字母排成單字' : '單字寶箱有 3 個短單字就能玩', 'spell', canSpell);
  const canListen = words.length >= 3;
  $('listen-btn').disabled = !canListen;
  $('listen-btn').classList.toggle('hot', canListen && !giftsToday().includes('listen'));
  $('listen-btn').innerHTML = gameCard('👂', '聽音選字', canListen ? '聽發音，選出正確的英文單字' : '單字寶箱有 3 個單字就能玩', 'listen', canListen);
  const list = MINIS.filter(miniStory);
  const got = list.filter((m) => minis.includes(m.id));
  $('games-count').textContent = `小插圖 ${got.length} / ${list.length}`;
  $('minis-n').textContent = `${got.length} / ${list.length}`;
  $('minis').innerHTML = list.map((m) => {
    const have = minis.includes(m.id);
    return `<div class="stk mini">
      <div class="stk-pic ${have ? 'full' : 'locked'}">${miniSvg(m)}</div>
      <span class="stk-name">${have ? m.name : '？？？'}</span>
      <span class="stk-need">〈${miniStory(m).zhTitle}〉</span>
    </div>`;
  }).join('');
  fitStickers($('games'));
}

$('games-btn').onclick = () => (location.hash = '#games');
$('games-home').onclick = () => (location.hash = '');

// ---------- Printable word worksheet ----------
// From a story's end card (its 5 key words) or the word chest (up to 8 collected words):
// trace and copy, match, fill in the blanks with the story's sentences, and write from the picture.
// Shown full screen in white, then printed with the browser's print dialog (A4, answers at the end).
const SHEET_MAX = 8;
// The story sentence with the word; a very short one gets the sentences before it too, so the
// blank makes sense.
function sheetLine(story, w) {
  const p = story.pages?.find((pg) => wordRe(w).test(pg.en));
  if (!p) return '';
  const parts = (p.en.match(/[^.!?]+[.!?]+["']?/g) || [p.en]).map((x) => x.trim());
  const i = parts.findIndex((x) => wordRe(w).test(x));
  let j = i;
  let s = parts[i];
  // Also keep quotes whole ("Ah... ah... ACHOO!" is split into three by the full stops).
  while (j > 0 && (s.split(' ').length < 5 || (s.match(/"/g) || []).length % 2)) s = `${parts[--j]} ${s}`;
  return s;
}
// The sheet always shows zhuyin, whatever the reading-page setting is.
function sheetZh(w, story) {
  const box = $('bpmf');
  const was = box.checked;
  box.checked = true;
  const html = zhHtml(meaningText(w, story), wordInfo(w, story)[1] || '');
  box.checked = was;
  return `<span class="bpmf">${html}</span>`;
}
function openSheet(items, title) {
  const pic = ({ w }) => homeOf(w)?.icon || '';
  const letters = 'ABCDEFGH';
  const right = shuffle(items);
  const fills = shuffle(items)
    .map((it) => ({ ...it, line: sheetLine(it.story, it.w) }))
    .filter((it) => it.line);
  const blank = (line, w) => escapeHtml(line).replace(wordRe(w), '<span class="sh-blank"></span>');
  const writable = items.filter(({ w }) => /^[a-z]+$/.test(w));
  $('sheet-body').innerHTML = `
    <header class="sh-head">
      <h1>英文單字練習卷</h1>
      <p class="sh-from">${escapeHtml(title)}</p>
      <p class="sh-name">姓名：<span></span>　日期：<span></span></p>
    </header>
    <section class="sh-part">
      <h2>一、描一描、寫一寫</h2>
      <table class="sh-trace">${items.map((it) => `<tr>
        <td class="sh-pic">${pic(it)}</td><td class="sh-mean">${sheetZh(it.w, it.story)}</td>
        <td class="sh-word">${it.w}</td><td class="sh-line"></td><td class="sh-line"></td></tr>`).join('')}</table>
    </section>
    <section class="sh-part">
      <h2>二、連連看</h2>
      <div class="sh-match">
        <ol class="sh-left">${items.map((it) => `<li><span>${it.w}</span><i></i></li>`).join('')}</ol>
        <ol class="sh-right">${right.map((it, k) => `<li><i></i><b>${letters[k]}</b><span class="sh-mean">${pic(it)} ${sheetZh(it.w, it.story)}</span></li>`).join('')}</ol>
      </div>
    </section>
    ${fills.length ? `<section class="sh-part">
      <h2>三、填填看（從故事裡的句子）</h2>
      <p class="sh-bank">${shuffle(fills).map((it) => it.w).join('　·　')}</p>
      <ol class="sh-fill">${fills.map((it) => `<li>${blank(it.line, it.w)}</li>`).join('')}</ol>
    </section>` : ''}
    ${writable.length ? `<section class="sh-part">
      <h2>${fills.length ? '四' : '三'}、看圖寫單字</h2>
      <div class="sh-write">${writable.map((it) => `<div class="sh-wbox">
        <div class="sh-pic">${pic(it)}</div><div class="sh-mean">${sheetZh(it.w, it.story)}</div>
        <div class="sh-slots">${[...it.w].map(() => '<span></span>').join('')}</div></div>`).join('')}</div>
    </section>` : ''}
    <section class="sh-answers">
      <h2>答案</h2>
      <p>連連看：${items.map((it, k) => `${k + 1}-${letters[right.indexOf(it)]}`).join('　')}</p>
      ${fills.length ? `<p>填填看：${fills.map((it, k) => `${k + 1}. ${it.w}`).join('　')}</p>` : ''}
      ${writable.length ? `<p>看圖寫單字：${writable.map((it) => it.w).join('、')}</p>` : ''}
    </section>`;
  $('sheet').hidden = false;
  document.body.classList.add('sheet-open');
  $('sheet').scrollTop = 0;
}
function closeSheet() {
  $('sheet').hidden = true;
  document.body.classList.remove('sheet-open');
}
$('sheet-print').onclick = () => window.print();
$('sheet-close').onclick = closeSheet;
function storySheet() {
  const story = state.story;
  const words = (KEYWORDS[story.id] || []).filter((w) => DICT[w]);
  openSheet(words.map((w) => ({ w, story })), `〈${story.zhTitle}〉${story.title}`);
}
$('end-sheet').onclick = storySheet;
$('chest-sheet').onclick = () => {
  // Words not learned yet (no ⭐) first, then the rest.
  const words = chestWords();
  const done = (w) => learned[w].stage >= REVIEW_GAPS.length;
  const pick = [...shuffle(words.filter((w) => !done(w))), ...shuffle(words.filter(done))].slice(0, SHEET_MAX);
  openSheet(pick.map((w) => ({ w, story: storyOf(learned[w].story) })), '我的單字寶箱');
};

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.addEventListener('hashchange', route);
renderShelf();
route();
