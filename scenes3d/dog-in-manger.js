// 3D scenes for 〈佔著馬槽的狗〉: soft hay, a tired ox, and a dog who will not share.
Art3D.add('dog-in-manger', ({ T, smooth, mix, clamp01, mesh, group, ball, limb, slab, sign, zzz, thought, tear, sweat, play, prowler, ox, barn, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.2 });
  const land = (x, z) => flat(x, z) * 0.35;
  const straw = (g, x, y, z, w, d, n) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, r = Math.sqrt((i + 0.5) / n), px = x + Math.cos(a) * r * w, pz = z + Math.sin(a) * r * d, py = y + 0.14 * (1 - r * r);
      limb(g, i % 3 ? '#f0cf6a' : '#d9ae48', 0.018, [px, py, pz], [px + Math.cos(i * 1.7) * 0.2, py + 0.06 + (i % 4) * 0.03, pz + Math.sin(i * 1.7) * 0.2]);
    }
  };
  // The manger: a wooden box full of hay; the hay is HAY high.
  const M = [0.95, 0.1], HAY = 0.58;
  const manger = (g) => {
    const m = group(g, M[0], 0, M[1]);
    for (const s of [-1, 1]) {
      slab(m, '#9a6a44', 2.0, 0.5, 0.09, 0, 0.33, s * 0.5, 0.03);
      slab(m, '#8a5c3a', 0.09, 0.5, 1.0, s * 0.97, 0.33, 0, 0.03);
      for (const u of [-1, 1]) slab(m, '#74492e', 0.13, 0.66, 0.13, s * 0.96, 0.33, u * 0.5, 0.03);
      limb(m, '#74492e', 0.012, [-0.95, 0.34, s * 0.55], [0.95, 0.34, s * 0.55]);
    }
    ball(m, '#e6c058', 0.5, 0, 0.4, 0, 1.8, 0.4, 0.88);
    straw(m, 0, 0.5, 0, 0.8, 0.38, 46);
    return m;
  };
  const yard = (g) => {
    island(g, land, '#86a850');
    barn(g, 1.35, -1.72, -0.3, 0.95);
    meadow(g, land, [['p', -2.7, -1.5, 1.05], ['p', -1.9, -2.4, 1.2], ['p', -0.6, -2.85, 1.05], ['f', -2.4, 2.0, 1.2], ['f', 2.8, 1.3, 1.2], ['g', -1.0, 2.7], ['g', 1.1, 2.7]]);
    // A fence at the back left.
    for (let i = 0; i < 4; i++) limb(g, '#b08a5e', 0.05, [-2.9 + i * 0.62, -0.05, -0.75 - i * 0.28], [-2.9 + i * 0.62, 0.65, -0.75 - i * 0.28]);
    for (const h of [0.3, 0.52]) limb(g, '#b08a5e', 0.035, [-2.95, h, -0.73], [-0.95, h, -1.63]);
    straw(g, 0.1, -0.1, 1.05, 0.5, 0.25, 9);
    manger(g);
  };
  const FACE = -0.95; // the dog looks to the left, at the ox
  const theDog = (g) => prowler('dog', g, M[0] + 0.1, 0, M[1], FACE, 0.88);
  const LIE = -0.06, STAND = HAY - 0.03;
  const barking = (g) => {
    const waves = [0, 1, 2].map(() => {
      const m = mesh(new T.TorusGeometry(0.3, 0.022, 8, 36, Math.PI * 0.6), new T.MeshBasicMaterial({ color: '#fff6d8', transparent: true }), 0, 0, 0, g);
      m.castShadow = m.receiveShadow = false;
      m.rotation.z = Math.PI * 0.7;
      return m;
    });
    // from: when he starts; returns how wide his mouth is
    return (t, from) => {
      const n = (t - from) % 2.5, on = t > from;
      waves.forEach((m, i) => {
        const a = clamp01((n - 0.1 - i * 0.25) / 0.9);
        m.position.set(0.1 - a * 0.45, 1.75 + a * 0.12, 0.85);
        m.scale.setScalar(0.45 + a * 0.8);
        m.material.opacity = on ? Math.sin(a * Math.PI) * 0.85 : 0;
      });
      return on ? Math.max(Math.sin(clamp01(n / 0.4) * Math.PI), Math.sin(clamp01((n - 0.55) / 0.4) * Math.PI)) : 0;
    };
  };
  const NEAR = [-1.95, 0.25], TURN = 1.25;
  return [
    // 1 A nap in the soft hay
    (g) => {
      yard(g);
      const c = { dog: theDog(g) }, z = zzz(g, 0.75, 1.75, 0.6, 0.9), hot = sweat(c.dog, 0.1, 0.05);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 1.6), j = clamp01((t - 1.8) / 0.8), lie = at(t, 3.2, 1), d = c.dog;
        d.root.position.set(mix(mix(-2.3, -0.75, k), M[0] + 0.1, j), mix(0, mix(STAND, LIE, lie), j) + Math.sin(j * Math.PI) * 0.7, mix(mix(1.6, 1.15, k), M[1], j));
        d.root.rotation.y = mix(1.35, FACE, at(t, 2.6, 0.7));
        d.step(t, 7, 0.8 * Math.min(1, k * 8, (1 - k) * 8) + 0.8 * Math.sin(j * Math.PI));
        d.sleep = at(t, 4.4, 1.2);
        d.bark = 0.6 * Math.sin(clamp01((t - 3.6) / 1) * Math.PI); // a yawn
        hot(t, 1 - at(t, 1.6, 0.4));
        z(t, at(t, 5.6, 1));
      }) };
    },
    // 2 The hungry ox comes home
    (g) => {
      yard(g);
      const c = { ox: ox(g, -2.9, 0, 0.6, TURN, 0.9), dog: theDog(g) }, z = zzz(g, 0.75, 1.75, 0.6, 0.9), hot = sweat(c.ox, 0.15, 0.05);
      const idea = thought(g, -0.35, 3.35, -0.3, 0.62, [-0.95, 2.25, 0.1]);
      ball(idea, '#e6c058', 0.5, 0, -0.18, 0.3, 1.2, 0.7, 0.3);
      straw(idea, 0, -0.05, 0.42, 0.45, 0.04, 22);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 5);
        c.ox.root.position.set(mix(-3.1, NEAR[0], k), 0, mix(1.0, NEAR[1], k));
        c.ox.step(t, 3, 0.8 * Math.min(1, k * 8, (1 - k) * 8));
        c.ox.droop = 0.6; c.ox.look = -0.12;
        hot(t, 0.8);
        idea.show(t, at(t, 5, 1.4));
        c.dog.root.position.y = LIE;
        c.dog.sleep = 1;
        z(t, 1);
      }) };
    },
    // 3 "Grrr! Woof! Go away!"
    (g) => {
      yard(g);
      const c = { ox: ox(g, NEAR[0], 0, NEAR[1], TURN, 0.9), dog: theDog(g) }, bark = barking(g);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const near = at(t, 0.3, 1.2), up = at(t, 1.8, 0.35), back = at(t, 2.1, 0.5), woof = bark(t, 2.2), d = c.dog;
        c.ox.root.position.set(NEAR[0] + 0.3 * near - 0.5 * back, 0, NEAR[1]);
        c.ox.dip = 0.3 * near * (1 - back);
        c.ox.step(t, 5, 0.7 * Math.sin(near * Math.PI) + 0.7 * Math.sin(back * Math.PI));
        c.ox.look = 0.2 * back; c.ox.droop = 0.8 * back;
        d.sleep = 1 - up;
        d.root.position.y = mix(LIE, STAND, up) + Math.sin(up * Math.PI) * 0.3 + 0.1 * woof;
        d.bark = woof;
        d.look = 0.15 * woof;
        d.root.rotation.x = 0.1 * up;
      }) };
    },
    // 4 "Why not let me have it?"
    (g) => {
      yard(g);
      const c = { ox: ox(g, NEAR[0] - 0.2, 0, NEAR[1], TURN, 0.9), dog: theDog(g) }, bark = barking(g), ask = sign(g, '?', 0.8);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const n = t % 8, talk = at(n, 0.4, 0.5) * (1 - at(n, 5.6, 0.6)), woof = bark(t, 2.2), d = c.dog;
        c.ox.face = Math.sin(t * 1.3) * 0.2;
        c.ox.look = 0.08 + Math.sin(t * 5) * 0.05 * talk;
        c.ox.droop = 0.4;
        ask.position.set(-0.9, 2.95 + Math.sin(t * 1.5) * 0.06, 0.3);
        ask.material.opacity = 0.25 + 0.75 * talk;
        d.root.position.y = STAND + 0.1 * woof;
        d.bark = woof;
        d.look = 0.15 * woof;
        d.face = Math.sin(t * 3) * 0.12;
        d.root.rotation.x = 0.1;
      }) };
    },
    // 5 The hungry ox walks away
    (g) => {
      yard(g);
      const c = { ox: ox(g, -1.0, 0, 1.0, -1.0, 0.9), dog: theDog(g) }, drop = tear(c.ox, 0.28, 0.02, 0.33);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 22);
        c.ox.root.position.set(mix(-0.75, -1.85, k), 0, mix(0.95, 1.45, k));
        c.ox.root.rotation.y = -0.85;
        c.ox.step(t, 2, 0.5 * Math.min(1, (1 - k) * 20));
        c.ox.droop = 1; c.ox.look = -0.22; c.ox.face = Math.sin(t * 0.6) * 0.15;
        drop(t, 1);
        const d = c.dog; // all that hay, and nobody eats it
        d.root.position.y = LIE;
        d.look = 0.08;
        d.droop = 0.4 * at(t, 5, 2);
        d.face = Math.sin(t * 0.5) * 0.2;
      }) };
    },
  ];
});
