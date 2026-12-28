// 3D scenes for 〈小鯨魚的歌〉: a soft song that makes the fish, the sailors and even the moon sleepy.
Art3D.add('little-whale-song', ({ T, COL, smooth, mix, clay, mesh, group, ball, softCone, curve, tappable, zzz, notes, yawner, rename, play, mouse, moonKid, whale, sea, sailboat, ride }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const float = (w, water, t, x, z, up = 0.2) => w.root.position.set(x, water.level(x, z, t) + up, z);
  // Rings on the water round a swimmer.
  const rings = (g, r = 1) => {
    const all = [0, 1, 2].map(() => {
      const m = mesh(new T.TorusGeometry(1, 0.018, 6, 48), new T.MeshBasicMaterial({ color: '#dff0ff', transparent: true }), 0, 0, 0, g);
      m.rotation.x = Math.PI / 2;
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    return (t, water, x, z, k = 1) => all.forEach((m, i) => {
      const a = (t * 0.22 + i / 3) % 1;
      m.position.set(x, water.level(x, z, t) + 0.03, z);
      m.scale.setScalar(r * (0.75 + a * 0.55));
      m.material.opacity = Math.sin(a * Math.PI) * 0.4 * k;
    });
  };
  // A small fish looking out of the water, facing +z.
  const fish = (g, name, color, x, z, turn) => {
    const root = group(g, x, 0, z), body = group(root);
    root.rotation.y = turn;
    root.scale.setScalar(1.55);
    ball(body, color, 0.24, 0, 0, 0, 0.8, 1, 1.35);
    ball(body, '#fff0dc', 0.18, 0, -0.07, 0.08, 0.85, 0.9, 1.3);
    const tail = group(body, 0, 0, -0.3);
    for (const s of [-1, 1]) ball(tail, color, 0.13, 0, s * 0.09, -0.1, 0.3, 0.8, 1).rotation.x = s * 0.6;
    const top = mesh(softCone(0.1, 0.22), color, 0, 0.19, -0.05, body);
    top.scale.x = 0.35;
    top.rotation.x = -0.5;
    const eyes = [-1, 1].map((s) => {
      const e = group(body, s * 0.105, 0.07, 0.235);
      ball(e, clay(COL.ink, { roughness: 0.25 }), 0.036, 0, 0, 0, 1, 1.2, 0.7);
      ball(e, new T.MeshBasicMaterial({ color: '#ffffff' }), 0.012, 0.012, 0.018, 0.024);
      return e;
    });
    const shut = [-1, 1].map((s) => curve(body, s * 0.105, 0.08, 0.262, 0.036, true, 0.009));
    const gape = yawner(body, -0.05, 0.3, 0.05);
    tappable(body, name, 0.42);
    const f = { root, sleep: 0, yawn: 0, jump: -9, poke: (t) => (f.jump = t) };
    f.update = (t) => {
      const j = t - f.jump, k = j >= 0 && j < 0.9 ? Math.sin((j / 0.9) * Math.PI) : 0;
      body.position.y = Math.sin(t * 1.5 + x * 4) * 0.03 + k * 0.5;
      body.rotation.set(-0.3 - f.yawn * 0.15 - k * 0.4, 0, Math.sin(t * 1.2 + x) * 0.08 + f.sleep * 0.15);
      tail.rotation.y = Math.sin(t * mix(5, 1.4, f.sleep) + x) * 0.45;
      const closed = f.sleep > 0.7;
      eyes.forEach((e) => { e.visible = !closed; e.scale.y = 1 - Math.max(f.sleep, f.yawn * 0.7) * 0.8; });
      shut.forEach((e) => (e.visible = closed));
      gape(f.yawn);
    };
    return f;
  };
  const hat = (a) => {
    const h = group(a.head, 0, 0.27, 0.02);
    h.rotation.x = -0.1;
    mesh(new T.CylinderGeometry(0.17, 0.17, 0.09, 28), '#ffffff', 0, 0, 0, h);
    mesh(new T.CylinderGeometry(0.174, 0.174, 0.035, 28), '#4a78c0', 0, -0.03, 0, h);
    ball(h, '#ffffff', 0.21, 0, 0.07, 0, 1, 0.4, 1);
  };
  return [
    // 1 Wendy in the deep blue sea
    (g) => {
      const water = sea(g, 0.8), ring = rings(g, 1.35);
      const c = { whale: whale(g, 0, 0, 0, 0, 1.2) };
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        water.draw(t);
        // A slow round, always coming back to look at us.
        const a = Math.sin(t * 0.28) * 0.9, x = Math.sin(a) * 1.0;
        float(c.whale, water, t, x, 0.3, 0.24);
        c.whale.root.rotation.y = 0.15 + Math.cos(t * 0.28) * 0.6;
        c.whale.swim = 0.7;
        c.whale.look = 0.08 + 0.12 * at(t, 1, 1);
        c.whale.spout = at(t, 1.6, 0.6) * (1 - at(t, 4.4, 0.8));
        ring(t, water, x, 0.3);
      }) };
    },
    // 2 The moon rises, and Wendy sings
    (g) => {
      const water = sea(g, 0.5), ring = rings(g, 1.25);
      const c = { whale: whale(g, -0.7, 0.2, 0.3, 0.5, 1.15), moonKid: moonKid(g, 1.9, 0, -2.6, 0.72) };
      const song = notes(g, [0.2, 1.1, 1.3], [2.0, 2.9, 0.6], 5);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        float(c.whale, water, t, -0.7, 0.3, 0.24);
        ring(t, water, -0.7, 0.3);
        c.moonKid.root.position.y = mix(-0.6, 3.05, at(t, 0, 4.5));
        c.moonKid.warm = 0.5;
        c.moonKid.look = -0.15;
        const lift = at(t, 3.2, 1.4);
        c.whale.look = 0.05 + 0.33 * lift;
        c.whale.sing = at(t, 4.4, 0.6);
        song(t, at(t, 4.6, 1));
      }) };
    },
    // 3 The little fish yawn
    (g) => {
      const water = sea(g, 0.7), ring = rings(g, 0.95);
      const c = {
        whale: whale(g, -1.15, 0.2, -0.9, 0.6, 0.85),
        fish1: fish(g, 'fish1', '#f4a65a', -1.1, 1.55, 0.25), fish2: fish(g, 'fish2', '#f58fb0', 0.15, 1.75, 0),
        fish3: fish(g, 'fish3', '#ffd15c', 1.35, 1.5, -0.3), fish4: fish(g, 'fish4', '#ffb07a', 1.2, -0.1, -0.3),
      };
      const song = notes(g, [-0.5, 1.0, -0.1], [2.0, 1.7, 0.9], 5);
      const all = [c.fish1, c.fish2, c.fish3, c.fish4];
      return { view: NEAR, ...play(c, (t) => {
        water.draw(t);
        float(c.whale, water, t, -1.15, -0.9, 0.16);
        ring(t, water, -1.15, -0.9);
        c.whale.look = 0.25;
        c.whale.sing = 1;
        song(t, at(t, 0.2, 1));
        all.forEach((f, i) => {
          const x = f.root.position.x, z = f.root.position.z, s = 1.6 + i * 0.9;
          f.root.position.y = mix(-0.7, water.level(x, z, t) + 0.17, at(t, 0.3 + i * 0.35, 1));
          f.yawn = at(t, s, 0.6) * (1 - at(t, s + 1.5, 0.6));
          f.sleep = at(t, s + 2, 1);
        });
      }) };
    },
    // 4 "I feel so sleepy," said one sailor
    (g) => {
      const water = sea(g, 0.9), ring = rings(g, 1.0);
      const b = sailboat(g, 1.25);
      const c = { whale: whale(g, -1.6, 0.2, 0.0, 0.75, 0.9), mouse: mouse(b, -0.42, 0.22, 0.08, 0.1, 0.8), mouse2: rename(mouse(b, 0.42, 0.22, 0.08, -0.15, 0.8), 'mouse2') };
      hat(c.mouse);
      hat(c.mouse2);
      const yawn = yawner(c.mouse2.head, -0.13, 0.33, 0.06);
      const song = notes(g, [-0.9, 1.1, 0.8], [0.7, 2.3, 1.1], 4);
      return { view: NEAR, ...play(c, (t) => {
        water.draw(t);
        float(c.whale, water, t, -1.6, 0, 0.17);
        ring(t, water, -1.6, 0);
        ride(b, water, t, 1.35, 0.75);
        c.whale.look = 0.25;
        c.whale.sing = 1;
        song(t, at(t, 0.2, 1));
        c.mouse.face = -0.4 * at(t, 1, 0.8);
        c.mouse.look = 0.12;
        c.mouse.sleep = 0.4 * at(t, 6, 1.5);
        const n = t % 6.5, y = at(n, 2.6, 0.6) * (1 - at(n, 4.4, 0.6));
        yawn(y);
        c.mouse2.look = 0.3 * y;
        c.mouse2.reach = 0.35 * y;
        c.mouse2.sleep = Math.max(0.55 * at(t, 2.6, 1), 0.7 * y);
      }) };
    },
    // 5 Even the moon felt sleepy
    (g) => {
      const water = sea(g, 0.5), ring = rings(g, 1.0);
      const c = { whale: whale(g, 0, 0.2, 0.9, -0.25, 0.95), moonKid: moonKid(g, 0.5, 2.95, -1.8, 1.2) };
      const song = notes(g, [-0.35, 1.1, 1.8], [-1.7, 3.1, 0.2], 4);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        float(c.whale, water, t, 0, 0.9, 0.2);
        ring(t, water, 0, 0.9);
        c.whale.sing = 0.8;
        c.whale.look = 0.25;
        song(t, 0.8);
        // Heavy, open again, heavy … and shut.
        c.moonKid.sleep = Math.max(0.6 * at(t, 1.2, 1.4) * (1 - 0.6 * at(t, 3.2, 0.7)), at(t, 4.6, 2.6));
        c.moonKid.look = -0.22;
        c.moonKid.warm = 0.6 - 0.4 * at(t, 5, 3);
      }) };
    },
    // 6 One last note
    (g) => {
      const water = sea(g, 0.35), ring = rings(g, 1.4);
      const c = { whale: whale(g, -0.3, 0.2, 0.45, 0.4, 1.25), moonKid: moonKid(g, 1.95, 3.1, -2.5, 0.68) };
      const last = notes(g, [0.35, 1.2, 1.6], [1.6, 2.9, 0.8], 1), z = zzz(g, 0.35, 1.5, 1.2, 1);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        float(c.whale, water, t, -0.3, 0.45, 0.34);
        ring(t, water, -0.3, 0.45, 0.6);
        c.whale.sing = 1 - at(t, 2.2, 0.8);
        c.whale.look = 0.25 * (1 - at(t, 2.8, 1.5));
        c.whale.sleep = at(t, 3.4, 1.8);
        c.moonKid.sleep = 1;
        c.moonKid.warm = 0.2;
        last(t + 0.4, 1 - at(t, 5.3, 0.1));
        z(t, at(t, 5.6, 1.2));
      }) };
    },
  ];
});
