// 3D scenes for 〈刺蝟哈蒂的擁抱〉: a leaf makes a hug with a hedgehog soft.
Art3D.add('hattie-hug', ({ smooth, mix, group, ball, clay, glow, heart, tear, burst, bigLeaf, thought, rename, zzz, play, bunny, fox, hedgehog, island, meadow, bigTree, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#6fa35a';
  const spots = [['f', -2.4, 1.5, 1.3], ['f', 2.4, 1.5, 1.3], ['f', -1.2, 2.5, 1.3], ['f', 1.3, 2.5, 1.3], ['f', 2.9, 0.1, 1.3], ['g', 0.2, 2.9], ['g', -2.9, 0.4], ['g', 2.0, 2.2]];
  const trees = [['p', -2.7, -1.0, 1.05], ['p', -1.6, -2.2, 1.3], ['p', 0.3, -2.7, 1.1], ['p', 2.6, -1.2, 1.1]];
  const place = (g, more = trees, color = GRASS) => {
    island(g, flat, color);
    meadow(g, flat, [...more, ...spots]);
  };
  // Little hops from a to b between k = 0 and 1; returns the height.
  const hops = (k, n) => (k > 0 && k < 1 ? Math.abs(Math.sin(k * Math.PI * n)) * 0.28 : 0);
  // Two friends with the leaf between them, seen a little from the side.
  const pair = (g) => {
    const p = group(g, 0, 0, 0.7);
    p.rotation.y = -0.35;
    const c = { bunny: bunny(p, -0.98, 0, 0, 1.15, 1.35), hedgehog: hedgehog(p, 0.95, 0, 0, -1.15, 1.45) };
    const leaf = bigLeaf(p, 0, 0.2, 0.05, 1);
    leaf.rotation.y = 1.15;
    return { c, leaf };
  };
  return [
    // 1 Hattie loved her friends and wanted to give them a big hug
    (g) => {
      place(g);
      const c = { hedgehog: hedgehog(g, 0, 0, 1.15, 0, 1.65), fox: fox(g, 'sit', -1.75, 0, -0.35, 0.45, 1.05), bunny: bunny(g, 1.7, 0, -0.3, -0.45, 1.1) };
      const love = [heart(g, 0, 0, 0), heart(g, 0, 0, 0), heart(g, 0, 0, 0)];
      return { sky: 'day', ...play(c, (t) => {
        const wide = at(t, 0.8, 0.8) * (0.8 + Math.sin(t * 2.2) * 0.2);
        c.hedgehog.open = wide;
        c.hedgehog.reach = wide * 0.45;
        c.hedgehog.look = 0.12;
        c.hedgehog.face = Math.sin(t * 0.7) * 0.45;
        love.forEach((h, i) => {
          const a = (t * 0.2 + i / 3 + 0.15) % 1;
          h.position.set((i - 1) * 0.75 + Math.sin(a * 6 + i) * 0.12, 1.75 + a * 1.5, 1.0);
          h.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * 0.55 * at(t, 1.2, 0.6)));
        });
      }) };
    },
    // 2 "Ouch!" said Fox
    (g) => {
      place(g);
      const c = { hedgehog: hedgehog(g, -2.5, 0, 0.9, 1.3, 1.4), fox: fox(g, 'sit', 1.0, 0, 0.55, -0.6, 1.3) };
      const cry = tear(c.hedgehog, -0.15, 0.0, 0.25, 0.035);
      const sparks = burst(g, 0.45, 0.85, 1.15, 0.7);
      const HIT = 2.2;
      let hurt = false;
      return { sky: 'day', ...play(c, (t) => {
        const run = Math.min(1, t / HIT), back = at(t, HIT + 0.5, 1.6);
        c.hedgehog.root.position.set(mix(mix(-2.5, -0.05, run), -1.35, back), run < 1 ? Math.abs(Math.sin(t * 9)) * 0.12 : hops(back, 3) * 0.4, 0.95);
        c.hedgehog.root.rotation.y = mix(1.3, 0.35, back);
        c.hedgehog.open = at(t, 0.5, 0.7) * (1 - back);
        c.hedgehog.reach = c.hedgehog.open * 0.4;
        if (!hurt && t > HIT) { c.fox.poke(t); hurt = true; }
        sparks((t - HIT) / 0.9);
        c.fox.look = -0.12;
        c.fox.root.position.x = 1.0 + at(t, HIT, 0.4) * 0.3;
        c.hedgehog.droop = back;
        c.hedgehog.look = -0.3 * back;
        cry(t, at(t, HIT + 2.2, 0.8));
      }) };
    },
    // 3 Alone under a tree: "I just want a hug"
    (g) => {
      island(g, flat, GRASS);
      bigTree(g, -0.6, -0.1);
      meadow(g, flat, [['p', -2.7, -1.0, 0.95], ['p', -1.6, -2.3, 1.15], ...spots]);
      const c = { hedgehog: hedgehog(g, 0.15, 0, 1.05, -0.2, 1.55) };
      const cry = tear(c.hedgehog, -0.15, 0.0, 0.25, 0.035);
      return { sky: 'day', ...play(c, (t) => {
        const sigh = Math.max(0, Math.sin(t * 0.9 - 0.5));
        c.hedgehog.droop = 1;
        c.hedgehog.look = -0.32 + sigh * 0.12;
        c.hedgehog.face = 0.15;
        c.hedgehog.reach = 0.1;
        cry(t);
      }, (t) => { c.hedgehog.body.scale.y *= 1 + Math.max(0, Math.sin(t * 0.9 - 0.5)) * 0.04; }) };
    },
    // 4 Bunny has an idea and comes back with a big, soft leaf
    (g) => {
      place(g);
      const c = { hedgehog: hedgehog(g, -1.15, 0, 0.8, 0.45, 1.45), bunny: bunny(g, 3, 0, 0.6, -1.2, 1.3) };
      const leaf = bigLeaf(c.bunny.body, -0.42, 0.02, 0.5, 0.7);
      return { sky: 'day', ...play(c, (t) => {
        // Hops over, hops away, hops back with the leaf.
        const come = Math.min(1, t / 1.8), away = Math.min(1, Math.max(0, (t - 3.4) / 1.8)), back = Math.min(1, Math.max(0, (t - 6) / 2));
        const x = t < 3.4 ? mix(3.0, 0.9, come) : t < 6 ? mix(0.9, 3.0, away) : mix(3.0, 0.85, back);
        const gone = t > 5.1 && t < 6.1;
        // Small as it hops away over the edge, and big again on the way back.
        c.bunny.root.scale.setScalar(gone ? 0.001 : 1.3 * Math.max(0.001, (t < 6 ? 1 - at(t, 4.6, 0.5) : at(t, 6.1, 0.5))));
        c.bunny.root.position.set(x, (t < 3.4 ? hops(come, 3) : t < 6 ? hops(away, 3) : hops(back, 3)) * 1.1, 0.75);
        c.bunny.root.rotation.y = t > 3.2 && t < 6 ? mix(-0.6, 1.4, at(t, 3.1, 0.4)) : mix(-1.2, -0.45, t < 3.4 ? at(t, 1.6, 0.5) : at(t, 7.8, 0.5));
        leaf.visible = t > 6;
        c.bunny.reach = t > 6 ? 0.35 : 0;
        const glad = at(t, 8, 1);
        c.hedgehog.droop = 1 - at(t, 2, 1) * 0.5 - glad * 0.5;
        c.hedgehog.look = mix(-0.28, 0.12, at(t, 1.6, 1));
        c.hedgehog.face = 0.35;
        c.hedgehog.reach = glad * 0.3;
      }) };
    },
    // 5 Squish! The softest hug ever
    (g) => {
      place(g);
      const { c, leaf } = pair(g);
      const love = heart(g, 0, 2.6, 0.7, 0.001), halo = glow(g, '#ff9fb4', 2.2, 0);
      return { sky: 'day', ...play(c, (t) => {
        const near = at(t, 0.6, 1.4), squeeze = near * (0.82 + Math.sin(t * 2.2) * 0.18);
        c.bunny.root.position.x = mix(-1.25, -0.56, squeeze);
        c.hedgehog.root.position.x = mix(1.3, 0.62, squeeze);
        for (const a of [c.bunny, c.hedgehog]) {
          a.open = near * 0.35;
          a.reach = near * 0.5;
          a.sleep = near * 0.9; // eyes closed, enjoying it
        }
        leaf.scale.set(1 + squeeze * 0.12, 1 - squeeze * 0.06, 1);
        const k = at(t, 1.8, 1);
        love.scale.setScalar(Math.max(0.001, k * (1.15 + Math.sin(t * 2.2) * 0.08)));
        love.position.y = 2.45 + k * 0.45;
        halo.position.set(0, love.position.y, 0.6);
        halo.material.opacity = k * 0.4;
      }) };
    },
    // 6 In her dreams she was soft all over
    (g) => {
      place(g, [['p', -2.8, -1.0, 1.05], ['p', -1.6, -2.2, 1.3], ['p', 0.6, -2.7, 1.0], ['p', 2.8, -1.0, 1.0]], undefined);
      const c = { bunny: bunny(g, -1.55, 0, 0.55, 0.3, 1.25), hedgehog: hedgehog(g, 0.1, 0, 0.95, 0.1, 1.4) };
      c.bunny.sleep = c.hedgehog.sleep = 1;
      const cover = bigLeaf(g, 0.12, 0.08, 2.0, 0.55); // the leaf as a little blanket
      cover.rotation.x = -0.75;
      const dream = thought(g, 1.75, 2.55, 0.3, 0.95, [0.45, 1.45, 0.9]);
      const soft = rename(hedgehog(dream, 0, -0.62, 0.35, 0, 0.92), 'soft');
      const wool = clay('#ffd3e2', { roughness: 1 });
      for (let i = 0; i < 17; i++) {
        const a = (i / 17) * Math.PI * 1.36 - Math.PI * 0.18, r = i % 2 ? 0.5 : 0.4;
        ball(soft.body, wool, 0.2, Math.cos(a) * r, 0.42 + Math.sin(a) * r, i % 2 ? -0.02 : 0.14);
      }
      const z = [zzz(g, -1.25, 2.1, 0.7, 0.65)];
      const scene = play(c, (t) => {
        dream.show(t, at(t, 0.8, 2));
        soft.open = 0.5 + Math.sin(t * 1.8) * 0.3;
        soft.reach = 0.35;
        soft.update(t);
        soft.root.rotation.z = Math.sin(t * 1.3) * 0.08;
        z[0](t, 1);
      });
      scene.on.soft = (t) => soft.poke(t);
      return { noMoon: true, ...scene };
    },
  ];
});
