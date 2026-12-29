// 3D scenes for 〈安德魯克里斯與獅子〉: a cave, a thorn, and an old friend in the arena.
Art3D.add('androcles-and-lion', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, glow, heart, sign, yawner, burst, play, person, lion, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.3 });
  const andro = (g, x, z, turn, size = 1.15) => {
    const a = person('androcles', g, x, 0, z, turn, size, { hair: '#4a3024', top: '#efe3c8', legs: '#d9b48a', shoes: '#8a5c3a' });
    mesh(new T.TorusGeometry(0.232, 0.03, 8, 32), '#a8623c', 0, 0.56, 0, a.body).rotation.x = Math.PI / 2;
    a.say = yawner(a.head, -0.14, 0.33, 0.085);
    a.say(0);
    return a;
  };
  const thorn = (parent) => { const m = group(parent); const s = mesh(softCone(0.065, 0.42), '#3f2a22', 0, -0.2, 0, m); s.castShadow = true; return m; };
  // What the lion's tongue touches; tongue.show(k)
  const tongueOf = (l) => {
    const m = ball(l.head, '#f08a96', 0.075, 0, -0.27, 0.56, 1, 0.4, 1.5);
    return Object.assign(group(l.head, 0, -0.27, 0.64), { show: (k) => m.scale.set(Math.max(0.001, k), Math.max(0.001, 0.4 * k), Math.max(0.001, 1.5 * k)) });
  };
  // Where a point of one thing is in the measure of someone's body; both must stand where they are now.
  const p = new T.Vector3();
  const reach = (a, thing) => { thing.getWorldPosition(p); a.body.updateWorldMatrix(true, false); return a.body.worldToLocal(p).toArray(); };
  const rock = (g, x, y, z, r, i = 0) => ball(g, ['#7d7688', '#6d6679', '#8b8496'][i % 3], r, x, y, z, 1.15, 0.95, 1);
  const forest = (g) => {
    const land = (x, z) => flat(x, z) * 0.35;
    island(g, land, '#5f8f4a');
    // The cave: a heap of rock with a dark hole.
    [[0.9, 0.7, -1.7, 1.25], [-0.55, 0.75, -1.75, 1.1], [0.2, 1.75, -1.85, 1.2], [1.75, 0.45, -1.35, 0.85], [-1.3, 0.35, -1.45, 0.75], [1.2, 1.7, -1.9, 0.8]].forEach(([x, y, z, r], i) => rock(g, x, y, z, r, i));
    ball(g, '#241d2c', 0.88, 0.2, 0.55, -0.72, 0.95, 1.25, 0.3);
    meadow(g, land, [['p', -2.6, -1.0, 1.15], ['p', -2.3, -2.2, 1.35], ['p', 2.7, -1.0, 1.15], ['p', 2.3, -2.3, 1.35], ['p', -2.9, 0.6, 0.95], ['m', 2.4, 1.2, 1.3], ['m', 2.1, 1.6, 1], ['g', -1.2, 2.6], ['g', 1.0, 2.8], ['s', -1.9, 1.6, 1.3], ['s', 1.4, 0.2, 1.1]]);
  };
  // Inside: rocks around the back, open on the right where the lion comes in, and a small fire.
  const cave = (g) => {
    mesh(new T.CylinderGeometry(3.4, 3.1, 0.4, 64), '#6a6072', 0, -0.2, 0, g);
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (1.02 + i * 0.12);
      rock(g, Math.cos(a) * 2.95, 0.55, Math.sin(a) * 2.7, 0.78, i);
      rock(g, Math.cos(a) * 2.95, 1.6, Math.sin(a) * 2.75, 0.8, i + 1);
      rock(g, Math.cos(a) * 2.6, 2.6, Math.sin(a) * 2.6, 0.8, i + 2);
    }
    for (const [x, z, r] of [[-2.6, 1.2, 0.2], [2.7, 1.4, 0.24], [-2.2, 1.7, 0.13], [2.9, 0.6, 0.3]]) rock(g, x, 0.06, z, r);
    const F = [0.1, -0.9];
    for (const a of [0.3, 1.4, 2.5]) limb(g, '#7a4f34', 0.06, [F[0] - Math.cos(a) * 0.35, 0.06, F[1] - Math.sin(a) * 0.35], [F[0] + Math.cos(a) * 0.35, 0.16, F[1] + Math.sin(a) * 0.35]);
    for (let i = 0; i < 8; i++) rock(g, F[0] + Math.cos((i / 8) * TAU) * 0.48, 0.05, F[1] + Math.sin((i / 8) * TAU) * 0.48, 0.11, i);
    const flames = [[0, 0.42, 0.2, '#ff9a3c'], [-0.12, 0.3, 0.13, '#ff7a3c'], [0.13, 0.32, 0.13, '#ffb84a'], [0, 0.33, 0.12, '#ffe08a']].map(([x, y, r, c], i) => { const m = ball(g, new T.MeshBasicMaterial({ color: c }), r, F[0] + x, y, F[1] + (i === 3 ? 0.12 : 0), 0.8, 1.6, 0.8); m.castShadow = false; return m; });
    const l = new T.PointLight('#ffb870', 16, 9, 1.4), near = new T.PointLight('#ffdcb0', 7, 9, 1.4), h = glow(g, '#ff9a4a', 2.6, 0.45);
    l.position.set(F[0], 1.3, F[1] + 0.4); near.position.set(0, 2.6, 3.2); h.position.set(F[0], 0.5, F[1] + 0.1);
    g.add(l, near);
    return (t, calm) => flames.forEach((m, i) => (m.scale.y = 1.6 + (calm ? 0 : Math.sin(t * 4 + i * 1.7) * 0.16)));
  };
  // The arena: sand, a wall and rows of people. cheer(t, k): how wild they are.
  const arena = (g) => {
    island(g, () => 0, '#e6cd96', '#efdcae');
    const back = (r, h, y, color) => { const m = mesh(new T.CylinderGeometry(r, r, h, 60, 1, true, Math.PI * 0.6, Math.PI * 0.8), clay(color, { side: T.DoubleSide }), 0, y, 0, g); m.castShadow = false; return m; };
    const step = (r0, r1, y, color) => { const m = mesh(new T.CylinderGeometry(r0, r1, 0.01, 60, 1, true, Math.PI * 0.6, Math.PI * 0.8), clay(color, { side: T.DoubleSide }), 0, y, 0, g); m.castShadow = false; };
    back(2.75, 1.0, 0.5, '#d9b683'); step(2.75, 3.1, 1.0, '#c9a26c');
    back(3.1, 0.55, 1.27, '#d2ac78'); step(3.1, 3.45, 1.55, '#c9a26c');
    back(3.45, 0.75, 1.9, '#d9b683');
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.14 + i * 0.12); slab(g, '#c49a63', 0.16, 1.05, 0.12, Math.cos(a) * 2.72, 0.52, Math.sin(a) * 2.72, 0.03).rotation.y = -a - Math.PI / 2; }
    const COATS = ['#d9604f', '#4f86c4', '#e0a53c', '#7a9f5c', '#a86fb4', '#e58fae'], HAIR = ['#4a3024', '#2f2a34', '#a8622e', '#e0c084'], SKIN = ['#f6cfae', '#d9a47c', '#a8714d'];
    const crowd = [];
    for (const [r, y, n, from] of [[2.93, 1.0, 9, 1.13], [3.28, 1.55, 10, 1.12]]) for (let i = 0; i < n; i++) {
      const a = Math.PI * (from + (i / (n - 1)) * (2 - 2 * (from - 1) - 1)), m = group(g, Math.cos(a) * r, y, Math.sin(a) * r), j = crowd.length;
      m.rotation.y = -a - Math.PI / 2;
      ball(m, COATS[(j * 5) % 6], 0.17, 0, 0.14, 0, 1, 1.15, 0.8);
      ball(m, SKIN[(j * 2) % 3], 0.15, 0, 0.42, 0.02);
      ball(m, HAIR[(j * 3) % 4], 0.155, 0, 0.46, -0.03, 1, 0.95, 0.95);
      for (const s of [-1, 1]) ball(m, COL.ink, 0.019, s * 0.055, 0.43, 0.165);
      m.high = y; m.a = a;
      crowd.push(m);
    }
    for (const a of [1.2, 1.8]) { const x = Math.cos(Math.PI * a) * 3.45, z = Math.sin(Math.PI * a) * 3.45; limb(g, '#8a5c3a', 0.03, [x, 2.1, z], [x, 3.3, z]); mesh(softCone(0.18, 0.6, 3), '#c9475a', x + 0.03, 3.1, z, g).rotation.z = -Math.PI / 2; }
    return { crowd, cheer: (t, k) => crowd.forEach((m, i) => (m.position.y = m.high + Math.abs(Math.sin(t * 5 + i * 1.7)) * 0.14 * k)) };
  };
  // Lying down on all fours: call after the lion has moved. k 0–1
  const DOWN = 0.425;
  const crouch = (l, k) => { l.body.position.y -= DOWN * k; l.legs.forEach((m) => (m.rotation.x = mix(m.rotation.x, -1.4, k))); };
  return [
    // 1 Hiding in a dark cave
    (g) => {
      forest(g);
      const c = { androcles: andro(g, 0.2, 0.2, 0, 1.05) };
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        // He runs in from the left, looks back, and creeps to the hole.
        const k = clamp01(t / 2.4), inn = at(t, 3.2, 1.4), a = c.androcles, back = Math.sin(clamp01((t - 2.3) / 1.2) * Math.PI);
        a.root.position.set(mix(mix(-2.3, 0.1, k), 0.2, inn), Math.abs(Math.sin(t * 9)) * 0.08 * Math.min(1, (1 - k) * 8), mix(mix(1.7, 0.9, k), -0.12, inn));
        a.root.rotation.y = mix(1.3, 0, at(t, 2.4, 0.8));
        a.step(t, 9, 0.9 * Math.min(1, (1 - k) * 8) + 0.4 * Math.sin(inn * Math.PI));
        a.face = -0.7 * back + Math.sin(t * 0.9) * 0.6 * at(t, 5, 0.8); // is anyone coming?
        a.sit = 0.35 * at(t, 4.4, 0.6);
        const hug = at(t, 4.4, 0.6);
        a.hold = hug > 0.01 ? [[mix(-0.34, 0.12, hug), mix(0.56, 0.78, hug), mix(0.14, 0.34, hug)], [mix(0.34, -0.12, hug), mix(0.56, 0.72, hug), mix(0.14, 0.38, hug)]] : null;
        a.root.position.x += Math.sin(t * 27) * 0.005 * hug;
      }) };
    },
    // 2 A lion with a thorn in its paw
    (g) => {
      const fire = cave(g), c = { androcles: andro(g, -1.75, 0.75, 1.0), lion: lion(g, 'walk', 1.05, 0, 0.95, -1.1, 1.05) }, th = thorn(c.lion.legs[1]), ow = burst(g, 0.6, 0.75, 1.75, 0.35, '#ff9a8a');
      th.position.set(0.07, -0.53, 0.12); th.rotation.set(0, -0.7, 1.9); // it sticks out to the front
      return { noMoon: true, view: VIEW, ...play(c, (t, calm) => {
        fire(t, calm);
        const k = clamp01(t / 3), go = Math.min(1, (1 - k) * 8), n = t % 5, roar = at(n, 0, 0.4) * (1 - at(n, 1.8, 0.5)), l = c.lion, a = c.androcles;
        l.root.position.set(mix(1.95, 1.05, k), Math.abs(Math.sin(t * 3)) * 0.07 * go, mix(0.5, 0.95, k));
        l.step(t, 6, 0.8 * go);
        l.roar = roar; l.look = 0.2 * roar - 0.18 * (1 - roar);
        l.droop = 0.7 * (1 - roar);
        ow(!calm && k === 1 ? (n - 3) / 0.9 : -1);
        const scared = 1 - 0.55 * at(t, 7, 1.5);
        a.root.position.x = mix(-1.35, -1.8, at(t, 0.6, 0.6)) + Math.sin(t * 29) * 0.006 * scared;
        a.say(0.8 * scared);
        a.look = 0.05; a.face = 0.12;
        a.hold = [[-0.3, mix(0.8, 1.02, scared), 0.42], [0.3, mix(0.8, 1.02, scared), 0.42]];
      }, () => { // the sore paw stays in the air
        c.lion.legs[1].rotation.x = -0.95;
      }) };
    },
    // 3 Out with the thorn
    (g) => {
      const fire = cave(g), c = { androcles: andro(g, -0.5, 1.0, 1.2), lion: lion(g, 'lie', 1.05, 0, 0.5, -1.05, 1.1) }, l = c.lion, a = c.androcles;
      const tongue = tongueOf(l), paw = group(l.arms[1], 0, -0.05, 0.8), th = thorn(g), love = heart(g, 0.1, 2.75, 0.6, 0.5), from = new T.Vector3(), hand = [0.3, 0.8, 0.42];
      return { noMoon: true, view: VIEW, ...play(c, (t, calm) => {
        fire(t, calm);
        const out = clamp01((t - 1.8) / 0.5), lick = at(t, 3.6, 0.7), rub = Math.sin(t * 4) * lick;
        l.look = mix(-0.05, 0.02, lick) + rub * 0.06;
        l.face = mix(0.3, 0.0, lick);
        l.droop = 0.6 * (1 - at(t, 2.4, 0.4));
        l.roar = 0.5 * Math.sin(clamp01((t - 1.8) / 0.7) * Math.PI);
        tongue.show(lick);
        l.sleep = 0;
        l.update(t);
        l.arms[1].rotation.x = -0.95 * (1 - at(t, 2.7, 0.8));
        // Both hands at the thorn; then one hand is held out to be licked.
        const q = reach(a, paw), m = reach(a, tongue), free = at(t, 2.5, 0.6);
        a.root.rotation.x = 0.08;
        a.look = -0.12; a.face = 0.05;
        a.hold = [
          [mix(q[0] - 0.12, -0.32, free), mix(q[1], 0.58, free), mix(q[2] - 0.05 - 0.16 * out, 0.16, free)],
          q.map((v, i) => mix(v - (i === 2 ? 0.05 + 0.16 * out : 0), mix(hand[i], m[i], lick), free)),
        ];
      }, (t) => {
        l.arms[1].rotation.x = -0.95 * (1 - at(t, 2.7, 0.8));
        const f = clamp01((t - 2.4) / 0.7), out = clamp01((t - 1.8) / 0.5);
        g.worldToLocal(paw.getWorldPosition(from));
        const x = from.x - 0.2 * out, z = from.z + 0.08 * out;
        th.position.set(mix(x, -0.35, f), mix(from.y, 0.06, f) + Math.sin(f * Math.PI) * 0.35, mix(z, 2.1, f));
        th.rotation.set(0, 0, mix(-1.7, 1.5 + Math.PI * 2, f));
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 4.6, 0.7) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.75 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
    // 4 In the big arena
    (g) => {
      const { cheer } = arena(g), c = { androcles: andro(g, -1.25, 1.1, 0.9), lion: lion(g, 'walk', 1.55, 0, 0.4, -0.8, 1.05), soldier: person('soldier', g, -2.5, 0, 0.55, 0.9, 1.1, { hair: null, top: '#b8433c', legs: '#d9a47c', shoes: '#6a4a36' }) };
      const s = c.soldier;
      ball(s.head, '#c9b06a', 0.39, 0, 0.07, -0.05, 1.03, 1, 1);
      for (let i = 0; i < 7; i++) ball(s.head, '#d9483f', 0.09, 0, 0.5 - Math.abs(i - 2) * 0.045, 0.2 - i * 0.1, 0.6, 1.3, 1);
      limb(s.body, '#8a5c3a', 0.026, [0.4, 0.02, 0.24], [0.4, 1.85, 0.24]);
      const tip = mesh(softCone(0.07, 0.24), '#c8ccd8', 0.4, 1.85, 0.24, s.body); tip.castShadow = true;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        cheer(t, 0.8);
        const n = t % 5, roar = at(n, 0, 0.4) * (1 - at(n, 1.8, 0.5)), a = c.androcles;
        s.hold = [null, [0.4, 0.86, 0.24]];
        c.lion.root.position.set(1.55 + Math.sin(t * 0.8) * 0.22, 0, 0.45);
        c.lion.step(t, 3, 0.45);
        c.lion.roar = roar; c.lion.look = 0.22 * roar - 0.05;
        a.root.position.x = -1.25 + Math.sin(t * 29) * 0.005;
        a.say(0.6); a.look = 0.04; a.face = 0.1;
        a.hold = [[-0.12, 0.8, 0.36], [0.12, 0.74, 0.4]];
      }) };
    },
    // 5 It was his old friend!
    (g) => {
      const { cheer } = arena(g), c = { androcles: andro(g, -0.95, 1.0, 1.2), lion: lion(g, 'walk', 1.55, 0, 0.5, -1.15, 1.05) }, l = c.lion, a = c.androcles;
      const tongue = tongueOf(l), love = heart(g, 0.0, 2.75, 0.8, 0.55), oh = sign(g, '!', 0.7);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const run = clamp01(t / 1.5), know = at(t, 2.0, 0.4), near = at(t, 3.2, 1.0), low = at(t, 4.0, 0.8), lick = at(t, 4.8, 0.6), rub = Math.sin(t * 4) * lick;
        cheer(t, 0.8 * (1 - at(t, 1.6, 0.4)) + 0.5 * at(t, 6, 1));
        l.root.position.set(mix(mix(2.1, 1.55, run), 0.78, near), Math.abs(Math.sin(t * 9)) * 0.14 * Math.min(1, (1 - run) * 6), mix(mix(0.25, 0.5, run), 0.62, near));
        l.step(t, mix(11, 4, know), 0.9 * Math.min(1, (1 - run) * 6) + 0.5 * Math.sin(near * Math.PI));
        l.roar = 0.8 * (1 - at(t, 1.4, 0.3));
        l.look = 0.0 + rub * 0.06; l.face = 0.35 * Math.sin(clamp01((t - 1.8) / 1.4) * Math.PI);
        tongue.show(lick);
        oh.position.set(1.4, 3.0, 0.6); oh.material.opacity = know * (1 - at(t, 3.4, 0.5));
        l.update(t); crouch(l, low);
        const scared = 1 - at(t, 2.4, 0.7), m = reach(a, tongue);
        a.say(0.8 * scared); a.look = -0.1 * lick;
        a.root.rotation.x = 0.06 * lick;
        const start = [0.3, mix(0.62, 1.0, scared), mix(0.2, 0.42, scared)];
        a.hold = [[-start[0], start[1], start[2]], start.map((v, i) => mix(v, m[i], lick))];
        love.scale.setScalar(Math.max(0.001, 0.55 * at(t, 5.4, 0.7) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.75 + Math.sin(t * 1.4) * 0.06;
      }, (t) => crouch(l, at(t, 4.0, 0.8))) };
    },
    // 6 Free!
    (g) => {
      const { crowd, cheer } = arena(g), c = { androcles: andro(g, -0.55, 1.2, 0.25), lion: lion(g, 'walk', 0.75, 0, 1.0, -0.15, 1.05), emperor: person('emperor', g, 0, 1.0, -2.55, 0, 0.8, { hair: '#8a6244', dress: true, top: '#8a5ab0', shoes: '#c9a24a' }) };
      crowd.forEach((m) => { if (Math.abs(m.position.x) < 0.75) m.visible = false; });
      slab(g, '#c9475a', 1.5, 0.75, 0.1, 0, 0.72, -2.2, 0.04); slab(g, '#c9a26c', 1.6, 0.1, 0.8, 0, 0.98, -2.55, 0.03);
      for (let i = 0; i < 9; i++) { const a = -0.3 + (i / 8) * (Math.PI + 0.6); ball(c.emperor.head, '#d9b03c', 0.07, Math.cos(a) * 0.39, 0.13, Math.sin(a) * 0.36, 1.2, 0.7, 0.8); }
      const PAPER = ['#f58fb0', '#ffd84f', '#8fd3ff', '#a8e08a', '#ffffff'];
      const petals = Array.from({ length: 26 }, (_, i) => { const m = ball(g, PAPER[i % 5], 0.05, 0, 0, 0, 1, 0.25, 0.7); m.castShadow = false; return m; });
      const mane = group(c.lion.body, -0.55, 1.3, 0.3);
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        cheer(t, 1);
        const a = c.androcles, l = c.lion;
        l.look = 0.08; l.face = -0.3 + Math.sin(t * 0.8) * 0.15;
        l.update(t);
        a.root.position.y = 0;
        // One arm high in the air, the other hand on his friend's mane.
        a.hold = [[-0.42 + Math.sin(t * 5) * 0.05, 1.38, 0.1], reach(a, mane)];
        a.look = 0.1; a.say(0.35);
        c.emperor.hold = [null, [0.45, 1.32 + Math.sin(t * 2) * 0.04, 0.2]];
        petals.forEach((m, i) => {
          const k = ((calm ? 0.5 : 1) * t * 0.13 + i * 0.137) % 1, x = -2.7 + ((i * 1.93) % 5.4);
          m.position.set(x + Math.sin(t * 1.3 + i) * 0.2, 4.2 - k * 4.2, -1.2 + ((i * 0.71) % 3.6));
          m.rotation.set(t * 1.2 + i, 0, t + i);
          m.scale.set(...[1, 0.25, 0.7].map((v) => v * Math.min(1, k * 12, (1 - k) * 12) + 0.001));
        });
      }) };
    },
  ];
});
