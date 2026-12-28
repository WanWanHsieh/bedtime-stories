// 3D scenes for 〈北風與太陽〉: the Wind pulls at a warm coat, the Sun only smiles at it.
Art3D.add('north-wind-and-sun', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, glow, tappable, sweat, heart, yawner, play, cloudKid, person, oak, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.35 });
  const GRASS = '#86ad55', COAT = '#b5523f';
  const land = (x, z) => flat(x, z) * 0.25;
  // Grass, a road along the front, some trees at the back.
  const road = (g, spots = []) => {
    island(g, land, GRASS);
    for (let i = 0; i < 14; i++) ball(g, COL.path, 0.3, -2.85 + i * 0.44, 0.015, 1.0 + Math.sin(i * 0.8) * 0.12, 1.25, 0.12, 1.2);
    meadow(g, land, [['g', -1.6, 2.7], ['g', 1.5, 2.6], ['s', 2.7, 1.9, 1], ...spots]);
  };
  const PINES = [['p', -2.7, -1.1, 1.05], ['p', -1.4, -2.4, 1.2], ['p', 0.4, -2.8, 1.1], ['p', 2.7, -1.0, 1.05]];

  // The North Wind: a grey-blue cloud. blow 0–1 = cheeks full and breath out of the mouth, cross 0–1 = brows down, tired 0–1.
  const wind = (g, x, y, z, size = 1, turn = 0.5) => {
    const w = cloudKid(g, 'wind', x, y, z, size);
    w.face = turn;
    w.body.children[0].material.color.set('#c3d2ec');
    const mouth = yawner(w.body, -0.07, 0.49, 0.12);
    const brows = [-1, 1].map((s) => { const b = group(w.body, s * 0.17, 0.2, 0.47); limb(b, '#5f6f9a', 0.02, [-0.07, 0, 0], [0.07, 0, 0]); return b; });
    const puff = [-1, 1].map((s) => ball(w.body, '#d6e1f4', 0.15, s * 0.29, -0.06, 0.38));
    // His breath: long pale lines from the mouth to the lower right.
    const skin = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true });
    const breath = Array.from({ length: 9 }, (_, i) => {
      const line = new T.CatmullRomCurve3([0, 1, 2, 3, 4].map((k) => new T.Vector3(k * 0.24, Math.sin(k * 1.4 + i) * 0.055, 0)));
      const m = mesh(new T.TubeGeometry(line, 20, 0.02, 6), skin.clone(), 0, 0, 0, g);
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    w.blow = 0; w.cross = 0; w.tired = 0;
    const live = w.update;
    w.update = (t) => {
      live(t);
      w.body.scale.multiplyScalar(1 + w.blow * 0.07 * (1 + Math.sin(t * 3) * 0.6) - w.tired * 0.14);
      mouth(Math.max(w.blow, w.tired * 0.55 * (0.6 + Math.sin(t * 2.6) * 0.4)));
      puff.forEach((p) => p.scale.setScalar(Math.max(0.001, w.blow)));
      brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * (0.45 * w.cross - 0.4 * w.tired); b.position.y = 0.21 - 0.03 * w.cross; });
      breath.forEach((m, i) => {
        const a = (t * 0.75 + i / 9) % 1, side = (i % 3) - 1;
        m.position.set(w.root.position.x + 0.45 + a * 3.6, w.root.position.y - 0.12 - a * (0.75 + side * 0.55), w.root.position.z + 0.55 + a * 0.7 + side * 0.2);
        m.rotation.z = -0.2 - side * 0.12;
        m.scale.setScalar(0.4 + a * 1.1);
        m.material.opacity = Math.sin(a * Math.PI) * 0.75 * w.blow;
      });
    };
    return w;
  };
  // The Sun with a face and slowly turning rays. shine 0–1, sleep 0–1, face, look.
  const sun = (g, x, y, z, size = 1) => {
    const root = group(g, x, y, z);
    root.scale.setScalar(size);
    const body = group(root), wheel = group(body);
    const skin = clay('#ffd75a', { emissive: '#ffb02e', emissiveIntensity: 0.55 });
    ball(body, skin, 0.62, 0, 0, 0).castShadow = false;
    for (let i = 0; i < 12; i++) {
      const r = group(wheel);
      r.rotation.z = (i / 12) * TAU;
      const m = mesh(softCone(0.13, i % 2 ? 0.3 : 0.42), skin, 0, 0.68, -0.05, r);
      m.castShadow = false;
      m.scale.z = 0.6;
    }
    const near = glow(body, '#ffe08a', 3, 0.5), far = glow(body, '#ffcf6a', 7, 0);
    near.position.z = far.position.z = -0.7;
    const eyes = [[-0.2, 0.08, 0.57], [0.2, 0.08, 0.57]].map((p) => {
      const e = group(body, ...p);
      ball(e, clay(COL.ink, { roughness: 0.25 }), 0.065, 0, 0, 0, 1, 1.2, 0.6);
      ball(e, new T.MeshBasicMaterial({ color: '#ffffff' }), 0.022, 0.02, 0.03, 0.035);
      return e;
    });
    const smile = mesh(new T.TorusGeometry(0.13, 0.02, 8, 24, Math.PI * 0.8), COL.ink, 0, -0.07, 0.6, body);
    smile.rotation.z = Math.PI * 1.1;
    for (const s of [-1, 1]) ball(body, clay(COL.blush, { transparent: true, opacity: 0.75 }), 0.09, s * 0.36, -0.08, 0.5, 1, 0.7, 0.35).castShadow = false;
    tappable(body, 'sun', 0.95);
    const a = { root, body, shine: 0, face: 0, look: 0, jump: -9, poke: (t) => (a.jump = t) };
    a.update = (t) => {
      const j = t - a.jump, k = j >= 0 && j < 1 ? Math.sin(j * Math.PI) : 0;
      body.position.y = Math.sin(t * 0.9) * 0.05 + k * 0.2;
      body.scale.setScalar(1 + a.shine * 0.1 + k * 0.12 + Math.sin(t * 1.6) * 0.012);
      body.rotation.set(-a.look, a.face, 0);
      wheel.rotation.z = t * 0.18;
      wheel.scale.setScalar(1 + a.shine * 0.14 + Math.sin(t * 2) * 0.03);
      near.material.opacity = 0.35 + a.shine * 0.4;
      far.material.opacity = a.shine * 0.4;
      eyes.forEach((e) => (e.scale.y = t % 4.4 > 4.28 ? 0.15 : 1));
    };
    return a;
  };
  // The man and his coat. man.coat(open 0–1, lift 0–1 = blown up at the back, t); man.wear(true / false)
  const traveller = (g, x, z, turn, size = 1.08) => {
    const a = person('man', g, x, 0, z, turn, size, { hair: '#5a3a28', top: '#e9dcc0', legs: '#4f5f7a' });
    const cloth = clay(COAT, { side: T.DoubleSide }), Y = 0.62;
    const halves = [-1, 1].map((s) => {
      const h = group(a.body, 0, Y + 0.4, -0.2);
      const m = mesh(new T.CylinderGeometry(0.25, 0.42, 0.88, 28, 1, true, s < 0 ? Math.PI : 0, Math.PI), cloth, 0, -0.44, 0.2, h);
      mesh(new T.TorusGeometry(0.42, 0.028, 8, 30, Math.PI), '#8f3d2f', 0, -0.88, 0.2, h).rotation.set(Math.PI / 2, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2);
      m.scale.z = 0.95;
      return h;
    });
    const parts = [...halves, ...a.arms.map((arm, i) => limb(arm, COAT, 0.1, [0, 0, 0], [(i ? 1 : -1) * 0.085, -0.3, 0.085]))];
    const collar = mesh(new T.TorusGeometry(0.21, 0.075, 12, 32), '#f2e3c6', 0, Y + 0.42, 0.01, a.body);
    collar.rotation.x = Math.PI / 2;
    parts.push(collar);
    a.wear = (on) => parts.forEach((p) => (p.visible = on));
    a.coat = (open, lift = 0, t = 0) => halves.forEach((h, i) => {
      const s = i ? 1 : -1;
      h.rotation.set(lift * (0.35 + Math.sin(t * 7 + i) * 0.12), s * (open * 0.75 + lift * 0.12 * (1 + Math.sin(t * 9 + i * 2))), 0);
    });
    a.coat(0);
    return a;
  };
  // The coat taken off, lying on the grass.
  const folded = (g, x, y, z) => {
    const f = group(g, x, y, z);
    slab(f, COAT, 0.72, 0.13, 0.52, 0, 0.08, 0, 0.06);
    slab(f, '#c4614d', 0.62, 0.11, 0.46, 0.02, 0.19, 0, 0.05);
    ball(f, '#f2e3c6', 0.1, 0, 0.25, -0.14, 2.2, 0.6, 0.8);
    return f;
  };
  // Leaves torn off a tree at x, y, z and carried away to the right.
  const leaves = (g, x, y, z, n = 14) => {
    const all = Array.from({ length: n }, (_, i) => ball(g, ['#7ab95f', '#a3c65a', '#e0b04a'][i % 3], 0.085, 0, 0, 0, 1.3, 0.25, 0.8));
    return (t, k) => all.forEach((m, i) => {
      const a = (t * (0.28 + (i % 4) * 0.03) + i / n) % 1, way = i * 2.4;
      m.position.set(x + Math.cos(way) * 0.6 + a * 4.6, y + Math.sin(way) * 0.5 - a * 1.4 + Math.sin(a * 9 + i) * 0.22, z + Math.sin(way * 1.7) * 0.6 + a * 0.9);
      m.rotation.set(t * 3 + i, t * 2 + i, 0);
      m.scale.set(1.3 * k, 0.25 * k, 0.8 * k).multiplyScalar(Math.min(1, a * 8, (1 - a) * 8)).addScalar(0.001);
    });
  };
  const DAY = { sky: 'day', noSun: true, view: NEAR };
  return [
    // 1 "I am the strongest!" "No, I am!"
    (g) => {
      road(g, [...PINES, ['f', -2.6, 1.9, 1.2], ['f', 0.6, 2.4, 1.2]]);
      const c = { wind: wind(g, -1.45, 2.35, 0.2, 1.25, 0.45), sun: sun(g, 1.5, 2.6, 0.2, 1.1) };
      return { ...DAY, ...play(c, (t) => {
        const n = t % 6, his = 1 - at(n, 2.7, 0.4) + at(n, 5.7, 0.3), hers = 1 - his;
        c.wind.cross = 0.7 + 0.3 * his;
        c.wind.root.position.set(-1.45 + 0.22 * his, 2.35 + Math.abs(Math.sin(t * 5)) * 0.1 * his, 0.2);
        c.wind.root.scale.setScalar(1.25 * (1 + 0.1 * his));
        c.sun.face = -0.45;
        c.sun.shine = 0.25 + 0.6 * hers;
        c.sun.root.position.set(1.5 - 0.22 * hers, 2.6 + Math.abs(Math.sin(t * 5)) * 0.1 * hers, 0.2);
      }) };
    },
    // 2 A man in a warm coat
    (g) => {
      road(g, [['p', -2.7, -1.1, 1.05], ['p', -1.4, -2.4, 1.2], ['p', 0.4, -2.8, 1.1], ['f', 0.8, 2.5, 1.2]]);
      const c = { wind: wind(g, -1.95, 2.6, -0.5, 0.95, 0.5), sun: sun(g, 1.95, 2.95, -0.5, 0.95), man: traveller(g, -2.4, 1.0, 1.2) };
      return { ...DAY, ...play(c, (t) => {
        const k = clamp01(t / 24), go = Math.min(1, k * 30, (1 - k) * 30);
        c.man.root.position.set(mix(-2.2, 0.6, k), 0, 1.0);
        c.man.step(t, 4.5, go);
        c.man.coat(0.06 + Math.sin(t * 4.5) * 0.04 * go);
        c.man.face = -0.5;
        c.wind.root.rotation.z = -0.1;
        c.wind.cross = 0.3;
        c.sun.look = -0.35; c.sun.face = -0.35;
        c.sun.shine = 0.35 + 0.25 * Math.sin(t * 1.3);
      }) };
    },
    // 3 The Wind blows and blows
    (g) => {
      road(g, [['p', 2.7, -1.1, 1.05], ['p', 1.6, -2.4, 1.2]]);
      const tree = oak(g, -0.7, -1.5, 1.1), off = leaves(g, -0.6, 2.7, -1.2);
      const c = { wind: wind(g, -2.15, 2.35, 0.5, 1.15, 0.7), man: traveller(g, 0.9, 1.0, 1.1) };
      return { ...DAY, sky: 'snow', ...play(c, (t) => {
        const n = t % 5, k = at(t, 0.8, 0.8) * (0.55 + 0.45 * Math.max(at(n, 3.6, 0.7), 1 - at(n, 2.0, 0.8)));
        c.wind.blow = k; c.wind.cross = 1;
        tree.rotation.z = -0.07 * k + Math.sin(t * 5) * 0.012 * k;
        off(t, at(t, 1.2, 1));
        c.man.coat(0.1 * k, k, t);
        c.man.root.rotation.z = -0.1 * k;
        c.man.step(t, 3, 0.35);
        c.man.hold = [[-0.08, 0.96, 0.28], [0.12, 0.87, 0.31]];
        c.man.look = -0.15 * k;
      }) };
    },
    // 4 The coat stays shut, the Wind gives up
    (g) => {
      road(g, [['p', 2.7, -1.1, 1.05], ['p', 1.6, -2.4, 1.2], ['p', -0.4, -2.7, 1.1]]);
      const c = { wind: wind(g, -1.8, 2.3, 0.3, 1.15, 0.6), man: traveller(g, 0.95, 1.0, -0.25, 1.2) };
      const drops = sweat({ head: c.wind.body }, 0.2, 0.4);
      return { ...DAY, sky: 'snow', ...play(c, (t) => {
        const k = at(t, 0.4, 0.8) * (1 - at(t, 4, 0.9)), out = at(t, 4.8, 1);
        c.wind.blow = k; c.wind.cross = 1 - out; c.wind.tired = out;
        c.wind.root.position.y = 2.3 - 0.35 * out;
        drops(t, out);
        c.man.coat(0, k * 0.5, t);
        c.man.hold = [[-0.05, 0.98, 0.36], [0.1, 0.86, 0.38]];
        c.man.root.position.x = 0.95 + Math.sin(t * 30) * 0.008 * (k + 0.4 * out);
        c.man.droop = 1;
        c.man.sleep = 0.35;
        c.man.look = -0.1;
      }) };
    },
    // 5 The Sun comes out, soft and warm
    (g) => {
      road(g, [...PINES, ['f', -2.5, 1.9, 1.3], ['f', -1.9, 0.1, 1.3], ['f', 0.4, 2.4, 1.3], ['f', 2.4, 0.2, 1.3], ['f', 1.9, 2.1, 1.3]]);
      const c = { sun: sun(g, 1.7, 2.9, -0.2, 1.15), man: traveller(g, -0.55, 1.05, 0.2, 1.2) };
      return { ...DAY, ...play(c, (t) => {
        const up = at(t, 0, 2), open = at(t, 3, 1.4);
        c.sun.root.position.y = mix(1.2, 2.9, up);
        c.sun.root.scale.setScalar(1.15 * mix(0.6, 1, up));
        c.sun.shine = 0.7 * up;
        c.sun.face = -0.5; c.sun.look = -0.2;
        c.man.coat(open);
        c.man.hold = open < 0.98 ? [[mix(-0.05, -0.34, open), 0.88, mix(0.36, 0.17, open)], [mix(0.1, 0.34, open), 0.86, mix(0.38, 0.17, open)]] : [[-0.34, 0.88, 0.17], [0.34, 0.86, 0.17]];
        c.man.face = 0.45 * at(t, 2, 0.8);
        c.man.look = 0.2 * at(t, 2, 0.8);
      }) };
    },
    // 6 "It is so hot!"
    (g) => {
      road(g, [['p', -2.8, -0.6, 1.0], ['p', 2.7, -1.0, 1.05], ['p', 1.4, -2.5, 1.15], ['f', 2.4, 0.2, 1.3], ['f', 1.3, 2.4, 1.3], ['f', -2.5, 1.9, 1.3]]);
      oak(g, -1.15, -0.95, 1.2);
      const c = { sun: sun(g, 1.75, 2.95, -0.2, 1.25), man: traveller(g, 0, 1, 0.3, 1.15) }, drops = sweat(c.man, 0.1, 0.1), heap = folded(g, 0.35, 0.02, 0.75);
      return { ...DAY, ...play(c, (t) => {
        const off = at(t, 2.0, 0.8), k = clamp01((t - 3) / 1.4), down = at(t, 4.5, 0.8);
        c.sun.shine = 1; c.sun.face = -0.5; c.sun.look = -0.2;
        c.man.wear(t < 2.4);
        c.man.coat(mix(0.6, 1.5, off));
        heap.visible = t >= 2.4;
        const fall = clamp01((t - 2.4) / 0.4);
        heap.position.y = 0.02 + (1 - fall * fall) * 0.7;
        c.man.root.position.set(mix(0.2, -0.75, k), 0, mix(1.35, 0.45, k));
        c.man.root.rotation.y = mix(mix(0.3, -2.2, at(t, 2.9, 0.4) * (1 - at(t, 4.2, 0.4))), 0.35, at(t, 4.2, 0.4));
        c.man.step(t, 7, Math.min(1, k * 8, (1 - k) * 8));
        c.man.sit = down;
        c.man.open = 0.7 * off * (1 - at(t, 2.7, 0.4));
        // Fans himself with one hand.
        const fan = at(t, 5.2, 0.6);
        c.man.hold = fan > 0 ? [null, [0.34 - 0.04 * fan + Math.sin(t * 7) * 0.05 * fan, mix(0.56, 1.2, fan) + Math.sin(t * 7) * 0.04 * fan, mix(0.14, 0.42, fan)]] : null;
        drops(t, at(t, 0.5, 0.8) * (1 - 0.5 * at(t, 8, 2)));
      }) };
    },
    // 7 The Sun has won
    (g) => {
      road(g, [['p', -2.8, -0.6, 1.0], ['p', 2.7, -1.0, 1.05], ['p', 1.4, -2.5, 1.15], ['f', 2.4, 0.2, 1.3], ['f', 1.3, 2.4, 1.3], ['f', -2.5, 1.9, 1.3], ['f', 0.5, 0.0, 1.3], ['f', -1.9, 0.6, 1.3]]);
      oak(g, -1.15, -0.95, 1.2);
      folded(g, 0.2, 0.02, 0.75);
      const c = { sun: sun(g, 1.7, 2.95, 0, 1.15), wind: wind(g, 2.65, 1.35, 0.1, 0.62, -0.5), man: traveller(g, -0.75, 0.45, 0.35, 1.15) }, love = heart(g, -0.05, 1.75, 0.8, 0.45);
      c.man.wear(false);
      c.man.sit = 1;
      return { ...DAY, ...play(c, (t) => {
        c.sun.shine = 0.65; c.sun.look = -0.15; c.sun.face = mix(-0.4, 0.35, at(t % 8, 3, 0.8) * (1 - at(t % 8, 6.6, 0.8)));
        c.wind.look = 0.3;
        c.man.sleep = at(t, 2.4, 1.6);
        c.man.hold = [[-0.12, 0.68, 0.32], [0.12, 0.68, 0.32]];
        love.scale.setScalar(Math.max(0.001, 0.45 * at(t, 1, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 1.75 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
  ];
});
