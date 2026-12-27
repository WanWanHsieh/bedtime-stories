// 3D scenes for 〈安靜遊戲〉: five friends in a row who fall asleep one by one.
Art3D.add('quiet-game', ({ T, COL, smooth, mesh, ball, zzz, log, play, bear, bunny, mouse, hedgehog, owl, island, meadow, flat }) => {
  // asleep(t) gives how sleepy each one is (0–1), in the order bear, hedgehog, mouse, bunny, owl.
  const row = (g, asleep, extra) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.5, -1.2, 1.15], ['p', -1.5, -2.2, 1.4], ['p', -0.1, -2.6, 1.15], ['p', 1.3, -2.3, 1.35], ['p', 2.5, -1.2, 1.1],
      ['f', -2.4, 1.5], ['f', -1.3, 2.2], ['f', 1.4, 2.2], ['f', 2.5, 1.5], ['g', -0.4, 2.0], ['g', 0.7, 2.6], ['g', -1.9, 2.1], ['m', 0.4, 1.9, 0.8], ['s', 1.9, 1.9, 0.8],
    ]);
    log(g, 0, 0.2, -0.75, 4.2);
    mesh(new T.CylinderGeometry(0.42, 0.5, 0.62, 28), COL.trunk, 2.2, 0.28, 0.15, g);
    mesh(new T.CylinderGeometry(0.36, 0.36, 0.03, 28), '#c79a72', 2.2, 0.6, 0.15, g);
    const cast = {
      bear: bear(g, -2.05, 0, 0.15, 0.3, 0.98),
      hedgehog: hedgehog(g, -0.85, 0, 0.55, 0.15, 1.08),
      mouse: mouse(g, 0.05, 0, 0.7, 0, 1.12),
      bunny: bunny(g, 1.05, 0, 0.45, -0.15, 1.05),
      owl: owl(g, 2.2, 0.6, 0.15, -0.35, 0.95),
    };
    const list = Object.values(cast);
    const snores = [zzz(g, -1.75, 2.15, 0.4, 0.8), zzz(g, -0.7, 1.15, 0.7, 0.6), zzz(g, 0.2, 1.3, 0.8, 0.55), zzz(g, 1.25, 1.85, 0.6, 0.65), zzz(g, 2.35, 2.05, 0.4, 0.7)];
    return play(cast, (t, calm) => {
      asleep(t).forEach((k, i) => {
        list[i].sleep = k;
        snores[i](t, smooth((k - 0.8) / 0.2));
      });
      extra?.(t, cast, calm);
    });
  };
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  return [
    // 1 "Let us play a game": Bunny explains, the others look at Bunny
    (g) => {
      let hops = 0;
      return row(g, () => [0, 0, 0, 0, 0], (t, c) => {
        c.bear.face = 0.55; c.hedgehog.face = 0.5; c.mouse.face = 0.6; c.bunny.face = -0.5;
        if (t > 1 + hops * 3.4) { c.bunny.poke(t); hops = Math.floor((t - 1) / 3.4) + 1; }
      });
    },
    // 2 "One, two, three, go!" Owl gives the sign, then nobody moves
    (g) => {
      let signs = 0;
      return row(g, () => [0, 0, 0, 0, 0], (t, c) => {
        for (const a of [c.bear, c.hedgehog, c.mouse, c.bunny]) a.face = 0.55 * (1 - at(t, 3.4));
        if (signs < 3 && t > 0.8 + signs * 0.9) { c.owl.poke(t); signs++; }
      });
    },
    // 3 Bear's eyes get heavy
    (g) => row(g, (t) => [at(t, 1, 3.5), 0, 0, 0, 0], (t, c) => { c.hedgehog.face = c.mouse.face = -0.5 * at(t, 4.5); }),
    // 4 Hedgehog, then Mouse
    (g) => row(g, (t) => [1, at(t, 1, 2.5), at(t, 4, 2.5), 0, 0]),
    // 5 Bunny tries to stay awake: nods, wakes up again, then sleeps
    (g) => {
      let mouth = null;
      return row(g, (t) => {
        const nod = 0.7 * Math.sin(Math.min(1, Math.max(0, (t - 0.8) / 2.6)) * Math.PI);
        return [1, 1, 1, Math.max(nod, at(t, 4.6, 2.5)), 0];
      }, (t, c) => {
        // Wakes with a big yawn before giving in.
        mouth ||= ball(c.bunny.head, '#a8495c', 0.07, 0, -0.17, 0.36, 1, 1, 0.5);
        const yawn = at(t, 2.8, 0.6) * (1 - at(t, 4.2, 0.6));
        mouth.scale.set(Math.max(0.001, yawn), Math.max(0.001, yawn * 1.3), 0.5);
        c.bunny.look = 0.35 * yawn;
      });
    },
    // 6 "I win," whispered Owl
    (g) => {
      let won = false;
      return row(g, (t) => [1, 1, 1, 1, at(t, 5.5, 2.5)], (t, c) => {
        if (!won && t > 1.2) { c.owl.poke(t); won = true; }
      });
    },
  ];
});
