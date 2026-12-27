// The 3D island at the top of the shelf: Luna and her friends by the cottage at night.
// fresh = a story came out in the last days: the cottage window calls for attention.
Art3D.add('home', ({ COL, smooth, clamp01, mix, group, ball, glow, tappable, fireflies, play, fox, bunny, hedgehog, owl, cottage, bigTree, island, meadow, flat }) => [
  (g, { fresh = false } = {}) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -0.6, -2.7, 1.25], ['p', 0.5, -2.9, 1.05], ['p', 3.0, -0.6, 0.8], ['p', -1.0, -1.7, 0.85],
      ['f', -2.5, 1.3, 1.3], ['f', -1.9, 1.9, 1.3], ['f', 2.6, 1.3, 1.3], ['f', 0.3, 2.7, 1.3], ['f', -0.6, 2.4, 1.3],
      ['m', 2.9, 0.6, 0.9], ['m', -3.0, 0.5, 0.8], ['g', -1.2, 2.7], ['g', 1.9, 2.3], ['g', -3.1, 0.0], ['s', 2.3, 1.8, 0.8],
    ]);
    // The tree is a little smaller than in the stories, to stay clear of the title.
    const wood = group(g, -3.3, 0, -0.75);
    wood.scale.setScalar(0.75);
    bigTree(wood);
    const house = cottage(g, 1.7, -0.75, -0.25, 1.15);
    tappable(house, 'house', 1.15, 0.95);
    for (let i = 0; i < 5; i++) ball(g, COL.path, 0.17, 1.4 - i * 0.13 + Math.sin(i * 1.8) * 0.1, 0.05, 0.75 + i * 0.5, 1.3, 0.22, 0.9);
    const call = glow(g, '#ffd98a', 3.4, 0);
    call.position.set(1.45, 0.95, 0.7);
    const flies = fireflies(g, 8);
    const c = {
      fox: fox(g, 'sit', 0.05, 0, 1.0, 0.1, 1.2),
      bunny: bunny(g, -1.3, 0, 0.75, 0.3, 1.1),
      hedgehog: hedgehog(g, 1.35, 0, 1.75, -0.35, 0.95),
      owl: owl(g, -3.0, 1.6, -0.65, 0.45, 0.7),
    };
    let knock = -9;
    const p = play(c, (t, calm) => {
      // Now and then somebody waves at the visitor.
      const wave = (every, from) => { const a = (t + every - from) % every; return smooth(a / 0.5) * (1 - smooth((a - 2) / 0.6)); };
      c.bunny.reach = (0.55 + Math.sin(t * 9) * 0.12) * wave(11, 1.2);
      c.hedgehog.reach = (0.6 + Math.sin(t * 9) * 0.12) * wave(13, 5);
      c.fox.look = 0.1 + Math.sin(t * 0.5) * 0.12; // up to the title and back
      c.owl.look = 0.05;
      flies(t, calm);
      const j = clamp01((t - knock) / 0.7), hop = Math.sin(j * Math.PI);
      house.scale.set(1.15 * (1 + hop * 0.06), 1.15 * (1 - hop * 0.08), 1.15 * (1 + hop * 0.06));
      call.material.opacity = mix(0, fresh ? 0.45 + (calm ? 0 : Math.sin(t * 2.2) * 0.2) : 0, smooth(t)) + hop * 0.4;
    });
    p.on.house = (t) => (knock = t);
    // Wide on a computer, almost square on a phone: step back until the island fits.
    p.view = (shape) => {
      const back = Math.max(1, 1.18 / shape);
      return { y: 4.3, z: 13.5 * back, look: 2.35 * back, moon: [Math.min(5.6, 4.6 * shape), shape > 1.4 ? 3.2 : 2.4] };
    };
    return p;
  },
]);
