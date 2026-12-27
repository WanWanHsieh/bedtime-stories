// 3D scenes for 〈小熊的蜂蜜夢〉: Bear goes to bed hungry and dreams of a river of honey.
Art3D.add('bear-honey-dream', ({ T, COL, TAU, smooth, mix, clay, mesh, group, ball, limb, zzz, glow, play, bear, slab, room, bed, honeyPot, HONEY, thought, rename, yawner, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const lamp = (g, x, z) => {
    const l = group(g, x, 0, z);
    slab(l, '#8a6244', 0.75, 0.7, 0.65, 0, 0.35, 0, 0.07);
    limb(l, '#f4e6d0', 0.05, [0, 0.72, 0], [0, 0.98, 0]);
    mesh(new T.CylinderGeometry(0.17, 0.29, 0.36, 28), clay('#ffe2a0', { emissive: '#ffb84d', emissiveIntensity: 0.8 }), 0, 1.15, 0, l).castShadow = false;
    glow(l, '#ffc46b', 2.2, 0.3).position.set(0, 1.15, 0.1);
    const light = new T.PointLight('#ffc46b', 5, 6, 1.6);
    light.position.set(0, 1.5, 0.3);
    l.add(light);
    return l;
  };
  // Bear tucked in; leaning back on the pillow.
  const tuckedIn = (b, size = 1) => {
    const a = bear(b, 0, 0.12, -0.5, 0, 0.82 * size);
    a.root.rotation.x = -0.22;
    return a;
  };
  const mama = (g, x, z, turn, size) => {
    const m = rename(bear(g, x, 0, z, turn, size), 'mama');
    ball(m.body, '#f08fa6', 0.5, 0, 0.62, 0.2, 0.98, 1.02, 0.84); // apron
    for (const s of [-1, 1]) ball(m.head, '#f08fa6', 0.13, 0.36 + s * 0.12, 0.5, 0.12, 1.1, 0.8, 0.6);
    ball(m.head, '#ffd47a', 0.06, 0.36, 0.5, 0.2);
    return m;
  };
  // A winding river of honey, width(k) wide from start to end; flow(t) moves the shine along it.
  const river = (g, points, width, sy, sz = 1) => {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    const holder = group(g);
    const skin = clay('#f6b32c', HONEY), drop = new T.SphereGeometry(1, 20, 12); // one small ball, used many times
    for (let i = 0; i <= 60; i++) {
      const p = path.getPointAt(i / 60);
      const m = mesh(drop, skin, p.x, p.y, p.z, holder);
      m.scale.set(1, sy, sz).multiplyScalar(width(i / 60));
      m.castShadow = false;
    }
    const light = new T.MeshBasicMaterial({ color: '#ffe9a6' });
    const shine = Array.from({ length: 9 }, () => mesh(drop, light, 0, 0, 0, holder));
    shine.forEach((s) => (s.castShadow = false));
    return (t) => shine.forEach((s, i) => {
      const k = (t * 0.05 + i / shine.length) % 1;
      path.getPointAt(k, s.position);
      const r = width(k), side = Math.sin(i * 2.4) * r * 0.45;
      // Lying on the ground the shine is on top; in the dream picture it is in front.
      if (sz === 1) { s.position.y += r * sy; s.position.z += side; } else { s.position.z += r * sz; s.position.x += side; }
      s.scale.set(0.29, 0.064, 0.096).multiplyScalar(Math.max(0.001, Math.sin(k * Math.PI) * r));
    });
  };
  return [
    // 1 "Grumble, grumble," said his tummy
    (g) => {
      room(g);
      bed(g, 1.45, -0.9, -0.35);
      lamp(g, -2.3, -1.3);
      const c = { bear: bear(g, -0.75, 0, 0.9, 0.2, 1.1) };
      // Little waves come out of the tummy with every grumble.
      const waves = [0, 1, 2, 3].map((i) => {
        const m = mesh(new T.TorusGeometry(0.3, 0.022, 8, 24, Math.PI * 0.55), new T.MeshBasicMaterial({ color: '#ffe9c0', transparent: true }), 0, 0, 0, g);
        m.castShadow = m.receiveShadow = false;
        m.userData.side = i % 2 ? 1 : -1;
        return m;
      });
      const rumble = (t) => { const a = t % 3.6; return a > 0.8 && a < 2.4 ? Math.sin(((a - 0.8) / 1.6) * Math.PI) : 0; };
      return play(c, (t) => {
        c.bear.look = -0.3 * rumble(t) - 0.05;
        c.bear.droop = 0.4;
        waves.forEach((m, i) => {
          const a = Math.max(0, ((t % 3.6) - 0.9 - (i >> 1) * 0.4) / 1.1), on = a > 0 && a < 1 ? Math.sin(a * Math.PI) : 0;
          const s = m.userData.side;
          m.rotation.z = (s > 0 ? 0 : Math.PI) - Math.PI * 0.275;
          m.position.set(-0.6 + s * (0.55 + a * 0.4), 0.78, 1.65);
          m.scale.setScalar(0.8 + Math.min(1, a) * 0.7);
          m.material.opacity = on;
        });
      }, (t) => {
        const k = rumble(t);
        c.bear.body.scale.x *= 1 + Math.sin(t * 24) * 0.02 * k;
        c.bear.body.scale.y *= 1 - Math.sin(t * 24) * 0.012 * k;
      });
    },
    // 2 Soon he was fast asleep
    (g) => {
      room(g);
      const b = bed(g, 0.35, 0.1, -0.22);
      lamp(g, -1.75, -1.1);
      const c = { bear: tuckedIn(b, 1.05) };
      const z = zzz(g, 1.0, 2.1, 0.2, 0.9);
      return play(c, (t) => {
        c.bear.sleep = at(t, 1.6, 2.6);
        z(t, at(t, 4, 1));
      }, (t) => { b.hump.scale.y = 0.62 + Math.sin(t * 1.3) * 0.02; });
    },
    // 3 In his dream there was a river of honey
    (g) => {
      room(g);
      const b = bed(g, -1.35, 0.35, 0.2);
      const c = { bear: tuckedIn(b, 1) };
      c.bear.sleep = 1;
      const dream = thought(g, 1.35, 2.35, 0.6, 1.15, [-0.75, 1.75, 0.3]);
      // Green hills with the river winding down towards us.
      ball(dream, '#6fae6a', 0.75, -0.45, -0.38, 0.1, 1, 0.62, 0.2);
      ball(dream, '#83bd74', 0.8, 0.42, -0.42, 0.12, 1, 0.62, 0.2);
      const flow = river(dream, [[0.02, 0.02, 0.2], [0.3, -0.12, 0.24], [-0.2, -0.36, 0.28], [0.12, -0.72, 0.3]], (k) => 0.05 + k * 0.2, 0.7, 0.25);
      const pot = honeyPot(dream, 0.72, -0.12, 0.35, 0.5);
      ball(dream, new T.MeshBasicMaterial({ color: '#ffd36b' }), 0.17, -0.5, 0.42, 0.2, 1, 1, 0.3).castShadow = false;
      return { noMoon: true, ...play(c, (t) => {
        dream.show(t, at(t, 0.8, 2.2));
        pot.rotation.z = Math.sin(t * 1.2) * 0.08;
        flow(t * 1.6);
      }) };
    },
    // 4 By the river he ate and ate
    (g) => {
      island(g, flat, '#6fa35a');
      meadow(g, flat, [['p', -2.7, -0.7, 1.05], ['p', -1.6, -2.1, 1.3], ['p', 0.4, -2.6, 1.1], ['p', 2.8, -0.9, 1.0], ['p', 1.6, -1.9, 1.2], ['f', -2.6, 0.7, 1.3], ['f', 2.9, 0.8, 1.3], ['f', 1.3, -0.6, 1.3], ['m', -1.9, 0.0, 1]]);
      const flow = river(g, [[2.3, 0.02, -1.1], [2.15, 0.03, 0.2], [1.55, 0.04, 1.35], [0.3, 0.04, 2.0], [-1.1, 0.03, 2.1], [-1.95, -0.02, 2.4], [-2.25, -0.3, 2.62]], (k) => 0.22 + k * 0.26, 0.2);
      for (const [d, len, r] of [[0, 1.0, 0.2], [0.26, 0.7, 0.17], [-0.24, 0.6, 0.16]]) limb(g, clay('#f6b32c', HONEY), r, [-2.26 + d, -0.3, 2.64 + d * 0.85], [-2.27 + d, -0.3 - len, 2.66 + d * 0.85]); // the honey falls over the edge
      const c = { bear: bear(g, -0.65, 0, 0.65, 0.2, 1.2) };
      const pot = honeyPot(g, 0.62, 0, 0.85, 1.0);
      const yum = yawner(c.bear.head, -0.2, 0.54, 0.075);
      const honey = ball(c.bear.body, clay('#f6b32c', HONEY), 0.13, 0, 0, 0);
      const drops = Array.from({ length: 10 }, () => glow(g, '#ffe08a', 0.3, 0));
      return { sky: 'gold', ...play(c, (t, calm) => {
        const a = (t * 0.55 + 0.5) % 1, k = Math.sin(a * Math.PI);
        c.bear.reach = k * 0.62;
        c.bear.look = k * 0.12;
        yum(a > 0.35 && a < 0.8 ? Math.abs(Math.sin((a - 0.35) * 14)) * 0.9 : 0);
        honey.position.set(0, mix(0.62, 1.32, k), mix(0.75, 0.78, k));
        honey.scale.setScalar(a < 0.5 ? smooth(a * 6) + 0.001 : Math.max(0.001, 1 - (a - 0.5) * 5));
        pot.rotation.z = Math.sin(t * 1.7) * 0.03;
        flow(t);
        drops.forEach((d, i) => {
          const b = i * 2.4 + t * 0.15;
          d.position.set(Math.cos(b) * (1.4 + (i % 4) * 0.5), 1 + (i % 5) * 0.55 + Math.sin(t * 0.6 + i) * 0.2, Math.sin(b) * 1.6);
          d.material.opacity = calm ? 0.5 : 0.35 + 0.3 * Math.sin(t * 1.5 + i * 2);
        });
      }, () => { for (const m of c.bear.body.children) if (m.isGroup && m !== c.bear.head) m.rotation.z = Math.sign(m.position.x) * -0.45 * c.bear.reach; }) };
    },
    // 5 Mama made honey toast
    (g) => {
      room(g, { wall: '#f3d9a8', floor: '#c08e62', rug: '#8cc5a8', day: true });
      const c = { bear: bear(g, -1.75, 0, 0.75, 0.55, 0.95), mama: mama(g, 1.85, -0.35, -0.35, 1.25) };
      const top = 0.92;
      mesh(new T.CylinderGeometry(0.98, 0.98, 0.12, 48), '#a06f49', 0.1, top - 0.06, 0.75, g);
      mesh(new T.CylinderGeometry(0.13, 0.32, top - 0.1, 20), '#8a6244', 0.1, (top - 0.1) / 2, 0.75, g);
      mesh(new T.CylinderGeometry(0.42, 0.34, 0.05, 36), '#ffffff', -0.15, top + 0.03, 0.95, g);
      const toast = group(g, -0.15, top + 0.12, 0.95);
      toast.rotation.set(-1.15, 0, 0.15);
      slab(toast, '#c98645', 0.5, 0.46, 0.12, 0, 0, 0, 0.05);
      ball(toast, '#c98645', 0.15, -0.13, 0.22, 0, 1.15, 0.8, 0.4);
      ball(toast, '#c98645', 0.15, 0.13, 0.22, 0, 1.15, 0.8, 0.4);
      slab(toast, clay('#f6b32c', HONEY), 0.38, 0.38, 0.05, 0, 0.02, 0.06, 0.02);
      honeyPot(g, 0.6, top, 0.6, 0.62);
      const steam = [0, 1, 2, 3].map(() => glow(g, '#fff6e0', 0.5, 0));
      let hop = false;
      return { sky: 'day', ...play(c, (t) => {
        steam.forEach((s, i) => {
          const a = (t * 0.22 + i / 4) % 1;
          s.position.set(-0.15 - a * 1.0 + Math.sin(a * 7 + i) * 0.1, top + 0.25 + Math.sin(a * 2) * 0.75, 1.0);
          s.material.opacity = Math.sin(a * Math.PI) * 0.5;
        });
        c.bear.sleep = 1 - at(t, 0.6, 1.2);
        // Sniff, sniff … and a happy hop.
        c.bear.look = at(t, 1.8, 0.5) * (1 - at(t, 4, 0.6)) * (0.28 + Math.sin(t * 9) * 0.05);
        if (!hop && t > 4.6) { c.bear.poke(t); hop = true; }
        c.bear.reach = at(t, 4.5, 0.5) * 0.45;
        c.mama.face = -0.45;
        c.mama.look = -0.08;
      }) };
    },
    // 6 A happy tummy: "Good night, Mama"
    (g) => {
      room(g);
      const b = bed(g, -0.75, 0.3, 0.12);
      const l = lamp(g, -2.4, -0.9);
      l.scale.setScalar(0.95);
      const c = { bear: tuckedIn(b, 1), mama: mama(g, 1.55, 0.1, -0.5, 1.2) };
      honeyPot(g, 0.95, 0, 1.75, 0.6);
      const z = zzz(g, -0.3, 2.1, 0.3, 0.75);
      return play(c, (t) => {
        const off = at(t, 4, 2.6);
        c.bear.face = 0.5 * (1 - off);
        c.bear.look = 0.1;
        c.bear.sleep = off;
        c.mama.face = -0.4;
        c.mama.look = -0.12 - Math.max(0, Math.sin((t - 2) * 2)) * 0.1 * (t > 2 && t < 5.2 ? 1 : 0); // nods good night
        z(t, at(t, 6.3, 1));
      });
    },
  ];
});
