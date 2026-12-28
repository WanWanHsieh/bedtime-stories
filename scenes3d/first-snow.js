// 3D scenes for 〈第一場雪〉: snow outside the window, a snowman, and a warm bed.
Art3D.add('first-snow', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, curve, slab, softCone, glow, zzz, burst, play, bunny, fox, room, bed, cottage, pine, snowfall, island, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const SNOW = '#f3f7ff';
  const land = (x, z) => flat(x, z) * 0.7;
  const firs = (g, spots) => spots.forEach(([x, z, s]) => {
    const p = pine(g, x, land(x, z), z, s);
    for (const [r, h, y] of [[0.72, 0.95, 0.4], [0.57, 0.85, 0.92], [0.41, 0.75, 1.4]]) mesh(softCone(r * 0.85, h * 0.73), SNOW, 0, y + h * 0.3, 0, p);
  });
  const WOODS = [[-2.8, -0.7, 0.95], [-1.9, -2.0, 1.15], [-0.4, -2.7, 1.05], [1.2, -2.6, 1.15], [2.6, -1.3, 0.95]];
  const ground = (g, trees = WOODS) => {
    island(g, land, '#dbe5f6', '#ffffff');
    firs(g, trees);
    for (const [x, z, r] of [[-2.6, 1.5, 0.3], [2.6, 1.4, 0.34], [-0.6, 2.8, 0.22]]) ball(g, SNOW, r, x, land(x, z), z, 1.5, 0.5, 1);
  };
  const home = (g, x, z, turn, size) => {
    const h = cottage(g, x, z, turn, size);
    mesh(softCone(1.12, 0.98), SNOW, 0, 1.48, 0, h);
    slab(h, SNOW, 0.3, 0.1, 0.3, 0.55, 2.28, -0.2, 0.05);
    return h;
  };
  // A snowman; parts can be put on one by one (scale them from 0).
  const snowman = (g, x, y, z, size = 1) => {
    const m = group(g, x, y, z);
    m.scale.setScalar(size);
    ball(m, SNOW, 0.62, 0, 0.55, 0);
    const head = group(m, 0, 1.4, 0);
    ball(head, SNOW, 0.42, 0, 0, 0);
    const face = group(head);
    for (const s of [-1, 1]) ball(face, clay(COL.ink, { roughness: 0.3 }), 0.052, s * 0.15, 0.09, 0.375);
    curve(face, 0, -0.1, 0.385, 0.13, true, 0.02);
    for (const s of [-1, 1]) ball(face, clay(COL.blush, { transparent: true, opacity: 0.7 }), 0.065, s * 0.26, -0.05, 0.31, 1, 0.7, 0.35).castShadow = false;
    const nose = group(head, 0, -0.01, 0.38);
    mesh(softCone(0.075, 0.46), '#f2853a', 0, 0, 0, nose).rotation.x = Math.PI / 2;
    const scarf = group(m, 0, 1.08, 0);
    const loop = mesh(new T.TorusGeometry(0.34, 0.095, 14, 40), '#dc4b45', 0, 0, 0, scarf);
    loop.rotation.x = Math.PI / 2;
    slab(scarf, '#dc4b45', 0.19, 0.52, 0.08, 0.2, -0.27, 0.5, 0.04).rotation.set(-0.12, 0.3, 0.12);
    for (const h of [-0.4, -0.48]) slab(scarf, COL.cream, 0.2, 0.035, 0.085, 0.2 - h * 0.12 - 0.03, h, 0.52, 0.015).rotation.set(-0.12, 0.3, 0.12);
    const arms = [-1, 1].map((s) => {
      const a = group(m, s * 0.52, 0.78, 0);
      limb(a, COL.trunk, 0.035, [0, 0, 0], [s * 0.5, 0.26, 0.08]);
      limb(a, COL.trunk, 0.024, [s * 0.36, 0.19, 0.06], [s * 0.42, 0.38, 0.06]);
      return a;
    });
    const buttons = group(m);
    for (const [h, d] of [[0.72, 0.59], [0.5, 0.62], [0.29, 0.56]]) ball(buttons, COL.ink, 0.045, 0, h, d);
    return { root: m, head, face, nose, scarf, arms, buttons };
  };
  // Snow seen through the window of room(), on its glass.
  const snowyWindow = (g, extra) => {
    const w = group(g, -1.15, 1.95, -3.0);
    w.rotation.y = 0.36;
    const white = new T.MeshBasicMaterial({ color: '#ffffff' });
    const dots = Array.from({ length: 26 }, (_, i) => { const d = ball(w, white, 0.018 + (i % 3) * 0.006, 0, 0, 0.05, 1, 1, 0.3); d.castShadow = d.receiveShadow = false; return d; });
    slab(w, SNOW, 1.02, 0.12, 0.05, 0, -0.51, 0.04, 0.02);
    extra?.(w);
    return (t) => dots.forEach((d, i) => {
      const a = (Math.abs(Math.sin(i * 12.9898 + 4) * 43758.5453) + t * (0.07 + (i % 4) * 0.012)) % 1;
      d.position.set(((i * 0.617) % 1 - 0.5) * 0.94 + Math.sin(t + i) * 0.02, 0.5 - a * 0.96, 0.05);
    });
  };
  // Little clouds of breath from a cold nose at x, y, z.
  const breath = (g) => {
    const all = [0, 1].map(() => { const b = ball(g, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true }), 0.1, 0, 0, 0); b.castShadow = b.receiveShadow = false; return b; });
    return (t, x, y, z, way, on) => all.forEach((b, i) => {
      const a = (t * 0.4 + i * 0.5) % 1;
      b.position.set(x + way * a * 0.35, y + a * 0.18, z + a * 0.3);
      b.scale.setScalar(0.4 + a);
      b.material.opacity = Math.sin(a * Math.PI) * 0.45 * on;
    });
  };
  const bounce = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  return [
    // 1 The first snow!
    (g) => {
      room(g, { wall: '#7d8fc0', rug: '#d98f6a' });
      const flakes = snowyWindow(g);
      slab(g, '#a87850', 1.0, 0.4, 0.75, -0.1, 0.2, -1.6, 0.1);
      ball(g, '#e6a05f', 0.44, -0.1, 0.42, -1.6, 1.05, 0.22, 0.8);
      slab(g, '#8a6244', 0.75, 1.5, 0.45, 1.9, 0.75, -1.6);
      for (const h of [0.35, 0.8, 1.25]) for (const [i, color] of ['#e08a7a', '#7fb2d9', '#f0c667', '#8fc08a'].entries()) slab(g, color, 0.11, 0.3, 0.1, 1.68 + i * 0.14, h, -1.38, 0.02);
      const c = { bunny: bunny(g, -0.1, 0.46, -1.55, -2.2, 1.15) };
      return { view: () => ({ y: 3.2, z: 9.2, look: 1.5 }), ...play(c, (t) => {
        flakes(t);
        // Looks out, then turns round to us: snow!
        const turn = at(t, 2.6, 0.7), k = clamp01((t - 3.4) / 1.8);
        const back = at(t, 7, 1); // and back to the window
        c.bunny.root.rotation.y = mix(mix(-2.2, -0.35, turn), -1.35, back);
        c.bunny.look = 0.2;
        c.bunny.face = -0.3 * back;
        c.bunny.root.position.y = 0.46 + bounce(k, 4, 0.22);
        c.bunny.reach = 0.35 * (1 - turn) + 0.6 * turn;
        c.bunny.open = 0.4 * turn * (1 - back);
      }) };
    },
    // 2 Outside with Luna
    (g) => {
      ground(g, [WOODS[2], [0.9, -2.8, 1.1], WOODS[4]]);
      home(g, -1.9, -0.7, 0.45, 0.95);
      const snow = snowfall(g);
      const c = { bunny: bunny(g, -1.05, 0, 0.95, 0.9, 1.2), fox: fox(g, 'sit', 1.15, 0, 0.9, -0.55, 1.15) };
      return { sky: 'snow', view: NEAR, ...play(c, (t) => {
        snow(t);
        const k = clamp01((t - 0.3) / 2), stop = at(t, 2.3, 0.6), ha = at(t, 3.2, 0.6);
        c.bunny.root.position.set(mix(-1.05, -0.4, k), bounce(k, 3, 0.35), mix(0.95, 1.05, k));
        c.bunny.root.rotation.y = mix(0.95, 0.4, stop);
        c.bunny.reach = 0.65 * stop;
        c.bunny.open = 0.35 * stop;
        c.bunny.look = 0.3 * stop + Math.sin(t * 12) * 0.03 * ha;
        c.fox.look = 0.3 * at(t, 1, 0.8) + Math.sin(t * 11) * 0.03 * ha;
        c.fox.root.position.y = Math.abs(Math.sin(t * 5)) * 0.07 * ha;
      }) };
    },
    // 3 Two big balls of snow
    (g) => {
      ground(g);
      const snow = snowfall(g);
      const c = { bunny: bunny(g, -2, 0, 1.3, 1.35, 1.15), fox: fox(g, 'walk', 2.2, 0, 0.4, -1.45, 0.85) };
      // Balls with little dents, so one can see them roll, and the track they leave.
      const roller = (z) => {
        const b = group(g, 0, 0, z);
        ball(b, SNOW, 1, 0, 0, 0);
        for (let i = 0; i < 9; i++) {
          const h = 1 - (2 * (i + 0.5)) / 9, a = i * 2.4, r = Math.sqrt(1 - h * h);
          const d = ball(b, '#d3def2', 0.17, Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, h * 0.97, 1, 1, 0.3);
          d.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(Math.cos(a) * r, Math.sin(a) * r, h));
          d.castShadow = false;
        }
        const track = ball(g, '#c9d6ee', 1, 0, 0, z, 1, 1, 1);
        track.castShadow = false;
        return (from, x, r) => {
          b.position.set(x, r * 0.93 + land(x, z), z);
          b.scale.setScalar(r);
          b.rotation.z = -(x - from) / 0.4;
          track.position.set((from + x) / 2, 0.01, z);
          track.scale.set(Math.abs(x - from) / 2 + 0.05, 0.05, 0.22);
        };
      };
      const big = roller(1.3), small = roller(0.35);
      return { sky: 'snow', view: NEAR, ...play(c, (t) => {
        snow(t);
        const k = clamp01(t / 11), j = clamp01(t / 9);
        const r = mix(0.28, 0.68, k), x = mix(-1.7, -0.25, k), q = mix(0.2, 0.44, j), y = mix(1.15, 0.7, j);
        big(-1.7, x, r);
        small(1.15, y, q);
        const push = 1 - at(t, 10.6, 0.5), trot = 1 - at(t, 8.6, 0.5);
        c.bunny.root.position.set(x - r - 0.6, Math.abs(Math.sin(t * 5)) * 0.07 * push, 1.3);
        c.bunny.reach = mix(0.5, 0.42 + Math.sin(t * 3) * 0.1, push);
        c.bunny.root.rotation.y = mix(0.7, 1.3, push);
        c.fox.root.position.set(y + q + 0.85, 0, 0.35);
        c.fox.step(t, 7, 0.45 * trot);
        c.fox.look = -0.12 * trot;
        c.fox.root.rotation.y = mix(-0.95, -1.45, trot);
      }) };
    },
    // 4 A red scarf and a long orange nose
    (g) => {
      ground(g);
      const snow = snowfall(g), man = snowman(g, 0, 0, 0.35, 1.3);
      const c = { bunny: bunny(g, -1.55, 0, 1.05, 0.75, 1.15), fox: fox(g, 'sit', 1.65, 0, 1.0, -0.65, 1.1) };
      const spark = burst(g, 0, 1.8, 1.0, 1.0, '#fff0b8');
      const pop = (o, t, start) => o.scale.setScalar(Math.max(0.001, at(t, start, 0.4) * (1 + Math.sin(clamp01((t - start) / 0.8) * Math.PI) * 0.25)));
      return { sky: 'snow', view: NEAR, ...play(c, (t) => {
        snow(t);
        const fall = clamp01((t - 0.3) / 0.7);
        man.head.position.y = mix(2.7, 1.4, fall * fall);
        pop(man.head, t, 0);
        [man.face, man.buttons, man.scarf, man.nose, ...man.arms].forEach((o, i) => pop(o, t, [1.3, 1.6, 2.2, 3.1, 1.9, 1.9][i]));
        spark((t - 3.3) / 1.4);
        const glad = at(t, 3.6, 0.6);
        c.bunny.reach = 0.7 * glad + 0.45 * at(t, 1.2, 0.4) * (1 - glad);
        c.bunny.root.position.y = Math.abs(Math.sin(t * 4)) * 0.12 * glad;
        c.bunny.look = c.fox.look = 0.22;
        c.fox.root.position.y = Math.abs(Math.sin(t * 4 + 1)) * 0.08 * glad;
      }) };
    },
    // 5 Cold noses: "Good night, Bunny." "Good night, Luna."
    (g) => {
      ground(g, [WOODS[0], WOODS[1], WOODS[2]]);
      home(g, 1.85, -0.7, -0.35, 1.0);
      snowman(g, -0.6, 0, -0.75, 0.95);
      const snow = snowfall(g);
      const c = { bunny: bunny(g, 0.9, 0, 1.2, -0.7, 1.1), fox: fox(g, 'walk', -1.05, 0, 1.3, 0.9, 1) };
      const b1 = breath(g), b2 = breath(g);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        snow(t);
        const k = clamp01((t - 4) / 3), j = clamp01((t - 4.4) / 3.2), cold = 1 - at(t, 3.2, 0.6);
        // A shiver, then each goes home and turns round once more to wave.
        const x = mix(0.9, 1.5, k), z = mix(1.2, 0.75, k), fx = mix(-1.05, -2.0, j);
        c.bunny.root.position.set(x + Math.sin(t * 38) * 0.012 * cold, bounce(k, 5, 0.25), z);
        c.bunny.root.rotation.y = mix(mix(-0.7, 1.9, at(t, 3.5, 0.5)), -0.75, at(t, 7.2, 0.7));
        c.bunny.reach = 0.35 * cold + at(t, 7.8, 0.5) * (0.8 + Math.sin(t * 5) * 0.2);
        c.fox.root.position.set(fx, 0, 1.3);
        c.fox.step(t, 8, 0.5 * Math.min(1, j * 8, (1 - j) * 8));
        c.fox.root.rotation.y = mix(mix(0.9, -1.4, at(t, 3.8, 0.6)), 0.95, at(t, 7.8, 0.8));
        c.fox.look = 0.12;
        b1(t, x - 0.2, 1.05, z + 0.5, -1, cold);
        b2(t + 0.6, fx + 0.65, 1.0, 1.9, 1, cold);
      }) };
    },
    // 6 "Good night, snowman."
    (g) => {
      room(g, { wall: '#5f6aa8', rug: '#c98a6a' });
      const flakes = snowyWindow(g, (w) => {
        const m = snowman(w, 0.24, -0.47, 0.08, 0.36);
        m.root.scale.z = 0.09; // flat against the glass
      });
      const b = bed(g, 0.75, -0.3, -0.12, '#7c8fd1');
      slab(g, '#8a6244', 0.55, 0.6, 0.5, 2.25, 0.3, -1.2);
      ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.7 }), 0.2, 2.25, 0.82, -1.2, 1, 0.9, 1);
      glow(g, '#ffc46b', 2, 0.3).position.set(2.25, 0.85, -0.9);
      const c = { bunny: bunny(b, 0, 0.12, -0.55, 0, 1.05) };
      const z = zzz(g, 1.25, 2.2, 0.1, 0.9);
      return { view: NEAR, ...play(c, (t) => {
        flakes(t);
        c.bunny.face = -0.75 * at(t, 0.5, 0.8) * (1 - at(t, 4.8, 1));
        c.bunny.look = 0.12;
        c.bunny.sleep = at(t, 5, 1.8);
        z(t, at(t, 6.8, 1));
      }) };
    },
  ];
});
