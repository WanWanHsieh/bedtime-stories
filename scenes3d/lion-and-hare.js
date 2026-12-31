// 3D scenes for 〈獅子和聰明的兔子〉: a hungry lion, a clever little hare and a lion at the bottom of a well.
Art3D.add('lion-and-hare', ({ T, TAU, smooth, mix, clamp01, clay, mesh, group, ball, softCone, sign, heart, water, thought, yawner, rename, play, lion, bunny, sheep, duck, mouse, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.25 });
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));
  const words = (g, char = '!', size = 0.55) => { const m = sign(g, char, size); return (t, k, x, y, z) => { m.position.set(x, y + Math.sin(t * 2) * 0.05, z); m.material.opacity = k; }; };
  const GREEN = '#6f9f52', land = (x, z) => flat(x, z) * 0.35;
  const TREES = [['p', -2.7, -1.1, 1.25], ['p', -1.7, -2.3, 1.45], ['p', -0.4, -2.85, 1.35], ['p', 1.0, -2.7, 1.45], ['p', 2.4, -1.9, 1.25]];
  const forest = (g, spots = [], height = land, trees = TREES) => { island(g, height, GREEN); meadow(g, height, [...trees, ...spots]); };
  const hare = (g, size = 0.72) => { const a = rename(bunny(g, 0, 0, 0, 0, size, '#d9b48c'), 'hare'); a.say = yawner(a.head, -0.17, 0.38, 0.06); a.say(0); return a; };
  const put = (a, x, z, turn, hop = 0, height = land) => { a.root.position.set(x, height(x, z) + hop, z); a.root.rotation.y = turn; };
  const crown = (head) => { const c = group(head, 0, 0.42, 0.06); mesh(new T.CylinderGeometry(0.25, 0.23, 0.13, 32), '#ffcf4a', 0, 0.06, 0, c); for (let i = 0; i < 7; i++) { const w = (i / 7) * TAU; mesh(softCone(0.07, 0.17, 14), '#ffcf4a', Math.sin(w) * 0.2, 0.1, Math.cos(w) * 0.2, c); } return c; };

  // The lion's den: a heap of rocks with a dark opening, facing +z.
  const den = (g, x, z, turn, size = 1) => {
    const d = group(g, x, 0, z);
    d.rotation.y = turn; d.scale.setScalar(size);
    for (const [px, py, pz, r, c] of [[-0.95, 0.4, 0, 0.62, '#a49aa8'], [0.95, 0.42, 0, 0.64, '#968c9c'], [-0.62, 1.12, -0.05, 0.55, '#968c9c'], [0.62, 1.14, -0.05, 0.56, '#a49aa8'], [0, 1.48, -0.08, 0.6, '#b0a6b2'], [0, 0.8, -0.6, 0.95, '#8d8393']]) ball(d, c, r, px, py, pz, 1.1, 0.95, 0.9);
    ball(d, '#35293a', 0.66, 0, 0.55, 0.12, 0.95, 1.1, 0.5).castShadow = false;
    return d;
  };

  // ---------- The well ----------
  const C = [0.55, 0.45], WR = 0.74, RIM = 0.52, LEVEL = 0.32; // place, inner radius, height of the wall and of the water
  const pit = (x, z) => (Math.hypot(x - C[0], z - C[1]) < WR + 0.05 ? -1.05 : land(x, z));
  const well = (g) => {
    const w = group(g, C[0], 0, C[1]);
    mesh(new T.CylinderGeometry(WR + 0.19, WR + 0.22, RIM + 0.1, 56, 1, true), '#a39aa6', 0, RIM / 2 - 0.03, 0, w);
    mesh(new T.CylinderGeometry(WR, WR, RIM + 1.05, 56, 1, true), clay('#6f6679', { side: T.DoubleSide }), 0, (RIM - 1.05) / 2, 0, w);
    mesh(new T.CylinderGeometry(WR, WR, 0.02, 48), '#23476b', 0, -1.0, 0, w);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ball(w, i % 2 ? '#b8afba' : '#c6bec8', 0.165, Math.sin(a) * (WR + 0.1), RIM, Math.cos(a) * (WR + 0.1), 1.05, 0.62, 1.05); }
    for (let i = 0; i < 13; i++) { const a = (i / 13) * TAU + 0.2; ball(w, '#8f8594', 0.13, Math.sin(a) * (WR + 0.14), 0.16 + (i % 2) * 0.16, Math.cos(a) * (WR + 0.14), 1.2, 0.75, 0.7); }
    const top = mesh(new T.CylinderGeometry(WR, WR, 0.01, 48), clay('#6fbdf0', { roughness: 0.12, transparent: true, opacity: 0.3, depthWrite: false }), 0, LEVEL, 0, w);
    top.castShadow = top.receiveShadow = false;
    return w;
  };
  const bucket = (g, x, z) => { const b = group(g, x, land(x, z), z); mesh(new T.CylinderGeometry(0.2, 0.16, 0.3, 28), '#b98146', 0, 0.15, 0, b); for (const y of [0.07, 0.25]) mesh(new T.TorusGeometry(0.17 + y * 0.12, 0.018, 8, 28), '#7a7f94', 0, y, 0, b).rotation.x = Math.PI / 2; mesh(new T.CylinderGeometry(0.175, 0.175, 0.01, 28), '#5a3d2a', 0, 0.3, 0, b); };

  return [
    // 1 The lion chases everybody
    (g) => {
      forest(g, [['s', 0.1, -0.1, 2.4], ['m', 0.5, 0.05, 1.3], ['g', -1.0, 2.9], ['g', 1.3, 2.8], ['f', -0.35, 0.15, 1.2]]);
      const l = lion(g, 'walk', 0, 0, 0, 0, 0.85), c = { lion: l, hare: hare(g, 0.68), sheep: sheep(g, 'sheep', 0, 0, 0, 0, 0.8), duck: duck(g, 0, 0, 0, 0, 0.62) };
      const RUN = [['lion', 0, 0.09], ['sheep', 1.75, 0.09], ['hare', 2.75, 0.3], ['duck', 3.65, 0.14]];
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const w = t * (calm ? 0.35 : 0.6);
        for (const [n, ahead, high] of RUN) {
          // Round and round the rock, clockwise as seen from above.
          const a = 2.6 - w - ahead, x = Math.cos(a) * 2.2, z = Math.sin(a) * 1.35 + 0.25;
          put(c[n], x, z, Math.atan2(Math.sin(a) * 2.2, -Math.cos(a) * 1.35), Math.abs(Math.sin(t * 7 + ahead)) * high);
          c[n].step?.(t, 11, 0.9); c[n].droop = n === 'lion' ? 0 : 0.8;
        }
        l.roar = 0.25 + 0.4 * Math.max(0, Math.sin(t * 2.4)); l.look = 0.05;
      }) };
    },
    // 2 The animals go to the lion together
    (g) => {
      forest(g, [['f', -0.8, 2.5, 1.3], ['m', -2.8, 0.6, 1.3], ['g', 0.8, 2.8]], land, TREES.slice(0, 3));
      den(g, 1.75, -1.35, -0.45, 1.05);
      const l = lion(g, 'lie', 1.45, 0, 0.35, -0.75, 1.0), c = { lion: l, sheep: sheep(g, 'sheep', 0, 0, 0, 0, 0.92), hare: hare(g, 0.72), duck: duck(g, 0, 0, 0, 0, 0.66), mouse: mouse(g, 0, 0, 0, 0, 0.62) }, please = words(g, '!', 0.45);
      const SPOT = { sheep: [-1.6, 0.1], hare: [-0.85, 0.95], duck: [-1.85, 1.35], mouse: [-0.95, 1.85] };
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 2.4), go = Math.min(1, (1 - k) * 8);
        Object.entries(SPOT).forEach(([n, [x, z]], i) => { put(c[n], x - 0.7 * (1 - k), z, 1.35 + i * 0.05, Math.abs(Math.sin(t * 7 + i)) * 0.09 * go); c[n].step?.(t, 8, 0.6 * go); c[n].droop = 0.5; c[n].look = 0.12 + 0.05 * Math.sin(t * 2 + i); });
        c.hare.say(t > 2.8 && t < 7 ? chat(t) : 0); c.hare.reach = 0.35 * at(t, 2.8, 0.4) * (1 - at(t, 7, 0.5)); please(t, at(t, 2.8, 0.4) * (1 - at(t, 7, 0.6)), -0.85, 2.05, 0.95);
        // He thinks about it, then nods.
        l.look = -0.05 + 0.16 * Math.sin(t * 3.4) * at(t, 7.6, 0.4) * (1 - at(t, 10.5, 0.6)); l.face = 0.18 * Math.sin(t * 0.9); l.roar = t > 7.6 && t < 9.5 ? 0.5 * chat(t) : 0.08 * 0;
      }) };
    },
    // 3 Slowly, slowly, thinking and thinking
    (g) => {
      forest(g, [['f', -1.2, 2.2, 1.4], ['f', 2.3, 1.9, 1.3], ['m', -2.7, 0.7, 1.4], ['s', 2.7, 0.2, 1.5], ['g', 0.3, 2.8]]);
      for (let i = 0; i < 11; i++) ball(g, '#d9c08c', 0.2, -2.75 + i * 0.55, land(-2.75 + i * 0.55, 0.95 + 0.12 * Math.sin(i)) + 0.005, 0.95 + 0.12 * Math.sin(i), 1.5, 0.1, 1.1).castShadow = false;
      const h = hare(g, 1.05), c = { hare: h }, idea = thought(g, 0.95, 3.35, 0, 0.85, [0.35, 2.0, 0.9]), other = lion(idea, 'walk', 0, -0.86, 0.3, 0.55, 0.74), q = words(g, '?', 0.55), aha = words(g, '!', 0.55);
      other.root.scale.z = 0.25;
      crown(other.head); rename(other, 'hare'); // a part of the hare's thought
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        // One small hop, then a long think.
        const n = Math.min(4, Math.floor(t / 1.7)), u = n < 4 ? clamp01((t - n * 1.7 - 0.9) / 0.6) : 0, x = -2.2 + (n + smooth(u)) * 0.58;
        put(h, x, 0.95, mix(1.2, 0.35, at(t, 7, 0.8)), Math.sin(u * Math.PI) * 0.2);
        const got = at(t, 8.4, 0.5);
        h.look = mix(-0.1, 0.12, got); h.face = 0.2 * Math.sin(t * 1.3) * (1 - got); h.reach = 0.55; h.say(0.5 * got * (1 - at(t, 11, 1)));
        q(t, at(t, 0.8, 0.5) * (1 - at(t, 7.4, 0.4)), x + 0.1, 2.5, 0.95); aha(t, got * (1 - at(t, 10.4, 0.6)), 0.15, 2.5, 0.95);
        idea.show(t, at(t, 9, 1.6)); other.update(t);
      }) };
    },
    // 4 "He says he is the king of the forest!"
    (g) => {
      forest(g, [['f', -0.8, 2.5, 1.3], ['m', -2.8, 0.6, 1.3], ['g', 0.8, 2.8]], land, TREES.slice(0, 3));
      den(g, 1.95, -1.4, -0.45, 1.0);
      const l = lion(g, 'walk', 0, 0, 0, 0, 1.0), h = hare(g, 0.8), c = { lion: l, hare: h }, loud = words(g, '!', 0.6), tale = thought(g, -0.95, 3.3, 0, 0.85, [-1.15, 1.75, 0.9]), other = lion(tale, 'walk', 0, -0.86, 0.3, 0.55, 0.74);
      other.root.scale.z = 0.25;
      crown(other.head); rename(other, 'hare'); // a part of the hare's thought
      return { sky: 'gold', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 1.8), roar = at(t, 2, 0.3) * (1 - at(t, 4.2, 0.4)), mad = at(t, 9.5, 0.5);
        put(l, 1.35, 0.35, -1.0); l.roar = roar * (0.8 + 0.25 * Math.sin(t * 13)) + 0.45 * mad * Math.abs(Math.sin(t * 2)); l.look = -0.1; l.face = 0.08 * Math.sin(t); l.step(t, 7, 0.2 * mad);
        loud(t, Math.max(roar, 0.9 * mad), 1.1, 2.75, 0.6);
        put(h, mix(-2.3, -1.2, k), 0.95, 1.15, Math.abs(Math.sin(t * 5)) * 0.14 * Math.min(1, (1 - k) * 8));
        h.droop = 0.8 * roar; h.look = 0.2; h.say(t > 4.6 && t < 9 ? chat(t) : 0); h.reach = 0.3 + 0.4 * at(t, 4.6, 0.4) * (1 - at(t, 9, 0.5)); h.open = 0.3 * at(t, 4.6, 0.4) * (1 - at(t, 9, 0.5));
        tale.show(t, at(t, 5, 1.4)); other.update(t); other.roar = 0.35 * Math.max(0, Math.sin(t * 2));
      }) };
    },
    // 5 A deep well
    (g) => {
      forest(g, [['f', 2.4, 1.6, 1.3], ['m', -2.8, 0.7, 1.3], ['g', -0.6, 2.9]], pit);
      well(g); bucket(g, 1.95, 0.75);
      const l = lion(g, 'walk', 0, 0, 0, 0, 0.95), h = hare(g, 0.78), c = { lion: l, hare: h }, down = words(g, '!', 0.5);
      return { sky: 'gold', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 3.6), go = Math.min(1, (1 - k) * 8), there = at(t, 3.8, 0.6);
        put(l, mix(-2.0, -1.35, k), mix(0.1, 0.2, k), 1.4); l.step(t, 6, 0.75 * go); l.roar = 0.4 * there * Math.max(0, Math.sin(t * 2.4)); l.look = -0.12 * there; l.face = 0.12 * Math.sin(t);
        put(h, mix(-0.9, -0.28, k), mix(1.55, 1.6, k), mix(1.3, 2.45, there) - 0.9 * there, Math.abs(Math.sin(t * 6)) * 0.16 * go);
        h.reach = 0.62 * there; h.say(t > 4.2 && t < 8 ? chat(t) : 0); h.face = mix(-0.4, 0.15, Math.max(0, Math.sin(t * 0.8))) * there; h.look = 0.08;
        down(t, at(t, 4.2, 0.4) * (0.75 + 0.25 * Math.sin(t * 3)), C[0], 1.35, C[1]);
      }) };
    },
    // 6 Another lion looks up at him
    (g) => {
      forest(g, [['f', 2.5, 1.4, 1.3], ['m', -2.8, 0.7, 1.3]], pit);
      well(g); bucket(g, 2.0, 0.55);
      const l = lion(g, 'walk', 0, 0, 0, 0, 0.95), h = hare(g, 0.72), c = { lion: l, hare: h }, loud = [words(g, '!', 0.5), words(g, '!', 0.5)];
      // Only the head of the lion in the water: it looks up, and stands on its head for us, as in a mirror.
      const other = lion(g, 'walk', C[0], 0, 0, 0, 0.82);
      other.body.children.forEach((o) => { if (o !== other.head) o.visible = false; });
      other.root.rotation.order = 'YXZ'; other.root.rotation.set(-Math.PI / 2, Math.PI, 0);
      other.root.position.set(C[0], LEVEL - 0.92, C[1] - 1.42 * 0.82 - 0.17);
      return { sky: 'gold', view: () => ({ y: 7.3, z: 4.9, look: 0.35 }), ...play(c, (t) => {
        const peep = at(t, 0.6, 1), roar = at(t, 3, 0.4) * Math.max(0.12, Math.sin((t - 3) * 2.2));
        put(l, C[0], C[1] - 1.55 + 0.12 * peep, 0); l.look = -0.62 * peep; l.face = 0; l.roar = roar;
        l.root.rotation.order = 'YXZ'; l.root.rotation.x = 0.1 * peep;
        other.jump = l.jump; other.roar = roar; other.look = 0; other.face = 0;
        put(h, -1.05, 1.35, 1.1); h.look = 0.08; h.face = 0.2 * Math.sin(t); h.reach = 0.6; h.say(0.3 * at(t, 5, 0.5) * Math.abs(Math.sin(t * 4)));
        loud[0](t, Math.min(1, roar * 1.3), C[0] + 0.95, 2.1, C[1] - 0.8); loud[1](t, Math.min(1, roar * 1.3), C[0] + 0.62, 0.95, C[1] + 0.6);
      }, (t) => { other.update(t); other.body.position.y = 0; other.root.position.y = LEVEL - 0.92 - 0.5 * Math.max(0, l.body.position.y); other.root.position.z = C[1] - 1.42 * 0.82 - 0.17 - 0.12 * (1 - at(t, 0.6, 1)); }) };
    },
    // 7 Splash!
    (g) => {
      forest(g, [['f', 2.5, 1.5, 1.3], ['m', -2.8, 0.7, 1.3], ['g', 0.4, 2.9]], pit, [['p', -2.95, -0.95, 1.0], ['p', -1.15, -1.9, 1.45], ['p', 0.2, -2.8, 1.35], ['p', 1.5, -2.5, 1.45], ['p', 2.6, -1.4, 1.2]]);
      well(g);
      const l = lion(g, 'walk', 0, 0, 0, 0, 0.95), c = { lion: l, hare: hare(g, 0.8), sheep: sheep(g, 'sheep', 0, 0, 0, 0, 0.85), duck: duck(g, 0, 0, 0, 0, 0.64), mouse: mouse(g, 0, 0, 0, 0, 0.6) }, IN = 1.5, OUT = 3.6, splash = Array.from({ length: 16 }, () => ball(g, water(), 0.08, 0, 0, 0, 0.9, 1.2, 0.9)), wet = Array.from({ length: 7 }, () => ball(l.root, water(), 0.05, 0, 0, 0, 0.8, 1.3, 0.8)), love = heart(g, 0.55, 2.35, 0.6, 0.45);
      l.root.rotation.order = 'YXZ';
      const WAY = new T.CatmullRomCurve3([[-0.75, 0.6], [-1.5, 0.5], [-2.05, -0.35], [-1.95, -1.4], [-1.15, -2.45]].map(([x, z]) => new T.Vector3(x, 0, z))), p = new T.Vector3(), q = new T.Vector3();
      // They come out from behind the trees when he has gone.
      const COME = { hare: [[2.5, -2.1], [1.6, -1.6], [1.85, 1.1], -1.3], sheep: [[1.5, -3.0], [2.35, -1.9], [1.75, -0.4], -0.8], mouse: [[-3.0, -1.4], [-2.2, -1.3], [-1.6, 0.9], 0.8], duck: [[0.2, -3.25], [-0.75, -2.5], [-0.75, -0.35], 0.5] };
      return { sky: 'gold', view: VIEW, ...play(c, (t, calm) => {
        const f = clamp01((t - 0.4) / (IN - 0.4)), s = clamp01((t - IN) / 1.0), e = clamp01((t - OUT) / 1.1), k = clamp01((t - OUT - 1.4) / 4.2);
        l.root.visible = t < IN || (t > OUT && k < 1); // under the water, and later far away
        if (t < IN) { // head first
          l.root.position.set(C[0], mix(0, 0.05, f) + Math.sin(f * Math.PI) * 1.25, mix(C[1] - 1.75, C[1], smooth(f))); l.root.rotation.set(1.45 * smooth((f - 0.35) / 0.65), 0, 0); l.root.scale.setScalar(mix(0.95, 0.6, smooth((f - 0.5) / 0.5))); l.roar = 0.8; l.step(t, 10, 0.5);
        } else if (k <= 0) { // out again, over the wall
          l.root.position.set(mix(C[0], -0.75, smooth(e)), mix(-0.9, 0, e) + Math.sin(e * Math.PI) * 1.15, mix(C[1], 0.6, e)); l.root.rotation.set(-0.9 * (1 - smooth(e * 1.2)), -1.5, 0); l.root.scale.setScalar(mix(0.6, 0.95, smooth(e * 1.5))); l.roar = 0.15; l.step(t, 9, 0.6 * (1 - e));
        } else {
          WAY.getPointAt(k, p); WAY.getTangentAt(Math.min(0.999, k), q);
          l.root.position.set(p.x, land(p.x, p.z) + Math.abs(Math.sin(t * 9)) * 0.09, p.z); l.root.rotation.set(0, Math.atan2(q.x, q.z), 0); l.root.scale.setScalar(mix(0.95, 0.42, smooth(k))); l.step(t, 11, 0.9); l.roar = 0;
        }
        l.droop = t > OUT ? 0.9 : 0; l.look = t > OUT ? -0.12 : 0;
        wet.forEach((d, i) => { const n = (t * 0.8 + i / 7) % 1, w = i * 2.4; d.position.set(Math.cos(w) * 0.45, 1.35 - n * n * 1.2, Math.sin(w) * 0.6); d.scale.setScalar(t > OUT ? Math.max(0.001, Math.sin(n * Math.PI)) : 0.001); });
        splash.forEach((d, i) => { const w = i * 2.4, two = clamp01((t - OUT) / 0.8), u = t > OUT ? two : s, r = 0.2 + u * (0.45 + (i % 3) * 0.16); d.position.set(C[0] + Math.cos(w) * r, LEVEL + 0.1 + Math.sin(u * Math.PI) * (0.9 + (i % 4) * 0.28), C[1] + Math.sin(w) * r); d.scale.setScalar(u > 0 && u < 1 ? 1 : 0.001); });
        const joy = at(t, OUT + 8.8, 0.6);
        Object.entries(COME).forEach(([n, [from, by, to, turn]], i) => { const j = clamp01((t - OUT - 5.4 - i * 0.4) / 2.2), go = Math.min(1, j * 8, (1 - j) * 8), a = c[n]; const on = (n) => mix(mix(from[n], by[n], j), mix(by[n], to[n], j), j), way = Math.atan2(mix(by[0] - from[0], to[0] - by[0], j), mix(by[1] - from[1], to[1] - by[1], j)); put(a, on(0), on(1), mix(way, turn, smooth((j - 0.8) / 0.2)), Math.abs(Math.sin(t * 5 + i)) * (0.12 * go + (calm ? 0.05 : 0.16) * joy)); a.step?.(t, 9, 0.6 * go); a.droop = 0.8 * (1 - at(t, OUT + 5.4, 0.8)); a.look = 0.1; });
        c.hare.open = 0.8 * joy; c.hare.reach = 0.6 * joy; c.hare.say(0.6 * joy); c.mouse.open = 0.7 * joy; c.mouse.reach = 0.5 * joy;
        love.position.y = 2.35 + Math.sin(t * 1.4) * 0.05; love.scale.setScalar(Math.max(0.001, 0.45 * joy * (1 + Math.sin(t * 2.4) * 0.07)));
      }) };
    },
  ];
});
