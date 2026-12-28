// 3D scenes for 〈弄丟光亮的小螢火蟲〉: a lamp goes out, friends come, and it shines again.
Art3D.add('firefly-light', ({ COL, smooth, mix, group, ball, limb, glow, zzz, tear, burst, play, fireflyKid, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.3, z: 9, look: 1.6 });
  const woods = [['p', -2.8, -0.7, 1.1], ['p', -1.8, -2.1, 1.35], ['p', -0.2, -2.8, 1.2], ['p', 1.4, -2.5, 1.4], ['p', 2.7, -1.0, 1.1], ['f', -2.3, 1.6, 1.3], ['f', 2.4, 1.5, 1.3], ['g', -1.0, 2.7], ['g', 1.1, 2.7], ['m', 2.6, 0.5, 1], ['m', -2.6, 0.5, 0.9], ['s', -1.5, 2.2, 1]];
  const night = (g) => { island(g, flat); meadow(g, flat, woods); };
  // Her big mushroom; she sits at SEAT.
  const SEAT = 1.74, MZ = 0.7;
  const seat = (g, x = 0, z = MZ, size = 1) => {
    const m = group(g, x, 0, z);
    m.scale.setScalar(size);
    limb(m, COL.cream, 0.26, [0, 0.05, 0], [0, 0.75, 0]);
    ball(m, '#f3d9c4', 0.78, 0, 0.82, 0, 1, 0.18, 1);
    ball(m, '#d9647a', 0.9, 0, 0.84, 0, 1, 0.52, 1);
    for (const [a, h, r] of [[0.3, 0.5, 0.13], [1.4, 0.35, 0.1], [2.5, 0.55, 0.12], [3.9, 0.45, 0.13], [5.2, 0.4, 0.11], [0.9, 0.12, 0.08], [2.0, 0.1, 0.09]]) {
      const w = Math.sqrt(1 - h * h) * 0.9;
      ball(m, COL.cream, r, Math.sin(a) * w, 0.84 + h * 0.47, Math.cos(a) * w, 1, 0.6, 1);
    }
  };
  const flora = (g, x = 0, y = SEAT, z = MZ, size = 1) => fireflyKid(g, 'flora', x, y, z, size, true);
  const NAMES = ['one', 'two', 'three', 'four', 'five', 'six'];
  const friends = (g, n) => NAMES.slice(0, n).map((name, i) => fireflyKid(g, name, i * 0.7 - 2, 2 + (i % 2) * 0.4, 0, 0.62));
  const cast = (f, all) => ({ flora: f, ...Object.fromEntries(all.map((a, i) => [NAMES[i], a])) });
  // Places in a ring round the mushroom, all in front of or beside her, never across her face.
  const RING = [[-1.55, 2.15, 0.5], [1.55, 2.2, 0.5], [-1.2, 1.05, 1.55], [1.25, 1.05, 1.55], [-0.85, 3.05, 0.1], [0.9, 3.1, 0.1]];
  const near = (a, i, t) => {
    const [x, y, z] = RING[i];
    a.root.position.set(x + Math.sin(t * 0.6 + i * 1.7) * 0.12, y + Math.sin(t * 0.8 + i) * 0.1, z);
    a.face = x > 0 ? -0.45 : 0.45;
    a.look = y > 2.5 ? -0.25 : y < 1.5 ? 0.25 : 0;
  };
  return [
    // 1 Bright and gold, every night
    (g) => {
      night(g);
      const c = { flora: flora(g, 0, 2, 0.8, 1.15) };
      const trail = Array.from({ length: 14 }, (_, i) => glow(g, '#f0ff9a', 0.3 - i * 0.016, 0.6 - i * 0.04));
      const way = (t) => [Math.sin(t * 0.7) * 1.7, 1.85 + Math.sin(t * 1.4) * 0.5, 0.9 + Math.cos(t * 0.7) * 0.5];
      return { sky: 'dark', view: NEAR, ...play(c, (t) => {
        const [x, y, z] = way(t);
        c.flora.root.position.set(x, y, z);
        c.flora.root.rotation.y = Math.cos(t * 0.7) * 0.5;
        c.flora.look = 0.1;
        trail.forEach((s, i) => { const p = way(t - 0.25 - i * 0.1); s.position.set(p[0], p[1] - 0.3, p[2] - 0.25); });
      }) };
    },
    // 2 The light goes out
    (g) => {
      night(g);
      seat(g);
      const c = { flora: flora(g, 0, SEAT, MZ, 1) };
      const drip = tear(c.flora, -0.1, -0.03, 0.27, 0.03);
      return { sky: 'dark', view: NEAR, ...play(c, (t) => {
        const down = at(t, 1.6, 2.2);
        c.flora.root.position.set(mix(0.9, 0, down), mix(2.7, SEAT, down), mix(1.0, MZ, down));
        c.flora.lit = 1 - at(t, 0.8, 1.6); // slowly, no flicker
        c.flora.sad = at(t, 1.8, 1);
        c.flora.fly = 1 - at(t, 3.6, 0.5);
        c.flora.look = -0.15 * at(t, 4, 1);
        c.flora.root.scale.setScalar(mix(1, 0.86, at(t, 4, 1.5))); // she feels very small
        drip(t, at(t, 4, 1));
      }) };
    },
    // 3 "Do not worry. We are here."
    (g) => {
      night(g);
      seat(g, -0.9);
      const all = friends(g, 4), c = cast(flora(g, -0.9, SEAT, MZ, 0.9), all);
      const drip = tear(c.flora, -0.1, -0.03, 0.27, 0.03);
      const goal = [[0.55, 2.35, 0.8], [1.35, 1.6, 1.1], [1.6, 2.85, 0.3], [2.35, 2.2, 0.5]];
      return { sky: 'dark', view: NEAR, ...play(c, (t) => {
        c.flora.lit = 0;
        c.flora.fly = 0;
        c.flora.sad = 1 - 0.6 * at(t, 6, 1.2);
        c.flora.face = 0.55 * at(t, 3, 0.8);
        c.flora.look = 0.35 * at(t, 3, 0.8);
        drip(t, 1 - at(t, 5, 1));
        all.forEach((a, i) => {
          const k = at(t, 0.3 + i * 0.5, 3.6), [x, y, z] = goal[i];
          a.root.position.set(mix(3.3 + i * 0.2, x, k), mix(3.6 - i * 0.3, y, k) + Math.sin(k * Math.PI * 2) * 0.35, mix(-1.4, z, k));
          a.root.scale.setScalar(0.62 * Math.max(0.001, smooth(k * 5)));
          a.face = -0.6;
        });
      }) };
    },
    // 4 Like a little lantern
    (g) => {
      night(g);
      seat(g);
      const all = friends(g, 6), c = cast(flora(g, 0, SEAT, MZ, 0.95), all);
      const warm = glow(g, '#ffe58a', 5.5, 0);
      warm.position.set(0, 1.9, -0.6);
      return { sky: 'dark', view: NEAR, ...play(c, (t) => {
        c.flora.lit = 0;
        c.flora.fly = 0;
        c.flora.sad = 1 - at(t, 2.5, 1.5);
        c.flora.look = 0.15 * at(t, 2, 1);
        c.flora.face = Math.sin(t * 0.6) * 0.5 * at(t, 2, 1); // from friend to friend
        const close = at(t, 0.2, 2.8);
        all.forEach((a, i) => {
          near(a, i, t);
          a.root.position.x *= mix(1.45, 1, close);
          a.lit = mix(0.6, 1, close);
        });
        warm.material.opacity = 0.32 * close;
      }) };
    },
    // 5 Blink! A tiny spark
    (g) => {
      night(g);
      seat(g);
      const all = friends(g, 4), c = cast(flora(g, 0, SEAT, MZ, 1.1), all);
      const spark = burst(g, 0, SEAT - 0.3, MZ + 0.35, 0.6, '#f4ff9a');
      return { sky: 'dark', view: NEAR, ...play(c, (t) => {
        c.flora.fly = 0.5 * at(t, 3.4, 0.6);
        c.flora.root.position.y = SEAT + 0.06 * at(t, 3.4, 0.6);
        c.flora.lit = 0.45 * at(t, 2.6, 0.5);
        c.flora.look = mix(0.1, -0.3, at(t, 2.4, 0.5)) + 0.35 * at(t, 5, 0.8); // looks down at her tail, then at her friends
        spark((t - 2.6) / 1.4);
        all.forEach((a, i) => {
          near(a, i, t);
          a.root.position.y += Math.abs(Math.sin(t * 4 + i)) * 0.14 * at(t, 3.2, 0.6);
        });
      }) };
    },
    // 6 Bright as ever, and off to sleep
    (g) => {
      night(g);
      seat(g);
      const beds = [[-1.75, 1.2, 0.5], [1.8, 1.2, 0.5], [-1.0, 2.05, 0.4], [1.15, 2.1, 0.4]];
      beds.forEach(([x, z, s]) => seat(g, x, z, s));
      const all = friends(g, 4), c = cast(flora(g, 0, SEAT, MZ, 1.1), all);
      const z = zzz(g, 0.45, 2.4, 1.0, 0.85);
      return { view: () => ({ y: 3.6, z: 10.2, look: 1.35 }), ...play(c, (t) => {
        // One happy round, then everybody comes down on a mushroom.
        const down = at(t, 3, 2);
        c.flora.root.position.set(Math.sin(t * 1.6) * 0.7 * (1 - down), SEAT + 0.05 + (0.7 + Math.sin(t * 3) * 0.12) * (1 - down), MZ + 0.3 * (1 - down));
        c.flora.lit = mix(1.15, 0.75, at(t, 7, 2));
        c.flora.fly = 1 - at(t, 4.8, 0.6);
        c.flora.sleep = at(t, 6, 1.8);
        all.forEach((a, i) => {
          const [x, bz, s] = beds[i], k = at(t, 2.4 + i * 0.5, 2.4);
          a.root.position.set(mix(RING[i][0], x, k), mix(RING[i][1] + 0.3, 1.31 * s + 0.36, k), mix(RING[i][2], bz, k));
          a.fly = 1 - at(t, 4.8 + i * 0.5, 0.6);
          a.sleep = at(t, 6.5 + i * 0.6, 1.6);
          a.lit = mix(1, 0.65, a.sleep);
        });
        z(t, at(t, 8, 1.2));
      }) };
    },
  ];
});
