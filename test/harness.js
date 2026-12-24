// Runs the real data scripts and app.js in a node:vm context with a very small fake page.
// No packages: elements only remember what app.js writes into them; nothing is laid out.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html');
const script = (f) => new vm.Script(read(f), { filename: path.join(root, f) });

// stats.js is left out on purpose so no test ever touches the network.
const data = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map((m) => m[1])
  .filter((f) => !['night.js', 'stats.js', 'app.js'].includes(f))
  .map(script);
const app = script('app.js');

function element(id = '') {
  const classes = new Set();
  const children = new Map();
  return {
    id, hidden: false, disabled: false, checked: false, value: '', type: '',
    innerHTML: '', textContent: '', dataset: {}, style: {}, options: [], offsetHeight: 0,
    classList: {
      add: (...c) => c.forEach((x) => classes.add(x)),
      remove: (...c) => c.forEach((x) => classes.delete(x)),
      contains: (c) => classes.has(c),
      toggle: (c, on = !classes.has(c)) => (on ? classes.add(c) : classes.delete(c), on),
      replace: (a, b) => classes.delete(a) && !!classes.add(b),
    },
    setAttribute() {}, addEventListener() {}, before() {}, focus() {}, remove() {}, appendChild() {}, append() {},
    getBoundingClientRect: () => ({ top: 0, left: 0, width: 0, height: 0 }),
    querySelector(sel) {
      if (!children.has(sel)) children.set(sel, element());
      return children.get(sel);
    },
    querySelectorAll: () => [],
  };
}

// The initial state of an element as written in index.html.
function fromPage(id) {
  const el = element(id);
  const tag = html.match(new RegExp(`<(\\w+)[^>]*\\sid="${id}"[^>]*>`));
  if (!tag) return el;
  el.hidden = /\shidden(\s|>|=)/.test(tag[0]);
  el.type = tag[0].match(/\stype="([^"]+)"/)?.[1] || '';
  el.checked = /\schecked(\s|>)/.test(tag[0]);
  if (tag[1] === 'select') {
    const body = html.slice(tag.index, html.indexOf('</select>', tag.index));
    const found = [...body.matchAll(/<option value="([^"]*)"( selected)?/g)];
    el.options = found.map((m) => ({ value: m[1] }));
    el.value = (found.find((m) => m[2]) || found[0])?.[1] || '';
  }
  return el;
}

/**
 * now      [year, month, day, hour, minute, second] in the device's local time (month 1-12)
 * search   location.search, e.g. '?preview=all'
 * hash     location.hash
 * storage  initial localStorage as { key: rawString }
 * blocked  true: every localStorage call throws (private mode / storage disabled)
 * fixture  { stories, keywords, dict } replacing the real stories before app.js starts
 */
function loadApp({ now = [2026, 12, 24, 12], search = '', hash = '', storage = {}, blocked = false, fixture } = {}) {
  const toMs = ([y, mo, d, h = 0, mi = 0, s = 0]) => new Date(y, mo - 1, d, h, mi, s).getTime();
  const clock = { ms: toMs(now) };
  const store = new Map(Object.entries(storage));
  const elements = new Map();
  const listeners = {};
  const timers = [];
  const deny = () => { if (blocked) throw new Error('SecurityError'); };
  const byId = (id) => {
    if (!elements.has(id)) elements.set(id, fromPage(id));
    return elements.get(id);
  };
  const listen = (type, fn) => (listeners[type] ||= []).push(fn);

  const ctx = {
    clock,
    URLSearchParams,
    navigator: {},
    location: { search, hash, protocol: 'file:' },
    localStorage: {
      getItem: (k) => (deny(), store.has(k) ? store.get(k) : null),
      setItem: (k, v) => (deny(), store.set(k, String(v))),
    },
    document: {
      hidden: false,
      documentElement: element(),
      getElementById: byId,
      querySelector: () => element(),
      querySelectorAll: () => [],
      createElement: () => element(),
      body: element(),
      addEventListener: listen,
    },
    setTimeout: (fn) => timers.push(fn),
    clearTimeout: () => {},
    setInterval: () => 0,
    requestAnimationFrame: () => 0,
    scrollTo: () => {},
    addEventListener: listen,
    performance: { now: () => clock.ms },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(`Date = class extends Date {
    constructor(...a) { if (a.length) super(...a); else super(clock.ms); }
    static now() { return clock.ms; }
  };`, ctx);
  for (const s of data) s.runInContext(ctx);

  const run = (code) => vm.runInContext(code, ctx);
  // Values from the vm belong to another realm; copy them so deepStrictEqual works.
  const json = (code) => JSON.parse(run(`JSON.stringify(${code})`) ?? 'null');

  if (fixture) {
    ctx.fixture = fixture;
    run(`STORIES.splice(0, STORIES.length, ...fixture.stories);
      Object.assign(KEYWORDS, fixture.keywords || {});
      Object.assign(DICT, fixture.dict || {});`);
  }
  app.runInContext(ctx);

  return {
    ctx, run, json,
    $: byId,
    saved: (key) => (store.has(key) ? JSON.parse(store.get(key)) : null),
    setNow: (parts) => (clock.ms = toMs(parts)),
    emit: (type, event = {}) => (listeners[type] || []).forEach((fn) => fn(event)),
    flush() {
      for (let i = 0; timers.length; i++) {
        if (i > 100) throw new Error('timers never stop');
        timers.shift()();
      }
    },
  };
}

// A click on something inside a container that uses event delegation.
function click(el, { is = 'button', data: dataset = {}, classes = [], text = '' } = {}) {
  const target = element();
  Object.assign(target, { dataset, textContent: text });
  target.classList.add(...classes);
  target.closest = (sel) => (sel === is || sel === 'button' ? target : null);
  el.onclick({ target });
  return target;
}

// Visible characters of the 中文 markup zhHtml() produces (with 注音 off).
const plain = (markup) => markup.replace(/<[^>]*>/g, '');

module.exports = { loadApp, click, plain };
