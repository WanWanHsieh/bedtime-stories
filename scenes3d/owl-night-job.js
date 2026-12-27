// 3D scenes for 〈貓頭鷹的夜間工作〉: Owl says good night to everyone in the forest.
Art3D.add('owl-night-job', ({ smooth, zzz, fireflies, play, bear, bunny, fox, owl, island, meadow, bigTree, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const forest = [['p', -2.6, -1.0, 1.1], ['p', -1.7, -2.1, 1.35], ['p', -0.3, -2.6, 1.1], ['p', 1.2, -2.3, 1.3], ['p', 2.5, -1.2, 1.05]];
  const grass = [['g', -0.8, 2.5], ['g', 2.6, 0.5], ['g', 0.6, 2.7], ['f', -2.5, 1.3], ['f', 2.3, 1.7], ['f', -1.5, 2.4], ['m', 2.7, 0.0, 0.9], ['s', 1.4, 2.4, 0.8]];
  return [
    // 1 The sun went down; one by one the animals went to bed
    (g) => {
      island(g, flat, '#5d9560');
      meadow(g, flat, [...forest, ...grass]);
      const c = { bear: bear(g, -1.75, 0, 0.2, 0.3, 1.05), bunny: bunny(g, -0.05, 0, 0.75, 0, 1.1), fox: fox(g, 'sleep', 1.65, 0, 0.6, -0.1, 1) };
      const z = [zzz(g, -1.4, 2.35, 0.5, 0.8), zzz(g, 0.2, 1.95, 0.9, 0.65), zzz(g, 2.4, 1.0, 0.9, 0.7)];
      return {
        sky: 'dusk',
        ...play(c, (t) => {
          c.bear.sleep = at(t, 1.2, 2.5);
          c.bunny.sleep = at(t, 4, 2.5);
          z[0](t, at(t, 3.4, 1)); z[1](t, at(t, 6.2, 1)); z[2](t, 1);
        }),
      };
    },
    // 2 Owl woke up
    (g) => {
      island(g, flat);
      const tree = bigTree(g, -0.55, 0.35);
      meadow(g, flat, [['p', -2.6, -1.0, 1.0], ['p', -1.6, -2.2, 1.25], ...grass, ['f', -0.9, 1.5]]);
      const c = { owl: owl(tree, 0.72, 2.07, -0.05, -0.3, 1.3) };
      let awake = false;
      return play(c, (t) => {
        c.owl.sleep = 1 - at(t, 1.2, 1.2);
        if (!awake && t > 2.6) { c.owl.poke(t); awake = true; }
      });
    },
    // 3 Over the sleeping bear
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      const c = { bear: bear(g, 0.95, 0, 0.5, -0.25, 1.25), owl: owl(g, -2.6, 3.4, 0.4, 0.9, 1.05) };
      c.bear.sleep = 1;
      c.owl.fly = 1;
      const z = zzz(g, 1.5, 2.6, 0.8, 0.8);
      return play(c, (t) => {
        const k = at(t, 0.2, 4.5);
        c.owl.root.position.set(-2.7 + k * 2.15 + Math.sin(t * 0.5) * 0.15, 3.5 - k * 0.75 + Math.sin(t * 0.8) * 0.12, 0.7);
        c.owl.root.rotation.y = 0.95 - k * 0.25;
        z(t, 1);
      });
    },
    // 4 Good night to Bunny and to Fox
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      const c = { bunny: bunny(g, -1.45, 0, 0.6, 0.25, 1.25), fox: fox(g, 'sleep', 1.2, 0, 0.65, -0.05, 1.2), owl: owl(g, 0, 3, 0.4, 0, 1) };
      c.bunny.sleep = 1;
      c.owl.fly = 1;
      const z = [zzz(g, -1.1, 2.2, 0.8, 0.7), zzz(g, 2.1, 1.2, 1, 0.75)];
      return play(c, (t) => {
        // Glides from Bunny to Fox and back, turning its body the way it flies.
        const a = t * 0.42 - 1.2;
        c.owl.root.position.set(0.35 + Math.sin(a) * 1.0, 3.1 + Math.cos(a * 2) * 0.18, 0.2 + Math.cos(a) * 0.35);
        c.owl.root.rotation.y = Math.cos(a) * 0.95;
        z.forEach((draw) => draw(t, 1));
      });
    },
    // 5 Owl watches the moon and the stars
    (g) => {
      island(g, flat);
      const tree = bigTree(g, -1.6, 0.3);
      meadow(g, flat, [['p', -2.7, -0.7, 0.9], ['p', 1.9, -1.9, 1.1], ['p', 2.7, -0.7, 0.85], ...grass, ['f', -0.7, 1.7]]);
      const c = { owl: owl(tree, 0.72, 2.07, -0.05, 0.35, 1.2) };
      const lights = fireflies(g, 11);
      return play(c, (t, calm) => {
        c.owl.look = 0.3 + Math.sin(t * 0.4) * 0.08;
        lights(t, calm);
      });
    },
    // 6 "Sleep well, my friends."
    (g) => {
      island(g, flat);
      const tree = bigTree(g, 0.1, -0.1);
      meadow(g, flat, [['p', -2.6, -1.1, 1.05], ['p', -1.5, -2.2, 1.3], ['g', -0.8, 2.6], ['f', 2.3, 1.7], ['f', -2.4, 1.6], ['m', 2.7, 0.3, 0.9], ['g', 1.7, 2.4]]);
      const c = {
        bear: bear(g, -2.05, 0, 0.1, 0.35, 0.98), bunny: bunny(g, -0.85, 0, 0.95, 0.15, 1.02),
        fox: fox(g, 'sleep', 0.75, 0, 1.45, -0.05, 0.92), owl: owl(tree, 0.72, 2.07, -0.05, -0.3, 1.1),
      };
      c.bear.sleep = c.bunny.sleep = 1;
      const z = [zzz(g, -1.75, 2.15, 0.4, 0.7), zzz(g, -0.6, 1.85, 1.1, 0.55), zzz(g, 1.45, 1.0, 1.8, 0.6)];
      return play(c, (t) => {
        c.owl.look = -0.2;
        z.forEach((draw) => draw(t, 1));
      });
    },
  ];
});
