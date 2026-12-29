// 3D scenes for 〈父子騎驢〉: a miller and his son do what everybody tells them, until their donkey has had enough.
Art3D.add('miller-son-donkey', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, heart, sign, sweat, water, ripples, yawner, play, person, donkey, grip, cottage, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11.4, look: 1.4 });
  const GREEN = '#7fae52', UP = new T.Vector3(0, 1, 0);
  const ROAD = 0.05, BACK = 1.34, D = 0.85; // height of the road, of the donkey's back, and the size of the donkey
  // A band over the whole island, from edge to edge: the road (left to right) or the river (back to front).
  const band = (g, mid, half, y, material, across) => {
    const pos = [], index = [], N = 40, M = 8;
    for (let i = -2; i <= N + 2; i++) for (let j = 0; j <= M; j++) {
      const u = clamp01(i / N) * 2 - 1, out = Math.max(0, -i, i - N), side = (j / M * 2 - 1) * half;
      let a = u * 3.2;
      for (let n = 0; n < 3; n++) a = u * Math.sqrt(3.48 * 3.48 - Math.pow(mid(a) + side, 2));
      const b = mid(a) + side, far = a + Math.sign(u) * out * 0.05, h = out === 2 ? (across ? -0.75 : -0.24) : out ? 0 : y;
      pos.push(...(across ? [b, h, far] : [far, h, b]));
      if (i < N + 2 && j < M) { const p = (i + 2) * (M + 1) + j; index.push(p, p + 1, p + M + 1, p + 1, p + M + 2, p + M + 1); }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    if (across) { const n = geo.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); index.reverse(); geo.setIndex(index); }
    mesh(geo, clay(material.color, { roughness: 0.95, side: T.DoubleSide, ...material }), 0, 0, 0, g).castShadow = false;
  };
  const way = (x) => 0.55 + 0.12 * Math.sin(x * 0.9);
  const land = (x, z) => flat(x, z) * 0.4 * smooth((Math.abs(z - way(x)) - 1.2) / 0.5);
  const windmill = (g, x, z, turn, size) => {
    const m = group(g, x, 0, z);
    m.rotation.y = turn;
    m.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.55, 0.85, 2.1, 36), '#f5e8d0', 0, 1.0, 0, m);
    mesh(softCone(0.74, 0.7), '#c9604f', 0, 2.0, 0, m);
    slab(m, '#8a5a3c', 0.46, 0.75, 0.12, 0, 0.38, 0.77, 0.08);
    slab(m, new T.MeshBasicMaterial({ color: '#ffd98a' }), 0.28, 0.3, 0.08, 0, 1.25, 0.68, 0.04);
    const sails = group(m, 0, 1.95, 0.8);
    limb(m, '#8a5a3c', 0.06, [0, 1.95, 0.3], [0, 1.95, 0.8]);
    ball(sails, '#8a5a3c', 0.1, 0, 0, 0.02);
    for (let i = 0; i < 4; i++) {
      const s = group(sails);
      s.rotation.z = (i * Math.PI) / 2;
      limb(s, '#8a5a3c', 0.03, [0, 0, 0], [0, 1.15, 0]);
      slab(s, '#fffaf0', 0.3, 0.8, 0.04, 0.17, 0.72, 0, 0.015);
    }
    return (t) => (sails.rotation.z = t * 0.5);
  };
  const talker = (a, y = -0.14, z = 0.33) => { a.say = yawner(a.head, y, z, 0.085); a.say(0); return a; };
  const father = (g, size = 1.15) => talker(person('father', g, 0, ROAD, 0, 0, size, { hair: '#7a4a2e', beard: '#7a4a2e', top: '#f0e8d8', legs: '#5f7ba8', hat: '#e6c98a' }), -0.13, 0.4);
  const son = (g) => talker(person('son', g, 0, ROAD, 0, 0, 0.85, { hair: '#7a4a2e', top: '#d9604f', legs: '#4f6a9a' }));
  const folk = (g, name, x, z, turn, size, look) => talker(person(name, g, x, Math.max(land(x, z), 0), z, turn, size, look), look.beard ? -0.13 : -0.14, look.beard ? 0.4 : 0.33);
  const stand = (a, x, z, turn, y = ROAD) => { a.root.position.set(x, y, z); a.root.rotation.y = turn; };
  // The saddle place of the donkey: along 0 = middle of the back, + = towards the head. Returns [x, y, z] for a rider's feet.
  const saddle = (d, along, size) => {
    const p = d.root.position, r = d.root.rotation.y;
    return [p.x + Math.sin(r) * along * D, p.y + BACK * D - 0.35 * size, p.z + Math.cos(r) * along * D];
  };
  const seat = (a, place) => a.root.position.set(...place);
  const arc = (from, to, k, h) => from.map((v, i) => mix(v, to[i], k) + (i === 1 ? Math.sin(k * Math.PI) * h : 0));
  // The halter, and a rope from it to a place in the picture: draw(x, y, z)
  const halter = (g, d) => {
    const ring = mesh(new T.TorusGeometry(0.235, 0.022, 10, 36), '#b0563f', 0, -0.13, 0.26, d.head);
    ring.rotation.x = 0.25;
    ring.scale.set(1.03, 0.97, 1);
    const line = mesh(new T.CylinderGeometry(0.018, 0.018, 1, 10), '#c99a5a', 0, 0, 0, g), a = new T.Vector3(), b = new T.Vector3(), v = new T.Vector3();
    return (x, y, z) => {
      d.head.updateWorldMatrix(true, false);
      g.worldToLocal(d.head.localToWorld(a.set(0, -0.36, 0.27)));
      b.set(x, y, z);
      line.position.copy(a).add(b).multiplyScalar(0.5);
      v.copy(b).sub(a);
      line.scale.y = v.length();
      line.quaternion.setFromUnitVectors(UP, v.normalize());
    };
  };
  const DOTS = [['f', -1.5, 2.55, 1.2], ['f', 1.9, 2.3, 1.2], ['g', -0.4, 2.9], ['g', 0.9, 2.8], ['s', -2.6, 1.9, 1]];
  const country = (g, spots = []) => {
    island(g, land, GREEN);
    band(g, way, 0.95, ROAD, { color: '#dcbf8c' });
    meadow(g, land, [...DOTS, ...spots]);
  };
  // Hands on the donkey's neck, as a rider holds on.
  const ON = [[-0.16, 0.72, 0.42], [0.16, 0.72, 0.42]];
  const chat = (t, i = 0) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5 + i * 2));
  const words = (g, x, y, z) => { const m = sign(g, '!', 0.5); return (t, k) => { m.position.set(x, y + Math.sin(t * 2) * 0.05, z); m.material.opacity = k; }; };

  // ---------- The river, for the pages with the bridge ----------
  const mid = (z) => 0.1 * Math.sin(z * 1.2), WET = 0.95, DECK = 0.34, BZ = -0.75;
  const shore = (x, z) => flat(x, z) * 0.4 * smooth((Math.abs(x - mid(z)) - WET - 0.1) / 0.6);
  const river = (g, spots) => {
    island(g, shore, GREEN);
    band(g, mid, WET, 0.07, { color: '#4f9fcf', roughness: 0.25, emissive: '#1f5f96', emissiveIntensity: 0.35 }, true);
    for (const s of [-1, 1]) {
      const bank = Array.from({ length: 25 }, (_, i) => { const u = i / 12 - 1; let z = u * 3.2; for (let n = 0; n < 3; n++) z = u * Math.sqrt(3.42 * 3.42 - Math.pow(mid(z) + s * WET, 2)); return new T.Vector3(mid(z) + s * WET, 0.03, z); });
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bank), 60, 0.06, 8), '#b79a6a', 0, 0, 0, g);
    }
    meadow(g, shore, spots);
    // The bridge: planks, legs in the water, and a rail at the back only, so nobody is hidden.
    for (let i = 0; i < 17; i++) slab(g, i % 2 ? '#a8744a' : '#b98556', 0.27, 0.1, 1.5, -2.24 + i * 0.28, DECK - 0.05, BZ, 0.03);
    for (const x of [-2.1, -1, 0, 1, 2.1]) {
      limb(g, '#8a5a3c', 0.05, [x, DECK - 0.05, BZ - 0.72], [x, DECK + 0.72, BZ - 0.72]);
      if (Math.abs(x) === 1) for (const z of [BZ - 0.6, BZ + 0.6]) limb(g, '#8a5a3c', 0.08, [x * 0.8, -0.1, z], [x * 0.8, DECK - 0.1, z]);
    }
    limb(g, '#a8744a', 0.05, [-2.2, DECK + 0.72, BZ - 0.72], [2.2, DECK + 0.72, BZ - 0.72]);
    for (const s of [-1, 1]) slab(g, '#b98556', 0.5, 0.1, 1.5, s * 2.55, DECK - 0.17, BZ, 0.03).rotation.z = -s * 0.5;
  };
  // Father at the front and son at the back with the pole on their shoulders; the donkey hangs in between.
  const FX = 1.3, SX = -1.8, PZ = BZ - 0.18, TILT = Math.atan2(1.15 * 1.17 - 0.85 * 1.17, FX - SX), poleY = (x) => DECK + 0.85 * 1.17 + 0.03 + (x - SX) * Math.tan(TILT);
  const carriers = (g) => {
    const f = father(g), s = son(g), d = donkey(g, 0, 0, 0, Math.PI / 2, D);
    const pole = limb(g, '#9a6b42', 0.045, [SX - 0.4, poleY(SX - 0.4), PZ], [FX + 0.4, poleY(FX + 0.4), PZ]);
    d.root.rotation.order = 'YXZ';
    stand(f, FX, PZ + 0.44, 1.45, DECK);
    stand(s, SX, PZ + 0.34, 1.45, DECK);
    const ropes = [0.02, -0.1].map((z) => { const r = mesh(new T.TorusGeometry(0.1, 0.035, 10, 28), '#e8cf9a', 0, 0, 0, g); r.rotation.y = Math.PI / 2; r.position.set(HANG[0] + (z ? -0.42 : 0.24), 0, PZ); r.position.y = poleY(r.position.x); return r; });
    return { f, s, d, pole, ropes };
  };
  const HANG = [-0.5, poleY(-0.5) + 0.14, PZ];
  // Feet together at the pole, k 0–1.
  const tied = (d, k) => d.legs.forEach((l, i) => { l.rotation.z = (i % 2 ? -1 : 1) * 0.3 * k; l.rotation.x += (i < 2 ? 0.12 : -0.12) * k; l.scale.y = 1 - 0.2 * k; });
  const shoulder = (a, x) => grip(a, x + 0.16, poleY(x + 0.16) - 0.02, PZ + 0.05);

  return [
    // 1 Off to the market
    (g) => {
      country(g, [['p', -0.2, -2.7, 1.2], ['p', 1.0, -2.4, 1.3], ['p', 2.4, -1.5, 1.1]]);
      const turn = windmill(g, -1.75, -1.6, 0.35, 0.95), f = father(g), s = son(g), d = donkey(g, 0, ROAD, 0, 1.2, D), c = { father: f, son: s, donkey: d }, rope = halter(g, d);
      let hand;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 6), go = Math.min(1, (1 - k) * 7), x = mix(-1.3, 0, k);
        turn(t);
        stand(d, x - 0.35, 0.35, 1.2); d.step(t, 5, 0.75 * go);
        stand(f, x + 1.55, 0.35, mix(1.2, 0.5, 1 - go));
        stand(s, x - 0.95, 1.45, mix(1.2, 0.5, 1 - go));
        f.step(t, 5, 0.8 * go); s.step(t, 6, 0.85 * go);
        hand = [x + 1.2, 0.95, 0.72];
        f.hold = [grip(f, ...hand), null];
        s.hold = [null, go < 0.5 ? [0.46, 1.25 + Math.sin(t * 5) * 0.06, 0.2] : null];
        f.face = 0.2 * Math.sin(t * 0.7); s.face = 0.3 * Math.sin(t * 0.9 + 1); s.look = 0.1;
      }, () => rope(...hand)) };
    },
    // 2 The girls laugh, and the boy gets a ride
    (g) => {
      country(g, [['p', -2.5, -1.3, 1.1], ['p', -1.6, -2.3, 1.25], ['p', 0.2, -2.8, 1.2]]);
      cottage(g, 1.7, -1.85, -0.3, 0.75);
      const f = father(g), s = son(g), d = donkey(g, -0.5, ROAD, 0.7, 1.05, D), c = { father: f, son: s, donkey: d };
      const rope = halter(g, d);
      const girls = [folk(g, 'girl1', 1.55, 0.35, -0.75, 0.95, { hair: '#a8622e', style: 'braids', dress: true, top: '#f2a3b8' }), folk(g, 'girl2', 2.35, 0.95, -0.9, 0.9, { hair: '#4a3328', style: 'braids', dress: true, top: '#8fc3e8' })];
      girls.forEach((a, i) => (c[`girl${i + 1}`] = a));
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const k = at(t, 1.4, 1.6), sit = saddle(d, 0, 0.85), let0 = at(t, 3.2, 0.7);
        stand(f, -1.4, 0.17, 0.8);
        stand(s, 0, 0, 1.05);
        seat(s, [mix(-0.8, sit[0], k), mix(1.2, sit[1], k), mix(0.6, sit[2], k)]);
        s.ride = k;
        const p = s.root.position;
        // Father's hands at the boy's waist, then one on the donkey and one by his side.
        f.hold = [-1, 1].map((n, i) => { const h = grip(f, p.x - 0.12 + n * 0.14, p.y + 0.5, p.z - 0.1 - n * 0.14), rest = i ? [0.4, 0.95, 0.42] : [-0.34, 0.62, 0.2]; return h.map((v, j) => mix(v, rest[j], let0)); });
        f.look = mix(0.1, 0.05, k); f.face = 0.3;
        s.hold = let0 > 0.5 ? ON : [[-0.42, 1.1, 0.2], [0.42, 1.1, 0.2]];
        s.look = 0.1; s.face = -0.5 + Math.sin(t) * 0.15; s.say(0.5 * at(t, 3, 0.5));
        girls.forEach((a, i) => {
          const ha = calm ? 0.6 : Math.abs(Math.sin(t * 6 + i));
          a.say(0.35 + 0.5 * ha); a.look = 0.08; a.root.position.y = 0.05 * ha;
          a.hold = i ? [[-0.08, 0.72, 0.32], [0.1, 0.68, 0.33]] : [[-0.1, 0.72, 0.32], [0.48, 1.0, 0.4]];
        });
      }, () => { s.root.position.y += d.body.position.y * D * s.ride; rope(-0.2, 1.0 + d.body.position.y * D, 0.85); }) };
    },
    // 3 The old men grumble, and father gets on
    (g) => {
      country(g, [['p', -2.6, -1.1, 1.1], ['p', -1.7, -2.2, 1.3], ['p', -0.3, -2.8, 1.2], ['p', 2.7, -1.0, 1.0]]);
      cottage(g, 1.4, -2.05, -0.2, 0.7);
      const f = father(g), s = son(g), d = donkey(g, -0.6, ROAD, 0.3, 1.25, D), c = { father: f, son: s, donkey: d }, rope = halter(g, d);
      const men = [folk(g, 'grandpa1', 1.75, -0.25, -0.75, 1.05, { hair: '#e8e4dc', beard: '#e8e4dc', top: '#7a8a5a', legs: '#6a5444' }), folk(g, 'grandpa2', 2.55, 0.5, -0.95, 1.0, { hair: '#cfc9c4', beard: '#cfc9c4', top: '#8a6a9a', legs: '#4f4a5a' })];
      men.forEach((a, i) => { c[`grandpa${i + 1}`] = a; limb(a.body, '#8a5c3a', 0.03, [0.42, -0.0, 0.3], [0.42, 0.95, 0.3]); });
      const loud = words(g, 2.0, 2.45, 0.2);
      let hand;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const down = clamp01((t - 1.6) / 0.9), up = clamp01((t - 3.4) / 1), walk = at(t, 2.7, 1);
        stand(s, 0, 0, mix(1.25, 0.5, down));
        const near = [-0.35, ROAD, 1.25], end = [0.5, ROAD, 1.6], q = arc(saddle(d, 0, 0.85), near, smooth(down), 0.35);
        seat(s, down < 1 ? q : near.map((v, i) => mix(v, end[i], walk)));
        s.ride = 1 - down; s.step(t, 9, 0.7 * Math.sin(walk * Math.PI));
        stand(f, 0, 0, mix(0.3, 1.25, up));
        seat(f, arc([-0.95, ROAD, -0.6], saddle(d, -0.05, 1.15), smooth(up), 0.55));
        f.ride = up; f.hold = up > 0.9 ? ON.map(([x, y, z]) => [x, y + 0.06, z]) : [[-0.45, 0.95, 0.3], [0.45, 0.95, 0.3]];
        f.face = -0.5 + 0.2 * Math.sin(t * 0.8);
        hand = [mix(-0.3, s.root.position.x + 0.2, walk), 0.72, mix(0.95, 1.6, walk)];
        s.hold = down < 0.5 ? ON : [null, walk > 0.4 ? grip(s, ...hand) : null];
        s.look = -0.12 * walk; s.face = 0.25 * Math.sin(t * 0.7) * walk;
        loud(t, 1 - at(t, 4.5, 1));
        men.forEach((a, i) => {
          const cross = t < 4.6;
          a.cross(cross); a.say(cross ? 0.8 * chat(t, i) : 0); a.face = cross ? Math.sin(t * 2.2 + i) * 0.25 : 0.1; a.look = cross ? 0.04 : 0.05 + 0.08 * Math.sin(t * 3 + i);
          a.hold = [i || !cross ? [-0.34, 0.6, 0.16] : [-0.46, 0.98, 0.42], [0.42, 0.9, 0.3]];
        });
      }, () => { f.root.position.y += d.body.position.y * D * f.ride; s.root.position.y += d.body.position.y * D * s.ride; rope(...hand); }) };
    },
    // 4 The women are sorry for the boy, and both of them ride
    (g) => {
      country(g, [['p', -2.5, -1.3, 1.2], ['p', -1.4, -2.4, 1.3], ['p', 0.1, -2.8, 1.25], ['p', 1.4, -2.4, 1.2]]);
      const f = father(g), s = son(g), d = donkey(g, -0.7, ROAD, 0.4, 1.3, D), c = { father: f, son: s, donkey: d };
      const rope = halter(g, d);
      const drops = sweat(d, 0.1, 0.1);
      let bend = 0;
      const women = [folk(g, 'lady1', 1.65, -0.2, -0.75, 1.08, { hair: '#8a4a2e', dress: true, top: '#5f9e8c' }), folk(g, 'lady2', 2.5, 0.5, -0.9, 1.04, { hair: '#4a3a44', dress: true, top: '#c98a4a', hat: '#f0dca8' })];
      women.forEach((a, i) => (c[`lady${i + 1}`] = a));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01((t - 2) / 1.3), pull = Math.min(at(t, 1.2, 0.7), 1 - at(t, 2.5, 0.6)), tired = at(t, 4, 1);
        bend = Math.min(pull, 1 - at(t, 1.95, 0.6)); // upright again before the boy's head comes near
        stand(f, 0, 0, 1.3); seat(f, saddle(d, -0.52, 1.15)); f.ride = 1;
        stand(s, 0, 0, mix(0.2, 1.3, k)); seat(s, arc([-0.95, ROAD, 1.15], saddle(d, 0.2, 0.85), smooth(k), 0.4)); s.ride = k;
        const p = s.root.position;
        s.hold = pull > 0.02 ? [[-0.36, 0.95, 0.24], [0.36, 1.32, 0.1]] : k ? ON : null;
        s.look = 0.12 * (1 - k); s.face = (-0.5 + 0.2 * Math.sin(t)) * at(t, 3, 0.6);
        const lift = grip(f, p.x + 0.36 * 0.85 * Math.cos(s.root.rotation.y), p.y + 1.32 * 0.85, p.z - 0.1 - 0.36 * 0.85 * Math.sin(s.root.rotation.y), 0.42 * bend), hug = [[-0.2, 0.72, 0.44], [0.2, 0.72, 0.44]];
        f.hold = hug.map((h, i) => (i ? h : h.map((v, j) => mix(v, lift[j], pull))));
        f.look = -0.12 * pull; f.face = -0.65;
        d.droop = 0.9 * tired; d.look = -0.12 * tired; d.dip = 0.25 * tired; drops(t, tired);
        d.legs.forEach((l, i) => (l.rotation.z = (i % 2 ? 1 : -1) * 0.12 * tired));
        women.forEach((a, i) => {
          a.say(t < 4.4 ? 0.8 * chat(t, i) : 0); a.face = 0.15 * Math.sin(t * 1.6 + i); a.look = 0.06;
          a.hold = i ? [[-0.1, 0.8, 0.34], [0.1, 0.76, 0.36]] : [[-0.46, t < 4.4 ? 0.95 : 0.6, t < 4.4 ? 0.42 : 0.16], [0.1, 0.82, 0.33]];
        });
      }, () => { f.body.rotation.z += 0.42 * bend; for (const a of [f, s]) a.root.position.y += d.body.position.y * D * a.ride; rope(0.05, 1.05 + d.body.position.y * D, 0.65); }) };
    },
    // 5 Over the bridge with the donkey on a pole
    (g) => {
      river(g, [['p', -2.6, -1.95, 1.1], ['p', -1.6, -2.7, 1.2], ['p', 1.7, -2.65, 1.25], ['p', 2.75, -1.9, 1.05], ['f', -2.3, 1.5, 1.3], ['g', -1.5, 2.6], ['s', -2.8, 0.7, 1.1], ['f', 2.9, 0.7, 1.2]]);
      const { f, s, d } = carriers(g), man = folk(g, 'man', 2.45, 0.65, -1.1, 1.1, { hair: '#5a3a2a', beard: '#5a3a2a', top: '#b0563f', legs: '#4f5f80' }), c = { father: f, son: s, donkey: d, man }, drops = [sweat(f, 0.1, 0.1), sweat(s, 0.1, 0.1)], flow = ripples(g, 0, 1.5, 0.6);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const sway = Math.sin(t * 1.7);
        d.root.position.set(...HANG); d.root.rotation.set(-TILT, Math.PI / 2, Math.PI + sway * 0.07);
        d.dip = 1.75 + 0.06 * sway; d.look = 0.1; d.face = 0.35 + 0.2 * Math.sin(t * 0.8); d.step(t, 0, 0);
        [f, s].forEach((a, i) => { a.hold = [[-0.36, 0.8 + 0.02 * sway, 0.28], shoulder(a, i ? SX : FX)]; a.face = -0.75 + 0.15 * Math.sin(t * 0.9 + i); a.look = -0.05; a.body.rotation.x = 0; drops[i](t, 1); });
        man.face = -0.2 + 0.15 * Math.sin(t * 1.3); man.hold = [[-0.46, 1.1, 0.42], [0.34, 0.6, 0.16]];
        man.say(t < 7 ? 0.8 * chat(t) : 0); man.look = 0.1;
        flow(t, 0.8);
      }, () => { d.body.position.y = 0; tied(d, 1); }) }; // no hops while he hangs on the pole
    },
    // 6 Splash, and home
    (g) => {
      river(g, [['p', -0.0, -3.1, 1.0], ['p', 1.7, -2.65, 1.25], ['p', 2.75, -1.9, 1.05], ['g', -1.5, 2.6], ['s', 1.4, 2.7, 1.1], ['f', -1.2, 2.9, 1.1]]);
      const turn = windmill(g, -2.05, -2.05, 0.5, 0.75), { f, s, d, ropes } = carriers(g), c = { father: f, son: s, donkey: d };
      const crowd = [folk(g, 'man', 2.3, 0.4, -1.0, 1.0, { hair: '#5a3a2a', beard: '#5a3a2a', top: '#b0563f', legs: '#4f5f80' }), folk(g, 'girl1', 1.75, 1.35, -1.0, 0.85, { hair: '#a8622e', style: 'braids', dress: true, top: '#f2a3b8' }), folk(g, 'lady1', 2.6, 1.25, -1.1, 0.95, { hair: '#8a4a2e', dress: true, top: '#5f9e8c' })];
      ['man', 'girl1', 'lady1'].forEach((n, i) => (c[n] = crowd[i]));
      const drops = Array.from({ length: 16 }, () => ball(g, water(), 0.06, 0, 0, 0)), rings = ripples(g, 0, 1.25, 0.72);
      const FALL = [-0.1, -0.5, 1.25];
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        turn(t);
        const kick = Math.min(1, t * 2) * (t < 1.7 ? 1 : 0), k = clamp01((t - 1.7) / 0.85), wet = t - 2.45, swim = at(t, 3.3, 1.8), out = at(t, 4.7, 0.9), run = clamp01((t - 5.4) / 3.2), go = Math.min(1, run * 10, (1 - run) * 8);
        const heading = mix(Math.PI / 2, -Math.PI / 2 - 0.1, at(t, 2.7, 0.9));
        if (k < 1) {
          d.root.position.set(...arc(HANG, FALL, k, 0.55));
          d.root.rotation.set(-TILT * (1 - k), Math.PI / 2, Math.PI * (1 - smooth(k)) + Math.sin(t * 19) * 0.22 * kick);
        } else {
          const x = mix(mix(FALL[0], -0.95, swim), -1.55, out), z = mix(FALL[2], 1.35, swim);
          d.root.position.set(mix(x, -2.3, run), mix(FALL[1], 0, out) + (Math.sin(t * 5) * 0.03 - 0.12 * Math.sin(clamp01(wet / 0.8) * Math.PI)) * (1 - out) + Math.abs(Math.sin(t * 9)) * 0.1 * go, mix(z, 0.6, run));
          d.root.rotation.set(0.0, mix(heading, -2.1, at(t, 5.2, 0.9)) + 1.1 * at(t, 8.6, 0.8), 0);
          d.root.scale.setScalar(D * mix(1, 0.72, run));
        }
        d.dip = 1.75 * (1 - k); d.face = 0.35 * (1 - k); d.bray = calm ? 0 : Math.max(0, Math.sin(t * 6)) * (t < 2.4 ? 0.9 : 0); d.look = 0.25 * k * (1 - out);
        d.step(t, k < 1 ? 17 : go ? 11 : 6, k < 1 ? 0.8 * Math.max(kick, 0.6 * k) : Math.max(go, (1 - out) * 0.7));
        ropes.forEach((r) => (r.visible = t < 1.7));
        const pop = clamp01(wet / 1);
        drops.forEach((m, i) => { const a = i * 2.4, r = 0.35 + pop * (0.4 + (i % 3) * 0.12); m.position.set(FALL[0] + Math.cos(a) * r, 0.07 + 4 * pop * (1 - pop) * (0.7 + (i % 4) * 0.22), FALL[2] + Math.sin(a) * r * 0.7); m.scale.setScalar(pop > 0 && pop < 1 ? 1 : 0.001); });
        rings(t, Math.min(at(t, 2.45, 0.3), 1 - at(t, 7, 2)));
        const oh = at(t, 1.8, 0.4);
        [f, s].forEach((a, i) => {
          a.hold = [oh > 0.5 ? [-0.42, 1.0, 0.3] : [-0.36, 0.8, 0.28], shoulder(a, i ? SX : FX)];
          a.root.rotation.y = mix(1.45, [-0.35, 0.1][i], at(t, 2, 0.6));
          a.root.position.y = DECK + (t < 1.7 ? Math.sin(t * 19 + i) * 0.015 * kick : 0);
          a.face = mix(-0.7, i ? -0.2 : -0.45, oh); a.look = -0.12 * oh * (1 - run); a.say(0.75 * oh * (1 - at(t, 7, 1)));
        });
        crowd.forEach((a, i) => {
          const ha = calm ? 0.6 : Math.abs(Math.sin(t * 6 + i));
          a.say(0.4 + 0.5 * ha); a.look = 0.12; a.root.position.y = 0.05 * ha;
          a.hold = i === 0 ? [[-0.48, 0.95, 0.4], [0.12, 0.7, 0.33]] : [[-0.1, 0.72, 0.33], [0.1, 0.68, 0.34]];
        });
      }, (t) => { if (t < 2.55) d.body.position.y = 0; tied(d, 1 - at(t, 1.7, 0.5)); }) };
    },
    // 7 Next time, we will think for ourselves
    (g) => {
      country(g, [['p', -2.7, -1.0, 1.1], ['p', -1.9, -2.1, 1.3], ['p', -0.6, -2.8, 1.25], ['m', 2.7, 1.5, 1.2]]);
      const turn = windmill(g, 1.25, -1.75, -0.25, 1.05), f = father(g), s = son(g), d = donkey(g, 1.45, ROAD, 0.35, -0.75, D), c = { father: f, son: s, donkey: d };
      slab(g, '#e3bd62', 1.9, 0.55, 0.6, -0.95, 0.3, 0.02, 0.12);
      for (const x of [-1.5, -0.4]) slab(g, '#b0563f', 0.05, 0.57, 0.62, x, 0.3, 0.02, 0.12);
      const love = heart(g, -0.2, 2.5, 0.6, 0.45);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        turn(t * 0.5);
        const sigh = Math.sin(clamp01((t - 0.6) / 2.6) * Math.PI), glad = at(t, 3.8, 1);
        stand(f, -1.3, 0.62, 0.35); stand(s, -0.5, 0.72, 0.15);
        f.sit = s.sit = 1;
        const p = s.root.position;
        f.hold = [[-0.2, 0.68, 0.34], grip(f, p.x + 0.02, p.y + 0.56, p.z - 0.2)];
        f.look = -0.3 * sigh + 0.1 * glad * Math.sin(t * 2.4); f.face = 0.45 * glad; f.say(0.35 * sigh + (t > 4.5 && t < 9 ? 0.6 * chat(t) : 0));
        s.hold = [[-0.18, 0.68, 0.34], [0.18, 0.68, 0.34]];
        s.look = 0.16 * glad + 0.06 * Math.sin(t * 3) * glad; s.face = mix(0.1, -0.45, glad);
        d.dip = 0.45 * at(t, 2, 1.5); d.look = 0.15; d.face = 0.15 * Math.sin(t * 0.8);
        love.scale.setScalar(Math.max(0.001, 0.45 * at(t, 5, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.5 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
  ];
});
