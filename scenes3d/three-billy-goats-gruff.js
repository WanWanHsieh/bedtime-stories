// 3D scenes for 〈三隻山羊嘎嘎嘎〉: three goats, a bridge and a grumpy troll who learns to share.
Art3D.add('three-billy-goats-gruff', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, heart, sign, water, zzz, yawner, play, person, sitter, lids, cheeks, ripples, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.25 });
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));
  const words = (g, char = '!', size = 0.55) => { const m = sign(g, char, size); return (t, k, x, y, z) => { m.position.set(x, y + Math.sin(t * 2) * 0.05, z); m.material.opacity = k; }; };

  // ---------- Goats ----------
  // dip = the neck goes down to the grass; lie 0–1 = resting; full 0–1 = a round tummy; step(t, speed, how much).
  const goat = (g, name, size, [fur, dark, light], horn) => {
    let legs, neck, tail, tummy;
    const a = sitter(name, g, 0, 0, 0, 0, size, (body) => {
      mesh(new T.CapsuleGeometry(0.3, 0.52, 14, 32), fur, 0, 0.76, -0.08, body).rotation.x = Math.PI / 2;
      tummy = ball(body, light, 0.28, 0, 0.69, -0.08, 0.98, 0.95, 1.5);
      legs = [[-0.17, 0.24], [0.17, 0.24], [-0.17, -0.38], [0.17, -0.38]].map(([x, z]) => {
        const l = group(body, x, 0.56, z);
        limb(l, fur, 0.075, [0, 0, 0], [0, -0.4, 0]);
        mesh(new T.CylinderGeometry(0.075, 0.09, 0.12, 20), '#5a4640', 0, -0.5, 0, l);
        return l;
      });
      tail = group(body, 0, 0.98, -0.58);
      ball(tail, dark, 0.085, 0, 0.09, -0.05, 0.8, 1.6, 0.7);
      neck = group(body, 0, 0.84, 0.28);
      limb(neck, fur, 0.16, [0, -0.04, -0.02], [0, 0.36, 0.16]);
      const head = group(neck, 0, 0.5, 0.24);
      ball(head, fur, 0.26, 0, 0, 0, 1, 1, 1);
      ball(head, light, 0.17, 0, -0.1, 0.2, 0.95, 0.85, 1.15);
      ball(head, '#7a5650', 0.04, 0, -0.05, 0.385, 1.5, 0.8, 0.7);
      ball(head, dark, 0.1, 0, 0.22, 0.08, 1.1, 0.7, 1);
      const beard = mesh(softCone(0.075, 0.26), light, 0, -0.2, 0.2, head);
      beard.rotation.x = Math.PI - 0.15;
      for (const s of [-1, 1]) {
        const way = [[0.1, 0.2, 0], [0.14, 0.2 + horn * 0.6, -0.04], [0.19, 0.2 + horn * 0.9, -0.05 - horn * 0.5], [0.23, 0.2 + horn * 0.75, -0.08 - horn]].map(([x, y, z]) => new T.Vector3(s * x, y, z));
        const line = new T.CatmullRomCurve3(way);
        for (let i = 0; i <= 26; i++) { const p = line.getPoint(i / 26); mesh(new T.SphereGeometry((0.062 - i * 0.0016) * (0.75 + horn * 0.7), 14, 10), i % 4 ? '#e6d3ae' : '#d3bb90', p.x, p.y, p.z, head); }
      }
      const ears = [-1, 1].map((s) => { const e = group(head, s * 0.22, 0.06, -0.04); ball(e, fur, 0.1, s * 0.09, -0.02, 0, 1.4, 0.6, 0.45); ball(e, COL.pink, 0.06, s * 0.1, -0.02, 0.03, 1.4, 0.55, 0.4); return e; });
      cheeks(head, 0.18, -0.05, 0.17, 0.045);
      return { head, ears, setLids: lids(head, [[-0.12, 0.06, 0.215], [0.12, 0.06, 0.215]], 0.045), tap: [0.8, 0.8] };
    });
    a.say = yawner(a.head, -0.175, 0.33, 0.06); a.say(0);
    Object.assign(a, { dip: 0, lie: 0, full: 0, paw: 0 });
    a.root.rotation.order = 'YXZ';
    let walk = [0, 0, 0];
    a.step = (...how) => (walk = how);
    const live = a.update;
    a.update = (t) => {
      live(t);
      const [time, speed, k] = walk;
      a.body.position.y -= 0.4 * a.lie;
      legs.forEach((l, i) => { l.rotation.x = Math.sin(time * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * k + (i === 1 ? a.paw : 0); l.scale.y = 1 - 0.68 * a.lie; });
      neck.rotation.x = a.dip; tail.rotation.z = Math.sin(t * 6) * 0.3 * (1 - a.sleep);
      tummy.scale.set(0.98 + 0.34 * a.full, 0.95 + 0.2 * a.full, 1.5 + 0.1 * a.full);
    };
    return a;
  };
  const LITTLE = 0.62, MIDDLE = 0.82, BIG = 1.12;
  const little = (g) => goat(g, 'littleGoat', LITTLE, ['#fff6e8', '#e8cfae', '#ffffff'], 0.12);
  const middle = (g) => goat(g, 'middleGoat', MIDDLE, ['#d9a873', '#a87848', '#fff0dc'], 0.24);
  const big = (g) => goat(g, 'bigGoat', BIG, ['#9a8f9c', '#6d6272', '#efe8ee'], 0.4);

  // ---------- The troll ----------
  const troll = (g, size = 1.08) => {
    const skin = '#8fb68a', a = person('troll', g, 0, 0, 0, 0, size, { skin, hair: '#6a5a86', top: '#a0744e', legs: '#6e543f', shoes: '#7ea27a' });
    ball(a.head, '#7ea27a', 0.105, 0, -0.045, 0.37, 1.15, 0.95, 1);
    for (const s of [-1, 1]) { const e = mesh(softCone(0.12, 0.34), skin, s * 0.36, 0.02, -0.02, a.head); e.rotation.z = -s * 1.15; e.scale.z = 0.5; }
    for (let i = 0; i < 9; i++) { const w = (i / 8 - 0.5) * 2.5, c = mesh(softCone(0.12, 0.3), '#6a5a86', Math.sin(w) * 0.27, 0.3 + Math.cos(w) * 0.06, -0.06 - (i % 2) * 0.1, a.head); c.rotation.z = -w * 0.6; }
    ball(a.body, '#c79a6a', 0.24, 0, 0.72, 0.12, 0.95, 1, 0.65);
    const brows = [-1, 1].map((s) => limb(a.head, '#4c3f66', 0.026, [s * 0.06, 0.15, 0.35], [s * 0.22, 0.15, 0.31]));
    const rest = brows.map((b) => b.rotation.z);
    a.grump = (k) => { a.cross(k > 0.5); brows.forEach((b, i) => { b.rotation.z = rest[i] + (i ? 1 : -1) * 0.45 * k; b.position.y = 0.165 - 0.02 * k; }); };
    a.say = yawner(a.head, -0.2, 0.33, 0.1); a.say(0);
    a.root.rotation.order = 'YXZ';
    return a;
  };
  const wet = (a) => { const all = Array.from({ length: 7 }, () => ball(a.root, water(), 0.04, 0, 0, 0, 0.8, 1.3, 0.8)); return (t, k) => all.forEach((d, i) => { const n = (t * 0.7 + i / 7) % 1, w = i * 2.4; d.position.set(Math.cos(w) * 0.36, 1.25 - n * n * 1.1, Math.sin(w) * 0.32); d.scale.setScalar(Math.max(0.001, Math.sin(n * Math.PI) * k)); }); };

  // ---------- The river and the bridge ----------
  // off moves the river, the bridge and the dry side to the left (then there is more room on the green side).
  const WET = 0.95, BZ = -0.6, HALF = 1.95;
  const deck = (x) => 0.12 + 0.62 * Math.cos(clamp01(Math.abs(x) / HALF) * Math.PI / 2);
  const grass = (g, x, y, z, size = 1) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size);
    for (let i = 0; i < 7; i++) { const w = i * 2.4, r = i ? 0.1 : 0, c = mesh(softCone(0.045, 0.42 + (i % 3) * 0.08, 10), i % 2 ? '#5fae4a' : '#7cc75e', Math.cos(w) * r, -0.02, Math.sin(w) * r, b); c.rotation.set(Math.sin(w) * 0.35, 0, -Math.cos(w) * 0.35); }
    return b;
  };
  const place = (g, off = 0, spots = [], clumps = []) => {
    const mid = (z) => off + 0.1 * Math.sin(z * 1.2);
    const land = (x, z) => flat(x, z) * 0.4 * smooth((Math.abs(x - mid(z)) - WET - 0.1) / 0.6);
    // Dry on the left, green on the right.
    const first = g.children.length;
    island(g, land, '#6fb04e', '#9ad06a');
    const dry = new T.Color('#c9ab72'), pale = new T.Color('#e0c892'), green = new T.Color('#6fb04e'), c = new T.Color();
    g.children.slice(first, first + 2).forEach((m, n) => {
      const p = m.geometry.attributes.position, col = n ? new T.BufferAttribute(new Float32Array(p.count * 3), 3) : m.geometry.attributes.color;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); if (x < mid(z)) c.copy(dry).lerp(pale, clamp01(0.4 + 0.35 * Math.sin(x * 2) * Math.cos(z * 2.2))).toArray(col.array, i * 3); else if (n) green.toArray(col.array, i * 3); }
      if (n) { m.geometry.setAttribute('color', col); m.material = clay('#ffffff', { vertexColors: true, side: T.DoubleSide }); }
    });
    // The water, from the back edge to the front edge.
    const pos = [], index = [], N = 40, M = 8;
    for (let i = -2; i <= N + 2; i++) for (let j = 0; j <= M; j++) {
      const u = clamp01(i / N) * 2 - 1, out = Math.max(0, -i, i - N), side = (j / M * 2 - 1) * WET;
      let z = u * 3.2;
      for (let n = 0; n < 3; n++) z = u * Math.sqrt(3.48 * 3.48 - Math.pow(mid(z) + side, 2));
      pos.push(mid(z) + side, out === 2 ? -0.75 : out ? 0 : 0.07, z + Math.sign(u) * out * 0.05);
      if (i < N + 2 && j < M) { const p = (i + 2) * (M + 1) + j; index.push(p, p + M + 1, p + 1, p + 1, p + M + 1, p + M + 2); }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setIndex(index); geo.computeVertexNormals();
    mesh(geo, clay('#4f9fcf', { roughness: 0.25, emissive: '#1f5f96', emissiveIntensity: 0.35, side: T.DoubleSide }), 0, 0, 0, g).castShadow = false;
    for (const s of [-1, 1]) {
      const bank = Array.from({ length: 25 }, (_, i) => { const u = i / 12 - 1; let z = u * 3.2; for (let n = 0; n < 3; n++) z = u * Math.sqrt(3.42 * 3.42 - Math.pow(mid(z) + s * WET, 2)); return new T.Vector3(mid(z) + s * WET, 0.03, z); });
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bank), 60, 0.06, 8), '#b79a6a', 0, 0, 0, g);
    }
    meadow(g, land, spots);
    clumps.forEach(([x, z, s = 1]) => grass(g, x, land(x, z), z, s));
    for (let i = -9; i <= 9; i++) { const x = i * 0.213, p = slab(g, i % 2 ? '#a8744a' : '#b98556', 0.2, 0.09, 1.15, off + x, deck(x) - 0.045, BZ, 0.03); p.rotation.z = Math.atan2(deck(x + 0.05) - deck(x - 0.05), 0.1); }
    const rail = [-1.85, -0.95, 0, 0.95, 1.85].map((x) => { limb(g, '#8a5a3c', 0.05, [off + x, deck(x) - 0.1, BZ - 0.52], [off + x, deck(x) + 0.55, BZ - 0.52]); return new T.Vector3(off + x, deck(x) + 0.5, BZ - 0.52); });
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rail), 30, 0.045, 8), '#a8744a', 0, 0, 0, g);
    for (const x of [-0.8, 0.8]) for (const z of [BZ - 0.42, BZ + 0.42]) limb(g, '#8a5a3c', 0.07, [off + x, -0.1, z], [off + x, deck(x) - 0.08, z]);
    // Height of the ground or of the bridge, and how steep it is.
    const RAMP = 0.45, up = (x, z) => { const d = Math.abs(x - off); return Math.abs(z - BZ) < 0.6 && d < HALF + RAMP ? Math.max(d < HALF ? deck(d) : mix(0.12, 0, (d - HALF) / RAMP), land(x, z)) : land(x, z); };
    for (const s of [-1, 1]) slab(g, '#a8744a', RAMP + 0.08, 0.07, 1.15, off + s * (HALF + RAMP / 2), 0.03, BZ, 0.025).rotation.z = -s * 0.26;
    const put = (a, x, z, turn, hop = 0) => { const s = Math.sin(turn) * 0.45; a.root.position.set(x, up(x, z) + hop, z); a.root.rotation.set(-Math.atan2(up(x + s, z) - up(x - s, z), 0.9) * (Math.abs(z - BZ) < 0.6 ? 1 : 0), turn, 0); };
    return { land, up, put };
  };
  const BACK = [['p', 1.6, -2.7, 1.2], ['p', 2.6, -1.9, 1.1], ['s', -2.2, -1.9, 1.7], ['s', -1.5, -2.7, 1.3], ['f', 2.6, 1.3, 1.4], ['f', 1.5, 2.6, 1.3], ['f', 2.95, 0.1, 1.3]];
  const LUSH = [[1.5, 1.2, 1], [2.1, 1.9, 1.1], [2.5, 0.6, 1], [1.4, 2.1, 0.9], [2.9, -0.7, 1.1], [1.9, -1.8, 1]];
  const DEEP = -0.72; // the troll stands in the water up to his tummy
  // The goat that waits its turn, or has crossed already.
  const WAIT = { middleGoat: [-1.75, 1.05, 1.2], bigGoat: [-2.45, 0.15, 1.35] };

  // One goat crosses: trip-trap to the middle, a talk with the troll, then on to the other side.
  const crossing = (who) => (g) => {
    const p = place(g, 0, BACK, LUSH), c = { [who === 'little' ? 'littleGoat' : 'middleGoat']: who === 'little' ? little(g) : middle(g), troll: troll(g) }, me = Object.values(c)[0], him = c.troll, loud = words(g), rings = ripples(g, 0.62, 0.62, 0.75);
    const rest = who === 'little' ? { middleGoat: middle(g), bigGoat: big(g) } : { bigGoat: big(g) }, eater = who === 'middle' ? little(g) : null;
    Object.assign(c, rest); if (eater) c.littleGoat = eater;
    return { sky: 'day', view: VIEW, ...play(c, (t) => {
      const a = clamp01(t / 2.8), b = clamp01((t - 8.4) / 3), go = Math.max(Math.min(1, (1 - a) * 8), Math.min(1, b * 8, (1 - b) * 8)), x = mix(mix(-2.5, -0.6, a), 2.35, b);
      p.put(me, x, BZ, Math.PI / 2 - 0.5 * Math.sin(clamp01((t - 2.8) / 0.4) * Math.PI / 2) * (1 - at(t, 8, 0.4)) - 1.1 * at(t, 11.4, 0.6) , Math.abs(Math.sin(t * 8)) * 0.05 * go);
      me.step(t, 8, 0.85 * go);
      const roars = at(t, 2.9, 0.3) * (1 - at(t, 4.8, 0.4)), talk = t > 5 && t < 7;
      me.droop = 0.8 * at(t, 2.9, 0.3) * (1 - at(t, 5, 0.5)); me.look = -0.12 * at(t, 2.9, 0.4) * (1 - at(t, 8, 0.4)); me.say(talk ? chat(t) : 0); me.dip = 0;
      him.root.position.set(0.62, DEEP + 0.1 * roars, 0.62); him.root.rotation.y = mix(-0.55, 0.35, b); him.grump(1);
      const wave = at(t, 7.2, 0.3) * (1 - at(t, 9.6, 0.5));
      him.look = 0.18 + 0.1 * roars; him.face = -0.1; him.say(roars * (0.7 + 0.4 * Math.sin(t * 12)) + (t > 7.2 && t < 8.6 ? 0.5 * chat(t) : 0));
      const high = 1.3 + 0.07 * Math.sin(t * 11);
      him.hold = [[mix(-0.34, -0.52, roars), mix(0.86, high, roars), 0.3], [mix(0.34, 0.52, Math.max(roars, wave)), mix(0.86, high, Math.max(roars, 0.75 * wave)), 0.3 + 0.12 * Math.sin(t * 7) * wave]];
      loud(t, roars, 0.6, 1.75, 0.95); rings(t, 1);
      for (const [n, o] of Object.entries(rest)) { const [wx, wz, turn] = WAIT[n]; p.put(o, wx, wz, turn); o.look = 0.05; o.face = 0.12 * Math.sin(t * 0.9 + wx); }
      if (eater) { p.put(eater, 2.1, 1.15, -2.3); eater.dip = 0.75 + 0.12 * Math.sin(t * 3) - 0.75 * roars; eater.look = -0.3 * (1 - roars); }
    }) };
  };

  return [
    // 1 Green grass on the other side
    (g) => {
      const p = place(g, 0, BACK, LUSH), c = { littleGoat: little(g), middleGoat: middle(g), bigGoat: big(g) }, love = heart(g, 2.15, 1.75, 0.9, 0.42);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        p.put(c.bigGoat, -2.4, 0.1, 1.2); p.put(c.middleGoat, -1.75, 1.05, 1.15); p.put(c.littleGoat, -1.35, 1.95, 1.1, Math.max(0, Math.sin(t * 4)) * 0.16 * at(t, 1.5, 0.5));
        Object.values(c).forEach((a, i) => { a.look = 0.08 + 0.05 * Math.sin(t * 1.5 + i); a.face = 0.18 * Math.sin(t * 0.8 + i); });
        c.littleGoat.say(at(t, 1.5, 0.5) * 0.4 * Math.max(0, Math.sin(t * 4)));
        love.position.y = 1.75 + Math.sin(t * 1.5) * 0.06; love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 1, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
      }) };
    },
    // 2 A grumpy troll lives under the bridge
    (g) => {
      const p = place(g, 0, BACK, LUSH), him = troll(g), c = { troll: him, littleGoat: little(g), middleGoat: middle(g), bigGoat: big(g) }, rings = ripples(g, 0.15, 0.7, 0.8), song = words(g, 'note', 0.42), hush = words(g);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        him.root.position.set(0.15, DEEP + 0.04 * Math.sin(t * 1.4), 0.7); him.root.rotation.y = -0.2; him.grump(1);
        // A happy tune is too much for him: hands over his ears.
        const u = t % 14, noise = at(u, 1.5, 0.6) * (1 - at(u, 8, 0.8));
        song(t, noise * 0.9, 1.35, 1.75, 0.3); hush(t, at(u, 3, 0.4) * (1 - at(u, 6.5, 0.6)), 0.15, 1.72, 0.95);
        him.hold = [[mix(-0.3, -0.42, noise), mix(0.88, 1.4, noise), mix(0.32, 0.1, noise)], [mix(0.3, 0.42, noise), mix(0.88, 1.4, noise), mix(0.32, 0.1, noise)]];
        him.face = 0.35 * Math.sin(t * 2.2) * noise; him.look = 0.05; him.say(u > 3 && u < 6.5 ? 0.9 * chat(t) : 0);
        rings(t, 1);
        p.put(c.bigGoat, -2.45, 0.1, 1.25); p.put(c.middleGoat, -1.95, 1.05, 1.15); p.put(c.littleGoat, -1.65, 1.9, 1.05);
        ['littleGoat', 'middleGoat', 'bigGoat'].forEach((n, i) => { c[n].droop = 0.7 - 0.2 * i; c[n].look = -0.05; c[n].root.rotation.z = Math.sin(t * 14 + i) * 0.012 * (2 - i); });
      }) };
    },
    // 3 and 4 Trip-trap, trip-trap!
    crossing('little'),
    crossing('middle'),
    // 5 The troll jumps onto the bridge
    (g) => {
      const p = place(g, 0, BACK, LUSH), b = big(g), him = troll(g), c = { bigGoat: b, troll: him, littleGoat: little(g), middleGoat: middle(g) }, loud = words(g, '!', 0.6), drops = wet(him);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 3), go = Math.min(1, (1 - k) * 8);
        p.put(b, mix(-2.3, -1.05, k), BZ, Math.PI / 2 - 0.1, Math.abs(Math.sin(t * 6)) * 0.05 * go); b.step(t, 6, 0.8 * go);
        const f = clamp01((t - 3.2) / 0.9), up = f > 0.02, brave = at(t, 5.6, 0.8);
        him.root.position.set(mix(0.5, 0.78, f), mix(DEEP, deck(0.78), smooth(f)) + Math.sin(f * Math.PI) * 0.75, mix(0.75, BZ + 0.03, f)); him.root.rotation.y = mix(-0.4, -1.15, f); him.grump(1);
        const roar = at(t, 4.1, 0.3) * (t < 9 ? 1 : 1 - at(t, 9, 0.6));
        const high = 1.25 + 0.06 * Math.sin(t * 10);
        him.hold = [[-0.56, mix(0.8, high, up ? f : 0), 0.24], [0.56, mix(0.8, high, up ? f : 0), 0.24]]; him.say(roar * (0.75 + 0.3 * Math.sin(t * 12))); him.look = 0.08;
        loud(t, roar, 0.85, 2.85, BZ + 0.2); drops(t, up ? 1 : 0);
        // Head down, horns forward, one foot scraping.
        b.dip = 0.62 * brave; b.look = -0.42 * brave; b.paw = 0.4 * Math.max(0, Math.sin(t * 5)) * at(t, 6.4, 0.4);
        p.put(c.littleGoat, 1.75, 1.5, -1.9); p.put(c.middleGoat, 2.35, 0.55, -1.75); c.littleGoat.droop = c.middleGoat.droop = 0.6 * f; c.littleGoat.look = c.middleGoat.look = 0.06;
      }) };
    },
    // 6 One big push
    (g) => {
      const p = place(g, 0, BACK, LUSH), b = big(g), him = troll(g), c = { bigGoat: b, troll: him, littleGoat: little(g), middleGoat: middle(g) }, HIT = 1.1, IN = 2.15, rings = ripples(g, 0.25, 1.55, 1), splash = Array.from({ length: 14 }, () => ball(g, water(), 0.075, 0, 0, 0, 0.9, 1.2, 0.9)), loud = words(g, '!', 0.6);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const run = clamp01((t - 0.4) / 0.7), done = at(t, 1.6, 0.8);
        p.put(b, mix(-1.05, -0.5, run * run), BZ, Math.PI / 2 - 0.1); b.step(t, 14, run > 0 && run < 1 ? 0.9 : 0); b.dip = 0.62 * (1 - done); b.look = mix(-0.42, 0.12, done); b.face = -0.5 * at(t, 2, 0.6);
        const f = clamp01((t - HIT) / (IN - HIT)), swim = at(t, IN + 0.9, 5), s = clamp01((t - IN) / 1.0);
        // Off the bridge, one turn in the air, splash, and away with the river.
        him.root.position.set(mix(0.78, 0.25, f), t < IN ? mix(deck(0.78), -0.3, f * f) + Math.sin(f * Math.PI) * 1.15 : -0.98 - 0.35 * Math.sin(clamp01(s) * Math.PI) + 0.04 * Math.sin(t * 3), mix(mix(BZ + 0.03, 1.55, f), 2.5, swim));
        him.root.rotation.set(0, mix(-1.15, 0.1, f), -Math.sin(f * Math.PI) * 0.7); him.grump(t < IN + 1.2 ? 1 : 0.2);
        const paddle = at(t, IN + 0.6, 0.5);
        him.hold = [[-0.5, mix(1.25, 1.12 + 0.12 * Math.sin(t * 5), paddle), mix(0.2, 0.32 + 0.16 * Math.cos(t * 5), paddle)], [0.5, mix(1.25, 1.12 - 0.12 * Math.sin(t * 5), paddle), mix(0.2, 0.32 - 0.16 * Math.cos(t * 5), paddle)]];
        him.say(t > HIT && t < IN + 0.4 ? 0.9 : 0.15); him.look = 0.12;
        loud(t, at(t, HIT, 0.15) * (1 - at(t, 2.2, 0.5)), 0.3, 2.6, 0);
        splash.forEach((d, i) => { const w = i * 2.4, r = 0.25 + s * (0.5 + (i % 3) * 0.15); d.position.set(0.25 + Math.cos(w) * r, 0.1 + Math.sin(s * Math.PI) * (0.7 + (i % 4) * 0.25), 1.55 + Math.sin(w) * r * 0.7); d.scale.setScalar(s > 0 && s < 1 ? 1 : 0.001); });
        rings(t, at(t, IN, 0.3));
        const joy = at(t, 3.2, 0.5), hop = (i) => Math.abs(Math.sin(t * 4 + i)) * 0.14 * joy;
        p.put(c.littleGoat, 1.75, 1.35, -1.9, hop(0)); p.put(c.middleGoat, 2.35, 0.45, -1.75, hop(1)); c.littleGoat.say(0.4 * joy); c.middleGoat.say(0.3 * joy);
      }) };
    },
    // 7 The best grass ever
    (g) => {
      const OFF = -1.25, p = place(g, OFF, [['p', 0.9, -2.8, 1.2], ['p', 2.1, -2.3, 1.2], ['s', -2.6, -1.7, 1.4], ['f', 2.9, 0.4, 1.4], ['f', 0.3, 2.9, 1.4], ['f', 2.2, 2.2, 1.3]], [[2.55, -0.98, 1.5], [2.95, -0.1, 1.1], [1.02, 0.92, 1.1], [0.6, 1.95, 0.9], [2.45, 1.25, 1.2], [1.65, 2.3, 1.1], [0.3, 0.55, 0.9]]), c = { bigGoat: big(g), middleGoat: middle(g), littleGoat: little(g) }, love = heart(g, 1.0, 2.6, 0.4, 0.42);
      // Where each one starts on the bridge, where it eats, and which way it looks there.
      const PATH = { bigGoat: [-0.75, [1.3, -1.4], 1.25, 0], middleGoat: [-1.75, [1.95, 0.75], -1.4, 1], littleGoat: [-2.6, [-0.02, 1.55], 1.0, 1.9] };
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        Object.entries(PATH).forEach(([n, [x0, to, turn, late]], i) => {
          const a = c[n], BANK = 0.72, k1 = clamp01((t - late * 1.6) / (1.6 + i * 0.8)), k2 = clamp01((t - late * 1.6 - 1.6 - i * 0.8) / 1.6), there = at(t, late * 1.6 + 3.2 + i * 0.8, 0.5);
          const x = k2 > 0 ? mix(BANK, to[0], k2) : mix(x0, BANK, k1), z = k2 > 0 ? mix(BZ, to[1], k2) : BZ, move = there < 1 && Math.hypot(to[0] - BANK, to[1] - BZ) * (k2 > 0 ? 1 : 0) + (k2 > 0 ? 0 : 1) > 0.1, way = Math.atan2(to[0] - BANK, to[1] - BZ);
          const go = move && k2 < 1 && t > late * 1.6 ? 1 : 0;
          p.put(a, x, z, mix(mix(Math.PI / 2, Math.abs(to[1] - BZ) > 0.1 ? way : 1.4, at(t, late * 1.6 + 1.5 + i * 0.8, 0.4)), turn, there), Math.abs(Math.sin(t * 8 + i)) * 0.04 * go); a.step(t, 8, 0.75 * go);
          const eat = there * (n === 'littleGoat' ? 1 - at(t, 11, 0.5) * (1 - at(t, 14, 0.6)) : 1);
          a.dip = eat * (0.85 + 0.12 * Math.sin(t * 2.6 + i)); a.look = -0.35 * eat + 0.08 * (1 - eat); a.full = at(t, 6, 6);
          a.say(n === 'littleGoat' && t > 11.3 && t < 14 ? 0.8 * chat(t) : 0.25 * eat * Math.max(0, Math.sin(t * 6 + i)));
        });
        love.position.y = 2.6 + Math.sin(t * 1.4) * 0.05; love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 9, 0.8)));
      }) };
    },
    // 8 "I am sorry I was grumpy"
    (g) => {
      const OFF = -1.25, p = place(g, OFF, [['p', 0.9, -2.8, 1.2], ['p', 2.1, -2.3, 1.2], ['s', -2.6, -1.7, 1.4], ['f', 2.9, 0.1, 1.4], ['f', 0.3, 2.9, 1.4]], [[2.45, 1.5, 1.2], [1.65, 2.35, 1.1], [0.72, 1.5, 1.25], [2.8, -0.6, 1.1]]), him = troll(g), c = { troll: him, bigGoat: big(g), middleGoat: middle(g), littleGoat: little(g) }, drops = wet(him), love = heart(g, 0.95, 2.75, 0.5, 0.42);
      const tuft = grass(him.body, 0, 0, 0, 0.75);
      return { sky: 'gold', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 2.4), go = Math.min(1, (1 - k) * 8), x = mix(-0.95, 0.15, k), yes = at(t, 7, 0.6), glad = at(t, 8.6, 0.6);
        him.root.position.set(x, mix(DEEP, p.land(0.15, 0.95), smooth(k * 1.4)), mix(1.25, 0.95, k)); him.root.rotation.y = 1.0; him.step(t, 6, 0.6 * go);
        him.grump(0); him.look = mix(-0.28, 0.1, yes); him.face = 0.1 * Math.sin(t * 1.5) * (1 - yes); him.say(t > 2.6 && t < 6.4 ? 0.7 * chat(t) : 0.25 * glad);
        him.hold = [[mix(-0.07, -0.12, glad), mix(0.72, 0.92, glad), 0.4], [mix(0.07, 0.12, glad), mix(0.72, 0.92, glad), 0.4]];
        tuft.position.set(0, 0.86, 0.45); tuft.scale.setScalar(Math.max(0.001, 0.75 * glad)); // some grass for him too
        drops(t, 1 - at(t, 14, 4) * 0.6);
        p.put(c.bigGoat, 1.75, -0.35, -0.95); p.put(c.middleGoat, 2.05, 0.95, -1.4); p.put(c.littleGoat, 1.35, 1.85, -2.0);
        Object.values(c).slice(1).forEach((a, i) => { a.full = 1; a.look = 0.06 + 0.16 * Math.sin(t * 5 + i * 0.4) * at(t, 6.6, 0.4) * (1 - at(t, 9.5, 0.6)); a.say(i === 0 && t > 6.6 && t < 9 ? 0.8 * chat(t) : 0); });
        love.position.y = 2.75 + Math.sin(t * 1.4) * 0.05; love.scale.setScalar(Math.max(0.001, 0.42 * glad));
      }) };
    },
    // 9 Good night, goats. Good night, troll.
    (g) => {
      const OFF = -1.25, p = place(g, OFF, [['p', 0.9, -2.8, 1.2], ['p', 2.1, -2.3, 1.2], ['s', -2.6, -1.7, 1.4], ['f', 2.9, 0.4, 1.4], ['f', 0.3, 2.9, 1.4]], [[2.5, 1.6, 1.1], [1.7, 2.6, 1], [2.7, -0.9, 1.1]]), him = troll(g, 1.02), c = { troll: him, bigGoat: big(g), middleGoat: middle(g), littleGoat: little(g) }, snore = [zzz(g, 1.3, 1.9, 0.2, 0.9), zzz(g, 0.35, 1.75, 1.2, 0.7)];
      return { view: VIEW, ...play(c, (t) => {
        him.root.position.set(0.42, p.land(0.42, 1.0), 1.0); him.root.rotation.y = 0.25; him.sit = 1; him.grump(0); him.sleep = at(t, 3, 2.5); him.hold = [[-0.12, 0.74, 0.32], [0.12, 0.74, 0.32]]; him.say(0.35 * at(t, 0.8, 0.4) * (1 - at(t, 2.2, 0.6)));
        p.put(c.bigGoat, 1.2, -0.25, 0.9); p.put(c.middleGoat, 2.0, 0.95, -0.7); p.put(c.littleGoat, 1.2, 1.75, -0.45);
        ['bigGoat', 'middleGoat', 'littleGoat'].forEach((n, i) => { const a = c[n]; a.lie = 1; a.full = 0.7; a.sleep = at(t, 4.5 - i * 1.2, 2.5); a.dip = 0.35 * a.sleep; });
        snore.forEach((z, i) => z(t + i * 2, at(t, 6, 1.5)));
      }) };
    },
  ];
});
