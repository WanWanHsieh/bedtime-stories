// 3D scenes for 〈螞蟻與蚱蜢〉: Grasshopper plays all summer; in winter the ants open their door.
Art3D.add('ant-and-grasshopper', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, curve, slab, glow, heart, tear, thought, grumble, zzz, notes, yawner, play, sitter, walker, lids, cheeks, grip, room, snowfall, bigLeaf, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.5, z: 10.4, look: 1.3 }), INSIDE = () => ({ y: 3.6, z: 10.4, look: 1.15 });
  const land = (x, z) => flat(x, z) * 0.4, SNOW = '#f3f7ff';
  const talker = (a, y, z) => { a.say = yawner(a.head, y, z, 0.085); a.say(0); return a; };
  const arm = (body, color, s, x, y) => {
    const m = group(body, s * x, y, 0.03);
    limb(m, color, 0.05, [0, 0, 0], [s * 0.08, -0.26, 0.09]);
    ball(m, color, 0.075, s * 0.1, -0.33, 0.12);
    return m;
  };
  const HAND = [0.1, -0.33, 0.12];
  const face = (head, x, y, z, r) => {
    const whites = [-1, 1].map((s) => ball(head, '#ffffff', r, s * x, y, z, 0.92, 1.12, 0.55)), pupils = lids(head, [-1, 1].map((s) => [s * x * 0.94, y, z + r * 0.42]), r * 0.55);
    return (k) => { pupils(k); whites.forEach((w) => (w.visible = k <= 0.82)); };
  };
  const feeler = (head, color, s, x, y, points, r) => {
    const e = group(head, s * x, y, 0.04), way = points.map(([px, py, pz]) => new T.Vector3(s * px, py, pz)), end = way[way.length - 1];
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(way), 20, 0.018, 10), color, 0, 0, 0, e);
    ball(e, color, r, end.x, end.y, end.z);
    return e;
  };
  // An ant who stands up like a child, with a scarf of her own colour.
  const SCARF = ['#e2574c', '#4f8fd0', '#f0b93a'], SIZE = [0.98, 0.9, 0.74];
  const ant = (g, i, x, z, turn, y = 0, size = SIZE[i]) => {
    const skin = '#a5604c', dark = '#80453a', HIP = 0.4, legs = [];
    let tummy;
    const a = sitter(`ant${i + 1}`, g, x, y, z, turn, size, (body) => {
      tummy = group(body);
      ball(tummy, dark, 0.27, 0, 0.42, -0.31, 0.95, 0.9, 1.2);
      ball(body, skin, 0.2, 0, 0.56, 0, 1, 1.2, 0.95);
      mesh(new T.TorusGeometry(0.135, 0.05, 12, 32), SCARF[i], 0, 0.755, 0.01, body).rotation.x = Math.PI / 2;
      slab(body, SCARF[i], 0.11, 0.24, 0.05, 0.1, 0.63, 0.2, 0.02).rotation.set(-0.12, 0.2, 0.14);
      for (const s of [-1, 1]) {
        const leg = group(body, s * 0.1, HIP, 0);
        limb(leg, dark, 0.052, [0, 0, 0], [0, -0.28, 0]);
        ball(leg, dark, 0.08, 0, -0.345, 0.035, 0.95, 0.65, 1.35);
        legs.push(leg);
        limb(body, dark, 0.035, [s * 0.17, 0.5, 0.02], [s * 0.28, 0.37, 0.1]); // the little arms in the middle
      }
      const head = group(body, 0, 1.04, 0.03);
      ball(head, skin, 0.34, 0, 0, 0, 1.05, 0.95, 0.95);
      curve(head, 0, -0.1, 0.325, 0.075, true, 0.014);
      cheeks(head, 0.235, -0.07, 0.235, 0.055);
      return { head, arms: [-1, 1].map((s) => arm(body, skin, s, 0.17, 0.65)), ears: [-1, 1].map((s) => feeler(head, dark, s, 0.12, 0.27, [[0, 0, 0], [0.05, 0.14, 0.02], [0.17, 0.2, 0.08]], 0.045)), setLids: face(head, 0.135, 0.06, 0.262, 0.095), tap: [0.7, 0.75] };
    });
    walker(a, legs, HIP, HAND);
    const live = a.update;
    a.update = (t) => { live(t); tummy.position.y = 0.16 * a.sit; };
    return talker(a, -0.15, 0.295);
  };
  const hopper = (g, x, z, turn, y = 0, size = 0.98) => {
    const skin = '#94c757', dark = '#5e9a40', light = '#dcefb0', HIP = 0.62, legs = [];
    let tail, hind;
    const a = sitter('grasshopper', g, x, y, z, turn, size, (body) => {
      tail = group(body, 0, 0.8, -0.05);
      limb(tail, skin, 0.15, [0, 0, 0], [0, -0.3, -0.6]);
      for (const s of [-1, 1]) ball(tail, dark, 0.15, s * 0.07, -0.08, -0.42, 0.55, 0.6, 3).rotation.set(-0.46, s * 0.06, 0);
      limb(body, skin, 0.19, [0, 0.74, 0], [0, 1.04, 0]);
      ball(body, light, 0.16, 0, 0.86, 0.075, 0.9, 1.6, 0.85);
      hind = group(body, 0, HIP, 0); // the big folded jumping legs
      for (const s of [-1, 1]) {
        const knee = [s * 0.34, 0.32, -0.42];
        limb(hind, skin, 0.085, [s * 0.14, 0.06, -0.1], knee);
        limb(hind, dark, 0.045, knee, [s * 0.32, -0.55, -0.5]);
        ball(hind, dark, 0.07, s * 0.32, -0.57, -0.45, 0.9, 0.6, 1.5);
        const leg = group(body, s * 0.11, HIP, 0);
        limb(leg, skin, 0.058, [0, 0, 0], [0, -0.48, 0]);
        ball(leg, dark, 0.088, 0, -0.56, 0.04, 0.95, 0.65, 1.4);
        legs.push(leg);
        const bow = ball(body, '#e2574c', 0.085, s * 0.085, 1.155, 0.185, 1.1, 0.85, 0.5); // a red bow tie
        bow.rotation.z = s * 0.25;
      }
      ball(body, '#b73d38', 0.04, 0, 1.155, 0.215);
      const head = group(body, 0, 1.5, 0.05);
      ball(head, skin, 0.34, 0, 0, 0, 0.98, 1.08, 0.95);
      curve(head, 0, -0.14, 0.32, 0.085, true, 0.014);
      cheeks(head, 0.225, -0.1, 0.245, 0.055);
      return { head, arms: [-1, 1].map((s) => arm(body, skin, s, 0.18, 1.02)), ears: [-1, 1].map((s) => feeler(head, dark, s, 0.11, 0.32, [[0, 0, 0], [0.07, 0.26, 0.04], [0.2, 0.42, -0.1], [0.34, 0.42, -0.3]], 0.035)), setLids: face(head, 0.145, 0.08, 0.27, 0.115), tap: [0.85, 1] };
    });
    walker(a, legs, HIP, HAND);
    const live = a.update;
    a.update = (t) => { live(t); hind.scale.y = mix(1, 0.2, a.sit); tail.rotation.x = 0.38 * a.sit; };
    return talker(a, -0.19, 0.29);
  };
  // The violin points up along y, with its strings towards +z.
  const violin = (parent, size = 1) => {
    const v = group(parent), wood = '#b5622f', black = '#3a2a2a';
    v.scale.setScalar(size);
    ball(v, wood, 0.17, 0, 0.14, 0, 1, 0.9, 0.36);
    ball(v, wood, 0.135, 0, 0.34, 0, 1, 0.9, 0.44);
    slab(v, black, 0.05, 0.46, 0.035, 0, 0.55, 0.055, 0.012);
    ball(v, wood, 0.045, 0, 0.8, 0.045);
    slab(v, '#f0d9a8', 0.09, 0.02, 0.05, 0, 0.2, 0.07, 0.008);
    for (const s of [-1, 1]) limb(v, '#fff6ea', 0.004, [s * 0.012, 0.06, 0.082], [s * 0.012, 0.76, 0.08]);
    return v;
  };
  const stick = (parent) => { // the bow: from the hand at 0 along +y
    const b = group(parent);
    limb(b, '#8a4a2a', 0.013, [0, 0, 0], [0, 0.82, 0]);
    limb(b, '#fff6ea', 0.008, [0, 0.05, -0.04], [0, 0.8, -0.03]);
    return b;
  };
  // Violin under the chin: fiddle(t, k) with k 0–1 = how lively; sets both hands.
  const Y = new T.Vector3(0, 1, 0);
  const fiddle = (a) => {
    const v = violin(a.body, 0.95), b = stick(a.body), along = new T.Vector3(0.8, -0.05, 0.6).normalize(), across = new T.Vector3(-0.72, -0.32, 0.62).normalize(), chin = new T.Vector3(0.06, 1.2, 0.34), up = new T.Vector3(), side = new T.Vector3();
    side.copy(along).cross(Y).normalize();
    up.copy(side).cross(along);
    v.quaternion.setFromUnitVectors(Y, along); // first the neck, then the strings turn up
    v.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1).applyQuaternion(v.quaternion), up));
    v.position.copy(chin);
    b.quaternion.setFromUnitVectors(Y, across.clone().negate());
    const bridge = chin.clone().addScaledVector(along, 0.24).addScaledVector(up, 0.105), neck = chin.clone().addScaledVector(along, 0.62).addScaledVector(up, -0.04), hand = new T.Vector3();
    const f = (t, k) => {
      hand.copy(bridge).addScaledVector(across, 0.38 + 0.2 * Math.sin(t * 3.4) * k);
      b.position.copy(hand);
      a.hold = [hand.toArray(), neck.toArray()];
      a.look = -0.04; a.face = 0.22;
    };
    f.show = (on) => { v.visible = b.visible = on; };
    return f;
  };
  const onBack = (a) => { const v = violin(a.body, 0.85); v.position.set(0.12, 0.72, -0.3); v.rotation.set(-0.12, Math.PI, 0.35); return v; };
  // Food.
  const corn = (parent, x, y, z, size = 1) => {
    const c = group(parent, x, y, z);
    c.scale.setScalar(size);
    mesh(new T.CapsuleGeometry(0.115, 0.26, 12, 24), '#ffd24a', 0, 0.05, 0, c);
    for (let i = 0; i < 5; i++) mesh(new T.TorusGeometry(0.112, 0.012, 8, 28), '#e8a92e', 0, -0.06 + i * 0.065, 0, c).rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) { const l = ball(c, '#7cb75a', 0.1, s * 0.07, -0.12, 0.02, 0.8, 1.7, 0.95); l.rotation.z = -s * 0.25; }
    return c;
  };
  const seed = (parent, x, y, z, size = 1) => {
    const c = group(parent, x, y, z);
    c.scale.setScalar(size);
    ball(c, '#dba862', 0.17, 0, 0, 0, 0.85, 1.15, 0.8);
    ball(c, '#b98343', 0.05, 0, 0.18, 0, 1, 0.8, 1);
    return c;
  };
  // Something held in front of the tummy.
  const load = (a, kind, h = 0.62) => {
    const c = (kind === 'corn' ? corn : seed)(a.body, 0, h, 0.38, 1.1);
    if (kind === 'corn') c.rotation.z = 0.5;
    a.hold = [[-0.17, h - 0.03, 0.33], [0.17, h - 0.03, 0.33]];
    return c;
  };
  const pile = (g, x, z, y = 0) => { for (const [px, pz, py, k] of [[-0.3, 0, 0.17, 0], [0.05, 0.12, 0.17, 1], [0.38, -0.02, 0.17, 0], [-0.12, -0.05, 0.45, 1], [0.22, -0.02, 0.45, 0]]) { const c = (k ? corn : seed)(g, x + px, y + py, z + pz); c.rotation.z = k ? 1.35 : 0.3; } };
  // The ants' home: a round hill of earth with a door. nest.door turns open; nest.warm is the light inside.
  const nest = (g, x, z, turn, size, snowy) => {
    const n = group(g, x, land(x, z) - 0.05, z), earth = '#b98d5f';
    n.rotation.y = turn;
    n.scale.setScalar(size);
    const pts = Array.from({ length: 21 }, (_, i) => { const k = i / 20; return new T.Vector2(1.45 * Math.cos(k * Math.PI / 2) ** 0.8 + 0.0001, 1.85 * Math.sin(k * Math.PI / 2)); });
    mesh(new T.LatheGeometry(pts, 56), clay(earth, { side: T.DoubleSide }), 0, 0, 0, n);
    if (snowy) mesh(new T.LatheGeometry(pts.slice(9).map((p) => new T.Vector2(p.x * 1.04 + 0.02, p.y + 0.06)), 56), clay(SNOW, { side: T.DoubleSide }), 0, 0, 0, n);
    else for (const [a, h, r] of [[0.9, 0.9, 1.2], [-1.0, 0.6, 1.36], [0.75, 0.35, 1.42]]) ball(n, '#a57a4e', 0.13, Math.sin(a) * r, h, Math.cos(a) * r, 1.2, 0.8, 0.6);
    const front = group(n, 0, 0, 1.28);
    slab(front, '#e8cfa4', 0.98, 1.24, 0.34, 0, 0.58, 0, 0.16);
    slab(front, new T.MeshBasicMaterial({ color: '#ffd592' }), 0.78, 1.06, 0.06, 0, 0.54, 0.155, 0.03).castShadow = false;
    const door = group(front, -0.38, 0, 0.2);
    slab(door, '#8a5a3c', 0.76, 1.06, 0.07, 0.38, 0.54, 0, 0.03);
    for (const px of [0.2, 0.56]) slab(door, '#74482f', 0.03, 0.9, 0.08, px, 0.54, 0, 0.01);
    ball(door, COL.star, 0.045, 0.66, 0.52, 0.06);
    const light = glow(front, '#ffc46b', 2.4, 0.3);
    light.position.set(0, 0.6, 0.2);
    return Object.assign(n, { door, warm: light });
  };
  // Everything is big for an ant: wheat, sunflowers, grass and toadstools as tall as trees.
  const wheat = (g, x, z, h = 2.2) => {
    const w = group(g, x, land(x, z), z);
    limb(w, '#c9a24a', 0.035, [0, 0, 0], [0, h, 0]);
    for (let i = 0; i < 9; i++) { const b = ball(w, '#edc25a', 0.09, (i === 8 ? 0 : i % 2 ? 1 : -1) * 0.075, h - 0.2 + i * 0.08, 0, 0.75, 1.35, 0.8); b.rotation.z = (i % 2 ? -1 : 1) * 0.35; }
    const l = ball(w, '#9fae4e', 0.12, 0.2, h * 0.45, 0, 2, 0.25, 0.6);
    l.rotation.z = 0.7;
    return w;
  };
  const summer = (g, spots = []) => {
    island(g, land, '#7fb04f', '#9cc865');
    const stalks = [[-2.9, -0.7, 2.0], [-2.45, -1.5, 2.6], [-1.85, -2.1, 2.3], [-1.2, -2.6, 2.7]].map((w) => wheat(g, ...w));
    meadow(g, land, [['g', -0.9, 2.8], ['g', 1.1, 2.8], ['f', -2.5, 1.7, 1.6], ['m', 2.75, 1.35, 1.7], ...spots]);
    return (t) => stalks.forEach((w, i) => (w.rotation.z = Math.sin(t * 1.1 + i) * 0.035));
  };
  const winter = (g) => {
    island(g, land, '#dfe8f7', '#ffffff');
    for (const [x, z, r] of [[-2.7, 1.3, 0.34], [2.7, 1.5, 0.32], [-0.4, 2.85, 0.22], [-2.6, -1.5, 0.45]]) ball(g, SNOW, r, x, land(x, z), z, 1.5, 0.5, 1);
    for (const [x, z, h] of [[-2.35, -1.75, 1.5], [-1.6, -2.4, 1.9]]) { // dry stalks with a cap of snow
      limb(g, '#a58a66', 0.035, [x, 0, z], [x + 0.12, h, z]);
      limb(g, '#a58a66', 0.022, [x + 0.05, h * 0.6, z], [x + 0.4, h * 0.85, z]);
      ball(g, SNOW, 0.12, x + 0.12, h, z, 1.2, 0.7, 1);
    }
    return snowfall(g);
  };
  const put = (a, x, z, up = 0) => a.root.position.set(x, land(x, z) + up, z);
  const TUMMY = [[-0.1, 0.62, 0.26], [0.1, 0.58, 0.27]], HUG = [[0.1, 0.84, 0.26], [-0.1, 0.92, 0.28]];
  const clap = (t, i, h = 0.78) => { const d = 0.035 + 0.16 * Math.abs(Math.sin(t * 5 + i)); return [[-d, h, 0.36], [d, h, 0.36]]; };
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));

  // ---------- Inside the nest ----------
  const inside = (g) => {
    room(g, { wall: '#c39468', floor: '#8f6547', rug: '#d9785a' });
    // The winter store on a shelf at the back, and a lamp.
    slab(g, '#8a5a3c', 1.7, 0.09, 0.42, 1.25, 1.5, -2.35, 0.03).rotation.y = -0.4;
    for (const [i, x] of [0.65, 1.05, 1.45, 1.85].entries()) (i % 2 ? corn : seed)(g, x, 1.75, -2.62 + (x - 0.65) * 0.42);
    const lamp = group(g, 0.3, 2.75, -1.6);
    limb(lamp, '#6a4a3a', 0.02, [0, 0.2, 0], [0, 0.6, 0]);
    ball(lamp, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.9 }), 0.2, 0, 0, 0);
    glow(lamp, '#ffc46b', 2.6, 0.35);
    const light = new T.PointLight('#ffc98a', 6, 9, 1.4);
    light.position.set(0.2, 2.6, 0.6);
    g.add(light);
  };

  return [
    // 1 The ants carry food home
    (g) => {
      const sway = summer(g, [['s', 0.6, -2.7, 1.4]]), a = [0, 1, 2].map((i) => ant(g, i, 0, 0, 1.2));
      nest(g, 1.75, -1.0, -0.45, 1.05);
      const loads = [load(a[0], 'corn'), load(a[1], 'seed'), load(a[2], 'corn', 0.6)], c = { ant1: a[0], ant2: a[1], ant3: a[2] };
      loads[2].scale.setScalar(0.95);
      const FROM = [-0.85, -1.9, -2.7], TO = [0.6, -0.55, -1.65];
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        sway(t);
        a.forEach((x, i) => {
          const k = clamp01(t / 7), go = Math.min(1, (1 - k) * 9), px = mix(FROM[i], TO[i], k), pz = 0.95 + 0.25 * Math.sin(px * 1.1 + 1);
          put(x, px, pz, Math.abs(Math.sin(t * 6 + i)) * 0.03 * go);
          x.root.rotation.y = mix(1.25, [0.1, 0.45, 0.6][i], 1 - go);
          x.step(t + i, 6, 0.85 * go);
          x.look = 0.05; x.face = 0.25 * Math.sin(t * 0.8 + i * 2);
        });
      }) };
    },
    // 2 "Come and play!"
    (g) => {
      const sway = summer(g, [['s', 2.6, -1.4, 1.3], ['f', 1.9, -2.2, 1.7], ['f', 0.6, -2.7, 1.5]]), h = hopper(g, -1.0, 0.4, 0.45, 0.32), a = [0, 1].map((i) => ant(g, i, 0, 0, -0.9)), c = { grasshopper: h, ant1: a[0], ant2: a[1] };
      ball(g, COL.stone, 0.72, -1.0, 0.02, 0.35, 1.25, 0.48, 1);
      const bow = fiddle(h), song = notes(g, [-0.6, 2.0, 0.8], [1.5, 3.3, 0.6], 5);
      load(a[0], 'seed'); load(a[1], 'corn');
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        sway(t);
        bow(t, 1);
        h.say(calm ? 0.6 : 0.35 + 0.35 * Math.sin(t * 2.6)); h.root.rotation.z = Math.sin(t * 1.7) * 0.05;
        song(t, at(t, 0.5, 1));
        a.forEach((x, i) => {
          const k = clamp01(t / 4), go = Math.min(1, (1 - k) * 7);
          put(x, mix([1.9, 2.8][i], [0.85, 1.9][i], k), mix([0.6, 0.4][i], [0.75, 1.25][i], k), Math.abs(Math.sin(t * 6 + i)) * 0.03 * go);
          x.root.rotation.y = mix(-1.3, -0.55, 1 - go);
          x.step(t + i, 6, 0.85 * go);
          x.look = 0.14; x.face = -0.25 + 0.12 * Math.sin(t + i);
        });
      }) };
    },
    // 3 "Winter is far away"
    (g) => {
      const sway = summer(g, [['f', 0.2, -2.7, 1.6], ['s', 2.8, -0.6, 1.3]]), h = hopper(g, -1.35, 0.55, 0.5), a = [0, 1].map((i) => ant(g, i, [0.95, 1.95][i], [0.5, 0.95][i], -0.65)), c = { grasshopper: h, ant1: a[0], ant2: a[1] };
      a.forEach((x) => put(x, x.root.position.x, x.root.position.z)); put(h, -1.35, 0.55);
      const bow = fiddle(h), song = notes(g, [-1.1, 2.2, 0.9], [-2.4, 3.3, 0.6], 3), idea = thought(g, 1.35, 2.75, 0.2, 0.62, [1.1, 1.6, 0.6]);
      load(a[1], 'corn');
      // A snowflake: winter is on their minds.
      const flake = group(idea, 0, 0, 0.2), ice = new T.MeshBasicMaterial({ color: '#6f9fe0' });
      for (let i = 0; i < 6; i++) { const s = group(flake); s.rotation.z = (i * Math.PI) / 3; for (const [p, q] of [[[0, 0, 0], [0, 0.72, 0]], [[0, 0.42, 0], [0.17, 0.6, 0]], [[0, 0.42, 0], [-0.17, 0.6, 0]]]) limb(s, ice, 0.035, p, q).castShadow = false; }
      return { sky: 'day', view: VIEW, ...play(c, (t, calm) => {
        sway(t);
        idea.show(t, at(t, 0.6, 1.4)); flake.rotation.z = t * 0.2;
        a[0].say(t < 4 ? chat(t) : 0); a[0].hold = [[-0.4, 0.78 + 0.04 * Math.sin(t * 4), 0.3], TUMMY[1]]; a[0].face = -0.2;
        a[1].face = -0.15 + Math.sin(t * 2) * 0.2; a[1].look = 0.05;
        const ha = at(t, 3.6, 0.6);
        bow(t, mix(0.35, 1, ha)); song(t, ha);
        h.say(ha * (calm ? 0.5 : 0.3 + 0.4 * Math.abs(Math.sin(t * 5)))); h.look = 0.12 * ha; h.root.rotation.z = Math.sin(t * 1.7) * 0.05 * ha;
      }) };
    },
    // 4 Cold and hungry
    (g) => {
      const snow = winter(g), h = hopper(g, 0.35, 0.65, 0.05), c = { grasshopper: h }, hungry = grumble(g, 0.35, 0.8, 0.95), sad = tear(h, 0.17, -0.02, 0.36);
      onBack(h);
      put(h, 0.35, 0.65);
      // The last leaves come down with the wind.
      const leaves = ['#e08a3c', '#d9604f', '#e8b04a', '#c9783a', '#e08a3c'].map((color, i) => { const l = group(g), m = ball(l, color, 0.17, 0, 0, 0, 1, 0.12, 0.65); m.rotation.z = 0.2; limb(l, '#8a5a3c', 0.012, [0.15, 0, 0], [0.27, 0.03, 0]); return l; });
      const END = [[-1.7, 0.9], [1.9, 0.2], [-0.9, 1.9], [2.0, 1.9], [-2.2, -0.2]];
      return { sky: 'snow', view: () => ({ y: 3.2, z: 9.2, look: 1.2 }), ...play(c, (t, calm) => {
        snow(t);
        leaves.forEach((l, i) => { const k = clamp01((t - i * 0.5) / 5), [x, z] = END[i]; l.position.set(mix(x - 2.2, x, k) + Math.sin(k * 9 + i) * 0.3 * (1 - k), land(x, z) + 0.05 + (1 - k) * 3.4, z); l.rotation.set(Math.sin(k * 11) * 0.6 * (1 - k), i * 1.3 + k * 5, Math.cos(k * 10) * 0.5 * (1 - k)); });
        h.root.position.x = 0.35 + (calm ? 0 : Math.sin(t * 27) * 0.007);
        h.hold = HUG; h.droop = 0.9; h.look = -0.16; h.face = 0.25 * Math.sin(t * 0.6);
        hungry(t, at(t, 1.5, 1)); sad(t, at(t, 3, 1));
      }) };
    },
    // 5 A knock on the ants' door
    (g) => {
      const snow = winter(g), n = nest(g, 1.55, -0.75, -0.65, 1.25, true), h = hopper(g, 0, 0, 1.1), c = { grasshopper: h };
      onBack(h);
      const prints = Array.from({ length: 9 }, (_, i) => { const x = -2.6 + i * 0.3, m = ball(g, '#c3d0e8', 0.08, x, land(x, 1.2) + 0.005, 1.35 - i * 0.035 + (i % 2 ? 0.1 : -0.1), 1.3, 0.12, 0.8); m.castShadow = false; return m; });
      return { sky: 'snow', view: VIEW, ...play(c, (t) => {
        snow(t);
        const k = clamp01(t / 4.5), go = Math.min(1, (1 - k) * 7), here = 1 - go, x = mix(-2.1, 0.02, k), knock = here * (t < 7.5 ? Math.max(0, Math.sin(t * 9)) : 0);
        put(h, x, mix(1.3, 0.92, k)); h.step(t, 5, 0.6 * go); h.root.rotation.y = mix(1.45, 1.35, k);
        prints.forEach((m, i) => (m.visible = -2.6 + i * 0.3 < x - 0.1));
        n.updateWorldMatrix(true, true);
        const spot = g.worldToLocal(n.door.localToWorld(new T.Vector3(0.3, 0.72, 0.06)));
        const to = grip(h, spot.x, spot.y, spot.z);
        h.hold = [HUG[0], here > 0.02 ? [mix(-0.1, to[0], here), mix(0.92, to[1], here), mix(0.28, to[2] - 0.05 - 0.12 * (0.5 - 0.5 * Math.cos(t * 9)) * (t < 7.5 ? 1 : 0), here)] : HUG[1]];
        h.droop = 0.8; h.look = mix(-0.12, 0.02, here); h.face = -0.45 * here;
        h.say(t > 7.8 && t < 13 ? 0.7 * chat(t) : 0);
        n.warm.material.opacity = 0.18 + knock * 0.02;
      }) };
    },
    // 6 "Come in, Grasshopper"
    (g) => {
      const snow = winter(g), n = nest(g, 1.3, -1.05, -0.3, 1.25, true), h = hopper(g, -1.35, 0.8, 0.85), a = [ant(g, 0, 2.05, 1.15, -0.5), ant(g, 1, 1.05, 1.2, -0.4), ant(g, 2, 0.0, 1.55, -0.75)], c = { grasshopper: h, ant1: a[0], ant2: a[1], ant3: a[2] }, love = heart(g, -0.45, 2.35, 0.9, 0.42);
      onBack(h);
      for (const x of [h, ...a]) put(x, x.root.position.x, x.root.position.z);
      n.door.rotation.y = -2.3;
      n.warm.material.opacity = 0.55;
      return { sky: 'snow', view: VIEW, ...play(c, (t) => {
        snow(t);
        const yes = at(t, 3, 0.8), glance = Math.sin(clamp01(t / 3) * Math.PI);
        a[0].face = -0.7 * glance - 0.2 * yes; a[1].face = 0.7 * glance - 0.2 * yes; a[2].face = 0.75 * glance;
        a[0].look = a[1].look = 0.1; a[2].look = 0.2 * yes;
        a[0].hold = [TUMMY[0], TUMMY[1]]; a[1].hold = [TUMMY[0], TUMMY[1]];
        a[2].hold = [yes ? [mix(-0.27, -0.34, yes), mix(0.32, 0.86, yes), mix(0.15, 0.36, yes)] : null, yes ? [mix(0.27, 0.48, yes), mix(0.32, 0.8 + 0.04 * Math.sin(t * 3), yes), mix(0.15, 0.16, yes)] : null];
        a[2].say(t > 3.4 && t < 10 ? chat(t) : 0);
        h.hold = HUG; h.droop = 0.8 * (1 - at(t, 4.5, 1.2)); h.look = mix(-0.16, -0.05, yes); h.face = -0.1;
        love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 5, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.35 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
    // 7 Soup and bread
    (g) => {
      inside(g);
      const h = hopper(g, -0.1, -0.35, 0.05, 0.12, 0.98), a = [ant(g, 0, 1.6, 0.15, -0.65), ant(g, 1, -1.75, 0.2, 0.65), ant(g, 2, 1.75, 1.35, -0.7)], c = { grasshopper: h, ant1: a[0], ant2: a[1], ant3: a[2] };
      slab(g, '#6f4a35', 0.95, 0.24, 0.8, -0.1, 0.12, -0.4, 0.06);
      // A low round table with a bowl of soup and bread.
      mesh(new T.CylinderGeometry(0.98, 0.98, 0.09, 48), '#b67a4c', -0.05, 0.55, 0.72, g);
      mesh(new T.CylinderGeometry(0.16, 0.3, 0.52, 24), '#8a5a3c', -0.05, 0.26, 0.72, g);
      const bowl = group(g, -0.1, 0.6, 0.2);
      mesh(new T.CylinderGeometry(0.29, 0.17, 0.2, 36), '#4f8fd0', 0, 0.1, 0, bowl);
      mesh(new T.CylinderGeometry(0.255, 0.255, 0.02, 36), '#f0a24a', 0, 0.2, 0, bowl);
      for (const [x, z, k] of [[-0.1, 0.05, '#7cb75a'], [0.1, -0.05, '#e2574c'], [0.02, 0.13, '#ffd24a']]) ball(bowl, k, 0.035, x, 0.215, z, 1, 0.6, 1);
      const bread = (parent, x, y, z, s = 1) => { const b = group(parent, x, y, z); b.scale.setScalar(s); ball(b, '#d99a52', 0.19, 0, 0, 0, 1.45, 0.8, 0.95); for (const px of [-0.12, 0, 0.12]) limb(b, '#f6dba6', 0.018, [px - 0.03, 0.135, 0.08], [px + 0.03, 0.14, -0.06]); return b; };
      bread(g, 0.5, 0.72, 0.85); bread(g, -0.6, 0.71, 0.95, 0.85);
      bread(a[0].body, 0, 0.62, 0.4, 0.95); a[0].hold = [[-0.22, 0.58, 0.32], [0.22, 0.58, 0.32]];
      const steam = [0, 1, 2].map(() => { const m = ball(g, clay('#ffffff', { transparent: true }), 0.08, 0, 0, 0); m.castShadow = false; return m; }), sorry = tear(h, 0.17, -0.02, 0.36);
      return { view: INSIDE, ...play(c, (t) => {
        h.sit = 1; h.face = 0.25 * Math.sin(t * 0.5); h.droop = 0.4 * (1 - at(t, 7, 1.5));
        const speak = t > 1.5 && t < 7;
        h.hold = [-1, 1].map((n) => { const p = grip(h, -0.1 + n * 0.31, 0.72, 0.16); return [p[0], p[1] + 0.49, p[2]]; }); // both hands round the warm bowl
        h.look = speak ? -0.12 + 0.05 * Math.sin(t * 2) : 0.06;
        h.say(speak ? 0.6 * chat(t) : 0);
        sorry(t, at(t, 1.5, 0.8) * (1 - at(t, 7, 1)));
        steam.forEach((m, i) => { const k = (t * 0.3 + i / 3) % 1; m.position.set(-0.1 + Math.sin(k * 6 + i * 2) * 0.07, 0.84 + k * 0.3, 0.24); m.scale.setScalar(0.4 + k * 0.7); m.material.opacity = Math.sin(k * Math.PI) * 0.4; });
        a.forEach((x, i) => { x.face = [-0.1, 0.15, -0.1][i] + 0.12 * Math.sin(t * 0.9 + i); x.look = 0.06 + 0.07 * Math.sin(t * 2.6 + i) * at(t, 7, 1); });
        a[1].hold = TUMMY; a[2].hold = at(t, 6.5, 0.5) > 0.5 ? clap(t, 2) : TUMMY;
      }) };
    },
    // 8 Music all winter long
    (g) => {
      inside(g);
      const h = hopper(g, -0.95, -0.45, 0.4), a = [ant(g, 0, 0.75, -0.35, -0.3), ant(g, 1, 1.75, 0.65, -0.65), ant(g, 2, 0.15, 1.25, -0.35)], c = { grasshopper: h, ant1: a[0], ant2: a[1], ant3: a[2] };
      const bow = fiddle(h), song = notes(g, [-0.5, 2.0, 0.2], [1.6, 3.0, -0.2], 6);
      return { view: INSIDE, ...play(c, (t) => {
        bow(t * 1.3, 1); h.root.rotation.z = Math.sin(t * 2.2) * 0.06; h.say(0.3 + 0.25 * Math.sin(t * 2.2));
        song(t, at(t, 0.3, 1));
        a[0].hold = clap(t, 0);
        a.forEach((x, i) => { x.root.position.y = Math.abs(Math.sin(t * 3.3 + i * 1.1)) * 0.12; x.root.rotation.z = Math.sin(t * 3.3 + i * 1.1) * 0.1; x.look = 0.1; x.say(0.3); });
        // Two of them dance: arms up, turning to and fro.
        for (const i of [1, 2]) { a[i].hold = [[-0.42, 0.95 + 0.12 * Math.sin(t * 3.3 + i), 0.16], [0.42, 0.95 - 0.12 * Math.sin(t * 3.3 + i), 0.16]]; a[i].root.rotation.y = -0.4 + Math.sin(t * 1.65 + i) * 0.7; a[i].step(t, 3.3, 0.5); }
      }) };
    },
    // 9 Summer again: work together, rest together
    (g) => {
      const sway = summer(g, [['f', 0.3, -2.7, 1.6]]), h = hopper(g, 0, 0, 1.2), a = [0, 1, 2].map((i) => ant(g, i, 0, 0, 0)), c = { grasshopper: h, ant1: a[0], ant2: a[1], ant3: a[2] };
      nest(g, 1.85, -1.35, -0.4, 0.95);
      const back = onBack(h), bow = fiddle(h), song = notes(g, [-0.9, 2.1, 0.7], [0.9, 3.2, 0.4], 4);
      const loads = [load(h, 'seed', 0.92), load(a[0], 'corn'), load(a[1], 'seed'), load(a[2], 'corn', 0.6)], HELD = loads.map((l) => l.position.clone());
      const FROM = [[-2.3, 0.45], [-0.9, 1.0], [0.0, 0.5], [-1.7, 1.5]], TO = [[-1.35, 0.35], [0.55, 0.45], [1.6, 0.75], [0.75, 1.55]], REST = [-0.35, -0.6, -0.75];
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        sway(t);
        const k = clamp01(t / 4), go = Math.min(1, (1 - k) * 7), down = at(t, 4.2, 0.9), rest = at(t, 5.2, 0.9), music = t > 6.2;
        [h, ...a].forEach((x, i) => {
          put(x, mix(FROM[i][0], TO[i][0], k), mix(FROM[i][1], TO[i][1], k), Math.abs(Math.sin(t * 6 + i)) * 0.03 * go);
          x.step(t + i, 6, 0.8 * go);
          x.root.rotation.y = mix(1.3, i ? REST[i - 1] : 0.5, at(t, 3.7, 0.8));
          // The food is put down on the grass beside them.
          const p = HELD[i], s = x.root.scale.x;
          loads[i].position.set(mix(p.x, i ? 0.42 : -0.5, down), mix(p.y, 0.17 + (i ? 0.27 * rest : 0), down), mix(p.z, 0.36, down));
          loads[i].rotation.z = mix(i % 2 ? 0.5 : 0, i % 2 ? 1.4 : 0.2, down);
          const l = loads[i].position, held = 1 - at(t, 5.0, 0.3);
          if (i || !music) x.hold = [-1, 1].map((n) => { const near = [l.x + n * 0.17, l.y - 0.03, l.z - 0.05], easy = [n * 0.14, i ? 0.55 : 0.9, 0.3]; return easy.map((v, j) => mix(v, down > 0.35 ? mix(near[j], v, clamp01((down - 0.35) * 2)) : near[j], held)); });
          if (i) { x.sit = rest; x.look = 0.12 * rest; x.face = -0.2 * rest + 0.1 * Math.sin(t * 1.3 + i); x.root.rotation.z = Math.sin(t * 1.7 + i) * 0.05 * (music ? 1 : 0); }
        });
        back.visible = !music; bow.show(music);
        if (music) bow(t, 1);
        h.root.rotation.z = music ? Math.sin(t * 1.7) * 0.05 : 0;
        h.say(music ? 0.3 + 0.25 * Math.sin(t * 2.6) : 0);
        song(t, at(t, 6.4, 0.8));
      }) };
    },
    // 10 Good night, Grasshopper. Good night, little ants.
    (g) => {
      inside(g);
      // One big soft bed of leaves for all of them.
      ball(g, '#8a6244', 1.9, 0, 0.02, 0.15, 1.12, 0.12, 0.72);
      ball(g, '#fff0dc', 1.75, 0, 0.12, 0.15, 1.12, 0.11, 0.7);
      const h = hopper(g, -0.25, -0.3, 0.1, 0.26), a = [ant(g, 0, 0.75, -0.05, -0.2, 0.26), ant(g, 1, -1.2, 0.05, 0.3, 0.26), ant(g, 2, 0.5, 0.85, -0.1, 0.24)], c = { grasshopper: h, ant1: a[0], ant2: a[1], ant3: a[2] };
      const cover = bigLeaf(g, -0.95, 0.42, 0.72, 1.0); cover.rotation.set(-1.45, 0, -1.35);
      const v = violin(g, 1.15); v.position.set(2.2, 0.05, -1.35); v.rotation.set(-0.25, -0.5, 0.14);
      const b = stick(g); b.position.set(2.55, 0.03, -1.1); b.rotation.set(-0.3, 0, 0.12);
      const snore = zzz(g, 0.3, 2.0, -0.1, 0.9);
      return { view: INSIDE, ...play(c, (t) => {
        h.sit = 1; h.sleep = at(t, 2.5, 2.5); h.hold = [[-0.14, 0.86, 0.28], [0.12, 0.84, 0.3]];
        h.root.rotation.z = -0.06 * h.sleep;
        a.forEach((x, i) => { x.sit = 1; x.sleep = at(t, 0.8 + i * 0.7, 2); x.hold = TUMMY; x.root.rotation.z = [0.14, -0.14, 0.05][i] * x.sleep; });
        snore(t, at(t, 5, 1.5));
      }) };
    },
  ];
});
