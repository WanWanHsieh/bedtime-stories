// 3D scenes for 〈城市老鼠與鄉下老鼠〉: seeds in a quiet field, a feast in a grand house, and home again.
Art3D.add('town-and-country-mouse', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, glow, cheese, sweat, rename, play, mouse, prowler, room, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const GRASS = '#9aae55';
  const land = (x, z) => flat(x, z) * 0.4;
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  // The country mouse with a straw hat and a green scarf, the town mouse with a top hat and a bow tie.
  const country = (g, x, z, turn, size = 1.2, y = 0) => {
    const a = mouse(g, x, y, z, turn, size);
    mesh(new T.CylinderGeometry(0.23, 0.24, 0.03, 32), '#e6c069', 0, 0.265, 0.02, a.head);
    ball(a.head, '#e6c069', 0.14, 0, 0.28, 0.02, 1, 0.8, 1);
    mesh(new T.TorusGeometry(0.19, 0.055, 10, 30), '#5f9e5c', 0, 0.55, 0.04, a.body).rotation.x = Math.PI / 2;
    return a;
  };
  const town = (g, x, z, turn, size = 1.25, y = 0) => {
    const a = rename(mouse(g, x, y, z, turn, size), 'townMouse');
    mesh(new T.CylinderGeometry(0.21, 0.21, 0.025, 32), '#3a3558', 0, 0.265, 0.02, a.head);
    mesh(new T.CylinderGeometry(0.135, 0.125, 0.22, 32), '#3a3558', 0, 0.38, 0.02, a.head);
    mesh(new T.CylinderGeometry(0.132, 0.13, 0.05, 32), '#c9475a', 0, 0.305, 0.02, a.head);
    for (const s of [-1, 1]) { const b = mesh(softCone(0.075, 0.14), '#c9475a', s * 0.13, 0.53, 0.27, a.body); b.rotation.z = s * Math.PI / 2; }
    ball(a.body, '#a83348', 0.035, 0, 0.53, 0.29);
    return a;
  };
  const wheat = (g, x, z, size = 1) => {
    const w = group(g, x, land(x, z), z);
    w.scale.setScalar(size);
    for (const [a, h] of [[-0.22, 1.05], [0, 1.25], [0.2, 1.1]]) {
      const s = group(w, a * 0.5, 0, a * 0.3);
      s.rotation.z = -a;
      limb(s, '#c9a24a', 0.018, [0, 0, 0], [0, h, 0]);
      for (let i = 0; i < 4; i++) for (const d of [-1, 1]) ball(s, '#efc65a', 0.05, d * 0.04, h - 0.08 + i * 0.08, 0, 0.8, 1.4, 0.8);
    }
    return w;
  };
  const seeds = (g, x, y, z, n = 9, size = 1) => { for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt(i / n) * 0.3 * size; ball(g, i % 3 ? '#efc65a' : '#c98a4b', 0.055 * size, x + Math.cos(a) * r, y + 0.04, z + Math.sin(a) * r, 1, 0.7, 1.3); } };
  const corn = (g, x, y, z, size = 1, turn = 0) => {
    const c = group(g, x, y, z);
    c.rotation.set(0, turn, Math.PI / 2 - 0.15);
    c.scale.setScalar(size);
    limb(c, '#ffd24a', 0.12, [0, -0.18, 0], [0, 0.22, 0]);
    for (let i = 0; i < 24; i++) ball(c, '#ffe07a', 0.035, Math.cos(i * 1.05) * 0.115, -0.18 + Math.floor(i / 6) * 0.13, Math.sin(i * 1.05) * 0.115);
    for (const s of [-1, 1]) ball(c, '#7ab95f', 0.13, s * 0.09, -0.2, 0, 0.45, 1.9, 0.9).rotation.z = s * -0.3;
    return c;
  };
  // Lift arm i of a mouse and wave with it; call after the mice are drawn. k 0–1
  const rest = new T.Vector3(), goal = new T.Vector3(), q = new T.Quaternion();
  const point = (a, i, k, x, y, z, long) => {
    rest.set(i ? -0.11 : 0.11, -0.09, 0.13).normalize();
    a.arms[i].quaternion.slerp(q.setFromUnitVectors(rest, goal.set(x, y, z).normalize()), k);
    a.arms[i].scale.setScalar(mix(1, long, k));
  };
  const wave = (a, i, k, t) => point(a, i, k, (i ? 1 : -1) * (0.85 + Math.sin(t * 6) * 0.25), 0.6 - Math.sin(t * 6) * 0.25, 0.25, 1.6);
  // Food between the paws: it goes where the arms go. Call after reach is set.
  const carry = (a, food) => {
    const r = a.reach * 2.3;
    food.position.set(0, 0.46 - 0.09 * Math.cos(r) + 0.13 * Math.sin(r), 0.16 + 0.09 * Math.sin(r) + 0.13 * Math.cos(r));
  };
  // The little hill with his front door.
  const burrow = (g, x, z, size = 1) => {
    const b = group(g, x, 0, z);
    b.scale.setScalar(size);
    ball(b, '#86a04a', 1.0, 0, -0.1, 0, 1.15, 1.05, 0.95);
    ball(b, '#c9a06a', 0.44, 0.12, 0.3, 0.72, 1, 1.15, 0.5);
    ball(b, '#3d2c2a', 0.35, 0.13, 0.27, 0.84, 1, 1.15, 0.35);
    return b;
  };
  const field = (g, spots = []) => {
    island(g, land, GRASS);
    burrow(g, -1.9, -0.75);
    [[0.9, -1.9, 1.1], [1.6, -1.5, 1.2], [2.3, -1.1, 1.1], [0.2, -2.4, 1.15], [1.4, -2.4, 1.25], [2.6, -0.3, 1.0], [-0.6, -2.5, 1.05]].forEach((w) => wheat(g, ...w));
    meadow(g, land, [['f', -2.7, 1.3, 1.2], ['f', 2.8, 1.2, 1.2], ['g', -1.2, 2.8], ['g', 1.3, 2.8], ...spots]);
  };
  // Tall town houses with lit windows.
  const LIT = new T.MeshBasicMaterial({ color: '#ffdc8f' });
  const tower = (g, x, z, w, h, wall, roof, turn = 0) => {
    const b = group(g, x, 0, z);
    b.rotation.y = turn;
    slab(b, wall, w, h, 0.9, 0, h / 2, 0, 0.05);
    const r = mesh(softCone(w * 0.82, 0.85, 4), roof, 0, h - 0.03, 0, b);
    r.rotation.y = Math.PI / 4;
    r.scale.z = 0.8;
    slab(b, '#7a5138', 0.3, 0.55, 0.06, 0, 0.28, 0.45, 0.04);
    for (let y = 0.95; y < h - 0.2; y += 0.55) for (const s of [-1, 1]) slab(b, LIT, 0.22, 0.3, 0.05, s * w * 0.24, y, 0.45, 0.03).castShadow = false;
    return b;
  };
  const lampPost = (g, x, z) => {
    limb(g, '#4a4766', 0.035, [x, 0, z], [x, 1.35, z]);
    ball(g, LIT, 0.12, x, 1.45, z).castShadow = false;
    mesh(softCone(0.17, 0.16), '#4a4766', x, 1.53, z, g);
    const h = glow(g, '#ffcf85', 1.7, 0);
    h.position.set(x, 1.45, z + 0.1);
    return (k) => (h.material.opacity = 0.55 * k);
  };
  const street = (g) => {
    island(g, (x, z) => flat(x, z) * 0.1, '#8d8f9f', '#a3a4b0');
    for (let i = 0; i < 26; i++) ball(g, i % 2 ? '#b9b4bd' : '#a9a3b0', 0.24, -2.75 + (i % 13) * 0.44 + (i > 12 ? 0.2 : 0), 0.01, 1.0 + (i > 12 ? 0.42 : 0), 1.0, 0.14, 0.85);
    tower(g, -2.0, -1.2, 1.15, 1.9, '#d99a7a', '#7a4f6a', 0.35);
    tower(g, -0.7, -1.95, 1.25, 2.6, '#e3c79a', '#a8503c', 0.12);
    tower(g, 0.75, -1.95, 1.1, 2.1, '#a9b8d0', '#5a5f8f', -0.1);
    tower(g, 2.0, -1.2, 1.2, 2.45, '#d9b0b8', '#7a4f6a', -0.35);
    const lamps = [lampPost(g, -1.35, 0.2), lampPost(g, 1.35, 0.2)];
    return (k) => lamps.forEach((l) => l(k));
  };
  // The dining room: gold frames, a lamp on the wall. The mouse hole is on the left.
  const HOLE = [-2.12, -1.95];
  const hall = (g) => {
    room(g, { wall: '#b06a7c', rug: '#d8a24a', floor: '#7f5642' });
    for (const [x, y, z, turn, c] of [[0.35, 2.1, -3.12, -0.1, '#7fb0a0'], [1.65, 2.0, -2.7, -0.52, '#8f9fd0']]) {
      const f = group(g, x, y, z);
      f.rotation.y = turn;
      slab(f, '#e0b04a', 0.8, 0.95, 0.08, 0, 0, 0, 0.04);
      slab(f, c, 0.6, 0.75, 0.06, 0, 0, 0.03, 0.02);
      ball(f, '#fff0dc', 0.14, 0, 0.05, 0.07, 1, 1.1, 0.2);
      ball(f, '#5a4668', 0.2, 0, -0.24, 0.07, 1.1, 0.7, 0.15);
    }
    const h = group(g, HOLE[0] * 1.1, 0, HOLE[1] * 1.1);
    h.rotation.y = 0.82;
    ball(h, '#e3c79a', 0.6, 0, 0.1, 0, 1.12, 1.4, 0.12);
    ball(h, '#2a2036', 0.5, 0, 0.08, 0.06, 1.1, 1.45, 0.1);
  };
  const cake = (g, x, y, z, size = 1) => {
    const c = group(g, x, y, z);
    c.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.5, 0.42, 0.05, 40), '#ffffff', 0, 0.025, 0, c);
    mesh(new T.CylinderGeometry(0.38, 0.38, 0.26, 40), '#f6d9a8', 0, 0.18, 0, c);
    mesh(new T.CylinderGeometry(0.4, 0.4, 0.1, 40), '#f4a7b9', 0, 0.34, 0, c);
    mesh(new T.CylinderGeometry(0.25, 0.25, 0.2, 36), '#fff0dc', 0, 0.48, 0, c);
    for (let i = 0; i < 8; i++) ball(c, '#ffffff', 0.065, Math.cos((i / 8) * TAU) * 0.33, 0.41, Math.sin((i / 8) * TAU) * 0.33);
    ball(c, '#d9334a', 0.085, 0, 0.64, 0);
    return c;
  };
  const loaf = (g, x, y, z, size = 1, turn = 0.3) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size); b.rotation.y = turn;
    ball(b, '#dfa35c', 0.24, 0, 0.17, 0, 1.75, 0.8, 1);
    for (const i of [-1, 0, 1]) limb(b, '#f6dcae', 0.026, [i * 0.18 - 0.04, 0.35 - Math.abs(i) * 0.04, -0.07], [i * 0.18 + 0.04, 0.35 - Math.abs(i) * 0.04, 0.08]);
    return b;
  };
  const fruit = (g, x, y, z, size = 1) => {
    const b = group(g, x, y, z);
    b.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.4, 0.22, 0.16, 36), '#8fb7ee', 0, 0.08, 0, b);
    ball(b, '#d9473f', 0.18, -0.16, 0.26, 0.06); ball(b, '#f2a53c', 0.17, 0.15, 0.25, 0.1);
    ball(b, '#8fc25a', 0.16, 0.02, 0.27, -0.15);
    for (let i = 0; i < 9; i++) ball(b, '#7d4fb0', 0.065, 0.02 + ((i % 3) - 1) * 0.09, 0.42 + Math.floor(i / 3) * 0.075, 0.05 + (i % 2) * 0.05);
    return b;
  };
  const cheesy = (g, x, y, z, r) => { const c = cheese(g, x, y + r * 0.78, z, r); c.scale.y = 0.8; return c; };
  const crumbs = (g, places) => {
    const all = places.flatMap(([x, y, z]) => Array.from({ length: 5 }, (_, i) => ({ m: ball(g, '#ffe07a', 0.03, 0, 0, 0), x, y, z, i })));
    return (t, k) => all.forEach(({ m, x, y, z, i }) => {
      const a = (t * 0.8 + i / 5) % 1;
      m.position.set(x + Math.cos(i * 2.4) * a * 0.3, y + a * 0.25 - a * a * 0.6, z + Math.abs(Math.sin(i * 2.4)) * a * 0.25);
      m.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * k));
    });
  };
  return [
    // 1 Seeds, corn and a quiet field
    (g) => {
      field(g);
      const c = { mouse: country(g, 0.1, 1.0, 0.1, 1.5) };
      seeds(g, 0.95, 0, 1.45); corn(g, -0.95, 0.13, 1.5, 1.1, 0.4);
      const bits = crumbs(g, [[0.15, 0.95, 1.65]]), bite = ball(c.mouse.body, '#efc65a', 0.075, 0, 0.5, 0.4, 1, 0.8, 1.2);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = t % 6, eat = 1 - at(n, 4, 0.4) + at(n, 5.6, 0.4);
        c.mouse.reach = 0.2 + 0.24 * eat;
        carry(c.mouse, bite);
        c.mouse.look = 0.06 + Math.sin(t * 11) * 0.05 * eat;
        c.mouse.root.rotation.z = Math.sin(t * 1.3) * 0.05 * (1 - eat);
        bits(t, eat);
      }) };
    },
    // 2 "This is plain food"
    (g) => {
      field(g);
      const c = { mouse: country(g, -0.95, 1.05, 0.75, 1.4), townMouse: town(g, 1.05, 1.05, -0.65, 1.45) };
      seeds(g, 0.05, 0, 1.6, 11, 1.1);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 1.8), n = t % 7, no = at(n, 2.2, 0.4) * (1 - at(n, 4.2, 0.4)), come = at(n, 4.5, 0.5) * (1 - at(n, 6.5, 0.5)) * at(t, 2, 0.5);
        c.townMouse.root.position.set(mix(2.4, 1.05, k), hops(k, 4, 0.25), mix(1.4, 1.05, k));
        c.townMouse.look = -0.22 * no;
        c.townMouse.face = Math.sin(t * 6) * 0.3 * no + 0.5 * come;
        c.townMouse.open = 0.8 * come;
        c.townMouse.reach = 0.35 * come;
        c.mouse.open = 0.5 * at(t, 1, 0.4) * (1 - at(t, 2.4, 0.4));
        c.mouse.droop = 0.5 * no;
        c.mouse.look = 0.06 + 0.1 * come;
      }) };
    },
    // 3 The lights of the town
    (g) => {
      const lights = street(g), c = { mouse: country(g, 0, 1.2, 1.4, 1.1), townMouse: town(g, 0, 1.2, 1.4, 1.15) };
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        lights(at(t, 1.2, 1.5));
        const k = clamp01(t / 26), go = Math.min(1, (1 - k) * 30), x = mix(-2.3, 0.7, k);
        c.townMouse.root.position.set(x + 1.0, hops(k, 34, 0.13) * go, 1.15);
        c.mouse.root.position.set(x, hops(k, 34, 0.13) * go, 1.3);
        c.mouse.root.rotation.y = 1.15; c.townMouse.root.rotation.y = 1.15;
        c.mouse.look = 0.3; c.mouse.face = Math.sin(t * 0.8) * 0.6 - 0.3; // so much to look at
        c.townMouse.reach = 0.3 * at(t % 6, 1, 0.5) * (1 - at(t % 6, 3.5, 0.5));
        c.townMouse.face = -0.3;
      }) };
    },
    // 4 "Wow!"
    (g) => {
      hall(g);
      const X = 0.95, Z = -0.55, H = 1.15;
      mesh(new T.CylinderGeometry(1.45, 1.45, 0.1, 56), '#fff6ea', X, H, Z, g);
      mesh(new T.CylinderGeometry(1.45, 1.55, 0.36, 56, 1, true), clay('#f7e3d6', { side: T.DoubleSide }), X, H - 0.2, Z, g);
      mesh(new T.CylinderGeometry(0.18, 0.42, H, 28), '#8a5a3c', X, H / 2, Z, g);
      cheesy(g, X - 0.85, H + 0.05, Z + 0.35, 0.32); cake(g, X, H + 0.05, Z - 0.15, 1.1); loaf(g, X + 0.15, H + 0.05, Z + 0.85, 0.95); fruit(g, X + 0.88, H + 0.05, Z + 0.25, 0.95);
      const c = { mouse: country(g, -0.85, 1.65, 0.7, 1.2), townMouse: town(g, -2.0, 0.85, 0.9, 1.25) };
      return { view: NEAR, ...play(c, (t) => {
        const wow = at(t, 0.8, 0.4), n = t % 5;
        c.mouse.look = 0.4 * wow; c.mouse.face = 0.35;
        c.mouse.open = 0.9 * wow;
        c.mouse.reach = 0.3 * wow;
        c.mouse.root.position.y = Math.abs(Math.sin(t * 4)) * 0.2 * wow * (1 - at(n, 2.6, 0.4) * (1 - at(n, 4.6, 0.4)));
        c.townMouse.look = 0.12; c.townMouse.face = -0.1 + 0.4 * at(n, 2, 0.6) * (1 - at(n, 4.3, 0.6));
        c.townMouse.open = 0.6 * at(n, 2, 0.6) * (1 - at(n, 4.3, 0.6));
      }) };
    },
    // 5 On the table: eat and eat
    (g) => {
      hall(g);
      const H = 0.75;
      mesh(new T.CylinderGeometry(2.45, 2.45, 0.1, 72), '#fff6ea', 0, H, 0.35, g);
      mesh(new T.CylinderGeometry(2.45, 2.55, H, 72, 1, true), clay('#f7e3d6', { side: T.DoubleSide }), 0, H / 2, 0.35, g);
      const Y = H + 0.05;
      cheesy(g, -0.55, Y, 1.5, 0.42); cake(g, 0.15, Y, -0.45, 1.75); loaf(g, 1.55, Y, 0.0, 1.35, -0.5); fruit(g, -1.55, Y, -0.35, 1.35);
      const c = { mouse: country(g, -1.35, 1.35, 0.6, 1.1, Y), townMouse: town(g, 1.0, 1.35, -0.45, 1.15, Y) };
      const bits = crumbs(g, [[-1.0, Y + 0.75, 1.85], [0.8, Y + 0.75, 1.85]]);
      const hold = [ball(c.mouse.body, '#ffcf4d', 0.11, 0, 0.55, 0.42, 1, 0.8, 0.8), ball(c.townMouse.body, '#f4a7b9', 0.11, 0, 0.55, 0.42, 1, 0.8, 0.8)];
      return { view: () => ({ y: 3.9, z: 10.6, look: 1.35 }), ...play(c, (t) => {
        [c.mouse, c.townMouse].forEach((a, i) => {
          const n = (t + i * 2.5) % 5, eat = 1 - at(n, 3.2, 0.4) + at(n, 4.6, 0.4);
          a.reach = 0.2 + 0.24 * eat;
          a.look = 0.04 + Math.sin(t * 11 + i) * 0.05 * eat;
          a.root.scale.x = a.root.scale.z = [1.1, 1.15][i] * (1 + 0.14 * at(t, 2, 14)); // rounder and rounder
          carry(a, hold[i]);
        });
        bits(t, 1);
      }) };
    },
    // 6 A big cat!
    (g) => {
      hall(g);
      const c = { cat: prowler('cat', g, 2.6, 0, 0.9, -1.4, 1.5), mouse: country(g, -0.2, 0.6, 1, 0.75), townMouse: town(g, 0.4, 0.9, 1, 0.78) };
      cheesy(g, 0.45, 0, 1.75, 0.2);
      return { view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 3), run = clamp01((t - 0.8) / 2), n = Math.max(0, t - 3.4);
        c.cat.root.position.set(mix(2.65, 0.75, k), 0, mix(1.0, 0.45, k));
        c.cat.root.rotation.y = mix(-1.35, -0.75, at(t, 2.8, 0.8));
        c.cat.step(t, 5, 0.8 * Math.min(1, k * 8, (1 - k) * 8));
        c.cat.face = Math.sin(n * 0.7) * 0.6 * at(t, 3.4, 0.8); // where are they?
        c.cat.look = -0.12;
        [[c.mouse, -0.2, 0.6, -2.33, -1.8], [c.townMouse, 0.45, 0.95, -2.0, -2.17]].forEach(([a, x0, z0, x1, z1], i) => {
          const r = clamp01(run * 1.1 - (1 - i) * 0.08);
          a.root.position.set(mix(x0, x1, r) + Math.sin(t * 33 + i) * 0.006 * at(t, 3.4, 0.4), hops(r, 6, 0.28), mix(z0, z1, r));
          a.root.rotation.y = mix(mix(1.2, -2.3, at(t, 0.6, 0.3)), 0.75, at(t, 2.9, 0.4));
          a.droop = at(t, 0.6, 0.3);
          a.open = 0.7 * at(t, 0.6, 0.2) * (1 - at(t, 3, 0.4));
          a.reach = 0.25 * at(t, 3, 0.4);
        });
      }) };
    },
    // 7 "Woof! Woof!"
    (g) => {
      hall(g);
      const c = { dog: prowler('dog', g, 2.6, 0, 0.7, -1.4, 1.55), mouse: country(g, -0.4, 0.9, 1, 0.95), townMouse: town(g, 0.1, 0.4, 1, 1.0) };
      const drops = [sweat(c.mouse, 0.1, 0.05), sweat(c.townMouse, 0.1, 0.05)];
      const waves = [0, 1, 2].map(() => {
        const m = mesh(new T.TorusGeometry(0.3, 0.022, 8, 36, Math.PI * 0.6), new T.MeshBasicMaterial({ color: '#fff0c8', transparent: true }), 0, 0, 0, g);
        m.castShadow = m.receiveShadow = false;
        m.rotation.z = Math.PI * 0.7;
        return m;
      });
      return { view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 1.6), n = t % 1.8, woof = t < 1.4 ? 0 : Math.max(Math.sin(clamp01(n / 0.4) * Math.PI), Math.sin(clamp01((n - 0.55) / 0.4) * Math.PI));
        c.dog.root.position.set(mix(2.6, 1.15, k), 0.12 * woof, mix(0.9, 0.55, k));
        c.dog.root.rotation.y = -1.0;
        c.dog.step(t, 10, Math.min(1, k * 8, (1 - k) * 8));
        c.dog.bark = woof;
        c.dog.look = 0.18 * woof;
        waves.forEach((m, i) => {
          const a = clamp01((n - 0.1 - i * 0.25) / 0.9);
          m.position.set(0.25 - a * 0.6, 1.75 + a * 0.15, 1.35);
          m.scale.setScalar(0.5 + a);
          m.material.opacity = t < 1.4 ? 0 : Math.sin(a * Math.PI) * 0.8;
        });
        const up = clamp01((t - 1.3) / 0.6), run = clamp01((t - 1.9) / 1.8), safe = at(t, 3.7, 0.4);
        [[c.mouse, -0.65, 1.35, -1.3, 1.75], [c.townMouse, -0.75, 0.0, -2.1, 0.25]].forEach(([a, x0, z0, x1, z1], i) => {
          a.root.position.set(mix(x0, x1, run), Math.sin(up * Math.PI) * 0.7 + hops(run, 5, 0.3) + Math.max(0, woof - 0.4) * 0.18 * safe, mix(z0, z1, run));
          a.root.rotation.y = mix(mix(0.9, -1.6, at(t, 1.7, 0.25)), 1.15, safe);
          a.droop = at(t, 1.2, 0.2);
          a.open = 0.9 * at(t, 1.2, 0.2) * (1 - 0.6 * safe);
          drops[i](t, safe);
        });
      }) };
    },
    // 8 "I want to go home"
    (g) => {
      const lights = street(g);
      const c = { mouse: country(g, -0.75, 1.25, 0.5, 1.35), townMouse: town(g, 1.05, 0.95, -0.4, 1.4) };
      // His things in a cloth on a stick.
      const stick = group(c.mouse.body, -0.38, 0.43, 0.22);
      stick.rotation.set(-0.5, 0, 0.18);
      limb(stick, '#8a6244', 0.022, [0, -0.25, 0], [0, 0.6, 0]);
      ball(stick, '#d9654f', 0.17, 0, 0.62, 0, 1, 0.95, 1);
      for (const s of [-1, 1]) ball(stick, '#d9654f', 0.06, s * 0.07, 0.8, 0, 0.8, 1.3, 0.6);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        lights(1);
        const breath = at(t, 0.4, 0.9) * (1 - at(t, 1.6, 0.8)), away = at(t, 3.2, 0.8), k = clamp01((t - 3.8) / 3);
        c.mouse.root.scale.set(1.35 * (1 + 0.08 * breath), 1.35 * (1 + 0.05 * breath), 1.35 * (1 + 0.08 * breath));
        c.mouse.look = 0.25 * breath + 0.05;
        c.mouse.root.position.set(mix(-0.75, -1.65, k), hops(k, 4, 0.16), mix(1.2, 1.35, k));
        c.mouse.root.rotation.y = mix(mix(0.5, -1.3, away), 0.35, at(t, 7, 0.7)); // looks back once more
        c.townMouse.look = 0.08; c.townMouse.face = -0.35;
      }, (t) => {
        point(c.mouse, 0, 1, -0.2, -0.01, 0.08, 1.12); // his paw on the stick
        wave(c.townMouse, 1, at(t, 4, 0.5), t);
        wave(c.mouse, 1, at(t, 7.4, 0.5), t + 1);
      }) };
    },
    // 9 Plain food and peace
    (g) => {
      field(g, [['f', -0.9, 2.2, 1.3], ['f', 0.9, 0.0, 1.3], ['f', 1.9, 1.9, 1.3]]);
      const c = { mouse: country(g, 0.05, 1.05, 0.05, 1.6) };
      seeds(g, 1.05, 0, 1.45, 11, 1.1); corn(g, -1.05, 0.13, 1.5, 1.1, 0.4);
      const bite = ball(c.mouse.body, '#efc65a', 0.075, 0, 0.52, 0.4, 1, 0.8, 1.2);
      // A butterfly comes by.
      const fly = group(g, 0, 1.9, 1.2);
      fly.scale.setScalar(1.5);
      const wings = [-1, 1].map((s) => { const w = group(fly); ball(w, '#f7b6d0', 0.12, s * 0.12, 0.04, 0, 1, 1.2, 0.12); ball(w, '#ffd98a', 0.08, s * 0.1, -0.1, 0, 1, 1.1, 0.12); return w; });
      limb(fly, COL.ink, 0.018, [0, -0.1, 0], [0, 0.1, 0]);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const n = t % 8, joy = at(n, 3.2, 0.8) * (1 - at(n, 7, 0.8)), eat = 1 - joy;
        c.mouse.sleep = 0.9 * joy; // eyes closed, he is so happy
        c.mouse.reach = 0.2 + 0.24 * eat;
        carry(c.mouse, bite);
        c.mouse.look = 0.08 + Math.sin(t * 11) * 0.05 * eat;
        fly.position.set(1.5 + Math.sin(t * 0.6) * 0.55, 2.3 + Math.sin(t * 1.7) * 0.22, 1.2 + Math.cos(t * 0.6) * 0.4);
        wings.forEach((w, i) => (w.rotation.y = (i ? 1 : -1) * Math.sin(t * 9) * 0.9));
      }) };
    },
  ];
});
