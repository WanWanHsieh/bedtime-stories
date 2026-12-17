// What the Chinese voices actually get to read. Some polyphones are read wrongly by the voices
// (露娜 as ㄌㄡˋ娜, 越長越高 as ㄔㄤˊ...), so before speaking, a character whose 注音 is listed
// here is swapped for a homophone. The page still shows the original text, and every swap is
// one character for one character, so highlighting stays in step.
// Found with `node voice-check.js` (Windows): it compares the voice's readings with zhuyin.js.
const SAY_ZH = {
  '露ㄌㄨˋ': '路',
  '鞠ㄐㄩ': '居',
  '擁ㄩㄥˇ': '永',
  '蝸ㄨㄛ': '窩',
  '更ㄍㄥ': '耕',
  '蔓ㄨㄢˋ': '萬',
  '匹ㄆㄧ': '批',
  '踮ㄉㄧㄢˇ': '點',
  '熄ㄒㄧ': '西',
  '長ㄓㄤˇ': '掌',
  '覺ㄐㄧㄠˋ': '叫',
  '數ㄕㄨˇ': '鼠',
  '划ㄏㄨㄚˊ': '華',
  '種ㄓㄨㄥˋ': '眾',
  '著˙ㄓㄜ': '着',
  '待ㄉㄞ': '呆',
  '了ㄌㄧㄠˇ': '蓼',
  '倒ㄉㄠˇ': '島',
  '和˙ㄏㄨㄛ': '活',
};

// Words the voices misread only in a particular phrase (好 is fine elsewhere), swapped as a
// whole phrase of the same length.
const SAY_ZH_WORDS = {
  好吃: '郝吃',
  滴答: '滴搭',
  濕答答: '濕搭搭',
  溼答答: '溼搭搭',
  哈囉: '哈嘍',
  還給: '孩給',
  上都: '上兜',
  那只: '那止',
  傳來: '船來',
  磨坊: '末房',
  待人: '代人',
};

// text: a piece of `page` (the full Chinese text of the page) starting at `start`.
function sayZh(page, start, text) {
  const zy = (ZHUYIN[page] || '').split(' ');
  const out = [...text].map((ch, k) => SAY_ZH[ch + zy[start + k]] || ch);
  for (const [from, to] of Object.entries(SAY_ZH_WORDS)) {
    for (let i = text.indexOf(from); i !== -1; i = text.indexOf(from, i + 1)) {
      [...to].forEach((ch, k) => (out[i + k] = ch));
    }
  }
  return out.join('');
}
