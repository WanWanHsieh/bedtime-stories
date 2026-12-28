// 3D scenes for 〈鴨子和烏龜的野餐〉: a blanket that flies away, a kind rabbit, hungry ants and a bright star.
Art3D.add('duck-turtle-picnic', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, tappable, zzz, thought, rename, play, duck, turtle, bunny, starKid, cottage, room, bed, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const GRASS = '#7fa850', RED = '#d9473f';
  const land = (x, z) => flat(x, z) * 0.35; // nearly level, so the blanket lies well
  const trees = [['p', -2.8, -0.8, 1.05], ['p', -1.8, -2.1, 1.25], ['p', -0.1, -2.8, 1.15]];
  const lawn = (g, more = []) => {
    island(g, land, GRASS);
    meadow(g, land, [...trees, ['p', 1.6, -2.4, 1.2], ['f', -2.7, 1.2, 1.2], ['f', 2.8, 1.0, 1.2], ['g', -1.2, 2.9], ['g', 1.3, 2.9], ...more]);
  };
  const path = (g, z) => { for (let i = 0; i < 13; i++) ball(g, COL.path, 0.24, -2.75 + i * 0.46, 0.02, z + Math.sin(i * 0.9) * 0.1, 1.25, 0.16, 0.9); };

  // The checked blanket, W wide and D deep, lying round the middle of the returned group.
  // cloth.shape(t, ripple, drape): ripple = how much it flutters, drape = how far the edges hang down.
  const W = 2.5, D = 1.7;
  const blanket = (g) => {
    const nx = 15, nz = 11, pos = [], col = [], index = [];
    const red = new T.Color(RED), white = new T.Color('#fff0dc'), mid = new T.Color('#ec9088');
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const n = pos.length / 3, c = i % 2 && j % 2 ? white : i % 2 || j % 2 ? mid : red;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        pos.push(((i + a) / nx - 0.5) * W, 0, ((j + b) / nz - 0.5) * D);
        col.push(c.r, c.g, c.b);
      }
      index.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array(pos.length), 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    geo.setIndex(index);
    const b = group(g);
    mesh(geo, clay('#ffffff', { vertexColors: true, roughness: 1, side: T.DoubleSide }), 0, 0, 0, b).frustumCulled = false;
    const p = geo.attributes.position, n = geo.attributes.normal, v = new T.Vector3();
    b.shape = (t, ripple = 0, drape = 0) => {
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), a = x * 3.2 - t * 6, c = z * 2.6 + t * 3;
        p.setY(i, ripple * (Math.sin(a) * 0.13 + Math.sin(c) * 0.06) - drape * (x * x * 0.36 + z * z * 0.55));
        v.set(-ripple * Math.cos(a) * 0.416 + drape * x * 0.72, 1, -ripple * Math.cos(c) * 0.156 + drape * z * 1.1).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
      }
      p.needsUpdate = n.needsUpdate = true;
    };
    b.shape(0);
    return b;
  };
  const bread = (g, x, y, z, size = 1) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size);
    ball(b, '#eab46c', 0.2, 0, 0.14, 0, 1.75, 0.8, 1);
    for (const i of [-1, 0, 1]) limb(b, '#f6dcae', 0.022, [i * 0.15 - 0.04, 0.29 - Math.abs(i) * 0.035, -0.06], [i * 0.15 + 0.04, 0.29 - Math.abs(i) * 0.035, 0.07]);
    return b;
  };
  const berries = (g, x, y, z, size = 1, plate = true) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size);
    if (plate) mesh(new T.CylinderGeometry(0.3, 0.2, 0.09, 32), '#fff6ea', 0, 0.045, 0, b);
    for (const [px, py, pz, c] of [[-0.12, 0.14, 0.04, '#c93b5b'], [0.1, 0.14, 0.08, '#5a4fb0'], [0, 0.14, -0.11, '#c93b5b'], [0.13, 0.14, -0.07, '#c93b5b'], [-0.02, 0.25, 0.01, '#5a4fb0'], [-0.02, 0.14, 0.15, '#c93b5b']]) ball(b, clay(c, { roughness: 0.35 }), 0.085, px, py, pz);
    return b;
  };
  const basket = (g, x, y, z, size = 1) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.36, 0.28, 0.34, 32), '#b98146', 0, 0.17, 0, b);
    for (const [h, r] of [[0.06, 0.3], [0.18, 0.33], [0.33, 0.37]]) mesh(new T.TorusGeometry(r, 0.028, 8, 36), '#d9a463', 0, h, 0, b).rotation.x = Math.PI / 2;
    mesh(new T.TorusGeometry(0.34, 0.03, 10, 32, Math.PI), '#d9a463', 0, 0.33, 0, b);
    return b;
  };
  // An ant, facing +z. ant.walk 0–1, ant.crumb = what it carries.
  const ant = (g, name, size = 1) => {
    const root = group(g), body = group(root), dark = '#5b3f4d';
    root.scale.setScalar(size);
    ball(body, dark, 0.13, 0, 0.17, -0.2, 0.9, 0.85, 1.2);
    ball(body, dark, 0.08, 0, 0.16, 0);
    const head = group(body, 0, 0.22, 0.15);
    ball(head, dark, 0.12, 0, 0, 0);
    for (const s of [-1, 1]) {
      ball(head, '#ffffff', 0.04, s * 0.055, 0.035, 0.09);
      ball(head, COL.ink, 0.02, s * 0.055, 0.035, 0.125);
      limb(head, dark, 0.012, [s * 0.04, 0.1, 0.02], [s * 0.09, 0.21, 0.07]);
    }
    const legs = [-1, 1].flatMap((s) => [-0.09, 0, 0.09].map((z, i) => {
      const l = group(body, s * 0.05, 0.15, z);
      limb(l, dark, 0.014, [0, 0, 0], [s * 0.12, -0.14, z * 0.6]);
      l.beat = i % 2 ? s : -s;
      return l;
    }));
    const crumb = ball(body, '#e3b06c', 0.1, 0, 0.42, 0.02, 1.2, 0.8, 1);
    tappable(body, name, 0.32, 0.2);
    const a = { root, crumb, walk: 1, jump: -9, poke: (t) => (a.jump = t) };
    a.update = (t) => {
      const j = t - a.jump;
      body.position.y = j >= 0 && j < 0.5 ? Math.sin((j / 0.5) * Math.PI) * 0.35 : 0;
      legs.forEach((l) => (l.rotation.y = Math.sin(t * 13) * 0.4 * l.beat * a.walk));
      head.rotation.z = Math.sin(t * 2 + root.position.x * 3) * 0.08;
    };
    return a;
  };
  const ANTS = ['ant1', 'ant2', 'ant3', 'ant4', 'ant5'];
  const antLine = (g, size) => ANTS.map((name) => ant(g, name, size));
  const named = (ants) => Object.fromEntries(ants.map((a, i) => [ANTS[i], a]));
  // The blanket is laid at 0, SPOT with stones, bread and berries on it.
  const SPOT = 1.0, TOP = 0.05;
  const CORNERS = [[-1.12, -0.72], [1.12, -0.72], [1.12, 0.72], [-1.12, 0.72]];
  const laid = (g) => {
    const b = blanket(g);
    b.position.set(0, TOP, SPOT);
    const stones = CORNERS.map(([x, z]) => ball(g, COL.stone, 0.15, x, TOP + 0.08, SPOT + z, 1.2, 0.75, 1));
    return { b, stones, bread: bread(g, -0.35, TOP, SPOT + 0.15, 1.15), berries: berries(g, 0.45, TOP, SPOT + 0.2, 1) };
  };
  const bush = (g, x, z, size = 1) => {
    const b = group(g, x, 0, z);
    b.scale.setScalar(size);
    for (const [px, py, pz, r, c] of [[0, 0.5, 0, 0.6, '#4f8f45'], [-0.55, 0.36, 0.05, 0.42, '#5c9c4a'], [0.55, 0.38, 0, 0.44, '#5c9c4a'], [0.1, 0.36, 0.42, 0.42, '#6bab54'], [-0.2, 0.75, -0.1, 0.38, '#6bab54'], [0.3, 0.78, -0.05, 0.36, '#5c9c4a']]) ball(b, c, r, px, py, pz);
  };
  const BUSH = [1.95, -0.15], HIGH = 1.62; // where the blanket hangs
  // Lines of wind blowing to the right.
  const wind = (g) => {
    const all = [[2.2, 0.4], [1.6, 0.9], [2.75, 0], [1.1, 1.6], [1.95, -0.4]].map(([y, z], i) => {
      const m = limb(g, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true }), 0.02, [-0.4, y, z], [0.4, y, z]);
      m.castShadow = m.receiveShadow = false;
      m.n = i;
      return m;
    });
    return (t, k) => all.forEach((m) => {
      const a = (t * 0.55 + m.n * 0.37) % 1;
      m.position.x = mix(-2.8, 2.8, a);
      m.material.opacity = Math.sin(a * Math.PI) * 0.7 * k;
    });
  };
  const stroll = (a, t, speed, k) => a.step(t, speed, k);
  return [
    // 1 "Let us have a picnic tonight!"
    (g) => {
      lawn(g);
      const c = { duck: duck(g, -1.05, 0, 1.0, 0.5, 1.3), turtle: turtle(g, 1.0, 0, 1.0, -0.5, 1.25) };
      const idea = thought(g, 0.75, 3.05, -0.2, 0.66, [1.0, 1.5, 1.2]);
      const cloth = blanket(idea);
      cloth.position.set(0, -0.35, 0.45);
      cloth.rotation.x = 0.75;
      cloth.scale.setScalar(0.5);
      c.star = starKid(idea, -0.35, 0.32, 0.35, 0.42, 'happy', false);
      c.small = rename(starKid(idea, 0.42, 0.36, 0.35, 0.3, 'happy', false), 'small');
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const say = at(t, 0.5, 0.5) * (1 - at(t, 3, 0.6));
        c.duck.open = say * (0.6 + Math.sin(t * 8) * 0.35);
        c.duck.jaw.rotation.x = 0.35 * say * (0.5 + 0.5 * Math.sin(t * 9));
        c.duck.look = 0.12;
        c.turtle.look = 0.15 + 0.2 * at(t, 3.2, 0.8);
        idea.show(t, at(t, 3.4, 1.4));
      }) };
    },
    // 2 Bread, berries and a red blanket
    (g) => {
      lawn(g);
      path(g, 1.7);
      const c = { duck: duck(g, -0.6, 0, 1.0, 0.4, 1.25), turtle: turtle(g, 1.25, 0, 0.9, 0.7, 1.2) };
      // Folded up on her shell.
      const roll = group(c.turtle.body, 0, 0.8, -0.05);
      for (let i = 0; i < 3; i++) slab(roll, i % 2 ? '#fff0dc' : RED, 0.66 - i * 0.03, 0.1, 0.44, 0, 0.05 + i * 0.09, 0, 0.045);
      const b = basket(g, 0.15, 0, 1.75, 1), loaf = bread(b, 0, 0, 0, 0.85), fruit = berries(b, 0, 0, 0, 0.9, false);
      loaf.rotation.y = 0.5;
      const drop = (o, t, start, x, y, z) => {
        const k = clamp01((t - start) / 0.8);
        o.position.set(mix(x - 0.75, x, k), mix(0.6, y, k) + Math.sin(k * Math.PI) * 0.85, z);
        o.scale.setScalar(0.88 * Math.max(0.001, smooth(k * 4)));
      };
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        drop(loaf, t, 0.8, -0.12, 0.32, 0.06);
        loaf.rotation.z = 0.6;
        drop(fruit, t, 2.0, 0.14, 0.27, 0.08);
        const up = at(t, 3.6, 0.8), k = clamp01((t - 5) / 22), go = Math.min(1, k * 30, (1 - k) * 30);
        c.duck.open = 0.5 * (at(t, 0.6, 0.2) * (1 - at(t, 1.5, 0.3)) + at(t, 1.8, 0.2) * (1 - at(t, 2.7, 0.3)));
        // Off they go, she with the basket on her wing.
        const x = mix(-0.6, 0.2, k), tx = mix(1.25, 1.85, k);
        c.duck.root.position.x = x;
        c.duck.root.rotation.y = mix(0.4, 1.05, at(t, 4.4, 0.7));
        c.duck.step(t, 5, go);
        c.turtle.root.position.x = tx;
        c.turtle.root.rotation.y = mix(0.7, 1.05, at(t, 4.4, 0.7));
        stroll(c.turtle, t, 4, go);
        c.duck.look = 0.08;
        b.position.set(mix(0.15, x + 0.28, up), mix(0, 0.3, up) + Math.sin(up * Math.PI) * 0.3 + Math.abs(Math.sin(t * 5)) * 0.03 * go, mix(1.75, 1.85, up) + Math.sin(up * Math.PI) * 0.15);
      }) };
    },
    // 3 "Wait for me!" "I will walk slowly, too."
    (g) => {
      lawn(g);
      path(g, 1.45);
      const c = { duck: duck(g, -1, 0, 0.75, 1.2, 1.2), turtle: turtle(g, -2, 0, 1.6, 1.2, 1.15) };
      const roll = group(c.turtle.body, 0, 0.8, -0.05);
      for (let i = 0; i < 3; i++) slab(roll, i % 2 ? '#fff0dc' : RED, 0.66 - i * 0.03, 0.1, 0.44, 0, 0.05 + i * 0.09, 0, 0.045);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        const slow = (s) => mix(-2.1, 0.5, clamp01(s / 30)), end = 1 - at(t, 29, 1);
        const x = slow(t);
        c.turtle.root.position.x = x;
        stroll(c.turtle, t, 4.5, end);
        const call = at(t, 1.8, 0.4) * (1 - at(t, 4, 0.5));
        c.turtle.look = 0.1 + 0.25 * call;
        c.turtle.face = -0.35 * at(t, 7, 1);
        // Far ahead, a look back, and back to her friend.
        const fast = clamp01(t / 2.4), back = clamp01((t - 4.2) / 2.4), beside = slow(Math.max(6.6, t)) + 0.75;
        c.duck.root.position.x = mix(mix(-1.2, 1.9, fast), beside, smooth(back));
        const turn = at(t, 2.4, 0.5) * (1 - at(t, 6.4, 0.6));
        c.duck.root.rotation.y = mix(1.2, -1.0, turn);
        c.duck.step(t, 8, Math.max(Math.min(1, (1 - fast) * 8), Math.min(1, back * 8) * end));
        c.duck.face = 0.35 * at(t, 7, 1);
      }) };
    },
    // 4 Whoosh! The wind takes the blanket
    (g) => {
      lawn(g);
      bush(g, ...BUSH, 1.25);
      const c = { duck: duck(g, -1.75, 0, 0.7, 0.9, 1.15), turtle: turtle(g, -0.95, 0, 1.75, 0.9, 1.1) };
      const cloth = blanket(g), blow = wind(g);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        const k = clamp01((t - 1.6) / 3.2), s = smooth(k), up = Math.sin(k * Math.PI);
        cloth.position.set(mix(0.75, BUSH[0], s), mix(TOP, HIGH, s) + up * 1.15, mix(1.2, BUSH[1], s));
        cloth.rotation.set(0.95 * up, 0.25 * s, 0.3 * up); // its top towards us
        cloth.scale.setScalar(mix(1, 0.82, s));
        cloth.shape(t, Math.min(1, at(t, 0.8, 0.8)) * mix(1, 0.12, at(t, 4.4, 0.6)) * (k > 0 ? 1 : 0.3 * at(t, 0.8, 0.6)), at(t, 4.2, 0.6));
        blow(t, at(t, 0.4, 0.6) * (1 - 0.6 * at(t, 5, 1)));
        const oh = at(t, 2, 0.4);
        c.duck.open = oh * (0.65 + Math.sin(t * 9) * 0.35) * (1 - 0.6 * at(t, 6, 1));
        c.duck.jaw.rotation.x = 0.4 * oh;
        c.duck.look = 0.25 * oh;
        c.turtle.look = 0.35 * oh;
      }) };
    },
    // 5 "I will get it!"
    (g) => {
      lawn(g);
      bush(g, ...BUSH, 1.25);
      const c = { duck: duck(g, -2.05, 0, 0.5, 0.8, 1.05), turtle: turtle(g, -1.75, 0, 1.75, 0.95, 1.0), bunny: bunny(g, 0.9, 0, 0.9, 0.8, 1.3) };
      const cloth = blanket(g);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        // Hop, hop, a high jump – and down it comes.
        const k = clamp01((t - 0.3) / 1.6), jump = clamp01((t - 2.2) / 0.9), pull = clamp01((t - 2.7) / 1.9);
        // First off the bush, then in front of her like a towel, and flat on the grass.
        const off = smooth(pull / 0.5), side = smooth((pull - 0.35) / 0.65), tilt = Math.sin(pull * Math.PI) * 1.1;
        c.bunny.root.position.set(mix(-0.7, 0.35, k), Math.abs(Math.sin(k * Math.PI * 3)) * 0.35 + Math.sin(jump * Math.PI) * 0.9, mix(1.1, 0.45, k));
        c.bunny.root.rotation.y = mix(mix(1.3, 1.0, k), -0.2, at(t, 3.6, 0.9));
        c.bunny.reach = mix(at(t, 2.1, 0.3), 0.42, at(t, 4.2, 0.8));
        c.bunny.look = 0.25 * at(t, 1.6, 0.4) * (1 - at(t, 3.2, 0.6));
        cloth.position.set(mix(BUSH[0], 0.45, side), mix(HIGH, TOP, side) + 0.7 * Math.sin(tilt), mix(BUSH[1], 1.85, off));
        cloth.rotation.set(tilt, mix(0.25, 0.1, side), 0);
        cloth.scale.setScalar(mix(0.82, 0.8, side));
        cloth.shape(t, 0.1 + 0.5 * Math.sin(pull * Math.PI) - 0.1 * at(t, 4.4, 0.5), 1 - off);
        const glad = at(t, 4, 0.6);
        c.duck.open = glad * (0.6 + Math.sin(t * 8) * 0.35);
        c.duck.look = c.turtle.look = 0.18;
      }) };
    },
    // 6 Everything is ready … and here come the ants
    (g) => {
      lawn(g);
      const table = laid(g), ants = antLine(g, 0.9);
      const c = { duck: duck(g, -1.15, 0, -0.25, 0.4, 1.15), turtle: turtle(g, 0.65, 0, -0.55, -0.1, 1.15), ...named(ants) };
      const pop = (o, t, start, y) => {
        const k = clamp01((t - start) / 0.5);
        o.position.y = y + (1 - k * k) * 0.9;
        o.visible = k > 0;
      };
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        table.stones.forEach((s, i) => pop(s, t, 0.4 + i * 0.4, TOP + 0.08));
        pop(table.bread, t, 2.3, TOP);
        pop(table.berries, t, 2.8, TOP);
        // One after the other, up to the edge of the blanket.
        ants.forEach((a, i) => {
          const far = 2.55 - i * 0.55, k = clamp01(((t - 3.4 - i * 1.25) * 0.45) / far);
          a.root.position.set(2.6 - far * k, 0.02, mix(1.55, 2.25, smooth(k * far * 0.7)));
          a.root.rotation.y = -Math.PI / 2 + 0.3;
          a.root.scale.setScalar(0.9 * Math.max(0.001, smooth(k * far * 3)));
          a.walk = Math.min(1, (1 - k) * 8);
          a.crumb.visible = false;
        });
        const see = at(t, 5.5, 0.6);
        c.duck.open = 0.35 * at(t, 0.3, 0.3) * (1 - at(t, 3, 0.5)) * (1 + Math.sin(t * 7)) + 0.35 * see;
        c.duck.face = 0.55 * see;
        c.duck.look = -0.1 * see;
        c.duck.jaw.rotation.x = 0.3 * see;
        c.turtle.face = 0.6 * see;
      }) };
    },
    // 7 "We have plenty."
    (g) => {
      lawn(g);
      laid(g);
      const ants = antLine(g, 1.0);
      const c = { duck: duck(g, -1.5, 0, 0.0, 0.45, 1.1), turtle: turtle(g, 1.35, 0, -0.35, -0.45, 1.1), bunny: bunny(g, 0.05, 0, -0.35, 0, 1.15), ...named(ants) };
      const berry = ball(c.bunny.body, clay('#c93b5b', { roughness: 0.35 }), 0.085, 0, 0.72, 0.5);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        let give = 0;
        // Round the corner of the blanket and home to the left, each with a crumb.
        ants.forEach((a, i) => {
          const k = (t * 0.045 + i / 5) % 1;
          a.root.position.set(mix(1.0, -2.75, k), 0.02, 2.2 + Math.sin(k * Math.PI) * 0.2 - k * 0.55);
          a.root.rotation.y = -Math.PI / 2 - 0.15 + k * 0.3;
          a.root.scale.setScalar(Math.max(0.001, Math.min(1, k * 14, (1 - k) * 14)));
          // The duck throws each one a crumb as it goes by.
          const f = clamp01((k - 0.42) / 0.05), r = a.root.rotation.y, dx = -1.2 - a.root.position.x, dz = 0.6 - a.root.position.z;
          a.crumb.position.set((dx * Math.cos(r) - dz * Math.sin(r)) * (1 - f), mix(0.85, 0.42, f) + Math.sin(f * Math.PI) * 0.4, mix(dx * Math.sin(r) + dz * Math.cos(r), 0.02, f));
          a.crumb.scale.set(1.2, 0.8, 1).multiplyScalar(Math.max(0.001, clamp01(f * 6)));
          if (k > 0.36 && k < 0.5) give = Math.sin(((k - 0.36) / 0.14) * Math.PI);
        });
        c.duck.open = 0.1 + 0.6 * give;
        c.duck.look = -0.12;
        c.turtle.look = 0.05;
        const bite = 0.5 + 0.5 * Math.sin(t * 1.3);
        c.bunny.reach = 0.35 + 0.1 * bite;
        berry.position.y = 0.72 + 0.1 * bite;
        c.bunny.look = -0.08 * bite;
      }) };
    },
    // 8 "Look at that bright one."
    (g) => {
      lawn(g);
      laid(g);
      const c = { duck: duck(g, -0.75, 0, -0.3, 0.25, 1.15), turtle: turtle(g, 0.5, 0, -0.55, -0.1, 1.15), bunny: bunny(g, 1.7, 0, 0.6, -0.4, 1.05), star: starKid(g, 0.35, 3.55, -1.2, 0.8) };
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        const wave = at(t, 0.3, 0.4), k = clamp01((t - 2.6) / 2.6), last = at(t, 5.4, 0.6) * (1 - at(t, 7.8, 0.6)), gone = clamp01((t - 8.4) / 2);
        c.bunny.root.position.set(mix(1.75, 2.55, k) - 0.1 * gone, Math.abs(Math.sin(k * Math.PI * 5)) * 0.3 + Math.abs(Math.sin(gone * Math.PI * 4)) * 0.2, mix(0.6, -0.9, k) - 0.8 * gone);
        c.bunny.root.rotation.y = mix(mix(-0.4, 2.6, at(t, 2.2, 0.5)), -0.3, last);
        c.bunny.root.scale.setScalar(Math.max(0.001, mix(1.05, 0.7, k) * (1 - smooth(gone))));
        c.bunny.reach = wave * (0.8 + Math.sin(t * 7) * 0.2) * (1 - at(t, 2.2, 0.4) + 0.9 * last);
        const out = at(t, 4.4, 1.6), up = at(t, 5.6, 1);
        c.star.root.scale.setScalar(Math.max(0.001, 0.8 * out));
        c.star.bright = 1.2 * out;
        c.duck.look = 0.42 * up;
        c.turtle.look = 0.48 * up;
        c.duck.face = 0.45 * at(t, 0.5, 0.5) * (1 - up);
        c.duck.open = 0.5 * at(t, 0.8, 0.4) * (1 - at(t, 2.8, 0.5));
      }) };
    },
    // 9 The best picnic, and slowly home
    (g) => {
      lawn(g);
      path(g, 1.6);
      cottage(g, 2.05, -0.55, -0.3, 1.05);
      const c = { duck: duck(g, -1.2, 0, 0.75, 0.9, 1.15), turtle: turtle(g, -1.7, 0, 1.75, 0.9, 1.1) };
      return { view: NEAR, ...play(c, (t) => {
        const k = clamp01((t - 4) / 26), go = Math.min(1, k * 40, (1 - k) * 40);
        const gape = at(t, 0.8, 0.6) * (1 - at(t, 2.6, 0.6));
        c.duck.root.position.x = mix(-1.2, 1.15, k);
        c.turtle.root.position.x = mix(-1.75, 0.6, k);
        c.duck.root.rotation.y = c.turtle.root.rotation.y = mix(0.6, 1.1, at(t, 3.4, 0.7));
        c.duck.step(t, 4, go);
        stroll(c.turtle, t, 4, go);
        c.duck.jaw.rotation.x = 0.65 * gape;
        c.duck.look = 0.25 * gape;
        c.duck.open = 0.6 * gape;
        c.duck.sleep = 0.35 * at(t, 4, 1);
        c.turtle.sleep = Math.max(0.55 * at(t, 2.6, 1), 0.7 * at(t % 7, 5.4, 0.5) * (1 - at(t % 7, 6.3, 0.4)));
      }) };
    },
    // 10 Stars and bread and berries
    (g) => {
      room(g, { wall: '#8b7bb8', rug: '#7fa87a' });
      const b1 = bed(g, -1.05, -0.35, 0.06, '#e58fa3'), b2 = bed(g, 1.05, -0.35, -0.06, '#7c8fd1');
      b1.scale.setScalar(0.9);
      b2.scale.setScalar(0.9);
      b2.hump.visible = false;
      const c = { duck: duck(b1, 0, 0.14, -0.5, 0.1, 1.05), turtle: turtle(b2, 0, 0.84, 0.05, -0.1, 1.0) };
      const dream = thought(g, 0.1, 3.1, -0.6, 0.66, [-0.7, 1.75, 0]);
      c.star = starKid(dream, 0, 0.42, 0.35, 0.42, 'happy', false);
      bread(dream, -0.6, -0.35, 0.4, 1.3).rotation.x = 0.4;
      berries(dream, 0.55, -0.4, 0.4, 1.2).rotation.x = 0.4;
      const z = zzz(g, 1.55, 1.9, 0.7, 0.75);
      return { view: NEAR, ...play(c, (t) => {
        c.duck.sleep = at(t, 0.8, 1.5);
        c.turtle.sleep = at(t, 1.4, 1.5);
        dream.show(t, at(t, 3.2, 1.6));
        z(t, at(t, 3.5, 1));
      }) };
    },
  ];
});
