// 3D scenes for 〈琪琪和不見的襪子〉: one sock is missing – and somebody small is asleep in it.
Art3D.add('kiki-missing-sock', ({ T, COL, smooth, mix, clamp01, mesh, group, ball, limb, slab, sign, zzz, tear, heart, fireflies, play, cat, mouse, room, bed, cottage, bloom, bigTree, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const SOCK = '#e5636f', CREAM = '#fff6ea';
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  // Kiki at x, z, turned to `turn`, leaning forward by k; the front paws stay on the floor.
  const lean = (a, x, y, z, turn, k) => {
    a.root.rotation.set(0.3 * k, turn, 0, 'YXZ');
    a.root.position.set(x, y + 0.5 * a.root.scale.x * Math.sin(0.3 * k), z);
  };
  const home = (g) => {
    room(g, { wall: '#8a7fc0', rug: '#e0a86f' });
    // The door, a little open.
    const d = group(g, 1.85, 0, -2.35);
    d.rotation.y = -0.62;
    slab(d, CREAM, 1.35, 2.3, 0.1, 0, 1.15, -0.04, 0.05);
    slab(d, '#3b3358', 1.08, 2.08, 0.1, 0, 1.06, 0.0, 0.03);
    const leaf = group(d, -0.54, 0, 0.06);
    leaf.rotation.y = -0.55;
    slab(leaf, '#a9764c', 1.06, 2.05, 0.08, 0.53, 1.05, 0, 0.04);
    for (const y of [0.6, 1.5]) slab(leaf, '#c08a5c', 0.72, 0.68, 0.05, 0.53, y, 0.03, 0.04);
    ball(leaf, COL.star, 0.06, 0.93, 1.02, 0.09);
    return leaf;
  };
  const DOTS = [['f', -2.7, 0.9, 1.3], ['g', -1.2, 2.8], ['g', 1.2, 2.8], ['m', 2.8, 0.6, 1]];
  // A bedtime sock as big as a sleeping bag; the mouse lies in it, head out at the top. Drawn standing up.
  const cosy = (g, x, y, z, size, turn, tip) => {
    const s = group(g, x, y, z);
    s.rotation.set(turn, 0, tip);
    s.scale.setScalar(size);
    limb(s, SOCK, 0.34, [0, 0.32, 0], [0, -0.38, 0]);
    limb(s, SOCK, 0.31, [0, -0.38, 0], [0.62, -0.5, 0]);
    ball(s, CREAM, 0.33, 0.72, -0.52, 0, 0.85, 0.97, 0.98);
    ball(s, CREAM, 0.33, -0.05, -0.5, 0);
    for (const h of [0.28, 0.02]) mesh(new T.TorusGeometry(0.335, 0.035, 10, 36), CREAM, 0, h, 0, s).rotation.x = Math.PI / 2;
    mesh(new T.TorusGeometry(0.31, 0.085, 14, 36), CREAM, 0, 0.5, 0, s).rotation.x = Math.PI / 2;
    const m = mouse(s, 0, 0.18, 0, 0, 0.95);
    m.body.children.forEach((o) => { if (o.geometry?.type === 'TubeGeometry' || (o.isMesh && o.position.y < 0.06)) o.visible = false; }); // tail and feet are inside
    return m;
  };
  return [
    // 1 One sock is missing
    (g) => {
      home(g);
      bed(g, -1.35, -0.95, 0.2, '#7c8fd1').scale.setScalar(0.9);
      const c = { cat: cat(g, 0.55, 0, 0.95, -0.1, 1.35, SOCK) }, what = sign(g, '?', 0.7);
      return { view: NEAR, ...play(c, (t) => {
        // Looks at the foot with the sock, then at the one without.
        const n = t % 6, down = at(n, 0.8, 0.5) * (1 - at(n, 3.8, 0.5));
        c.cat.look = 0.08 - 0.34 * down;
        c.cat.face = mix(0.28, -0.32, at(n, 2.2, 0.5)) * down;
        c.cat.open = 0.55 * at(n, 4, 0.5) * (1 - at(n, 5.4, 0.5)) * at(t, 1, 1);
        what.position.set(1.3, 2.75 + Math.sin(t * 1.6) * 0.07, 0.9);
        what.material.opacity = at(t, 2.6, 0.8);
      }) };
    },
    // 2 Under the bed? Behind the door?
    (g) => {
      const leaf = home(g);
      bed(g, -1.45, -0.95, 0.2, '#7c8fd1').scale.setScalar(0.9);
      const c = { cat: cat(g, -0.6, 0, 0.8, -1.8, 1.15, SOCK) };
      return { view: NEAR, ...play(c, (t) => {
        const under = at(t, 0.6, 0.7) * (1 - at(t, 3, 0.6)), k = clamp01((t - 4) / 2.2), door = at(t, 6.4, 0.8);
        lean(c.cat, mix(-0.45, 1.05, k), hops(k, 4, 0.26), mix(0.85, -0.65, k), mix(mix(-2.2, 2.0, at(t, 3.5, 0.6)), 2.35, door), under);
        c.cat.look = -0.35 * under;
        c.cat.face = Math.sin(t * 2) * 0.25 * Math.max(under, door);
        c.cat.reach = 0.35 * door;
        leaf.rotation.y = mix(-0.25, -1.0, door) + Math.sin(t * 1.1) * 0.03 * door;
      }) };
    },
    // 3 In the garden: no sock!
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.8, -0.8, 1.05], ['p', -1.7, -2.2, 1.3], ...DOTS]);
      bigTree(g, 0.35, -0.2);
      const blooms = [[-2.1, 1.35, 1.0], [-1.55, 0.85, 1.15], [-1.25, 1.75, 0.9]].map(([x, z, s]) => bloom(g, x, flat(x, z), z, s));
      const c = { cat: cat(g, -0.4, 0, 1.2, -1.3, 1.15, SOCK) }, flies = fireflies(g, 6);
      return { ...play(c, (t, calm) => {
        const n = clamp01((t - 3.6) / 2), nose = at(t, 0.6, 0.6) * (1 - at(t, 2.9, 0.5)), sad = at(t, 8, 0.8);
        blooms.forEach((b, i) => (b.rotation.z = Math.sin(t * 1.3 + i) * 0.05 + Math.sin(t * 7 + i) * 0.08 * nose));
        lean(c.cat, mix(-0.5, 0.95, n), hops(n, 4, 0.28), mix(1.35, 0.75, n), mix(mix(-1.3, 1.6, at(t, 3.2, 0.5)), -0.1, sad), 0.75 * nose);
        const seek = at(t, 5.8, 0.5) * (1 - at(t, 7.6, 0.5));
        c.cat.look = -0.2 * seek;
        c.cat.face = Math.sin(t * 2.2) * 0.45 * seek + Math.sin(t * 2.6) * 0.3 * sad * (1 - at(t, 11, 1)); // no, no
        c.cat.droop = 0.6 * sad;
        c.cat.open = 0.4 * sad;
        flies(t, calm);
      }) };
    },
    // 4 Snore, snore, snore …
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.8, -0.8, 1.05], ['p', -1.7, -2.2, 1.3], ['p', 0.1, -2.8, 1.15], ...DOTS, ['f', 2.0, 1.75, 1.6]]);
      cottage(g, 1.9, -1.2, -0.45, 0.95);
      const c = { cat: cat(g, -0.75, 0, 1.0, 0.15, 1.3, SOCK) };
      const drop = tear(c.cat, -0.17, 0, 0.35, 0.036), snore = zzz(g, 1.55, 0.65, 1.55, 0.8);
      return { view: NEAR, ...play(c, (t) => {
        const hear = at(t, 4.4, 0.5);
        c.cat.droop = 1 - hear;
        c.cat.look = -0.2 * (1 - hear);
        c.cat.face = 0.65 * hear;
        c.cat.reach = 0.15 + 0.25 * hear;
        drop(t, 1 - at(t, 4.2, 0.6));
        snore(t, at(t, 3, 0.8));
      }) };
    },
    // 5 Mouse is inside, fast asleep
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.8, -0.8, 1.05], ['p', -1.7, -2.2, 1.3], ['p', 0.1, -2.8, 1.15], ['p', 1.8, -2.1, 1.25], ...DOTS]);
      const m = cosy(g, 0.95, 0.5, 1.2, 1.15, -0.3, 1.48), c = { cat: cat(g, -1.25, 0, 0.75, 0.9, 1.3, SOCK), mouse: m };
      m.sleep = 1;
      const z = zzz(g, 0.35, 1.25, 1.5, 0.8);
      return { view: NEAR, ...play(c, (t) => {
        const near = at(t, 0.6, 1);
        c.cat.root.position.x = mix(-1.6, -1.25, near);
        c.cat.look = -0.24 * near;
        c.cat.reach = 0.42 * at(t, 1.8, 0.5); // paw to the mouth: hush
        c.cat.face = 0.1;
        z(t, 1);
      }) };
    },
    // 6 Good night, Kiki. Good night, Mouse
    (g) => {
      home(g);
      const b = bed(g, -0.95, -0.6, 0.12, '#7c8fd1');
      b.scale.setScalar(1.0);
      const c = { cat: cat(b, 0, 0.12, -0.55, 0, 1.08), mouse: cosy(g, 1.35, 0.42, 1.05, 0.95, -0.3, 1.48) };
      // One foot looks out from under the blanket – with her one sock.
      ball(b, SOCK, 0.15, 0.4, 0.86, 1.02, 0.9, 1.25, 0.8);
      ball(b, CREAM, 0.105, 0.4, 1.0, 1.03, 0.95, 0.7, 0.8);
      c.mouse.sleep = 1;
      const love = heart(g, 0.35, 2.4, 0, 0.5), z = zzz(g, -0.45, 2.2, -0.1, 0.9), small = zzz(g, 0.95, 1.05, 1.4, 0.6);
      return { view: NEAR, ...play(c, (t) => {
        c.cat.face = 0.6 * (1 - at(t, 2.8, 0.8));
        c.cat.look = -0.05;
        c.cat.sleep = at(t, 3.4, 1.8);
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 0.6, 0.6) * (1 - at(t, 4, 1))));
        love.position.y = 2.4 + Math.sin(t * 1.4) * 0.06;
        z(t, at(t, 5.2, 1.2));
        small(t, 1);
      }) };
    },
  ];
});
