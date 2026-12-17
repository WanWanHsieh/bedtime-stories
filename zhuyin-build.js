// Generates zhuyin.js (注音 for every Chinese text in the stories).  npm run zhuyin
//   node zhuyin-build.js --review   lists every polyphonic character with its context, to check by hand.
// pinyin-pro guesses polyphones from simplified-Chinese phrases, so traditional text needs the
// corrections in FIX (phrase -> pinyin with tone numbers, one syllable per character).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { pinyin } = require('pinyin-pro');
// (一/不 tone changes are applied by sandhi() below, not by pinyin-pro.)

const FIX = {
  木頭: 'mu4 tou0', 睡著: 'shui4 zhao2', 著急: 'zhao2 ji2', 看著: 'kan4 zhe0', 抱著: 'bao4 zhe0', 想著: 'xiang3 zhe0',
  長大: 'zhang3 da4', 長滿: 'zhang3 man3', 有東西: 'you3 dong1 xi0', 知更鳥: 'zhi1 geng1 niao3', 痕跡: 'hen2 ji1', 鑰匙: 'yao4 shi0', 船長: 'chuan2 zhang3', 部分: 'bu4 fen4', 還是: 'hai2 shi4', 還有: 'hai2 you3', 還在: 'hai2 zai4', 睡覺: 'shui4 jiao4',
  覺得: 'jue2 de0', 得到: 'de2 dao4', 得不到: 'de2 bu4 dao4', 的東西: 'de0 dong1 xi0', 骨頭: 'gu3 tou0', 倒影: 'dao4 ying3', 擁有: 'yong3 you3', 太太: 'tai4 tai0', 許個願: 'xu3 ge0 yuan4', 石頭: 'shi2 tou0', 好奇: 'hao4 qi2', 好奇怪: 'hao3 qi2 guai4', 越長越高: 'yue4 zhang3 yue4 gao1', 找東西: 'zhao3 dong1 xi0', 到處: 'dao4 chu4', 擁抱: 'yong3 bao4', 教我們: 'jiao1 wo3 men2', 只有: 'zhi3 you3', 一隻: 'yi1 zhi1',
  地上: 'di4 shang4', 草地: 'cao3 di4', 慢慢地: 'man4 man4 de0', 輕輕地: 'qing1 qing1 de0',
  了解: 'liao3 jie3', 數星星: 'shu3 xing1 xing1', 數到: 'shu3 dao4', 一起: 'yi1 qi3',
  為了: 'wei4 le0', 因為: 'yin1 wei4', 成為: 'cheng2 wei2', 空中: 'kong1 zhong1', 天空: 'tian1 kong1',
  重新: 'chong2 xin1', 種子: 'zhong3 zi0', 種下: 'zhong4 xia4', 種了: 'zhong4 le0', 快樂: 'kuai4 le4',
  音樂: 'yin1 yue4', 不著: 'bu4 zhao2', 著急: 'zhao2 ji2', 好覺: 'hao3 jiao4', 暖和: 'nuan3 huo0',
  長得: 'zhang3 de0', 越長: 'yue4 zhang3', 快地: 'kuai4 de0', 心地: 'xin1 de0', 直地: 'zhi2 de0',
  滴答: 'di1 da1', 嗚地: 'wu1 de0', 挨餓: 'ai2 e4',
  長呀長: 'zhang3 ya0 zhang3', 裂縫: 'lie4 feng4', 倒上: 'dao4 shang4', 倒水: 'dao4 shui3',
  // Taiwan textbooks read these with full tones where mainland pinyin uses the neutral tone.
  狐狸: 'hu2 li2', 哈欠: 'ha1 qian4', 呵欠: 'he1 qian4', 尾巴: 'wei3 ba1', 意思: 'yi4 si1',
  漂亮: 'piao4 liang4', 蘑菇: 'mo2 gu1', 各處: 'ge4 chu4', 傍晚: 'bang1 wan3',
  // Word-card meanings (dict*.js).
  步地: 'bu4 de0', 高高地: 'gao1 gao1 de0', 緊緊地: 'jin3 jin3 de0', 好好地: 'hao3 hao3 de0',
  成長: 'cheng2 zhang3', 複數: 'fu4 shu4', 單數: 'dan1 shu4', 數數: 'shu3 shu4',
  // Classic stories (stories-e~g.js).
  路上: 'lu4 shang4', 力地: 'li4 de0', 靜地: 'jing4 de0', 衣服: 'yi1 fu2', 哈囉: 'ha1 lou1',
  床囉: 'chuang2 luo0', 紡車: 'fang3 che1', 長成: 'zhang3 cheng2', 長出: 'zhang3 chu1',
  為全: 'wei4 quan2', 待在: 'dai1 zai4', 王子: 'wang2 zi3', 仙子: 'xian1 zi3', 耳朵: 'er3 duo3',
  斗篷: 'dou3 peng2', 斗笠: 'dou3 li4', 高興: 'gao1 xing4', 樂隊: 'yue4 dui4', 午覺: 'wu3 jiao4', 會兒: 'hui3 er2',
  呼地: 'hu1 de0', 全地: 'quan2 de0',
  // Daily stories (stories-h~i.js).
  呱地: 'gua1 de0', 切地: 'qie4 de0', 做為: 'zuo4 wei2', 改為: 'gai3 wei2', 以為: 'yi3 wei2',
  休息: 'xiu1 xi2', 聲地: 'sheng1 de0',
  // Daily stories (stories-j~k.js).
  大城: 'da4 cheng2', 家地: 'jia1 de0', 次地: 'ci4 de0', 過地: 'guo4 de0', 胸地: 'xiong1 de0',
  沉地: 'chen2 de0', 答應: 'da1 ying4', 答答: 'da1 da1', 頭禪: 'tou2 chan2', 幾乎: 'ji1 hu1',
  認為: 'ren4 wei2', 暖暖和和: 'nuan3 nuan3 huo0 huo0', 停地: 'ting2 de0', 嗒地: 'da1 de0',
  忙地: 'mang2 de0', 長進: 'zhang3 jin4', 深處: 'shen1 chu4',
  // Stories l~m.
  轉圈: 'zhuan4 quan1', 種小: 'zhong4 xiao3',
  // Longer phrases last, so they win over the shorter ones above (心地 = 開心地 vs 心地很好).
  心地很好: 'xin1 di4 hen3 hao3',
};
// Per-character defaults: Taiwan (教育部) readings that differ from mainland pinyin, and the usual
// reading of polyphones in this kind of text. Applied before FIX, so FIX phrases still win.
const TW = {
  微: 'wei2', 帆: 'fan2', 期: 'qi2', 危: 'wei2', 企: 'qi4', 誰: 'shei2', 暫: 'zhan4', 研: 'yan2',
  乾: 'gan1', 只: 'zhi3', 嗎: 'ma0', 於: 'yu2', 麗: 'li4', 麼: 'me0', 划: 'hua2', 數: 'shu3',
  著: 'zhe0', 得: 'de0', 還: 'hai2', 和: 'he2', 匹: 'pi1', 剖: 'pou3',
  // Noun suffix 子 (兔子, 襪子...) is neutral. Add a FIX for words where 子 is not a suffix (王子 → zi3).
  子: 'zi0', 熟: 'shou2', 間: 'jian1', 幾: 'ji3', 喔: 'o1', 髮: 'fa3', 嚇: 'xia4', 為: 'wei4', 莖: 'jing1', 誼: 'yi2', 車: 'che1', 嘎: 'ga1', 姊: 'jie3', 蘋: 'ping2',
  // Measure word 個 (一個、這個、每個) is neutral in Taiwan textbooks. Add a FIX for 個子／個性 (ge4).
  個: 'ge0', 妳: 'ni3', 突: 'tu2',
};

