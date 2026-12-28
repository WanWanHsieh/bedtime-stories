// 3D scenes for 〈獅子與老鼠〉: a big paw lets go, small teeth help, and two friends sleep side by side.
Art3D.add('lion-and-mouse', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, zzz, heart, burst, fireflies, play, lion, mouse, oak, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const GRASS = '#86ad55';
  const land = (x, z) => flat(x, z) * 0.3;
  const DOTS = [['f', -2.8, 0.9, 1.2], ['f', 2.8, 0.9, 1.2], ['g', -1.4, 2.8], ['g', 1.3, 2.8], ['s', 2.5, 1.6, 1]];
  const PINES = [['p', -2.8, -0.8, 1.05], ['p', -1.7, -2.2, 1.3], ['p', -0.2, -2.8, 1.15], ['p', 1.5, -2.5, 1.35], ['p', 2.8, -0.9, 1.05]];
  const grove = (g) => { island(g, land, GRASS); meadow(g, land, [PINES[0], PINES[1], PINES[4], ...DOTS]); oak(g, 0.7, -1.9, 1.15); };
  const forest = (g) => { island(g, land, GRASS); meadow(g, land, [...PINES, ...DOTS]); };
  // n whole hops while k goes from 0 to 1.
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  // A rope net over something at x, z (turned like it). open(k): 0 closed … 1 fallen apart to both sides.
  const net = (g, x, z, turn, rx, ry, rz) => {
    const all = group(g, x, 0, z), rope = clay('#ead2a0', { roughness: 1 });
    all.rotation.y = turn;
    const halves = [-1, 1].map((s) => {
      const h = group(all, s * rx, 0, 0);
      // The net hangs loosely: a little in and out all around, but not at the seam between the halves.
      const spot = (up, round) => {
        const r = 1 + 0.05 * Math.sin(round * 5 + s) * Math.sin(up * 4) * Math.sin(round), out = Math.pow(Math.sin(up), 0.8) * r;
        return new T.Vector3(s * (out * Math.sin(round) - 1) * rx, Math.pow(Math.cos(up), 0.8) * ry * r, out * Math.cos(round) * rz);
      };
      const line = (pts) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.016, 5), rope, 0, 0, 0, h);
      const some = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
      // Ropes crossing slantwise make the diamonds; one more runs along the edge.
      const END = Math.PI / 2 - 0.02, SLANT = 1.5;
      for (const way of [-1, 1]) for (let i = -4; i <= 13; i++) {
        const from = (i / 9) * Math.PI, meet = (r) => clamp01((r - from) / (way * SLANT));
        const a = from < 0 || from > Math.PI ? meet(from < 0 ? 0 : Math.PI) : 0, b = way > 0 ? meet(Math.PI) : meet(0);
        if (b - a > 0.08) line(some(8, (k) => { const q = mix(a, b, k); return spot(0.12 + q * (END - 0.12), from + way * SLANT * q); }));
      }
      line(some(12, (k) => spot(END, k * Math.PI)));
      return h;
    });
    all.open = (k) => halves.forEach((h, i) => {
      h.rotation.z = (i ? -1 : 1) * k * (Math.PI / 2);
      h.scale.set(mix(1, 0.1, k), mix(1, 0.42, k), 1);
    });
    return all;
  };
  // Where the outer front paw of a lying lion is, in the world.
  const LX = 0.55, LZ = 0.1, LT = -0.5, LS = 1.2;
  const paw = (side) => [LX + (side * 0.32 * Math.cos(LT) + 0.95 * Math.sin(LT)) * LS, LZ + (-side * 0.32 * Math.sin(LT) + 0.95 * Math.cos(LT)) * LS];
  const lying = (g) => lion(g, 'lie', LX, 0, LZ, LT, LS);
  return [
    // 1 Asleep under a tree
    (g) => {
      grove(g);
      const c = { lion: lying(g) }, z = zzz(g, 0.75, 2.2, 0.7, 1);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        c.lion.roar = at(t, 0.5, 0.7) * (1 - at(t, 2, 0.7));
        c.lion.look = 0.25 * c.lion.roar;
        c.lion.sleep = Math.max(0.6 * at(t, 0.4, 0.8), at(t, 2.6, 1.4));
        z(t, at(t, 4, 1));
      }) };
    },
    // 2 Right over his big paw
    (g) => {
      grove(g);
      const c = { lion: lying(g), mouse: mouse(g, -2.6, 0, 1.9, 1.7, 0.68) };
      const [px, pz] = paw(-1);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        // Hop, hop – and up on the paw. Oh!
        const k = clamp01(t / 2.4), j = clamp01((t - 2.4) / 0.5), wake = at(t, 3, 0.5);
        const x = mix(-2.6, px - 0.65, k), z = mix(1.9, pz + 0.25, k);
        c.mouse.root.position.set(mix(x, px, j), hops(k, 5, 0.24) + mix(0, 0.29, j) + Math.sin(j * Math.PI) * 0.25, mix(z, pz, j));
        c.mouse.root.rotation.y = mix(1.7, 0.9, at(t, 3.4, 0.4));
        c.mouse.look = 0.4 * at(t, 3.6, 0.5);
        c.mouse.open = 0.9 * at(t, 3.6, 0.4);
        c.lion.sleep = 1 - wake;
        c.lion.face = -0.3 * at(t, 3.6, 0.6);
        c.lion.look = -0.22 * at(t, 3.6, 0.6);
        c.lion.roar = 0.6 * at(t, 4.4, 0.4) * (1 - at(t, 6.4, 0.5));
      }) };
    },
    // 3 "Please let me go." The lion laughs
    (g) => {
      grove(g);
      const c = { lion: lying(g), mouse: mouse(g, -1.35, 0, 1.55, 1.1, 0.78) };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const beg = 1 - at(t, 3.4, 0.6), n = t % 5.5, ha = at(t, 3.6, 0.5) * Math.max(at(n, 2.9, 0.4), 1 - at(n, 1.2, 0.4)); // laughing at t = 20
        c.mouse.reach = 0.35 + 0.25 * beg + Math.sin(t * 7) * 0.06 * beg;
        c.mouse.look = 0.35;
        c.lion.face = -0.25;
        c.lion.look = -0.12 + 0.35 * ha;
        c.lion.roar = ha * (0.65 + Math.sin(t * 13) * 0.35);
        c.lion.root.position.y = Math.abs(Math.sin(t * 6.5)) * 0.035 * ha;
      }) };
    },
    // 4 "Thank you, thank you!"
    (g) => {
      grove(g);
      // Her little home on the left.
      ball(g, '#6f9a49', 0.72, -2.15, -0.02, -0.15, 1.1, 0.95, 0.9);
      ball(g, '#4a3530', 0.27, -2.02, 0.2, 0.42, 0.9, 1.15, 0.35);
      const c = { lion: lying(g), mouse: mouse(g, 0, 0, 0, 0.6, 0.72) };
      const [px, pz] = paw(-1), love = heart(g, -1.7, 1.35, 0.8, 0.5);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01((t - 1.4) / 2.6), there = at(t, 4, 0.6);
        c.mouse.root.position.set(mix(px - 0.12, -1.75, k), hops(k, 6, 0.24), mix(pz + 0.42, 0.95, k));
        c.mouse.root.rotation.y = mix(mix(0.5, -1.3, at(t, 1, 0.4)), 0.9, there);
        c.mouse.reach = 0.8 * there * (0.85 + Math.sin(t * 6) * 0.15);
        c.lion.face = -0.35;
        c.lion.look = -0.05;
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 4.4, 0.6) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 1.35 + Math.sin(t * 1.5) * 0.06;
      }, (t) => {
        // The paw goes up to let her out, and waves.
        const up = at(t, 0.3, 0.7);
        c.lion.arms[0].rotation.x = -0.75 * up * (0.85 + Math.sin(t * 3) * 0.15 * at(t, 4, 0.6));
      }) };
    },
    // 5 Stuck in a net
    (g) => {
      forest(g);
      const c = { lion: lion(g, 'walk', -2, 0, 0.6, 1.2, 1.15) }, trap = net(g, 0.25, 0.5, 0.55, 1.2, 2.75, 1.95);
      trap.open(0);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 3), fall = clamp01((t - 3) / 0.8), stuck = at(t, 3.8, 0.5);
        c.lion.root.position.set(mix(-1.7, 0.25, k), 0, 0.5);
        c.lion.root.rotation.y = mix(1.3, 0.55, at(t, 2.5, 0.7));
        c.lion.step(t, 7, Math.min(1, (1 - k) * 8) + 0.25 * stuck);
        trap.position.y = 4.2 * (1 - fall * fall);
        trap.visible = fall > 0;
        trap.rotation.z = Math.sin(t * 5) * 0.025 * stuck;
        c.lion.look = 0.25 * at(t, 2.9, 0.4) * (1 - stuck);
        c.lion.face = Math.sin(t * 1.6) * 0.3 * stuck;
        c.lion.droop = 0.8 * stuck;
        c.lion.roar = 0.5 * at(t, 3.2, 0.3) * (1 - at(t, 5, 0.6));
      }) };
    },
    // 6 "Help!" The mouse comes running
    (g) => {
      forest(g);
      const c = { lion: lion(g, 'lie', 0.8, 0, 0, -0.45, 1.1), mouse: mouse(g, -2.6, 0, 1.6, 1.4, 0.72) };
      net(g, 0.8, 0, -0.45, 1.35, 2.05, 1.75);
      const call = [0, 1, 2].map(() => {
        const m = mesh(new T.TorusGeometry(0.3, 0.02, 8, 36, Math.PI * 0.6), new T.MeshBasicMaterial({ color: '#fff0c8', transparent: true }), 0, 0, 0, g);
        m.castShadow = m.receiveShadow = false;
        m.rotation.z = Math.PI * 0.7;
        return m;
      });
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = (t + 1.2) % 4, cry = at(n, 0.2, 0.3) * (1 - at(n, 1.9, 0.4));
        c.lion.roar = cry;
        c.lion.look = 0.3 * cry;
        c.lion.droop = 0.9;
        call.forEach((m, i) => {
          const a = clamp01((n - 0.3 - i * 0.4) / 1.2);
          m.position.set(-0.35 - a * 0.8, 1.65 + a * 0.25, 1.0);
          m.scale.setScalar(0.6 + a * 1.3);
          m.material.opacity = Math.sin(a * Math.PI) * 0.85;
        });
        const k = clamp01((t - 1.6) / 2.8), here = at(t, 4.4, 0.5);
        c.mouse.root.position.set(mix(-2.8, -1.25, k), hops(k, 7, 0.28), mix(1.1, 1.6, k));
        c.mouse.root.rotation.y = mix(1.5, 1.0, here);
        c.mouse.look = 0.3 * here;
        c.mouse.open = 0.6 * here;
      }) };
    },
    // 7 Nibble, nibble, nibble
    (g) => {
      forest(g);
      const X = 0.8, Z = 0, TURN = -0.45;
      const c = { lion: lion(g, 'lie', X, 0, Z, TURN, 1.1), mouse: mouse(g, -0.84, 0, 1.08, 1.75, 0.85) };
      net(g, X, Z, TURN, 1.35, 2.05, 1.75);
      const bits = Array.from({ length: 8 }, () => ball(g, '#ead2a0', 0.03, 0, 0, 0, 1.6, 0.8, 0.8));
      return { sky: 'day', view: () => ({ y: 3.2, z: 9, look: 1.1 }), ...play(c, (t) => {
        const n = t % 3, chew = 1 - at(n, 2.1, 0.3) + at(n, 2.8, 0.2);
        c.mouse.look = 0.12 + Math.sin(t * 15) * 0.07 * chew;
        c.mouse.reach = 0.42;
        c.mouse.root.position.y = Math.abs(Math.sin(t * 7.5)) * 0.02 * chew;
        bits.forEach((b, i) => {
          const a = (t * 0.9 + i / 8) % 1, way = i * 2.4;
          b.position.set(-0.43 + Math.cos(way) * a * 0.35, 0.65 + a * 0.4 - a * a * 0.95, 1.04 + Math.abs(Math.sin(way)) * a * 0.4);
          b.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * chew));
        });
        c.lion.face = -0.35;
        c.lion.look = -0.15;
        c.lion.droop = 0.8 * (1 - at(t, 2, 1.5));
      }) };
    },
    // 8 Free!
    (g) => {
      forest(g);
      const X = 0.45, Z = 0, TURN = -0.35;
      const c = { lion: lion(g, 'lie', X, 0, Z, TURN, 1.1), mouse: mouse(g, -1.05, 0, 1.75, 0.8, 0.8) };
      const rope = net(g, X, Z, TURN, 1.35, 2.05, 1.75), love = heart(g, -0.45, 2.0, 1.3, 0.55), spark = burst(g, 0.4, 1.7, 1.0, 1.2, '#ffe9a8');
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01((t - 0.9) / 1.3), free = at(t, 2.2, 0.6);
        rope.open(k * k * (3 - 2 * k));
        spark((t - 1.6) / 1.3);
        c.lion.look = 0.2 * at(t, 1.8, 0.5) * (1 - at(t, 4, 0.8)) - 0.12 * at(t, 4, 0.8);
        c.lion.face = -0.35 * at(t, 3.6, 0.8);
        c.lion.roar = 0.7 * free * (1 - at(t, 4, 0.6));
        c.mouse.root.position.y = Math.abs(Math.sin(t * 4)) * 0.16 * free;
        c.mouse.reach = 0.75 * free;
        c.mouse.root.rotation.y = mix(1.0, 0.7, free);
        love.scale.setScalar(Math.max(0.001, 0.55 * at(t, 4.4, 0.7) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.0 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
    // 9 Best friends under the stars
    (g) => {
      forest(g);
      for (let i = 0; i < 13; i++) ball(g, COL.path, 0.27, -2.75 + i * 0.46, 0.015, 0.95 + Math.sin(i * 0.9) * 0.12, 1.25, 0.14, 1.1);
      const c = { lion: lion(g, 'walk', -1.3, 0, 0.2, 1.05, 1.1), mouse: mouse(g, 0, 0, 1.4, 1.05, 0.75) }, flies = fireflies(g, 8);
      return { view: NEAR, ...play(c, (t, calm) => {
        const k = clamp01(t / 34), go = Math.min(1, k * 40, (1 - k) * 40), x = mix(-1.4, 0.75, k);
        c.lion.root.position.set(x, 0, 0.3);
        c.lion.step(t, 4.2, go);
        c.mouse.root.position.set(x + 0.65, hops(k, 38, 0.13), 1.5);
        c.lion.face = 0.45 * at(t, 1, 1);
        c.lion.look = -0.1 + 0.3 * at(t % 9, 6, 0.8) * (1 - at(t % 9, 8.2, 0.7));
        c.lion.roar = 0.3 * Math.max(0, Math.sin(t * 5)) * at(t % 9, 2, 0.4) * (1 - at(t % 9, 4.5, 0.4));
        c.mouse.look = 0.25;
        c.mouse.face = -0.5 * at(t, 1, 1);
        c.mouse.open = 0.25 + Math.sin(t * 1.7) * 0.2;
        flies(t, calm);
      }) };
    },
    // 10 Good night, Lion. Good night, Mouse
    (g) => {
      forest(g);
      const c = { lion: lion(g, 'lie', 0.35, 0, 0, -0.4, 1.25), mouse: mouse(g, -0.95, 0, 1.0, 0.35, 0.85) };
      const z = zzz(g, 0.7, 2.3, 0.7, 1), small = zzz(g, -0.85, 1.25, 1.2, 0.6);
      return { view: NEAR, ...play(c, (t) => {
        c.lion.face = -0.35 * (1 - at(t, 1.6, 1));
        c.lion.look = -0.1;
        c.lion.sleep = at(t, 2.6, 1.8);
        c.mouse.sleep = at(t, 1.2, 1.6);
        z(t, at(t, 4.4, 1));
        small(t, at(t, 2.8, 1));
      }) };
    },
  ];
});
