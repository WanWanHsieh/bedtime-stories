// 3D scenes for 〈擠牛奶的女孩〉: a pail of milk, a big dream, and one toss of the head.
Art3D.add('milkmaid-and-pail', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, softCone, thought, tear, burst, yawner, rename, play, person, prowler, ox, barn, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.2, look: 1.45 });
  const land = (x, z) => flat(x, z) * 0.35;
  const MILK = '#fffdf4';
  const country = (g, spots = []) => {
    island(g, land, '#86a850');
    for (let i = 0; i < 24; i++) ball(g, i % 2 ? '#e3cc98' : '#dcc28a', 0.34, -2.8 + (i % 12) * 0.49 + (i > 11 ? 0.2 : 0), 0.0, 1.0 + (i > 11 ? 0.42 : 0), 1.1, 0.12, 0.8);
    meadow(g, land, [['p', -2.7, -1.2, 1.05], ['p', -1.7, -2.3, 1.2], ['f', -2.5, 2.1, 1.2], ['f', 2.6, 2.0, 1.2], ['g', -1.0, 2.8], ['g', 1.2, 2.8], ...spots]);
  };
  const TREES = [['p', -0.4, -2.8, 1.1], ['p', 1.0, -2.6, 1.2], ['p', 2.4, -1.7, 1.1], ['f', -1.4, -0.6, 1.3], ['f', 0.9, -0.7, 1.3], ['m', 2.2, 0.0, 1.2]];
  const pail = (parent, x = 0, y = 0, z = 0) => {
    const p = group(parent, x, y, z), tin = clay('#aeb8c8', { roughness: 0.35, side: T.DoubleSide });
    mesh(new T.CylinderGeometry(0.27, 0.2, 0.36, 36, 1, true), tin, 0, 0.18, 0, p);
    mesh(new T.CylinderGeometry(0.2, 0.2, 0.02, 32), tin, 0, 0.01, 0, p);
    for (const [h, r] of [[0.36, 0.272], [0.1, 0.224]]) mesh(new T.TorusGeometry(r, 0.015, 8, 40), '#8b96a8', 0, h, 0, p).rotation.x = Math.PI / 2;
    const handle = mesh(new T.TorusGeometry(0.27, 0.014, 8, 30, Math.PI), '#8b96a8', 0, 0.35, 0, p);
    handle.rotation.x = 1.35; // folded down
    p.milk = mesh(new T.CylinderGeometry(0.25, 0.25, 0.02, 36), MILK, 0, 0.31, 0, p);
    return p;
  };
  const polly = (g, x, z, turn, size = 1.3, dress = '#5f8fcf', name = 'polly') => {
    const a = person(name, g, x, 0, z, turn, size, { hair: '#e6b654', style: 'braids', dress: true, top: dress, shoes: '#7a4a3a' });
    if (name === 'polly') mesh(new T.CylinderGeometry(0.185, 0.375, 0.62, 24, 1, true, -0.75, 1.5), clay('#fff8ee', { side: T.DoubleSide }), 0, 0.66, 0.01, a.body);
    a.say = yawner(a.head, -0.14, 0.33, 0.08);
    a.say(0);
    return a;
  };
  const ON = 0.42; // the pail stands this high on her head, on a ring of cloth
  const ring = (a) => { mesh(new T.TorusGeometry(0.17, 0.05, 10, 30), '#e2574c', 0, ON, -0.03, a.head).rotation.x = Math.PI / 2; };
  const carrying = (g, x, z, turn) => { const a = polly(g, x, z, turn); ring(a); a.pail = pail(a.head, 0, ON + 0.03, -0.03); return a; };
  // Walking slowly along the path, arms out a little to keep the balance.
  const stroll = (a, t, x0, x1) => {
    const k = clamp01(t / 26), go = Math.min(1, (1 - k) * 25);
    a.root.position.set(mix(x0, x1, k), Math.abs(Math.sin(t * 2.2)) * 0.03 * go, 1.2);
    a.step(t, 2.2, 0.55 * go);
    a.open = 0.4 + Math.sin(t * 2.2) * 0.08;
    a.look = 0.06;
  };
  const egg = (g, x, y, z, s = 1, c = '#fff3dc') => ball(g, c, 0.15 * s, x, y, z, 0.85, 1.12, 0.85);
  const eyes = (g, x, y, z, r) => [-1, 1].forEach((s) => ball(g, COL.ink, r, s * x, y, z));
  const chick = (g, x, y, z, size = 1) => {
    const c = group(g, x, y, z);
    c.scale.setScalar(size);
    ball(c, '#ffd84f', 0.2, 0, 0.2, 0);
    ball(c, '#ffd84f', 0.15, 0, 0.44, 0.03);
    eyes(c, 0.06, 0.47, 0.165, 0.02);
    const b = mesh(softCone(0.04, 0.1), '#f29a3c', 0, 0.42, 0.16, c); b.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { ball(c, '#f5c435', 0.1, s * 0.18, 0.22, 0, 0.4, 0.8, 1); limb(c, '#f29a3c', 0.014, [s * 0.06, 0.03, 0], [s * 0.06, -0.04, 0.03]); }
    return c;
  };
  const hen = (g, x, y, z, size = 1) => {
    const h = group(g, x, y, z);
    h.scale.setScalar(size);
    ball(h, '#fffaf0', 0.3, 0, 0.3, 0, 0.95, 0.95, 1.1);
    ball(h, '#fffaf0', 0.17, 0, 0.66, 0.12);
    for (const [cy, cz, r] of [[0.82, 0.18, 0.05], [0.85, 0.1, 0.06], [0.81, 0.02, 0.05]]) ball(h, '#e2453c', r, 0, cy, cz);
    ball(h, '#e2453c', 0.045, 0, 0.55, 0.28, 0.8, 1.4, 0.8);
    eyes(h, 0.075, 0.7, 0.26, 0.024);
    const b = mesh(softCone(0.05, 0.12), '#f2a53c', 0, 0.64, 0.27, h); b.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { ball(h, '#efe4d2', 0.17, s * 0.26, 0.32, -0.02, 0.4, 0.8, 1.1); limb(h, '#f2a53c', 0.018, [s * 0.09, 0.05, 0], [s * 0.09, -0.07, 0.04]); }
    return h;
  };
  const BUBBLE = [1.55, 2.95, -0.2, 0.95];
  const bubble = (g, from = [0.0, 2.6, 0.7]) => thought(g, ...BUBBLE, from);
  // The milk on the ground.
  const puddle = (g, x, z) => {
    const m = [[0, 0, 0.5], [0.42, 0.12, 0.34], [-0.4, 0.15, 0.3], [0.1, -0.24, 0.32], [0.62, -0.1, 0.18]].map(([a, b, r]) => ball(g, clay(MILK, { roughness: 0.3 }), r, x + a, 0.045, z + b, 1.1, 0.05, 0.75));
    return (k) => m.forEach((b, i) => { const s = Math.max(0.001, smooth(clamp01(k * 1.6 - i * 0.12))); b.scale.set(1.1 * s, 0.05, 0.75 * s); });
  };
  const FALL = [1.15, 0.42, 1.35], POOL = [1.75, 1.6];
  return [
    // 1 The pail on her head
    (g) => {
      country(g, [['p', 0.1, -2.9, 1.1]]);
      barn(g, 1.55, -1.5, -0.4, 0.95);
      const c = { polly: carrying(g, 0.3, 1.25, 0.6), cow: rename(ox(g, -1.25, 0, -0.3, 0.75, 0.9, ['#fff6ea', '#7a5446', '#7a5446']), 'cow') };
      ball(c.cow.body, '#f4b6b0', 0.24, 0, 0.62, -0.35, 1, 0.75, 1.1);
      for (const [x, z] of [[-0.09, -0.27], [0.09, -0.27], [-0.09, -0.45], [0.09, -0.45]]) limb(c.cow.body, '#f4b6b0', 0.035, [x, 0.5, z], [x, 0.41, z]);
      // Her little milking stool.
      mesh(new T.CylinderGeometry(0.26, 0.26, 0.07, 32), '#b08a5e', -0.35, 0.36, -0.75, g);
      for (const a of [0.5, 2.6, 4.7]) limb(g, '#94693f', 0.03, [-0.35 + Math.cos(a) * 0.14, 0.34, -0.75 + Math.sin(a) * 0.14], [-0.35 + Math.cos(a) * 0.23, 0.02, -0.75 + Math.sin(a) * 0.23]);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        stroll(c.polly, t, 0.2, 1.2);
        c.polly.face = -0.15 + Math.sin(t * 0.7) * 0.1;
        c.cow.look = 0.05; c.cow.face = Math.sin(t * 0.6) * 0.25 + 0.2;
        c.cow.dip = 0.12 * Math.max(0, Math.sin(t * 0.9));
      }) };
    },
    // 2 "I will buy some eggs"
    (g) => {
      country(g, TREES);
      const c = { polly: carrying(g, -1.4, 1.2, 0.75) }, idea = bubble(g, [-0.35, 2.45, 0.7]);
      const nest = group(idea, 0, -0.4, 0.4);
      for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; limb(nest, i % 2 ? '#c99a55' : '#a97c40', 0.035, [Math.cos(a) * 0.5, 0.02 + (i % 3) * 0.07, Math.sin(a) * 0.14], [Math.cos(a + 0.5) * 0.55, 0.06 + (i % 4) * 0.05, Math.sin(a + 0.5) * 0.15]); }
      const eggs = [[-0.27, 0.26, 0.02], [0, 0.3, 0.07], [0.27, 0.26, 0.02], [-0.13, 0.46, -0.02], [0.14, 0.46, -0.02]].map(([x, y, z], i) => egg(nest, x, y, z, 1.15, i % 2 ? '#f3d2ae' : '#fff3dc'));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        stroll(c.polly, t, -1.5, -0.75);
        idea.show(t, at(t, 0.8, 1.6));
        eggs.forEach((e, i) => (e.rotation.z = Math.sin(t * 2.4 + i * 1.3) * 0.12));
      }) };
    },
    // 3 Eggs, chicks, hens
    (g) => {
      country(g, TREES);
      const c = { polly: carrying(g, -1.4, 1.2, 0.75) }, idea = bubble(g, [-0.35, 2.45, 0.7]);
      const e = group(idea, -0.72, -0.2, 0.36), k1 = chick(idea, -0.12, -0.38, 0.36, 0.95), h = hen(idea, 0.62, -0.42, 0.36, 1.05);
      egg(e, 0, 0, 0, 1.35);
      const rows = [[e, 1], [k1, 0.95], [h, 1.05]];
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        stroll(c.polly, t, -1.5, -0.75);
        idea.show(t, at(t, 0.8, 1.6));
        // One after the other pops up.
        rows.forEach(([m, size], i) => {
          const n = t - 2.2 - i * 1.3;
          m.scale.setScalar(Math.max(0.001, size * at(n, 0, 0.5) * (1 + 0.18 * Math.sin(clamp01(n / 0.8) * Math.PI))));
        });
        e.rotation.z = Math.sin(t * 7) * 0.12 * (1 - at(t % 5, 1.5, 0.4)); // something is moving in there
        k1.position.y = -0.38 + Math.abs(Math.sin(t * 4)) * 0.08;
        h.rotation.y = Math.sin(t * 1.4) * 0.35 - 0.2;
      }) };
    },
    // 4 A beautiful new dress
    (g) => {
      country(g, TREES);
      const c = { polly: carrying(g, -1.4, 1.2, 0.75) }, idea = bubble(g, [-0.35, 2.45, 0.7]);
      const dream = c.dream = polly(idea, 0, 0.36, 0, 0.72, '#f07fae', 'dream');
      dream.root.position.y = -0.74;
      dream.root.scale.z = 0.4; // flat, like a picture
      for (let i = 0; i < 9; i++) { const a = -1.4 + i * 0.35; ball(dream.body, '#ffe28a', 0.035, Math.sin(a) * 0.35, 0.36, Math.cos(a) * 0.35); }
      ball(dream.head, '#e2457c', 0.09, 0.24, 0.32, 0.12);
      const stars = [0, 1, 2].map(() => burst(idea, 0, 0.1, 0.18, 0.75, '#ffd060'));
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        stroll(c.polly, t, -1.5, -0.75);
        idea.show(t, at(t, 0.8, 1.6));
        dream.root.rotation.y = Math.sin(t * 1.3) * 0.5;
        dream.open = 0.7 + Math.sin(t * 2.6) * 0.15;
        dream.look = 0.12;
        stars.forEach((s, i) => s(!calm && t > 2.4 ? ((t * 0.35 + i / 3) % 1) * 1.6 : -1));
      }, (t) => {
        // She tries it out, very carefully: the chin goes up.
        const n = t % 6, up = at(n, 1.5, 0.6) * (1 - at(n, 4, 0.8));
        c.polly.head.rotation.z = 0.16 * up;
        c.polly.pail.rotation.z = Math.sin(t * 5) * 0.05 * up;
        dream.head.rotation.z = Math.sin(t * 2.6) * 0.22;
      }) };
    },
    // 5 Splash!
    (g) => {
      country(g, TREES);
      const c = { polly: polly(g, -0.35, 1.15, 0.35) }, p = pail(g), spot = group(c.polly.head, 0, ON + 0.03, -0.03), pool = puddle(g, ...POOL), from = new T.Vector3();
      ring(c.polly);
      const milk = Array.from({ length: 22 }, (_, i) => ball(g, MILK, 0.06 + (i % 3) * 0.025, 0, 0, 0));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const oh = at(t, 1.5, 0.3);
        c.polly.look = 0.15 * at(t, 0.3, 0.5) * (1 - oh) - 0.12 * oh;
        c.polly.face = 0.35 * oh;
        c.polly.reach = 0.62 * oh;
        c.polly.open = 0.45 + 0.35 * oh;
        c.polly.say(oh * (0.8 + Math.sin(t * 3) * 0.1));
        p.milk.visible = t < 1.7;
        pool(clamp01((t - 2) / 2.2));
        milk.forEach((m, i) => {
          const n = clamp01((t - 1.45 - (i % 11) * 0.05) / 0.75), a = i * 2.4;
          m.position.set(mix(0.25, POOL[0] + Math.cos(a) * 0.5, n), mix(2.5, 0.05, n) + Math.sin(n * Math.PI) * (0.5 + (i % 4) * 0.12), mix(1.2, POOL[1] + Math.sin(a) * 0.35, n));
          m.scale.setScalar(n > 0 && n < 1 ? 1 : 0.001);
        });
      }, (t) => {
        // The toss, and down it goes.
        const toss = Math.sin(clamp01((t - 0.7) / 1.1) * Math.PI);
        c.polly.head.rotation.z = -0.5 * toss;
        g.worldToLocal(spot.getWorldPosition(from));
        const f = clamp01((t - 1.2) / 0.85), roll = at(t, 2.05, 0.8);
        p.scale.setScalar(1.3);
        p.position.set(mix(from.x, FALL[0], f) + 0.12 * roll, mix(from.y, FALL[1], f * f) + Math.sin(f * Math.PI) * 0.25, mix(from.z, FALL[2], f));
        p.rotation.set(0, -0.35 * f, mix(-0.5 * toss, -1.7, f));
      }) };
    },
    // 6 Do not count your chickens
    (g) => {
      country(g, TREES);
      const c = { polly: polly(g, -0.75, 1.15, 0.3), cat: prowler('cat', g, 2.5, 0, 0.95, -0.85, 0.66) }, p = pail(g, FALL[0] + 0.12, FALL[1], FALL[2]), drop = tear(c.polly, 0.2, -0.04, 0.33);
      c.cat.head.position.set(0, 0.5, 0.74); // down to the milk
      p.scale.setScalar(1.3);
      p.rotation.set(0, -0.35, -1.7);
      p.milk.visible = false;
      puddle(g, ...POOL)(1);
      const breath = [0, 1].map((i) => { const b = ball(g, clay('#ffffff', { transparent: true, opacity: 0.5 }), 0.1, 0, 0, 0); b.castShadow = false; b.n = i; return b; });
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        const n = t % 6, sigh = Math.sin(clamp01((n - 1) / 2.2) * Math.PI);
        c.polly.sit = 1;
        c.polly.look = -0.22 + 0.12 * sigh;
        c.polly.face = 0.25;
        c.polly.say(0.35 * sigh);
        c.polly.hold = [[-0.17, 0.67, 0.36], [0.17, 0.67, 0.36]]; // on her knees
        breath.forEach((b) => {
          const a = clamp01((n - 1.6 - b.n * 0.35) / 1.8);
          b.position.set(-0.35 + a * 0.5, 1.12 + a * 0.35, 1.75 + a * 0.2);
          b.scale.setScalar(Math.max(0.001, 0.6 + a));
          b.material.opacity = Math.sin(a * Math.PI) * 0.45;
        });
        drop(t, 1);
        // A kitten has found the milk.
        c.cat.low = 1; c.cat.look = -0.35 - Math.sin(t * 6) * 0.05;
        c.cat.root.rotation.x = 0.12;
      }) };
    },
  ];
});
