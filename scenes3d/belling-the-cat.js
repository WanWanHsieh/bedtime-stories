// 3D scenes for 〈誰去幫貓掛鈴鐺〉: a soft-footed cat, a clever idea, and nobody to do it.
Art3D.add('belling-the-cat', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, sign, zzz, thought, rename, play, mouse, cat, catHead, prowler, room }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  // The old living room, seen by mice. The hole is at HOLE, in the wall on the left.
  const HOLE = [-2.05, -2.05];
  const house = (g) => {
    room(g, { wall: '#8d7a9c', rug: '#b5654f', floor: '#96694e' });
    const h = group(g, HOLE[0] * 1.09, 0, HOLE[1] * 1.09);
    h.rotation.y = Math.PI / 4;
    ball(h, '#d9b98f', 0.62, 0, 0.12, 0, 1.12, 1.45, 0.12);
    ball(h, '#2a2036', 0.52, 0, 0.1, 0.06, 1.1, 1.5, 0.1);
    // A grandfather clock with a slow pendulum.
    const k = group(g, 1.0, 0, -2.75);
    k.rotation.y = -0.3;
    slab(k, '#7a5138', 0.8, 2.3, 0.45, 0, 1.15, 0, 0.06);
    slab(k, '#5f3e2c', 0.5, 1.0, 0.05, 0, 0.85, 0.23, 0.04);
    ball(k, '#fff3d8', 0.27, 0, 1.85, 0.22, 1, 1, 0.12);
    limb(k, COL.ink, 0.014, [0, 1.85, 0.27], [0, 2.02, 0.27]);
    limb(k, COL.ink, 0.014, [0, 1.85, 0.27], [0.1, 1.8, 0.27]);
    const swing = group(k, 0, 1.25, 0.28);
    limb(swing, COL.star, 0.014, [0, 0, 0], [0, -0.5, 0]);
    ball(swing, COL.star, 0.1, 0, -0.56, 0, 1, 1, 0.4);
    return (t) => (swing.rotation.z = Math.sin(t * 2) * 0.28);
  };
  const cushion = (g, x, z, size = 1) => {
    ball(g, '#5f86b8', 0.85 * size, x, 0.1, z, 1.15, 0.24, 0.95);
    ball(g, '#7fa3cf', 0.7 * size, x, 0.2, z, 1.1, 0.2, 0.9);
  };
  // A golden bell hanging from x, y, z; swing it with rotation.z
  const bell = (parent, x, y, z, size = 1) => {
    const b = group(parent, x, y, z), gold = clay('#ffcb45', { roughness: 0.35, emissive: '#c98a12', emissiveIntensity: 0.35, side: T.DoubleSide });
    b.scale.setScalar(size);
    mesh(new T.TorusGeometry(0.07, 0.022, 10, 24), gold, 0, -0.05, 0, b);
    const pts = [[0, 0], [0.11, -0.01], [0.17, -0.08], [0.2, -0.24], [0.25, -0.36], [0.31, -0.42], [0.28, -0.43], [0.2, -0.34]].map(([r, h]) => new T.Vector2(r, h - 0.1));
    mesh(new T.LatheGeometry(pts, 40), gold, 0, 0, 0, b);
    ball(b, '#b9791f', 0.075, 0, -0.52, 0);
    return b;
  };
  const NAMES = ['mouse1', 'mouse2', 'mouse3', 'mouse4', 'mouse5'];
  const one = (g, i, x, z, turn, size = 0.85) => rename(mouse(g, x, 0, z, turn, size), NAMES[i]);
  // The old mouse: glasses, a white beard and a walking stick.
  const elder = (a) => {
    for (const s of [-1, 1]) mesh(new T.TorusGeometry(0.085, 0.013, 8, 24), COL.beak, s * 0.12, 0.05, 0.285, a.head);
    limb(a.head, COL.beak, 0.01, [-0.04, 0.06, 0.3], [0.04, 0.06, 0.3]);
    for (const [x, y, r] of [[0, -0.23, 0.1], [-0.09, -0.18, 0.07], [0.09, -0.18, 0.07]]) ball(a.head, '#f6f2ea', r, x, y, 0.21, 1, 1.15, 0.7);
    // In his paw, so it goes up when he raises his arms.
    limb(a.arms[1], '#8a6244', 0.025, [-0.09, -0.42, 0.18], [-0.11, 0.0, 0.15]);
    ball(a.arms[1], '#8a6244', 0.04, -0.11, 0.01, 0.15);
    return a;
  };
  const young = (a) => { mesh(new T.TorusGeometry(0.2, 0.06, 10, 30), '#e2574c', 0, 0.55, 0.04, a.body).rotation.x = Math.PI / 2; return a; };
  // The meeting: five mice around a candle; place 2 is the young one, place 4 the old one.
  const RING = [[-1.75, 0.75, 0.8], [-1.05, -0.35, 0.65], [0.05, -0.6, 0.0], [1.15, -0.3, -0.6], [1.75, 0.8, -0.7]];
  const meeting = (g) => {
    const clock = house(g), all = RING.map(([x, z, turn], i) => one(g, i, x, z, turn, i === 2 ? 0.95 : 1.05));
    young(all[2]); elder(all[4]);
    const c = Object.fromEntries(all.map((a, i) => [NAMES[i], a]));
    return { c, all, clock };
  };
  const candle = (g, x, z) => {
    mesh(new T.CylinderGeometry(0.24, 0.28, 0.06, 28), '#c9a24a', x, 0.03, z, g);
    mesh(new T.CylinderGeometry(0.09, 0.1, 0.36, 24), '#fff6ea', x, 0.22, z, g);
    const flame = ball(g, new T.MeshBasicMaterial({ color: '#ffd98a' }), 0.06, x, 0.5, z, 0.8, 1.5, 0.8);
    flame.castShadow = false;
    const l = new T.PointLight('#ffc877', 4, 5, 1.5), halo = glow(g, '#ffcf85', 1.6, 0.45);
    l.position.set(x, 0.8, z); halo.position.set(x, 0.52, z);
    g.add(l);
    return (t, calm) => { flame.scale.y = 1.5 + (calm ? 0 : Math.sin(t * 3) * 0.12); };
  };
  return [
    // 1 Many mice, and one big cat
    (g) => {
      const clock = house(g);
      cushion(g, 1.35, 0.35, 1.1);
      const c = { cat: cat(g, 1.35, 0.2, 0.35, -0.35, 1.45), mouse1: one(g, 0, -1.72, -1.5, 0.75, 0.85), mouse2: one(g, 1, -2.25, -0.75, 1.0, 0.8), mouse3: one(g, 2, -1.0, -1.85, 0.5, 0.8), mouse4: one(g, 3, -1.75, 0.35, 1.2, 0.85) };
      const z = zzz(g, 1.75, 2.35, 0.6, 1);
      return { view: NEAR, ...play(c, (t) => {
        clock(t);
        // She opens one eye now and then, and all the mice jump.
        const n = t % 9, peep = at(n, 5, 0.4) * (1 - at(n, 7.2, 0.8));
        c.cat.sleep = 1 - peep;
        c.cat.face = -0.4 * peep;
        z(t, 1 - peep);
        ['mouse1', 'mouse2', 'mouse3', 'mouse4'].forEach((m, i) => {
          c[m].root.position.y = hops(clamp01((n - 5.2 - i * 0.05) / 0.4), 1, 0.35);
          c[m].droop = 0.5 + 0.5 * peep;
          c[m].reach = 0.25 + 0.2 * peep;
        });
      }) };
    },
    // 2 Pounce!
    (g) => {
      const clock = house(g);
      const c = { cat: prowler('cat', g, 2.4, 0, 0.9, -1.7, 1.45), mouse1: one(g, 0, -0.9, 0.9, 1.2, 0.85), mouse2: one(g, 1, -1.3, 0.1, 0.9, 0.8) };
      return { view: NEAR, ...play(c, (t) => {
        clock(t);
        // Creep, creep … jump! And they are gone into their hole.
        const k = clamp01(t / 3.2), j = clamp01((t - 3.7) / 0.7), after = at(t, 4.4, 0.5), go = Math.min(1, k * 8, (1 - k) * 8);
        const p = c.cat;
        p.root.position.set(mix(mix(2.45, 1.3, k), 0.3, j), Math.sin(j * Math.PI) * 0.75, mix(mix(1.1, 0.95, k), 0.45, j));
        p.root.rotation.y = mix(-1.55, -2.2 + 1.1 * at(t, 5.6, 0.8), Math.max(j, after));
        p.step(t, 3.2, 0.7 * go + 0.9 * Math.sin(j * Math.PI));
        p.low = Math.max(0.9 * at(t, 0.2, 0.6) * (1 - at(t, 3.7, 0.2)), 0);
        p.look = -0.1 - 0.12 * after;
        const run = clamp01((t - 3.6) / 1.5);
        [[c.mouse1, -0.9, 0.9, -1.9, -2.26], [c.mouse2, -1.3, 0.1, -2.27, -1.9]].forEach(([m, x0, z0, x1, z1], i) => {
          const r = clamp01(run * 1.15 - i * 0.05);
          m.root.position.set(mix(x0, x1, r), hops(r, 5, 0.3), mix(z0, z1, r));
          m.root.rotation.y = mix(mix([1.0, 0.7][i], -2.6, at(t, 3.5, 0.2)), 0.75, at(t, 5.2, 0.4));
          m.droop = at(t, 3.5, 0.2);
          m.open = 0.7 * at(t, 3.5, 0.2) * (1 - at(t, 5.4, 0.4));
          m.look = 0.12 * at(t, 5.4, 0.4);
        });
      }) };
    },
    // 3 "What can we do?"
    (g) => {
      const { c, all, clock } = meeting(g), light = candle(g, 0, 0.75);
      const asks = all.map((a, i) => { const s = sign(g, '?', 0.5); s.position.set(RING[i][0], 1.75, RING[i][1]); return s; });
      return { view: NEAR, ...play(c, (t, calm) => {
        clock(t); light(t, calm);
        // One after the other has an idea; the others shake their heads.
        const turn = Math.floor(t / 2.4) % 5, n = (t % 2.4) / 2.4, up = Math.sin(clamp01(n * 1.1) * Math.PI);
        all.forEach((a, i) => {
          const me = i === turn ? up : 0;
          a.reach = 0.75 * me;
          a.root.position.y = 0.12 * me;
          a.look = 0.1 * me;
          a.face = i === turn ? 0 : Math.sin(t * 5) * 0.28 * up;
          asks[i].material.opacity = 0.25 + 0.75 * me;
          asks[i].position.y = 1.7 + 0.2 * me;
        });
      }) };
    },
    // 4 "Let us hang a bell on the cat!"
    (g) => {
      const { c, all, clock } = meeting(g), light = candle(g, 0, 1.25);
      // He stands on a big spool of thread.
      mesh(new T.CylinderGeometry(0.36, 0.36, 0.08, 32), '#d8b083', 0.05, 0.04, -0.45, g);
      mesh(new T.CylinderGeometry(0.28, 0.28, 0.36, 32), '#5f86b8', 0.05, 0.26, -0.45, g);
      mesh(new T.CylinderGeometry(0.36, 0.36, 0.08, 32), '#d8b083', 0.05, 0.47, -0.45, g);
      const idea = thought(g, 0.95, 3.05, -0.4, 0.78, [0.25, 1.75, -0.2]);
      const h = catHead(idea, 0, 0.08, 0.35);
      h.setLids(0);
      h.head.scale.setScalar(1.15);
      mesh(new T.TorusGeometry(0.27, 0.05, 10, 32), '#e2574c', 0, -0.36, 0.3, idea).rotation.x = Math.PI / 2 - 0.2;
      const ding = bell(idea, 0, -0.4, 0.62, 0.62);
      return { view: () => ({ y: 3.6, z: 11, look: 1.4 }), ...play(c, (t, calm) => {
        clock(t); light(t, calm);
        const jump = at(t, 0.4, 0.4);
        all[2].root.position.set(0.05, 0.51 * jump + hops(clamp01(t / 0.9), 1, 0.4) + Math.abs(Math.sin(t * 4)) * 0.07 * at(t, 1.4, 0.5), mix(-0.6, -0.45, jump));
        all[2].reach = 0.75 + Math.sin(t * 4) * 0.12;
        idea.show(t, at(t, 1.4, 1.4));
        ding.rotation.z = Math.sin(t * 5) * 0.4;
        [0, 1, 3, 4].forEach((i) => { all[i].look = 0.32 * at(t, 1.6, 0.6); all[i].face = [0.35, 0, 0, 0, -0.35][i]; all[i].open = 0.35 * at(t, 2 + i * 0.2, 0.5); });
      }) };
    },
    // 5 "But who will do it?"
    (g) => {
      const { c, all, clock } = meeting(g), light = candle(g, 0, 1.25), ask = sign(g, '?', 0.75);
      return { view: NEAR, ...play(c, (t, calm) => {
        clock(t); light(t, calm);
        const cheer = 1 - at(t, 4, 0.7), old = at(t, 4.6, 0.7);
        all.forEach((a, i) => {
          if (i === 4) return;
          a.root.position.y = Math.abs(Math.sin(t * 5 + i * 1.3)) * 0.32 * cheer;
          a.reach = 0.7 * cheer + Math.sin(t * 9 + i) * 0.08 * cheer;
          a.face = [0.3, 0.75, 0.95, 0.9][i] * old; // all look at the old mouse
          a.droop = 0.5 * old;
        });
        all[4].reach = 0.65 * old;
        all[4].look = 0.05;
        all[4].face = Math.sin(t * 1.1) * 0.2;
        ask.position.set(1.75, 2.0 + Math.sin(t * 1.5) * 0.06, 0.8);
        ask.material.opacity = old;
      }) };
    },
    // 6 Nobody said a word
    (g) => {
      const clock = house(g);
      cushion(g, 1.55, -0.85, 1.05);
      const c = { cat: cat(g, 1.55, 0.2, -0.85, -0.3, 1.35), mouse1: one(g, 0, -2.1, 0.4, 1.0, 0.95), mouse2: one(g, 1, -1.45, -0.6, 0.6, 0.95), mouse3: young(one(g, 2, -0.55, -0.35, 0.15, 0.9)), mouse5: elder(one(g, 4, 0.3, 0.75, -0.7, 1.0)) };
      const b = bell(g, -0.75, 0.5, 1.25, 1.1), z = zzz(g, 1.9, 2.25, -0.6, 1);
      b.rotation.z = 1.25;
      return { view: NEAR, ...play(c, (t) => {
        clock(t);
        c.cat.sleep = 1;
        z(t, 1);
        // They look at the bell, at each other, and at their feet.
        const n = t % 8, down = at(n, 4.5, 0.8) * (1 - at(n, 7.2, 0.7));
        ['mouse1', 'mouse2', 'mouse3', 'mouse5'].forEach((m, i) => {
          c[m].droop = 0.6 + 0.4 * down;
          c[m].look = -0.12 - 0.2 * down;
          c[m].face = Math.sin(t * 0.9 + i * 1.9) * 0.55 * (1 - down);
        });
        c.mouse3.root.position.x = -0.55 - 0.1 * at(n, 2, 1) * (1 - at(n, 6, 1)); // one small step back
      }) };
    },
  ];
});