const INITIALS = { b: 'ㄅ', p: 'ㄆ', m: 'ㄇ', f: 'ㄈ', d: 'ㄉ', t: 'ㄊ', n: 'ㄋ', l: 'ㄌ', g: 'ㄍ', k: 'ㄎ', h: 'ㄏ', j: 'ㄐ', q: 'ㄑ', x: 'ㄒ', zh: 'ㄓ', ch: 'ㄔ', sh: 'ㄕ', r: 'ㄖ', z: 'ㄗ', c: 'ㄘ', s: 'ㄙ' };
const FINALS = {
  a: 'ㄚ', o: 'ㄛ', e: 'ㄜ', ê: 'ㄝ', ai: 'ㄞ', ei: 'ㄟ', ao: 'ㄠ', ou: 'ㄡ', an: 'ㄢ', en: 'ㄣ', ang: 'ㄤ', eng: 'ㄥ', ong: 'ㄨㄥ', er: 'ㄦ',
  i: 'ㄧ', ia: 'ㄧㄚ', io: 'ㄧㄛ', ie: 'ㄧㄝ', iao: 'ㄧㄠ', iu: 'ㄧㄡ', iou: 'ㄧㄡ', ian: 'ㄧㄢ', in: 'ㄧㄣ', iang: 'ㄧㄤ', ing: 'ㄧㄥ', iong: 'ㄩㄥ',
  u: 'ㄨ', ua: 'ㄨㄚ', uo: 'ㄨㄛ', uai: 'ㄨㄞ', ui: 'ㄨㄟ', uei: 'ㄨㄟ', uan: 'ㄨㄢ', un: 'ㄨㄣ', uen: 'ㄨㄣ', uang: 'ㄨㄤ', ueng: 'ㄨㄥ',
  ü: 'ㄩ', üe: 'ㄩㄝ', üan: 'ㄩㄢ', ün: 'ㄩㄣ',
};
const TONES = ['˙', '', 'ˊ', 'ˇ', 'ˋ', '˙'];

