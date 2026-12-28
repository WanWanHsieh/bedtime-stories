// 3D scenes for 〈彼得兔〉: under the gate, through the garden, and home without shoes or jacket.
Art3D.add('peter-rabbit', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, zzz, sweat, streaks, yawner, rename, play, bunny, person, room, bed, oak, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const GRASS = '#7fa850', FUR = '#c9a27e', BLUE = '#4f86c9', WOOD = '#b98a5c';
  const land = (x, z) => flat(x, z) * 0.3;
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  const shell = clay(BLUE, { side: T.DoubleSide });
  // A little blue jacket, open in front, made for a bunny of size 1.
  const jacket = (parent, sleeves = null) => {
    const j = group(parent, 0, 0.45, 0);
    const m = mesh(new T.SphereGeometry(0.43, 40, 24, Math.PI / 2 + 0.42, TAU - 0.84, 0.45, 1.65), shell, 0, 0, 0, j);
    m.scale.set(1, 1.12, 0.98);
    for (const y of [0.12, -0.04]) ball(j, COL.star, 0.035, 0.2, y, 0.38, 1, 1, 0.6);
    const extra = sleeves ? sleeves.map((arm, i) => limb(arm, BLUE, 0.092, [0, 0.01, 0], [(i ? 1 : -1) * -0.08, -0.115, 0.115])) : [];
    j.wear = (on) => { j.visible = on; extra.forEach((e) => (e.visible = on)); };
    return j;
  };
  const shoe = (parent, x, y, z, turn = 0) => {
    const s = group(parent, x, y, z);
    s.rotation.y = turn;
    ball(s, '#7a4a30', 0.155, 0, 0, 0, 0.92, 0.72, 1.6);
    ball(s, '#7a4a30', 0.1, 0, 0.08, -0.13, 1, 0.8, 0.9);
    return s;
  };
  // Peter with jacket and shoes: peter.coat, peter.shoes
  const peter = (g, x, y, z, turn, size = 1, dressed = true) => {
    const a = bunny(g, x, y, z, turn, size, FUR);
    if (dressed) {
      a.coat = jacket(a.body, a.arms);
      a.shoes = [-1, 1].map((s) => shoe(a.body, s * 0.2, 0.1, 0.33));
    }
    return a;
  };
  const mother = (g, x, z, turn, size = 1.35) => {
    const a = rename(bunny(g, x, 0, z, turn, size, '#b9957a'), 'mother');
    ball(a.body, '#fff6ea', 0.3, 0, 0.38, 0.2, 0.95, 1.15, 0.82); // apron
    return a;
  };
  const sister = (g, i, x, z, turn, size = 0.62) => {
    const a = rename(bunny(g, x, 0, z, turn, size, ['#e0c3a2', '#d3b08c', '#ead3b8'][i]), 'sister' + (i + 1));
    ball(a.body, ['#e58fa3', '#f2b661', '#c49ae0'][i], 0.26, 0, 0.68, 0.02, 1.1, 0.5, 1.05); // a little shawl
    return a;
  };
  // The big tree with a round door between its roots.
  const home = (g, x, z, turn = 0) => {
    const h = group(g, x, 0, z);
    h.rotation.y = turn;
    oak(h, 0, 0, 1.18);
    ball(h, '#7a5138', 0.42, 0, 0.42, 0.33, 0.95, 1.15, 0.5);
    ball(h, '#3d2a2a', 0.32, 0, 0.4, 0.47, 0.92, 1.15, 0.3);
    return h;
  };
  // A picket fence from x = a to b at z; the gate in it has a gap underneath.
  const fence = (g, a, b, z, y = 0) => {
    const f = group(g, 0, y, z);
    for (const h of [0.35, 0.72]) slab(f, WOOD, b - a, 0.09, 0.05, (a + b) / 2, h, 0, 0.02);
    for (let x = a + 0.12; x < b; x += 0.27) slab(f, '#d8b083', 0.15, 0.95, 0.07, x, 0.47, 0.05, 0.05);
    return f;
  };
  const gate = (g, x, z, turn = 0) => {
    const f = group(g, x, 0, z);
    f.rotation.y = turn;
    for (const s of [-1, 1]) { slab(f, '#8a6244', 0.2, 1.75, 0.2, s * 0.78, 0.85, 0, 0.05); ball(f, '#8a6244', 0.14, s * 0.78, 1.76, 0); }
    for (const h of [0.72, 1.3]) slab(f, WOOD, 1.34, 0.11, 0.06, 0, h, -0.04, 0.02);
    for (let i = 0; i < 5; i++) slab(f, '#d8b083', 0.19, 1.02 + Math.sin((i / 4) * Math.PI) * 0.12, 0.07, -0.52 + i * 0.26, 1.02, 0.03, 0.05);
    return f;
  };
  const LEAF = ['#6fb04c', '#86c25d', '#9bd070'];
  const lettuce = (g, x, y, z, s = 1) => {
    const l = group(g, x, y, z);
    l.scale.setScalar(s);
    for (let i = 0; i < 7; i++) { const m = ball(l, LEAF[i % 2], 0.17, Math.cos((i / 7) * TAU) * 0.15, 0.1, Math.sin((i / 7) * TAU) * 0.15, 0.9, 1, 0.5); m.rotation.y = Math.PI / 2 - (i / 7) * TAU; }
    ball(l, LEAF[2], 0.16, 0, 0.16, 0);
    return l;
  };
  const carrot = (g, x, y, z, s = 1) => {
    const k = group(g, x, y, z);
    k.scale.setScalar(s);
    const cone = mesh(softCone(0.1, 0.42), '#f0873c', 0, 0, 0, k);
    cone.rotation.x = Math.PI;
    for (const a of [-0.45, 0, 0.45]) { const f = mesh(softCone(0.045, 0.3), LEAF[0], 0, -0.02, 0, k); f.rotation.z = a; }
    return k;
  };
  const beans = (g, x, z) => {
    const b = group(g, x, 0, z);
    for (const s of [-1, 1]) limb(b, '#a97c50', 0.03, [s * 0.28, 0, 0], [s * -0.04, 1.35, 0]);
    for (let i = 0; i < 9; i++) ball(b, LEAF[i % 3], 0.13, Math.sin(i * 2.4) * (0.28 - i * 0.025), 0.15 + i * 0.14, Math.cos(i * 2.4) * 0.12, 1.1, 0.8, 0.8);
    for (let i = 0; i < 4; i++) limb(b, '#4f8f3e', 0.03, [-0.2 + i * 0.13, 0.4 + (i % 2) * 0.3, 0.17], [-0.18 + i * 0.13, 0.22 + (i % 2) * 0.3, 0.19]);
    return b;
  };
  // A soil bed with a row of n plants made by make(g, x, y, z).
  const row = (g, x, z, w, n, make, d = 0.62) => {
    ball(g, '#7a5238', 0.5, x, 0.0, z, w, 0.26, d);
    for (let i = 0; i < n; i++) make(g, x + (i - (n - 1) / 2) * (w * 0.8 / n) * 1.05, 0.12, z);
  };
  const stub = (g, x, y, z) => carrot(g, x, y + 0.02, z, 0.95);
  const garden = (g, more = []) => {
    island(g, flat0, GRASS);
    fence(g, -2.5, 2.5, -1.95);
    meadow(g, flat0, [['f', -2.9, 0.9, 1.1], ['f', 2.9, 0.9, 1.1], ['g', -1.3, 2.9], ['g', 1.4, 2.9], ...more]);
  };
  function flat0(x, z) { return flat(x, z) * 0.12; }
  // A slope of path stones.
  const path = (g, spots) => spots.forEach(([x, z]) => ball(g, COL.path, 0.22, x, flat0(x, z) + 0.02, z, 1.2, 0.16, 0.9));

  return [
    // 1 "Do not go into Mr. McGregor's garden"
    (g) => {
      island(g, land, GRASS);
      meadow(g, land, [['p', -2.8, -0.9, 1.05], ['p', 2.8, -0.8, 1.05], ['p', 2.0, -2.2, 1.25], ['f', -2.8, 1.1, 1.2], ['f', 2.7, 1.4, 1.2], ['g', -1.2, 2.8], ['g', 1.4, 2.8]]);
      home(g, -0.7, -1.4, 0.1);
      const c = { mother: mother(g, -1.35, 0.55, 0.75), bunny: peter(g, 0.35, 0, 1.1, -0.45, 1.05), sister1: sister(g, 0, 1.2, 0.55, -0.7), sister2: sister(g, 1, 1.75, 1.05, -0.8), sister3: sister(g, 2, 1.95, 0.25, -0.8) };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = t % 6, no = at(n, 0.6, 0.4) * (1 - at(n, 3.4, 0.5));
        c.mother.face = Math.sin(t * 5) * 0.22 * no;
        c.mother.look = -0.1;
        c.bunny.face = mix(-0.1, 0.75, at(n, 3.6, 0.5) * (1 - at(n, 5.4, 0.5))); // looks away, to the garden
        c.bunny.look = 0.15;
        for (const s of ['sister1', 'sister2', 'sister3']) c[s].look = 0.2 + Math.sin(t * 2.6) * 0.08; // nod
      }, (t) => {
        // One paw up: no, no.
        const n = t % 6, no = at(n, 0.6, 0.4) * (1 - at(n, 3.4, 0.5));
        c.mother.arms[1].rotation.x = -1.7 * no;
        c.mother.arms[1].rotation.z = Math.sin(t * 8) * 0.3 * no;
        c.mother.arms[0].rotation.x = 0;
      }) };
    },
    // 2 Under the gate
    (g) => {
      island(g, flat0, GRASS);
      meadow(g, flat0, [['p', -2.9, -0.4, 1], ['p', -2.4, -1.7, 1.15], ['p', -1.3, -2.6, 1.1], ['f', -2.6, 1.3, 1.2], ['f', 2.8, 1.2, 1.1], ['g', -1.4, 2.8], ['g', 1.0, 2.9]]);
      // The fence runs from front to back; the garden is behind it on the right.
      const side = group(g, 0.7, 0, 0.35);
      side.rotation.y = -0.95;
      gate(side, 0, 0);
      fence(side, -2.35, -0.9, 0);
      fence(side, 0.9, 2.5, 0);
      row(g, 1.35, -1.25, 1.7, 3, lettuce);
      row(g, 1.0, -2.1, 1.9, 4, stub);
      const c = { bunny: peter(g, -2.2, 0, 1.6, 2.0, 0.95), sister1: sister(g, 0, -1.5, -0.7, -0.4), sister2: sister(g, 1, -0.95, -1.05, 0.5) };
      // Berries for the two sisters.
      for (const [x, z] of [[-1.45, -1.55], [-0.4, -2.0]]) { ball(g, '#4f8a4a', 0.4, x, 0.25, z, 1.2, 0.9, 1); for (let i = 0; i < 7; i++) ball(g, '#7d4fb0', 0.06, x + Math.sin(i * 2.4) * 0.36, 0.3 + (i % 3) * 0.12, z + 0.3 + Math.cos(i * 2.4) * 0.08); }
      const DX = Math.sin(0.62), DZ = Math.cos(0.62); // through the gate, to the back right
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const run = clamp01(t / 2.2), under = clamp01((t - 2.6) / 2.6), low = at(t, 2.2, 0.4) * (1 - at(t, 4.7, 0.5));
        const u = mix(-0.85, 0.75, under), on = clamp01((t - 5.2) / 1), x0 = mix(0.7 + DX * u, 2.0, on), z0 = mix(0.35 - DZ * u, -0.3, on);
        c.bunny.root.position.set(run < 1 ? mix(-2.15, 0.7 - DX * 0.85, run) : x0, hops(run, 5, 0.32) + hops(on, 2, 0.4), run < 1 ? mix(1.9, 0.35 + DZ * 0.85, run) : z0);
        c.bunny.root.rotation.y = mix(mix(1.8, Math.PI - 0.62, at(t, 1.9, 0.5)), 0.2, at(t, 6.0, 0.7));
        c.bunny.root.scale.set(0.95 * (1 + 0.12 * low), 0.95 * (1 - 0.58 * low), 0.95 * (1 + 0.15 * low));
        c.bunny.droop = low;
        c.bunny.look = 0.1 * at(t, 6, 0.6);
        c.bunny.open = 0.5 * at(t, 6, 0.6) * (0.7 + Math.sin(t * 3) * 0.3);
        for (const s of ['sister1', 'sister2']) c[s].reach = 0.3 + Math.sin(t * 2 + (s === 'sister1' ? 0 : 2)) * 0.2;
      }) };
    },
    // 3 Lettuce, beans, carrots … oh dear
    (g) => {
      garden(g);
      row(g, -1.35, -1.1, 2.0, 4, lettuce);
      row(g, 1.4, -1.0, 1.9, 4, stub);
      beans(g, -2.35, 0.1); beans(g, 2.35, 0.25);
      const c = { bunny: peter(g, 0, 0, 0.9, 0, 1.45) }, drops = sweat(c.bunny, 0.1, 0.12);
      const bite = carrot(c.bunny.body, 0, 0.78, 0.5, 0.95);
      bite.rotation.z = -1.2;
      const tops = [[-0.95, 1.3], [-0.75, 1.75], [0.95, 1.5]].map(([x, z], i) => { const k = carrot(g, x, 0.1, z, 0.8); k.rotation.set(0, i * 1.7, 1.45); k.children[0].scale.setScalar(0.4); return k; });
      lettuce(g, 1.05, 0.05, 1.05, 0.55);
      const green = c.bunny.head.children[0].material.color, well = green.clone(), ill = new T.Color('#b9b06a');
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = at(t, 4.4, 1.2), munch = 1 - n;
        bite.scale.setScalar(Math.max(0.001, 0.95 * munch * (1 - 0.6 * clamp01(t / 4.4))));
        c.bunny.look = Math.sin(t * 11) * 0.05 * munch - 0.16 * n;
        c.bunny.reach = 0.32 * munch;
        c.bunny.droop = n;
        c.bunny.root.rotation.z = Math.sin(t * 1.1) * 0.05 * n;
        green.copy(well).lerp(ill, 0.45 * n);
        drops(t, n);
        tops.forEach((k, i) => (k.visible = t > 1 + i));
      }) };
    },
    // 4 "Stop, thief!"
    (g) => {
      garden(g);
      row(g, 0, 0.0, 2.4, 5, lettuce, 1.0);
      row(g, 0, -1.25, 2.6, 6, stub, 0.5);
      const c = { bunny: peter(g, 0, 0, 0, 0, 0.95), farmer: person('farmer', g, 0, 0, 0, 0, 1.08, { hair: '#e8e2d8', beard: '#f2ede4', hat: '#e6c069', top: '#c9665a', legs: '#5a6f94' }) };
      const shout = yawner(c.farmer.head, -0.14, 0.4, 0.075), tail = group(c.bunny.root), wind = streaks(tail), rake = group(c.farmer.body, 0.1, 1.05, 0.42);
      limb(rake, '#a97c50', 0.035, [0, -0.75, 0], [0, 0.75, 0]);
      slab(rake, '#8b8f9c', 0.5, 0.07, 0.07, 0, 0.78, 0, 0.02);
      for (let i = 0; i < 5; i++) limb(rake, '#8b8f9c', 0.02, [-0.2 + i * 0.1, 0.78, 0], [-0.2 + i * 0.1, 0.78, 0.17]);
      rake.rotation.set(0.5, 0, -0.35);
      tail.rotation.y = Math.PI / 2; // the lines trail behind him
      const run = (a, w) => {
        a.root.position.set(Math.cos(w) * 2.3, 0, Math.sin(w) * 1.55 + 0.05);
        a.root.rotation.y = Math.atan2(-2.3 * Math.sin(w), 1.55 * Math.cos(w));
      };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const w = 2.15 + (t - 20) * 0.5;
        run(c.bunny, w);
        c.bunny.root.position.y = Math.abs(Math.sin(t * 6)) * 0.36;
        c.bunny.droop = 0.8;
        c.bunny.look = 0.1;
        run(c.farmer, w - 1.25 + Math.sin(t * 0.7) * 0.12);
        c.farmer.step(t, 9, 1);
        c.farmer.root.position.y = Math.abs(Math.sin(t * 9)) * 0.05;
        c.farmer.hold = [[-0.02, 0.86, 0.38], [0.16, 1.16, 0.46]];
        shout(0.65 + Math.sin(t * 6) * 0.35);
        wind(0, 0, -1, 1);
      }) };
    },
    // 5 Shoes gone, jacket gone
    (g) => {
      garden(g);
      row(g, -1.0, -1.15, 2.2, 4, lettuce);
      beans(g, -2.6, -0.4);
      // The net over the berry bushes.
      const NX = 1.55, NZ = -0.15;
      for (const [x, z] of [[0.75, -0.6], [1.6, -0.8], [2.35, -0.45]]) { ball(g, '#4f8a4a', 0.45, x, 0.28, z, 1, 1, 0.9); for (let i = 0; i < 6; i++) ball(g, '#d9475a', 0.055, x + Math.sin(i * 2.4) * 0.34, 0.3 + (i % 3) * 0.14, z + 0.36); }
      const net = group(g, NX, 0, NZ), rope = clay('#ead2a0', { roughness: 1 });
      net.rotation.y = -0.12;
      for (const s of [-1, 1]) limb(net, '#8a6244', 0.055, [s * 1.05, 0, 0], [s * 1.05, 1.35, 0]);
      for (let i = -3; i <= 9; i++) for (const way of [-1, 1]) {
        // Slanting ropes, cut off at the posts.
        const cut = (k) => way * (-1.05 + i * 0.3 + k * 1.2);
        const ks = [0, 1].map((k) => { const x = cut(k); return Math.abs(x) <= 1.05 ? k : clamp01(((x > 0 ? 1 : -1) * way * 1.05 + 1.05 - i * 0.3) / 1.2); });
        if (Math.abs(ks[0] - ks[1]) > 0.05) limb(net, rope, 0.014, [cut(ks[0]), 0.08 + ks[0] * 1.2, 0], [cut(ks[1]), 0.08 + ks[1] * 1.2, 0]);
      }
      const c = { bunny: peter(g, 1.3, 0, 0.45, -1.4, 1.15) };
      const left = jacket(net, null), lost = [shoe(g, 0.3, 0.12, 1.15, 0.6), shoe(g, -0.45, 0.12, 0.85, -0.7)];
      for (const s of [-1, 1]) limb(left, BLUE, 0.1, [s * 0.36, 0.2, 0.1], [s * 0.62, -0.2, 0.25]);
      left.position.set(-0.05, 0.98, 0.24);
      left.rotation.set(0.1, 0.15, 0.28);
      left.scale.set(1.0, 1.0, 0.5);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const tug = 1 - at(t, 1.5, 0.15), k = clamp01((t - 1.6) / 2.2), n = Math.max(0, t - 3.8);
        c.bunny.coat.wear(t < 1.55);
        left.visible = t >= 1.55;
        left.rotation.z = 0.28 + Math.sin(t * 7) * 0.25 * Math.exp(-Math.max(0, t - 1.55) * 0.9) + Math.sin(t * 1.3) * 0.03;
        c.bunny.root.position.set(mix(1.35, -1.55, k) + Math.sin(t * 16) * 0.03 * tug, hops(k, 4, 0.5), mix(0.5, 1.3, k));
        c.bunny.root.rotation.y = mix(-1.35, 0.35, at(t, 4, 0.6));
        const gone = [k > 0.38, k > 0.63];
        c.bunny.shoes.forEach((s, i) => (s.visible = !gone[i]));
        lost.forEach((s, i) => (s.visible = gone[i]));
        c.bunny.face = 0.75 * at(t, 4.4, 0.5) * (0.7 + Math.sin(n * 0.8) * 0.3); // looks back at his things
        c.bunny.droop = 0.5;
        c.bunny.open = 0.5 * at(t, 4.4, 0.5);
      }) };
    },
    // 6 Out and all the way home
    (g) => {
      island(g, flat0, GRASS);
      meadow(g, flat0, [['p', 2.9, -0.9, 1.0], ['p', 0.2, -2.9, 1.15], ['f', -1.2, 2.5, 1.2], ['f', 2.8, 1.3, 1.2], ['g', 0.4, 2.9], ['m', 2.4, 1.9, 1]]);
      const side = group(g, -1.75, 0, 0.15);
      side.rotation.y = 0.95;
      gate(side, 0, 0);
      fence(side, -1.9, -0.9, 0);
      fence(side, 0.9, 1.9, 0);
      home(g, 1.55, -1.15, -0.2);
      path(g, [[-1.1, 0.75], [-0.6, 1.1], [0, 1.2], [0.6, 1.0], [1.05, 0.5], [1.3, 0.05]]);
      const c = { mother: mother(g, 2.45, 0.35, -0.7, 1.2), bunny: peter(g, -2, 0, 0, 0.9, 1.0, false) };
      const way = new T.CatmullRomCurve3([[-2.15, -0.15], [-1.3, 0.5], [-0.4, 1.15], [0.6, 1.05], [1.35, 0.75]].map(([x, z]) => new T.Vector3(x, 0, z))), p = new T.Vector3(), d = new T.Vector3();
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        const u = t < 1.8 ? mix(0, 0.3, clamp01(t / 1.8)) : mix(0.3, 1, clamp01((t - 1.8) / 3.2)), low = 1 - at(t, 1.3, 0.5), k = clamp01((t - 1.8) / 3.2), back = at(t, 5.1, 0.6);
        way.getPointAt(u, p); way.getTangentAt(u, d);
        c.bunny.root.position.set(p.x, hops(k, 6, 0.4), p.z);
        c.bunny.root.rotation.y = mix(Math.atan2(d.x, d.z), 0.95, back);
        c.bunny.root.scale.set(1 + 0.1 * low, 1 - 0.55 * low, 1 + 0.12 * low);
        c.bunny.droop = Math.max(low, 0.6 * back);
        c.bunny.look = 0.2 * back;
        c.mother.open = 0.8 * at(t, 4.4, 0.6);
        c.mother.reach = 0.3 * at(t, 4.4, 0.6);
        c.mother.look = -0.12;
      }) };
    },
    // 7 Early to bed, with warm tea
    (g) => {
      room(g, { wall: '#a88a6a', rug: '#8fae7a' });
      const b = bed(g, 1.35, -0.85, -0.25, '#7fae8a');
      b.scale.setScalar(0.92);
      const c = { bunny: bunny(b, 0, 0.3, -0.55, 0, 0.95, FUR), mother: mother(g, -0.05, -0.35, 1.25, 1.2) };
      // The cup in Mother's paws.
      const cup = group(c.mother.body, 0, 0.6, 0.52);
      mesh(new T.CylinderGeometry(0.13, 0.1, 0.16, 28), '#f7f1e6', 0, 0, 0, cup);
      mesh(new T.CylinderGeometry(0.115, 0.115, 0.01, 28), '#c98a4b', 0, 0.082, 0, cup);
      const steam = [0, 1, 2].map(() => { const m = ball(cup, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true }), 0.05, 0, 0, 0); m.castShadow = m.receiveShadow = false; return m; });
      // Supper for the sisters.
      const TX = -1.75, TZ = 1.0;
      mesh(new T.CylinderGeometry(0.78, 0.74, 0.1, 44), WOOD, TX, 0.42, TZ, g);
      mesh(new T.CylinderGeometry(0.16, 0.24, 0.4, 24), '#8a6244', TX, 0.2, TZ, g);
      mesh(new T.CylinderGeometry(0.24, 0.15, 0.13, 32), '#f7f1e6', TX, 0.53, TZ + 0.1, g);
      for (let i = 0; i < 9; i++) ball(g, i % 3 ? '#7d4fb0' : '#d9475a', 0.065, TX + Math.sin(i * 2.4) * 0.13, 0.61 + (i % 2) * 0.05, TZ + 0.1 + Math.cos(i * 2.4) * 0.13);
      for (const [x, z] of [[-0.5, 0.15], [0.05, -0.42], [0.5, 0.1]]) { mesh(new T.CylinderGeometry(0.085, 0.07, 0.17, 24), '#9fc4e8', TX + x, 0.56, TZ + z, g); mesh(new T.CylinderGeometry(0.075, 0.075, 0.01, 24), '#ffffff', TX + x, 0.646, TZ + z, g); }
      c.sister1 = sister(g, 0, TX - 0.85, TZ - 0.4, 1.0, 0.72);
      c.sister2 = sister(g, 1, TX - 0.05, TZ - 1.0, 0.05, 0.72);
      c.sister3 = sister(g, 2, TX + 0.9, TZ + 0.35, -1.0, 0.68);
      const z = zzz(g, 1.65, 2.05, -0.9, 0.9);
      return { view: NEAR, ...play(c, (t) => {
        c.bunny.sleep = at(t, 3.4, 1.8);
        c.bunny.droop = 0.4;
        c.bunny.face = -0.5 * (1 - at(t, 3, 1));
        z(t, at(t, 5.2, 1));
        c.mother.reach = 0.2;
        c.mother.look = -0.05;
        steam.forEach((m, i) => { const a = (t * 0.35 + i / 3) % 1; m.position.set(Math.sin(a * 5 + i) * 0.05, 0.12 + a * 0.45, 0); m.scale.setScalar(0.5 + a); m.material.opacity = Math.sin(a * Math.PI) * 0.45; });
        ['sister1', 'sister2', 'sister3'].forEach((s, i) => { c[s].look = -0.12 + Math.max(0, Math.sin(t * 1.4 + i * 2)) * 0.16; c[s].reach = 0.15 + Math.max(0, Math.sin(t * 1.4 + i * 2)) * 0.25; });
      }) };
    },
  ];
});
