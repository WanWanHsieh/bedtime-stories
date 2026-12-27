// 3D scenes for 〈小狐狸露娜與迷路的星星〉, one per page. See art3d.js for the building blocks.
// Each scene returns { update(t, calm), on: { name: tap action } }; t = seconds since the page opened.
Art3D.add('luna-lost-star', ({
  T, COL, TAU, clamp01, smooth, mix, mesh, ball, glow, zzz,
  fox, starKid, owl, island, meadow, bigTree, flat, mound,
}) => [
  // 1 Luna counts the stars at the edge of the forest
  (g) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.35, -0.7, 1.15], ['p', -1.45, -1.8, 1.4], ['p', -0.2, -2.5, 1.1], ['p', 1.1, -2.2, 1.3], ['p', 2.3, -1.2, 1.0], ['p', -2.7, 0.65, 0.75],
      ['m', -1.6, 1.4], ['m', -1.3, 1.65, 0.7], ['f', 1.7, 1.3], ['f', 2.1, 0.8], ['f', 1.3, 2.1], ['g', 0.9, 1.6], ['g', -0.7, 2.3], ['g', 2.6, 0.2], ['s', 2.35, 1.5], ['s', -2.2, 1.5, 0.8],
    ]);
    const f = fox(g, 'sit', 0.1, 0, 0.5, 0.35, 1.25);
    return {
      update: (t) => { f.look = 0.32 + Math.sin(t * 0.5) * 0.1; f.update(t); f.head.rotation.y = Math.sin(t * 0.35) * 0.35; },
      on: { fox: (t) => (f.jump = t) },
    };
  },
  // 2 The star falls into the meadow
  (g) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.5, -1.1, 1.0], ['p', -1.7, -2.1, 1.2], ['p', 2.3, -1.7, 0.95],
      ['f', 0.5, 1.7], ['f', 2.1, 1.5], ['f', 2.6, 0.5], ['f', 1.9, -0.7], ['f', 0.6, -0.9], ['f', -0.4, 2.2], ['f', -0.6, -1.6], ['f', 1.3, 2.2],
      ['g', 0.2, 0.9], ['g', 2.3, 1.0], ['g', 1.2, -1.4], ['g', -1.6, 1.7], ['s', -2.4, 1.0], ['m', 0.4, -2.3],
    ]);
    const f = fox(g, 'sit', -1.35, 0, 0.35, 0.85, 1.1);
    const s = starKid(g, 1.35, 0.62, 0.55, 0.95, 'sleepy');
    const trail = Array.from({ length: 14 }, () => glow(g, '#ffd27a', 0.5, 0));
    const at = (k) => [mix(-2.2, 1.35, k), mix(4.9, 0.62, Math.pow(k, 1.35)), mix(-2.6, 0.55, k)];
    let start = 0.5;
    return {
      update: (t, calm) => {
        const k = clamp01((t - start) / 2.2);
        const land = t - start - 2.2;
        s.root.position.set(...at(k));
        if (land > 0 && land < 1) s.root.position.y += Math.abs(Math.sin(land * TAU)) * 0.4 * (1 - land);
        s.bob = k < 1 ? 0 : 0.03;
        s.update(t, calm);
        if (k < 1) s.body.rotation.z = -k * TAU * 1.5;
        trail.forEach((d, i) => {
          d.position.set(...at(clamp01(k - (i + 1) * 0.045)));
          d.material.opacity = k > 0 ? 0.65 * (1 - i / 14) * (1 - smooth(land / 0.8)) : 0;
          d.scale.setScalar(0.75 * (1 - i / 18));
        });
        f.look = mix(0.5, -0.08, smooth(k));
        f.update(t);
      },
      on: { fox: (t) => (f.jump = t), star: (t) => { if (t - start > 3.2) start = t; } },
    };
  },
  // 3 "I am lost," said the little star
  (g) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.4, -1.4, 0.9], ['p', 2.5, -1.3, 1.05], ['p', 1.6, -2.3, 0.8],
      ['f', -0.2, 1.9], ['f', 0.4, 2.3], ['f', 2.3, 1.2], ['f', 2.6, 0.4], ['f', -2.5, 0.9], ['f', -0.3, -1.4], ['f', -1.2, -2.2], ['m', 2.0, 1.8, 0.9],
      ['g', 0.1, 1.2], ['g', -1.9, 1.7], ['g', 1.3, -1.0], ['g', -0.9, 2.6], ['s', -1.4, 2.3, 0.9],
    ]);
    const f = fox(g, 'sit', -0.95, 0, 0.3, 0.75, 1.3);
    const s = starKid(g, 1.25, 0.95, 0.65, 1.25, 'sad');
    s.root.rotation.y = -0.4;
    let cheer = -9;
    return {
      update: (t, calm) => {
        s.update(t, calm);
        const j = t - cheer;
        if (j < 0 || j > 1.1) s.body.rotation.z += 0.1;
        f.look = -0.05;
        f.update(t);
        f.head.rotation.z += 0.12;
      },
      on: { fox: (t) => (f.jump = t), star: (t) => (cheer = s.spin = t) },
    };
  },
  // 4 Owl on the branch: "Climb the tallest hill"
  (g) => {
    island(g, flat);
    bigTree(g);
    meadow(g, flat, [
      ['p', -2.5, -1.3, 1.0], ['p', -1.4, -2.3, 1.2], ['m', 2.5, 0.4, 1.1], ['m', 2.75, 0.05, 0.8], ['f', -2.6, 0.7], ['f', 1.8, 1.6], ['f', 0.9, 2.3],
      ['g', 1.3, 1.2], ['g', -0.5, 2.3], ['g', -2.0, 1.7], ['s', 2.2, 1.4],
    ]);
    const o = owl(g, 0.75, 2.07, -0.05, -0.35, 0.95);
    const f = fox(g, 'sit', -1.25, 0, 0.75, 0.75, 1.15);
    const s = starKid(g, 0.1, 0.75, 1.35, 0.72);
    return {
      update: (t, calm) => { o.update(t); s.update(t, calm); f.look = 0.3; f.update(t); },
      on: { fox: (t) => (f.jump = t), star: (t) => (s.spin = t), owl: (t) => (o.flap = t) },
    };
  },
  // 5 Up the hill, step by step
  (g) => {
    const h = mound(2.1, 3.3);
    island(g, h);
    // The path winds from the front left round to the right and up to the top.
    const spot = (k) => {
      const a = mix(2.5, 0.35, k), r = mix(2.75, 0.55, k);
      return [Math.cos(a) * r, Math.sin(a) * r];
    };
    for (let i = 0; i <= 15; i++) {
      const [x, z] = spot(i / 15);
      const p = mesh(new T.SphereGeometry(0.17, 20, 12), COL.path, x, h(x, z) + 0.01, z, g);
      p.scale.set(1.25, 0.3, 1);
    }
    meadow(g, h, [
      ['p', -2.6, -1.0, 0.8], ['p', -1.8, -2.1, 0.95], ['p', 2.5, -1.4, 0.85], ['p', 2.9, 0.5, 0.65], ['p', 0.4, -2.9, 0.8],
      ['f', 1.9, 1.7], ['f', 1.3, 2.3], ['f', -1.7, 0.5], ['f', -1.0, 0.2], ['g', 0.4, 2.8], ['g', 2.2, 1.0], ['g', -2.3, 0.4], ['s', 0.9, 2.8], ['m', 1.75, 2.35, 0.8],
    ]);
    const f = fox(g, 'walk', 0, 0, 0, 0, 0.92);
    const s = starKid(g, 0, 0, 0, 0.62);
    const WALK = 17;
    return {
      update: (t, calm) => {
        const k = 0.08 + 0.86 * clamp01(t / WALK);
        const [x, z] = spot(k), [nx, nz] = spot(k + 0.03);
        const y = h(x, z), run = Math.hypot(nx - x, nz - z);
        const moving = t < WALK ? 1 : 0;
        f.root.position.set(x, y, z);
        f.root.rotation.order = 'YXZ';
        f.root.rotation.y = mix(Math.atan2(nx - x, nz - z), 0.3, smooth((t - WALK) / 1.2));
        f.root.rotation.x = -Math.atan2(h(nx, nz) - y, run) * 0.75 * (1 - smooth((t - WALK) / 1.2));
        f.update(t);
        if (moving) f.body.position.y += Math.abs(Math.sin(t * 4.2)) * 0.05;
        f.legs.forEach((leg, i) => (leg.rotation.x = moving * Math.sin(t * 4.2 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5));
        const [sx, sz] = spot(Math.min(1.12, k + 0.24));
        s.root.position.set(sx, h(sx, sz) + 1.15, sz);
        s.update(t, calm);
      },
      on: { fox: (t) => (f.jump = t), star: (t) => (s.spin = t) },
    };
  },
  // 6 Back up to the sky
  (g) => {
    const h = mound(1.0, 2.9);
    island(g, h);
    meadow(g, h, [
      ['p', -2.7, -0.9, 0.75], ['p', -2.0, -2.0, 0.9], ['p', 2.4, -1.6, 0.85], ['f', -1.5, 1.6], ['f', 1.6, 1.5], ['f', 2.3, 0.6], ['f', -2.4, 0.8],
      ['g', 0.6, 2.2], ['g', -0.7, 2.0], ['g', 1.4, 0.7], ['s', -0.2, 2.8], ['m', 2.5, 1.4, 0.8],
    ]);
    const f = fox(g, 'lift', 0, 0.96, 0.1, 0.15, 1.05);
    const s = starKid(g, 0, 0, 0, 0.8);
    const dust = Array.from({ length: 16 }, () => glow(g, '#ffe09a', 0.2, 0));
    let start = 2;
    return {
      update: (t, calm) => {
        const k = smooth((t - start) / 7);
        const sway = Math.sin(k * 7) * 0.4 * (1 - k);
        const x = mix(0.05, -0.5, k) + sway, y = mix(3.72, 4.6, k), z = mix(0.45, -1.8, k);
        s.root.position.set(x, y, z);
        s.root.scale.setScalar(mix(0.8, 0.62, k));
        s.bright = 1 + k * 0.6;
        s.update(t, calm);
        dust.forEach((d, i) => {
          const a = (t * 0.35 + i / 16) % 1;
          d.position.set(x + Math.sin(i * 2.4) * 0.35 * (1 + a), y - 0.2 - a * 1.5, z + Math.cos(i * 2.4) * 0.3);
          d.material.opacity = k > 0.01 && k < 0.99 ? (1 - a) * 0.8 : 0;
        });
        f.look = 0.38;
        f.update(t);
        f.arms.forEach((arm, i) => (arm.rotation.z = (i ? 1 : -1) * Math.sin(t * 3) * 0.1 * k));
      },
      on: { fox: (t) => (f.jump = t), star: (t) => { if (t - start > 8) start = t + 0.4; else s.spin = t; } },
    };
  },
  // 7 Good night, Luna
  (g) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.4, -1.2, 1.1], ['p', -1.3, -2.2, 1.3], ['p', 1.5, -2.1, 1.15], ['p', 2.5, -0.9, 0.9],
      ['f', -2.2, 1.0], ['f', -1.7, 1.8], ['f', 2.1, 1.3], ['f', 1.5, 2.1], ['f', 2.6, 0.5], ['g', 0.3, 2.4], ['g', -2.7, 0.3], ['g', 1.9, 0.6], ['m', -1.9, -0.2, 1.1], ['s', 0.9, 2.6],
    ]);
    const bed = ball(g, '#4f9a78', 1.35, 0.1, 0.02, 0.55, 1.1, 0.1, 0.9);
    bed.castShadow = false;
    const f = fox(g, 'sleep', 0, 0.1, 0.5, 0.1, 1.4);
    const s = starKid(g, -0.5, 4.2, -1.2, 0.72);
    s.bright = 1.5;
    const snore = zzz(g, 1.1, 1.45, 0.8);
    let dream = -9;
    return {
      update: (t, calm) => {
        f.update(t);
        s.update(t, calm);
        const j = t - dream;
        f.body.rotation.z = j >= 0 && j < 1.4 ? Math.sin(j * 9) * 0.03 * (1.4 - j) : 0;
        snore(t, 1);
      },
      on: { fox: (t) => (dream = f.jump = t), star: (t) => (s.spin = t) },
    };
  },
]);