function toZhuyin(py) {
  const m = py.match(/^([a-zü]+)(\d)$/);
  if (!m) throw new Error(`bad pinyin: ${py}`);
  let [, s, tone] = m;
  s = s.replace(/v/g, 'ü');
  let init = '';
  const im = s.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/);
  if (im) { init = im[1]; s = s.slice(init.length); }
  else if (s.startsWith('yu')) s = 'ü' + s.slice(2);
  else if (s.startsWith('yi')) s = 'i' + s.slice(2);
  else if (s.startsWith('y')) s = 'i' + s.slice(1);
  else if (s.startsWith('wu')) s = 'u' + s.slice(2);
  else if (s.startsWith('w')) s = 'u' + s.slice(1);
  if ('jqx'.includes(init) && init && s.startsWith('u')) s = 'ü' + s.slice(1);
  let fin;
  if (s === 'i' && /^(zh|ch|sh|r|z|c|s)$/.test(init)) fin = ''; // 知 吃 詩 日 資 此 思
  else if (s === 'o' && !init) fin = 'ㄛ';
  else fin = FINALS[s];
  if (fin === undefined) throw new Error(`unknown final in ${py}`);
  const body = (INITIALS[init] || '') + fin;
  const t = +tone;
  return t === 0 || t === 5 ? '˙' + body : body + TONES[t];
}

// Taiwan school books mark 一 and 不 with the tone actually spoken (變調), e.g. 一個 ㄧˊ˙ㄍㄜ,
// 一天 ㄧˋ, 不要 ㄅㄨˊ. A neutral-tone syllable counts by its own tone (個 is fourth).
const NUMERALS = new Set([...'一二三四五六七八九十百千萬零兩第']);
const isHan = (ch) => ch && /\p{Script=Han}/u.test(ch);

