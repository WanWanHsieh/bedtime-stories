// 3D scenes for 〈狼與鶴〉: a bone in the wolf's throat, and a crane with a long beak and a kind heart.
Art3D.add('wolf-and-crane', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, sign, tear, rename, play, prowler, stork, bunny, mouse, duck, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const DIP = 0.5, NEARX = 1.47; // how the crane stands when her beak is in his mouth
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.35 }), NEAR = () => ({ y: 3.2, z: 9, look: 1.25 });
  const land = (x, z) => flat(x, z) * 0.35;
  const TREES = [['p', -2.6, -1.3, 1.25], ['p', -1.6, -2.3, 1.4], ['p', -0.3, -2.8, 1.35], ['p', 1.1, -2.6, 1.4], ['p', 2.4, -1.7, 1.25]];
  const wood = (g, spots = []) => { island(g, land, '#6f9f58'); meadow(g, land, [...TREES, ['g', -1.0, 2.8], ['g', 1.2, 2.8], ['f', -2.6, 1.5, 1.3], ['m', 2.8, 0.9, 1.3], ...spots]); };
  const put = (a, x, z, up = 0) => a.root.position.set(x, land(x, z) + up, z);
  const wolf = (g, x, z, turn, size = 1.15) => { const w = prowler('wolf', g, x, land(x, z), z, turn, size); return w; };
  // A crane is a stork with a red cap, a dark neck and a grey beak.
  const crane = (g, x, z, turn, size = 1.05) => {
    const c = rename(stork(g, x, land(x, z), z, turn, size), 'crane');
    c.root.traverse((o) => { if (o.isMesh && o.material.color?.getHexString() === 'ee7a52') o.material = clay(o.parent === c.head ? '#8d8f7c' : '#4b4d5c'); });
    ball(c.head, '#dc4b45', 0.14, 0, 0.15, 0.02, 1, 0.6, 1.05);
    return c;
  };
  const bone = (parent, size = 1) => {
    const b = group(parent), skin = clay('#fff8ea', { emissive: '#8a7a5a', emissiveIntensity: 0.25 });
    b.scale.setScalar(size);
    limb(b, skin, 0.06, [-0.24, 0, 0], [0.24, 0, 0]);
    for (const s of [-1, 1]) for (const u of [-1, 1]) ball(b, skin, 0.09, s * 0.28, u * 0.07, 0);
    return b;
  };
  // The bone that is stuck: it shows in his open mouth.
  const stuck = (w) => { const b = bone(w.head, 0.3); b.position.set(0, -0.23, 0.55); return b; };
  const dinner = (g, x, z) => {
    const b = group(g, x, land(x, z), z);
    mesh(new T.CylinderGeometry(0.42, 0.3, 0.2, 36), '#b5653f', 0, 0.1, 0, b);
    mesh(new T.CylinderGeometry(0.37, 0.37, 0.03, 36), '#7a4a2e', 0, 0.2, 0, b);
    for (const [px, pz, r] of [[-0.14, 0.05, 0.4], [0.14, -0.08, -0.7]]) { const o = bone(b, 0.55); o.position.set(px, 0.26, pz); o.rotation.set(0, r, 0.2); }
    return b;
  };
  const POORLY = (w, t) => { w.droop = 0.8; w.root.rotation.z = Math.sin(t * 9) * 0.02; };
  const bang = (g, n = 2) => { const all = Array.from({ length: n }, () => sign(g, '!', 0.5)); return (t, k, x, y, z) => all.forEach((m, i) => { m.position.set(x + (i - (n - 1) / 2) * 0.32, y + Math.sin(t * 2 + i) * 0.05, z); m.material.opacity = k; }); };

  return [
    // 1 Much too fast
    (g) => {
      wood(g, [['s', -2.4, 0.4, 1.4]]);
      const w = wolf(g, -0.35, 0.3, 0.55, 1.25), c = { wolf: w }, b = stuck(w), help = bang(g, 3), cry = tear(w, 0.2, 0.0, 0.33);
      dinner(g, 0.42, 1.5);
      return { sky: 'dusk', view: NEAR, ...play(c, (t, calm) => {
        const eat = 1 - at(t, 2.4, 0.4), shout = calm ? 1 : Math.max(0.35, Math.sin(t * 4));
        // Gobble, gobble... gulp!
        w.low = 1.1 * eat; w.look = mix(0.16, -0.75 + 0.2 * Math.sin(t * 13), eat);
        w.bark = mix(1.1 * shout, 0.6 * Math.abs(Math.sin(t * 13)), eat);
        b.visible = eat < 0.4;
        w.droop = 0.8 * (1 - eat); w.face = (1 - eat) * Math.sin(t * 2.2) * 0.35;
        w.step(t, 7, 0.25 * at(t, 2.8, 0.3) * (1 - at(t, 6, 1)));
        help(t, (1 - eat) * (0.4 + 0.6 * shout), 0.0, 2.75, 0.7); cry(t, at(t, 3.5, 0.6));
      }) };
    },
    // 2 Everybody runs away
    (g) => {
      wood(g, [['s', 2.7, -0.3, 1.5]]);
      const w = wolf(g, -1.3, 0.35, 0.85), r = bunny(g, 0, 0, 0, 0, 0.8), m = mouse(g, 0, 0, 0, 0, 0.6), d = duck(g, 0, 0, 0, 0, 0.8), c = { wolf: w, bunny: r, mouse: m, duck: d }, help = bang(g);
      stuck(w);
      const RUN = [[r, [0.3, 0.7], [2.1, -0.5], 0.2, 1], [m, [0.75, 1.55], [2.55, 0.25], 0.5, 1.4], [d, [-0.05, -0.55], [1.2, -1.3], 0.0, 1.2]];
      return { sky: 'dusk', view: VIEW, ...play(c, (t, calm) => {
        w.bark = calm ? 0.9 : 0.5 + 0.5 * Math.max(0, Math.sin(t * 4)); w.droop = 0.8; w.look = 0.08; w.face = 0.2 * Math.sin(t * 1.1);
        help(t, 1 - at(t, 6, 1), -0.95, 2.6, 0.8);
        for (const [a, from, to, wait, size] of RUN) {
          const k = clamp01((t - 1 - wait) / 2.6), go = Math.min(1, k * 10, (1 - k) * 8), away = Math.atan2(to[0] - from[0], to[1] - from[1]);
          put(a, mix(from[0], to[0], k), mix(from[1], to[1], k), Math.abs(Math.sin(t * 8 + size)) * 0.24 * go);
          // They look at him, run, and look back from the trees.
          a.root.rotation.y = mix(mix(-1.0, away, at(t, 0.6 + wait, 0.5)), -0.75, at(t, 3.7 + wait, 0.6));
          a.droop = 0.8 * at(t, 0.8, 0.5);
          if (a.step) a.step(t, 12, go);
        }
      }) };
    },
    // 3 A crane comes by
    (g) => {
      wood(g, [['s', -2.7, 0.3, 1.4]]);
      const w = wolf(g, -1.25, 0.45, 0.95), k0 = crane(g, 1.4, 0.4, -0.95), c = { wolf: w, crane: k0 };
      stuck(w);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        // She glides down from the right and folds her wings.
        const k = clamp01(t / 2.8), air = 1 - smooth(k);
        put(k0, mix(2.3, 1.15, smooth(k)), mix(-0.6, 0.6, smooth(k)), air * 1.7);
        if (k < 1) k0.flap = t - 0.6 - 0.15 * Math.sin(t * 5);
        k0.root.rotation.x = 0; k0.look = -0.05 - 0.1 * Math.sin(t * 2.6) * at(t, 4, 0.6); k0.face = 0.1 * Math.sin(t);
        k0.dip = 0.12 * at(t, 3.4, 0.8);
        w.look = mix(0.35, 0.18, k); w.bark = 0.45 + 0.25 * Math.max(0, Math.sin(t * 3)) * (1 - at(t, 4, 1)); w.droop = 0.8 * (1 - at(t, 4, 1)); w.face = 0;
      }, () => { if (clamp01(k0.root.position.y) > 0.5) k0.body.position.y *= 0.4; }) };
    },
    // 4 Open wide
    (g) => {
      wood(g, [['s', -2.7, 0.3, 1.4]]);
      const w = wolf(g, -1.05, 0.55, 1.15, 1.2), k0 = crane(g, 1.35, 0.85, -1.4, 1.05), c = { wolf: w, crane: k0 }, inside = stuck(w), out = bone(k0.head, 0.36);
      out.position.set(0, -0.05, 0.84); inside.scale.setScalar(0.33);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        const reach = at(t, 1.2, 1.6), back = at(t, 4.4, 1.0), tug = Math.sin(t * 10) * 0.012 * at(t, 2.8, 0.2) * (1 - at(t, 4.2, 0.3));
        k0.dip = 0.0 + DIP * (reach - back) + 0.08 * back;
        put(k0, mix(1.95, NEARX, reach - back) + tug * 2, 0.71);
        k0.face = 0; k0.look = 0.1 * back;
        w.bark = mix(1.55, 0.35, at(t, 5, 0.6)); w.look = 0.12; w.face = 0; w.droop = 0.6 * (1 - back);
        inside.visible = t < 4.4; out.visible = !inside.visible;
      }) };
    },
    // 5 "That is your reward!"
    (g) => {
      wood(g, [['s', -2.7, 0.3, 1.4]]);
      const w = wolf(g, -1.2, 0.5, 0.75, 1.2), k0 = crane(g, 1.3, 0.55, -0.85), c = { wolf: w, crane: k0 }, b = bone(g, 0.6), ask = sign(g, '?', 0.6);
      b.position.set(0.15, land(0.15, 1.5) + 0.06, 1.5); b.rotation.set(Math.PI / 2, 0, 0.5);
      return { sky: 'dusk', view: VIEW, ...play(c, (t, calm) => {
        const laugh = at(t, 2.6, 0.5), ha = calm ? 0.6 : Math.abs(Math.sin(t * 6));
        ask.position.set(1.15, 3.05 + Math.sin(t * 2) * 0.05, 0.7); ask.material.opacity = at(t, 0.4, 0.4);
        w.bark = laugh * (0.35 + 0.75 * ha); w.look = 0.1 + 0.18 * laugh; put(w, -1.2, 0.5, 0.04 * ha * laugh); w.face = 0.1 * Math.sin(t * 1.3);
        k0.droop = 0.9 * at(t, 4, 1); k0.look = 0.05 - 0.15 * at(t, 4, 1); k0.face = 0.3 * Math.sin(t * 2.4) * at(t, 4, 1) * (1 - at(t, 9, 1)); // no, that is not fair
      }) };
    },
    // 6 The crane flies away
    (g) => {
      wood(g);
      const w = wolf(g, -1.35, 0.75, 0.6, 1.0), k0 = crane(g, 0, 0, 0, 0.95), c = { wolf: w, crane: k0 };
      return { sky: 'dusk', view: () => ({ y: 3.9, z: 12, look: 1.9 }), ...play(c, (t) => {
        // Up from the grass, then round and round above the trees.
        const up = at(t, 0.8, 3), a = 0.4 + Math.max(0, t - 0.8) * 0.42 * Math.min(1, t / 3), x = Math.cos(a) * 1.7 + 0.3, z = Math.sin(a) * 1.1 - 0.35;
        put(k0, mix(1.5, x, up), mix(0.6, z, up), up * (2.35 + 0.12 * Math.sin(t * 1.3)));
        k0.root.rotation.order = 'YXZ';
        k0.root.rotation.y = mix(-0.7, Math.atan2(-Math.sin(a) * 1.7, Math.cos(a) * 1.1), at(t, 0.8, 1.2)); k0.root.rotation.x = 0.55 * up;
        if (t > 0.5) k0.flap = t - (0.6 + 0.15 * Math.sin(t * 5)) * at(t, 0.5, 0.7);
        k0.look = 0.45 * up; k0.face = 0;
        w.look = 0.1 + 0.25 * up; w.face = 0.45 * Math.sin(a + 0.4) * up; w.droop = 0.7 * at(t, 4, 2);
      }) };
    },
  ];
});
