// 3D scenes for 〈狐狸與葡萄〉: the grapes hang too high, so they must be sour.
Art3D.add('fox-and-grapes', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, water, grumble, thought, slab, play, fox, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850';
  const field = [['f', -2.6, 1.3, 1.3], ['f', 2.7, 1.4, 1.3], ['f', -1.3, 2.6, 1.3], ['g', 0.4, 2.8], ['g', -3.0, 0.3], ['g', 1.9, 2.4], ['g', -0.7, 1.9]];
  // A bunch of round grapes hanging from its stem at x, y, z.
  const bunch = (parent, x, y, z, size = 1, color = '#7d4fb0', dark = '#3a1d66') => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    const one = new T.SphereGeometry(0.13, 20, 14), skin = clay(color, { roughness: 0.3, emissive: dark, emissiveIntensity: 0.35 });
    limb(g, '#6d8f45', 0.025, [0, 0.18, 0], [0, -0.05, 0]);
    [[5, 0.17], [6, 0.2], [5, 0.16], [3, 0.09], [1, 0]].forEach(([n, r], row) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + row * 0.6;
        mesh(one, skin, Math.cos(a) * r, -0.1 - row * 0.16, Math.sin(a) * r, g);
      }
    });
    return g;
  };
  // A high fence from x0 to x1 with the vine on top. Returns the bunches so they can swing.
  const vineyard = (g, x0, x1, spots) => {
    const H = 2.55, Z = -0.75, wood = '#b98a5c';
    for (let x = x0; x <= x1 + 0.01; x += 0.4) slab(g, wood, 0.3, H, 0.1, x, H / 2, Z, 0.05);
    for (const y of [0.75, 1.9]) slab(g, '#a37548', x1 - x0 + 0.4, 0.16, 0.08, (x0 + x1) / 2, y, Z - 0.08, 0.03);
    const way = new T.CatmullRomCurve3([0, 1, 2, 3, 4, 5].map((i) => new T.Vector3(mix(x0 - 0.3, x1 + 0.2, i / 5), H + 0.2 + (i % 2 ? 0.14 : 0), Z + 0.22)));
    mesh(new T.TubeGeometry(way, 50, 0.055, 10), '#7a5a3a', 0, 0, 0, g);
    const leaf = new T.SphereGeometry(0.24, 18, 10);
    for (let i = 0; i < 15; i++) {
      const p = way.getPointAt((i + 0.5) / 15);
      const m = mesh(leaf, ['#5fa65a', '#74b865', '#4f9450'][i % 3], p.x, p.y + Math.sin(i * 2.1) * 0.13, p.z + 0.06 + (i % 2) * 0.09, g);
      m.scale.set(1.1, 0.9, 0.3);
      m.rotation.set(0.3 * Math.sin(i), 0.4 * Math.cos(i * 1.7), i * 1.3);
    }
    return spots.map(([x, s = 1]) => bunch(g, x, H + 0.12, Z + 0.42, s));
  };
  const swing = (all, t) => all.forEach((b, i) => (b.rotation.z = Math.sin(t * 1.2 + i * 1.8) * 0.07));
  const place = (g, more = [['p', -2.8, -0.9, 1.0], ['p', -1.9, -2.2, 1.2]]) => {
    island(g, flat, GRASS);
    meadow(g, flat, [...more, ...field]);
  };
  const walking = (f, t, on, speed = 7) => {
    f.step(t, speed, 0.6 * on);
    f.root.position.y = Math.abs(Math.sin(t * speed)) * 0.05 * on;
  };
  // Drops of sweat flying off a tired head.
  const sweat = (f, y, z) => {
    const all = [0, 1, 2, 3].map(() => ball(f.head, water(), 0.05, 0, 0, 0, 0.8, 1.3, 0.8));
    return (t, k) => all.forEach((d, i) => {
      const a = (t * 0.6 + i / 4 + 0.1) % 1, side = i % 2 ? 1 : -1;
      d.position.set(side * (0.5 + a * 0.3), y + 0.25 - a * a * 0.5, z);
      d.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * k));
    });
  };
  return [
    // 1 A hot day and a rumbling tummy
    (g) => {
      place(g, [['p', -2.8, -0.9, 1.0], ['p', -1.7, -2.2, 1.25], ['p', 0.4, -2.7, 1.1], ['p', 2.6, -1.3, 1.1]]);
      const c = { fox: fox(g, 'walk', -2.4, 0, 0.9, 1.35, 1.2) };
      const waves = grumble(g, 0.3, 0.75, 1.75), hot = sweat(c.fox, 0.1, 0.1);
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 3.6), stop = at(t, 3.8, 0.8);
        c.fox.root.position.x = mix(-2.4, 0.2, k);
        walking(c.fox, t, k > 0 && k < 1 ? 1 : 0);
        c.fox.root.rotation.y = mix(1.35, 0.45, stop);
        const r = waves(t > 4.4 ? t - 4.4 + 0.7 : 0);
        c.fox.look = -0.2 * stop - r * 0.12;
        hot(t, 1);
      }) };
    },
    // 2 Big purple grapes over a high fence
    (g) => {
      place(g);
      const all = vineyard(g, -0.3, 2.9, [[0.35, 1.05], [1.4, 1.2], [2.45, 1]]);
      const c = { fox: fox(g, 'walk', -3.0, 0, 0.8, 1.45, 1.1) };
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 2.6);
        c.fox.root.position.x = mix(-3.0, -1.25, k);
        walking(c.fox, t, k > 0 && k < 1 ? 1 : 0);
        c.fox.look = 0.42 * at(t, 2.8, 0.6);
        swing(all, t);
      }) };
    },
    // 3 "Those grapes look so sweet"
    (g) => {
      place(g);
      const all = vineyard(g, 0.1, 2.9, [[0.75, 1.15], [1.75, 1.2], [2.6, 0.95]]);
      const c = { fox: fox(g, 'sit', -0.85, 0, 0.8, 0.65, 1.3) };
      const idea = thought(g, -1.75, 2.75, 0.2, 0.6, [-1.05, 2.2, 0.6]);
      bunch(idea, 0, 0.42, 0.4, 1.25);
      return { sky: 'day', ...play(c, (t) => {
        c.fox.look = 0.3 + Math.sin(t * 0.9) * 0.05;
        idea.show(t, at(t, 1.4, 1.4));
        swing(all, t);
      }) };
    },
    // 4 Back, run, jump … missed!
    (g) => {
      place(g);
      const all = vineyard(g, -0.1, 2.9, [[0.85, 1.0], [1.75, 1.05], [2.55, 0.9]]);
      const c = { fox: fox(g, 'walk', -1.4, 0, 0.6, 1.5, 1.0) };
      return { sky: 'day', ...play(c, (t) => {
        const a = (t + 0.7) % 6; // so that the still picture shows the jump
        const back = at(a, 0, 1.2), run = clamp01((a - 1.4) / 0.9), fly = clamp01((a - 2.3) / 0.9), home = at(a, 4.4, 1.4);
        const f = c.fox.root;
        f.position.x = mix(mix(mix(-1.4, -2.5, back), -1.0, run), 0.2, fly);
        f.position.x = mix(f.position.x, -1.4, home);
        walking(c.fox, t, (a < 1.2 || home * (1 - home) > 0.01) ? 0.7 : run > 0 && run < 1 ? 1 : 0, run > 0 && run < 1 ? 15 : 7);
        f.position.y += Math.sin(fly * Math.PI) * 0.6;
        f.rotation.x = 0;
        f.rotation.y = mix(1.5, 0.9, fly) + home * 0.6;
        c.fox.body.rotation.x = -Math.sin(fly * Math.PI) * 0.55;
        if (fly > 0 && fly < 1) c.fox.step(0, 0, 0), c.fox.legs.forEach((leg, i) => (leg.rotation.x = i < 2 ? -0.9 : 0.8));
        c.fox.look = 0.2 + Math.sin(fly * Math.PI) * 0.2 - at(a, 3.3, 0.4) * (1 - home) * 0.45;
        swing(all, t);
      }) };
    },
    // 5 Again and again, until he was out of breath
    (g) => {
      place(g);
      const all = vineyard(g, 0.1, 2.9, [[0.8, 1.05], [1.7, 1.1], [2.55, 0.95]]);
      const c = { fox: fox(g, 'sit', -0.75, 0, 0.75, 0.55, 1.2) };
      const drops = sweat(c.fox, 0.2, 0.2);
      return { sky: 'day', ...play(c, (t) => {
        // Every jump is a little lower.
        const n = t / 1.05, i = Math.floor(n), tired = at(t, 5.2, 1);
        c.fox.root.position.y = i < 5 ? Math.sin((n % 1) * Math.PI) * (0.7 - i * 0.12) : 0;
        c.fox.look = mix(0.4, -0.3, tired);
        drops(t, at(t, 2, 1));
        swing(all, t);
      }, (t) => {
        const pant = Math.sin(t * 7) * at(t, 5.2, 1);
        c.fox.body.scale.y *= 1 + pant * 0.022;
        c.fox.body.scale.x *= 1 - pant * 0.012;
      }) };
    },
    // 6 Nose in the air: "Those grapes are sour anyway"
    (g) => {
      place(g);
      const all = vineyard(g, 0.5, 2.9, [[1.1, 1.1], [2.1, 1.1]]);
      const c = { fox: fox(g, 'sit', -0.85, 0, 0.85, 0.5, 1.35) };
      const idea = thought(g, -2.05, 2.55, 0.1, 0.58, [-1.3, 2.15, 0.6]);
      bunch(idea, 0, 0.42, 0.4, 1.25, '#a9c94f', '#5a7a1a'); // green and sour
      return { sky: 'day', ...play(c, (t) => {
        const proud = at(t, 1.0, 1.2);
        c.fox.root.rotation.y = mix(0.5, -0.55, proud); // turns his back on them
        c.fox.sleep = at(t, 1.8, 0.6);
        idea.show(t, at(t, 2.6, 1.4));
        swing(all, t);
      }, (t) => {
        const proud = at(t, 1.0, 1.2);
        c.fox.head.rotation.x = -0.42 * proud + Math.sin(t * 0.9) * 0.03;
        c.fox.head.rotation.z = Math.sin(t * 1.6) * 0.06 * proud;
      }) };
    },
    // 7 And off he walked … with one look back
    (g) => {
      place(g, [['p', -2.7, -1.0, 1.05], ['p', -1.7, -2.2, 1.25]]);
      const all = vineyard(g, 0.9, 2.9, [[1.4, 1.05], [2.35, 1.05]]);
      const c = { fox: fox(g, 'walk', 0.8, 0, 1.0, -1.35, 1.15) };
      return { sky: 'dusk', ...play(c, (t) => {
        const k = clamp01((t - 0.3) / 6);
        c.fox.root.position.x = mix(0.8, -1.55, k);
        walking(c.fox, t, k > 0 && k < 1 ? 1 : 0, 6);
        c.fox.look = 0.18;
        swing(all, t);
      }, (t) => { c.fox.head.rotation.y = 1.15 * at(t, 6.6, 0.8); }) };
    },
  ];
});
