// 3D scenes for 〈小老鼠的新床〉: too hard, too big, too wet … and just right.
Art3D.add('mouse-new-bed', ({ T, COL, smooth, mix, clay, mesh, group, ball, limb, burst, bigLeaf, puffs, water, thought, yawner, fireflies, zzz, play, bear, mouse, room, bed, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const forest = [['p', -2.7, -0.9, 1.05], ['p', -1.6, -2.2, 1.3], ['p', 0.3, -2.7, 1.1], ['p', 2.6, -1.1, 1.1]];
  const grass = [['f', -2.4, 1.5], ['f', 2.4, 1.6], ['f', 1.1, 2.6], ['g', -1.0, 2.6], ['g', 2.8, 0.5], ['m', -2.9, 0.4, 0.9]];
  // A teacup on a saucer with a red sock hanging out; the inside bottom is at y = 0.3.
  const teacup = (parent, x, z, size) => {
    const g = group(parent, x, 0, z);
    g.scale.setScalar(size);
    const china = clay('#f7f3ff', { roughness: 0.35, side: T.DoubleSide });
    const turn = (pts, mat) => mesh(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), 56), mat, 0, 0, 0, g);
    turn([[0, 0.06], [0.75, 0.07], [1.1, 0.2], [1.12, 0.16], [0.78, 0.0], [0, 0]], china);
    turn([[0.32, 0.08], [0.42, 0.14], [0.68, 0.42], [0.8, 0.95], [0.84, 0.96], [0.85, 0.92], [0.75, 0.42], [0.45, 0.1]], china);
    turn([[0.775, 0.62], [0.815, 0.72], [0.825, 0.82]], clay('#8fb7ee', { side: T.DoubleSide })).scale.set(1.025, 1, 1.025);
    turn([[0, 0.3], [0.6, 0.3]], clay('#d9d2ea', { side: T.DoubleSide }));
    const handle = mesh(new T.TorusGeometry(0.24, 0.065, 12, 32), china, 0.92, 0.55, 0, g);
    handle.scale.y = 1.1;
    // The sock: fills the cup and hangs over the rim at the left front.
    const red = clay('#d9483f', { roughness: 1 });
    ball(g, red, 0.7, 0, 0.62, 0, 1, 0.32, 1);
    limb(g, red, 0.2, [-0.45, 0.86, 0.35], [-0.72, 0.95, 0.52]);
    limb(g, red, 0.19, [-0.74, 0.93, 0.54], [-0.86, 0.55, 0.64]);
    limb(g, '#fff0dc', 0.2, [-0.87, 0.5, 0.65], [-0.88, 0.42, 0.66]);
    return g;
  };
  return [
    // 1 "I need a bed," said Mouse
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      const c = { mouse: mouse(g, -0.6, 0, 1.0, 0.15, 1.8) };
      const yawn = yawner(c.mouse.head, -0.13, 0.33, 0.075);
      const idea = thought(g, 1.35, 2.5, 0.6, 0.8, [-0.05, 1.7, 0.9]);
      const small = bed(idea, 0.02, 0.45, -0.45, '#e58aa0');
      small.scale.setScalar(0.42);
      small.position.y = -0.42;
      small.rotation.x = 0.18;
      return { noMoon: false, ...play(c, (t) => {
        const again = (t - 0.6) % 6.2, k = t > 0.6 ? at(again, 0, 0.6) * (1 - at(again, 1.6, 0.6)) : 0;
        yawn(k);
        c.mouse.look = k * 0.3;
        c.mouse.sleep = Math.max(k * 0.9, 0.35);
        idea.show(t, at(t, 2.6, 1.6));
      }) };
    },
    // 2 The rock is too hard
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      ball(g, COL.stone, 1.05, 0.45, 0.1, 0.5, 1.25, 0.72, 0.95);
      ball(g, '#9c9dba', 0.42, 1.45, 0.05, 1.05, 1.2, 0.7, 1);
      const c = { mouse: mouse(g, -2.0, 0, 1.2, 1.0, 1.4) };
      const sparks = burst(g, 0.4, 1.0, 1.1, 0.8);
      const SIT = 2.4;
      let ouch = false;
      return play(c, (t) => {
        const walk = Math.min(1, t / 1.4), leap = Math.min(1, Math.max(0, (t - 1.5) / 0.9));
        c.mouse.root.position.set(mix(mix(-2.0, -1.1, walk), 0.4, leap), (walk < 1 ? Math.abs(Math.sin(t * 9)) * 0.1 : 0) + leap * 0.82 + Math.sin(leap * Math.PI) * 0.55, mix(1.2, 0.6, leap));
        c.mouse.root.rotation.y = mix(1.0, -0.1, leap);
        if (!ouch && t > SIT) { c.mouse.poke(t); ouch = true; }
        sparks((t - SIT) / 0.9);
        const cross = at(t, SIT + 1, 0.8);
        c.mouse.droop = cross * 0.8;
        c.mouse.look = -0.28 * cross;
        c.mouse.face = cross * Math.sin(t * 2.4) * 0.3; // shakes its head: too hard
      });
    },
    // 3 Bear's bed is too big
    (g) => {
      room(g, { wall: '#7d8bbd', rug: '#6f9f8f' });
      const b = bed(g, -0.55, 0.2, 0.2, '#6fa58f');
      const c = { bear: bear(g, 2.0, 0, 0.55, -0.5, 1.1), mouse: mouse(b, 0, 1.02, 0.2, -0.1, 0.72) };
      c.bear.sleep = 1;
      const z = zzz(g, 2.2, 2.35, 0.7, 0.75);
      return play(c, (t) => {
        // Runs from one end of the bed to the other: so much room!
        const a = t * 0.75, x = Math.sin(a) * 0.55, go = Math.cos(a);
        const stop = at(t, 8.2, 1);
        c.mouse.root.position.set(x * (1 - stop), 1.04 - Math.abs(x) * 0.22 * (1 - stop) + Math.abs(Math.sin(t * 8)) * 0.07 * (1 - stop), 0.25);
        c.mouse.root.rotation.y = -0.15 + go * 1.0 * (1 - stop);
        c.mouse.look = 0.12;
        c.mouse.face = stop * Math.sin(t * 1.8) * 0.45;
        c.mouse.open = stop * 0.8;
        c.mouse.reach = stop * 0.3;
        z(t, 1);
      });
    },
    // 4 Drip, drop, drip! Too wet
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      const leaf = bigLeaf(g, -0.95, 0.16, 1.15, 1.75);
      leaf.rotation.set(-Math.PI / 2, 0, -Math.PI / 2, 'YXZ');
      const c = { mouse: mouse(g, 0.3, 0.24, 1.1, -0.1, 1.45) };
      const grey = clay('#8f93bd', { roughness: 1 });
      const clouds = [[-0.4, 3.85, -0.6, 1.05], [1.9, 3.7, -0.3, 0.95], [0.8, 4.1, -1.2, 1.1]].map(([x, y, z, s]) => {
        const p = group(g, x, y, z);
        p.scale.setScalar(s);
        puffs(p, grey);
        return { p, x };
      });
      const drop = new T.CapsuleGeometry(0.014, 0.16, 3, 6), wet = water();
      const rain = Array.from({ length: 46 }, (_, i) => {
        const m = mesh(drop, wet, 0, 0, 0, g);
        m.castShadow = false;
        const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 46) * 2.6;
        m.userData = { x: 0.6 + Math.cos(a) * r, z: 0.3 + Math.sin(a) * r * 0.85, p: (i * 0.618) % 1 };
        return m;
      });
      const rings = [[-1.7, 1.9], [2.2, 0.9], [1.4, 2.2]].map(([x, z]) => {
        const m = mesh(new T.TorusGeometry(0.2, 0.014, 6, 32), new T.MeshBasicMaterial({ color: '#bfe4ff', transparent: true }), x, 0.08, z, g);
        m.rotation.x = Math.PI / 2;
        m.castShadow = false;
        return m;
      });
      return { noMoon: true, ...play(c, (t, calm) => {
        const start = at(t, 0.4, 1.2);
        rain.forEach((m) => {
          const { x, z, p } = m.userData, a = (t * 0.85 + p) % 1;
          m.position.set(x, 3.7 - a * 3.6, z);
          m.visible = p < start;
        });
        rings.forEach((m, i) => {
          const a = (t * 0.7 + i / 3) % 1;
          m.scale.setScalar(0.4 + a * 1.4);
          m.material.opacity = (1 - a) * 0.8 * start;
        });
        clouds.forEach(({ p, x }, i) => (p.position.x = x + Math.sin(t * 0.5 + i) * 0.1));
        const wetK = at(t, 1.8, 1.4);
        c.mouse.droop = wetK;
        c.mouse.look = 0.25 * (1 - wetK) - 0.2 * wetK;
        c.mouse.reach = wetK * 0.95; // paws over the head
        c.mouse.root.position.x = 0.3 + (calm ? 0 : Math.sin(t * 30) * 0.012 * wetK);
      }) };
    },
    // 5 A teacup with a soft red sock: just right
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      teacup(g, 0.95, 0.65, 1.15);
      const c = { mouse: mouse(g, -2.3, 0, 1.4, 1.2, 1.25) };
      const lights = fireflies(g, 7);
      return play(c, (t, calm) => {
        const walk = Math.min(1, t / 2.6), leap = Math.min(1, Math.max(0, (t - 3.6) / 1.1)), snug = at(t, 5, 1.4);
        c.mouse.root.position.set(mix(mix(-2.3, -0.75, walk), 0.95, leap), (walk < 1 ? Math.abs(Math.sin(t * 8)) * 0.1 : 0) + leap * 0.72 + Math.sin(leap * Math.PI) * 0.9 - snug * 0.05, mix(1.4, 0.65, leap));
        c.mouse.root.rotation.y = mix(1.2, 0, leap);
        c.mouse.look = walk < 1 ? 0.05 : 0.1;
        c.mouse.reach = leap > 0 && leap < 1 ? 0.8 : snug * 0.15;
        c.mouse.sleep = snug * 0.86; // "Ah …"
        lights(t, calm);
      });
    },
    // 6 Fast asleep in the warm cup
    (g) => {
      island(g, flat);
      meadow(g, flat, [...forest, ...grass]);
      const cup = teacup(g, -0.1, 0.7, 1.5);
      const c = { mouse: mouse(cup, 0, 0.55, -0.05, 0, 1.1) };
      const cover = ball(cup, clay('#d9483f', { roughness: 1 }), 0.62, 0, 0.78, 0.2, 1.05, 0.42, 0.85);
      const z = zzz(g, 0.6, 2.75, 0.8, 0.85), lights = fireflies(g, 8);
      return play(c, (t, calm) => {
        c.mouse.sleep = at(t, 0.8, 1.8);
        cover.scale.y = 0.42 + Math.sin(t * 1.3) * 0.015;
        z(t, at(t, 2.4, 1));
        lights(t, calm);
      });
    },
  ];
});
