const $ = (id) => document.getElementById(id);
const synth = window.speechSynthesis;

const state = { story: null, page: 0, playing: false, token: 0, voices: [], word: null };

function load(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

// ---------- Shelf ----------
function renderShelf() {
  $('books').innerHTML = STORIES.map((s) => `
    <button class="book" data-id="${s.id}">
      ${s.cover}
      <div class="book-info">
        <div class="book-title">${s.title}</div>
        <div class="book-meta">${s.zhTitle}</div>
        <div class="book-meta">${s.pages.length} 頁 · 約 ${s.minutes} 分鐘</div>
      </div>
    </button>`).join('');
  $('books').onclick = (e) => {
    const b = e.target.closest('.book');
    if (b) location.hash = `#${b.dataset.id}`;
  };
}

function route() {
  stop();
  const m = location.hash.match(/^#([\w-]+)$/);
  const story = m && STORIES.find((s) => s.id === m[1]);
  $('the-end').hidden = true;
  $('all').hidden = true;
  if (story) {
    state.story = story;
    state.page = 0;
    $('shelf').hidden = true;
    $('reader').hidden = false;
    $('r-title').textContent = story.title;
    renderPage();
  } else {
    $('reader').hidden = true;
    $('shelf').hidden = false;
  }
  window.scrollTo(0, 0);
}

// ---------- Reader ----------
function renderPage() {
  const { story, page } = state;
  const p = story.pages[page];
  $('art').innerHTML = p.art;
  $('r-progress').textContent = `${page + 1} / ${story.pages.length}`;

  // Wrap each word in a span that remembers its character range for boundary highlighting.
  let html = '';
  let last = 0;
  for (const m of p.en.matchAll(/\S+/g)) {
    html += escapeHtml(p.en.slice(last, m.index));
    html += `<span class="w" data-s="${m.index}" data-e="${m.index + m[0].length}">${escapeHtml(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  $('en').innerHTML = html;
  $('zh-text').textContent = p.zh || '';
  $('zh-text').hidden = !$('zh').checked;
  hideWord();

  $('prev').disabled = page === 0;
  $('next').disabled = page === story.pages.length - 1;
}

function escapeHtml(s) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function highlight(charIndex) {
  for (const w of $('en').querySelectorAll('.w')) {
    w.classList.toggle('on', charIndex >= +w.dataset.s && charIndex < +w.dataset.e);
  }
}

function clearHighlight() {
  $('en').querySelectorAll('.w.on').forEach((w) => w.classList.remove('on'));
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
function makeUtterance(text, rate, pitch = 1) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  u.pitch = pitch;
  const v = state.voices.find((x) => x.name === $('voice').value);
  if (v) u.voice = v;
  return u;
}

// Split a page into narration sentences and quoted dialogue, each with its offset in the page text,
// so they can be read with different tones and natural pauses in between.
function chunks(text) {
  const out = [];
  for (const seg of text.matchAll(/"[^"]*"[,.!?]?|[^"]+/g)) {
    const quoted = seg[0].startsWith('"');
    const parts = quoted ? [seg] : [...seg[0].matchAll(/[^.!?]+[.!?]*/g)].map((m) => ({ 0: m[0], index: seg.index + m.index }));
    for (const p of parts) {
      const lead = p[0].length - p[0].trimStart().length;
      const t = p[0].trim();
      if (t) out.push({ text: t, start: p.index + lead, quoted });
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
  speakChunks(chunks(state.story.pages[state.page].en), 0, token);
}

function speakChunks(list, i, token) {
  if (token !== state.token) return;
  if (i >= list.length) return pageDone(token);
  const c = list[i];
  const rate = +$('rate').value;
  // Characters speak a little higher and livelier than the calm narrator.
  const u = c.quoted ? makeUtterance(c.text, rate * 1.05, 1.2) : makeUtterance(c.text, rate, 0.95);
  highlight(c.start);
  u.onboundary = (e) => { if (token === state.token && e.name !== 'sentence') highlight(c.start + e.charIndex); };
  u.onend = () => {
    if (token !== state.token) return;
    // Breathe after a narrated sentence; flow quickly from a quote into "said Owl."
    const pause = !c.quoted && /[.!?]$/.test(c.text) ? 450 : 180;
    setTimeout(() => speakChunks(list, i + 1, token), pause);
  };
  synth.speak(u);
}

function pageDone(token) {
  clearHighlight();
  const last = state.page === state.story.pages.length - 1;
  if (last) {
    state.playing = false;
    setPlayIcon();
    setTimeout(() => { if (token === state.token) $('the-end').hidden = false; }, 800);
  } else if ($('auto').checked) {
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

function stop() {
  state.token++;
  state.playing = false;
  if (synth) synth.cancel();
  clearHighlight();
  setPlayIcon();
}

function setPlayIcon() {
  $('play').textContent = state.playing ? '❚❚' : '▶';
  $('play').setAttribute('aria-label', state.playing ? '暫停' : '朗讀');
}

function sayWord(word, span) {
  if (!synth) return;
  stop();
  if (span) span.classList.add('on');
  const u = makeUtterance(word, 0.6);
  const token = state.token;
  u.onend = () => { if (token === state.token && span) span.classList.remove('on'); };
  synth.speak(u);
}

function showWord(span) {
  const word = span.textContent.replace(/[^A-Za-z']/g, '').replace(/^'+|'+$/g, '');
  if (!word) return;
  const [kk, zh] = DICT[word.toLowerCase()] || [];
  $('wc-word').textContent = word;
  $('wc-kk').textContent = kk ? `[${kk}]` : '';
  $('wc-zh').textContent = zh || '';
  $('word-card').hidden = false;
  $('hint').hidden = true;
  state.word = { word, span };
  sayWord(word, span);
}

function hideWord() {
  $('word-card').hidden = true;
  $('hint').hidden = false;
  state.word = null;
}

function loadVoices() {
  if (!synth) return;
  const all = synth.getVoices().filter((v) => v.lang.replace('_', '-').startsWith('en'));
  // Put the more natural-sounding voices first.
  // iOS/macOS ship joke voices (Bubbles, Zarvox...) and old robotic ones; hide them.
  const novelty = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy|grandma|grandpa|rocko|shelley|sandy|flo\b|eddy|reed/i;
  const voices = all.filter((v) => !novelty.test(v.name));
  // Put the more natural-sounding voices first.
  const score = (v) =>
    (/premium|enhanced|natural|neural|online/i.test(v.name + v.voiceURI) ? 6 : 0) +
    (/ava|zoe|samantha|aria|jenny|emma|google us/i.test(v.name) ? 3 : 0) +
    (/en-US/i.test(v.lang.replace('_', '-')) ? 2 : 0);
  state.voices = voices.sort((a, b) => score(b) - score(a));
  const saved = load('voice', '');
  $('voice').innerHTML = state.voices
    .map((v) => `<option value="${escapeHtml(v.name)}">${escapeHtml(v.name.replace(/^Microsoft /, ''))}</option>`)
    .join('');
  if (state.voices.some((v) => v.name === saved)) $('voice').value = saved;
}

// ---------- Wiring ----------
$('play').onclick = () => (state.playing ? stop() : play());
$('prev').onclick = () => go(-1);
$('next').onclick = () => go(1);
$('home').onclick = () => (location.hash = '');
$('back-shelf').onclick = () => (location.hash = '');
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
      <span class="all-zh">${escapeHtml(p.zh || '')}</span>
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
  if (w) showWord(w);
};
$('wc-say').onclick = () => state.word && sayWord(state.word.word, state.word.span);
$('wc-close').onclick = hideWord;

for (const id of ['rate', 'auto', 'zh']) {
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
    if (id === 'zh') $('zh-text').hidden = !el.checked;
  };
}
$('voice').onchange = () => save('voice', $('voice').value);

document.addEventListener('keydown', (e) => {
  if ($('reader').hidden || e.target.tagName === 'SELECT') return;
  if (e.key === 'ArrowRight') go(1);
  else if (e.key === 'ArrowLeft') go(-1);
  else if (e.key === ' ') { e.preventDefault(); state.playing ? stop() : play(); }
});

let touchX = null;
$('art').addEventListener('touchstart', (e) => (touchX = e.touches[0].clientX), { passive: true });
$('art').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  touchX = null;
});

if (synth) {
  loadVoices();
  synth.onvoiceschanged = loadVoices;
}
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.addEventListener('hashchange', route);
renderShelf();
route();
