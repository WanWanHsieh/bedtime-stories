// 3D scenes for 〈小熊班尼睡不著〉: sheep, a book and warm milk do not help – Mama's song does.
Art3D.add('benny-cant-sleep', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, sign, notes, zzz, thought, yawner, rename, play, bear, sheep, room, bed, sailboat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const nursery = (g) => {
    room(g, { wall: '#6f86b8', rug: '#d9a06a' });
    // A bedside table with a lamp.
    slab(g, '#8a6244', 0.6, 0.62, 0.5, 2.45, 0.31, -1.1);
    limb(g, '#e2a878', 0.04, [2.45, 0.62, -1.1], [2.45, 0.85, -1.1]);
    ball(g, clay('#ffd98a', { emissive: '#ffb84d', emissiveIntensity: 0.7 }), 0.22, 2.45, 0.98, -1.1, 1, 0.85, 1);
    glow(g, '#ffc46b', 2.2, 0.3).position.set(2.45, 1, -0.75);
  };
  const cot = (g, x = 0.95, z = -0.75) => { const b = bed(g, x, z, -0.12, '#7fae8a'); b.scale.setScalar(0.92); return b; };
  // Benny tucked in; his bed hides him up to the chest.
  const tucked = (b) => bear(b, 0, 0.1, -0.55, 0, 0.82);
  // Wide awake: a little shine in each eye.
  const bright = (a) => {
    const all = [-1, 1].map((s) => { const e = glow(a.head, '#fff3b0', 0.2, 0); e.position.set(s * 0.19, 0.11, 0.56); return e; });
    return (k) => all.forEach((e) => (e.material.opacity = k * (a.sleep > 0.5 ? 0 : 1)));
  };
  // Both paws on something: x apart from the middle, at height y and z in front (in the bear's own measure).
  const ARM = new T.Vector3(0.02, -0.4, 0.34), from = new T.Vector3(), to = new T.Vector3();
  const grip = (a, x, y, z) => a.arms.forEach((m, i) => {
    const s = i ? 1 : -1;
    from.set(s * ARM.x, ARM.y, ARM.z);
    to.set(s * x, y, z).sub(m.position);
    m.scale.setScalar(to.length() / from.length());
    m.quaternion.setFromUnitVectors(from.normalize(), to.normalize());
  });
  const mama = (g, x, z, turn) => {
    const m = rename(bear(g, x, 0, z, turn, 1.2), 'mama');
    // A flower by her ear and a shawl.
    const f = group(m.head, 0.36, 0.42, 0.16);
    f.rotation.set(0.2, 0.3, 0);
    for (let i = 0; i < 5; i++) ball(f, '#f58fb0', 0.075, Math.cos((i * TAU) / 5) * 0.09, Math.sin((i * TAU) / 5) * 0.09, 0, 1, 1, 0.5);
    ball(f, COL.star, 0.06, 0, 0, 0.03);
    const shawl = mesh(new T.TorusGeometry(0.42, 0.11, 14, 40), '#c98fc0', 0, 1.17, 0.03, m.body);
    shawl.rotation.x = Math.PI / 2 + 0.12;
    return m;
  };
  return [
    // 1 Bedtime, and not sleepy at all
    (g) => {
      nursery(g);
      cot(g);
      const c = { bear: bear(g, -0.75, 0, 0.75, 0.25, 1.05) };
      const awake = bright(c.bear);
      return { view: NEAR, ...play(c, (t) => {
        c.bear.face = Math.sin(t * 0.7) * 0.6;
        c.bear.look = 0.1 + Math.sin(t * 0.5) * 0.1;
        c.bear.reach = 0.12 + 0.12 * Math.sin(t * 1.1);
        awake(0.35);
      }) };
    },
    // 2 One sheep, two sheep, three sheep
    (g) => {
      nursery(g);
      const b = cot(g, 1.27, -0.95);
      const c = { bear: tucked(b) };
      const flock = [1, 2, 3].map((n) => {
        const s = (c['sheep' + n] = sheep(g, 'sheep' + n, 0, 0, 0, 0, 0.74));
        s.sign = sign(g, String(n), 0.5);
        return s;
      });
      // A little fence at the front; they run round and jump over it.
      const CX = -0.85, CZ = 1.05, RX = 1.45, RZ = 0.85, FENCE = CZ + RZ;
      const fence = group(g, CX, 0, FENCE);
      fence.rotation.y = 0.85; // at an angle, so one can see it
      for (const z of [-0.36, 0, 0.36]) slab(fence, '#fff0dc', 0.09, 0.46, 0.09, 0, 0.23, z, 0.03);
      for (const y of [0.16, 0.34]) slab(fence, '#fff0dc', 0.06, 0.07, 0.95, 0, y, 0, 0.02);
      const awake = bright(c.bear);
      return { view: NEAR, ...play(c, (t) => {
        flock.forEach((s, i) => {
          const a = t * 0.75 - 0.863 - (i * TAU) / 3, turn = ((a % TAU) + TAU) % TAU;
          const j = clamp01((turn - Math.PI / 2 + 0.5) / 1.0), high = Math.sin(j * Math.PI) * 0.75;
          const x = CX - RX * Math.cos(a), z = CZ + RZ * Math.sin(a);
          s.root.position.set(x, high, z);
          s.root.rotation.y = Math.atan2(RX * Math.sin(a), RZ * Math.cos(a));
          s.step(t, 11, high > 0.02 ? 0.4 : 0.9);
          s.sign.position.set(x, high + 1.42, z);
          s.sign.material.opacity = a > Math.PI / 2 - 0.5 ? clamp01((a - Math.PI / 2 + 0.5) / 0.6) : 0;
        });
        c.bear.face = -0.45 + Math.sin(t * 0.75) * 0.2;
        c.bear.look = 0.02;
        awake(0.35);
      }) };
    },
    // 3 One more page, and one more
    (g) => {
      nursery(g);
      cot(g);
      const c = { bear: bear(g, -0.6, 0, 0.75, 0.15, 1.1) };
      const book = group(c.bear.body, 0, 0.7, 0.74);
      book.rotation.x = 0.75;
      for (const s of [-1, 1]) {
        const half = group(book);
        half.rotation.y = -s * 0.22;
        slab(half, '#c9604f', 0.52, 0.66, 0.05, s * 0.26, 0, -0.03, 0.03);
        slab(half, '#fff6ea', 0.46, 0.58, 0.05, s * 0.245, 0, 0.01, 0.02);
        for (let i = 0; i < 4; i++) slab(half, '#cbb9a4', 0.3, 0.022, 0.012, s * 0.245, 0.17 - i * 0.11, 0.04, 0.005).castShadow = false;
      }
      const page = group(book, 0, 0, 0.045);
      slab(page, '#fffaf0', 0.45, 0.57, 0.012, 0.235, 0, 0, 0.006);
      const idea = thought(g, 0.85, 3.0, -0.3, 0.72, [0.0, 2.35, 0.7]);
      const boat = sailboat(idea, 0.5);
      ball(idea, '#5a93cc', 0.62, 0, -0.42, 0.2, 1.7, 0.3, 0.3).castShadow = false;
      const awake = bright(c.bear);
      return { view: NEAR, ...play(c, (t) => {
        const n = (t % 3.4) / 1.1, k = smooth(n); // a page every few seconds
        page.rotation.y = mix(-0.24, -Math.PI + 0.24, k);
        page.visible = n < 1;
        c.bear.look = -0.24;
        c.bear.face = mix(0.12, -0.12, k) * (n < 1 ? 1 : 0) - (n < 1 ? 0 : 0.12) * (1 - 2 * at(t % 3.4, 1.3, 1.6));
        idea.show(t, at(t, 1, 1.4));
        boat.position.set(Math.sin(t * 0.5) * 0.22, -0.28 + Math.sin(t * 1.4) * 0.04, 0.35);
        boat.rotation.z = Math.sin(t * 1.4 + 0.6) * 0.09;
        awake(0.3);
      }, () => grip(c.bear, 0.5, 0.62, 0.68)) };
    },
    // 4 Warm milk, and eyes like two little stars
    (g) => {
      nursery(g);
      cot(g);
      const c = { bear: bear(g, -0.6, 0, 0.8, 0.15, 1.15) };
      const mug = group(c.bear.body);
      mesh(new T.CylinderGeometry(0.19, 0.165, 0.34, 32), '#7fb2d9', 0, 0, 0, mug);
      mesh(new T.CylinderGeometry(0.165, 0.165, 0.02, 32), '#fffaf0', 0, 0.165, 0, mug);
      mesh(new T.TorusGeometry(0.1, 0.03, 10, 24), '#7fb2d9', 0.21, 0, 0, mug);
      const steam = [0, 1, 2].map(() => { const s = ball(mug, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true }), 0.06, 0, 0, 0); s.castShadow = s.receiveShadow = false; return s; });
      const awake = bright(c.bear);
      return { view: NEAR, ...play(c, (t) => {
        const n = t % 7, sip = at(n, 1, 0.8) * (1 - at(n, 3.2, 0.8)), done = at(t, 4, 0.8);
        mug.position.set(0, mix(0.84, 1.24, sip), mix(0.74, 0.85, sip));
        mug.rotation.x = -0.6 * sip;
        c.bear.look = 0.05 - 0.27 * sip; // bends down to the cup
        steam.forEach((s, i) => {
          const a = (t * 0.4 + i / 3) % 1;
          s.position.set(Math.sin(a * 6 + i) * 0.05, 0.22 + a * 0.4, 0);
          s.scale.setScalar(0.5 + a);
          s.material.opacity = Math.sin(a * Math.PI) * 0.45 * (1 - sip);
        });
        awake(mix(0.3, 0.7, done * (1 - sip)));
      }, () => grip(c.bear, 0.29, mug.position.y - 0.04, mug.position.z - 0.07)) };
    },
    // 5 Mama sits by his bed and hums
    (g) => {
      nursery(g);
      const b = cot(g, 0.95, -0.55);
      const c = { bear: tucked(b), mama: mama(g, -2, 1.2, 1.1) };
      const song = notes(g, [-0.35, 2.3, 0.9], [1.2, 3.2, 0.2], 4), awake = bright(c.bear);
      return { view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 2.8), on = Math.min(1, k * 8, (1 - k) * 8);
        c.mama.root.position.set(mix(-2.1, -0.95, k), Math.abs(Math.sin(k * Math.PI * 4)) * 0.12, mix(1.5, 0.5, k));
        c.mama.root.rotation.set(0, mix(1.1, 0.75, at(t, 2.4, 0.8)), Math.sin(k * Math.PI * 4) * 0.06 * on + Math.sin(t * 1.1) * 0.03 * at(t, 3.6, 1));
        c.mama.sleep = 0.35 * at(t, 4, 1);
        c.mama.reach = 0.2 * at(t, 3.2, 0.8);
        c.bear.face = -0.6 * at(t, 0.6, 0.8);
        c.bear.look = 0.08;
        song(t, at(t, 3.8, 1));
        awake(0.35 * (1 - at(t, 5, 2)));
      }) };
    },
    // 6 A big yawn, and fast asleep
    (g) => {
      nursery(g);
      const b = cot(g, 0.95, -0.55);
      const c = { bear: tucked(b), mama: mama(g, -0.95, 0.5, 0.75) };
      const yawn = yawner(c.bear.head, -0.2, 0.56, 0.085);
      const song = notes(g, [-0.35, 2.3, 0.9], [1.0, 3.2, 0.2], 4), z = zzz(g, 1.45, 2.05, -0.3, 0.9);
      return { view: NEAR, ...play(c, (t) => {
        const y = at(t, 1.8, 0.7) * (1 - at(t, 3.6, 0.7));
        yawn(y);
        c.bear.face = -0.5 * (1 - at(t, 1.4, 0.8));
        c.bear.look = 0.3 * y;
        c.bear.sleep = Math.max(0.55 * at(t, 0.4, 1.2), 0.75 * y, at(t, 4.4, 1.6));
        c.mama.sleep = 0.35 * (1 - at(t, 6, 1));
        c.mama.reach = 0.2;
        c.mama.root.rotation.z = Math.sin(t * 1.1) * 0.03 * (1 - at(t, 6, 1.5));
        song(t, 1 - at(t, 5, 1.5));
        z(t, at(t, 6, 1.2));
      }) };
    },
  ];
});
