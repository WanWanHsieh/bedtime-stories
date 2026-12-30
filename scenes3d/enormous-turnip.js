// 3D scenes for 〈拔蘿蔔〉: one enormous turnip and a row of helpers, each holding on to the one in front.
Art3D.add('enormous-turnip', ({ T, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, glow, heart, sign, sweat, burst, digging, thought, yawner, rename, play, person, grip, walker, prowler, cat, mouse, bigLeaf, crow, cottage, room, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.3 }), INSIDE = () => ({ y: 3.8, z: 10.4, look: 1.15 });
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));
  const land = (x, z) => flat(x, z) * 0.35;
  const V = new T.Vector3(), BACK = new T.Vector3(0, 0, -1);
  const talker = (a, y = -0.14, z = 0.33) => { a.say = yawner(a.head, y, z, 0.085); a.say(0); return a; };

  // ---------- The turnip ----------
  // crown = the leaves; hands[0/1] = where they are held. Its own +z points to the old man. big: 1 = enormous.
  const R = 0.92;
  const turnip = (parent, x, z, turn = 0) => {
    const root = group(parent, x, 0, z), body = group(root);
    root.rotation.y = turn;
    ball(body, '#fff4ec', R, 0, 0, 0, 1, 0.94, 1);
    mesh(new T.SphereGeometry(R * 1.012, 48, 20, 0, TAU, 0, 1.12), '#c46fae', 0, 0, 0, body).scale.y = 0.94;
    const tip = mesh(softCone(0.24, 0.75), '#fff4ec', 0, -0.78, 0, body);
    tip.rotation.x = Math.PI;
    const crown = group(body, 0, 0.82, 0);
    crown.rotation.x = 0.6;
    for (const [sx, sz] of [[0, 0], [-1, 0.2], [1, 0.2], [-0.5, -0.9], [0.5, -0.9]]) {
      limb(crown, '#a4dfae', 0.062, [sx * 0.05, 0, sz * 0.05], [sx * 0.14, 0.52, sz * 0.13]);
      const leaf = bigLeaf(crown, sx * 0.14, 0.48, sz * 0.13, 0.52);
      leaf.rotation.set(sz * 0.55, sx * 0.5 + 0.15, -sx * 0.5);
    }
    const hands = [-1, 1].map((s) => group(crown, -s * 0.1, 0.46, 0.08)); // the old man looks the other way
    return { root, body, crown, hands, tip };
  };
  const DEEP = 0.1; // how high its middle stands while it is in the ground
  const patch = (g, x, z, r = 1.1) => {
    ball(g, '#8a5f45', r, x, 0.0, z, 1, 0.075, 1).castShadow = false;
    for (let i = 0; i < 11; i++) ball(g, '#7a523b', 0.1 + (i % 3) * 0.025, x + Math.cos(i * 0.571) * r * 0.93, 0.03, z + Math.sin(i * 0.571) * r * 0.93, 1.2, 0.6, 1);
  };

  // ---------- The helpers ----------
  const oldMan = (g, size = 1.1) => talker(person('oldMan', g, 0, 0, 0, 0, size, { hair: '#dcdbe2', beard: '#e9e8ee', top: '#5f8fc0', legs: '#7a5a48', hat: '#e6c98a' }), -0.13, 0.4);
  const oldWoman = (g) => {
    const a = talker(person('oldWoman', g, 0, 0, 0, 0, 1.02, { hair: '#dcdbe2', dress: true, top: '#a77cc0' }));
    ball(a.head, '#e0705f', 0.4, 0, 0.1, -0.1, 1.06, 0.98, 1); // headscarf
    ball(a.head, '#e0705f', 0.1, 0, -0.27, -0.42, 1.5, 0.8, 0.8);
    ball(a.body, '#fff6ea', 0.28, 0, 0.66, 0.17, 0.8, 1.1, 0.6);
    return a;
  };
  const girl = (g) => {
    const a = talker(person('girl', g, 0, 0, 0, 0, 0.82, { hair: '#c9803f', style: 'braids', dress: true, top: '#f2b53f' }));
    // A ribbon round her dress, with long ends for the dog to pull.
    mesh(new T.TorusGeometry(0.235, 0.035, 10, 36), '#e0605f', 0, 0.72, 0, a.body).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) ball(a.body, '#e0605f', 0.09, s * 0.09, 0.74, -0.27, 1.2, 0.8, 0.5);
    a.ends = group(a.body, 0, 0.72, -0.27);
    limb(a.ends, '#e0605f', 0.035, [0, 0, 0], [0, 0, -1]);
    // The ends hang down, or run to the mouth of the dog that pulls them.
    a.ribbon = (d) => {
      V.set(0, -0.26, -0.1);
      if (d) { d.head.updateWorldMatrix(true, false); a.body.updateWorldMatrix(true, false); a.body.worldToLocal(d.head.localToWorld(V.set(0, -0.2, 0.47))).sub(a.ends.position); }
      a.ends.scale.z = V.length();
      a.ends.quaternion.setFromUnitVectors(BACK, V.normalize());
    };
    a.ribbon();
    return a;
  };
  const dog = (g) => prowler('dog', g, 0, 0, 0, 0, 0.62);
  const kitty = (g) => walker(cat(g, 0, 0, 0, 0, 0.62), [], 0.13, [-0.04, -0.34, 0.2]);
  const tiny = (g) => { const a = walker(mouse(g, 0, 0, 0, 0, 0.6), [], 0.13, [-0.11, -0.09, 0.13]); a.say = yawner(a.head, -0.14, 0.34, 0.05); a.say(0); return a; };
  const MAKE = { oldMan, oldWoman, girl, dog, cat: kitty, mouse: tiny };
  const team = (g, names) => { const c = {}; for (const n of names) { c[n] = MAKE[n](g); c[n].root.rotation.order = 'YXZ'; } return c; };

  // ---------- The row ----------
  // The turnip stands front left; the helpers stand behind each other along WAY, all looking at it.
  const P = [-2.05, 0.95], WAY = [0.96, -0.28], TURN = Math.atan2(-WAY[0], -WAY[1]);
  const PLACE = { oldMan: 0.98, oldWoman: 1.82, girl: 2.46, dog: 3.33, cat: 4.19, mouse: 4.71 };
  const spot = (d) => [P[0] + WAY[0] * d, P[1] + WAY[1] * d];
  const put = (a, d, lean = 0, up = 0) => { const [x, z] = spot(d); a.root.position.set(x, land(x, z) + up, z); a.root.rotation.set(-lean, TURN, 0); };
  const garden = (g, spots = []) => {
    island(g, land, '#7fae52');
    meadow(g, land, [['p', -2.75, -1.0, 1.1], ['p', -1.9, -2.2, 1.3], ['p', 2.75, -1.45, 1.05], ['g', 0.2, 2.9], ['g', 1.7, 2.5], ['f', 0.9, 2.5, 1.3], ['f', 2.5, 1.5, 1.3], ...spots]);
    // A little fence at the back.
    for (let i = 0; i < 5; i++) { const x = -1.35 + i * 0.36; slab(g, '#f2e3c8', 0.13, 0.62, 0.07, x, 0.32, -2.35, 0.03); }
    for (const y of [0.22, 0.45]) slab(g, '#f2e3c8', 1.6, 0.07, 0.05, -0.63, y, -2.31, 0.02);
    cottage(g, 0.95, -1.95, -0.1, 1.05);
  };
  // Where things of another body are, in the measure of a: point = a place in `other` (an object).
  const reach = (a, other, x, y, z) => { other.updateWorldMatrix(true, false); a.root.updateWorldMatrix(true, false); return a.root.worldToLocal(other.localToWorld(V.set(x, y, z))).toArray(); };
  const HOLD = {
    oldMan: (c, tu) => tu.hands.map((h) => reach(c.oldMan, h, 0, 0, 0)),
    oldWoman: (c) => [-1, 1].map((s) => reach(c.oldWoman, c.oldMan.root, s * 0.23, 0.68, -0.12)),
    girl: (c) => [-1, 1].map((s) => reach(c.girl, c.oldWoman.root, s * 0.23, 0.62, -0.16)),
    cat: (c) => [-1, 1].map((s) => reach(c.cat, c.dog.root, s * 0.22, 0.72, -0.62)),
    mouse: (c) => [-1, 1].map((s) => reach(c.mouse, c.cat.root, s * 0.15, 0.42, -0.36)),
  };
  // Everybody in `names` pulls: heave 0–1 = how far they lean back.
  const pull = (c, tu, names, t, heave, down = DEEP) => {
    const lean = 0.05 + 0.17 * heave;
    tu.root.rotation.x = heave * 0.05; tu.root.position.y = down; tu.crown.rotation.x = 0.6 + heave * 0.12;
    for (const n of names) {
      if (n === 'dog') { put(c.dog, PLACE.dog + 0.55 * lean, 0.25 * lean); c.dog.bark = 0.32; c.dog.look = 0; c.dog.face = 0; c.dog.step(0, 0, 0); c.dog.low = 0.2 * heave; } else put(c[n], PLACE[n] + (n === 'cat' || n === 'mouse' ? 0.4 * lean : 0), n === 'cat' || n === 'mouse' ? 0.5 * lean : lean);
      c[n].look = 0.05 + 0.1 * heave;
    }
    for (const n of names) if (HOLD[n]) c[n].hold = HOLD[n](c, tu);
  };
  const HEAVE = (t) => 0.5 - 0.5 * Math.cos(t * 2.6);
  // A tap makes them bob, but nobody lets go.
  const firm = (c) => () => { Object.values(c).forEach((a) => { if (a.body.position.y > 0.02) a.body.position.y *= 0.12; }); if (c.dog) c.girl.ribbon(c.dog); };
  const blend = (from, to, k) => from.map((p, i) => p.map((v, j) => mix(v, to[i][j], k)));
  const REST = [[-0.3, 0.58, 0.16], [0.3, 0.58, 0.16]];

  return [
    // 1 A little seed
    (g) => {
      garden(g);
      const X = -0.75, Z = 1.35, c = team(g, ['oldMan']), m = c.oldMan, seed = ball(g, '#a4662f', 0.07, 0, 0, 0, 0.8, 1.2, 0.8), bird = rename(crow(g, -2.1, land(-2.1, 0.3), 0.3, 0.9, 0.5, ['#5fa8dc', '#fff0dc', '#3f86bd']), 'bird');
      c.bird = bird;
      m.root.position.set(-0.12, land(-0.12, 0.95), 0.95); m.root.rotation.y = -0.75;
      ball(g, '#8a5f45', 0.7, X, 0, Z, 1.2, 0.07, 0.9).castShadow = false;
      const hole = ball(g, '#5a3a2a', 0.15, X, 0.052, Z, 1, 0.1, 0.8), heap = ball(g, '#7a523b', 0.24, X, 0.03, Z, 1.1, 0.6, 1);
      hole.castShadow = false;
      const dream = thought(g, 1.45, 3.55, 0.2, 0.78, [0.2, 2.1, 0.9]), tu = turnip(dream, 0, 0.3);
      tu.root.scale.set(0.62, 0.62, 0.3); tu.root.position.y = -0.15; tu.crown.rotation.x = 0;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const drop = clamp01((t - 1.4) / 0.6), cover = at(t, 2.2, 0.8), pat = cover * (1 - at(t, 4, 0.6));
        const top = grip(m, X + 0.14, 0.78, Z - 0.08), talk = at(t, 4.2, 0.6);
        // He drops the seed, pushes the soil over it and pats it.
        m.hold = [REST[0], top.map((v, i) => mix(v + (i === 1 ? -0.22 * pat * (0.5 + 0.5 * Math.sin(t * 9)) : 0), [0.44, 1.0 + 0.05 * Math.sin(t * 4), 0.3][i], talk))];
        m.root.rotation.x = 0; m.look = -0.3 + 0.35 * talk; m.face = 0.12 * Math.sin(t) * talk; m.say(t > 4.4 && t < 9 ? 0.8 * chat(t) : 0);
        seed.position.set(X + 0.12 * (1 - drop), mix(0.68, 0.06, drop * drop), Z - 0.1 * (1 - drop)); seed.visible = cover < 0.6;
        heap.scale.setScalar(Math.max(0.001, cover)); heap.scale.y *= 0.6;
        dream.show(t, at(t, 5, 1.5));
        bird.look = 0.05; bird.sing = Math.max(0, Math.sin(t * 5)) * 0.7 * talk;
      }) };
    },
    // 2 Big, bigger, enormous!
    (g) => {
      garden(g);
      const X = -0.95, Z = 0.85, c = team(g, ['oldMan']), m = c.oldMan, wow = sign(g, '!', 0.55), tu = turnip(g, X, Z, 1.9);
      patch(g, X, Z);
      tu.crown.rotation.x = 0.1;
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const jump = (s) => { const k = clamp01((t - s) / 0.7); return smooth(k) + Math.sin(k * Math.PI) * 0.35 * (1 - k); };
        const size = 0.12 + 0.24 * jump(0.8) + 0.28 * jump(2.6) + 0.36 * jump(4.4);
        tu.root.scale.setScalar(size); tu.root.position.y = 0.04 + DEEP * size; tu.root.rotation.z = Math.sin(t * 1.5) * 0.015;
        const x = mix(0.0, 0.85, clamp01(size)), go = clamp01(Math.sin(clamp01((t - 4.4) / 0.7) * Math.PI));
        m.root.position.set(x, land(x, 0.8), 0.8); m.root.rotation.y = -0.95; m.step(t, 10, 0.4 * go);
        const wide = at(t, 4.8, 0.6);
        m.hold = [[mix(-0.3, -0.62, wide), mix(0.6, 1.15 + 0.05 * Math.sin(t * 3), wide), 0.25], [mix(0.3, 0.62, wide), mix(0.6, 1.15 - 0.05 * Math.sin(t * 3), wide), 0.25]];
        m.look = mix(-0.3, 0.12, clamp01(size)); m.face = 0; m.say(wide * (0.45 + 0.25 * Math.sin(t * 2)));
        wow.position.set(x, 2.75 + Math.sin(t * 2) * 0.05, 0.8); wow.material.opacity = wide;
      }) };
    },
    // 3 It does not come up
    (g) => {
      garden(g);
      patch(g, ...P);
      const c = team(g, ['oldMan', 'oldWoman']), tu = turnip(g, P[0], P[1], TURN + Math.PI), m = c.oldMan, w = c.oldWoman, drops = sweat(m, 0.1, 0.1);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const tired = at(t, 5, 0.8);
        pull(c, tu, ['oldMan'], t, HEAVE(t) * (1 - tired));
        drops(t, at(t, 1, 0.6));
        // He looks over his shoulder and calls.
        m.face = 1.0 * tired; m.say(t > 5.3 && t < 8 ? chat(t) : 0.15);
        const k = clamp01((t - 6) / 2.6), go = Math.min(1, k * 8, (1 - k) * 8);
        put(w, mix(4.7, 2.55, k)); w.step(t, 8, 0.7 * go); w.hold = t > 8.6 ? blend(REST, [[-0.4, 1.1, 0.3], REST[1]], at(t, 8.6, 0.5) * (1 - at(t, 11, 0.6))) : null; w.say(t > 8.8 && t < 11 ? 0.8 * chat(t) : 0); w.look = 0.06;
      }, firm(c)) };
    },
    // 4 The old woman pulls too
    (g) => {
      garden(g);
      patch(g, ...P);
      const c = team(g, ['oldMan', 'oldWoman', 'girl']), tu = turnip(g, P[0], P[1], TURN + Math.PI), k0 = c.girl, drops = [sweat(c.oldMan, 0.1, 0.1), sweat(c.oldWoman, 0.1, 0.1)];
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const tired = at(t, 5, 0.8);
        pull(c, tu, ['oldMan', 'oldWoman'], t, HEAVE(t) * (1 - tired));
        drops.forEach((d) => d(t, at(t, 1, 0.6)));
        c.oldWoman.face = 1.0 * tired; c.oldWoman.say(t > 5.3 && t < 8 ? chat(t) : 0.1); c.oldMan.face = 0.25 * tired; c.oldMan.say(0.15);
        const k = clamp01((t - 6) / 2.2), go = Math.min(1, k * 8, (1 - k) * 8);
        put(k0, mix(4.8, 3.05, k), 0, Math.abs(Math.sin(t * 9)) * 0.08 * go); k0.step(t, 9, 0.8 * go);
        k0.hold = t > 8.2 ? blend(REST, [[-0.4, 1.2, 0.2], [0.4, 1.2, 0.2]], at(t, 8.2, 0.5) * (1 - at(t, 11, 0.6))) : null; k0.say(t > 8.2 && t < 11 ? 0.8 * chat(t) : 0); k0.look = 0.06;
      }, firm(c)) };
    },
    // 5 The girl, the dog and the cat
    (g) => {
      garden(g);
      patch(g, ...P);
      const names = ['oldMan', 'oldWoman', 'girl', 'dog', 'cat'], c = team(g, names), tu = turnip(g, P[0], P[1], TURN + Math.PI), drops = [sweat(c.oldMan, 0.1, 0.1), sweat(c.girl, 0.1, 0.1)];
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        pull(c, tu, names, t, HEAVE(t));
        drops.forEach((d) => d(t, at(t, 0.8, 0.6)));
        c.oldMan.say(0.25 * HEAVE(t)); c.oldWoman.say(0.3 * HEAVE(t)); c.girl.say(0.35 * HEAVE(t));
        c.oldWoman.face = 0.35 * Math.sin(t * 0.7); c.cat.droop = 0.4 * HEAVE(t);
      }, firm(c)) };
    },
    // 6 "I can help," squeaked the mouse
    (g) => {
      garden(g);
      patch(g, ...P);
      const names = ['oldMan', 'oldWoman', 'girl', 'dog', 'cat'], c = team(g, [...names, 'mouse']), tu = turnip(g, P[0], P[1], TURN + Math.PI), m = c.mouse, soil = digging(g, P[0] + 0.55, P[1] + 0.65);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const come = at(t, 3, 1), all = at(t, 4.4, 0.8), heave = mix(0.12, HEAVE(t), all);
        pull(c, tu, names, t, heave, DEEP + 0.16 * all + 0.03 * heave * all); // it moves!
        const lean = 0.05 + 0.17 * heave;
        put(m, mix(5.25, PLACE.mouse + 0.4 * lean, come), 0.5 * lean * come, Math.abs(Math.sin(t * 9)) * 0.1 * Math.sin(come * Math.PI));
        m.say(t > 0.6 && t < 2.8 ? chat(t) : 0); m.look = 0.12;
        const mine = [[-0.36, 0.72 + 0.05 * Math.sin(t * 8), 0.2], [0.2, 0.36, 0.26]];
        m.hold = blend(mine, HOLD.mouse(c, tu), at(t, 3.6, 0.5));
        c.cat.face = 1.1 * (at(t, 0.8, 0.5) - at(t, 3.6, 0.6)); c.girl.face = 0.7 * (at(t, 1, 0.5) - at(t, 3.6, 0.6));
        soil(t, all);
        c.oldMan.say(0.4 * heave * all); c.oldWoman.say(0.4 * heave * all); c.girl.say(0.45 * heave * all);
      }, firm(c)) };
    },
    // 7 POP!
    (g) => {
      garden(g);
      patch(g, ...P);
      const names = ['oldMan', 'oldWoman', 'girl', 'dog', 'cat', 'mouse'], c = team(g, names), tu = turnip(g, P[0], P[1], TURN + Math.PI), pop = burst(g, P[0], 0.9, P[1] + 0.3, 1.3), love = [heart(g, 1.35, 2.7, 0, 0.4), heart(g, 0.1, 2.75, 0.2, 0.32)];
      const pit = ball(g, '#4a2f22', 0.8, P[0], 0.045, P[1], 1, 0.06, 1);
      pit.castShadow = false;
      const GO = 1.6, LAND = [-0.95, 0.86, -0.85];
      // Where everyone lands: x, height, z, turn.
      const HEAP = { oldMan: [0.35, 0, 0.1, 0.2], oldWoman: [1.3, 0, 0.0, -0.15], girl: [0.85, 0, 0.95, 0.05], dog: [2.05, 0, 0.75, -0.6], cat: [-0.3, 0, 1.15, 0.35], mouse: [-0.85, 1.64, -0.45, 0.3] };
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        const before = t < GO, f = clamp01((t - GO) / 1.0);
        pull(c, tu, names, t, HEAVE(Math.min(t, GO)), DEEP + 0.2);
        pit.visible = !before; pop(clamp01((t - GO) / 0.9));
        if (before) return;
        // The turnip flies out, turns over once and lands behind them.
        tu.root.position.set(mix(P[0], LAND[0], f), mix(DEEP + 0.2, LAND[1], f) + Math.sin(f * Math.PI) * 1.7, mix(P[1], LAND[2], f));
        tu.root.rotation.set(0, mix(TURN + Math.PI, 0.3, f), smooth(f) * TAU); tu.crown.rotation.x = mix(0.6, -0.3, f);
        tu.tip.visible = f < 0.75;
        names.forEach((n, i) => {
          const a = c[n], late = n === 'mouse' ? 0.75 : i * 0.06, k = smooth(clamp01((t - GO - late) / 0.95)), [x, y, z, turn] = HEAP[n], p = a.root.position, r = a.root.rotation;
          const laugh = at(t, GO + 1.8, 0.6), ha = laugh * (calm ? 0.4 : Math.abs(Math.sin(t * 5 + i)));
          p.set(mix(p.x, x, k), mix(p.y, y || land(x, z), k) + Math.sin(k * Math.PI) * (n === 'mouse' ? 1.3 : 0.55), mix(p.z, z, k));
          r.set(mix(r.x, 0, k), mix(TURN, turn, k), Math.sin(k * Math.PI) * 0.3 * (i % 2 ? 1 : -1) + Math.sin(t * 5 + i) * 0.03 * laugh);
          if (n === 'dog') { a.bark = mix(0.3, 0.35 + 0.5 * ha, k); a.low = k; } else {
            if (i < 3) a.sit = k;
            const up = i < 3 ? [[-0.52, 1.1 + 0.22 * ha, 0.2], [0.52, 1.1 + 0.22 * ha, 0.2]] : n === 'cat' ? [[-0.3, 0.85 + 0.12 * ha, 0.35], [0.3, 0.85 + 0.12 * ha, 0.35]] : [[-0.32, 0.6 + 0.12 * ha, 0.2], [0.32, 0.6 + 0.12 * ha, 0.2]];
            a.hold = blend(a.hold, up, k);
            a.say?.(k * (0.35 + 0.5 * ha));
          }
          a.look = 0.08; a.face = 0.2 * Math.sin(t * 0.9 + i) * laugh;
        });
        love.forEach((h, i) => { h.position.y = 2.7 + Math.sin(t * 1.4 + i * 2) * 0.06; });
      }, (t) => { love.forEach((h, i) => h.scale.setScalar(Math.max(0.001, (i ? 0.32 : 0.4) * at(t, GO + 2, 0.8)))); if (t < GO) firm(c)(); else c.girl.ribbon(); }) };
    },
    // 8 Turnip soup for everybody
    (g) => {
      room(g, { wall: '#8a78b0', floor: '#a8785a', rug: '#c9756a' });
      // A fire at the back.
      const hearth = group(g, 1.75, 0, -2.0);
      hearth.rotation.y = -0.6;
      slab(hearth, '#a39bb0', 1.5, 1.5, 0.5, 0, 0.75, 0, 0.1); slab(hearth, '#8a5a3c', 1.7, 0.14, 0.66, 0, 1.55, 0.02, 0.05); slab(hearth, '#3a2a3a', 0.95, 0.9, 0.1, 0, 0.5, 0.24, 0.05);
      const fire = [[-0.18, 0.5], [0.05, 0.72], [0.24, 0.46]].map(([x, h], i) => mesh(softCone(0.17, h), new T.MeshBasicMaterial({ color: ['#ff9a3d', '#ffc24f', '#ff8a3a'][i] }), x, 0.12, 0.34, hearth));
      limb(hearth, '#6e452c', 0.07, [-0.32, 0.1, 0.36], [0.32, 0.1, 0.36]);
      const shine = glow(g, '#ffb35c', 2.6, 0.35);
      shine.position.set(1.5, 0.6, -1.4);
      const S = 0.3, c = team(g, ['oldMan', 'oldWoman', 'girl', 'dog', 'cat', 'mouse']), TABLE = [0, 1.0], TOP = 0.67;
      mesh(new T.CylinderGeometry(1.08, 1.08, 0.09, 56), '#c08552', TABLE[0], TOP - 0.045, TABLE[1], g); mesh(new T.CylinderGeometry(0.17, 0.36, 0.6, 24), '#8a5a3c', TABLE[0], 0.3, TABLE[1], g);
      const SEAT = { oldMan: [-1.22, 0.2, 0.75, S], oldWoman: [1.22, 0.2, -0.75, S], girl: [0, -0.3, 0, 0.54] };
      for (const [n, [x, z, turn, y]] of Object.entries(SEAT)) { mesh(new T.CylinderGeometry(0.31, 0.34, y, 28), '#8a5a3c', x, y / 2, z, g); c[n].root.position.set(x, y, z); c[n].root.rotation.y = turn; c[n].sit = 1; }
      const settle = (a, x, y, z, turn) => { a.root.position.set(x, y, z); a.root.rotation.y = turn; };
      settle(c.dog, -2.05, 0, 1.2, 0.75); settle(c.cat, 1.85, 0, 1.35, -0.75); settle(c.mouse, 0.2, TOP, 1.72, -0.2);
      // The pot, with pieces of turnip in the soup.
      const pot = group(g, 0, TOP, 1.05);
      mesh(new T.CylinderGeometry(0.4, 0.33, 0.4, 44), '#5a6184', 0, 0.2, 0, pot); mesh(new T.TorusGeometry(0.4, 0.035, 12, 44), '#737ba3', 0, 0.4, 0, pot).rotation.x = Math.PI / 2;
      mesh(new T.CylinderGeometry(0.37, 0.37, 0.02, 40), '#f3cf86', 0, 0.385, 0, pot);
      for (const s of [-1, 1]) mesh(new T.TorusGeometry(0.08, 0.025, 8, 24), '#737ba3', s * 0.42, 0.28, 0, pot);
      for (let i = 0; i < 6; i++) ball(pot, i % 3 ? '#fff4ec' : '#7cb75a', 0.065, Math.cos(i * 1.05) * 0.2, 0.4, Math.sin(i * 1.05) * 0.2, 1.2, 0.6, 1);
      const bowl = (x, y, z, size, color) => { const b = group(g, x, y, z); b.scale.setScalar(size); mesh(new T.CylinderGeometry(0.19, 0.11, 0.15, 32), color, 0, 0.075, 0, b); mesh(new T.CylinderGeometry(0.165, 0.165, 0.02, 32), '#f3cf86', 0, 0.145, 0, b); ball(b, '#fff4ec', 0.05, 0.03, 0.155, 0.02, 1.2, 0.5, 1); return b; };
      const mine = { oldMan: bowl(-0.72, TOP, 0.67, 1, '#4f8fd0'), oldWoman: bowl(0.72, TOP, 0.67, 1, '#e0705f'), girl: bowl(0, TOP, 0.3, 0.95, '#f2b53f') };
      bowl(-1.55, 0, 1.75, 1.05, '#7cb75a'); bowl(1.42, 0, 1.8, 1, '#c98ad0'); bowl(0.13, TOP, 1.94, 0.45, '#ffffff');
      const steam = [0, 1, 2, 3].map(() => { const m = ball(g, clay('#ffffff', { transparent: true }), 0.12, 0, 0, 0); m.castShadow = false; return m; }), love = heart(g, 0, 2.55, -0.2, 0.42);
      return { view: INSIDE, ...play(c, (t, calm) => {
        const at0 = { oldMan: 1.5, oldWoman: 3.2, girl: 4.9 };
        for (const n of ['oldMan', 'oldWoman', 'girl']) {
          const a = c[n], b = mine[n], u = (t - at0[n]) % 6.5, sip = t > at0[n] ? at(u, 0, 0.8) * (1 - at(u, 2, 0.8)) : 0, p = b.userData.home ??= b.position.clone(), q = a.root.position, r = a.root.rotation.y, s = a.root.scale.x;
          // Up to the mouth and down again, always with both hands.
          const mouthAt = [q.x + Math.sin(r) * 0.62 * s, q.y + 0.82 * s, q.z + Math.cos(r) * 0.62 * s];
          b.position.set(mix(p.x, mouthAt[0], sip), mix(p.y, mouthAt[1], sip), mix(p.z, mouthAt[2], sip));
          a.hold = [-1, 1].map((k) => { const h = grip(a, b.position.x + Math.cos(r) * k * 0.17, b.position.y + 0.09, b.position.z - Math.sin(r) * k * 0.17); return [h[0], h[1] + 0.37, h[2]]; });
          a.look = -0.12 + 0.12 * sip; a.face = 0.25 * Math.sin(t * 0.7 + at0[n]) * (1 - sip); a.say(0.2 * sip + (n === 'oldMan' && t > 9 && t < 12 ? 0.5 * chat(t) : 0));
        }
        c.dog.look = -0.45 + 0.12 * Math.sin(t * 4); c.dog.bark = 0.25 + 0.2 * Math.sin(t * 4); c.dog.low = 0.4;
        c.cat.look = -0.3 + 0.08 * Math.sin(t * 3); c.cat.hold = [[-0.2, 0.32, 0.4], [0.2, 0.32, 0.4]];
        c.mouse.hold = [[-0.17, 0.2, 0.34], [0.17, 0.2, 0.34]]; c.mouse.look = -0.12 + 0.1 * Math.sin(t * 3.4); c.mouse.say(0.25 + 0.2 * Math.sin(t * 3.4));
        steam.forEach((m, i) => { const k = (t * 0.26 + i / 4) % 1; m.position.set(Math.sin(k * 6 + i * 2) * 0.12, TOP + 0.5 + k * 0.6, 1.05); m.scale.setScalar(0.4 + k * 0.8); m.material.opacity = Math.sin(k * Math.PI) * 0.35; });
        fire.forEach((f, i) => (f.scale.y = calm ? 1 : 1 + 0.12 * Math.sin(t * 7 + i * 2))); shine.material.opacity = calm ? 0.35 : 0.35 + 0.03 * Math.sin(t * 5);
        love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 7, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
      }, () => ['oldMan', 'oldWoman', 'girl'].forEach((n) => (c[n].body.position.y = -0.37))) }; // tapped: the bowl stays in their hands
    },
  ];
});
