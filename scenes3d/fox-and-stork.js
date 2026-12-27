// 3D scenes for 〈狐狸和鸛鳥〉: soup on flat plates, soup in tall jars.
Art3D.add('fox-and-stork', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, grumble, thought, play, fox, stork, cottage, island, meadow, bigTree, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850', TOP = 0.52; // TOP = height of the table
  const field = [['f', -2.6, 1.3, 1.3], ['f', 2.7, 1.4, 1.3], ['f', -1.3, 2.6, 1.3], ['g', 0.4, 2.8], ['g', -3.0, 0.3], ['g', 1.9, 2.4]];
  const place = (g, more = [['p', -2.8, -0.9, 1.0], ['p', -1.8, -2.2, 1.25], ['p', 0.2, -2.7, 1.15], ['p', 2.0, -2.1, 1.2], ['p', 2.9, -0.8, 1.0]]) => {
    island(g, flat, GRASS);
    meadow(g, flat, [...more, ...field]);
  };
  const lathe = (pts) => new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), 40);
  const soup = () => clay('#f0a04b', { roughness: 0.25, emissive: '#c9641a', emissiveIntensity: 0.3 });
  const table = (g) => {
    mesh(new T.CylinderGeometry(1.12, 1.12, 0.1, 48), '#b98a5c', 0, TOP - 0.05, 0.55, g);
    mesh(new T.CylinderGeometry(0.2, 0.42, TOP, 28), '#8f6a45', 0, TOP / 2 - 0.02, 0.55, g);
  };
  // A flat plate. plate.fill(k): 1 full … 0 licked clean.
  const plate = (parent, x, y, z, size = 1) => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    mesh(lathe([[0, 0], [0.24, 0], [0.38, 0.07], [0.36, 0.085], [0.24, 0.03], [0, 0.03]]), clay('#eef3fb', { side: T.DoubleSide }), 0, 0, 0, g);
    const s = mesh(new T.CylinderGeometry(0.29, 0.25, 0.03, 36), soup(), 0, 0.045, 0, g);
    g.fill = (k) => { s.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); };
    return g;
  };
  // A tall glass jar with a thin neck. jar.fill(k) = how high the soup is.
  const jar = (parent, x, y, z, size = 1) => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    const s = mesh(lathe([[0, 0], [0.2, 0], [0.225, 0.12], [0.22, 0.28], [0.17, 0.38], [0, 0.38]]), soup(), 0, 0.03, 0, g);
    const glass = clay('#cfe9ff', { transparent: true, opacity: 0.24, roughness: 0.1, side: T.DoubleSide, depthWrite: false });
    mesh(lathe([[0, 0], [0.23, 0], [0.265, 0.15], [0.25, 0.32], [0.13, 0.5], [0.12, 0.68], [0.165, 0.74]]), glass, 0, 0, 0, g).castShadow = false;
    mesh(new T.TorusGeometry(0.165, 0.02, 10, 32), '#eef8ff', 0, 0.74, 0, g).rotation.x = Math.PI / 2;
    g.fill = (k) => { s.scale.y = Math.max(0.001, k); };
    return g;
  };
  // Leaning over the table: how far a sitting fox bends down. Call it after the fox has moved.
  const lean = (f, k, nod = 0) => {
    f.body.rotation.x = 0.55 * k;
    f.head.rotation.x += (0.12 + nod) * k;
  };
  const tongue = (f) => {
    const m = ball(f.head, '#ef7f8f', 0.07, 0, -0.24, 0.6, 0.8, 0.45, 1.6);
    m.rotation.x = 0.5;
    return (k) => m.scale.set(Math.max(0.001, 0.8 * k), Math.max(0.001, 0.45 * k), Math.max(0.001, 1.6 * k));
  };
  const guests = (g) => ({ fox: fox(g, 'sit', -1.62, 0, 0.12, 1.15, 1.1), stork: stork(g, 1.42, 0, 0.12, -1.15, 0.95) });
  const LEFT = [-0.45, TOP, 0.62], RIGHT = [0.54, TOP, 0.5];
  return [
    // 1 "Come for dinner! I will make you some soup"
    (g) => {
      place(g);
      const c = { fox: fox(g, 'sit', -1.0, 0, 0.7, 0.75, 1.2), stork: stork(g, 1.25, 0, 0.5, -0.75, 1.0) };
      const idea = thought(g, -0.2, 3.1, 0.1, 0.55, [-0.7, 2.25, 0.6]);
      plate(idea, 0, -0.2, 0.45, 1.7).rotation.x = 0.55;
      const steam = [0, 1, 2].map((i) => {
        const m = ball(idea, '#ffffff', 0.07, (i - 1) * 0.28, 0.2, 0.5);
        m.castShadow = false;
        return m;
      });
      return { sky: 'day', ...play(c, (t) => {
        c.fox.look = 0.14 + Math.sin(t * 2) * 0.05;
        idea.show(t, at(t, 0.8, 1.4));
        steam.forEach((m, i) => {
          const a = (t * 0.4 + i / 3) % 1;
          m.position.y = 0.05 + a * 0.5;
          m.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI)));
        });
        c.stork.look = -0.1 - at(t, 2.6, 0.4) * (1 - at(t, 3.2, 0.5)) * 0.35; // nods: yes, please
      }) };
    },
    // 2 Flat plates: the fox laps, the stork only wets the tip of her beak
    (g) => {
      place(g);
      table(g);
      const c = guests(g), mine = plate(g, ...LEFT), hers = plate(g, ...RIGHT), lick = tongue(c.fox);
      return { sky: 'day', ...play(c, (t) => {
        const a = t % 6; // at t = 20 her beak is down
        c.stork.dip = at(a, 0.6, 0.9) * (1 - at(a, 2.6, 0.8)) + Math.sin(a * 9) * 0.02 * at(a, 1.4, 0.3) * (1 - at(a, 2.3, 0.3));
        c.stork.droop = at(a, 3.3, 0.5) * (1 - at(a, 4.5, 0.5));
        mine.fill(1 - at(t, 1.5, 7) * 0.75);
        hers.fill(1);
      }, (t) => {
        const down = at(t, 0.4, 0.9), lap = Math.max(0, Math.sin(t * 7));
        lean(c.fox, down, lap * 0.12);
        lick(down * lap);
      }) };
    },
    // 3 Still hungry: "Please come to my home tomorrow"
    (g) => {
      place(g);
      table(g);
      const c = guests(g);
      plate(g, ...LEFT).fill(0);
      plate(g, ...RIGHT).fill(1);
      const waves = grumble(g, 1.35, 1.05, 0.75);
      const idea = thought(g, 0.35, 3.05, 0.1, 0.52, [0.85, 2.3, 0.3]);
      jar(idea, 0, -0.62, 0.4, 1.5);
      return { sky: 'dusk', ...play(c, (t) => {
        waves(t);
        c.fox.sleep = at(t, 0.8, 1); // full and happy
        c.stork.droop = 1 - at(t, 3.2, 1);
        c.stork.look = -0.12;
        idea.show(t, at(t, 3.6, 1.4));
      }) };
    },
    // 4 Tall jars: now the fox can not get his nose in
    (g) => {
      place(g);
      table(g);
      cottage(g, 0.1, -1.7, 0, 1.0);
      const c = guests(g), his = jar(g, -0.42, TOP, 0.62), hers = jar(g, ...RIGHT);
      his.fill(1);
      return { sky: 'day', ...play(c, (t) => {
        const a = t % 6; // at t = 20 her beak is down
        c.stork.dip = 0.8 * at(a, 0.4, 0.9) * (1 - at(a, 3.4, 0.8));
        hers.fill(1 - at(t, 1, 9) * 0.6);
      }, (t) => {
        // Tries from above, bumps the jar and sits up again.
        const a = t % 4.675, down = at(a, 0.4, 0.7) * (1 - at(a, 2.3, 0.7)), push = down * Math.max(0, Math.sin(a * 8));
        lean(c.fox, down * 0.72, push * 0.1);
        c.fox.head.rotation.y = Math.sin((a / 4.675) * Math.PI * 8) * 0.22 * (1 - down);
        his.rotation.z = -push * 0.08;
      }) };
    },
    // 5 The fox walks home hungry and knows how the stork had felt
    (g) => {
      place(g, [['p', -2.8, -0.9, 1.0], ['p', -1.8, -2.2, 1.25], ['p', -0.2, -2.7, 1.1]]);
      bigTree(g, 0.35, -0.5);
      const c = { fox: fox(g, 'walk', -2.7, 0, 1.0, 1.4, 1.15) };
      const waves = grumble(g, 0.05, 0.75, 1.75);
      const idea = thought(g, -0.95, 2.95, 0.1, 0.56, [-0.35, 2.05, 0.9]);
      c.stork = stork(idea, 0.3, -0.72, 0.3, -0.75, 0.62);
      plate(idea, -0.42, -0.62, 0.45, 0.8);
      return { sky: 'dusk', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 4.6), on = k > 0 && k < 1 ? 1 : 0, stop = at(t, 4.8, 0.8);
        c.fox.root.position.x = mix(-2.7, -0.1, k);
        c.fox.step(t, 5, 0.45 * on);
        c.fox.root.position.y = Math.abs(Math.sin(t * 5)) * 0.03 * on;
        c.fox.root.rotation.y = mix(1.4, 0.5, stop);
        c.fox.look = -0.28 + stop * 0.12;
        waves(t > 5.4 ? t - 5.4 + 0.7 : 0);
        idea.show(t, at(t, 6, 1.4));
        c.stork.droop = 1;
      }) };
    },
  ];
});
