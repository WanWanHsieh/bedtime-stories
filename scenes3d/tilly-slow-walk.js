// 3D scenes for 〈烏龜蒂莉的慢慢走〉: whoever walks slowly sees more.
Art3D.add('tilly-slow-walk', ({ COL, smooth, mix, clamp01, clay, group, ball, limb, slab, glow, zzz, yawner, play, turtle, bunny, mouse, hedgehog, bloom, fireflies, bigTree, room, bed, island, meadow, flat, mound }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 }); // a small walker: come closer
  const path = (g, z = 1.35) => {
    for (let i = 0; i < 13; i++) ball(g, COL.path, 0.24, -2.75 + i * 0.46, 0.035, z + Math.sin(i * 0.9) * 0.12, 1.25, 0.16, 0.9);
  };
  const woods = [['p', -2.8, -0.8, 1.0], ['p', -1.9, -2.1, 1.25], ['p', -0.4, -2.7, 1.1], ['p', 1.1, -2.6, 1.2], ['p', 2.3, -1.7, 1.05], ['m', -2.6, 0.5, 0.9], ['g', -1.2, 2.6], ['g', 0.9, 2.7], ['g', 2.7, 0.4], ['s', 1.9, 2.2, 1]];
  // Tilly walking right along the path, from x0 to x1, and stopping there.
  const stroll = (a, t, x0, x1, takes) => {
    const k = clamp01(t / takes);
    a.root.position.x = mix(x0, x1, k);
    a.step(t, 3.2, 1 - at(t, takes - 0.8, 0.8));
  };
  return [
    // 1 "Hurry, hurry!" Everybody runs home
    (g) => {
      island(g, flat);
      meadow(g, flat, woods);
      path(g, 1.75);
      const c = { turtle: turtle(g, -1.5, 0, 1.8, 1.15, 1.05), bunny: bunny(g, 0, 0, 0.6, 1.3, 1.05), mouse: mouse(g, 0, 0, 0.0, 1.3, 0.8), hedgehog: hedgehog(g, 0, 0, -0.7, 1.3, 0.9) };
      const runners = [c.bunny, c.mouse, c.hedgehog], sizes = [1.05, 0.8, 0.9];
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        stroll(c.turtle, t, -1.6, -0.1, 32);
        c.turtle.look = 0.1;
        c.turtle.face = -0.35;
        // They come out of the wood on the left and are gone on the right, again and again.
        runners.forEach((a, i) => {
          const k = (t / 6.4 + 0.28 - i * 0.2 + 1) % 1;
          a.root.position.x = mix(-2.7, 2.7, k);
          a.root.position.y = Math.abs(Math.sin(t * 9 + i)) * 0.32;
          a.root.scale.setScalar(sizes[i] * Math.max(0.001, Math.min(1, k * 9, (1 - k) * 9)));
          a.reach = 0.35 + Math.sin(t * 9 + i) * 0.2;
        });
      }) };
    },
    // 2 Step by step, all alone
    (g) => {
      island(g, flat);
      meadow(g, flat, woods);
      path(g);
      const c = { turtle: turtle(g, -1.7, 0, 1.35, 1.0, 1.35) };
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        stroll(c.turtle, t, -1.7, 1.2, 40);
        c.turtle.look = 0.08 + Math.sin(t * 1.6) * 0.06;
        c.turtle.face = -0.3;
      }) };
    },
    // 3 Fireflies dance all around her
    (g) => {
      island(g, flat);
      const wood = group(g, 0.3, 0, -0.5);
      wood.scale.setScalar(0.72);
      bigTree(wood);
      meadow(g, flat, [['p', 0.6, -2.7, 1.1], ['p', 2.0, -2.0, 1.2], ['m', 2.4, 0.4, 1], ['f', -2.4, 1.5, 1.3], ['f', 2.4, 1.6, 1.3], ['g', 0.9, 2.7], ['g', -1.3, 2.5]]);
      path(g);
      const c = { turtle: turtle(g, -0.6, 0, 1.3, 0.7, 1.35) };
      const flies = fireflies(g, 10);
      const dance = Array.from({ length: 9 }, () => { const b = group(g); ball(b, clay('#f4ffb0', { emissive: '#d8f06a', emissiveIntensity: 1 }), 0.035, 0, 0, 0).castShadow = false; b.halo = glow(b, '#e9ff9a', 0.55, 0.7); return b; });
      return { noMoon: true, view: NEAR, ...play(c, (t, calm) => {
        const k = clamp01(t / 2.2);
        c.turtle.root.position.x = mix(-0.6, 0, k);
        c.turtle.step(t, 3.2, 1 - at(t, 1.5, 0.7));
        c.turtle.look = 0.35 * at(t, 2.2, 1);
        c.turtle.face = Math.sin(t * 0.7) * 0.4 * at(t, 2.4, 1);
        flies(t, calm);
        dance.forEach((b, i) => {
          const a = (i / 9) * Math.PI * 2 + t * 0.5, r = 1.15 + (i % 3) * 0.2;
          b.position.set(Math.cos(a) * r, 1.15 + (i % 4) * 0.32 + Math.sin(t * 1.3 + i * 2) * 0.2, 1.2 + Math.sin(a) * r * 0.75);
          b.halo.material.opacity = calm ? 0.6 : 0.55 + Math.sin(t * 2 + i * 1.7) * 0.3;
        });
      }) };
    },
    // 4 The flowers are closing, but still smell sweet
    (g) => {
      island(g, flat);
      meadow(g, flat, woods);
      path(g);
      const c = { turtle: turtle(g, -1.9, 0, 1.4, 1.05, 1.3) };
      const spots = [[-0.4, 0.55, 1.05], [0.55, 0.75, 1.25], [1.45, 0.6, 1.1], [2.2, 1.1, 0.95], [0.75, 2.2, 0.9]];
      const buds = spots.map(([x, z, s]) => bloom(g, x, 0, z, s));
      const scent = [0, 1, 2, 3].map((i) => ball(g, clay('#ffc6dc', { transparent: true, opacity: 0.6, emissive: '#ff9fc4', emissiveIntensity: 0.4 }), 0.06, 0, 0, 0));
      scent.forEach((s) => (s.castShadow = false));
      return play(c, (t) => {
        const k = clamp01(t / 5);
        c.turtle.root.position.x = mix(-1.9, -0.85, k);
        c.turtle.step(t, 3.2, 1 - at(t, 4.3, 0.7));
        c.turtle.look = 0.22 * at(t, 5, 1);
        c.turtle.face = -0.4;
        c.turtle.sleep = 0.9 * at(t % 8, 5.8, 0.4) * (1 - at(t % 8, 7, 0.5)); // a deep, happy sniff
        buds.forEach((b, i) => {
          const shut = at(t, 1 + i * 1.1, 3.5);
          b.face.scale.set(1 - shut * 0.5, 1 - shut * 0.45, 1 + shut * 0.8);
          b.face.rotation.x = mix(0.35, -0.75, shut);
          b.rotation.z = Math.sin(t * 0.9 + i) * 0.05;
        });
        scent.forEach((s, i) => {
          const a = (t * 0.17 + i / 4) % 1;
          s.position.set(mix(0.6, 0.15, a) + Math.sin(a * 9 + i) * 0.1, 1.15 + a * 0.75, 1.15);
          s.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * at(t, 3, 1)));
        });
      });
    },
    // 5 A sky full of stars
    (g) => {
      const hill = mound(0.55, 3.0);
      island(g, hill);
      meadow(g, hill, [['p', -2.9, -0.5, 0.8], ['p', 2.9, -0.4, 0.8], ['f', -2.2, 1.6, 1.3], ['f', 2.1, 1.7, 1.3], ['g', -1.0, 2.6], ['g', 1.1, 2.6], ['g', 0.2, -2.5]]);
      const c = { turtle: turtle(g, -0.2, 0.5, 0.55, 0.45, 1.4) };
      const any = (n) => Math.abs((Math.sin(n * 12.9898 + 4) * 43758.5453) % 1); // scattered, but the same every time
      const stars = Array.from({ length: 26 }, (_, i) => {
        const s = group(g, (any(i) - 0.5) * 7.6, 2.3 + any(i + 40) * 2.2, -2.2);
        const r = 0.035 + (i % 4) * 0.013;
        ball(s, clay('#fff3c4', { emissive: '#ffd98a', emissiveIntensity: 1 }), r, 0, 0, 0).castShadow = false;
        s.halo = glow(s, '#ffe9a8', r * 9, 0.6);
        return s;
      });
      const shoot = group(g, 0, 0, -2);
      ball(shoot, clay('#fff3c4', { emissive: '#ffd98a', emissiveIntensity: 1 }), 0.06, 0, 0, 0).castShadow = false;
      for (let i = 0; i < 6; i++) glow(shoot, '#ffe9a8', 0.5 - i * 0.06, 0.6 - i * 0.09).position.set(-i * 0.14, i * 0.07, 0);
      return { noMoon: true, ...play(c, (t, calm) => {
        c.turtle.look = 0.55 * at(t, 0.8, 1.4);
        c.turtle.face = Math.sin(t * 0.4) * 0.25;
        stars.forEach((s, i) => (s.halo.material.opacity = calm ? 0.6 : 0.55 + Math.sin(t * 1.5 + i * 2.3) * 0.35));
        const a = clamp01(((t + 5) % 9) / 1.5);
        shoot.visible = !calm && a < 1;
        shoot.position.set(mix(-2.6, 2.4, a), mix(4.3, 2.7, a), -2);
        shoot.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI)));
      }) };
    },
    // 6 Home at last: a big yawn, and good night
    (g) => {
      room(g, { wall: '#6f9a8c', rug: '#d9a25f' });
      const b = bed(g, 0.45, 0.0, -0.25, '#e0916b');
      slab(g, '#8a6244', 0.6, 0.7, 0.55, -1.7, 0.35, -0.9);
      limb(g, '#e9dcc6', 0.05, [-1.7, 0.7, -0.9], [-1.7, 0.98, -0.9]);
      ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.7 }), 0.24, -1.7, 1.12, -0.9, 1, 0.8, 1);
      glow(g, '#ffc46b', 2.2, 0.35).position.set(-1.7, 1.15, -0.6);
      const c = { turtle: turtle(b, 0, 0.84, 0.05, 0.12, 1.05) };
      b.hump.visible = false;
      const yawn = yawner(c.turtle.muzzle, -0.1, 0.27, 0.085), z = zzz(g, 0.95, 2.05, 0.9, 0.85);
      return { view: NEAR, ...play(c, (t) => {
        c.turtle.look = 0.3 * at(t, 1, 0.6) * (1 - at(t, 3, 0.8));
        c.turtle.sleep = Math.max(0.6 * at(t, 1.2, 0.5), at(t, 3.6, 1.2));
        z(t, at(t, 5, 1));
      }, (t) => {
        const k = at(t, 1.2, 0.6) * (1 - at(t, 2.9, 0.6));
        yawn(k);
        c.turtle.smile.visible = k < 0.1;
      }) };
    },
  ];
});
