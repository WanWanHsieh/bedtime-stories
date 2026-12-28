// 3D scenes for 〈晚安，森林〉: one good night after another, and the last one is for you.
Art3D.add('good-night-forest', ({ T, COL, smooth, mix, clamp01, clay, mesh, ball, limb, softCone, glow, zzz, fireflies, yawner, rename, play, bear, bunny, fox, owl, starKid, moonKid, whale, bed, sea, farWorld, bigTree, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const TREES = [['p', -2.8, -0.7, 1.1], ['p', -1.8, -2.1, 1.35], ['p', -0.1, -2.8, 1.2], ['p', 1.6, -2.4, 1.4], ['p', 2.8, -0.8, 1.1]];
  const DOTS = [['f', -2.6, 1.3, 1.3], ['f', 2.6, 1.3, 1.3], ['f', -1.5, 2.5, 1.2], ['g', -0.8, 2.8], ['g', 1.2, 2.7], ['m', 2.8, 0.4, 1], ['s', -2.7, 0.5, 1]];
  const wood = (g, spots = [...TREES, ...DOTS]) => { island(g, flat); meadow(g, flat, spots); };
  // A lantern on a stick, for a warm light by the bed.
  const lantern = (g, x, z) => {
    limb(g, COL.trunk, 0.04, [x, 0, z], [x, 0.95, z]);
    ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.8 }), 0.17, x, 1.06, z, 1, 1.1, 1);
    glow(g, '#ffc46b', 2, 0.4).position.set(x, 1.06, z);
    const light = new T.PointLight('#ffc46b', 5, 5, 1.7);
    light.position.set(x, 1.2, z + 0.3);
    g.add(light);
  };
  return [
    // 1 Good night, Bear
    (g) => {
      wood(g);
      const b = bed(g, 0, 0.1, 0.1, '#c9765a');
      lantern(g, 1.45, 0.3);
      const c = { bear: bear(b, 0, 0.1, -0.55, 0, 0.92) };
      const yawn = yawner(c.bear.head, -0.2, 0.56, 0.085), z = zzz(g, 0.55, 2.35, 0, 1);
      return { view: NEAR, ...play(c, (t) => {
        const y = at(t, 0.8, 0.7) * (1 - at(t, 2.6, 0.7));
        yawn(y);
        c.bear.look = 0.3 * y;
        c.bear.sleep = Math.max(0.5 * at(t, 0.2, 1), 0.75 * y, at(t, 3.4, 1.6));
        z(t, at(t, 5, 1.2));
      }) };
    },
    // 2 Good night, Bunny, in the soft green grass
    (g) => {
      wood(g);
      // Long soft grass all round, waving a little.
      const blades = Array.from({ length: 64 }, (_, i) => {
        const a = i * 2.4, r = 0.72 + ((i * 0.618) % 1) * 0.85;
        const x = Math.cos(a) * r, z = 0.7 + Math.sin(a) * r * 0.85;
        const b = mesh(softCone(0.075, 0.5 + ((i * 0.37) % 1) * 0.35, 10), ['#5fae80', '#79c08c', '#4f9f70'][i % 3], x, flat(x, z) - 0.03, z, g);
        b.scale.z = 0.5;
        b.lean = [-Math.cos(a) * 0.22, x];
        return b;
      });
      for (const [x, z, color] of [[-1.5, 1.5, '#cfe8ff'], [1.45, 1.6, '#f3b6d0']]) {
        limb(g, '#4c9670', 0.025, [x, 0, z], [x, 0.55, z]);
        for (let i = 0; i < 5; i++) ball(g, color, 0.11, x + Math.cos(i * 1.257) * 0.13, 0.6 + Math.sin(i * 1.257) * 0.13, z + 0.02, 1, 1, 0.55);
        ball(g, COL.beak, 0.08, x, 0.6, z + 0.07);
      }
      const c = { bunny: bunny(g, 0, 0.02, 0.7, 0.1, 1.35) }, z = zzz(g, 0.6, 2.0, 0.9, 0.9);
      return { view: NEAR, ...play(c, (t) => {
        blades.forEach((b) => (b.rotation.z = b.lean[0] + Math.sin(t * 1.1 + b.lean[1] * 1.6) * 0.09));
        c.bunny.face = 0.35 * Math.sin(t * 0.9) * (1 - at(t, 2, 0.8));
        c.bunny.reach = 0.25;
        c.bunny.sleep = at(t, 2.6, 1.8);
        z(t, at(t, 4.4, 1.2));
      }) };
    },
    // 3 Good night, Owl. No more hoo, hoo
    (g) => {
      island(g, flat);
      meadow(g, flat, [...TREES.slice(0, 2), ...DOTS]);
      const tree = bigTree(g), c = { owl: owl(tree, 0.66, 2.07, 0, -0.3, 1.15) };
      // Two soft rings for each "hoo".
      const hoo = [0, 1].map(() => {
        const m = mesh(new T.TorusGeometry(0.3, 0.02, 8, 36), new T.MeshBasicMaterial({ color: '#ffe9c0', transparent: true }), 0, 0, 0, tree);
        m.castShadow = m.receiveShadow = false;
        return m;
      });
      const flies = fireflies(g, 7), z = zzz(g, 0.35, 3.7, 0.4, 0.95);
      return { noMoon: true, view: () => ({ y: 3.6, z: 10.8, look: 1.6 }), ...play(c, (t, calm) => {
        hoo.forEach((m, i) => {
          const a = clamp01((t - 0.5 - i * 1.2) / 1.3);
          m.position.set(0.72 - 0.3 * a - 0.15, 2.75 + a * 0.1, 0.6 + a * 0.5);
          m.scale.setScalar(0.4 + a * 1.3);
          m.material.opacity = Math.sin(a * Math.PI) * 0.8;
        });
        c.owl.look = 0.15 * (1 - at(t, 2.6, 1));
        c.owl.sleep = at(t, 3.4, 2);
        flies(t, calm);
        z(t, at(t, 5.2, 1.2));
      }) };
    },
    // 4 Good night, Whale in the sea
    (g) => {
      const water = sea(g, 0.4);
      const c = { whale: whale(g, -0.2, 0.2, 0.3, 0.45, 1.4) }, z = zzz(g, 0.6, 1.65, 1.1, 1);
      return { view: NEAR, ...play(c, (t) => {
        water.draw(t);
        c.whale.root.position.y = water.level(-0.2, 0.3, t) + 0.24;
        c.whale.look = 0.12 * (1 - at(t, 1.6, 1.5));
        c.whale.spout = at(t, 0.3, 0.4) * (1 - at(t, 1.6, 0.8));
        c.whale.sleep = at(t, 2.4, 2);
        z(t, at(t, 4.4, 1.2));
      }) };
    },
    // 5 Good night, little stars
    (g) => {
      farWorld(g);
      const spots = [[-1.75, 1.75, 0.2, 1.05], [-0.15, 3.0, -0.2, 1.3], [1.75, 2.3, 0, 1.1], [0.45, 1.15, 0.6, 0.9]];
      const c = Object.fromEntries(spots.map(([x, y, z, s], i) => ['star' + i, rename(starKid(g, x, y, z, s, 'happy', i === 1), 'star' + i)]));
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        spots.forEach((_, i) => {
          const s = c['star' + i], k = at(t, 1.6 + i * 1.3, 1.6);
          s.sleep = k;
          s.bright = mix(1.25, 0.75, k);
        });
      }) };
    },
    // 6 Good night, moon. Thank you for the light
    (g) => {
      wood(g, [['p', -2.8, -0.3, 1.0], ['p', -2.0, -1.7, 1.2], ['p', 2.8, -0.3, 1.0], ['p', 2.0, -1.7, 1.2], ...DOTS]);
      const c = { moonKid: moonKid(g, 0, 2.75, -1.6, 1.25) };
      const pool = ball(g, new T.MeshBasicMaterial({ color: '#fff0b8', transparent: true, opacity: 0 }), 1.7, 0, 0.06, 0.9, 1, 0.012, 0.65);
      pool.castShadow = pool.receiveShadow = false;
      const light = new T.PointLight('#ffe9b0', 0, 9, 1.4);
      light.position.set(0, 2.6, 1.2);
      g.add(light);
      return { noMoon: true, view: () => ({ y: 3.6, z: 10.8, look: 1.35 }), ...play(c, (t) => {
        const k = at(t, 0.3, 2), low = at(t, 6, 3);
        c.moonKid.warm = k * (1 - 0.4 * low);
        c.moonKid.look = -0.18;
        c.moonKid.sleep = 0.55 * low; // drowsy, still shining
        pool.material.opacity = 0.14 * k * (1 - 0.3 * low);
        light.intensity = 9 * k * (1 - 0.3 * low);
      }) };
    },
    // 7 Good night, you
    (g) => {
      island(g, flat);
      meadow(g, flat, [...TREES.slice(0, 3), ...DOTS.filter(([, x, z]) => x > 0 || z < 1)]);
      const tree = bigTree(g, 0.35, -0.55);
      tree.scale.setScalar(0.9);
      const b = bed(g, 0, 0.75, 0, '#8f7fc4');
      b.scale.setScalar(0.78);
      b.hump.visible = false; // empty: this one is for you
      ball(b, COL.star, 0.13, 0, 0.8, 0.45, 1, 0.3, 1);
      const c = {
        bear: bear(g, -1.75, 0, 0.45, 0.35, 1.0), bunny: bunny(g, 1.35, 0, 1.45, -0.3, 0.95), fox: fox(g, 'sleep', -1.5, 0, 1.95, 0.35, 0.72),
        owl: owl(tree, 0.72, 2.07, -0.05, -0.3, 1.0),
      };
      const inviting = glow(g, '#ffd98a', 3.4, 0);
      inviting.position.set(0, 1.0, 0.2);
      const z = zzz(g, -1.3, 2.05, 0.6, 0.75), z2 = zzz(g, 1.6, 1.6, 1.5, 0.6);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        c.bear.sleep = c.owl.sleep = 1;
        c.bunny.sleep = at(t, 1.2, 1.6);
        inviting.material.opacity = 0.34 * at(t, 1.5, 2);
        z(t, 1);
        z2(t + 2, at(t, 3, 1));
      }) };
    },
  ];
});
