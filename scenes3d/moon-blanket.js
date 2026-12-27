// 3D scenes for 〈月亮的毯子〉: the clouds keep the cold moon warm.
Art3D.add('moon-blanket', ({ smooth, mix, group, yawner, zzz, play, moonKid, cloudKid, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  // The sleeping world far below.
  const world = (g) => {
    const low = group(g, 0, -1.35, -0.4);
    low.scale.setScalar(0.42);
    island(low, flat);
    meadow(low, flat, [['p', -2.4, -0.6, 1.1], ['p', -1.3, -1.8, 1.4], ['p', 0.5, -2.1, 1.15], ['p', 2.0, -1.2, 1.3], ['p', 2.6, 0.5, 0.9], ['p', -2.4, 1.2, 0.8], ['f', 0.4, 2.2, 1.4], ['f', 1.5, 1.7, 1.4], ['g', -0.8, 1.8]]);
  };
  const names = ['cloud1', 'cloud2', 'cloud3', 'cloud4', 'cloud5'];
  // Where each cloud sits as part of the blanket.
  const HUG = [[-1.12, 1.12, 0.75, 1.05], [1.12, 1.12, 0.75, 1.05], [0, 0.78, 1.25, 1.2], [-1.75, 0.5, 0.35, 0.85], [1.75, 0.5, 0.35, 0.85]];
  const blanket = (g) => Object.fromEntries(HUG.map(([x, y, z, s], i) => [names[i], cloudKid(g, names[i], x, y, z, s)]));
  return [
    // 1 A cold night: the moon begins to shiver
    (g) => {
      const hills = group(g, 0, -0.75, 0);
      island(hills, flat);
      meadow(hills, flat, [['p', -2.6, -0.4, 1.1], ['p', -1.7, -1.8, 1.3], ['p', 1.6, -1.9, 1.2], ['p', 2.6, -0.5, 1.05], ['f', -1.6, 1.9], ['f', 1.8, 1.8], ['g', 0.3, 2.4], ['g', -0.6, 1.4], ['s', 0.9, 1.5, 0.9]]);
      const c = { moonKid: moonKid(g, 0, 2.55, -0.3, 1.15) };
      return { noMoon: true, ...play(c, (t) => { c.moonKid.cold = at(t, 1, 2.5); }) };
    },
    // 2 A little cloud hears the moon
    (g) => {
      world(g);
      const c = { moonKid: moonKid(g, 1.35, 2.35, -0.2, 1.15), cloud: cloudKid(g, 'cloud', -4.5, 1.1, 0.8, 1.15) };
      c.moonKid.face = -0.35;
      let said = false;
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.cold = 1 - at(t, 4.5, 2) * 0.35;
        const k = at(t, 0.3, 3.2);
        c.cloud.root.position.set(mix(-5, -1.35, k), mix(0.6, 1.25, k), 0.9);
        c.cloud.face = 0.45;
        if (!said && t > 3.8) { c.cloud.poke(t); said = true; }
      }) };
    },
    // 3 Her friends come floating, one by one
    (g) => {
      world(g);
      const spots = [[-1.15, 1.2, 0.9, 1.1], [-2.7, 1.9, -0.3, 0.8], [-2.5, 0.25, 0.9, 0.85], [0.35, 0.3, 1.2, 0.95], [2.6, 0.55, 0.6, 0.95]];
      const from = [[-1.15, 1.2], [-6.5, 2.4], [-6, -0.8], [0.6, -4], [6.5, 0]];
      const c = { moonKid: moonKid(g, 1.45, 2.5, -0.4, 1.05) };
      spots.forEach(([x, y, z, s], i) => { c[names[i]] = cloudKid(g, names[i], x, y, z, s); });
      c.moonKid.face = -0.25;
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.cold = 0.65;
        spots.forEach(([x, y, z], i) => {
          const k = i ? at(t, i * 1.3 - 0.6, 2.8) : 1, a = c[names[i]];
          a.root.position.set(mix(from[i][0], x, k), mix(from[i][1], y, k), z);
          a.face = i === 4 ? -0.35 : 0.3;
        });
      }) };
    },
    // 4 They wrap themselves around the moon
    (g) => {
      world(g);
      const c = { moonKid: moonKid(g, 0, 2.15, -0.2, 1.25), ...blanket(g) };
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.cold = 0.65 * (1 - at(t, 4, 2.5));
        HUG.forEach(([x, y, z], i) => {
          const k = at(t, 0.5 + i * 0.55, 2.8), a = c[names[i]];
          const side = i === 2 ? 0 : Math.sign(x);
          a.root.position.set(mix(side * (2.7 + i * 0.12), x, k), mix(i === 2 ? -0.5 : 0.9 + (i > 2 ? -0.9 : 0.5), y, k), z);
          a.face = -side * 0.4 * (1 - k * 0.6);
        });
      }) };
    },
    // 5 "I am warm now. Thank you, dear clouds."
    (g) => {
      world(g);
      const c = { moonKid: moonKid(g, 0, 2.15, -0.2, 1.25), ...blanket(g) };
      let thanks = false;
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.warm = at(t, 0.6, 2.5);
        c.moonKid.look = -0.12 * at(t, 2, 1.5);
        if (!thanks && t > 2.4) { c.moonKid.poke(t); thanks = true; }
        // The clouds answer with a little wave of hops.
        names.forEach((n, i) => { const w = 3.8 + i * 0.3; if (t > w && t < w + 0.1 && t - c[n].jump > 1) c[n].poke(t); });
      }) };
    },
    // 6 Good night, moon. Good night, clouds.
    (g) => {
      world(g);
      const c = { moonKid: moonKid(g, 0, 2.15, -0.2, 1.25), ...blanket(g) };
      const yawn = yawner(c.moonKid.body, -0.2, 0.95, 0.15);
      const z = zzz(g, 1.05, 3.1, 0.6, 0.85);
      return { noMoon: true, ...play(c, (t) => {
        c.moonKid.warm = 1 - at(t, 2, 3) * 0.5;
        c.moonKid.sleep = at(t, 2, 2);
        c.moonKid.look = -0.12;
        names.forEach((n, i) => { c[n].sleep = at(t, 3.6 + i * 0.6, 1.6); });
        z(t, at(t, 4, 1));
      }, (t) => {
        const k = at(t, 0.7, 0.7) * (1 - at(t, 2.5, 0.7));
        yawn(k);
        c.moonKid.smile.visible = k < 0.1;
      }) };
    },
  ];
});
