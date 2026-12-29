// 3D scenes for 〈小紅帽〉: a girl in a red hood, a wolf in a nightcap, and tea and cake for everybody at the end.
Art3D.add('little-red-riding-hood', ({ T, COL, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, softCone, glow, heart, sign, sweat, notes, zzz, yawner, rename, play, person, grip, crow, prowler, cottage, room, bed, oak, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const VIEW = () => ({ y: 3.7, z: 11, look: 1.4 }), INSIDE = () => ({ y: 3.6, z: 10.6, look: 1.2 });
  const GREEN = '#6fa552', RED = '#dc3f45';
  const talker = (a, y = -0.14, z = 0.33) => { a.say = yawner(a.head, y, z, 0.085); a.say(0); return a; };
  const chat = (t) => 0.3 + 0.45 * Math.max(0, Math.sin(t * 5));

  // ---------- The family ----------
  // Red's hood and short cape; hood.up can be hidden when the hood is down.
  const cloak = (body, head) => {
    const skin = clay(RED, { side: T.DoubleSide }), up = group(head);
    ball(up, skin, 0.44, 0, 0.06, -0.13, 1.07, 1, 1);
    const tip = mesh(softCone(0.2, 0.34), skin, 0, 0.36, -0.28, up);
    tip.rotation.x = -0.75;
    mesh(new T.TorusGeometry(0.335, 0.052, 12, 44), RED, 0, 0.045, 0.19, up).scale.y = 1.03;
    mesh(new T.CylinderGeometry(0.2, 0.47, 0.6, 40, 1, true, 0.8, Math.PI * 2 - 1.6), skin, 0, 0.74, 0, body);
    for (const s of [-1, 1]) ball(body, '#fff0dc', 0.055, s * 0.055, 1.03, 0.235, 1.2, 0.8, 0.6);
    return { up };
  };
  const RED_LOOK = { hair: '#8a4f2c', dress: true, top: '#8fb8e0' };
  const red = (g, x, z, turn, y = 0, size = 0.95) => { const a = talker(person('red', g, x, y, z, turn, size, RED_LOOK)); a.hood = cloak(a.body, a.head); return a; };
  const mother = (g, x, z, turn, y = 0, size = 1.18) => {
    const a = talker(person('mother', g, x, y, z, turn, size, { hair: '#8a4f2c', dress: true, top: '#5f9e8c' }));
    ball(a.head, '#8a4f2c', 0.17, 0, 0.42, -0.16);
    ball(a.body, '#fff6ea', 0.3, 0, 0.68, 0.16, 0.8, 1.15, 0.62); // apron
    return a;
  };
  // A nightcap: a frill round the face and a soft top.
  const nightcap = (parent, x, y, z, size = 1) => {
    const c = group(parent, x, y, z);
    c.scale.setScalar(size);
    ball(c, '#f4cddb', 0.4, 0, 0.05, -0.06, 1, 0.82, 1);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ball(c, '#ffffff', 0.078, Math.cos(a) * 0.37, 0.02 + Math.sin(a) * -0.05, -0.02 + Math.sin(a) * 0.36, 1, 0.8, 1); }
    ball(c, '#ffffff', 0.07, 0, 0.4, -0.08);
    return c;
  };
  const grandma = (g, x, z, turn, y = 0, size = 1.05) => {
    const a = talker(person('grandma', g, x, y, z, turn, size, { hair: '#e4e0e6', dress: true, top: '#b79ad0' }));
    nightcap(a.head, 0, 0.17, 0, 1).rotation.x = -0.12;
    for (const s of [-1, 1]) mesh(new T.TorusGeometry(0.088, 0.013, 10, 28), '#c9973a', s * 0.14, 0.03, 0.365, a.head);
    limb(a.head, '#c9973a', 0.011, [-0.055, 0.04, 0.375], [0.055, 0.04, 0.375]);
    return a;
  };
  const woodcutter = (g, x, z, turn, y = 0, size = 1.25) => talker(person('woodcutter', g, x, y, z, turn, size, { hair: '#7a4a2e', beard: '#7a4a2e', top: '#c0603a', legs: '#5a5f7a', hat: '#5c8a4e' }), -0.13, 0.4);
  const wolf = (g, x, z, turn, y = 0, size = 1.05) => prowler('wolf', g, x, y, z, turn, size);
  const basket = (parent, x, y, z, size = 1) => {
    const b = group(parent, x, y, z);
    b.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.34, 0.27, 0.3, 32), '#b98146', 0, 0.15, 0, b);
    for (const [h, r] of [[0.05, 0.29], [0.16, 0.315], [0.29, 0.345]]) mesh(new T.TorusGeometry(r, 0.027, 8, 36), '#d9a463', 0, h, 0, b).rotation.x = Math.PI / 2;
    mesh(new T.TorusGeometry(0.32, 0.028, 10, 32, Math.PI), '#d9a463', 0, 0.3, 0, b);
    ball(b, '#ffffff', 0.27, 0, 0.3, 0, 1, 0.45, 1);
    ball(b, '#e9b15e', 0.13, -0.09, 0.42, 0.04, 1.1, 0.75, 1);
    ball(b, '#d9566a', 0.05, -0.09, 0.52, 0.04);
    mesh(new T.CylinderGeometry(0.06, 0.07, 0.17, 20), '#5f9ed0', 0.13, 0.43, 0.02, b);
    return b;
  };
  // The basket hangs from both hands in front of her.
  const CARRY = [[-0.07, 0.72, 0.42], [0.07, 0.72, 0.42]];
  const carry = (a) => { const b = basket(a.body, 0, 0.27, 0.5, 0.62); a.hold = CARRY; return b; };

  // ---------- Outside ----------
  const hill = (x, z) => flat(x, z) * 0.35 + 0.95 * Math.pow(Math.cos(Math.min(1, Math.hypot(x - 1.35, z + 1.75) / 1.7) * Math.PI / 2), 2);
  const plain = (x, z) => flat(x, z) * 0.35;
  const field = (g, height, spots) => { island(g, height, GREEN); meadow(g, height, [['g', -1.0, 2.8], ['g', 1.2, 2.8], ...spots]); };
  const put = (a, x, z, up = 0, height = plain) => a.root.position.set(x, height(x, z) + up, z);
  const bird = (g, name, x, y, z, turn, colors) => rename(crow(g, x, y, z, turn, 0.5, colors), name);
  const BLUE = ['#5fa8dc', '#fff0dc', '#3f86bd'], PINK = ['#ee8a9c', '#fff0dc', '#d0667c'];

  // ---------- Grandma's room ----------
  const wardrobe = (g, x, z, turn) => {
    const w = group(g, x, 0, z), wood = '#a86f45', dark = '#6e452c';
    w.rotation.y = turn;
    slab(w, dark, 1.34, 2.15, 0.08, 0, 1.12, -0.44, 0.03);
    for (const s of [-1, 1]) slab(w, wood, 0.09, 2.2, 0.94, s * 0.67, 1.12, 0, 0.03);
    slab(w, wood, 1.52, 0.13, 1.06, 0, 2.27, 0, 0.05);
    slab(w, wood, 1.42, 0.12, 0.96, 0, 0.07, 0, 0.04);
    const doors = [-1, 1].map((s) => {
      const d = group(w, s * 0.66, 0, 0.46);
      slab(d, '#bd8253', 0.64, 2.02, 0.07, -s * 0.33, 1.15, 0, 0.03);
      slab(d, '#cf9766', 0.44, 0.78, 0.04, -s * 0.33, 1.6, 0.03, 0.02);
      slab(d, '#cf9766', 0.44, 0.78, 0.04, -s * 0.33, 0.7, 0.03, 0.02);
      ball(d, COL.star, 0.042, -s * 0.57, 1.15, 0.07);
      return d;
    });
    w.open = (k) => doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * k * 1.9));
    w.open(0);
    return w;
  };
  const QUILT = '#7fb5a0';
  const home = (g, night = false) => room(g, night ? { wall: '#7d84bd', floor: '#9a7058', rug: '#c65b62' } : { wall: '#eac3a4', floor: '#b5835a', rug: '#d98a7c', day: true });
  // The wolf lies on his back in the bed: head on the pillow, paws on the quilt. Everything else is hidden.
  const inBed = (b) => {
    const w = wolf(b, 0, 0.34, 0, 0.32, 0.98), cap = nightcap(w.head, 0, 0.27, -0.06, 0.6);
    w.root.rotation.x = -1.2;
    b.hump.scale.y *= 0.45; // so the quilt does not hide his smile
    const paws = [-1, 1].map((s) => { const p = ball(b, '#dddfe8', 0.15, s * 0.36, 1.0, -0.12, 1, 0.75, 1.25); for (const i of [-1, 0, 1]) ball(b, '#7f859b', 0.022, s * 0.36 + i * 0.06, 1.05, 0.05); return p; });
    const lay = (look = 0, face = 0) => { w.look = -1.05 + look; w.face = face; };
    const calmHop = () => (w.body.position.y *= -0.2); // tapped: he starts up a little, away from the headboard
    return { w, cap, lay, calmHop };
  };

  return [
    // 1 The girl with the red hood
    (g) => {
      field(g, plain, [['p', -2.6, -1.2, 1.15], ['p', 2.4, -1.5, 1.2], ['p', 1.5, -2.4, 1.3], ['f', -1.9, 1.4, 1.4], ['f', 1.9, 1.5, 1.4], ['f', -0.6, 2.2, 1.2], ['f', 2.5, 0.5, 1.3], ['f', -2.5, 0.4, 1.3]]);
      cottage(g, -0.9, -1.55, 0.25, 1.15);
      const r = red(g, 0.55, 0.65, 0, 0, 1.3), birds = [bird(g, 'bird1', -1.9, 0, 0.55, 0.8, BLUE), bird(g, 'bird2', 2.15, 0, -0.2, -0.8, PINK)], c = { red: r, bird1: birds[0], bird2: birds[1] }, love = heart(g, 0.55, 3.0, 0.6, 0.45);
      put(r, 0.55, 0.65); put(birds[0], -1.9, 0.55); put(birds[1], 2.15, -0.2);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        // One happy turn to show the cape, then a wave.
        const spin = at(t, 0.8, 2);
        r.root.rotation.y = spin * Math.PI * 2;
        r.step(t, 8, 0.4 * Math.sin(spin * Math.PI));
        const wave = at(t, 3, 0.6);
        r.hold = [[mix(-0.42, -0.36, wave), 0.62, 0.2], [mix(0.42, 0.48, wave) + Math.sin(t * 6) * 0.05 * wave, mix(0.62, 1.3, wave), 0.2]];
        r.look = 0.08; r.face = 0.15 * Math.sin(t * 0.8); r.say(0.4 * wave);
        birds.forEach((b, i) => { b.sing = Math.max(0, Math.sin(t * 5 + i * 2)) * 0.8; b.look = 0.1; });
        love.scale.setScalar(Math.max(0.001, 0.45 * at(t, 3.6, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 3.0 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
    // 2 A basket for Grandma
    (g) => {
      field(g, plain, [['p', -2.6, -1.0, 1.2], ['p', 2.6, -1.0, 1.15], ['p', 1.9, -2.1, 1.3], ['f', 2.4, 1.3, 1.3], ['f', -2.3, 1.4, 1.3]]);
      cottage(g, -0.35, -1.6, 0.05, 1.25);
      const m = mother(g, -0.88, 0.65, 0.75), r = red(g, 0.7, 0.85, -0.75, 0, 1.0), c = { mother: m, red: r }, b = basket(g, 0, 0, 0, 0.62);
      put(m, -0.88, 0.65); put(r, 0.7, 0.85);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const give = at(t, 1.4, 1.4), warn = at(t, 3.6, 0.6) * (1 - at(t, 9, 0.8));
        const x = mix(-0.35, 0.3, give), y = mix(0.52, 0.3, give) + Math.sin(give * Math.PI) * 0.12, z = mix(1.05, 1.17, give);
        b.position.set(x, y, z);
        const top = y + 0.38, mine = 1 - at(t, 1.9, 0.5), hers = at(t, 1.6, 0.5);
        m.hold = [-1, 1].map((s, i) => { const h = grip(m, x + s * 0.05, top, z - 0.03), rest = i ? [0.2, 0.66, 0.36] : [mix(-0.2, -0.3, warn), mix(0.66, 1.2, warn), mix(0.36, 0.42, warn) + 0.04 * Math.sin(t * 6) * warn]; return rest.map((v, j) => mix(v, h[j], mine)); });
        r.hold = [-1, 1].map((s) => { const h = grip(r, x + s * 0.05, top, z + 0.02); return [s * 0.2, 0.7, 0.36].map((v, j) => mix(v, h[j], hers)); });
        m.look = -0.14; m.say(t < 9 ? 0.8 * chat(t) : 0); m.face = 0.1 * Math.sin(t);
        r.look = 0.16 + 0.08 * Math.sin(t * 3) * at(t, 4, 1); r.face = 0;
      }) };
    },
    // 3 Into the forest
    (g) => {
      field(g, plain, [['p', -2.75, -0.9, 1.25], ['p', -1.9, -2.0, 1.4], ['p', -0.6, -2.7, 1.45], ['p', 0.6, -2.7, 1.3], ['f', -0.2, 1.9, 1.5], ['f', 0.7, 2.3, 1.3], ['f', -1.6, 2.0, 1.4], ['m', 2.8, 0.7, 1.3], ['f', 0.35, -0.9, 1.3]]);
      oak(g, 1.75, -1.0, 1.05);
      const r = red(g, -2.0, 0.8, 1.2), w = wolf(g, 1.75, 0.55, -0.9, 0, 1.05), birds = [bird(g, 'bird1', 0.55, 2.75, -1.15, 0, BLUE), bird(g, 'bird2', -1.9, 2.93, -1.95, 0.3, PINK)], c = { red: r, wolf: w, bird1: birds[0], bird2: birds[1] }, song = notes(g, [0.4, 3.3, -0.8], [-1.0, 4.1, -0.6], 4);
      limb(g, COL.trunk, 0.07, [1.6, 2.3, -1.05], [0.35, 2.76, -1.15]);
      carry(r); put(w, 1.75, 0.55);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = clamp01(t / 5), go = Math.min(1, (1 - k) * 8), x = mix(-2.35, -0.5, k);
        put(r, x, 0.95, Math.abs(Math.sin(t * 6)) * 0.04 * go);
        r.step(t, 6, 0.8 * go); r.root.rotation.y = mix(1.3, 0.95, at(t, 4.6, 0.8));
        r.face = 0.3 * Math.sin(t * 1.1) * go; r.look = 0.1;
        birds.forEach((b, i) => { b.sing = Math.max(0, Math.sin(t * 5 + i * 2)); b.look = 0.1; b.face = -0.2 + i * 0.4; });
        song(t, at(t, 0.4, 1));
        w.low = 0.3 * (1 - at(t, 4.8, 1)); w.look = 0.05; w.face = 0.12 * Math.sin(t * 0.9);
      }) };
    },
    // 4 "Where are you going, little girl?"
    (g) => {
      field(g, hill, [['p', -2.7, -0.9, 1.2], ['p', -1.9, -2.0, 1.4], ['p', -0.8, -2.6, 1.35], ['p', 2.85, -0.9, 1.0], ['f', -0.1, 2.0, 1.4], ['f', 2.3, 1.7, 1.3], ['m', -2.4, 1.5, 1.2]]);
      const house = cottage(g, 1.35, -1.8, -0.1, 0.62);
      house.position.y = 0.88;
      for (let i = 0; i < 7; i++) { const x = 0.35 + i * 0.15 + 0.12 * Math.sin(i * 1.3), z = 0.35 - i * 0.24, s = ball(g, '#e2cda0', 0.15, x, hill(x, z) + 0.01, z, 1.25, 0.16, 0.85); s.castShadow = false; } // the way up
      const r = red(g, -0.75, 0.85, 0.75, 0, 1.05), w = wolf(g, 1.3, 0.95, -0.95, 0, 1.12), c = { red: r, wolf: w };
      const b = basket(r.body, -0.36, 0.2, 0.3, 0.6);
      put(r, -0.75, 0.85, 0, hill); put(w, 1.3, 0.95, 0, hill);
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const ask = t < 3, tell = at(t, 3.2, 0.6);
        w.bark = ask ? 0.7 * chat(t) : 0; w.look = 0.08; w.face = 0.1 * Math.sin(t) - 0.25 * at(t, 5.5, 0.8); w.low = 0.15;
        // The basket on one arm; the other hand shows the hill.
        r.hold = [[-0.36, 0.6, 0.3], [mix(0.32, 0.64, tell), mix(0.6, 1.16 + 0.03 * Math.sin(t * 3), tell), mix(0.18, 0.02, tell)]];
        r.say(t > 3.2 && t < 10 ? 0.8 * chat(t) : 0); r.look = 0.1; r.face = 0.08 * Math.sin(t * 1.4);
        b.rotation.z = Math.sin(t * 1.6) * 0.05;
      }) };
    },
    // 5 Grandma hides in the wardrobe
    (g) => {
      home(g);
      const b = bed(g, -1.35, -0.85, 0.3, QUILT);
      b.scale.setScalar(0.85);
      const W = [1.7, -1.75, -0.5], box = wardrobe(g, ...W), gm = grandma(g, 0.2, 0.3, 0), w = wolf(g, -2.2, 1.6, 1.3, 0, 1.0), c = { grandma: gm, wolf: w }, eek = sign(g, '!', 0.5);
      const IN = [W[0] - Math.sin(0.5) * -0.02, W[1] - 0.02], FRONT = [W[0] - Math.sin(0.5) * 1.15, W[1] + Math.cos(0.5) * 1.15];
      return { view: INSIDE, sky: 'day', ...play(c, (t) => {
        const a = clamp01((t - 0.9) / 1.1), k = clamp01((t - 2) / 0.8), go = Math.max(Math.sin(a * Math.PI), Math.sin(k * Math.PI)), x = mix(mix(0.15, FRONT[0], a), IN[0], k), z = mix(mix(0.45, FRONT[1], a), IN[1], k);
        gm.root.position.set(x, 0.12 * k + Math.abs(Math.sin(t * 11)) * 0.05 * go, z);
        gm.root.rotation.y = mix(mix(0.1, Math.PI - 0.6, at(t, 0.6, 0.6)), -0.5, at(t, 2.7, 0.6));
        gm.step(t, 11, 0.7 * go);
        gm.hold = [[-0.12, 0.98, 0.3], [0.12, 0.96, 0.31]]; gm.look = 0.05; gm.face = -0.25 * at(t, 3.2, 0.5);
        box.open(Math.min(1, Math.max(0, at(t, 0.7, 0.8))) * mix(1, 0.4, at(t, 3.3, 0.7))); // she peeps out
        eek.position.set(x, 2.35, z + 0.2); eek.material.opacity = 1 - at(t, 1.6, 0.5);
        const come = clamp01((t - 2.6) / 3), step = Math.min(1, come * 8, (1 - come) * 8);
        w.root.position.set(mix(-1.95, -0.25, come), 0, mix(1.45, 1.25, come));
        w.root.rotation.y = mix(1.35, 0.9, at(t, 5.2, 0.7)); w.step(t, 6, 0.7 * step); w.low = 0.35;
        w.face = 0.5 * Math.sin(t * 0.9) * at(t, 5.4, 0.8); w.look = 0.04; // where is she?
      }) };
    },
    // 6 "What big ears you have!"
    (g) => {
      home(g);
      const b = bed(g, -0.75, -0.75, 0.22, QUILT), { w, cap, lay, calmHop } = inBed(b), r = red(g, 1.25, 0.45, -0.95, 0, 1.05), c = { wolf: w, red: r };
      wardrobe(g, 2.15, -1.55, -0.75).open(0.12);
      carry(r);
      return { view: INSIDE, sky: 'day', ...play(c, (t) => {
        const big = 1 + 0.35 * at(t, 2.4, 0.6) + 0.08 * Math.sin(t * 5) * at(t, 2.4, 0.6);
        lay(0.05, 0.32 + 0.1 * Math.sin(t)); w.ears.forEach((e) => e.scale.setScalar(big));
        w.bark = t > 5 && t < 10 ? 0.6 * chat(t) : 0; cap.rotation.z = 0.12;
        r.say(t > 1 && t < 4.6 ? 0.9 * chat(t) : 0); r.look = 0.02; r.face = 0.12 * Math.sin(t * 1.2);
        r.root.rotation.z = 0.05 * Math.sin(t * 1.3);
      }, calmHop) };
    },
    // 7 "All the better to... smile at you!"
    (g) => {
      home(g);
      const b = bed(g, -0.6, -0.5, 0.2, QUILT), { w, cap, lay, calmHop } = inBed(b), r = red(g, 1.05, 0.35, -1.0, 0, 1.05), c = { wolf: w, red: r }, drops = sweat(w, 0.1, 0.1);
      basket(g, 1.9, 0, 0.75, 0.75);
      return { view: () => ({ y: 3.0, z: 8.0, look: 1.25 }), sky: 'day', ...play(c, (t) => {
        const wide = at(t, 5.2, 0.7), shy = at(t, 6, 1);
        lay(0.05, 0.4 - 0.55 * shy * (0.5 + 0.5 * Math.sin(t * 0.9))); cap.rotation.z = 0.12;
        w.bark = mix(t > 2.4 && t < 4.6 ? 0.5 * chat(t) : 0, 0.85 + 0.08 * Math.sin(t * 3), wide); // a very big smile
        drops(t, shy);
        const show = at(t, 4.4, 0.5);
        r.hold = [[mix(-0.12, -0.2, show), mix(0.8, 1.02, show), mix(0.34, 0.46, show)], [0.12, 0.78, 0.35]];
        r.say(t < 2.2 || (t > 4.4 && t < 7) ? 0.9 * chat(t) : 0); r.look = 0.0; r.face = 0.12 * Math.sin(t * 1.3); r.root.rotation.z = 0.06 * Math.sin(t * 1.1);
      }, calmHop) };
    },
    // 8 "Hello, wolf!"
    (g) => {
      field(g, plain, [['p', -1.2, -1.0, 1.25], ['p', -3.0, -0.5, 0.9], ['p', -0.3, -2.8, 1.3], ['p', -2.35, -2.2, 1.25], ['f', 0.2, 2.4, 1.3], ['m', -2.5, 1.5, 1.2]]);
      const house = cottage(g, 1.15, -1.35, -0.15, 1.3), light = new T.MeshBasicMaterial({ color: '#ffd592' });
      slab(house, light, 0.5, 0.82, 0.18, 0, 0.42, 0.93, 0.1).castShadow = false; // the open door
      const leaf = group(house, 0.27, 0, 1.03);
      slab(leaf, '#8a5a3c', 0.5, 0.82, 0.05, -0.25, 0.42, 0, 0.02);
      leaf.rotation.y = 2.35;
      const man = woodcutter(g, 1.95, 0.75, -0.8), r = red(g, 2.75, 0.75, -0.9, 0, 0.9), w = wolf(g, 0, 0, 0), c = { woodcutter: man, red: r, wolf: w }, worn = nightcap(w.head, 0, 0.27, -0.06, 0.6), lost = nightcap(g, 0, 0, 0, 0.56), loud = sign(g, '!', 0.55);
      put(man, 1.95, 0.9); put(r, 2.75, 0.75);
      // Out of the door, over the grass, and away between the trees.
      const WAY = new T.CatmullRomCurve3([[0.85, 0.15], [0.25, 1.05], [-1.0, 1.3], [-2.05, 0.75], [-2.28, -0.3], [-2.1, -1.2], [-1.25, -1.9]].map(([x, z]) => new T.Vector3(x, 0, z))), OFF = 1.9, p = new T.Vector3(), q = new T.Vector3(), from = [0, 0, 0];
      const run = (t) => clamp01((t - 0.9) / 4.6);
      WAY.getPointAt(run(OFF), q);
      WAY.getTangentAt(run(OFF), p);
      from[0] = q.x + p.x * 0.45; from[1] = 1.33; from[2] = q.z + p.z * 0.45; // where his head is at that moment
      return { sky: 'day', view: VIEW, ...play(c, (t) => {
        const k = run(t), go = Math.min(1, k * 14, (1 - k) * 14);
        WAY.getPointAt(k, p); WAY.getTangentAt(Math.min(0.999, k), q);
        w.root.scale.setScalar(mix(1, 0.42, smooth(k)));
        put(w, p.x, p.z, Math.abs(Math.sin(t * 10)) * 0.14 * go);
        w.root.rotation.y = Math.atan2(q.x, q.z);
        w.step(t, 12, go); w.droop = 1; w.bark = 0.6 * go; w.face = 0;
        worn.visible = t < OFF; lost.visible = !worn.visible;
        const f = clamp01((t - OFF) / 0.9);
        lost.position.set(mix(from[0], 0.45, f), mix(from[1], 0.12, f * f) + Math.sin(f * Math.PI) * 0.35, mix(from[2], 1.75, f)); lost.rotation.set(f * 0.35, mix(-1, 4, f), 0.2 * f);
        man.hold = [[-0.62 + 0.04 * Math.sin(t * 5), 1.22, 0.1], [0.36, 0.6, 0.16]]; man.say(t < 5 ? 0.9 * chat(t) : 0.25); man.look = 0.05; man.face = -0.15;
        loud.position.set(1.75, 2.95 + Math.sin(t * 2) * 0.04, 0.8); loud.material.opacity = 1 - at(t, 4, 0.8);
        r.hold = [[-0.12, 0.86, 0.33], [0.12, 0.84, 0.34]]; r.look = 0.08; r.face = 0.1 * Math.sin(t) - 0.1; r.say(0.5 * (1 - at(t, 3, 1)));
      }) };
    },
    // 9 Tea and cake
    (g) => {
      home(g);
      const b = bed(g, -1.55, -1.35, 0.5, QUILT);
      b.scale.setScalar(0.78);
      wardrobe(g, 1.75, -1.75, -0.5).open(0.9);
      const S = 0.3, gm = grandma(g, -0.92, 0.12, 0.3, S), r = red(g, -0.08, -0.05, 0.1, S), man = woodcutter(g, 1.15, 0.1, -0.6, S, 1.12), c = { grandma: gm, red: r, woodcutter: man };
      for (const [x, z] of [[-0.95, 0.08], [-0.08, -0.09], [1.15, 0.06]]) mesh(new T.CylinderGeometry(0.3, 0.33, 0.3, 28), '#8a5a3c', x, 0.15, z, g);
      mesh(new T.CylinderGeometry(0.98, 0.98, 0.09, 48), '#fff6ea', 0.05, 0.62, 1.12, g);
      mesh(new T.CylinderGeometry(0.15, 0.32, 0.6, 24), '#8a5a3c', 0.05, 0.3, 1.12, g);
      // The cake, a teapot and three cups.
      const cake = group(g, 0.0, 0.67, 1.2);
      mesh(new T.CylinderGeometry(0.3, 0.3, 0.17, 36), '#e9b15e', 0, 0.085, 0, cake);
      mesh(new T.CylinderGeometry(0.305, 0.305, 0.07, 36), '#fff0f3', 0, 0.19, 0, cake);
      for (let i = 0; i < 6; i++) ball(cake, '#d9566a', 0.045, Math.cos(i * 1.047) * 0.21, 0.255, Math.sin(i * 1.047) * 0.21);
      const pot = group(g, 0.62, 0.67, 1.35);
      ball(pot, '#5f9ed0', 0.17, 0, 0.14, 0, 1.1, 0.9, 1); ball(pot, '#ffffff', 0.04, 0, 0.32, 0); limb(pot, '#5f9ed0', 0.032, [-0.15, 0.12, 0], [-0.3, 0.25, 0]);
      mesh(new T.TorusGeometry(0.09, 0.02, 8, 24), '#5f9ed0', 0.2, 0.15, 0, pot);
      for (const [x, z] of [[-0.62, 1.05], [-0.28, 0.62], [0.55, 0.78]]) { mesh(new T.CylinderGeometry(0.085, 0.06, 0.11, 24), '#ffffff', x, 0.72, z, g); mesh(new T.CylinderGeometry(0.075, 0.075, 0.01, 24), '#c98a4a', x, 0.775, z, g); }
      const love = heart(g, -0.5, 2.45, 0.2, 0.42);
      return { view: INSIDE, sky: 'day', ...play(c, (t, calm) => {
        gm.sit = r.sit = man.sit = 1;
        const hug = 1 - at(t, 4.5, 1), tale = at(t, 5, 0.8), ha = tale * (calm ? 0.5 : Math.abs(Math.sin(t * 5)));
        // Grandma's arm stays round Red; sitting down lowers a body, which the numbers for the hands allow for.
        const p = r.root.position, near = grip(gm, p.x - 0.02, p.y + 0.74, p.z - 0.16), front = grip(gm, p.x - 0.33, p.y + 0.64, p.z + 0.16);
        gm.hold = [[-0.18, 0.78, 0.36].map((v, i) => mix(v, front[i], hug)), near];
        gm.root.rotation.z = -0.1 * hug; gm.face = 0.35 * hug + 0.3 * tale; gm.look = 0.05; gm.say(0.55 * ha);
        r.hold = [[-0.16, 0.8, 0.34], [0.16, 0.8, 0.34]]; r.root.rotation.z = 0.12 * hug; r.face = mix(-0.45, 0.6, tale); r.look = 0.08; r.say(0.25 + 0.5 * ha);
        man.hold = [[-0.46, mix(0.75, 1.05 + 0.12 * Math.sin(t * 3), tale), 0.32], [0.46, mix(0.75, 1.05 - 0.12 * Math.sin(t * 3), tale), 0.32]];
        man.say(tale * chat(t)); man.face = -0.15 * tale; man.look = 0.08;
        love.scale.setScalar(Math.max(0.001, 0.42 * at(t, 1, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.45 + Math.sin(t * 1.4) * 0.05;
      }) };
    },
    // 10 Good night, Red
    (g) => {
      home(g, true);
      const b = bed(g, 0.35, -0.7, -0.05, '#c65b62');
      b.scale.setScalar(0.92);
      const r = person('red', b, 0, 0.42, -0.32, 0, 0.88, { ...RED_LOOK, top: '#fff0f3' }), m = mother(g, 1.85, 0.05, -0.95), c = { red: r, mother: m };
      r.root.rotation.x = -0.55;
      // Her red cape hangs on a peg, and the basket stands empty below it.
      const peg = group(g, -2.35, 0, -1.35);
      peg.rotation.y = 0.95;
      limb(peg, '#8a6244', 0.05, [0, 0.03, 0], [0, 1.75, 0]); ball(peg, '#8a6244', 0.08, 0, 1.8, 0); mesh(new T.CylinderGeometry(0.28, 0.32, 0.07, 28), '#8a6244', 0, 0.04, 0, peg);
      mesh(new T.CylinderGeometry(0.17, 0.4, 1.15, 36, 1, true), clay(RED, { side: T.DoubleSide }), 0, 0.95, 0, peg);
      ball(peg, RED, 0.2, 0, 1.55, 0.06, 1.05, 0.85, 1);
      basket(g, -1.75, 0, -0.35, 0.75);
      slab(g, '#8a6244', 0.5, 0.6, 0.5, -1.0, 0.3, -1.55);
      ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.7 }), 0.18, -1.0, 0.78, -1.55, 1, 0.85, 1);
      glow(g, '#ffc46b', 2.2, 0.3).position.set(-1.0, 0.85, -1.2);
      const snore = zzz(g, 0.35, 1.8, -0.75, 0.9);
      return { view: INSIDE, ...play(c, (t) => {
        r.sit = 1; r.sleep = at(t, 2.5, 2.5); r.hold = [[-0.24, 0.72, 0.34], [0.24, 0.72, 0.34]];
        snore(t, at(t, 5.5, 1.5));
        // Mother's hand strokes the quilt.
        m.hold = [grip(m, 0.91 + 0.04 * Math.sin(t * 1.5), 0.8, 0.03), [0.2, 0.68, 0.36]];
        m.look = -0.16; m.face = -0.1; m.say(t > 1 && t < 4 ? 0.5 * chat(t) : 0);
      }, () => (r.body.position.y *= 0.3)) };
    },
  ];
});
