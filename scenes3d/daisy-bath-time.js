// 3D scenes for 〈黛西鴨的洗澡時間〉: from the mud into the pond, and to bed clean and warm.
Art3D.add('daisy-bath-time', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, zzz, water, rename, play, duck, frog, moonKid, fireflies, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const MUD = '#684a38', LEVEL = 0.07; // how high the water stands
  // Grass that is flat around a pond at px, pz, half as wide as rx and rz.
  const shore = (px, pz, rx, rz) => (x, z) => flat(x, z) * smooth((Math.hypot((x - px) / rx, (z - pz) / rz) - 1) / 0.4);
  const pond = (g, px, pz, rx, rz) => {
    const p = group(g, px, 0, pz);
    const edge = mesh(new T.TorusGeometry(1, 0.05, 12, 64), '#b79a6a', 0, 0.03, 0, p);
    edge.rotation.x = Math.PI / 2;
    edge.scale.set(rx, rz, 1.2);
    const top = mesh(new T.CylinderGeometry(1, 1, 0.1, 64), clay('#4f9fcf', { roughness: 0.25, emissive: '#1f5f96', emissiveIntensity: 0.35 }), 0, LEVEL - 0.05, 0, p);
    top.scale.set(rx, 1, rz);
    top.castShadow = false;
    // Reeds and round stones at the back.
    for (const a of [3.6, 3.85, 4.1, 5.5, 5.75]) {
      const x = Math.cos(a) * rx * 1.08, z = Math.sin(a) * rz * 1.08, h = 0.75 + (a % 0.4);
      limb(p, '#5f9a56', 0.025, [x, 0, z], [x + 0.04, h, z]);
      limb(p, '#8a5a3c', 0.055, [x + 0.04, h, z], [x + 0.05, h + 0.2, z]);
    }
    for (const a of [2.7, 0.35, 4.7]) ball(p, COL.stone, 0.17, Math.cos(a) * rx * 1.07, 0.06, Math.sin(a) * rz * 1.07, 1.2, 0.7, 1);
    return p;
  };
  // Rings running outwards on the water around x, z. draw(t, k): k = 0 still water.
  const ripples = (g, x, z, size = 1) => {
    const all = [0, 1, 2].map(() => {
      const m = mesh(new T.TorusGeometry(1, 0.018, 8, 48), new T.MeshBasicMaterial({ color: '#e8f6ff', transparent: true }), x, LEVEL + 0.012, z, g);
      m.rotation.x = Math.PI / 2;
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    return (t, k) => all.forEach((m, i) => {
      const a = (t * 0.32 + i / 3) % 1;
      m.scale.set((0.45 + a * 0.75) * size, (0.38 + a * 0.55) * size, 1);
      m.material.opacity = Math.sin(a * Math.PI) * 0.7 * k;
    });
  };
  // Drops thrown up from x, y, z. draw(k): 0 start … 1 fallen; hidden otherwise.
  const splash = (g, x, y, z, n, material, reach = 1, high = 1.1) => {
    const all = Array.from({ length: n }, (_, i) => ball(g, material, 0.045 + (i % 3) * 0.012, 0, 0, 0, 1, 1.25, 1));
    all.forEach((d) => (d.castShadow = false));
    return (k) => all.forEach((d, i) => {
      const a = (i / n) * TAU + 0.3, r = (0.3 + clamp01(k) * (0.5 + (i % 4) * 0.16)) * reach;
      d.position.set(x + Math.cos(a) * r, y + 4 * k * (1 - k) * high * (0.6 + (i % 3) * 0.2), z + Math.sin(a) * r * 0.8);
      d.scale.setScalar(k > 0 && k < 1 ? Math.min(1, k * 8, (1 - k) * 6) : 0.001);
    });
  };
  // Soap bubbles going up. draw(t, k)
  const bubbles = (g, x, z, n) => {
    const skin = clay('#dff4ff', { transparent: true, opacity: 0.38, roughness: 0.1, emissive: '#9fd8ff', emissiveIntensity: 0.25 });
    const all = Array.from({ length: n }, (_, i) => {
      const b = group(g);
      ball(b, skin, 1, 0, 0, 0).castShadow = false;
      ball(b, new T.MeshBasicMaterial({ color: '#ffffff' }), 0.16, -0.38, 0.45, 0.7, 1.2, 0.9, 0.5).castShadow = false;
      b.r = 0.07 + (i % 4) * 0.035;
      return b;
    });
    return (t, k) => all.forEach((b, i) => {
      const a = (t * 0.13 + i * 0.381) % 1, way = i * 2.4;
      b.position.set(x + Math.cos(way) * (0.55 + a * 0.75) + Math.sin(t + i) * 0.08, LEVEL + 0.05 + a * 2.5, z + Math.sin(way) * (0.45 + a * 0.2));
      b.scale.setScalar(Math.max(0.001, b.r * Math.min(1, a * 6, (1 - a) * 10) * k));
    });
  };
  // Spots of mud on her body; draw(k): 1 dirty … 0 clean.
  const muddy = (d) => {
    const n = new T.Vector3(), up = new T.Vector3(0, 0, 1);
    const put = (parent, c, r, [a, h, s]) => {
      const flatten = Math.sqrt(1 - h * h), e = [Math.sin(a) * flatten, h, Math.cos(a) * flatten];
      const m = ball(parent, MUD, s, c[0] + e[0] * r[0], c[1] + e[1] * r[1], c[2] + e[2] * r[2]);
      m.quaternion.setFromUnitVectors(up, n.set(e[0] / r[0], e[1] / r[1], e[2] / r[2]).normalize());
      m.castShadow = false;
      return m;
    };
    const all = [
      ...[[0.45, 0.35, 0.09], [-0.75, 0.1, 0.11], [0.95, 0.55, 0.08], [-0.25, -0.15, 0.08], [1.5, 0.75, 0.1], [-1.5, 0.75, 0.1]].map((p) => put(d.body, [0, 0.5, 0], [0.405, 0.37, 0.52], p)),
      ...[[-0.75, 0.55, 0.065], [0.95, 0.35, 0.05], [0.3, 0.8, 0.055]].map((p) => put(d.head, [0, 0, 0], [0.306, 0.288, 0.294], p)),
    ];
    const size = all.map((m) => m.scale.x);
    return (k) => all.forEach((m, i) => {
      const s = Math.max(0.001, clamp01(k * all.length - i) * size[i]);
      m.scale.set(s, s, s * 0.22);
    });
  };
  const POND = [0.35, 0.65, 2.25, 1.5];
  const trees = [['p', -2.9, -0.6, 0.95], ['p', -2.0, -2.0, 1.15], ['p', -0.5, -2.7, 1.1], ['p', 1.2, -2.7, 1.2], ['p', 2.6, -1.6, 1.0]];
  const lake = (g) => {
    const land = shore(...POND);
    island(g, land);
    meadow(g, land, [...trees, ['f', -2.5, 1.4, 1.3], ['f', -1.6, 2.7, 1.2], ['g', 0.4, 2.8], ['g', 1.7, 2.5], ['m', -2.7, 0.5, 0.9]]);
    return pond(g, ...POND);
  };
  const swim = (d, t, x, z) => {
    d.root.position.set(x, LEVEL - 0.3 + Math.sin(t * 1.6) * 0.03, z);
    d.root.rotation.z = Math.sin(t * 1.3) * 0.04;
  };
  const moonUp = (g) => {
    return moonKid(g, 1.75, 3.25, -2.3, 0.62);
  };
  return [
    // 1 A whole day in the mud
    (g) => {
      const land = shore(0, 1.0, 1.7, 1.1);
      island(g, land);
      meadow(g, land, [...trees, ['f', -2.5, 1.2, 1.3], ['f', 2.5, 1.3, 1.3], ['f', 2.0, -0.6, 1.2], ['g', -1.2, 2.7], ['g', 1.3, 2.7], ['m', -2.2, 0.1, 1]]);
      ball(g, clay(MUD, { roughness: 0.35 }), 1, 0, 0.02, 1.0, 1.6, 0.06, 1.0);
      ball(g, clay(MUD, { roughness: 0.35 }), 0.45, 1.35, 0.02, 1.7, 1.2, 0.1, 0.8);
      const c = { duck: duck(g, 0, 0.04, 1.0, 0.25, 1.5) };
      const dirt = muddy(c.duck), drops = splash(g, 0, 0.1, 1.0, 14, clay(MUD), 1.1, 0.9);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        dirt(1);
        // Jump, splat, and again.
        const a = t % 2.6, up = clamp01(a / 0.7);
        c.duck.root.position.y = 0.04 + Math.sin(up * Math.PI) * 0.6;
        c.duck.open = Math.sin(up * Math.PI) * 0.9 + 0.12 + Math.sin(t * 9) * 0.08;
        c.duck.root.rotation.y = 0.25 + Math.sin(t * 0.5) * 0.35;
        c.duck.jaw.rotation.x = 0.3;
        c.duck.look = 0.1;
        drops((a - 0.68) / 0.85);
      }) };
    },
    // 2 Splash!
    (g) => {
      lake(g);
      const c = { duck: duck(g, -2.6, 0, 1.6, 1.3, 1.35) };
      const dirt = muddy(c.duck), rings = ripples(g, 0.35, 0.95, 1.25), drops = splash(g, 0.35, LEVEL, 0.95, 18, water(), 1.35, 1.7);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        dirt(1);
        const walk = clamp01((t - 0.2) / 2.2), jump = clamp01((t - 2.8) / 0.9), swimming = jump >= 1;
        const x = mix(mix(-2.55, -1.65, walk), 0.35, jump), z = mix(mix(1.75, 1.35, walk), 0.95, jump);
        if (swimming) swim(c.duck, t - 3.7, x, z);
        else {
          c.duck.step(t, 8, Math.min(1, walk * 8, (1 - walk) * 8));
          c.duck.root.position.set(x, mix(0.05, LEVEL - 0.3, jump) + Math.sin(jump * Math.PI) * 1.1, z);
        }
        c.duck.root.rotation.y = mix(1.3, 0.35, at(t, 3.0, 0.8));
        c.duck.open = Math.sin(jump * Math.PI) * 1.1 + 0.25 * at(t, 4.2, 0.5) * (1 + Math.sin(t * 6));
        c.duck.jaw.rotation.x = 0.3 * at(t, 3, 0.3);
        drops((t - 3.6) / 1.2);
        rings(t, at(t, 3.7, 0.4));
      }) };
    },
    // 3 Bubbles, wings and tail
    (g) => {
      lake(g);
      const c = { duck: duck(g, 0.3, 0, 0.95, 0.2, 1.5) };
      const dirt = muddy(c.duck), rings = ripples(g, 0.3, 0.95, 1.25), foam = bubbles(g, 0.3, 0.95, 18), drops = splash(g, 0.3, LEVEL, 0.95, 14, water(), 1.35, 1.1);
      const suds = [[-0.3, 0.66, 0.2], [0.33, 0.62, 0.1], [0.05, 0.8, -0.3], [-0.22, 0.75, -0.25], [0.25, 0.8, -0.2]].map(([x, y, z], i) => ball(c.duck.body, '#ffffff', 0.1 + (i % 2) * 0.03, x, y, z));
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        swim(c.duck, t, 0.3, 0.95);
        dirt(1 - at(t, 1.5, 7)); // spot by spot
        const a = t % 7; // first the wings, then she turns to her tail
        const tail = at(a, 3.4, 0.6) * (1 - at(a, 6.2, 0.6));
        c.duck.open = (0.55 + Math.sin(t * 8) * 0.45) * (1 - tail);
        c.duck.root.rotation.y = 0.2 + tail * 1.9; // her back to us, looking round at her tail
        c.duck.face = tail * -1.25;
        c.duck.look = -0.15 * tail;
        suds.forEach((s, i) => s.scale.setScalar(Math.max(0.001, at(t, 1 + i * 0.3, 0.6) * (1 + Math.sin(t * 3 + i) * 0.1))));
        foam(t, at(t, 0.5, 1));
        rings(t, 1);
        drops((t % 2.4) / 1.1);
      }) };
    },
    // 4 "Good night, Daisy." "Good night, frogs."
    (g) => {
      lake(g);
      const c = { duck: duck(g, -0.6, 0, 0.85, 0.75, 1.3), moonKid: moonUp(g) };
      // The leaf floats on the pond with both frogs on it.
      const pad = group(g, 1.35, LEVEL + 0.03, 0.95);
      ball(pad, '#4f9a5a', 0.85, 0, 0, 0, 1.05, 0.05, 0.68);
      for (const a of [0.4, 1.5, 2.6, 3.7, 4.8, 5.8]) limb(pad, '#7fc07a', 0.012, [0, 0.045, 0], [Math.cos(a) * 0.72, 0.03, Math.sin(a) * 0.45]);
      c.frog = frog(pad, -0.36, 0.04, 0.04, -0.55, 0.95);
      c.friend = rename(frog(pad, 0.38, 0.04, -0.02, -0.7, 0.85), 'friend');
      const rings = ripples(g, -0.6, 0.85, 1.05), flies = fireflies(g, 7);
      return { noMoon: true, view: NEAR, ...play(c, (t, calm) => {
        swim(c.duck, t, -0.6, 0.85);
        pad.position.y = LEVEL + 0.03 + Math.sin(t * 1.2) * 0.02;
        const a = t % 8.5; // at t = 20 they are all waving
        const hi = at(a, 0.8, 0.5) * (1 - at(a, 3.4, 0.6)), back = at(a, 2.4, 0.5) * (1 - at(a, 5.4, 0.8));
        c.frog.reach = hi * (0.8 + Math.sin(t * 7) * 0.2);
        c.friend.reach = hi * (0.8 + Math.cos(t * 7) * 0.2);
        c.frog.look = c.friend.look = 0.15;
        c.duck.open = back * (0.7 + Math.sin(t * 7) * 0.3);
        c.duck.jaw.rotation.x = 0.3 * back * (0.5 + 0.5 * Math.sin(t * 5));
        c.duck.look = 0.08;
        c.moonKid.warm = 0.6;
        c.moonKid.look = -0.2;
        c.moonKid.face = -0.25;
        rings(t, 0.7);
        flies(t, calm);
      }) };
    },
    // 5 Drip, drip, drip! And a soft towel
    (g) => {
      const land = shore(1.9, 0.0, 1.25, 1.0);
      island(g, land);
      meadow(g, land, [...trees, ['f', -2.6, 1.3, 1.3], ['f', 1.9, 2.2, 1.2], ['g', -0.9, 2.8], ['g', 0.9, 2.8]]);
      pond(g, 1.9, 0.0, 1.2, 0.95);
      const c = { duck: duck(g, 0, 0, 1.2, 0.1, 1.5) };
      // The towel waits on a stump …
      mesh(new T.CylinderGeometry(0.42, 0.48, 0.45, 28), COL.trunk, -1.75, 0.22, 0.95, g);
      const pile = group(g, -1.75, 0.45, 0.95);
      for (let i = 0; i < 3; i++) slab(pile, i % 2 ? COL.cream : '#e0556a', 0.72 - i * 0.03, 0.11, 0.5, 0, 0.07 + i * 0.11, 0, 0.05);
      // … and then lies round her back and wings.
      const wrap = group(c.duck.body, 0, 0.5, -0.02);
      const cloth = (from, size, color, r) => {
        const m = mesh(new T.SphereGeometry(r, 40, 20, Math.PI / 2 + 0.6, TAU - 1.2, from, size), clay(color, { side: T.DoubleSide, roughness: 1 }), 0, 0, 0, wrap);
        m.scale.set(1.12, 0.96, 1.2);
        return m;
      };
      cloth(0.62, 1.5, '#e0556a', 0.47);
      cloth(1.75, 0.13, COL.cream, 0.478);
      cloth(1.98, 0.08, COL.cream, 0.478);
      const drops = splash(g, 0, 0.75, 1.2, 20, water(), 1.6, 0.6), fall = [0, 1, 2, 3, 4].map(() => ball(g, water(), 0.045, 0, 0, 0, 0.8, 1.3, 0.8));
      return { view: NEAR, ...play(c, (t) => {
        const out = clamp01(t / 1.4), shake = at(t, 1.7, 0.3) * (1 - at(t, 4.1, 0.3)), dry = at(t, 5, 0.7);
        c.duck.root.position.set(mix(1.3, 0, out), Math.abs(Math.sin(out * Math.PI * 2)) * 0.18, mix(0.4, 1.2, out));
        c.duck.step(t, 9, Math.min(1, (1 - out) * 6));
        c.duck.root.rotation.y = mix(-0.9, 0.1, out) + Math.sin(t * 26) * 0.16 * shake;
        c.duck.open = shake * (0.7 + Math.sin(t * 20) * 0.3);
        c.duck.sleep = 0.85 * Math.max(shake, dry * (0.5 + 0.5 * Math.sin(t * 0.9)));
        drops(t > 1.8 && t < 4.05 ? ((t - 1.8) / 0.75) % 1 : 0); // three whole showers
        fall.forEach((d, i) => {
          const a = (t * 0.9 + i / 5) % 1;
          d.position.set(Math.sin(i * 2.4) * 0.55, 0.75 - a * a * 0.72, 1.2 + Math.cos(i * 2.4) * 0.45);
          d.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * at(t, 1.2, 0.3) * (1 - dry)));
        });
        pile.scale.setScalar(Math.max(0.001, 1 - at(t, 4.7, 0.4)));
        wrap.scale.setScalar(Math.max(0.001, dry));
        wrap.rotation.y = Math.sin(t * 5) * 0.14 * dry; // rub, rub
        c.duck.root.rotation.z += Math.sin(t * 5 + 1) * 0.03 * dry;
      }) };
    },
    // 6 Clean and warm, with her head under her wing
    (g) => {
      island(g, flat);
      meadow(g, flat, [...trees, ['f', -2.4, 1.2, 1.4], ['f', -1.7, 2.2, 1.3], ['f', 2.3, 1.3, 1.4], ['f', 1.6, 2.3, 1.3], ['g', -0.7, 2.8], ['g', 0.6, 2.8], ['m', 2.6, 0.2, 1]]);
      // A nest of soft grass.
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * TAU;
        const b = limb(g, i % 2 ? '#c9b46a' : '#a9a457', 0.05, [Math.cos(a) * 0.95, 0.12 + (i % 3) * 0.05, 1.0 + Math.sin(a) * 0.8], [Math.cos(a + 0.5) * 1.02, 0.15 + ((i + 1) % 3) * 0.05, 1.0 + Math.sin(a + 0.5) * 0.86]);
        b.scale.x = 1.3;
      }
      const c = { duck: duck(g, 0, -0.24, 1.0, -0.75, 1.6), moonKid: moonUp(g) };
      const z = zzz(g, 0.45, 2.0, 1.2, 0.95), flies = fireflies(g, 8);
      glow(g, '#ffd98a', 3.4, 0.16).position.set(0, 0.8, 0.6);
      return { noMoon: true, view: NEAR, ...play(c, (t, calm) => {
        c.duck.sleep = at(t, 1, 1.2);
        c.duck.tuck = at(t, 2.2, 1.6);
        c.moonKid.warm = 0.5;
        c.moonKid.sleep = at(t, 5, 2);
        c.moonKid.face = -0.25;
        z(t, at(t, 4, 1));
        flies(t, calm);
      }) };
    },
  ];
});
