// 3D scenes for 〈披著羊皮的狼〉: a wolf in a woolly coat, and a lamb with sharp eyes.
Art3D.add('wolf-in-sheeps-clothing', ({ T, smooth, mix, clamp01, mesh, group, ball, limb, sign, thought, grumble, burst, yawner, play, person, sheep, prowler, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.25 });
  const land = (x, z) => flat(x, z) * 0.35;
  const field = (g, spots) => { island(g, land, '#7fae52'); meadow(g, land, [['f', -2.7, 1.8, 1.2], ['f', 2.8, 1.5, 1.2], ['g', -1.0, 2.8], ['g', 1.3, 2.8], ...spots]); };
  const WOOL = '#fff3dd';
  // The old sheepskin over a wolf: wool on his back and a hood; his tail, legs and nose still show.
  const dress = (w) => {
    const coat = group(w.body), hood = group(w.head);
    for (let i = 0; i < 34; i++) {
      const h = 1 - (1.35 * (i + 0.5)) / 34, a = i * 2.4, r = Math.sqrt(1 - h * h);
      ball(coat, WOOL, 0.17, Math.cos(a) * r * 0.32, 0.72 + h * 0.3, -0.1 + Math.sin(a) * r * 0.52);
    }
    for (const [x, y, z, r] of [[0, 0.34, 0.02, 0.17], [-0.2, 0.3, 0.02, 0.16], [0.2, 0.3, 0.02, 0.16], [-0.31, 0.12, -0.06, 0.15], [0.31, 0.12, -0.06, 0.15], [0, 0.24, -0.22, 0.2], [-0.2, 0.05, -0.24, 0.18], [0.2, 0.05, -0.24, 0.18], [0, 0.3, 0.2, 0.11]]) ball(hood, WOOL, r, x, y, z);
    for (const s of [-1, 1]) ball(hood, '#e9c9ae', 0.1, s * 0.46, 0.1, 0.02, 1.3, 0.6, 0.6);
    return { show: (on) => (coat.visible = hood.visible = on), coat, hood };
  };
  // The same sheepskin lying in the grass.
  const pelt = (parent, x, y, z, turn = 0) => {
    const p = group(parent, x, y, z);
    p.rotation.y = turn;
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 26); ball(p, WOOL, 0.16, Math.cos(a) * r * 0.36, 0.08 + (1 - r) * 0.07, Math.sin(a) * r * 0.55, 1, 0.6, 1); }
    for (const s of [-1, 1]) ball(p, '#e9c9ae', 0.09, s * 0.2, 0.09, 0.68, 1.3, 0.5, 0.7);
    return p;
  };
  const wolf = (g, x, z, turn, size = 1.05) => prowler('wolf', g, x, 0, z, turn, size);
  const boy = (g, x, z, turn, size = 1.05) => {
    const a = person('shepherd', g, x, 0, z, turn, size, { hair: '#a8622e', hat: '#d9b45c', top: '#c9604f', legs: '#5a6a8a' });
    limb(a.body, '#9a6b42', 0.026, [0.42, 0.02, 0.24], [0.42, 1.2, 0.24]);
    mesh(new T.TorusGeometry(0.1, 0.026, 10, 24, Math.PI * 1.25), '#9a6b42', 0.52, 1.2, 0.24, a.body).rotation.z = -Math.PI * 0.25;
    a.say = yawner(a.head, -0.14, 0.33, 0.08); a.say(0);
    return a;
  };
  const STICK = [0.42, 0.84, 0.24];
  const flock = (g, spots, size = 0.92) => spots.map(([x, z, turn, k = 1], i) => { const s = sheep(g, `sheep${i + 1}`, x, 0, z, turn, size * k); s.baa = yawner(s.head, -0.13, 0.235, 0.055); s.baa(0); return s; });
  const cast = (c, all) => { all.forEach((s, i) => (c[`sheep${i + 1}`] = s)); return c; };
  const graze = (s, k, t = 0) => { s.head.position.set(0, mix(0.9, 0.36, k), mix(0.5, 0.66, k)); s.look = -0.45 * k + Math.sin(t * 5) * 0.05 * k; };
  return [
    // 1 A hungry wolf and a careful shepherd
    (g) => {
      field(g, [['p', -1.95, -0.65, 1.15], ['p', -2.75, -0.9, 1.2], ['p', -1.4, -2.2, 1.3], ['s', 2.9, 0.1, 1]]);
      const w = wolf(g, -2.1, 0.75, 1.0, 0.95), b = boy(g, 1.75, -0.3, -0.55), d = prowler('dog', g, 2.35, 0, 0.95, -0.9, 0.85), all = flock(g, [[-0.05, 0.1, 0.8], [0.75, 1.3, -0.5], [0.45, -1.15, 0.4]]), c = cast({ wolf: w, shepherd: b, dog: d }, all);
      const dream = thought(g, -1.15, 3.35, -0.2, 0.72, [-1.95, 1.85, 0.8]), yum = sheep(dream, 'dream', 0, -0.62, 0.42, 0.7, 0.72), rumble = grumble(w.body, 0, 0.7, 0.1);
      c.dream = yum;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const n = rumble(t);
        w.root.position.x = -2.1 + Math.sin(t * 30) * 0.006 * n;
        w.low = 0.5; w.look = 0.05; w.face = 0.1;
        dream.show(t, at(t, 0.8, 1.4));
        b.hold = [null, STICK]; b.face = Math.sin(t * 0.7) * 0.6;
        d.face = Math.sin(t * 0.7 + 1.5) * 0.5; d.look = 0.05;
        all.forEach((s, i) => graze(s, clamp01(0.5 + 1.5 * Math.sin(t * 0.45 + i * 2)), t + i));
      }) };
    },
    // 2 A clever plan
    (g) => {
      field(g, [['p', -2.4, -1.3, 1.25], ['p', -1.2, -2.3, 1.35], ['p', 0.4, -2.6, 1.3], ['p', 1.9, -2.0, 1.3], ['p', 2.8, -0.9, 1.1], ['m', -2.4, 0.9, 1.2], ['s', 2.5, 0.7, 1.2]]);
      const w = wolf(g, -0.2, 0.6, 0.55, 1.35), c = { wolf: w }, coat = dress(w), skin = pelt(g, 1.35, 0, 1.35, -0.6), wow = burst(g, 0.2, 1.3, 1.1, 1.1), idea = sign(g, '!', 0.6);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const find = at(t, 0.4, 0.6), fly = clamp01((t - 3) / 0.7), on = fly >= 1, proud = at(t, 4.2, 0.6);
        w.root.rotation.y = mix(mix(0.1, 0.95, find), 0.45 + Math.sin(t * 0.8) * 0.35 * proud, at(t, 3.6, 0.6));
        w.look = mix(-0.3 * find, 0.12, proud); w.face = 0;
        w.bark = 0.55 * proud;
        w.step(t, 6, 0.35 * proud);
        idea.position.set(0.3, 2.75, 0.9); idea.material.opacity = at(t, 1.6, 0.3) * (1 - at(t, 3, 0.3));
        skin.visible = !on; coat.show(on);
        skin.position.set(mix(1.35, -0.2, fly), Math.sin(fly * Math.PI) * 1.6 + fly * 1.0, mix(1.35, 0.5, fly));
        skin.rotation.x = -fly * Math.PI * 2;
        wow((t - 3.65) / 0.8);
      }) };
    },
    // 3 Just like a sheep
    (g) => {
      field(g, [['p', -2.5, -1.4, 1.2], ['p', -1.5, -2.4, 1.25], ['p', 2.7, -1.3, 1.1], ['s', 2.9, 0.5, 1]]);
      const w = wolf(g, 0, 0.9, 1.5, 0.98), b = boy(g, 1.5, -1.5, -0.4, 0.95), d = prowler('dog', g, 0.45, 0, -1.6, 0.3, 0.75), all = flock(g, [[-1.6, 1.05, 1.5], [-0.75, -0.2, 1.4], [1.6, 0.95, 1.5], [0.95, -0.15, 1.6]]), c = cast({ wolf: w, shepherd: b, dog: d }, all);
      dress(w);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        // They stroll along together, and he walks just like them.
        const k = clamp01(t / 26), go = Math.min(1, (1 - k) * 20), move = mix(-0.55, 0.45, k);
        w.root.position.set(0 + move, Math.abs(Math.sin(t * 3)) * 0.03 * go, 1.05); w.step(t, 3, 0.5 * go);
        w.look = 0.06; w.face = -0.75 + Math.sin(t * 0.9) * 0.3;
        all.forEach((s, i) => { s.root.position.x = [-1.6, -0.85, 1.6, 0.8][i] + move; s.step(t + i, 3, 0.5 * go); graze(s, 0); s.face = 0.25 * Math.sin(t * 0.7 + i * 2); });
        b.hold = [null, STICK]; b.face = Math.sin(t * 0.6) * 0.5; b.look = 0.05;
        d.sleep = at(t, 1, 2); d.low = 0.6 * at(t, 1, 2);
      }) };
    },
    // 4 "You are not a sheep!"
    (g) => {
      field(g, [['p', -2.5, -1.5, 1.2], ['p', 2.4, -1.7, 1.2], ['p', 0.2, -2.8, 1.25]]);
      const w = wolf(g, 0.75, 0.35, -0.55, 1.5), all = flock(g, [[-1.15, 1.1, 0.75, 0.8], [-1.6, -0.3, 0.8]], 1), lamb = all[0], c = cast({ wolf: w }, all), oh = [0, 1].map(() => sign(g, '!', 0.6));
      dress(w);
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const see = at(t, 2.4, 0.4), cry = calm ? 1 : Math.max(0, Math.sin(t * 4)), hop = see * Math.abs(Math.sin(t * 4)) * 0.1;
        w.bark = mix(0.35, 0.8, at(t, 0.8, 0.8)); w.look = 0.05; w.face = -0.25 * see + Math.sin(t * 0.8) * 0.08;
        graze(lamb, 1 - at(t, 1.4, 0.6)); lamb.look = 0.28 * at(t, 1.4, 0.6); lamb.face = 0.15;
        lamb.root.position.set(-1.05 - 0.3 * see, hop, 1.15);
        lamb.baa(see * (0.3 + 0.7 * cry));
        oh.forEach((m, i) => { m.position.set(-1.55 + i * 0.36, 1.95 + Math.sin(t * 2 + i) * 0.05, 1.2); m.material.opacity = see * (0.6 + 0.4 * cry); });
        graze(all[1], 1 - at(t, 3.4, 0.5), t); all[1].face = 0.3 * at(t, 3.4, 0.5);
      }) };
    },
    // 5 "Baa! Baa!" "Woof!"
    (g) => {
      field(g, [['p', -2.5, -1.4, 1.2], ['p', -1.4, -2.4, 1.3], ['s', 2.9, -0.4, 1]]);
      const w = wolf(g, -0.8, 0.75, 0.75, 1.05), b = boy(g, 2.0, -0.35, -0.9), d = prowler('dog', g, 1.2, 0, 1.25, -1.35, 0.95), all = flock(g, [[-2.35, 0.95, 1.2], [-1.55, -0.4, 0.9], [0.35, -0.95, -0.2]], 0.88), c = cast({ wolf: w, shepherd: b, dog: d }, all), coat = dress(w);
      const woofs = [0, 1].map(() => sign(g, '!', 0.5));
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const run = clamp01(t / 2), go = Math.min(1, (1 - run) * 6), slip = at(t, 2.2, 0.8);
        all.forEach((s, i) => { const cry = calm ? 0.8 : Math.max(0, Math.sin(t * 4.4 + i * 2.1)); graze(s, 0); s.look = 0.15 + 0.12 * cry; s.baa(cry); s.root.position.y = 0.09 * cry; });
        const woof = calm ? 0.9 : Math.max(0, Math.sin(t * 6));
        d.root.position.set(mix(2.2, 1.45, run), Math.abs(Math.sin(t * 9)) * 0.1 * go + 0.06 * woof * (1 - go), mix(1.5, 1.3, run));
        d.step(t, 11, go); d.bark = woof; d.look = 0.1 * woof;
        b.root.position.set(mix(2.5, 2.1, run), Math.abs(Math.sin(t * 8)) * 0.06 * go, mix(-0.75, -0.35, run));
        b.step(t, 9, 0.9 * go); b.hold = [[-0.44, 1.0, 0.4], STICK]; b.say(0.8 * woof);
        woofs.forEach((m, i) => { m.position.set(1.0 + i * 0.32, 1.95 + Math.sin(t * 2 + i) * 0.05, 1.4); m.material.opacity = 0.4 + 0.6 * woof; });
        // He is found out: the hood slides off his ears.
        w.low = 0.35 * slip; w.droop = 0.8 * slip; w.look = 0.05; w.root.position.x = -0.8 - 0.15 * slip + Math.sin(t * 29) * 0.007 * slip;
        w.bark = 0.45 * slip; w.face = Math.sin(t * 2) * 0.35 * slip;
        coat.hood.position.set(0.1 * slip, -0.1 * slip, -0.3 * slip); coat.hood.rotation.x = -0.6 * slip; coat.coat.rotation.z = -0.16 * slip;
      }) };
    },
    // 6 Far away
    (g) => {
      field(g, [['p', -2.6, -1.0, 1.15], ['p', -1.0, -2.6, 1.25], ['s', 1.2, 2.3, 1]]);
      const w = wolf(g, -1.9, -0.6, -2.2, 0.8), b = boy(g, 1.35, 0.35, -0.75), d = prowler('dog', g, 0.45, 0, 0.95, -0.9, 0.85), all = flock(g, [[2.3, 1.25, -0.8], [2.35, -0.55, -0.7], [1.2, -1.2, -0.5]], 0.85), c = cast({ wolf: w, shepherd: b, dog: d }, all);
      pelt(g, -0.75, 0, 1.35, 0.7);
      return { sky: 'dusk', view: VIEW, ...play(c, (t, calm) => {
        const k = clamp01((t - 0.2) / 3.4), go = Math.min(1, (1 - k) * 8), woof = calm ? 0.8 : Math.max(0, Math.sin(t * 5)) * (Math.sin(t * 0.8) > -0.2 ? 1 : 0);
        // Away behind the trees; from there he looks back, tail between his legs.
        w.root.position.set(mix(-0.9, -1.75, k), Math.abs(Math.sin(t * 9)) * 0.1 * go, mix(0.9, -1.75, k));
        w.root.scale.setScalar(mix(1, 0.58, k));
        w.root.rotation.y = -2.5; w.step(t, 10, go); w.droop = 1; w.low = 0.3; w.face = 0.7 * Math.max(0, Math.sin(t * 0.9));
        d.bark = woof; d.look = 0.08; d.root.position.y = 0.05 * woof;
        b.hold = [[-0.5, 1.28 + Math.sin(t * 6) * 0.05, 0.2], STICK]; b.look = 0.06; b.face = 0;
        all.forEach((s, i) => { graze(s, 0); s.look = 0.06; s.face = 0.2 * Math.sin(t * 0.8 + i * 2); });
      }) };
    },
  ];
});
