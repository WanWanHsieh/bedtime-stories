// 3D scenes for 〈放羊的孩子〉: Tom calls "Wolf!" twice for fun, and then a real one comes.
Art3D.add('boy-who-cried-wolf', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, heart, sign, tear, zzz, burst, yawner, play, person, sheep, prowler, cottage, room, bed, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.9, z: 11.4, look: 1.35 });
  // A low, wide hill; everybody stands on it with put().
  const hill = (x, z) => flat(x, z) * 0.35 + 0.45 * Math.pow(Math.cos(Math.min(1, Math.hypot(x - 0.6, z) / 2.8) * Math.PI / 2), 2);
  const put = (a, x, z, up = 0) => a.root.position.set(x, hill(x, z) + up, z);
  const green = (g, spots, height = hill) => { island(g, height, '#7fae52'); meadow(g, height, [['f', -2.7, 1.7, 1.2], ['f', 2.8, 1.5, 1.2], ['g', -1.0, 2.8], ['g', 1.3, 2.8], ...spots]); };
  const village = (g) => { cottage(g, -2.5, -1.35, 0.6, 0.55); cottage(g, -1.5, -2.35, 0.35, 0.5); };
  const tree = (g, x, z, size = 1) => {
    const m = group(g, x, hill(x, z), z);
    m.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.17, 0.27, 1.7, 24), COL.trunk, 0, 0.8, 0, m);
    for (const [px, py, pz, r, c] of [[0, 2.35, 0, 0.85, 0], [-0.6, 2.0, 0.1, 0.6, 1], [0.62, 2.05, 0, 0.6, 1], [0.1, 2.0, 0.45, 0.55, 2], [0.1, 2.85, -0.1, 0.55, 2]]) ball(m, COL.leaf[c], r, px, py, pz, 1, 0.85, 1);
    return m;
  };
  const talker = (a, y = -0.14, z = 0.33) => { a.say = yawner(a.head, y, z, 0.085); a.say(0); return a; };
  const tom = (g, x, z, turn, size = 0.98) => talker(person('tom', g, x, hill(x, z), z, turn, size, { hair: '#7a4a2e', top: '#4f86c4', legs: '#8a6a4a' }));
  const grandpa = (g, x, z, turn) => talker(person('grandpa', g, x, hill(x, z), z, turn, 1.15, { hair: '#e8e4dc', beard: '#e8e4dc', top: '#6d8a5a', legs: '#6a5444' }), -0.13, 0.4);
  const FOLK = [{ hair: '#5a3a2a', beard: '#5a3a2a', top: '#c9604f', legs: '#4f5f80' }, { hair: '#a8622e', style: 'braids', dress: true, top: '#5f9e8c' }];
  const folk = (g, i, x, z, turn, size = 1.08) => person(`villager${i + 1}`, g, x, hill(x, z), z, turn, size, FOLK[i]);
  // Tom's stick with a hook, in his right hand.
  const crook = (a) => {
    limb(a.body, '#9a6b42', 0.026, [0.42, 0.02, 0.24], [0.42, 1.36, 0.24]);
    const h = mesh(new T.TorusGeometry(0.1, 0.026, 10, 24, Math.PI * 1.25), '#9a6b42', 0.52, 1.36, 0.24, a.body);
    h.rotation.z = -Math.PI * 0.25;
  };
  const STICK = [0.42, 0.84, 0.24], CALL = [[-0.17, 1.2, 0.42], [0.17, 1.2, 0.42]], UP = [[-0.44, 1.32, 0.16], [0.44, 1.32, 0.16]], TUMMY = [[-0.1, 0.74, 0.3], [0.1, 0.7, 0.32]];
  const flock = (g, spots, size = 0.92) => spots.map(([x, z, turn], i) => sheep(g, `sheep${i + 1}`, x, hill(x, z), z, turn, size));
  const cast = (c, sheepList) => { sheepList.forEach((s, i) => (c[`sheep${i + 1}`] = s)); return c; };
  // Head down in the grass, k 0–1.
  const graze = (s, k, t = 0) => { s.head.position.set(0, mix(0.9, 0.36, k), mix(0.5, 0.66, k)); s.look = -0.45 * k + Math.sin(t * 5) * 0.05 * k; };
  const words = (g, x, y, z) => { const all = [0, 1, 2].map(() => sign(g, '!', 0.5)); return (t, k) => all.forEach((m, i) => { m.position.set(x + (i - 1) * 0.34, y + Math.abs(i - 1) * -0.1 + Math.sin(t * 2 + i) * 0.05, z); m.material.opacity = k; }); };
  const lantern = (a) => {
    const l = group(a.body, 0.42, 0.55, 0.36);
    mesh(new T.CylinderGeometry(0.09, 0.09, 0.2, 20), clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.9 }), 0, 0, 0, l);
    for (const y of [-0.12, 0.12]) mesh(new T.CylinderGeometry(0.11, 0.11, 0.04, 20), '#5a4a42', 0, y, 0, l);
    mesh(new T.TorusGeometry(0.08, 0.014, 8, 20), '#5a4a42', 0, 0.2, 0, l);
    glow(l, '#ffc46b', 2.2, 0.4);
    const light = new T.PointLight('#ffc070', 2.4, 5, 1.5);
    light.position.set(0, 0.2, 0.4);
    l.add(light);
  };
  const LAMP = [0.42, 0.83, 0.36];
  const WOODS = [['p', 2.05, -1.55, 1.3], ['p', 1.2, -2.35, 1.35], ['p', 0.3, -2.8, 1.2]];
  return [
    // 1 A very quiet hill
    (g) => {
      green(g, [['p', -2.4, -1.6, 1.1], ['p', -1.6, -2.4, 1.2], ['s', 2.7, -0.6, 1.1], ['f', 0.3, -1.6, 1]]);
      tree(g, 1.5, -0.95, 1.1);
      const all = flock(g, [[-1.9, 0.6, 0.9], [-0.75, 1.55, -0.6], [-0.65, -0.5, 0.5]]), t0 = tom(g, 1.25, 0.05, -0.25), c = cast({ tom: t0 }, all);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        t0.sit = 1;
        t0.hold = [[-0.2, 0.67, 0.34], [0.2, 0.67, 0.34]];
        t0.face = Math.sin(t * 0.5) * 0.4 - 0.15; t0.look = 0.08;
        all.forEach((s, i) => { const n = Math.sin(t * 0.45 + i * 2); graze(s, clamp01(0.5 + n * 1.6), t + i); });
      }) };
    },
    // 2 "Wolf! Wolf!"
    (g) => {
      green(g, [['p', 2.5, -1.5, 1.1], ['f', 1.2, -1.9, 1], ['s', 2.9, 0.3, 1]]);
      village(g);
      tree(g, 1.6, -1.35, 1);
      const all = flock(g, [[1.35, 1.35, -0.9], [2.3, 0.4, -1.2]]), t0 = tom(g, -0.35, 0.65, -0.75, 1.12), c = cast({ tom: t0 }, all), loud = words(g, -1.25, 2.55, 0.9);
      crook(t0);
      const idea = burst(g, -0.35, 2.9, 0.7, 0.5);
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const think = 1 - at(t, 1.6, 0.4), shout = calm ? 1 : Math.max(0, Math.sin((t - 2) * 3.2)) * (1 - think);
        idea((t - 0.9) / 0.8);
        t0.hold = [CALL[0].map((v, i) => mix([-0.08, 1.12, 0.42][i], v, 1 - think)), STICK];
        t0.say(0.9 * shout); t0.look = mix(0.18, 0.1, 1 - think);
        put(t0, -0.35, 0.65, 0.06 * shout);
        loud(t, (1 - think) * (0.4 + 0.6 * shout));
        all.forEach((s, i) => { graze(s, 1 - at(t, 2.2 + i * 0.3, 0.4)); s.face = -0.3; });
      }) };
    },
    // 3 Only a joke
    (g) => {
      green(g, [['p', 2.4, -1.7, 1.15], ['p', 1.5, -2.4, 1.2], ['s', 2.9, 0.2, 1]]);
      village(g);
      const all = flock(g, [[0.35, -0.85, 0.4], [2.35, -0.4, -0.7]]), t0 = tom(g, 1.35, 0.95, -0.75, 1.05), men = [folk(g, 0, -1.55, 0.75, 0.9), folk(g, 1, -0.55, 1.25, 0.8)], c = cast({ tom: t0, villager1: men[0], villager2: men[1] }, all);
      const marks = men.map(() => sign(g, '?', 0.5));
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const run = clamp01(t / 2), go = Math.min(1, (1 - run) * 6), know = at(t, 3.2, 0.5), ha = Math.abs(Math.sin(t * 6));
        men.forEach((a, i) => {
          const x = mix(-2.45, [-1.55, -0.5][i], run), z = mix([0.45, 1.65][i], [0.75, 1.25][i], run);
          put(a, x, z, Math.abs(Math.sin(t * 9 + i)) * 0.07 * go);
          a.step(t + i, 9, 0.9 * go);
          a.cross(know > 0.5);
          a.hold = know > 0.01 ? [[mix(-0.34, -0.3, know), mix(0.56, 0.62, know), mix(0.14, 0.06, know)], [mix(0.34, 0.3, know), mix(0.56, 0.62, know), mix(0.14, 0.06, know)]] : null;
          a.face = know * Math.sin(t * 2.4 + i) * 0.3 + (1 - know) * Math.sin(t * 3 + i) * 0.5; // no, no, no
          a.look = -0.06 * know;
          marks[i].position.set(x, 2.35 + Math.sin(t * 2 + i) * 0.05, z);
          marks[i].material.opacity = at(t, 2, 0.3) * (1 - know);
        });
        t0.hold = [[-0.48, 0.92, 0.42], TUMMY[1]]; // he points at them
        t0.say(0.45 + (calm ? 0.2 : 0.45 * ha)); t0.look = 0.14;
        put(t0, 1.35, 0.95, 0.05 * ha);
        all.forEach((s, i) => graze(s, 0.5 + 0.5 * Math.sin(t * 0.5 + i * 2), t));
      }) };
    },
    // 4 And once again
    (g) => {
      green(g, [['p', 2.6, -1.4, 1.1], ['f', 0.4, -2.2, 1], ['s', 2.9, 0.4, 1]]);
      village(g);
      tree(g, 1.5, -1.35, 1.05);
      const all = flock(g, [[0.15, -0.4, 0.8], [2.55, 0.2, -0.9]]), t0 = tom(g, 1.15, 1.0, -0.35, 1.05), men = [folk(g, 0, -1.9, 0.6, 0), folk(g, 1, -0.9, 1.3, 0)], c = cast({ tom: t0, villager1: men[0], villager2: men[1] }, all);
      const HOME = [[-2.1, 0.35], [-1.15, 1.25]], HERE = [[-1.05, 0.55], [-0.15, 1.35]];
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const run = clamp01(t / 1.8), back = clamp01((t - 5) / 9), ha = Math.abs(Math.sin(t * 6));
        const go = t < 5 ? Math.min(1, (1 - run) * 6) : 0.55 * Math.min(1, back * 12, (1 - back) * 12), turn = at(t, 4, 0.8);
        men.forEach((a, i) => {
          const x = mix(mix(-2.45, HERE[i][0], run), HOME[i][0], back), z = mix(mix([0.45, 1.65][i], HERE[i][1], run), HOME[i][1], back);
          put(a, x, z, Math.abs(Math.sin(t * (t < 5 ? 9 : 4) + i)) * 0.06 * go);
          a.root.rotation.y = mix(1.2, -0.85, turn); // back home, very cross
          a.step(t + i, t < 5 ? 9 : 4, 0.9 * go);
          a.cross(t > 2.6);
          a.face = 0.45 * Math.sin(t * 1.5 + i) * turn; a.look = -0.14 * turn;
        });
        // Tom rolls about with laughter.
        t0.sit = at(t, 2.4, 0.5); t0.hold = TUMMY;
        t0.say(0.45 + (calm ? 0.2 : 0.45 * ha)); t0.look = 0.3;
        t0.root.rotation.z = Math.sin(t * 3) * 0.1 * t0.sit;
        put(t0, 1.15, 1.0, 0.03 * ha);
        all.forEach((s, i) => { graze(s, 0); s.face = 0.35 * Math.sin(t * 0.7 + i); });
      }) };
    },
    // 5 A real wolf, and nobody comes
    (g) => {
      green(g, WOODS);
      village(g);
      const all = flock(g, [[-0.05, -0.45, 1.0], [0.55, 1.75, 1.1]], 0.85), t0 = tom(g, -0.95, 1.0, 0.35, 1.08), w = prowler('wolf', g, 1.9, hill(1.9, 0.4), 0.4, -1.1, 1.05);
      const men = [folk(g, 0, -2.85, -0.65, 0.7, 0.5), folk(g, 1, -2.35, -0.55, 0.6, 0.5)], c = cast({ tom: t0, wolf: w, villager1: men[0], villager2: men[1] }, all), loud = words(g, -1.0, 2.6, 1.0);
      return { sky: 'dusk', view: VIEW, ...play(c, (t, calm) => {
        const k = at(t, 0.3, 3), go = Math.sin(k * Math.PI), shout = calm ? 1 : Math.max(0, Math.sin(t * 3.4));
        put(w, mix(2.2, 1.65, k), mix(0.25, 0.5, k));
        w.step(t, 4, 0.7 * go); w.low = 0.55; w.look = 0.05; w.face = Math.sin(t * 0.8) * 0.25;
        t0.hold = UP.map(([x, y, z], i) => [x + Math.sin(t * 9 + i) * 0.05, y, z]);
        t0.say(0.4 + 0.55 * shout); t0.cross(true); t0.face = Math.sin(t * 1.6) * 0.5;
        put(t0, -0.95, 1.0, 0.05 * shout);
        loud(t, 0.4 + 0.6 * shout);
        all.forEach((s, i) => { graze(s, 0); s.droop = at(t, 2, 1); s.root.position.x = [-0.05, 0.55][i] + Math.sin(t * 27 + i) * 0.005 * at(t, 2, 1); });
        men.forEach((a, i) => { a.face = Math.sin(t * 2.2 + i) * 0.45; a.hold = TUMMY; a.look = -0.04; }); // only a joke, they think
      }) };
    },
    // 6 Into the woods, and off to Grandpa
    (g) => {
      green(g, [['p', 1.3, -1.85, 1.3], ['p', 2.95, -1.3, 1.15], ['p', 0.35, -2.75, 1.3], ['p', 2.2, -2.3, 1.35], ['p', -0.75, -2.85, 1.2]]);
      cottage(g, -2.1, -0.75, 0.55, 0.92);
      const all = flock(g, [[0.8, -1.25, 0.3], [2.2, -1.25, 0.1], [2.95, 0.15, -0.5]], 0.8), t0 = tom(g, -1.35, 0.55, -2.5), w = prowler('wolf', g, 0.6, hill(0.6, 1.0), 1.0, 1.3, 1.05), c = cast({ tom: t0, wolf: w }, all);
      const FROM = [[-0.4, 0.4], [0.7, 0.5], [1.4, 1.0]], TO = [[0.25, -1.2], [2.05, -0.75], [2.6, 0.45]];
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        all.forEach((s, i) => {
          const k = clamp01((t - 0.3 * i) / 2.4), go = Math.min(1, (1 - k) * 8), x = mix(FROM[i][0], TO[i][0], k), z = mix(FROM[i][1], TO[i][1], k) ;
          graze(s, 0);
          put(s, x + Math.sin(t * 27 + i) * 0.006 * (1 - go), z, Math.abs(Math.sin(t * 9 + i)) * 0.14 * go);
          s.step(t, 11, go);
          s.root.rotation.y = mix(Math.atan2(TO[i][0] - FROM[i][0], TO[i][1] - FROM[i][1]), [0.35, 0.0, -0.75][i], at(t, 2.6 + 0.3 * i, 0.6));
          s.droop = 1; s.face = 0.4 * Math.sin(t * 0.9 + i * 2) * (1 - go);
        });
        const run = clamp01(t / 2.6), wild = Math.min(1, (1 - run) * 6), n = Math.sin((t - 2.6) * 0.5) * (1 - wild);
        put(w, mix(0.1, 0.95, run) + n * 0.25, mix(1.65, 1.15, run), Math.abs(Math.sin(t * 8)) * 0.1 * wild);
        w.step(t, mix(4, 10, wild), 0.9 * wild + 0.35 * Math.abs(Math.cos((t - 2.6) * 0.5)) * (1 - wild));
        w.root.rotation.y = 1.45; w.bark = 0.75 * wild + 0.6 * Math.max(0, Math.sin(t * 2.2)) * (1 - wild); w.face = -0.5 * (1 - wild) + 0.3 * n;
        // Tom runs to the door and knocks.
        const r = clamp01(t / 2.2), away = Math.min(1, (1 - r) * 6), knock = 1 - away;
        put(t0, mix(-0.95, -1.4, r), mix(1.25, 0.39, r), Math.abs(Math.sin(t * 9)) * 0.07 * away);
        t0.step(t, 10, 0.95 * away);
        t0.hold = [-1, 1].map((s) => [s * mix(0.34, 0.22, knock), mix(0.7, 0.6, knock), mix(0.24, 0.38 + Math.max(0, -s * Math.sin(t * 9)) * 0.09, knock)]);
        t0.root.rotation.y = mix(-2.4, -2.59, r); t0.say(0.8); t0.face = 0;
      }) };
    },
    // 7 Grandpa shouts, the wolf runs away
    (g) => {
      green(g, [['p', 1.9, -1.6, 1.3], ['p', 1.0, -2.4, 1.35], ['p', -0.2, -2.7, 1.2]]);
      cottage(g, -2.1, -1.2, 0.5, 0.85);
      const gp = grandpa(g, -0.9, 0.7, 1.1), t0 = tom(g, -1.95, 1.15, 0.9), w = prowler('wolf', g, 0.8, hill(0.8, 0.6), 0.6, 1.8, 1.0), s1 = flock(g, [[0.45, -1.35, 0.35]], 0.75), c = cast({ grandpa: gp, tom: t0, wolf: w }, s1);
      limb(gp.body, '#8a5c3a', 0.035, [0.45, 1.02, 0.2], [0.45, 2.0, 0.3]);
      const loud = words(g, -0.2, 2.75, 1.0);
      return { sky: 'dusk', view: VIEW, ...play(c, (t, calm) => {
        const shout = calm ? 1 : Math.max(0, Math.sin(t * 3)), k = clamp01((t - 1.2) / 2.8), go = Math.min(1, k * 12, (1 - k) * 8);
        gp.hold = [[-0.42, 1.0, 0.3], [0.45, 1.2, 0.22]];
        gp.say(0.35 + 0.6 * shout); gp.look = 0.06; put(gp, -0.9, 0.7, 0.05 * shout);
        loud(t, 0.4 + 0.6 * shout);
        w.root.scale.setScalar(mix(1, 0.66, k)); // far away by the trees
        put(w, mix(0.75, 2.65, k), mix(0.9, -0.45, k), Math.abs(Math.sin(t * 9)) * 0.1 * go);
        w.root.rotation.y = mix(-1.2, 2.18, at(t, 0.8, 0.6));
        w.step(t, 10, go); w.droop = 1; w.low = 0.35; w.face = -0.7 * at(t, 4, 0.6); // one look back
        t0.hold = [null, [0.44, 0.98 + 0.03 * Math.sin(t * 5), 0.4]]; t0.look = 0.05; t0.say(0.3 * shout);
        graze(s1[0], 0); s1[0].face = -0.3 + 0.3 * Math.sin(t * 0.8);
      }) };
    },
    // 8 All safe and sound
    (g) => {
      green(g, [['p', -2.4, -1.5, 1.35], ['p', -1.3, -2.4, 1.4], ['p', 0.1, -2.7, 1.45], ['p', 1.5, -2.4, 1.4], ['p', 2.6, -1.3, 1.3], ['m', 2.6, 0.6, 1.2], ['m', -2.8, 0.4, 1.1]]);
      const gp = grandpa(g, 0.6, 0.2, -0.35), t0 = tom(g, -0.25, 0.7, 0.45), all = flock(g, [[-1.35, 1.2, 0.95], [-1.45, -0.5, 0.7], [1.95, 0.95, -0.8]], 0.9), c = cast({ grandpa: gp, tom: t0 }, all);
      lantern(gp);
      const sorry = tear(t0, 0.2, 0.0, 0.33), love = heart(g, 0.2, 2.95, 0.5, 0.5);
      return { sky: 'dusk', view: VIEW, ...play(c, (t) => {
        // One hand on Tom's shoulder.
        gp.hold = [[-0.6, 0.74, 0.36], LAMP];
        gp.look = -0.16; gp.face = -0.35; gp.say(0.35 * Math.max(0, Math.sin(t * 2.6)) * at(t, 5, 0.5));
        t0.hold = [[-0.1, 0.8, 0.36], [0.1, 0.78, 0.38]];
        t0.look = mix(-0.2, 0.2, at(t, 5, 1)); t0.face = mix(0, 0.35, at(t, 5, 1));
        sorry(t, 1 - at(t, 7, 1));
        all.forEach((s, i) => { graze(s, 0); s.face = 0.25 * Math.sin(t * 0.8 + i * 2); s.look = 0.08; });
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 7.5, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.95 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
    // 9 "We believe you, Tom."
    (g) => {
      const low = (x, z) => flat(x, z) * 0.35;
      green(g, [['p', 0.4, -2.8, 1.15], ['f', -0.4, 2.3, 1.1], ['s', 2.9, 0.4, 1]], low);
      cottage(g, -1.75, -1.48, 0.35, 0.95); cottage(g, 1.68, -1.52, -0.35, 0.95);
      const t0 = tom(g, -1.0, 0.95, 0.95, 1.05), men = [folk(g, 0, 0.75, 0.55, -0.75), folk(g, 1, 1.75, 1.0, -0.95)], s1 = flock(g, [[-2.35, 0.75, 0.9]], 0.85), c = cast({ tom: t0, villager1: men[0], villager2: men[1] }, s1), love = heart(g, 0, 2.6, 0.8, 0.5);
      [t0, ...men, s1[0]].forEach((a) => (a.root.position.y = 0));
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const bow = Math.sin(clamp01((t - 0.8) / 2.6) * Math.PI), glad = at(t, 4, 0.8);
        t0.root.rotation.x = 0; t0.look = -0.5 * bow + 0.08 * glad;
        t0.hold = [[-0.1, 0.8 + 0.02 * glad, 0.36], [0.1, 0.78 + 0.02 * glad, 0.38]];
        men.forEach((a, i) => {
          a.cross(glad < 0.3);
          a.look = 0.05 + Math.sin(t * 3 + i) * 0.1 * glad; // yes, yes
          const wave = Math.sin(t * 6 + i) * 0.07 * glad;
          a.hold = i ? [null, [mix(0.34, 0.5, glad) + wave, mix(0.56, 1.3, glad), 0.18]] : [[mix(-0.34, -0.46, glad), mix(0.56, 0.98, glad), mix(0.14, 0.42, glad)], null];
        });
        graze(s1[0], 0); s1[0].look = 0.1;
        love.scale.setScalar(Math.max(0.001, 0.5 * at(t, 4.6, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.6 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
    // 10 Good night, Tom. Good night, sheep.
    (g) => {
      room(g, { wall: '#6f78b0', rug: '#c9a24a' });
      const b = bed(g, 0.85, -0.75, -0.12, '#c9a24a');
      b.scale.setScalar(0.92);
      const t0 = person('tom', b, 0, 0.42, -0.32, 0, 0.88, { hair: '#7a4a2e', top: '#8fb4de', legs: '#8a6a4a' });
      t0.root.rotation.x = -0.55; // he lies back on his pillow
      const all = [[-1.55, 0.55, 0.7], [-0.55, 1.45, 0.35], [2.35, 1.25, -0.6]].map(([x, z, turn], i) => sheep(g, `sheep${i + 1}`, x, 0, z, turn, 0.85)), c = cast({ tom: t0 }, all);
      slab(g, '#8a6244', 0.55, 0.6, 0.5, 2.5, 0.3, -1.15);
      ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.7 }), 0.2, 2.5, 0.8, -1.15, 1, 0.85, 1);
      glow(g, '#ffc46b', 2.2, 0.3).position.set(2.5, 0.85, -0.8);
      const snore = zzz(g, 1.1, 1.75, -0.7, 0.9);
      return { view: () => ({ y: 3.6, z: 10.8, look: 1.15 }), ...play(c, (t) => {
        const k = at(t, 2, 3);
        t0.sit = 1; t0.sleep = k;
        t0.hold = [[-0.24, 0.72, 0.34], [0.24, 0.72, 0.34]];
        snore(t, at(t, 5, 1.5));
        all.forEach((s, i) => { s.sleep = at(t, 1 + i * 0.6, 2); });
      }, (t) => all.forEach((s, i) => { // the sheep lie down on their tummies
        const k = at(t, 0.6 + i * 0.6, 1.4);
        s.body.position.y -= 0.24 * k;
        s.head.position.set(0, mix(0.9, 0.72, k), 0.52);
      })) };
    },
  ];
});
