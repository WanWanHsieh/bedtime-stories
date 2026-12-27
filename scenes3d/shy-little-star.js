// 3D scenes for 〈害羞的小星星〉: Mimi thinks her light is too small, until Luna needs it.
Art3D.add('shy-little-star', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, zzz, play, fox, starKid, moonKid, puffs, rename, farWorld, cottage, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const cloud = (g, x, y, z, size) => {
    const c = group(g, x, y, z);
    c.scale.setScalar(size);
    puffs(c, clay('#e4e2fa', { roughness: 1, emissive: '#8f8fd0', emissiveIntensity: 0.18 }));
    return c;
  };
  const star = (g, name, x, y, z, size, mood = 'happy', lit = false) => rename(starKid(g, x, y, z, size, mood, lit), name);
  // The other stars: big, bright and twinkling.
  const others = (g, spots) => Object.fromEntries(spots.map(([x, y, z, s], i) => [`star${i}`, star(g, `star${i}`, x, y, z, s)]));
  const twinkle = (c, t, calm) => {
    for (const [name, s] of Object.entries(c)) if (/^star\d/.test(name)) s.bright = calm ? 1.3 : 1.3 + Math.sin(t * 2.4 + name.length + s.root.position.x * 3) * 0.35;
  };
  const wood = [['p', -2.9, -0.5, 1.05], ['p', -2.2, -1.7, 1.35], ['p', -0.9, -2.6, 1.25], ['p', 0.7, -2.7, 1.35], ['p', 2.1, -1.9, 1.3], ['p', 2.95, -0.6, 1.05]];
  const floor = [['g', -2.6, 1.4], ['g', 1.5, 2.6], ['f', 2.6, 1.3], ['f', -1.6, 2.6], ['m', -3.0, 0.7, 0.8], ['s', 2.9, 0.5, 0.8]];
  const path = (g, from, to, n = 8) => {
    for (let i = 0; i < n; i++) ball(g, COL.path, 0.19, mix(from, to, i / (n - 1)), 0.05, 1.25 + Math.sin(i * 1.3) * 0.12, 1.3, 0.22, 0.85);
  };
  // A soft cone of light falling from the star to the ground.
  const beam = (g) => {
    const m = mesh(new T.LatheGeometry([[0.18, 0], [1.5, -1]].map((p) => new T.Vector2(...p)), 40), new T.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending }), 0, 0, 0, g);
    m.castShadow = m.receiveShadow = false;
    return (x, y, z, k) => {
      m.position.set(x, y, z);
      m.scale.y = Math.max(0.001, y);
      m.material.opacity = k * 0.13;
    };
  };
  const walk = (f, t, moving) => {
    f.step(t, 7, 0.55 * moving);
    f.root.position.y = Math.abs(Math.sin(t * 7)) * 0.05 * moving;
  };
  return [
    // 1 Mimi, the smallest and shyest star
    (g) => {
      farWorld(g);
      const c = { ...others(g, [[-2.3, 2.4, -0.2, 1.15], [0.3, 3.5, -0.4, 1.25], [2.7, 2.9, -0.2, 1.15]]), mimi: star(g, 'mimi', 0.5, 1.45, 0.7, 0.62) };
      cloud(g, 0.55, 0.75, 0.6, 0.95);
      return { noMoon: true, ...play(c, (t, calm) => {
        twinkle(c, t, calm);
        // Peeps at the others, then turns away.
        const shy = 0.5 + 0.5 * Math.sin(t * 0.9);
        c.mimi.bright = 0.45;
        c.mimi.root.rotation.y = mix(-0.15, 0.6, smooth(shy));
        c.mimi.root.position.y = 1.72 - smooth(shy) * 0.16;
      }) };
    },
    // 2 She hides behind a cloud
    (g) => {
      farWorld(g);
      const c = { ...others(g, [[-2.5, 2.1, -0.2, 1.05], [-0.5, 3.35, -0.4, 1.1], [2.7, 3.2, -0.2, 1.1]]), mimi: star(g, 'mimi', 0.9, 1.6, 0.1, 0.72, 'sad') };
      cloud(g, 0.9, 0.95, 0.75, 1.25);
      return { noMoon: true, ...play(c, (t, calm) => {
        twinkle(c, t, calm);
        // Up for a look … and quickly down again.
        const a = (t + 5) % 6, peep = at(a, 0.6, 1.2) * (1 - at(a, 4.2, 0.6));
        c.mimi.bright = 0.4;
        c.mimi.root.position.y = 1.3 + peep * 0.8;
        c.mimi.root.rotation.z = Math.sin(t * 0.8) * 0.08;
      }) };
    },
    // 3 "The sky has a place for you." Mimi shook her head
    (g) => {
      farWorld(g);
      const c = { moonKid: moonKid(g, 1.6, 2.5, -0.5, 1.25), mimi: star(g, 'mimi', -1.35, 1.75, 0.5, 0.78, 'sad') };
      cloud(g, -1.4, 0.95, 0.9, 1.1);
      c.moonKid.face = -0.45;
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.warm = 0.5 + Math.sin(t * 0.9) * 0.3;
        c.moonKid.look = -0.12;
        const a = t % 5.5, no = at(a, 2.2, 0.4) * (1 - at(a, 4.2, 0.5));
        c.mimi.bright = 0.5;
        c.mimi.root.rotation.y = 0.35 + Math.sin(a * 7) * 0.5 * no;
        c.mimi.root.position.y = 1.95 - no * 0.12;
      }) };
    },
    // 4 "We will shine beside you"
    (g) => {
      farWorld(g);
      const spots = [[-1.75, 2.75, 0, 1], [-1.6, 1.05, 0.5, 0.95], [1.75, 2.95, 0, 1], [1.7, 1.15, 0.5, 0.95]];
      const c = { ...others(g, spots), mimi: star(g, 'mimi', 0, 2.0, 0.5, 0.8, 'sad') };
      return { noMoon: true, ...play(c, (t, calm) => {
        twinkle(c, t, calm);
        spots.forEach(([x, y], i) => {
          const k = at(t, 0.3 + i * 0.5, 2.6);
          c[`star${i}`].root.position.x = mix(x * 3.6, x, k);
          c[`star${i}`].root.position.y = mix(y + 0.8, y, k);
        });
        const brave = at(t, 4.4, 1.5);
        c.mimi.sad = 1 - brave;
        c.mimi.bright = 0.45 + brave * 0.35;
        c.mimi.root.rotation.y = Math.sin(t * 0.8) * 0.4;
      }) };
    },
    // 5 Far below, Luna can not see the dark path
    (g) => {
      island(g, flat);
      meadow(g, flat, [...wood, ...floor]);
      path(g, -2.7, 2.7, 9);
      const c = { fox: fox(g, 'walk', -2.3, 0, 1.15, Math.PI / 2, 1.15) };
      return { sky: 'dark', noMoon: true, ...play(c, (t) => {
        const k = clamp01((t - 0.3) / 4.5), stop = at(t, 4.8, 0.7);
        c.fox.root.position.x = mix(-2.3, 0.2, k);
        walk(c.fox, t, k > 0 && k < 1 ? 1 : 0);
        c.fox.root.rotation.y = mix(Math.PI / 2, 0.55, stop);
        c.fox.look = -0.05 + stop * 0.05;
      }, (t) => { c.fox.head.rotation.y = Math.sin(t * 1.3) * 0.65 * at(t, 5, 0.8); }) };
    },
    // 6 A deep breath, and out from behind the cloud
    (g) => {
      island(g, flat);
      meadow(g, flat, [...wood, ...floor]);
      path(g, -2.7, 2.7, 9);
      const c = { fox: fox(g, 'sit', -0.5, 0, 1.0, 0.35, 1.05), mimi: star(g, 'mimi', 2.1, 3.3, -0.2, 0.85, 'happy', true) };
      cloud(g, 2.1, 3.2, 0.5, 1.2);
      return { sky: 'dark', noMoon: true, ...play(c, (t) => {
        const out = at(t, 3.4, 2), thump = Math.max(0, Math.sin(t * 6.5)) * (1 - out);
        const breath = at(t, 2.2, 0.9) * (1 - at(t, 3.3, 0.5));
        c.mimi.root.position.set(mix(2.1, 0.55, out), mix(3.45, 3.25, out), mix(-0.2, 0.6, out));
        c.mimi.root.scale.setScalar(0.85 * (1 + thump * 0.07 + breath * 0.18));
        c.mimi.bright = 0.35 + out * 0.9;
        c.fox.look = 0.05 + out * 0.35;
      }) };
    },
    // 7 A soft golden light on the forest path
    (g) => {
      island(g, flat);
      meadow(g, flat, [...wood, ...floor]);
      path(g, -2.7, 2.7, 9);
      const c = { fox: fox(g, 'sit', -0.1, 0, 0.75, 0.15, 1.25), mimi: star(g, 'mimi', 0.35, 3.45, 0.9, 0.95, 'happy', true) };
      const ray = beam(g);
      return { sky: 'dark', noMoon: true, ...play(c, (t) => {
        const k = at(t, 0.6, 2.2);
        c.mimi.bright = 1 + k * 1.6;
        c.fox.look = 0.1 + k * 0.32;
        ray(0.35, 3.35, 0.9, k);
      }) };
    },
    // 8 Luna follows the light all the way home
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.9, -0.5, 1.05], ['p', -2.2, -1.7, 1.35], ['p', -0.9, -2.6, 1.25], ['p', 0.7, -2.7, 1.2], ['g', -2.6, 1.8], ['g', 0.9, 2.7], ['f', 2.9, 1.2], ['f', -1.4, 2.6], ['m', -3.0, 0.7, 0.8]]);
      path(g, -2.7, 1.5, 8);
      cottage(g, 1.95, -0.5, -0.25, 1.2);
      const c = { fox: fox(g, 'walk', -2.4, 0, 1.2, Math.PI / 2, 1.0), mimi: star(g, 'mimi', -1.6, 3.0, 0.8, 0.8, 'happy', true) };
      const ray = beam(g);
      return { sky: 'dark', noMoon: true, ...play(c, (t) => {
        const k = clamp01((t - 0.4) / 6.5), home = at(t, 7, 1);
        const x = mix(-2.3, 0.55, k);
        c.fox.root.position.x = x;
        walk(c.fox, t, k > 0 && k < 1 ? 1 : 0);
        c.fox.root.rotation.y = mix(Math.PI / 2, 0.3, home);
        c.fox.look = 0.08 + home * 0.4; // "it helped me a lot"
        // Mimi stays clear of the 平面／立體 switch in the top left corner.
        const mx = Math.max(-1.0, x + 0.25);
        c.mimi.root.position.set(mx, 3.15, 0.8);
        c.mimi.bright = 1.7 + home * 0.5;
        ray(mx, 3.05, 0.8, 0.8);
      }) };
    },
    // 9 Even the smallest light matters
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.9, -0.5, 1.05], ['p', -2.0, -1.8, 1.3], ['p', -0.5, -2.7, 1.2], ...floor.slice(0, 5)]);
      cottage(g, 1.9, -1.1, -0.25, 1.1);
      const c = { ...others(g, [[-0.65, 3.4, -1.6, 0.6], [3.3, 3.55, -1.6, 0.6]]), fox: fox(g, 'sleep', -0.3, 0, 0.9, 0, 1.3), mimi: star(g, 'mimi', 0.75, 3.3, 0, 0.85, 'happy', true) };
      const z = zzz(g, 0.8, 1.35, 1.2, 0.75);
      return { noMoon: true, ...play(c, (t, calm) => {
        twinkle(c, t, calm);
        c.mimi.bright = calm ? 1.7 : 1.7 + Math.sin(t * 1.8) * 0.3;
        c.mimi.root.rotation.y = Math.sin(t * 0.5) * 0.25 - 0.15;
        z(t, 1);
      }) };
    },
  ];
});
