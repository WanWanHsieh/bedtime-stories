// What the Chinese voices actually get to read. Some polyphones are read wrongly by the voices
// (露娜 as ㄌㄡˋ娜, 越長越高 as ㄔㄤˊ...), so before speaking, a character whose 注音 is listed
// here is swapped for a homophone. The page still shows the original text, and every swap is
// one character for one character, so highlighting stays in step.
// Found with `node voice-check.js` (Windows): it compares the voice's readings with zhuyin.js.
const SAY_ZH = {
  '露ㄌㄨˋ': '路',
  '長ㄓㄤˇ': '掌',
  '覺ㄐㄧㄠˋ': '叫',
  '數ㄕㄨˇ': '鼠',
  '划ㄏㄨㄚˊ': '華',
  '種ㄓㄨㄥˋ': '眾',
  '著˙ㄓㄜ': '着',
};

// text: a piece of `page` (the full Chinese text of the page) starting at `start`.
function sayZh(page, start, text) {
  const zy = (ZHUYIN[page] || '').split(' ');
  return [...text].map((ch, k) => SAY_ZH[ch + zy[start + k]] || ch).join('');
}
