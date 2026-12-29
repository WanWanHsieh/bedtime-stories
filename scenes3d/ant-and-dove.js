// 3D scenes for 〈螞蟻與鴿子〉: a leaf saves an ant, and one small bite saves a dove.
Art3D.add('ant-and-dove', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, heart, water, yawner, burst, bigLeaf, play, ant: carrier, dove, person, ripples, bigTree, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850';
  const ant = (...how) => { const a = carrier(...how); a.crumb.visible = false; return a; };
  const WIDE = () => ({ y: 3.9, z: 12, look: 1.6 });
  // The river runs from left to right: its middle at x, half as wide as W; water at height TOP.
  const mid = (x) => 0.62 + 0.22 * Math.sin(x * 0.9), W = 0.78, TOP = 0.07;
  const land = (x, z) => flat(x, z) * 0.4 * smooth((Math.abs(z - mid(x)) - W - 0.1) / 0.6);
  const river = (g) => {
    const pos = [], index = [], N = 40, M = 10;
    for (let i = -2; i <= N + 2; i++) for (let j = 0; j <= M; j++) {
      const u = clamp01(i / N) * 2 - 1, out = Math.max(0, -i, i - N);
      let x = u * 3.2;
      for (let n = 0; n < 3; n++) x = u * Math.sqrt(3.48 * 3.48 - Math.pow(mid(x) + (j / M * 2 - 1) * W, 2)); // out to the edge of the island
      pos.push(x + Math.sign(u) * out * 0.05, out === 2 ? -0.75 : out ? 0 : TOP, mid(x) + (j / M * 2 - 1) * W);
      if (i < N + 2 && j < M) { const p = (i + 2) * (M + 1) + j; index.push(p, p + 1, p + M + 1, p + 1, p + M + 2, p + M + 1); }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    mesh(geo, clay('#4f9fcf', { roughness: 0.25, emissive: '#1f5f96', emissiveIntensity: 0.35, side: T.DoubleSide }), 0, 0, 0, g).castShadow = false;
    for (const s of [-1, 1]) {
      const bank = Array.from({ length: 25 }, (_, i) => { const x = -3.2 + (i / 24) * 6.4; return new T.Vector3(Math.max(-1, Math.min(1, x / 3.2)) * Math.sqrt(3.42 * 3.42 - Math.pow(mid(x) + s * W, 2)), 0.03, mid(x) + s * W); });
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bank), 60, 0.06, 8), '#b79a6a', 0, 0, 0, g);
    }
    for (const [x, s] of [[-2.4, -1], [-1.0, -1], [2.5, 1], [-2.1, 1]]) ball(g, COL.stone, 0.16, x, 0.06, mid(x) + s * (W + 0.05), 1.2, 0.7, 1);
    // Light streaks drifting with the water.
    const skin = new T.MeshBasicMaterial({ color: '#dff2ff', transparent: true });
    const flow = Array.from({ length: 11 }, (_, i) => { const m = limb(g, skin.clone(), 0.016, [-0.17, 0, 0], [0.17, 0, 0]); m.castShadow = m.receiveShadow = false; m.lane = ((i * 0.37) % 1) * 1.4 - 0.7; return m; });
    return (t) => flow.forEach((m, i) => {
      const a = (t * 0.07 + i / 11) % 1, x = -2.9 + a * 5.8;
      m.position.set(x, TOP + 0.012, mid(x) + m.lane * W);
      m.material.opacity = Math.sin(a * Math.PI) * 0.65;
    });
  };
  const DOTS = [['f', -2.6, 2.0, 1.2], ['f', 2.5, 2.1, 1.2], ['g', -0.9, 2.8], ['g', 1.2, 2.8]];
  const bank = (g, trees) => {
    island(g, land, GRASS);
    meadow(g, land, [...trees, ...DOTS]);
    return river(g);
  };
  const LEFT = [['p', -2.7, -1.2, 1.05], ['p', -1.5, -2.4, 1.2], ['p', -0.2, -2.9, 1.05]];
  // The leaf lies flat on the water with its stalk to the left.
  const raft = (g) => {
    const r = group(g), l = bigLeaf(r, -0.75, 0, 0, 1.05);
    l.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
    return r;
  };
  const SEAT = [0.72, 2.07, -0.05];
  const splash = (g, x, z) => {
    const all = Array.from({ length: 12 }, () => ball(g, water(), 0.05, 0, 0, 0)), skin = 1;
    return (k) => all.forEach((d, i) => {
      const a = i * 2.4, r = 0.2 + clamp01(k) * (0.4 + (i % 3) * 0.15);
      d.position.set(x + Math.cos(a) * r, TOP + 4 * k * (1 - k) * (0.6 + (i % 4) * 0.15), z + Math.sin(a) * r * 0.7);
      d.scale.setScalar(k > 0 && k < 1 ? skin : 0.001);
    });
  };
  // The hunter with his net; hunter.net can be hidden, hunter.shout(k)
  const hunter = (g, x, z, turn, size = 1.3) => {
    const a = person('hunter', g, x, 0, z, turn, size, { hair: '#7a4a2e', top: '#6f8f4e', legs: '#7a5b44', hat: '#4f7a4a', shoes: '#4a3530' });
    a.shout = yawner(a.head, -0.14, 0.33, 0.085);
    a.shout(0);
    return a;
  };
  const butterflyNet = (parent) => {
    const n = group(parent), rope = clay('#fff6ea', { transparent: true, opacity: 0.75, side: T.DoubleSide });
    limb(n, '#a97c50', 0.03, [0, -0.45, 0], [0, 0.75, 0]);
    const hoop = group(n, 0, 1.05, 0);
    mesh(new T.TorusGeometry(0.3, 0.025, 10, 36), '#8b8f9c', 0, 0, 0, hoop);
    const bag = mesh(new T.CylinderGeometry(0.29, 0.07, 0.6, 18, 5, true), rope, 0, 0, -0.3, hoop);
    bag.rotation.x = Math.PI / 2;
    bag.material.wireframe = true;
    return n;
  };
  return [
    // 1 She slipped and fell into the water
    (g) => {
      const flow = bank(g, [...LEFT, ['p', 1.4, -2.5, 1.25], ['p', 2.7, -1.2, 1.05]]);
      const c = { ant: ant(g, 'ant', 2.3) }, X = 0.05, Z = mid(0.05) + 0.05;
      const drops = splash(g, X, Z), rings = ripples(g, X, Z, 0.8);
      return { sky: 'day', ...play(c, (t) => {
        flow(t);
        const k = clamp01(t / 1.8), fall = clamp01((t - 2.1) / 0.7), wet = at(t, 2.75, 0.2);
        const x = mix(-1.5, -0.55, k), z = mix(2.2, 1.65, k);
        c.ant.root.position.set(mix(x, X, fall), Math.sin(fall * Math.PI) * 0.55 - 0.2 * wet + Math.sin(t * 3.2) * 0.05 * wet, mix(z, Z, fall));
        c.ant.root.rotation.set(-0.45 * wet + Math.sin(t * 2.6) * 0.12 * wet, mix(2.1, 0.35, fall), Math.sin(t * 3.7) * 0.16 * wet + fall * (1 - wet) * 1.2);
        c.ant.walk = 1;
        drops((t - 2.7) / 0.9);
        rings(t, wet);
      }) };
    },
    // 2 The dove drops a leaf
    (g) => {
      const flow = bank(g, LEFT);
      bigTree(g);
      const X = -1.05, Z = mid(-1.05) + 0.05, LX = 0.02, LZ = mid(0) + 0.1;
      const c = { ant: ant(g, 'ant', 2.0), dove: dove(g, ...SEAT, -0.6, 1.0) }, leaf = raft(g), rings = ripples(g, X, Z, 0.7), wave = ripples(g, LX, LZ, 1), beak = new T.Vector3(), stalk = new T.Vector3();
      return { sky: 'day', view: WIDE, ...play(c, (t) => {
        flow(t);
        c.ant.root.position.set(X, -0.17 + Math.sin(t * 3) * 0.04, Z);
        c.ant.root.rotation.set(-0.45, 0.9, Math.sin(t * 3.7) * 0.14);
        rings(t, 1);
        // Off the branch, over the water, let go.
        const k = at(t, 1.2, 1.5), d = c.dove;
        d.fly = at(t, 0.9, 0.4);
        d.root.position.set(mix(SEAT[0], LX - 0.05, k), mix(SEAT[1], 2.35, k) + Math.sin(k * Math.PI) * 0.3 + Math.sin(t * 2.2) * 0.07 * k, mix(SEAT[2], LZ - 0.35, k));
        d.root.rotation.y = mix(-0.6, -0.35, k);
        d.look = -0.35 * k;
        wave(t, at(t, 4.6, 0.2) * (1 - at(t, 8, 2) * 0.6));
      }, (t) => {
        // Held by its stalk in the beak, then it sails down to the water.
        const fall = clamp01((t - 3.2) / 1.5), size = mix(0.6, 1, fall);
        leaf.visible = t > 0.9;
        leaf.rotation.set(Math.sin(fall * 9) * 0.35 * (1 - fall), 0.12 * fall, -1.25 * (1 - smooth(fall)));
        leaf.scale.setScalar(size);
        g.worldToLocal(c.dove.hold.getWorldPosition(beak)).sub(stalk.set(-0.9 * size, 0, 0).applyEuler(leaf.rotation));
        leaf.position.set(mix(beak.x, LX, fall) + Math.sin(fall * 9) * 0.25 * (1 - fall), mix(beak.y, TOP + 0.05, fall) + Math.sin(t * 2) * 0.012 * fall, mix(beak.z, LZ, fall));
      }) };
    },
    // 3 "Thank you, dove!"
    (g) => {
      const flow = bank(g, LEFT);
      bigTree(g);
      const c = { ant: ant(g, 'ant', 2.1), dove: dove(g, ...SEAT, -0.45, 1.0) }, leaf = raft(g), love = heart(g, -0.15, 1.95, 0.9, 0.45);
      return { sky: 'day', view: WIDE, ...play(c, (t) => {
        flow(t);
        const k = at(t, 0, 3.4), x = mix(-2.0, -0.5, k), z = mix(mid(-2.0), 1.12, k), bob = Math.sin(t * 2) * 0.015;
        leaf.position.set(x, TOP + 0.05 + bob, z);
        leaf.rotation.set(Math.sin(t * 1.5) * 0.04, -0.25 * k, Math.sin(t * 1.8) * 0.04);
        const j = clamp01((t - 3.7) / 0.6), thanks = at(t, 4.6, 0.5);
        c.ant.root.position.set(mix(x + 0.05, 0.4, j), mix(TOP + 0.09 + bob, 0.02, j) + Math.sin(j * Math.PI) * 0.4 + Math.abs(Math.sin(t * 4)) * 0.16 * thanks, mix(z, 1.95, j));
        c.ant.root.rotation.y = mix(1.4, 0.7, at(t, 4.2, 0.5));
        c.ant.walk = 0.25;
        c.dove.look = -0.3;
        c.dove.sing = Math.max(0, Math.sin(t * 5)) * 0.6 * at(t, 5.4, 0.4) * (1 - at(t, 8, 0.6));
        love.scale.setScalar(Math.max(0.001, 0.45 * at(t, 5, 0.7) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 1.95 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
    // 4 A hunter lifts his net
    (g) => {
      island(g, flat, GRASS);
      meadow(g, flat, [...LEFT, ...DOTS, ['s', 2.6, 1.0, 1]]);
      bigTree(g);
      const c = { hunter: hunter(g, -1.6, 0.6, 1.35), dove: dove(g, ...SEAT, 0.7, 1.0), ant: ant(g, 'ant', 1.7) }, net = butterflyNet(c.hunter.body);
      return { sky: 'day', view: WIDE, ...play(c, (t) => {
        const k = clamp01(t / 4), go = Math.min(1, k * 8, (1 - k) * 8), up = at(t, 4, 1.4);
        c.hunter.root.position.set(mix(-2.55, -1.5, k), 0, 0.65);
        c.hunter.step(t, 4, 0.7 * go);
        c.hunter.root.rotation.x = 0.06;
        c.hunter.look = 0.2;
        // Both hands on the pole; the net goes up behind the dove.
        const tilt = mix(-0.5, 0.35, up) + Math.sin(t * 1.5) * 0.02;
        net.position.set(0.1, mix(0.85, 1.12, up), 0.42);
        net.rotation.set(tilt, 0, 0);
        const on = (d) => [0.1, net.position.y + Math.cos(tilt) * d, 0.42 + Math.sin(tilt) * d];
        c.hunter.hold = [on(-0.28), on(0.12)];
        c.dove.face = Math.sin(t * 0.8) * 0.3;
        c.dove.sing = Math.max(0, Math.sin(t * 3)) * 0.4 * (1 - at(t % 6, 3, 0.5));
        c.ant.root.position.set(0.35, 0.02, 1.95);
        c.ant.root.rotation.y = mix(0.6, -1.0, at(t, 4.4, 0.6));
        c.ant.walk = at(t, 4.4, 0.3) * 0.5;
      }) };
    },
    // 5 "Ouch!"
    (g) => {
      island(g, flat, GRASS);
      meadow(g, flat, [...LEFT, ...DOTS, ['s', 2.6, 1.0, 1]]);
      bigTree(g);
      const c = { hunter: hunter(g, -1.2, 0.5, 0.9), dove: dove(g, ...SEAT, -0.7, 1.0), ant: ant(g, 'ant', 1.7) };
      // Where the net is while he holds it (as on the page before), and where it falls.
      const held = group(c.hunter.body, 0.1, 1.12, 0.42), on = (d) => [0.1, 1.12 + Math.cos(0.35) * d, 0.42 + Math.sin(0.35) * d];
      held.rotation.x = 0.35;
      const grip = [on(-0.28), on(0.12)], up = [[-0.62, 1.3, 0.15], [0.62, 1.3, 0.15]];
      const from = new T.Vector3(), turn = new T.Quaternion(), way = new T.Quaternion(), down = new T.Vector3(-2.05, 0.09, 1.95);
      const lying = group(g); // the ring lies flat in the grass
      lying.rotation.set(-1.5, 0, -1.5);
      const net = butterflyNet(g), bite = burst(g, -0.6, 0.35, 0.8, 0.6, '#ffe08a');
      return { sky: 'day', view: WIDE, ...play(c, (t) => {
        const run = clamp01(t / 1.8), ow = at(t, 1.9, 0.2), n = Math.max(0, t - 2.3) * 4.26, hop = Math.abs(Math.sin(n)); // both feet low at t = 20
        c.ant.root.position.set(mix(1.2, -0.36, run), 0.02 + 0.03 * Math.abs(Math.sin(t * 9)) * (1 - ow), mix(2.0, 0.85, run));
        c.ant.root.rotation.set(-0.15 * ow, -2.05, 0);
        c.ant.walk = 1 - 0.7 * ow;
        bite((t - 1.85) / 0.8);
        c.hunter.root.position.set(-1.2, 0.26 * hop, 0.5);
        c.hunter.root.rotation.z = Math.sin(n) * 0.07;
        c.hunter.step(1, Math.PI / 2, 0.8 * ow); // one foot in the air
        c.hunter.shout(ow * (0.7 + Math.sin(t * 6) * 0.3));
        c.hunter.look = -0.12 * ow;
        const free = at(t, 2, 0.35);
        c.hunter.hold = grip.map((p, i) => p.map((v, j) => mix(v, up[i][j], free)));
        c.dove.look = -0.25 * ow;
        c.dove.face = -0.3 * ow;
        c.dove.proud = 0.4 * ow;
      }, (t) => {
        // The net slips out of his hands and drops to the ground.
        const f = clamp01((t - 2) / 0.7);
        g.worldToLocal(held.getWorldPosition(from));
        way.copy(g.getWorldQuaternion(way)).invert().multiply(held.getWorldQuaternion(turn));
        net.scale.setScalar(1.3);
        net.position.set(mix(from.x, down.x, f), mix(from.y, down.y, f * f), mix(from.z, down.z, f));
        net.quaternion.copy(way).slerp(lying.quaternion, f);
      }) };
    },
    // 6 Safe and free
    (g) => {
      island(g, flat, GRASS);
      meadow(g, flat, [...LEFT, ...DOTS, ['f', -1.4, 0.6, 1.3], ['f', 0.6, 0.9, 1.3], ['m', 1.5, 1.5, 1.2]]);
      bigTree(g);
      const c = { dove: dove(g, 0, 3, 0, 0, 1.0), ant: ant(g, 'ant', 2.3) }, love = heart(g, -0.95, 1.35, 1.6, 0.45);
      return { sky: 'dusk', view: WIDE, ...play(c, (t) => {
        const w = (t - 20) * 0.55 + 1.5; // in a wide circle over the clearing
        c.dove.fly = 1;
        c.dove.root.position.set(-0.75 + Math.cos(w) * 1.35, 2.75 + Math.sin(t * 0.9) * 0.15, 0.55 + Math.sin(w) * 0.75);
        c.dove.root.rotation.y = Math.atan2(-1.35 * Math.sin(w), 0.75 * Math.cos(w));
        c.dove.root.rotation.z = 0;
        c.ant.root.position.set(-0.35, Math.abs(Math.sin(t * 3.4)) * 0.18, 1.75);
        c.ant.root.rotation.set(-0.25, -0.3 + Math.sin(t * 0.55) * 0.3, 0);
        c.ant.walk = 0.3;
        love.scale.setScalar(0.45 * (1 + Math.sin(t * 2.4) * 0.07));
        love.position.y = 1.35 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
  ];
});
