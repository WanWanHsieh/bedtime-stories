// 3D scenes for 〈熊為什麼是短尾巴〉: a proud bear with a long tail, a tricky fox and a hole in the ice.
Art3D.add('bear-stumpy-tail', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, softCone, sign, heart, sweat, burst, thought, zzz, yawner, rename, play, walker, bear, bunny, fox, crow, pine, snowfall, ripples, oak, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.35 }), SNOW = '#f3f7ff';
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));

  // ---------- Animals ----------
  const bruin = (g, x, y, z, turn, size = 1.05) => {
    const a = walker(bear(g, x, y, z, turn, size), [], 0.13, [0.02, -0.4, 0.34]);
    a.say = yawner(a.head, -0.21, 0.55, 0.085); a.say(0);
    return a;
  };
  const sly = (g, pose, x, y, z, turn, size) => { const a = fox(g, pose, x, y, z, turn, size); a.say = yawner(a.head, -0.21, 0.57, 0.075); a.say(0); return a; };
  // A long bushy tail; draw([places in the picture], from the bear to the tip).
  const bushy = (g, size = 1) => {
    const N = 44, M = 22, geo = new T.BufferGeometry(), pos = new Float32Array((N + 1) * (M + 1) * 3), nor = new Float32Array(pos.length), col = new Float32Array(pos.length), index = [];
    const dark = new T.Color(COL.bear), tip = new T.Color(COL.bearLight), c = new T.Color(), mid = new T.Vector3(), next = new T.Vector3(), way = new T.Vector3(), side = new T.Vector3(), up = new T.Vector3();
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
      c.copy(dark).lerp(tip, smooth((i / N - 0.68 - 0.05 * Math.sin(j * (Math.PI * 2 / M) * 5)) / 0.06)).toArray(col, (i * (M + 1) + j) * 3);
      if (i < N && j < M) { const n = i * (M + 1) + j, m = n + M + 1; index.push(n, n + 1, m, m, n + 1, m + 1); }
    }
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setIndex(index);
    mesh(geo, clay('#ffffff', { vertexColors: true, side: T.DoubleSide }), 0, 0, 0, g).frustumCulled = false; // it moves all the time
    return (places) => {
      const line = new T.CatmullRomCurve3(places.map((v) => new T.Vector3(...v)));
      side.set(0, 0, 1);
      line.getPoint(0, mid);
      for (let i = 0; i <= N; i++) {
        const u = i / N, r = i === N ? 0 : (0.12 * (1 - u) + 0.27 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.9)), 0.6)) * size;
        line.getPoint(Math.min(1, u + 1 / N), next);
        if (i < N) way.copy(next).sub(mid).normalize();
        side.addScaledVector(way, -side.dot(way)).normalize(); up.copy(way).cross(side);
        for (let j = 0; j <= M; j++) {
          const w = (j / M) * Math.PI * 2, n = (i * (M + 1) + j) * 3, x = Math.cos(w), y = Math.sin(w), fur = r * (1 + 0.045 * Math.sin(w * 5 + u * 9));
          for (let k = 0; k < 3; k++) { const d = side.getComponent(k) * x + up.getComponent(k) * y; nor[n + k] = d; pos[n + k] = mid.getComponent(k) + d * fur; }
        }
        mid.copy(next);
      }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    };
  };
  // A place on an animal's body, in the measure of the picture.
  const V = new T.Vector3();
  const on = (g, a, x, y, z) => { a.body.updateWorldMatrix(true, false); return g.worldToLocal(a.body.localToWorld(V.set(x, y, z))).toArray(); };
  const RUMP = [0, 0.36, -0.46];
  const fish = (parent, color, size = 1) => {
    const f = group(parent);
    f.scale.setScalar(size);
    ball(f, color, 0.17, 0, 0, 0, 0.62, 1, 1.6); ball(f, '#fff0dc', 0.13, 0, -0.05, 0.05, 0.66, 0.9, 1.6);
    for (const s of [-1, 1]) { ball(f, color, 0.1, 0, s * 0.07, -0.32, 0.3, 0.75, 1).rotation.x = s * 0.6; ball(f, clay(COL.ink, { roughness: 0.25 }), 0.026, s * 0.088, 0.04, 0.16); }
    return f;
  };
  const FISH = ['#5fa8dc', '#f0935a', '#6cc0a8', '#e8788a'];

  // ---------- Winter ----------
  const ICE = [0.2, 0.6, 2.45, 1.75], TOP = 0.05; // the lake: middle and half its width
  const winter = (x, z) => flat(x, z) * 0.5 * smooth((Math.hypot((x - ICE[0]) / ICE[2], (z - ICE[1]) / ICE[3]) - 1) / 0.3);
  const white = (g) => {
    island(g, winter, '#dbe5f6', '#ffffff');
    for (const [x, z, s] of [[-2.8, -0.9, 1.0], [-1.95, -2.0, 1.2], [-0.5, -2.75, 1.1], [1.15, -2.6, 1.2], [2.55, -1.6, 1.0]]) {
      const p = pine(g, x, winter(x, z), z, s);
      for (const [r, h, y] of [[0.72, 0.95, 0.4], [0.57, 0.85, 0.92], [0.41, 0.75, 1.4]]) mesh(softCone(r * 0.85, h * 0.73), SNOW, 0, y + h * 0.3, 0, p);
    }
    const ice = mesh(new T.CylinderGeometry(1, 1, 0.1, 72), clay('#b5dcf3', { roughness: 0.18 }), ICE[0], TOP - 0.05, ICE[1], g);
    ice.scale.set(ICE[2], 1, ICE[3]); ice.castShadow = false;
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; ball(g, SNOW, 0.17 + (i % 3) * 0.035, ICE[0] + Math.cos(a) * ICE[2] * 1.01, 0.02, ICE[1] + Math.sin(a) * ICE[3] * 1.01, 1.5, 0.55, 1.2); }
    for (const [x1, z1, x2, z2] of [[1.5, 0.3, 2.1, 0.0], [0.6, 1.8, 1.3, 1.95], [-1.5, 0.2, -1.1, -0.2]]) limb(g, '#dff2fc', 0.012, [x1, TOP, z1], [x2, TOP, z2]).castShadow = false; // scratches
  };
  // The bear sits here and looks to the right; the hole is behind him.
  const SEAT = [0.55, 1.0], LOOK = 1.2, HOLE = [-0.72, 0.52];
  const hole = (g, frozen) => {
    const w = mesh(new T.CylinderGeometry(0.42, 0.42, 0.02, 44), clay(frozen ? '#e4f4fd' : '#2f6f9f', { roughness: 0.2 }), HOLE[0], TOP + 0.004, HOLE[1], g);
    w.castShadow = false;
    for (let i = 0; i < 13; i++) { const a = (i / 13) * Math.PI * 2; ball(g, '#eaf6fd', 0.075 + (i % 3) * 0.02, HOLE[0] + Math.cos(a) * 0.45, TOP + 0.02, HOLE[1] + Math.sin(a) * 0.45, 1.2, 0.7, 1); }
  };

  return [
    // 1 A long, bushy tail
    (g) => {
      const land = (x, z) => flat(x, z) * 0.35;
      island(g, land, '#8aa94f');
      meadow(g, land, [['p', -2.7, -0.9, 1.15], ['p', -1.8, -2.1, 1.3], ['p', -0.3, -2.75, 1.25], ['f', -0.9, 2.3, 1.4], ['f', 2.4, 1.5, 1.3], ['m', -2.6, 1.3, 1.3], ['g', 0.6, 2.7], ['g', 1.6, 2.4]]);
      oak(g, 2.2, -1.7, 0.85);
      const b = bruin(g, 0.05, land(0.05, 0.4), 0.4, -0.35, 1.15), r = bunny(g, -1.85, land(-1.85, 1.0), 1.0, 0.95, 0.72), bird = rename(crow(g, -2.0, land(-2.0, -0.1), -0.1, 0.9, 0.5, ['#5fa8dc', '#fff0dc', '#3f86bd']), 'bird'), c = { bear: b, bunny: r, bird }, tail = bushy(g, 1.15), love = heart(g, -0.05, 3.15, 0.4, 0.42);
      return { sky: 'gold', view: VIEW, ...play(c, (t) => {
        b.look = 0.14; b.face = 0.35 * Math.sin(t * 0.8) + 0.15; b.hold = [[-0.42, 0.62, 0.42], [0.42, 0.62, 0.42]]; b.say(0.2);
        r.look = 0.22; r.face = 0.15 * Math.sin(t * 2.4); bird.look = 0.15; bird.sing = 0.5 * Math.max(0, Math.sin(t * 4));
        love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 1.5, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
      }, (t) => {
        const w = (n) => Math.sin(t * 2.6 - n * 0.7) * 0.2 * n;
        tail([on(g, b, ...RUMP), on(g, b, 0.62, 0.3, -0.62), on(g, b, 1.15 + w(0.6), 0.8, -0.5), on(g, b, 1.25 + w(1.3), 1.5, -0.4), on(g, b, 1.1 + w(2), 2.15, -0.4)]);
      }) };
    },
    // 2 So many fish
    (g) => {
      white(g);
      const b = bruin(g, 1.35, TOP, 0.55, -0.95, 1.08), f = sly(g, 'walk', -2, TOP, 0.9, 1.2, 0.95), c = { bear: b, fox: f }, tail = bushy(g), snow = snowfall(g), ask = sign(g, '?', 0.6);
      // The fish hang on a string from his mouth.
      const string = group(f.head, 0, -0.2, 0.6);
      limb(string, '#c9a06a', 0.02, [-0.2, 0, 0], [0.2, 0, 0]);
      const catchOf = FISH.map((k, i) => { const h = group(string, (i - 1.5) * 0.15, 0, i % 2 ? 0.08 : -0.02), one = fish(h, k, 0.85); limb(h, '#c9a06a', 0.012, [0, 0, 0], [0, -0.14 - (i % 2) * 0.12, 0]); one.position.y = -0.36 - (i % 2) * 0.12; one.rotation.set(-Math.PI / 2, 0, (i % 2) * 0.5); return h; });
      return { sky: 'snow', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 4), go = Math.min(1, (1 - k) * 8), x = mix(-2.15, -1.05, k);
        f.root.position.set(x, TOP * 1 + Math.abs(Math.sin(t * 6)) * 0.04 * go, 0.95); f.step(t, 6, 0.6 * go); f.look = 0.1;
        catchOf.forEach((h, i) => { h.rotation.z = Math.sin(t * 6 + i) * 0.12 * go + Math.sin(t * 1.5 + i) * 0.04; });
        snow(t);
        const see = at(t, 3.6, 0.5);
        b.look = 0.05 - 0.1 * see; b.face = 0.1 * Math.sin(t); b.say(t > 4.2 && t < 8 ? chat(t) : 0.1);
        b.hold = [[mix(-0.4, -0.45, see), mix(0.6, 0.95, see), mix(0.42, 0.62, see)], [0.4, 0.6, 0.42]];
        ask.position.set(1.2, 3.0 + Math.sin(t * 2) * 0.05, 0.6); ask.material.opacity = see;
      }, (t) => tail([on(g, b, ...RUMP), on(g, b, -0.55, 0.28, -0.75), on(g, b, -1.0, 0.5 + 0.05 * Math.sin(t * 2), -0.55), on(g, b, -1.15 + 0.1 * Math.sin(t * 2), 1.05, -0.35), on(g, b, -1.05 + 0.18 * Math.sin(t * 2 - 0.6), 1.55, -0.3)])) };
    },
    // 3 The fox plays a trick
    (g) => {
      white(g);
      const b = bruin(g, 1.4, TOP, 0.6, -0.9, 1.08), f = sly(g, 'sit', -1.35, TOP, 0.75, 0.8, 1.05), c = { bear: b, fox: f }, tail = bushy(g), snow = snowfall(g, 90);
      [[-0.35, 1.75, 0.4], [-0.05, 1.55, 2.3], [-0.7, 1.95, 1.4], [-0.3, 1.68, -0.8]].forEach(([x, z, r], i) => { const o = fish(g, FISH[i], 0.95); o.position.set(x, TOP + (i === 3 ? 0.27 : 0.1), z); o.rotation.set(0, r, Math.PI / 2 * 0.95); });
      // What he tells: a tail in the water, and fish biting it.
      const idea = thought(g, 0.1, 3.55, 0, 0.92, [-1.15, 2.2, 0.8]), sea = ball(idea, '#7cc0ea', 0.8, 0, -0.42, 0.14, 1.15, 0.52, 0.12), rim = ball(idea, '#ffffff', 0.8, 0, 0.02, 0.15, 1.15, 0.07, 0.14), t0 = bushy(idea, 0.55), biters = [fish(idea, FISH[1], 1.05), fish(idea, FISH[3], 1.05)];
      sea.castShadow = rim.castShadow = false;
      return { sky: 'snow', view: VIEW, ...play(c, (t) => {
        f.say(t > 0.8 && t < 10 ? 0.9 * chat(t) : 0); f.look = 0.05; f.arms[1].rotation.x = -1.1 * at(t, 0.8, 0.5) * (1 - at(t, 10, 0.6)) + 0.1 * Math.sin(t * 5); f.root.rotation.z = 0.04 * Math.sin(t * 1.6);
        idea.show(t, at(t, 1.6, 1.6));
        t0([[0, 0.72, 0.3], [0.06, 0.4, 0.3], [0, 0.05, 0.3], [0.05 * Math.sin(t * 2), -0.32, 0.3]]);
        biters.forEach((o, i) => { const s = i ? 1 : -1, near = 0.42 + 0.06 * Math.sin(t * 4 + i * 2); o.position.set(s * near, -0.35 + i * 0.12, 0.34); o.rotation.y = -s * Math.PI / 2; });
        snow(t);
        b.look = 0.12 + 0.12 * Math.sin(t * 2.6) * at(t, 5, 1); b.face = 0.08 * Math.sin(t); b.hold = [[-0.12, 0.98, 0.56], [0.4, 0.6, 0.42]]; b.say(0.25 * at(t, 4, 0.6));
      }, (t) => tail([on(g, b, ...RUMP), on(g, b, -0.55, 0.28, -0.75), on(g, b, -1.0, 0.5, -0.55), on(g, b, -1.15 + 0.1 * Math.sin(t * 2.4), 1.05, -0.35), on(g, b, -1.05 + 0.18 * Math.sin(t * 2.4 - 0.6), 1.55, -0.3)])) };
    },
    // 4 Waiting on the ice
    (g) => {
      white(g); hole(g);
      const b = bruin(g, SEAT[0], TOP, SEAT[1], LOOK, 1.08), f = sly(g, 'sit', -2.2, winter(-2.2, -0.15), -0.15, 0.85, 0.78), c = { bear: b, fox: f }, tail = bushy(g), snow = snowfall(g, 90), rings = ripples(g, HOLE[0], HOLE[1], 0.34), snore = zzz(g, 1.0, 2.5, 1.0, 1);
      return { view: VIEW, ...play(c, (t) => {
        b.sleep = at(t, 5, 3); b.look = 0.05; b.face = -0.5 * at(t, 1, 0.8) * (1 - at(t, 4, 1)); b.hold = [[-0.2, 0.66, 0.5], [0.2, 0.66, 0.5]]; b.say(0);
        snow(t); rings(t, 1); snore(t, at(t, 8, 1.5));
        f.look = 0.02; f.say(0.35 * at(t, 8, 0.6) * Math.abs(Math.sin(t * 5))); // he giggles
      }, (t) => tail([on(g, b, ...RUMP), on(g, b, 0, 0.5, -0.85), [HOLE[0] + 0.12, 0.42, HOLE[1] + 0.06], [HOLE[0], 0.05, HOLE[1]], [HOLE[0], -0.3, HOLE[1]]])) };
    },
    // 5 Pop!
    (g) => {
      white(g); hole(g, true);
      const b = bruin(g, SEAT[0], TOP, SEAT[1], LOOK, 1.08), stump = ball(b.body, COL.bear, 0.17, 0, 0.36, -0.58), c = { bear: b }, tail = bushy(g), drops = sweat(b, 0.15, 0.1), pop = burst(g, -0.1, 0.6, 0.85, 1.1), oh = sign(g, '!', 0.6), GO = 3.6, END = [1.95, 1.05];
      stump.visible = false;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const f = clamp01((t - GO) / 0.8), tug = t < GO ? 0.5 - 0.5 * Math.cos(t * 5) : 0, free = t >= GO;
        b.root.position.set(mix(SEAT[0] + 0.13 * tug, END[0], smooth(f)), TOP + Math.sin(f * Math.PI) * 0.75, mix(SEAT[1] + 0.05 * tug, END[1], smooth(f)));
        b.root.rotation.order = 'YXZ'; b.root.rotation.x = 0.2 * tug + 0.25 * Math.sin(f * Math.PI);
        const back = at(t, GO + 1.1, 0.8);
        b.root.rotation.y = mix(LOOK, 0.35, back); b.face = -0.95 * back; b.look = -0.02; b.droop = 0.7 * back;
        b.hold = free ? [[-0.42, mix(0.7, 1.15, back), 0.45], [0.42, mix(0.7, 1.15, back), 0.45]] : [[-0.3, 0.72, 0.62], [0.3, 0.72, 0.62]];
        b.say(free ? 0.35 + 0.55 * back : 0.3 * tug);
        drops(t, free ? 0 : 1); pop(clamp01((t - GO) / 0.9)); stump.visible = free;
        oh.position.set(1.95, 3.05 + Math.sin(t * 2) * 0.05, 1.0); oh.material.opacity = back;
      }, (t) => {
        // Before: tight between the bear and the ice. After: it stands in the ice on its own.
        const k = at(t, GO, 0.5), w = Math.sin((t - GO) * 9) * 0.22 * Math.exp(-Math.max(0, t - GO) * 0.7) * k, start = t < GO ? on(g, b, ...RUMP) : [0.1, 0.45, 0.83];
        const tight = [start, [mix(start[0], HOLE[0], 0.4), 0.42, mix(start[2], HOLE[1], 0.4)], [HOLE[0] + 0.22, 0.32, HOLE[1] + 0.09], [HOLE[0], 0.05, HOLE[1]], [HOLE[0], -0.3, HOLE[1]]];
        const alone = [[HOLE[0] + 0.42 + w, 1.55, HOLE[1] + 0.1], [HOLE[0] + 0.12 + w * 0.7, 1.15, HOLE[1] + 0.05], [HOLE[0] - 0.05 + w * 0.3, 0.6, HOLE[1]], [HOLE[0], 0.1, HOLE[1]], [HOLE[0], -0.3, HOLE[1]]];
        tail(tight.map((p, i) => p.map((v, j) => mix(v, alone[i][j], k))));
      }) };
    },
    // 6 Short, stumpy tails
    (g) => {
      const land = (x, z) => flat(x, z) * 0.35;
      island(g, land, '#7fae52');
      meadow(g, land, [['p', -2.75, -0.8, 1.15], ['p', -1.9, -2.0, 1.3], ['p', -0.5, -2.7, 1.25], ['p', 1.1, -2.6, 1.3], ['p', 2.5, -1.5, 1.15], ['f', 0.5, 2.4, 1.4], ['f', -0.6, 2.7, 1.3], ['f', 2.8, 1.1, 1.3], ['m', -2.7, 0.7, 1.2]]);
      const LOOKS = 2.05, b = bruin(g, 0.0, land(0, 0.15), 0.15, LOOKS, 1.15), kid = rename(bruin(g, -1.65, land(-1.65, 1.1), 1.1, 2.3, 0.66), 'cub'), f = sly(g, 'sit', 2.1, land(2.1, 0.75), 0.75, -0.95, 0.88), c = { bear: b, cub: kid, fox: f }, one = fish(f.arms[0], FISH[1], 1.05);
      one.position.set(0, -0.62, 0.14); one.rotation.set(0.5, Math.PI / 2, 0); // in his paw
      const stumps = [b, kid].map((a) => { const s = group(a.body, 0, 0.56, -0.5); ball(s, '#80523a', 0.21, 0, 0.03, -0.12, 1, 1, 1.05); for (const [x, y] of [[-0.1, 0.1], [0.1, 0.1], [0, -0.05]]) ball(s, '#80523a', 0.12, x, y, -0.2); return s; });
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        stumps.forEach((s, i) => { s.rotation.y = Math.sin(t * 7 + i) * 0.35 * (0.4 + 0.6 * Math.max(0, Math.sin(t * 0.9 + i))); });
        // The fox offers a fish; the bear shakes his head.
        f.say(t < 3.5 ? 0.9 * chat(t) : 0.1); f.arms[0].rotation.x = -1.05 + 0.08 * Math.sin(t * 3); f.look = 0.06;
        const no = at(t, 3.4, 0.4) * (1 - at(t, 7, 0.6));
        b.face = -0.35 * (1 - at(t, 7, 1)) - 0.95 * at(t, 7, 1) + 0.35 * Math.sin(t * 5) * no; b.look = 0.04; b.say(0.45 * no * Math.abs(Math.sin(t * 2.5)));
        b.hold = [[0.16, 0.86, 0.6], [-0.16, 0.76, 0.62]]; // arms crossed
        kid.face = -0.7 + 0.25 * Math.sin(t * 1.3); kid.look = 0.14; kid.hold = [[-0.3, 0.7, 0.45], [0.3, 0.7, 0.45]];
      }) };
    },
  ];
});
