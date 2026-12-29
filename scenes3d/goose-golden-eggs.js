// 3D scenes for 〈會下金蛋的鵝〉: one golden egg every morning is not enough for the farmer.
Art3D.add('goose-golden-eggs', ({ T, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, heart, tear, thought, burst, yawner, play, person, goose, barn, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.3 });
  const land = (x, z) => flat(x, z) * 0.35;
  const yard = (g, spots = [], height = land) => {
    island(g, height, '#86a850');
    meadow(g, height, [['p', -2.7, -1.3, 1.05], ['p', -1.7, -2.4, 1.2], ['f', -2.6, 1.9, 1.2], ['f', 2.7, 1.7, 1.2], ['g', -1.0, 2.8], ['g', 1.3, 2.8], ...spots]);
  };
  const farmer = (g, x, z, turn) => {
    const a = person('farmer', g, x, 0, z, turn, 1.15, { hair: '#7a4a2e', beard: '#7a4a2e', hat: '#d9b45c', top: '#c9604f', legs: '#4f5f80' });
    a.say = yawner(a.head, -0.13, 0.4, 0.08); a.say(0);
    return a;
  };
  const wife = (g, x, z, turn) => { const a = person('wife', g, x, 0, z, turn, 1.08, { hair: '#a8622e', style: 'braids', dress: true, top: '#5f9e8c' }); a.say = yawner(a.head, -0.14, 0.33, 0.08); a.say(0); return a; };
  const GOLD = () => clay('#ffcb3d', { roughness: 0.25, emissive: '#d08a10', emissiveIntensity: 0.5 });
  const egg = (parent, x, y, z, size = 1) => {
    const e = group(parent, x, y, z);
    e.scale.setScalar(size);
    ball(e, GOLD(), 0.17, 0, 0, 0, 0.86, 1.12, 0.86);
    e.shine = glow(e, '#ffd76a', 0.9, 0.4);
    return e;
  };
  const nest = (g, x, z, size = 1) => {
    const n = group(g, x, 0, z);
    n.scale.setScalar(size);
    ball(n, '#c99a55', 0.5, 0, 0.06, 0, 1, 0.2, 1);
    for (let i = 0; i < 34; i++) { const a = (i / 34) * TAU * 2; limb(n, i % 3 ? '#e0b860' : '#b98a48', 0.026, [Math.cos(a) * 0.5, 0.06 + (i % 4) * 0.055, Math.sin(a) * 0.5], [Math.cos(a + 0.55) * 0.55, 0.1 + (i % 5) * 0.045, Math.sin(a + 0.55) * 0.55]); }
    return n;
  };
  const coins = (g, x, z, n) => { for (let i = 0; i < n; i++) mesh(new T.CylinderGeometry(0.13, 0.13, 0.05, 28), GOLD(), x + Math.sin(i * 2.1) * 0.02, 0.03 + i * 0.054, z + Math.cos(i * 1.7) * 0.02, g); };
  const NEST = [0.75, 1.05];
  return [
    // 1 An egg made of gold
    (g) => {
      yard(g);
      barn(g, 1.35, -1.72, -0.3, 0.95);
      nest(g, ...NEST, 1.05);
      const c = { goose: goose(g, 1.95, 0, 0.75, -0.6, 1.0), farmer: farmer(g, -1.75, 0.75, 0.9), wife: wife(g, -0.65, 0.2, 0.55) };
      const e = egg(g, NEST[0], 0.3, NEST[1], 1.25), wow = burst(g, NEST[0], 0.45, NEST[1] + 0.2, 0.8);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const see = at(t, 0.9, 0.3), hop = Math.abs(Math.sin(t * 4.4)) * see * (1 - 0.75 * at(t, 5, 1));
        [c.farmer, c.wife].forEach((a, i) => {
          a.look = -0.16; a.face = 0.1; a.say(0.8 * see);
          a.root.position.y = 0.14 * hop * (i ? 1 : 0.7);
          a.reach = 0.6 * see; a.open = 0.45 * see;
        });
        c.goose.look = 0.12; c.goose.face = Math.sin(t * 1.1) * 0.25;
        c.goose.open = 0.25 + 0.2 * Math.max(0, Math.sin(t * 2));
        e.rotation.z = Math.sin(t * 2) * 0.07;
        e.shine.material.opacity = 0.4 + Math.sin(t * 1.6) * 0.1;
        wow((t - 1) / 0.9);
      }) };
    },
    // 2 One every morning, and lots of money
    (g) => {
      yard(g);
      // The market stall.
      const s = group(g, -1.35, 0, -0.95);
      s.rotation.y = 0.2;
      slab(s, '#a97c50', 2.0, 0.1, 0.75, 0, 0.8, 0, 0.03); slab(s, '#8a5c3a', 1.85, 0.75, 0.08, 0, 0.4, 0.3, 0.02);
      for (const x of [-0.92, 0.92]) limb(s, '#8a5c3a', 0.045, [x, 0, -0.3], [x, 2.05, -0.3]);
      for (let i = 0; i < 6; i++) { const a = slab(s, i % 2 ? '#fff6ea' : '#d9604f', 0.36, 0.06, 1.0, -0.9 + i * 0.36, 2.0, 0.05, 0.02); a.rotation.x = 0.3; }
      for (const [x, k] of [[-0.6, 0], [-0.1, 1], [0.45, 2]]) egg(s, x, 1.04, 0.05 + (k % 2) * 0.12, 1).shine.material.opacity = 0.2;
      nest(g, 1.75, 0.55, 1.0);
      const c = { goose: goose(g, 1.75, 0.16, 0.5, -0.45, 1.0), farmer: farmer(g, -0.6, 1.0, 0.25), wife: wife(g, -2.0, 0.75, 0.6) };
      const e = egg(c.farmer.body, 0, 0.82, 0.43, 1.15), fresh = egg(g, 1.4, 0.2, 1.35, 1.1), pop = burst(g, 1.4, 0.3, 1.45, 0.6);
      [[0.35, 1.75, 6], [0.05, 1.95, 4], [0.62, 2.0, 3], [-1.35, 1.75, 7], [-1.65, 1.95, 4], [-1.05, 2.0, 2]].forEach((p) => coins(g, ...p));
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const n = t % 6, lay = clamp01((n - 1) / 0.5);
        c.goose.root.position.y = 0.16 + 0.1 * Math.sin(clamp01((n - 0.6) / 0.6) * Math.PI);
        c.goose.open = 0.8 * Math.sin(clamp01((n - 0.6) / 0.9) * Math.PI);
        c.goose.look = 0.1;
        // Plop! Every morning one more.
        const gone = at(n, 5.4, 0.5);
        fresh.scale.setScalar(Math.max(0.001, 1.1 * Math.min(1, lay * 1.5) * (1 - gone)));
        fresh.position.set(mix(1.65, 1.4, lay), 0.2 + Math.sin(lay * Math.PI) * 0.3, mix(0.95, 1.35, lay));
        pop(calm ? -1 : (n - 1.4) / 0.8);
        c.farmer.hold = [[-0.17, 0.78, 0.4], [0.17, 0.78, 0.4]];
        c.farmer.look = 0.06; c.farmer.face = Math.sin(t * 0.9) * 0.2;
        e.rotation.z = Math.sin(t * 2) * 0.08;
        c.wife.reach = 0.55 + Math.sin(t * 5) * 0.08; c.wife.open = 0.3; c.wife.say(0.4);
        c.wife.root.position.y = Math.abs(Math.sin(t * 3.6)) * 0.12;
      }) };
    },
    // 3 "I want all the gold right now!"
    (g) => {
      yard(g);
      barn(g, 1.35, -1.72, -0.3, 0.95);
      nest(g, 1.6, 0.85, 1.0);
      const c = { goose: goose(g, 1.6, 0.16, 0.8, -0.8, 1.0), farmer: farmer(g, -0.85, 0.95, 0.5), wife: wife(g, -2.05, 0.6, 0.7) };
      const idea = thought(g, 0.75, 3.5, -0.3, 0.88, [-0.5, 2.5, 0.4]);
      const heap = [[-0.6, -0.42], [-0.2, -0.45], [0.2, -0.45], [0.6, -0.42], [-0.4, -0.12], [0, -0.14], [0.4, -0.12], [-0.2, 0.18], [0.2, 0.18], [0, 0.48]].map(([x, y], i) => { const e = egg(idea, x * 0.85 + 0.05, y * 0.9 + 0.08, 0.5 + (i % 2) * 0.04, 1); e.shine.visible = false; return e; });
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        idea.show(t, at(t, 0.8, 1.6));
        heap.forEach((e, i) => { e.scale.setScalar(Math.max(0.001, at(t, 2.2 + i * 0.22, 0.35))); e.rotation.z = Math.sin(t * 2 + i) * 0.1; });
        const f = c.farmer, stamp = Math.max(0, Math.sin(t * 5));
        f.root.position.y = 0.07 * stamp;
        f.say(0.35 + 0.5 * stamp);
        f.hold = [[-0.44, 1.12 + 0.08 * stamp, 0.24], [0.44, 1.12 + 0.08 * stamp, 0.24]]; // fists in the air
        f.look = 0.12; f.face = 0.15;
        c.wife.look = 0.05 + Math.sin(t * 4) * 0.08; c.wife.face = 0.25; // yes, yes
        c.wife.hold = [[-0.1, 0.8, 0.36], [0.1, 0.8, 0.38]];
        c.goose.look = -0.1; c.goose.face = Math.sin(t * 0.8) * 0.3;
        c.goose.root.position.x = 1.6 + Math.sin(t * 25) * 0.004;
      }) };
    },
    // 4 Away over the hill
    (g) => {
      const hill = (x, z) => land(x, z) + 1.15 * Math.pow(Math.cos(Math.min(1, Math.hypot(x - 1.75, z + 1.35) / 1.75) * Math.PI / 2), 2);
      yard(g, [['p', 0.0, -2.9, 1.1], ['f', 1.6, -0.6, 1.2], ['f', 2.3, -0.9, 1.1]], hill);
      nest(g, 1.05, 1.45, 1.0);
      const c = { farmer: farmer(g, -0.75, 0.85, 0.45), goose: goose(g, 0, 1, 1, 0, 0.72) }, held = group(c.farmer.body, 0, 0.88, 0.55), p = new T.Vector3();
      const down = Array.from({ length: 9 }, () => { const m = ball(g, '#ffffff', 0.09, 0, 0, 0, 0.45, 0.12, 1); m.castShadow = false; return m; });
      const SIZE = 0.72, BODY = 0.5 * SIZE;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const f = c.farmer, b = c.goose, grab = 1 - at(t, 2.6, 0.25), shake = Math.sin(t * 17) * 0.09 * grab, off = clamp01((t - 2.6) / 2.2), away = at(t, 2.6, 1.6);
        held.position.y = 0.88 + shake;
        f.hold = [[mix(-0.42, -0.27, grab), mix(1.28, 0.88 + shake, grab), mix(0.2, 0.5, grab)], [mix(0.42, 0.27, grab), mix(1.28, 0.88 + shake, grab), mix(0.2, 0.5, grab)]];
        f.say(grab > 0.5 ? 0.6 + Math.sin(t * 8) * 0.3 : 0.8);
        f.look = mix(0.22, 0.02, grab); f.face = 0.45 * (1 - grab);
        f.update(t);
        g.worldToLocal(held.getWorldPosition(p));
        // Out of his hands, up, and then round and round above the hill.
        const w = (t - 20) * 0.5 + 0.9, X = 1.65 + Math.cos(w) * 0.9, Z = -0.9 + Math.sin(w) * 0.7;
        b.root.position.set(mix(p.x, X, away), mix(p.y - BODY, 2.75 + Math.sin(t * 1.5) * 0.12, away) + Math.sin(off * Math.PI) * 0.25, mix(p.z, Z, away) + Math.sin(off * Math.PI) * 0.75);
        const flying = Math.atan2(-0.9 * Math.sin(w), 0.7 * Math.cos(w));
        b.root.rotation.y = away < 1 ? mix(0.9, 0.9 + Math.atan2(Math.sin(flying - 0.9), Math.cos(flying - 0.9)), away) : flying;
        b.root.rotation.x = 0.25 * away;
        b.open = Math.max(1.1 + Math.sin(t * 13) * 0.75, 0) * mix(0.35, 1, at(t, 2.4, 0.3));
        b.jaw.rotation.x = 0.5 * Math.max(0, Math.sin(t * 6));
        b.look = 0.1;
        down.forEach((m, i) => {
          const n = clamp01((t - 0.4 - i * 0.3) / 3.5), a = i * 2.4;
          m.position.set(p.x + Math.cos(a) * (0.3 + n * 0.8), Math.max(0.05, mix(1.5, 0.03, n)), p.z + 0.2 + Math.sin(a) * 0.35 + n * 0.3);
          m.rotation.set(Math.sin(t * 2 + i) * 0.5 * (1 - n), a, Math.sin(t * 2.4 + i) * 0.6 * (1 - n));
          m.visible = n > 0;
        });
      }) };
    },
    // 5 No goose, no golden eggs
    (g) => {
      yard(g);
      barn(g, 1.35, -1.72, -0.3, 0.95);
      nest(g, 1.0, 1.15, 1.1);
      const feather = ball(g, '#ffffff', 0.12, 1.0, 0.2, 1.2, 0.4, 0.12, 1); feather.rotation.y = 0.7;
      const c = { farmer: farmer(g, -1.55, 0.95, 0.6), wife: wife(g, -0.45, 0.55, 0.45), goose: goose(g, 0, 3, -1, 0, 0.5) };
      const tears = [tear(c.farmer, 0.2, 0.0, 0.33), tear(c.wife, 0.2, 0.0, 0.33)], love = heart(g, 0, 0, 0, 0.25);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        c.farmer.sit = 1; c.farmer.look = -0.18; c.farmer.face = 0.15 + Math.sin(t * 0.7) * 0.15;
        c.farmer.hold = [[-0.17, 0.67, 0.36], [0.17, 0.67, 0.36]];
        c.wife.look = -0.2; c.wife.face = 0.2 + Math.sin(t * 0.6 + 1) * 0.12;
        c.wife.hold = [[-0.08, 0.76, 0.36], [0.08, 0.74, 0.38]];
        tears[0](t, 1); tears[1](t + 1.1, 1);
        // Far away she is happy and free.
        const w = (t - 20) * 0.3, x = -0.2 + Math.sin(w) * 1.3, b = c.goose;
        b.root.position.set(x, 3.35 + Math.sin(t * 1.2) * 0.1, -1.4 + Math.cos(w) * 0.4);
        b.root.rotation.set(0.25, Math.atan2(1.3 * Math.cos(w), -0.4 * Math.sin(w)), 0);
        b.open = Math.max(1.0 + Math.sin(t * 9) * 0.7, 0);
        love.position.set(x - 0.1, 4.25 + Math.sin(t * 1.4) * 0.05, -1.2);
        love.scale.setScalar(0.25 * (1 + Math.sin(t * 2.4) * 0.08));
      }) };
    },
  ];
});