function sandhi(chars, syl) {
  const toneOf = (j) => {
    const t = +syl[j].slice(-1);
    return t === 0 || t === 5 ? +pinyin(chars[j], { toneType: 'num', type: 'array' })[0].slice(-1) : t;
  };
  chars.forEach((ch, i) => {
    if (ch !== '一' && ch !== '不') return;
    const prev = chars[i - 1];
    const next = chars[i + 1];
    // 看一看、好不好: the middle syllable is neutral. Not in 一步一步 / 一個一個, which repeat
    // "一 + word" and change tone as usual.
    if (isHan(prev) && prev === next && chars[i - 2] !== '一') { syl[i] = ch === '一' ? 'yi0' : 'bu0'; return; }
    if (ch === '一') {
      // Alone, last, before punctuation, or in a number (第一、十一): first tone.
      if (!isHan(next) || NUMERALS.has(prev)) { syl[i] = 'yi1'; return; }
      syl[i] = toneOf(i + 1) === 4 ? 'yi2' : 'yi4';
    } else {
      syl[i] = isHan(next) && toneOf(i + 1) === 4 ? 'bu2' : 'bu4';
    }
  });
}

function annotate(text) {
  const syl = pinyin(text, { toneType: 'num', type: 'array', toneSandhi: false });
  const chars = [...text];
  if (syl.length !== chars.length) throw new Error(`length mismatch: ${text}`);
  chars.forEach((ch, i) => { if (TW[ch]) syl[i] = TW[ch]; });
  for (const [phrase, fix] of Object.entries(FIX)) {
    const p = [...phrase];
    const f = fix.split(' ');
    for (let i = 0; i + p.length <= chars.length; i++) {
      if (p.every((c, k) => chars[i + k] === c)) f.forEach((x, k) => (syl[i + k] = x));
    }
  }
  sandhi(chars, syl);
  return chars.map((ch, i) => {
    if (!/\p{Script=Han}/u.test(ch)) return '';
    return toZhuyin(syl[i]);
  });
}

// ---------- load stories ----------
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1])
  .filter((f) => !['app.js', 'zhuyin.js'].includes(f));
const ctx = {};
vm.createContext(ctx);
vm.runInContext(files.map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n') + '\n;this.S = STORIES; this.D = DICT; this.H = HOME_WORDS;', ctx);

const texts = new Set();
for (const s of ctx.S) { texts.add(s.zhTitle); s.pages.forEach((p) => texts.add(p.zh)); }
// Word-card meanings (dict*.js) get 注音 too.
const dictTexts = new Set();
const meanings = [...Object.values(ctx.D).map(([, zh]) => zh), ...ctx.S.flatMap((s) => Object.values(s.senses || {})), ...ctx.H.map((h) => h.zh)];
for (const zh of meanings) if (/\p{Script=Han}/u.test(zh)) { texts.add(zh); dictTexts.add(zh); }

// --review lists polyphones in everything; --review-dict only in word-card meanings.
const review = process.argv.includes('--review') ? texts : process.argv.includes('--review-dict') ? dictTexts : null;
if (review) {
  const seen = new Map();
  for (const t of review) {
    const z = annotate(t);
    [...t].forEach((ch, i) => {
      if (!z[i] || pinyin(ch, { multiple: true, type: 'array' }).length < 2) return;
      const ctxt = [...t].slice(Math.max(0, i - 3), i + 4).join('');
      const key = `${ch} ${z[i]}`;
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(ctxt);
    });
  }
  for (const [k, v] of [...seen].sort()) console.log(k, '|', [...v].slice(0, 6).join(' / '));
  process.exit(0);
}

const out = {};
for (const t of texts) out[t] = annotate(t).join(' ');
fs.writeFileSync(path.join(__dirname, 'zhuyin.js'),
  '// Generated by zhuyin-build.js — do not edit by hand; fix readings in zhuyin-build.js FIX/TW.\n' +
  '// Keyed by the Chinese text; one zhuyin per character, separated by spaces (empty for punctuation).\n' +
  `const ZHUYIN = ${JSON.stringify(out, null, 0).replace(/","/g, '",\n"')};\n`);
console.log(`zhuyin.js: ${texts.size} texts`);
