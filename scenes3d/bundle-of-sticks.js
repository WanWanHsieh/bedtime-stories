// 3D scenes for 〈一捆樹枝〉: three brothers, a bundle nobody can break, and sticks that snap one by one.
Art3D.add('bundle-of-sticks', ({ T, smooth, mix, clamp01, mesh, group, ball, limb, sign, heart, sweat, burst, yawner, play, person, cottage, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.25 });
  const land = (x, z) => flat(x, z) * 0.35;
  const yard = (g) => {
    island(g, land, '#86a850');
    cottage(g, -1.75, -1.5, 0.35, 0.95);
    meadow(g, land, [['p', 0.2, -2.8, 1.15], ['p', 1.5, -2.4, 1.2], ['p', 2.6, -1.4, 1.05], ['f', -2.7, 1.7, 1.2], ['f', 2.8, 1.3, 1.2], ['g', -1.0, 2.8], ['g', 1.3, 2.7], ['s', 2.9, 0.3, 1]]);
  };
  const farmer = (g, x, z, turn) => person('farmer', g, x, 0, z, turn, 1.2, { hair: '#e8e4dc', beard: '#e8e4dc', hat: '#d9b45c', top: '#6d8a5a', legs: '#6a5444' });
  const LOOKS = [{ hair: '#5a3a2a', top: '#d9604f', legs: '#4a5570' }, { hair: '#a8622e', top: '#4f86c4', legs: '#5a4a3e' }, { hair: '#2f2a34', top: '#e0a53c', legs: '#4f6a5a' }];
  const son = (g, i, x, z, turn = 0, size = 1.02) => { const a = person(`son${i + 1}`, g, x, 0, z, turn, size, LOOKS[i]); a.say = yawner(a.head, -0.14, 0.33, 0.08); a.say(0); return a; };
  const named = (f, sons) => ({ farmer: f, son1: sons[0], son2: sons[1], son3: sons[2] });
  const WOOD = ['#a97c50', '#94693f', '#b98a5b', '#84603c'];
  const stick = (parent, i = 0, long = 0.84) => limb(parent, WOOD[i % 4], 0.032, [-long / 2, 0, 0], [long / 2, 0, 0]);
  // Seven sticks with a rope around them, lying along x.
  const bundle = (parent, x = 0, y = 0, z = 0) => {
    const b = group(parent, x, y, z);
    for (let i = 0; i < 7; i++) { const s = stick(b, i, 0.8 + (i % 3) * 0.05), a = i * 1.05; if (i) s.position.set((i % 2) * 0.03, Math.cos(a) * 0.066, Math.sin(a) * 0.066); }
    for (const s of [-0.08, 0, 0.08]) mesh(new T.TorusGeometry(0.108, 0.018, 8, 24), '#f0dcae', s, 0, 0, b).rotation.y = Math.PI / 2;
    return b;
  };
  const GRIP = [[-0.27, 0.8, 0.42], [0.27, 0.8, 0.42]], HELD = [0, 0.8, 0.44];
  const PLACES = [[-0.45, 0.95, -0.35], [0.8, 0.7, -0.45], [2.0, 0.95, -0.55]];
  return [
    // 1 "Mine!" "No, mine!"
    (g) => {
      yard(g);
      const f = farmer(g, -2.05, 0.35, 0.8), sons = [son(g, 0, -0.75, 1.1, Math.PI / 2 - 0.35), son(g, 1, 1.0, 1.1, -Math.PI / 2 + 0.35), son(g, 2, 2.15, 0.55, -0.7)], c = named(f, sons);
      // Two of them pull at one rake.
      const rake = group(g, 0.12, 0.8, 1.45);
      limb(rake, '#b98a5b', 0.035, [-0.95, 0, 0], [0.85, 0, 0]);
      limb(rake, '#8a5c3a', 0.04, [0.9, -0.24, 0], [0.9, 0.24, 0]);
      for (let i = 0; i < 5; i++) limb(rake, '#8a5c3a', 0.018, [0.9, -0.2 + i * 0.1, 0], [1.05, -0.2 + i * 0.1, 0]);
      const marks = [0, 1, 2].map((i) => sign(g, '!', 0.55)), p = new T.Vector3();
      const grab = (a, x) => { a.body.updateWorldMatrix(true, false); return a.body.worldToLocal(rake.localToWorld(p.set(x, 0, 0))).toArray(); };
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const pull = Math.sin(t * 2.6) * 0.14;
        rake.position.x = 0.12 + pull;
        sons[0].root.position.x = -0.75 + pull; sons[1].root.position.x = 1.0 + pull;
        rake.updateWorldMatrix(true, false);
        sons[0].hold = [grab(sons[0], -0.42), grab(sons[0], -0.62)];
        sons[1].hold = [grab(sons[1], 0.66), grab(sons[1], 0.42)];
        sons.forEach((s, i) => { s.say(Math.max(0, Math.sin(t * 5 + i * 2.1))); s.look = 0.06; });
        sons[2].root.position.y = Math.abs(Math.sin(t * 4)) * 0.16;
        sons[2].reach = 0.75 + Math.sin(t * 8) * 0.06;
        marks.forEach((m, i) => { m.position.set([-0.75, 1.0, 2.15][i], 2.25 + Math.sin(t * 2 + i) * 0.05, 0.9); m.material.opacity = calm ? 0.9 : 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.5 + i * 2.1)); });
        f.face = Math.sin(t * 2.2) * 0.35; f.look = -0.08; // oh dear, oh dear
      }) };
    },
    // 2 A bundle for each son
    (g) => {
      yard(g);
      const f = farmer(g, -1.95, 0.75, 1.1), sons = PLACES.map(([x, z, turn], i) => son(g, i, x, z, turn)), c = named(f, sons);
      const all = sons.map(() => bundle(g)), p = new T.Vector3(), q = new T.Vector3();
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        f.hold = [[-0.25, 0.86, 0.42], [0.25, 0.86 + 0.12 * Math.sin(clamp01((t % 5) - 4) * Math.PI), 0.42]];
        sons.forEach((s, i) => { s.hold = GRIP; s.look = 0.05; s.face = -0.35 + Math.sin(t * 0.8 + i) * 0.1; });
      }, (t) => {
        // He throws them over, one after the other.
        all.forEach((b, i) => {
          const k = clamp01((t - 0.6 - i * 0.9) / 1.0), s = sons[i];
          g.worldToLocal(f.body.localToWorld(p.set(0, 0.9 + i * 0.16, 0.44)));
          g.worldToLocal(s.body.localToWorld(q.set(...HELD)));
          b.position.lerpVectors(p, q, k);
          b.position.y += Math.sin(k * Math.PI) * (1.5 + i * 0.25); // high over his brothers' heads
          b.position.z += Math.sin(k * Math.PI) * 0.6;
          b.rotation.set(k * Math.PI * 2, mix(f.root.rotation.y, s.root.rotation.y, k), 0);
        });
      }) };
    },
    // 3 Nobody can break it
    (g) => {
      yard(g);
      const f = farmer(g, -2.0, 0.3, 0.9), sons = PLACES.map(([x, z, turn], i) => son(g, i, x, z, turn * 0.6)), c = named(f, sons);
      const all = sons.map((s) => bundle(s.body, ...HELD)), drops = sons.map((s) => sweat(s, 0.12, 0.05));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        f.look = 0.04; f.face = 0.2;
        sons.forEach((s, i) => {
          const push = Math.max(0, Math.sin(t * 1.5 + i * 2)), shake = Math.sin(t * 31 + i) * 0.012 * push;
          const y = [0.8, 0.64, 0.92][i] + shake;
          s.hold = [[-0.27, y - 0.05 * push, 0.42], [0.27, y - 0.05 * push, 0.42]];
          all[i].position.y = y + 0.01;
          s.look = -0.2 * push; s.say(0.55 * push);
          s.root.rotation.x = [0.04, 0.12, -0.05][i] * push;
          s.step(1, Math.PI / 2, i === 1 ? 0.75 * push : 0); // the second one tries it over his knee
          drops[i](t, 0.4 + 0.6 * push);
        });
      }) };
    },
    // 4 Snap, snap, snap!
    (g) => {
      yard(g);
      const f = farmer(g, -2.0, 0.55, 0.95), sons = PLACES.map(([x, z, turn], i) => son(g, i, x, z, turn * 0.6)), c = named(f, sons);
      // The rope hangs from his hand, the other sticks lie at his feet.
      const rope = new T.CatmullRomCurve3([[0.3, 0.86, 0.42], [0.3, 0.6, 0.46], [0.36, 0.36, 0.44], [0.28, 0.2, 0.46]].map((p) => new T.Vector3(...p)));
      mesh(new T.TubeGeometry(rope, 20, 0.02, 8), '#f0dcae', 0, 0, 0, f.body);
      for (let i = 0; i < 6; i++) { const s = stick(g, i); s.position.set(-1.25 + (i % 3) * 0.12, 0.05 + (i > 2 ? 0.05 : 0), 1.75 + (i % 2) * 0.13); s.rotation.y = 0.3 + i * 0.35; }
      const halves = sons.map((s, i) => [-1, 1].map((d) => { const h = group(s.body); limb(h, WOOD[i], 0.036, [d * 0.16, 0, 0], [-d * 0.26, 0, 0]); return h; }));
      const pops = PLACES.map(([x, z]) => burst(g, x, 0.95, z + 0.55, 0.55));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        f.hold = [null, [0.3, 0.88, 0.42]]; f.look = 0.05;
        sons.forEach((s, i) => {
          const n = t - 1.6 - i * 0.7, k = clamp01(n / 0.14), joy = at(n, 0.5, 0.4);
          const lift = 0.12 * joy + Math.sin(t * 3 + i) * 0.02 * joy;
          s.hold = [-1, 1].map((d) => [d * (0.26 + 0.1 * k), 0.8 + lift, 0.42]);
          halves[i].forEach((h, j) => { const d = j ? 1 : -1; h.position.set(d * (0.26 + 0.1 * k), 0.8 + lift, 0.44); h.rotation.z = d * -0.75 * k; });
          pops[i](n / 0.7);
          s.root.position.y = Math.abs(Math.sin(t * 4 + i)) * 0.1 * joy;
          s.look = 0.1 * joy; s.say(0.8 * at(n, 0, 0.1) * (1 - 0.6 * joy));
        });
      }) };
    },
    // 5 Together, nothing can break you
    (g) => {
      yard(g);
      const f = farmer(g, -1.55, 0.95, 0.75), sons = [[0.15, 0.75, -0.35], [1.0, 0.6, -0.4], [1.85, 0.45, -0.45]].map((p, i) => son(g, i, ...p)), c = named(f, sons);
      const b = bundle(f.body, 0, 0.92, 0.44), love = heart(g, 1.0, 2.6, 0.7, 0.5);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const lift = 0.06 + 0.06 * Math.sin(t * 1.4);
        f.hold = [[-0.25, 0.9 + lift, 0.42], [0.25, 0.9 + lift, 0.42]];
        b.position.y = 0.9 + lift;
        f.look = 0.05; f.face = 0.12;
        // They look at each other and put their arms around each other.
        const near = at(t, 2.4, 1.2);
        sons.forEach((s, i) => {
          s.face = mix(-0.35, [0.5, Math.sin(t * 1.2) * 0.5, -0.5][i], near);
          s.root.rotation.z = Math.sin(t * 1.5) * 0.04 * near;
          const l = [mix(-0.34, -0.52, near), mix(0.56, 0.9, near), mix(0.14, 0.2, near)], r = [mix(0.34, 0.54, near), l[1], mix(0.14, -0.2, near)];
          s.hold = [i ? l : null, i < 2 ? r : null];
        });
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 3.6, 0.7) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.6 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
    // 6 Strong together
    (g) => {
      yard(g);
      const f = farmer(g, -2.2, 0.1, 0.7), sons = [0, 1, 2].map((i) => son(g, i, 0, 1.0, Math.PI / 2)), c = named(f, sons);
      const trunk = group(g, 0, 0.62, 1.5);
      limb(trunk, '#8a5f40', 0.15, [-1.55, 0, 0], [1.55, 0, 0]);
      for (const s of [-1, 1]) { ball(trunk, '#e6c493', 0.145, s * 1.66, 0, 0, 0.25, 1, 1); }
      limb(trunk, '#8a5f40', 0.05, [0.5, 0.1, 0], [0.66, 0.32, 0.02]);
      ball(trunk, '#7ab95f', 0.09, 0.7, 0.36, 0.02, 1, 0.5, 0.7);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 26), go = Math.min(1, (1 - k) * 25), x = mix(-0.35, 0.85, k), bob = Math.abs(Math.sin(t * 2.6)) * 0.035 * go;
        trunk.position.set(x, 0.62 + bob, 1.42);
        sons.forEach((s, i) => {
          s.root.position.set(x + (1 - i) * 1.02, bob, 1.0);
          s.step(t, 2.6, 0.6 * go);
          s.hold = [[-0.41, 0.72, 0.0], null];
          s.look = 0.05; s.face = -0.35 + Math.sin(t * 0.8 + i * 2) * 0.25;
        });
        // Father waves from the house.
        const n = t % 6, wave = at(n, 0.5, 0.4) * (1 - at(n, 4.6, 0.5));
        f.hold = [null, wave > 0.01 ? [mix(0.34, 0.5, wave) + Math.sin(t * 7) * 0.1 * wave, mix(0.56, 1.32, wave), 0.16] : null];
        f.face = 0.3; f.look = 0.06;
      }) };
    },
  ];
});
