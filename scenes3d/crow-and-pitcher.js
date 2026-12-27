// 3D scenes for 〈烏鴉喝水〉: stone by stone the water comes up.
Art3D.add('crow-and-pitcher', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, heart, thought, water, sweat, rename, play, crow, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const DRY = '#c3a560';
  const NEAR = () => ({ y: 3.5, z: 10.3, look: 1.2 }); // small animals: come closer
  // Outline of the pitcher from the bottom up: [radius, height].
  const SIDE = [[0.32, 0], [0.42, 0.14], [0.46, 0.36], [0.4, 0.62], [0.32, 0.8], [0.33, 0.9], [0.4, 1.02]];
  const wide = (y) => {
    const i = Math.max(1, SIDE.findIndex((p) => p[1] >= y));
    const [r0, y0] = SIDE[i - 1], [r1, y1] = SIDE[i];
    return mix(r0, r1, smooth((y - y0) / (y1 - y0)));
  };
  // A glass pitcher: level = height of the water (0–0.95), stones(n) = how many lie at the bottom.
  const pitcher = (parent, x, z, size = 1) => {
    const g = group(parent, x, 0.02, z);
    g.scale.setScalar(size);
    const steps = 14, sides = 40;
    // See-through water, so the stones show. Its shape follows the pitcher up to the level.
    const wet = new T.CylinderGeometry(1, 1, 1, sides, steps, true);
    const blue = water();
    Object.assign(blue, { transparent: true, opacity: 0.6, depthWrite: false });
    const inside = mesh(wet, blue, 0, 0, 0, g);
    inside.castShadow = inside.receiveShadow = false;
    inside.renderOrder = 1;
    const top = ball(g, clay('#c4ecff', { roughness: 0.15, emissive: '#5fb0e0', emissiveIntensity: 0.35 }), 1, 0, 0, 0);
    top.castShadow = false;
    const pebbles = [[0.02, 0.14, 0.2], [0.21, 0.14, 0.08], [-0.2, 0.14, 0.09], [0.05, 0.14, -0.17], [-0.1, 0.32, 0.22], [0.16, 0.33, 0.18], [0.0, 0.34, -0.08], [0.02, 0.5, 0.18]]
      .map(([a, b, c], i) => ball(g, i % 2 ? '#7d7f9c' : COL.stone, 0.13, a, b, c, 1.1, 0.8, 1));
    const glass = clay('#dff1ff', { transparent: true, opacity: 0.3, roughness: 0.1, side: T.DoubleSide, depthWrite: false });
    const wall = mesh(new T.LatheGeometry(SIDE.map((p) => new T.Vector2(...p)), 56), glass, 0, 0, 0, g);
    wall.renderOrder = 2;
    const rim = mesh(new T.TorusGeometry(0.4, 0.028, 10, 48), '#eaf6ff', 0, 1.02, 0, g);
    rim.rotation.x = Math.PI / 2;
    mesh(new T.CylinderGeometry(0.33, 0.34, 0.06, 40), '#cfe4f2', 0, 0.02, 0, g);
    const ear = mesh(new T.TorusGeometry(0.21, 0.035, 10, 28), '#cfe4f2', 0.5, 0.62, 0, g);
    ear.scale.y = 1.25;
    g.fill = (level, stones = 0) => {
      const p = wet.attributes.position;
      for (let j = 0; j <= steps; j++) {
        const y = mix(level, 0.05, j / steps), r = wide(y) * 0.93; // rows run from the top down
        for (let i = 0; i <= sides; i++) {
          const a = (i / sides) * TAU;
          p.setXYZ(j * (sides + 1) + i, Math.sin(a) * r, y, Math.cos(a) * r);
        }
      }
      p.needsUpdate = true;
      const r = wide(level) * 0.93;
      top.position.y = level;
      top.scale.set(r, 0.012, r);
      pebbles.forEach((s, i) => {
        const k = clamp01(stones - i); // part of a stone = a smaller one
        s.visible = k > 0;
        s.scale.set(1.1, 0.8, 1).multiplyScalar(Math.max(0.001, k));
      });
    };
    g.fill(0.2);
    return g;
  };
  const pebble = (parent, x, y, z, size = 1) => ball(parent, COL.stone, 0.13 * size, x, y, z, 1.1, 0.8, 1);
  const heap = (g, x, z) => [[0, 0], [0.24, 0.08], [-0.2, 0.12], [0.06, 0.26], [-0.05, -0.2]].forEach(([a, b]) => pebble(g, x + a, 0.1, z + b));
  const fence = (g) => {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (1.18 + i * 0.08), x = Math.cos(a) * 2.95, z = Math.sin(a) * 2.95;
      limb(g, '#e9dcc6', 0.075, [x, 0, z], [x, 0.72, z]);
      if (!i) continue;
      const b = Math.PI * (1.18 + (i - 1) * 0.08);
      for (const y of [0.28, 0.55]) limb(g, '#d8c8ae', 0.04, [x, y, z], [Math.cos(b) * 2.95, y, Math.sin(b) * 2.95]);
    }
  };
  const garden = (g) => {
    island(g, flat, DRY);
    fence(g);
    meadow(g, flat, [['p', 2.75, -0.9, 0.95], ['p', -2.9, -0.4, 0.85], ['f', -2.5, 1.5, 1.4], ['f', 2.5, 1.5, 1.4], ['f', -1.6, -1.6, 1.5], ['f', 1.5, -1.8, 1.5], ['g', 2.9, 0.4], ['g', -0.9, 2.6], ['g', 1.2, 2.7]]);
  };
  // The place by the pitcher: a flat rock the crow stands on, facing right.
  const POT = [0.62, 0.75], ROCK = [-0.42, 0.56, 0.75];
  const rock = (g) => {
    ball(g, '#a39a94', 0.44, ROCK[0] - 0.05, 0.2, ROCK[2], 1.05, 0.85, 1);
    ball(g, '#b3aaa2', 0.36, ROCK[0] - 0.03, 0.46, ROCK[2], 1.05, 0.3, 1);
  };
  const splash = (parent) => {
    const drops = [0, 1, 2, 3, 4].map(() => ball(parent, water(), 0.045, 0, 0, 0));
    return (k, y) => drops.forEach((d, i) => {
      const a = (i / 5) * TAU + 0.4;
      d.position.set(Math.cos(a) * k * 0.4, y + Math.sin(k * Math.PI) * 0.45, Math.sin(a) * k * 0.4);
      d.scale.setScalar(k > 0 && k < 1 ? Math.sin(k * Math.PI) : 0.001);
    });
  };
  // Where the stone in the beak is right now, so that the falling one starts exactly there.
  const beakSpot = (g, held) => {
    const spot = new T.Vector3(ROCK[0] + 0.5, 1.25, ROCK[2]);
    return { spot, track: () => { if (held.visible) g.worldToLocal(held.getWorldPosition(spot)); } };
  };
  const toss = (stone, from, f, level) => {
    stone.visible = f > 0 && f < 1;
    stone.position.set(mix(from.x, POT[0], f), mix(from.y, level, f * f) + Math.sin(f * Math.PI) * 0.22, mix(from.z, POT[1], f));
  };
  const LEVEL = (n) => 0.24 + n * 0.085;
  return [
    // 1 The ponds are dry and the crow is thirsty
    (g) => {
      island(g, flat, DRY);
      meadow(g, flat, [['s', -2.4, -1.2, 1.6], ['s', 2.5, -0.9, 1.3], ['s', 2.2, 1.5, 1.1], ['g', -2.6, 0.9], ['g', -1.4, -2.2]]);
      // Two bare trees.
      for (const [x, z, s] of [[-1.8, -1.7, 1], [2.0, -1.8, 0.8]]) {
        const tree = group(g, x, 0, z);
        tree.scale.setScalar(s);
        limb(tree, '#8a6a52', 0.13, [0, 0, 0], [0.05, 1.5, 0]);
        for (const [a, b, c, d] of [[0.04, 1.0, 0.6, 1.75], [0.02, 1.25, -0.55, 1.95], [0.05, 1.5, 0.2, 2.3], [0.35, 1.4, 0.75, 1.45]]) limb(tree, '#8a6a52', 0.055, [a, b, 0], [c, d, 0.05]);
      }
      // The dry pond: a hollow of cracked mud.
      ball(g, '#a98a5a', 1, 0.75, 0.04, 0.9, 1.5, 0.05, 1.05);
      ball(g, '#8a6b45', 1, 0.75, 0.06, 0.9, 1.3, 0.05, 0.88);
      for (const [a, b, c, d] of [[-0.3, 0.8, 0.4, 1.0], [0.4, 1.0, 0.8, 0.6], [0.4, 1.0, 0.7, 1.5], [0.8, 0.6, 1.5, 0.75], [0.8, 0.6, 0.6, 0.2], [0.7, 1.5, 1.3, 1.3]]) limb(g, '#5f4a33', 0.018, [a, 0.105, b], [c, 0.105, d]);
      const c = { crow: crow(g, -1.0, 0, 1.2, 0.45, 1.25) };
      const brow = group(c.crow.head); // the drops keep closer to her small head
      brow.scale.setScalar(0.62);
      const hot = sweat({ head: brow }, 0.3, 0.15);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        c.crow.droop = 0.75;
        c.crow.sing = 0.35 + Math.sin(t * 5) * 0.12; // panting
        c.crow.look = -0.1;
        c.crow.face = 0.1 + Math.sin(t * 0.7) * 0.25;
        hot(t, 0.9);
      }) };
    },
    // 2 He flies and flies, and sees a pitcher in a garden
    (g) => {
      garden(g);
      pitcher(g, 0.75, 0.9, 1.05).fill(0.2);
      const c = { crow: crow(g, -3, 3, 0, 1.2, 1.1) };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        // Once round the garden, then down beside the pitcher.
        const k = clamp01(t / 6.5), a = mix(-2.6, 2.75, smooth(k)), low = at(t, 4.4, 2.2);
        c.crow.root.position.set(mix(Math.sin(a) * 2.3, -0.75, low), mix(2.6 + Math.sin(t * 1.5) * 0.15, 0, low), mix(Math.cos(a) * 1.5, 1.0, low));
        c.crow.root.rotation.y = mix(a + Math.PI / 2, 1.0, at(t, 4.6, 1.8));
        c.crow.fly = 1 - at(t, 6.2, 0.5);
        c.crow.look = -0.15 * low;
        c.crow.proud = 0.5 * at(t, 7, 1);
        c.crow.sing = Math.max(0, Math.sin((t - 7) * 3)) * at(t, 7, 0.3) * (1 - at(t, 8.6, 0.4)) * 0.7;
      }) };
    },
    // 3 His beak is too short
    (g) => {
      garden(g);
      rock(g);
      pitcher(g, ...POT).fill(0.2);
      const c = { crow: crow(g, ...ROCK, Math.PI / 2, 1) };
      let dip = 0;
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const a = t % 6; // t = 20: beak in the pitcher
        dip = at(a, 0.6, 0.8) * (1 - at(a, 3.6, 0.8));
        c.crow.root.position.x = ROCK[0] + 0.08 * dip;
        c.crow.look = -0.5 * dip;
        c.crow.droop = 0.6 * at(a, 4.2, 0.5) * (1 - at(a, 5.4, 0.5));
        c.crow.face = -0.55 * c.crow.droop;
      }, (t) => {
        c.crow.body.rotation.x += dip * (0.62 + Math.sin(t * 7) * 0.04);
      }) };
    },
    // 4 Too heavy to push over; he sits down to think
    (g) => {
      garden(g);
      const pot = pitcher(g, ...POT);
      pot.fill(0.2);
      const c = { crow: crow(g, -0.92, 0, 0.75, Math.PI / 2, 1.05) };
      const idea = thought(g, -0.9, 2.75, 0.4, 0.62, [-0.95, 1.5, 0.8]);
      const drop = ball(idea, water(), 0.3, 0, -0.1, 0.25, 1, 1.05, 0.5);
      const tip = mesh(new T.CylinderGeometry(0.01, 0.24, 0.42, 24), water(), 0, 0.28, 0.25, idea);
      tip.scale.z = 0.5;
      drop.castShadow = tip.castShadow = false;
      let push = 0;
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        push = at(t, 0.5, 0.4) * (1 - at(t, 3.4, 0.5));
        const away = at(t, 3.6, 1);
        c.crow.root.position.x = mix(-0.92, -1.1, away) + push * (0.12 + Math.sin(t * 9) * 0.03);
        c.crow.root.position.z = mix(0.75, 1.05, away);
        c.crow.root.rotation.y = mix(Math.PI / 2, 0.45, away);
        c.crow.look = 0.3 * at(t, 5, 0.8);
        c.crow.face = 0.2 * at(t, 5, 0.8);
        pot.rotation.z = -push * (0.025 + Math.sin(t * 9) * 0.015);
        idea.show(t, at(t, 5.2, 1.4));
      }, (t) => {
        c.crow.body.rotation.x += push * 0.4;
        c.crow.body.scale.y *= 1 - 0.1 * at(t, 4.4, 0.6); // sitting down
      }) };
    },
    // 5 Plop! One stone after another
    (g) => {
      garden(g);
      rock(g);
      const HEAP = [-1.75, 1.45];
      heap(g, ...HEAP);
      const pot = pitcher(g, ...POT);
      const c = { crow: crow(g, HEAP[0], 0, HEAP[1], Math.PI / 2, 1) };
      const held = pebble(c.crow.hold, 0, -0.04, -0.03, 0.8), fall = pebble(g, 0, 0, 0, 0.8), wet = splash(pot), beak = beakSpot(g, held);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = Math.min(5, Math.floor(t / 3.4)), a = n < 5 ? t - n * 3.4 : 9; // five trips
        const there = at(a, 0.6, 1), back = n < 4 ? at(a, 2.4, 1) : 0, k = there * (1 - back);
        const x = mix(HEAP[0] + 0.05, ROCK[0], k), up = Math.sin(k * Math.PI) * 0.5;
        c.crow.root.position.set(x, mix(0, ROCK[1], k) + up, mix(HEAP[1] - 0.45, ROCK[2], k));
        c.crow.root.rotation.y = mix(0.3, Math.PI / 2, k);
        c.crow.fly = smooth(Math.min(k, 1 - k) * 9);
        const peck = n < 5 ? (1 - at(a, 0.3, 0.3)) * at(a, 0, 0.12) : 0;
        c.crow.look = -0.8 * peck - 0.35 * at(a, 1.6, 0.2) * (1 - at(a, 2.2, 0.3)) * (n < 5 ? 1 : 0);
        c.crow.proud = 0.8 * at(t, 17, 0.7);
        c.crow.face = -0.5 * k; // a little towards us
        held.visible = n < 5 && a > 0.2 && a < 1.8;
        const f = clamp01((a - 1.8) / 0.4), level = LEVEL(n);
        toss(fall, beak.spot, n < 5 ? f : 0, level);
        const in1 = n < 5 ? at(a, 2.15, 0.5) : 0;
        pot.fill(LEVEL(n + in1), n + (n < 5 && f >= 1 ? 1 : 0));
        wet(n < 5 ? clamp01((a - 2.15) / 0.7) : 0, level);
      }, beak.track) };
    },
    // 6 The water is at the top; the crow drinks and drinks
    (g) => {
      garden(g);
      rock(g);
      const pot = pitcher(g, ...POT);
      const c = { crow: crow(g, ...ROCK, Math.PI / 2, 1) };
      const held = pebble(c.crow.hold, 0, -0.04, -0.03, 0.8), last = pebble(g, 0, 0, 0, 0.8), wet = splash(pot), beak = beakSpot(g, held);
      const joy = [0, 1].map(() => heart(g, 0, 0, 0, 0.4));
      let dip = 0;
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const f = clamp01((t - 0.6) / 0.45), full = at(t, 1.05, 0.7), a = (t + 1.2) % 4; // t = 20: drinking
        held.visible = t < 0.6;
        toss(last, beak.spot, f, 0.8);
        wet(clamp01((t - 1.05) / 0.7), 0.85);
        pot.fill(mix(0.8, 0.93, full), t < 1.05 ? 7 : 8);
        dip = at(t, 2.4, 0.4) * at(a, 0.2, 0.5) * (1 - at(a, 2.6, 0.5));
        c.crow.look = mix(0.35 * at(t, 2.2, 0.4), -0.5, dip); // head up to swallow
        c.crow.proud = 0.4 * (1 - dip) * at(t, 3, 1);
        c.crow.face = -0.5 * (1 - dip);
        joy.forEach((h, i) => {
          const b = (t * 0.25 + i / 2) % 1;
          h.position.set(-0.55 + i * 0.35 - b * 0.2, 1.85 + b * 0.9, 0.85);
          h.scale.setScalar(Math.max(0.001, Math.sin(b * Math.PI) * 0.38 * at(t, 4, 1)));
        });
      }, (t) => {
        beak.track();
        c.crow.body.rotation.x += dip * (0.36 + Math.sin(t * 8) * 0.03);
      }) };
    },
    // 7 Stop, think, and try a little at a time: he shows a young crow how it is done
    (g) => {
      garden(g);
      rock(g);
      heap(g, -1.75, 1.35);
      const pot = pitcher(g, ...POT);
      const c = { crow: crow(g, 2.0, 0, 1.15, -0.7, 1.05), young: rename(crow(g, ROCK[0], ROCK[1], ROCK[2], Math.PI / 2, 0.78), 'young') };
      const held = pebble(c.young.hold, 0, -0.04, -0.03, 0.85), fall = pebble(g, 0, 0, 0, 0.7), wet = splash(pot), beak = beakSpot(g, held), love = heart(g, 1.95, 2.1, 1.1, 0.4);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const a = t % 6.5, f = clamp01((a - 1.6) / 0.45), up = at(a, 2.05, 0.5) * (1 - at(a, 5.4, 0.9)); // the level sinks back unseen while they look at each other
        held.visible = a < 1.6 || a > 5.8;
        held.scale.set(1.1, 0.8, 1).multiplyScalar(a > 5.8 ? Math.max(0.001, at(a, 5.8, 0.5)) : 1);
        toss(fall, beak.spot, f, 0.62);
        pot.fill(0.62 + up * 0.09, 5 + (f >= 1 ? 1 - at(a, 5.4, 0.9) : 0));
        wet(clamp01((a - 2.05) / 0.7), 0.68);
        c.young.look = -0.4 * at(a, 1.1, 0.4) * (1 - at(a, 2.4, 0.4));
        const glad = at(a, 2.7, 0.4) * (1 - at(a, 4.8, 0.6));
        c.young.proud = glad;
        c.young.face = 0.4 * glad;
        c.crow.proud = 0.35 + 0.5 * glad;
        c.crow.sing = glad * Math.max(0, Math.sin(a * 7)) * 0.7;
        love.position.y = 2.15 + glad * 0.2;
        love.scale.setScalar(Math.max(0.001, glad * 0.42));
      }, beak.track) };
    },
  ];
});
