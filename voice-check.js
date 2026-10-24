// Checks how the Windows Taiwan Mandarin voice (Microsoft Hanhan) will read every Chinese text,
// after the say.js swaps, and lists the characters it reads differently from zhuyin.js.
//   node voice-check.js        (Windows only; uses voice-check.ps1)
// Tone sandhi, 一/不 and neutral-tone differences are normal speech and are not listed.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const load = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const ctx = {};
require('vm').createContext(ctx);
const scripts = [...load('index.html').matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((f) => f !== 'app.js');
require('vm').runInContext(scripts.map(load).join('\n') + ';this.Z = ZHUYIN; this.sayZh = sayZh; this.S = STORIES;', ctx);

// Only story text is read aloud in Chinese (word cards speak the English word).
const texts = [...new Set(ctx.S.flatMap((s) => s.pages.map((p) => p.zh)))];
const tmpIn = path.join(os.tmpdir(), 'voice-check-in.txt');
const tmpOut = path.join(os.tmpdir(), 'voice-check-out.txt');
fs.writeFileSync(tmpIn, texts.map((t) => ctx.sayZh(t, 0, t)).join('\n') + '\n');
execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'voice-check.ps1'), tmpIn, tmpOut], { stdio: 'ignore' });
// Each output line is "<input line number>\t<phonemes>".
const outs = [];
for (const line of fs.readFileSync(tmpOut, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
  const m = line.match(/^(\d+)\t(.*)$/);
  if (m) outs[+m[1]] = m[2];
}

// The voice reports phonemes in its own zhuyin-like set: ㄐ/ㄑ both as ㄘ, ㄗ/ㄘ both as ㄗ,
// ㄒ as ㄢ, ㄣ as ㄋ, doubled ㄧㄧ/ㄨㄨ/ㄩㄩ, ㄧ after 知吃詩日資思, ㄍ before syllables with no initial.
const ours = (b) => b.replace(/[ㄐㄑ]/g, 'J').replace(/[ㄗㄘ]/g, 'Z');
const voice = (b, noInitial) => {
  if (noInitial) b = b.replace(/^ㄍ/, '');
  b = b.replace(/^ㄢ(?=[ㄧㄩ])/, 'ㄒ').replace(/ㄧㄧ/g, 'ㄧ').replace(/ㄩㄩ/g, 'ㄩ').replace(/ㄨㄨ/g, 'ㄨ')
    .replace(/ㄩㄨㄋ$/, 'ㄩㄥ').replace(/ㄋ$/, 'ㄣ').replace(/^([ㄅㄆㄇㄈ])ㄨㄛ$/, '$1ㄛ')
    .replace(/^([ㄓㄔㄕㄖㄗㄙ])ㄧ$/, '$1').replace(/ㄩㄡ$/, 'ㄧㄡ');
  return b.replace(/ㄘ/g, 'J').replace(/ㄗ/g, 'Z');
};

const found = new Map();
texts.forEach((t, li) => {
  const syl = [];
  let cur = '';
  for (const tok of (outs[li] || '').trim().split(/\s+/)) {
    if (tok === '_' || !tok) continue;
    if (/^[ˉˊˇˋ˙]$/.test(tok)) { syl.push([cur, tok]); cur = ''; } else cur += tok;
  }
  const ch = [...t];
  const zy = ctx.Z[t].split(' ');
  const han = ch.map((c, i) => [c, i, zy[i]]).filter((x) => x[2]);
  if (outs[li] === undefined || outs[li] === 'ERROR') { console.log(`voice gave no result for: ${t}`); return; }
  if (han.length !== syl.length) { console.log(`could not align (${han.length} chars, ${syl.length} syllables): ${t}`); return; }
  han.forEach(([c, i, z], k) => {
    const light = z.startsWith('˙');
    const base = z.replace(/^˙|[ˊˇˋ]$/g, '');
    const tone = light ? '˙' : (z.match(/[ˊˇˋ]$/) || ['ˉ'])[0];
    const [vb, vt] = syl[k];
    const noInitial = !/^[ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ]/.test(base);
    const segDiff = ours(base) !== voice(vb, noInitial);
    const toneDiff = tone !== vt && !light && vt !== '˙' && !'一不'.includes(c) && !(tone === 'ˇ' && vt === 'ˊ');
    if (!segDiff && !toneDiff) return;
    const key = `${c} 注音 ${z} ← 語音唸 ${vb}${vt}`;
    if (!found.has(key)) found.set(key, new Set());
    found.get(key).add(ch.slice(Math.max(0, i - 2), i + 3).join(''));
  });
});
for (const [k, v] of found) console.log(k, '|', [...v].slice(0, 5).join(' / '));
console.log(`${texts.length} texts, ${found.size} difference(s)`);
