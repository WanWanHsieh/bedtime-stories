// 3D scenes for 〈龜兔賽跑〉: one race from the big tree to the red flag, and a nap in the middle.
Art3D.add('tortoise-and-hare', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, zzz, heart, sweat, streaks, yawner, fireflies, play, turtle, bunny, duck, mouse, hedgehog, bear, island, meadow, flat, mound }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850', FUR = '#c9a27e';
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const hare = (g, x, y, z, turn, size) => {
    const a = bunny(g, x, y, z, turn, size, FUR);
    a.root.rotation.order = 'YXZ'; // so he can lean back whichever way he faces
    return a;
  };
  // n whole hops while k goes from 0 to 1, so a run starts and ends on the ground.
  const hops = (k, n, height = 0.38) => Math.abs(Math.sin(k * Math.PI * n)) * height;
  const blown = (k) => Math.min(1, k * 8, (1 - k) * 8); // ears laid back during a run
  // A round leafy tree with a thick trunk to lean on.
  const oak = (g, x, z, size = 1, y = 0) => {
    const o = group(g, x, y, z);
    o.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.24, 0.36, 1.9, 24), COL.trunk, 0, 0.9, 0, o);
    for (const a of [0.5, 2.1, 3.7, 5.3]) limb(o, COL.trunk, 0.09, [0, 0.18, 0], [Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5]);
    for (const [px, py, pz, r, c] of [[0, 2.45, 0, 0.95, '#5c9c4a'], [-0.72, 2.15, 0.1, 0.62, '#6bab54'], [0.74, 2.2, 0, 0.64, '#6bab54'], [0.15, 2.2, 0.55, 0.58, '#7ab95f'], [-0.1, 3.0, -0.1, 0.62, '#7ab95f']]) ball(o, c, r, px, py, pz, 1, 0.82, 1);
    return o;
  };
  // The red flag; draw(t) lets it wave.
  const redFlag = (g, x, y, z, size = 1) => {
    const f = group(g, x, y, z);
    f.scale.setScalar(size);
    limb(f, '#f4e6d0', 0.035, [0, 0, 0], [0, 1.65, 0]);
    ball(f, COL.star, 0.065, 0, 1.7, 0);
    // One piece of cloth that ripples more and more towards its free end.
    const N = 14, pos = [], index = [];
    for (let i = 0; i <= N; i++) pos.push(0.02 + (i / N) * 0.84, 1.62 - (i / N) * 0.05, 0, 0.02 + (i / N) * 0.84, 1.1 + (i / N) * 0.05, 0);
    for (let i = 0; i < N; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
    const cloth = new T.BufferGeometry();
    cloth.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    cloth.setIndex(index);
    mesh(cloth, clay('#e2483d', { side: T.DoubleSide }), 0, 0, 0, f);
    const p = cloth.attributes.position;
    return (t) => {
      for (let i = 0; i < p.count; i++) { const k = (i >> 1) / N; p.setZ(i, Math.sin(t * 3 - k * 6) * 0.11 * k); }
      p.needsUpdate = true;
      cloth.computeVertexNormals();
    };
  };
  // Path stones at the given places.
  const stones = (g, spots, height) => spots.forEach(([x, z]) => ball(g, COL.path, 0.23, x, height(x, z) + 0.02, z, 1.2, 0.16, 0.9));

  // The whole race on one island: along the front, round the bend on the right and up the hill to the flag.
  const hill = (x, z) => flat(x, z) * 0.6 + mound(1.35, 2.3)(x - 0.1, z + 1.45);
  const way = new T.CatmullRomCurve3([[-2.3, 1.45], [-1.0, 1.85], [0.7, 1.75], [2.0, 1.1], [2.3, 0.1], [1.55, -0.75], [0.55, -1.15]].map(([x, z]) => new T.Vector3(x, 0, z)));
  const spot = new T.Vector3(), ahead = new T.Vector3();
  // Puts a at u (0 = big tree, 1 = flag) on the way, side = how far beside its middle.
  const place = (a, u, side = 0, up = 0) => {
    way.getPointAt(clamp01(u), spot);
    way.getTangentAt(clamp01(u), ahead);
    const x = spot.x - ahead.z * side, z = spot.z + ahead.x * side;
    a.root.position.set(x, hill(x, z) + up, z);
    a.root.rotation.y = Math.atan2(ahead.x, ahead.z);
  };
  const course = (g) => {
    island(g, hill, GRASS);
    oak(g, -2.65, 0.25, 0.95);
    meadow(g, hill, [['p', -2.0, -1.9, 0.85], ['p', -2.9, -1.0, 0.8], ['p', 2.6, -1.4, 0.85], ['f', 0.0, 2.7, 1.2], ['f', -1.8, 2.5, 1.2], ['f', 2.4, 2.0, 1.2], ['g', 1.3, 2.7], ['g', -0.6, 0.6], ['s', 0.9, 0.5, 1]]);
    stones(g, way.getSpacedPoints(17).map((p) => [p.x, p.z]), hill);
    return redFlag(g, 0.2, hill(0.2, -1.4), -1.4, 0.95);
  };
  // The end of the race, seen from close by: the path climbs to the right.
  const climb = (x, z) => flat(x, z) * 0.5 + 1.05 * smooth((x + 1.7) / 3.2) * (1 - smooth((Math.hypot(x, z) - 1.9) / 1.5));
  const LINE = 1.15;
  const summit = (g) => {
    island(g, climb, GRASS);
    meadow(g, climb, [['p', -2.8, -1.0, 0.95], ['p', -1.9, -2.2, 1.1], ['p', 2.4, -2.0, 0.9], ['f', -2.4, 1.9, 1.2], ['f', 0.3, 2.7, 1.2], ['g', -1.2, 2.6], ['g', 1.6, 2.4], ['s', 2.7, 1.2, 1]]);
    stones(g, Array.from({ length: 12 }, (_, i) => [-2.8 + i * 0.5, 1.2 + Math.sin(i) * 0.08]), climb);
    slab(g, '#ffffff', 0.12, 0.06, 1.15, LINE, climb(LINE, 1.2) + 0.03, 1.2, 0.02).rotation.z = 0.2;
    return redFlag(g, LINE + 0.12, climb(LINE, 0.55), 0.5, 1.1);
  };
  const cheer = (a, t, i, y) => {
    a.root.position.y = y + Math.abs(Math.sin(t * 5 + i * 1.3)) * 0.16;
    a.reach = 0.7 + Math.sin(t * 7 + i) * 0.2;
  };
  const steady = (a, t, k = 1) => a.step(t, 4, k);

  return [
    // 1 "I am so fast!"
    (g) => {
      island(g, flat, GRASS);
      oak(g, -2.3, -1.3, 1);
      oak(g, 2.5, -1.2, 0.85);
      meadow(g, flat, [['p', -0.8, -2.7, 1.05], ['p', 0.7, -2.8, 1.2], ['f', -2.5, 1.5, 1.2], ['f', 1.9, 2.3, 1.2], ['g', -1.0, 2.7], ['g', 0.8, 2.8], ['m', 2.8, 0.5]]);
      const c = { bunny: hare(g, 0, 0, 1.2, 0, 1.35), mouse: mouse(g, -1.05, 0, 0.25, 0.6, 1), hedgehog: hedgehog(g, 1.05, 0, 0.25, -0.6, 1) };
      const wind = streaks(g);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        // Two laps round the others, and a proud stop in the middle.
        const k = clamp01((t - 0.3) / 3.4), a = k * Math.PI * 4, on = k > 0 && k < 1 ? 1 : 0, stop = at(t, 3.7, 0.4);
        c.bunny.root.position.set(Math.sin(a) * 2.3, hops(k, 12), 0.2 + Math.cos(a) * 1.15);
        c.bunny.root.rotation.y = mix(k < 1 ? Math.atan2(Math.cos(a) * 2.3, -Math.sin(a)) : Math.PI / 2, 0, stop);
        c.bunny.droop = blown(k) * 0.8;
        wind(c.bunny.root.position.x, c.bunny.root.position.z, Math.cos(a) >= 0 ? 1 : -1, on && Math.abs(Math.cos(a)) > 0.6 ? 1 : 0);
        c.bunny.look = 0.3 * stop;
        c.bunny.reach = stop * (0.55 + Math.sin(t * 3) * 0.25);
        for (const w of [c.mouse, c.hedgehog]) w.face = on ? Math.sin(a) * 0.6 : 0;
        c.mouse.look = c.hedgehog.look = 0.15;
      }) };
    },
    // 2 "I can win a race." Ha ha!
    (g) => {
      island(g, flat, GRASS);
      oak(g, 2.4, -1.3, 1);
      meadow(g, flat, [['p', -2.7, -1.0, 1.05], ['p', -1.6, -2.3, 1.2], ['p', 0.3, -2.8, 1.1], ['f', -2.4, 1.6, 1.2], ['f', 2.5, 1.5, 1.2], ['g', -0.8, 2.7], ['g', 1.1, 2.6]]);
      const c = { bunny: hare(g, -0.95, 0, 0.9, 0.55, 1.4), turtle: turtle(g, 1.05, 0, 1.0, -0.65, 1.35) };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        c.turtle.look = 0.3 * at(t, 0.5, 0.6);
        const ha = at(t, 2.4, 0.5);
        c.bunny.look = 0.2 * ha + Math.sin(t * 13) * 0.05 * ha;
        c.bunny.reach = 0.25 * ha;
        c.bunny.root.position.y = Math.abs(Math.sin(t * 6)) * 0.12 * ha;
        c.bunny.root.rotation.x = -0.14 * ha;
      }) };
    },
    // 3 From the big tree to the red flag on the hill
    (g) => {
      const wave = course(g);
      const c = {
        bunny: hare(g, 0, 0, 0, 0, 0.92), turtle: turtle(g, 0, 0, 0, 0, 0.92),
        mouse: mouse(g, 0.35, hill(0.35, 0.75), 0.75, -0.3, 0.8), hedgehog: hedgehog(g, 1.05, hill(1.05, 0.55), 0.55, -0.4, 0.8),
        duck: duck(g, -0.4, hill(-0.4, 0.6), 0.6, -0.1, 0.72),
      };
      return { sky: 'day', ...play(c, (t) => {
        wave(t);
        // He can not stand still; she looks at the flag.
        place(c.bunny, 0.03, -0.5, Math.abs(Math.sin(t * 5)) * 0.14);
        place(c.turtle, 0.1, 0.45);
        c.bunny.root.rotation.y = 0.9;
        c.turtle.root.rotation.y = 0.85;
        c.bunny.reach = 0.4 + Math.sin(t * 5) * 0.2;
        c.turtle.look = 0.22;
        c.turtle.face = 0.35;
        [c.mouse, c.hedgehog, c.duck].forEach((a, i) => { a.face = Math.sin(t * 0.7 + i) * 0.4; });
        c.duck.open = 0.5 + Math.sin(t * 6) * 0.4;
      }) };
    },
    // 4 "Ready, set, go!" Like the wind, and step by step
    (g) => {
      const wave = course(g), wind = streaks(g);
      const c = {
        bunny: hare(g, 0, 0, 0, 0, 0.92), turtle: turtle(g, 0, 0, 0, 0, 0.95),
        mouse: mouse(g, 0.35, hill(0.35, 0.75), 0.75, -0.3, 0.8), duck: duck(g, -0.4, hill(-0.4, 0.6), 0.6, -0.1, 0.72),
      };
      return { sky: 'day', ...play(c, (t) => {
        wave(t);
        const k = clamp01((t - 1.2) / 3.6), on = k > 0 && k < 1 ? 1 : 0, up = at(t, 4.8, 0.5);
        place(c.bunny, mix(0.03, 0.74, k), -0.5 * (1 - k), hops(k, 13, 0.32));
        c.bunny.droop = blown(k) * 0.9;
        wind(c.bunny.root.position.x, c.bunny.root.position.z, 1, on && k < 0.5 ? 1 : 0, c.bunny.root.position.y * 0.5 - 0.1);
        c.bunny.root.rotation.y = mix(c.bunny.root.rotation.y, 0, up); // far ahead already, looking down
        c.bunny.look = -0.1 * up;
        c.bunny.reach = 0.5 * up;
        // She walks on, without a stop.
        const u = Math.min(1, Math.max(0, t - 1.4) / 48);
        place(c.turtle, 0.1 + u * 0.5, 0.45);
        steady(c.turtle, t, at(t, 1.2, 0.5) * (u < 1 ? 1 : 0));
        c.turtle.look = 0.12;
        c.mouse.reach = c.duck.open = 0.5 + Math.sin(t * 6) * 0.35;
      }) };
    },
    // 5 Far, far ahead: "I will take a nap."
    (g) => {
      island(g, flat, GRASS);
      oak(g, 1.55, -0.8, 1.25);
      meadow(g, flat, [['p', -2.9, -0.5, 0.7], ['p', 0.0, -2.8, 0.95], ['p', 2.9, -1.0, 0.8], ['f', 2.6, 1.4, 1.2], ['f', -0.6, 2.7, 1.2], ['g', 0.9, 2.7], ['g', -2.2, 1.9]]);
      // The way he came gets smaller and smaller behind him.
      for (let i = 0; i < 12; i++) ball(g, COL.path, mix(0.25, 0.1, i / 11), mix(2.4, -2.1, i / 11), 0.05, 1.5 - Math.pow(i / 11, 1.4) * 3.6, 1.2, 0.16, 0.9);
      const c = { bunny: hare(g, 0.4, 0, 1.15, 0, 1.3), turtle: turtle(g, -2.0, 0.02, -1.9, 0.6, 0.3) };
      const yawn = yawner(c.bunny.head, -0.14, 0.39, 0.09);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        c.turtle.root.position.set(mix(-2.05, -1.75, clamp01(t / 40)), 0.03, mix(-2.0, -1.7, clamp01(t / 40)));
        steady(c.turtle, t);
        const back = at(t, 0.6, 0.5) * (1 - at(t, 3, 0.6)), sit = at(t, 5.2, 0.8);
        c.bunny.root.rotation.y = mix(mix(0.5, -1.7, back), 0.15, at(t, 3, 0.6));
        c.bunny.reach = 0.75 * back + 0.9 * at(t, 3.7, 0.5) * (1 - at(t, 5, 0.5)); // hand over the eyes, then a big stretch
        c.bunny.root.position.set(mix(0.4, 1.05, sit), Math.sin(sit * Math.PI) * 0.4, mix(1.15, 0.42, sit));
        c.bunny.root.rotation.x = -0.3 * sit;
        c.bunny.sleep = 0.7 * at(t, 6.2, 1.5);
        c.bunny.droop = 0.4 * sit;
      }, (t) => yawn(at(t, 3.8, 0.4) * (1 - at(t, 4.9, 0.4)))) };
    },
    // 6 Zzz … and slow and steady, right past him
    (g) => {
      island(g, flat, GRASS);
      oak(g, 0.55, -0.95, 1.3);
      meadow(g, flat, [['p', -2.8, -0.9, 0.95], ['p', -1.6, -2.4, 1.1], ['p', 2.6, -1.4, 0.95], ['f', 2.6, 0.6, 1.2], ['f', -1.0, 2.8, 1.2], ['g', 0.9, 2.8], ['g', -2.5, 0.7]]);
      stones(g, Array.from({ length: 13 }, (_, i) => [-2.75 + i * 0.46, 1.75 + Math.sin(i * 0.9) * 0.08]), flat);
      const c = { bunny: hare(g, 0.5, 0.04, 0.3, 0.25, 1.3), turtle: turtle(g, -2, 0, 1.8, Math.PI / 2, 1.1) };
      const z = zzz(g, 0.95, 1.95, 0.7, 0.95);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        c.bunny.sleep = 1;
        c.bunny.root.rotation.x = -0.34;
        z(t, 1);
        const k = clamp01(t / 34);
        c.turtle.root.position.x = mix(-2.2, 2.1, k);
        c.turtle.root.rotation.y = 1.3;
        steady(c.turtle, t, 1 - at(t, 33, 1));
        // One look at him, but she does not stop.
        const near = 1 - clamp01(Math.abs(c.turtle.root.position.x - 0.1) / 1.0);
        c.turtle.face = -0.35 + smooth(near) * 1.1;
        c.turtle.look = 0.12;
      }) };
    },
    // 7 "Come on, Tortoise!"
    (g) => {
      const wave = summit(g);
      const c = {
        turtle: turtle(g, 0, 0, 1.25, 1.2, 1.15),
        bear: bear(g, -0.95, climb(-0.95, -0.55), -0.55, 0.4, 0.85), duck: duck(g, 0.2, climb(0.2, -0.2), -0.2, 0.1, 0.95),
        mouse: mouse(g, 2.0, climb(2.0, 0.3), 0.3, -0.6, 1), hedgehog: hedgehog(g, -1.9, climb(-1.9, 0.15), 0.15, 0.7, 0.95),
      };
      c.turtle.root.rotation.order = 'YXZ';
      const drops = sweat(c.turtle, 0.55, 0.3);
      const crowd = [c.bear, c.duck, c.mouse, c.hedgehog].map((a) => [a, a.root.position.y]);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        wave(t);
        const x = mix(-1.9, 0.45, clamp01(t / 32));
        c.turtle.root.position.set(x, climb(x, 1.25), 1.25);
        c.turtle.root.rotation.x = -Math.atan((climb(x + 0.2, 1.25) - climb(x - 0.2, 1.25)) / 0.4);
        steady(c.turtle, t, 1 - at(t, 31, 1));
        c.turtle.look = 0.1 + Math.sin(t * 1.4) * 0.08;
        c.turtle.face = -0.3;
        drops(t, 0.9);
        crowd.forEach(([a, y], i) => { cheer(a, t, i, y); a.face = i === 2 ? -0.3 : 0.15; });
        c.duck.reach = 0;
        c.duck.open = 0.6 + Math.sin(t * 9) * 0.4;
        c.duck.jaw.rotation.x = 0.25 + Math.sin(t * 6) * 0.25;
      }) };
    },
    // 8 Too late! Tortoise has crossed the line
    (g) => {
      const wave = summit(g), wind = streaks(g);
      const c = {
        turtle: turtle(g, 1.85, climb(1.85, 1.2), 1.2, 0.2, 1.15), bunny: hare(g, -2.5, 0, 1.25, 1.3, 1.15),
        bear: bear(g, -1.55, climb(-1.55, -0.45), -0.45, 0.5, 0.85), duck: duck(g, -0.5, climb(-0.5, -0.35), -0.35, 0.4, 0.95), mouse: mouse(g, 0.85, climb(0.85, 0.1), 0.1, 0.35, 1),
      };
      const crowd = [c.bear, c.duck, c.mouse].map((a) => [a, a.root.position.y]);
      const colors = ['#ff8fa3', '#ffd24a', '#8fd3ff', '#9be08a', '#c9b6f5'];
      const paper = Array.from({ length: 26 }, (_, i) => { const p = ball(g, colors[i % 5], 0.045, 0, 0, 0, 1, 0.35, 1); p.castShadow = false; return p; });
      const drops = sweat(c.bunny, 0.15, 0.1);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        wave(t);
        const k = clamp01((t - 0.8) / 2.6), on = k > 0 && k < 1 ? 1 : 0, late = at(t, 3.6, 0.8);
        const x = mix(-2.6, 0.3, k);
        c.bunny.root.position.set(x, climb(x, 1.3) + hops(k, 9), 1.3);
        c.bunny.root.rotation.y = mix(1.3, 0.75, late);
        c.bunny.droop = Math.max(blown(k) * 0.9, late);
        c.bunny.look = -0.22 * late;
        c.bunny.reach = 0.7 * at(t, 3.3, 0.2) * (1 - late);
        wind(x, 1.3, 1, on, climb(x, 1.3));
        drops(t, late * 0.8);
        c.turtle.look = 0.25;
        c.turtle.root.position.y = climb(1.85, 1.2) + Math.abs(Math.sin(t * 3)) * 0.07;
        crowd.forEach(([a, y], i) => { cheer(a, t, i, y); a.face = 0.3; });
        c.duck.reach = 0;
        c.duck.open = 0.6 + Math.sin(t * 9) * 0.4;
        paper.forEach((p, i) => {
          const a = (t * 0.16 + i * 0.381) % 1;
          p.position.set(1.6 + Math.sin(i * 2.4) * 1.5 + Math.sin(t * 1.5 + i) * 0.15, mix(4.2, 1.0, a), 0.9 + Math.cos(i * 3.7) * 0.8);
          p.rotation.set(t * 2 + i, 0, t * 1.4 + i);
          p.scale.set(1, 0.35, 1).multiplyScalar(Math.max(0.001, Math.min(1, a * 8, (1 - a) * 8)));
        });
      }) };
    },
    // 9 "I am sorry I laughed at you."
    (g) => {
      island(g, flat, GRASS);
      oak(g, 2.3, -1.4, 1);
      const wave = redFlag(g, -2.0, 0, -0.5, 1.05);
      meadow(g, flat, [['p', -2.9, -1.0, 0.9], ['p', -1.5, -2.5, 1.1], ['p', 0.3, -2.8, 1.15], ['f', -2.4, 1.6, 1.2], ['f', 2.5, 1.5, 1.2], ['g', -0.8, 2.7], ['g', 1.1, 2.6]]);
      const c = { bunny: hare(g, -0.85, 0, 0.9, 0.75, 1.4), turtle: turtle(g, 0.95, 0, 1.0, -0.7, 1.4) };
      const love = heart(g, 0, 2.5, 1.0, 0.001);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        wave(t);
        const sorry = at(t, 0.4, 0.6) * (1 - at(t, 4.6, 0.8)), glad = at(t, 4.6, 0.8);
        c.bunny.droop = sorry;
        c.bunny.look = -0.3 * sorry;
        c.bunny.root.rotation.x = 0.16 * sorry; // a small bow
        c.bunny.open = 0.5 * glad;
        c.bunny.root.position.y = Math.abs(Math.sin(t * 4)) * 0.08 * glad;
        c.turtle.look = 0.28;
        c.turtle.sleep = 0.85 * at(t % 6, 3.4, 0.3) * (1 - at(t % 6, 4.4, 0.3)); // smiles with her eyes shut
        love.position.y = 2.5 + Math.sin(t * 1.5) * 0.06;
        love.scale.setScalar(Math.max(0.001, 0.85 * glad));
      }) };
    },
    // 10 Side by side under the stars
    (g) => {
      const rise = mound(0.7, 3.0);
      island(g, rise);
      meadow(g, rise, [['p', -2.8, -0.9, 0.95], ['p', -1.8, -2.1, 1.1], ['p', 2.7, -1.1, 0.95], ['p', 1.7, -2.3, 1.05], ['f', -2.3, 1.7, 1.2], ['f', 2.3, 1.7, 1.2], ['g', -0.8, 2.8], ['g', 0.9, 2.8]]);
      const c = { bunny: hare(g, -0.6, rise(-0.6, 0.75) - 0.02, 0.75, 0.5, 1.25), turtle: turtle(g, 0.85, rise(0.85, 0.85), 0.85, -0.35, 1.25) };
      const flies = fireflies(g, 8), z1 = zzz(g, -1.1, 2.2, 0.9, 0.75), z2 = zzz(g, 1.2, 2.0, 1.1, 0.75);
      return { view: NEAR, ...play(c, (t, calm) => {
        const doze = at(t, 4, 2.5);
        c.bunny.root.rotation.x = -0.6;
        c.bunny.sleep = doze;
        c.bunny.droop = 0.35;
        c.turtle.look = 0.4 * at(t, 0.6, 1) * (1 - doze);
        c.turtle.face = -0.2;
        c.turtle.sleep = at(t, 5, 2.5);
        flies(t, calm);
        z1(t, at(t, 6.5, 1));
        z2(t + 2, at(t, 7.5, 1));
      }) };
    },
  ];
});
