// 3D scenes for 〈貪心的狗〉: a dog on a bridge, a bone, and another dog in the water.
Art3D.add('dog-and-reflection', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, sign, water, tear, thought, burst, rename, play, prowler, cottage, ripples, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850';
  const HIGH = () => ({ y: 5.8, z: 10.1, look: 0.3 }); // from above, to look into the water
  const bone = (parent, size = 1) => {
    const b = group(parent), skin = clay('#fff8ea', { emissive: '#8a7a5a', emissiveIntensity: 0.25 });
    b.scale.setScalar(size);
    limb(b, skin, 0.065, [-0.28, 0, 0], [0.28, 0, 0]);
    for (const s of [-1, 1]) for (const u of [-1, 1]) ball(b, skin, 0.1, s * 0.33, u * 0.075, 0);
    return b;
  };
  // Where a bone sits in the dog's mouth: put a bone in it, or ask it where the mouth is.
  const mouth = (dog) => group(dog.head, 0, -0.25, 0.47);

  // The river runs towards us, |x| < W, water at height L. It is deep, so that there is room for the reflection.
  const W = 1.5, L = -0.05, SQUASH = 0.85;
  const depth = (x, z) => {
    const r = Math.hypot(x, z), bowl = 1.6 - 0.24 * r + (r > 1.9 ? -0.3 * (r - 1.9) : 0);
    return r > 3.15 ? 0.14 : Math.max(0.14, Math.min(0.9 * (3.05 - z) + 0.25, bowl * 0.93));
  };
  const land = (x, z) => (Math.abs(x) < W ? -depth(x, z) : flat(x, z) * 0.4 * smooth((Math.abs(x) - W - 0.1) / 0.6));
  // A sheet over the river; y(x, z) is its height.
  const sheet = (g, y, mat, half, edge) => {
    const pos = [], index = [], N = 16, M = 40;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
      const x = (i / N * 2 - 1) * half, z = (j / M * 2 - 1) * Math.sqrt(edge * edge - x * x);
      pos.push(x, y(x, z), z);
      if (i < N && j < M) { const p = i * (M + 1) + j; index.push(p, p + 1, p + M + 1, p + 1, p + M + 2, p + M + 1); }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const m = mesh(geo, mat, 0, 0, 0, g);
    m.castShadow = false;
    return m;
  };
  const deck = (x) => 0.12 + 0.33 * Math.cos(clamp01(Math.abs(x) / 2.1) * Math.PI / 2);
  const bridge = (g) => {
    for (let i = -10; i <= 10; i++) {
      const x = i * 0.2, p = slab(g, i % 2 ? '#a97c50' : '#b98a5b', 0.18, 0.09, 1.35, x, deck(x) - 0.045, -0.33, 0.03);
      p.rotation.z = Math.atan2(deck(x + 0.05) - deck(x - 0.05), 0.1);
    }
    const rail = [-1.9, -0.95, 0, 0.95, 1.9].map((x) => { limb(g, '#8a6244', 0.05, [x, deck(x) - 0.1, -0.93], [x, deck(x) + 0.5, -0.93]); return new T.Vector3(x, deck(x) + 0.45, -0.93); });
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rail), 30, 0.04, 8), '#8a6244', 0, 0, 0, g);
  };
  // Everything on the bridge is built twice; the second one hangs upside down below the water.
  const river = (g, build) => {
    island(g, land, GRASS);
    meadow(g, land, [['p', -2.6, -1.5, 1.05], ['p', 2.6, -1.5, 1.1], ['p', -2.1, -2.4, 1.2], ['p', 2.0, -2.5, 1.15], ['f', -2.5, 1.7, 1.3], ['f', 2.6, 1.5, 1.3], ['f', 2.2, 2.3, 1.2], ['g', -2.1, 2.3], ['g', 2.1, 0.9]]);
    sheet(g, (x, z) => -depth(x, z) + 0.03, clay('#5fa9dd', { roughness: 1, emissive: '#2f74ad', emissiveIntensity: 0.5, side: T.DoubleSide }), W + 0.03, 3.2);
    const top = sheet(g, () => L, clay('#7cc4ee', { roughness: 0.15, transparent: true, opacity: 0.3, depthWrite: false }), W + 0.03, 3.44);
    top.receiveShadow = false;
    // The water runs over the edge, in front and at the back.
    for (const s of [-1, 1]) {
      const pos = [], index = [];
      for (let i = 0; i <= 16; i++) { const x = (i / 16 * 2 - 1) * (W + 0.03), z = s * Math.sqrt(3.44 * 3.44 - x * x); pos.push(x, L, z, x, L - 0.1, z + s * 0.08, x, -0.85, z + s * 0.1); if (i < 16) for (const o of [0, 1]) { const p = i * 3 + o; index.push(p, p + 1, p + 3, p + 1, p + 4, p + 3); } }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.setIndex(index);
      geo.computeVertexNormals();
      mesh(geo, clay('#6db6e6', { roughness: 0.3, emissive: '#2f74ad', emissiveIntensity: 0.35, side: T.DoubleSide }), 0, 0, 0, g).castShadow = false;
      const bank = Array.from({ length: 15 }, (_, i) => new T.Vector3(s * (W + 0.02 + 0.03 * Math.sin(i * 1.9)), 0.0, -2.98 + (i / 14) * 5.96));
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bank), 50, 0.09, 10), '#b79a6a', 0, 0, 0, g);
      for (const z of [-1.9, 1.4, 2.5]) ball(g, COL.stone, 0.17, s * (W + 0.08), 0.05, z + s * 0.25, 1.2, 0.7, 1);
    }
    // Calm glints on the mirror.
    const skin = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true });
    const glints = [[-0.9, 2.2], [0.8, 2.6], [1.0, 0.9], [-1.0, 1.0], [0.6, -1.6], [-0.7, -2.0]].map(([x, z]) => { const m = limb(g, skin.clone(), 0.012, [-0.16, 0, 0], [0.16, 0, 0]); m.position.set(x, L + 0.012, z); m.castShadow = m.receiveShadow = false; return m; });
    const real = build(group(g)), under = group(g, 0, L * (1 + SQUASH), 0);
    under.scale.y = -SQUASH;
    const other = build(under);
    under.traverse((o) => (o.castShadow = o.receiveShadow = false));
    rename(other.dog, 'other');
    return {
      real, other, under, both: [real, other],
      draw: (t) => {
        glints.forEach((m, i) => (m.material.opacity = 0.2 + 0.25 * Math.sin(t * 0.9 + i * 2)));
        real.dog.jump = other.dog.jump = Math.max(real.dog.jump, other.dog.jump); // a poke moves both
      },
    };
  };
  const onBridge = (x, z, turn) => (g) => {
    bridge(g);
    const dog = prowler('dog', g, x, deck(x), z, turn, 0.85), m = mouth(dog);
    return { g, dog, m, bone: bone(m, 1) };
  };
  const LOOK = [0, -0.25, 0.12]; // standing at the edge, looking down
  const splash = (g, x, z) => {
    const all = Array.from({ length: 14 }, () => ball(g, water(), 0.055, 0, 0, 0));
    return (k) => all.forEach((d, i) => {
      const a = i * 2.4, r = 0.12 + clamp01(k) * (0.35 + (i % 3) * 0.16);
      d.position.set(x + Math.cos(a) * r, L + 4 * k * (1 - k) * (0.6 + (i % 4) * 0.2), z + Math.sin(a) * r);
      d.scale.setScalar(k > 0 && k < 1 ? 1 : 0.001);
    });
  };
  return [
    // 1 "This bone is all mine!"
    (g) => {
      const low = (x, z) => flat(x, z) * 0.3;
      island(g, low, GRASS);
      for (let i = 0; i < 20; i++) ball(g, i % 2 ? '#d9c39a' : '#cdb58a', 0.3, -2.75 + (i % 10) * 0.6 + (i > 9 ? 0.3 : 0), 0.0, 1.0 + (i > 9 ? 0.42 : 0), 1.15, 0.12, 0.85);
      cottage(g, -1.9, -1.35, 0.45, 1.0); cottage(g, 0.05, -2.2, 0.0, 1.05); cottage(g, 1.95, -1.35, -0.45, 1.0);
      meadow(g, low, [['f', -2.6, 1.9, 1.2], ['f', 2.6, 2.0, 1.2], ['g', -1.0, 2.6], ['g', 1.2, 2.7]]);
      const c = { dog: prowler('dog', g, 0, 0, 1.0, 0.6, 1.15) }, m = mouth(c.dog), b = bone(g, 1.15), p = new T.Vector3(), wow = burst(g, 0.35, 1.2, 1.7, 0.7);
      return { sky: 'day', ...play(c, (t) => {
        // Hello, a bone! Up it goes, and … snap.
        const k = clamp01(t / 1.6), joy = at(t, 3.1, 0.4);
        // Off he runs with it, round and round.
        const n = Math.max(0, t - 3.6), w = 0.9 * (n - 0.6 * (1 - Math.exp(-n / 0.6))), go = at(t, 3.6, 0.6);
        c.dog.root.position.set(mix(-2.1, -0.1, k) + 1.7 * Math.sin(w), Math.abs(Math.sin(t * 5)) * 0.12 * joy, 1.05 + 0.55 * (1 - Math.cos(w)));
        c.dog.root.rotation.y = go < 1 ? mix(1.3, Math.PI / 2, go) : Math.atan2(1.7 * Math.cos(w), 0.55 * Math.sin(w));
        c.dog.step(t, 10, 0.9 * Math.max(go, Math.min(1, k * 8, (1 - k) * 8)));
        c.dog.look = -0.45 * at(t, 1.2, 0.3) * (1 - at(t, 1.9, 0.4)) + 0.12 * joy;
        c.dog.bark = Math.sin(clamp01((t - 2.0) / 0.8) * Math.PI);
        wow((t - 2.75) / 0.8);
      }, (t) => {
        g.worldToLocal(m.getWorldPosition(p));
        const f = clamp01((t - 2.0) / 0.7), turn = c.dog.root.rotation.y;
        b.position.set(mix(1.05, p.x, f), mix(0.12, p.y, f) + Math.sin(f * Math.PI) * 0.7, mix(1.35, p.z, f));
        b.rotation.set(0, mix(0.4, turn, f), f * (1 - f) * 8);
      }) };
    },
    // 2 Over the little bridge
    (g) => {
      const r = river(g, onBridge(-1.9, -0.33, Math.PI / 2)), c = { dog: r.real.dog, other: r.other.dog };
      return { sky: 'day', view: HIGH, ...play(c, (t) => {
        r.draw(t);
        const k = clamp01(t / 24), x = mix(-1.75, 0.75, k);
        r.both.forEach(({ dog }) => {
          dog.root.position.set(x, deck(x), -0.33);
          dog.root.rotation.y = Math.PI / 2 - 0.25;
          dog.step(t, 3.6, 0.5 * Math.min(1, (1 - k) * 20));
          dog.look = 0.05; dog.face = -0.25 + Math.sin(t * 0.7) * 0.15;
        });
      }) };
    },
    // 3 Another dog with another bone!
    (g) => {
      const r = river(g, onBridge(...LOOK)), c = { dog: r.real.dog, other: r.other.dog }, oh = sign(g, '!', 0.75);
      return { sky: 'day', view: HIGH, ...play(c, (t) => {
        r.draw(t);
        const down = at(t, 0.8, 0.8), hop = Math.sin(clamp01((t - 1.9) / 0.4) * Math.PI), tilt = Math.sin(t * 0.9) * 0.22 * at(t, 2.6, 0.6);
        r.both.forEach(({ dog }) => {
          dog.look = -0.5 * down;
          dog.face = tilt;
          dog.root.position.y = deck(0) + 0.18 * hop;
        });
        oh.position.set(0.8, 2.25 + Math.sin(t * 1.6) * 0.05, 0);
        oh.material.opacity = at(t, 1.9, 0.3);
      }) };
    },
    // 4 "I want that bone too!"
    (g) => {
      const r = river(g, onBridge(...LOOK)), c = { dog: r.real.dog, other: r.other.dog };
      const idea = thought(g, 1.75, 2.75, -0.5, 0.72, [0.45, 1.9, -0.1]), big = bone(idea, 1.9);
      big.position.set(0, 0, 0.35);
      return { sky: 'day', view: HIGH, ...play(c, (t) => {
        r.draw(t);
        idea.show(t, at(t, 0.8, 1.4));
        big.rotation.z = 0.5 + Math.sin(t * 1.6) * 0.12;
        big.scale.setScalar(1.9 * (1 + Math.sin(t * 3) * 0.05));
        r.other.bone.scale.setScalar(mix(1, 1.45, at(t, 1, 2))); // that is how he sees it
        r.both.forEach(({ dog }) => {
          dog.look = -0.45 + 0.08 * Math.sin(t * 2.4);
          dog.face = Math.sin(t * 1.2) * 0.12;
          dog.root.position.z = LOOK[1] + 0.05 * at(t, 2, 1);
        });
      }) };
    },
    // 5 "Woof!" Splash!
    (g) => {
      const r = river(g, onBridge(...LOOK)), c = { dog: r.real.dog, other: r.other.dog }, X = 0.45, Z = 1.35;
      const drops = splash(g, X, Z), rings = ripples(g, X, Z, 1), p = new T.Vector3();
      r.both.forEach((s) => { s.g.add(s.bone); s.bone.scale.setScalar(1.15); });
      return { sky: 'day', view: HIGH, ...play(c, (t) => {
        r.draw(t);
        const woof = Math.sin(clamp01((t - 1.3) / 0.8) * Math.PI), oh = at(t, 2.9, 0.4);
        r.both.forEach(({ dog }) => {
          dog.look = mix(-0.45, -0.1, woof) - 0.08 * oh;
          dog.bark = Math.max(woof, 0.55 * oh);
          dog.root.position.y = deck(0) + 0.12 * woof;
          dog.droop = 0.5 * oh;
          dog.face = -0.25 * oh + Math.sin(t * 1.1) * 0.1 * oh;
        });
        drops((t - 2.3) / 0.9);
        rings(t, at(t, 2.35, 0.2) * (1 - 0.6 * at(t, 7, 3)));
        r.under.scale.x = 1 + Math.sin(t * 5) * 0.05 * at(t, 2.4, 0.3) * (1 - 0.7 * at(t, 6, 3)); // the picture shakes
      }, (t) => {
        const f = clamp01((t - 1.65) / 0.7), sink = at(t, 2.35, 3.2);
        r.both.forEach((s, i) => {
          s.g.worldToLocal(s.m.getWorldPosition(p));
          s.bone.position.set(mix(p.x, X, f), mix(p.y, L, f * f), mix(p.z, Z, f));
          s.bone.rotation.set(0, 0, f * 2.2);
          if (i) s.bone.visible = f < 1;
          else if (f === 1) { s.bone.position.set(mix(X, 0.85, sink) + Math.sin(sink * 9) * 0.1 * (1 - sink), mix(L, -1.12, sink), mix(Z, 1.25, sink)); s.bone.rotation.set(0, sink * 0.6, 2.2 - 1.9 * sink); }
        });
      }) };
    },
    // 6 Only his own reflection
    (g) => {
      const r = river(g, onBridge(...LOOK)), c = { dog: r.real.dog, other: r.other.dog };
      const tears = r.both.map(({ dog }) => tear(dog, 0.2, 0.0, 0.36));
      r.other.bone.visible = false;
      g.add(r.real.bone);
      r.real.bone.position.set(0.85, -1.12, 1.25);
      r.real.bone.rotation.set(0, 0.6, 0.3);
      r.real.bone.scale.setScalar(1.15);
      return { sky: 'dusk', view: HIGH, ...play(c, (t) => {
        r.draw(t);
        const n = t % 9, side = at(n, 4, 0.8) * (1 - at(n, 7.4, 0.9));
        r.both.forEach(({ dog }, i) => {
          dog.droop = 1;
          dog.look = -0.42 + 0.12 * side;
          dog.face = 0.35 * side; // over there lies his bone
          dog.root.rotation.y = LOOK[2];
          tears[i](t, 1);
        });
      }) };
    },
  ];
});
