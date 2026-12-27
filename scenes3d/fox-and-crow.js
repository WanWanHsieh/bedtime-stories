// 3D scenes for 〈狐狸與烏鴉〉: sweet words for a piece of cheese.
Art3D.add('fox-and-crow', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, heart, thought, play, fox, crow, island, meadow, bigTree, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850';
  const PERCH = [0.55, 2.1, 0.12]; // where the crow sits on the branch
  // A wedge of cheese with holes, about 0.5 wide.
  const wedge = (parent, x, y, z, size = 1) => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    const shape = new T.Shape();
    shape.moveTo(-0.25, -0.13); shape.lineTo(0.25, -0.13); shape.lineTo(0.25, 0.17);
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 4, curveSegments: 4 });
    geo.translate(0, 0, -0.1);
    mesh(geo, clay('#ffcf4d', { emissive: '#e09a1a', emissiveIntensity: 0.3 }), 0, 0, 0, g);
    for (const s of [-1, 1]) for (const [a, b, r] of [[0.13, 0.02, 0.05], [-0.02, -0.07, 0.035], [0.18, -0.09, 0.03]]) ball(g, '#dc9a2c', r, a, b, s * 0.128, 1, 1, 0.25);
    return g;
  };
  const place = (g) => {
    island(g, flat, GRASS);
    meadow(g, flat, [['p', -2.8, -0.9, 1.0], ['p', -1.9, -2.2, 1.25], ['p', -0.4, -2.7, 1.05], ['f', -2.6, 1.4, 1.3], ['f', 2.6, 1.3, 1.3], ['f', 0.9, 2.5, 1.3], ['g', -0.6, 2.7], ['g', 1.9, 2.1], ['g', -3.0, 0.3]]);
    bigTree(g);
  };
  const perched = (g) => crow(g, ...PERCH, -0.85, 0.95);
  const walking = (f, t, on) => {
    f.step(t, 7, 0.6 * on);
    f.root.position.y = Math.abs(Math.sin(t * 7)) * 0.05 * on;
  };
  // A singing note.
  const note = (parent, color) => {
    const g = group(parent);
    const skin = clay(color, { emissive: color, emissiveIntensity: 0.3 });
    ball(g, skin, 0.085, 0, 0, 0, 1.2, 0.9, 0.7);
    limb(g, skin, 0.018, [0.085, 0.02, 0], [0.085, 0.34, 0]);
    limb(g, skin, 0.026, [0.085, 0.34, 0], [0.2, 0.25, 0]);
    return g;
  };
  return [
    // 1 A crow finds some cheese and takes it up to a branch
    (g) => {
      place(g);
      const c = { crow: crow(g, -1.4, 0, 1.0, 0.7, 0.95) };
      const found = wedge(g, -1.02, 0.16, 1.45), held = wedge(c.crow.hold, 0, -0.12, 0, 0.72);
      return { sky: 'day', ...play(c, (t) => {
        const k = at(t, 2.2, 2.8), peck = at(t, 1.0, 0.6) * (1 - at(t, 1.7, 0.4)), up = k > 0 && k < 1 ? 1 : 0;
        c.crow.root.position.set(mix(-1.4, PERCH[0], k), mix(0, PERCH[1], k) + Math.sin(k * Math.PI) * 0.7, mix(1.0, PERCH[2], k));
        c.crow.root.rotation.y = mix(0.7, 1.4, at(t, 2.0, 0.6)) - at(t, 4.6, 0.8) * 2.25;
        c.crow.fly = up * at(t, 2.1, 0.3) * (1 - at(t, 4.7, 0.3));
        c.crow.look = -0.75 * peck;
        c.crow.proud = 0.5 * at(t, 5.4, 1);
        found.visible = t < 1.7;
        held.visible = !found.visible;
      }) };
    },
    // 2 "I want that cheese. How can I get it?"
    (g) => {
      place(g);
      const c = { crow: perched(g), fox: fox(g, 'walk', -2.9, 0, 1.0, 1.4, 1.1) };
      wedge(c.crow.hold, 0, -0.12, 0, 0.72);
      const idea = thought(g, -0.75, 3.15, 0.1, 0.5, [-0.85, 2.0, 0.9]);
      wedge(idea, 0, 0, 0.35, 2.2);
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 2.6);
        c.fox.root.position.x = mix(-2.9, -1.25, k);
        walking(c.fox, t, k > 0 && k < 1 ? 1 : 0);
        c.fox.root.rotation.y = mix(1.4, 0.95, at(t, 2.8, 0.7));
        c.fox.look = 0.36 * at(t, 2.8, 0.6);
        idea.show(t, at(t, 3.6, 1.4));
      }) };
    },
    // 3 "Good morning, lovely crow!"
    (g) => {
      place(g);
      const c = { crow: perched(g), fox: fox(g, 'sit', -1.15, 0, 0.95, 0.75, 1.2) };
      wedge(c.crow.hold, 0, -0.12, 0, 0.72);
      const words = [0, 1, 2].map(() => heart(g, 0, 0, 0, 0.5));
      return { sky: 'day', ...play(c, (t) => {
        c.fox.look = 0.34 + Math.sin(t * 2.2) * 0.05;
        c.crow.proud = at(t, 1.6, 3);
        c.crow.look = 0.22 * c.crow.proud;
        // Sweet words float up to her.
        words.forEach((h, i) => {
          const a = (t * 0.22 + i / 3 + 0.2) % 1;
          h.position.set(mix(-0.65, 0.2, a), mix(1.75, 2.75, a) + Math.sin(a * Math.PI) * 0.25, mix(1.5, 0.75, a));
          h.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * 0.5));
        });
      }) };
    },
    // 4 "Caw!" Down fell the cheese
    (g) => {
      place(g);
      const c = { crow: perched(g), fox: fox(g, 'sit', -0.95, 0, 1.0, 0.7, 1.2) };
      const held = wedge(c.crow.hold, 0, -0.12, 0, 0.72), drop = wedge(g, 0, 0, 0, 0.9);
      const notes = ['#ffd24a', '#f4a7b9', '#8fd3ff'].map((color) => note(g, color));
      return { sky: 'day', ...play(c, (t) => {
        const a = t % 8.45, k = clamp01((a - 2.5) / 1.15); // at t = 20 the cheese is in the air
        const sing = at(a, 1.9, 0.5) * (1 - at(a, 5.6, 0.6));
        c.crow.proud = 0.7;
        c.crow.look = 0.3 * sing;
        c.crow.sing = sing * (0.8 + Math.sin(a * 9) * 0.2);
        // Before the next round the old piece is gone and a new one grows in her beak.
        held.visible = a < 2.5 || a > 7.5;
        held.scale.setScalar(0.72 * Math.max(0.001, a > 7.5 ? at(a, 7.5, 0.7) : 1));
        drop.visible = a >= 2.5 && a < 6.5;
        drop.scale.setScalar(0.9 * Math.max(0.001, 1 - at(a, 6, 0.5)));
        drop.position.set(mix(0.28, -0.05, k), mix(2.75, 0.2, k * k), mix(0.62, 1.55, k));
        drop.rotation.z = k * 2.2 * (1 - at(a, 3.65, 0.3));
        notes.forEach((n, i) => {
          const b = clamp01((a - 2.1 - i * 0.7) / 1.9);
          n.position.set(0.1 - b * 0.35 + i * 0.25, 3.15 + b * 0.75, 0.6);
          n.rotation.z = Math.sin(a * 3 + i) * 0.25;
          n.scale.setScalar(Math.max(0.001, Math.sin(b * Math.PI)));
        });
        c.fox.look = mix(0.38, -0.15, k * (1 - at(a, 7.3, 1)));
      }) };
    },
    // 5 The fox ate it up; the crow has learned something
    (g) => {
      place(g);
      const c = { crow: perched(g), fox: fox(g, 'sit', -0.95, 0, 1.0, 0.5, 1.25) };
      const snack = wedge(c.fox.head, 0.05, -0.27, 0.68, 0.95);
      return { sky: 'day', ...play(c, (t) => {
        const eaten = clamp01(Math.floor((t - 0.4) / 0.9) / 4), done = at(t, 4.4, 0.8);
        snack.scale.setScalar(Math.max(0.001, 0.95 * (1 - eaten)));
        c.fox.look = 0.05 + done * 0.28;
        c.fox.sleep = at(t, 0.3, 0.3) * (1 - done); // eyes closed: so good
        c.crow.droop = at(t, 1, 1.5);
      }, (t) => {
        const chew = Math.sin(t * 9) * (t < 4.4 ? 1 : 0);
        c.fox.head.rotation.x = c.fox.head.rotation.x * 0.6 + chew * 0.04;
      }) };
    },
  ];
});
