// 3D version of the story pictures (立體模式). Loaded by app.js only after 立體 is switched on,
// right after vendor/three-lite.js. Every model is built from code; there are no model files.
const Art3D = (() => {
  const T = THREE;
  const COL = {
    fox: '#f08a3c', foxDark: '#b9561f', cream: '#fff0dc', ink: '#2a1e1a', blush: '#ff8f8f',
    owl: '#8f6b4d', owlDark: '#694a35', owlLight: '#e0c19b', beak: '#f2b33d',
    star: '#ffd24a', moon: '#ffeeb0',
    bear: '#a9764e', bearLight: '#e2bf98', bunny: '#f1ece6', pink: '#f4a7b9', mouse: '#bdb5cc', hedgehog: '#7a5b44', spike: '#57402f',
    grass: '#3f8468', grassLight: '#59a27a', soil: '#5a4668', soilDark: '#3d3157',
    leaf: ['#22665f', '#2b7768', '#378a72'], trunk: '#6d4c3d', path: '#c9b083', stone: '#8b8cab',
  };
  const TAU = Math.PI * 2;
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => { const k = clamp01(x); return k * k * (3 - 2 * k); };
  const mix = (a, b, k) => a + (b - a) * k;
  const calmMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');

  // ---------- Building blocks ----------
  const clay = (color, extra) => new T.MeshStandardMaterial({ color, roughness: 0.78, ...extra });

  function mesh(geometry, material, x = 0, y = 0, z = 0, parent) {
    const m = new T.Mesh(geometry, typeof material === 'string' ? clay(material) : material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent?.add(m);
    return m;
  }
  const group = (parent, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent?.add(g);
    return g;
  };
  function ball(parent, color, r, x, y, z, sx = 1, sy = 1, sz = 1) {
    const m = mesh(new T.SphereGeometry(r, 36, 24), color, x, y, z, parent);
    m.scale.set(sx, sy, sz);
    return m;
  }
  // A capsule from point a to point b.
  function limb(parent, color, r, a, b) {
    const from = new T.Vector3(...a), to = new T.Vector3(...b);
    const dir = to.clone().sub(from);
    const m = mesh(new T.CapsuleGeometry(r, dir.length(), 8, 18), color, 0, 0, 0, parent);
    m.position.copy(from).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    return m;
  }
  // A cone with a soft rounded tip.
  function softCone(r, h, sides = 32) {
    const pts = [new T.Vector2(0, 0), new T.Vector2(r * 0.86, 0), new T.Vector2(r, h * 0.07)];
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * (Math.PI / 2);
      pts.push(new T.Vector2(r * 0.2 * Math.cos(a), h * 0.86 + h * 0.14 * Math.sin(a)));
    }
    return new T.LatheGeometry(pts, sides);
  }
  // A small curved line: smile (up = true), frown or closed eye.
  function curve(parent, x, y, z, r, up = true, thick = 0.014) {
    const m = mesh(new T.TorusGeometry(r, thick, 8, 18, Math.PI * 0.8), COL.ink, x, y, z, parent);
    m.rotation.z = up ? Math.PI * 1.1 : Math.PI * 0.1;
    m.castShadow = false;
    return m;
  }
  function eye(parent, x, y, z, r) {
    const g = group(parent, x, y, z);
    ball(g, clay(COL.ink, { roughness: 0.25 }), r, 0, 0, 0, 1, 1.2, 0.6);
    ball(g, new T.MeshBasicMaterial({ color: '#ffffff' }), r * 0.34, r * 0.3, r * 0.45, r * 0.52);
    return g;
  }
  // Fingers are bigger than the characters on a phone, so each one gets a roomy invisible tap ball.
  function tappable(g, name, r, y = 0) {
    const hit = new T.Mesh(new T.SphereGeometry(r, 10, 8), new T.MeshBasicMaterial({ visible: false }));
    hit.position.y = y;
    hit.userData.tap = name;
    g.add(hit);
    return hit;
  }

  let glowTexture = null;
  function softDot() {
    if (glowTexture) return glowTexture;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    fill.addColorStop(0, 'rgba(255,255,255,1)');
    fill.addColorStop(0.25, 'rgba(255,255,255,.55)');
    fill.addColorStop(0.6, 'rgba(255,255,255,.13)');
    fill.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = fill;
    g.fillRect(0, 0, 128, 128);
    glowTexture = new T.CanvasTexture(c);
    return glowTexture;
  }
  function glow(parent, color, size, opacity) {
    const s = new T.Sprite(new T.SpriteMaterial({
      map: softDot(), color, opacity, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    }));
    s.scale.setScalar(size);
    parent.add(s);
    return s;
  }

  // ---------- Characters (all face +z) ----------
  function foxHead(parent, x, y, z, asleep) {
    const head = group(parent, x, y, z);
    ball(head, COL.fox, 0.5, 0, 0, 0, 1.1, 0.95, 0.95);
    for (const s of [-1, 1]) {
      ball(head, COL.cream, 0.25, s * 0.25, -0.17, 0.25, 1, 0.8, 0.9);
      ball(head, clay(COL.blush, { transparent: true, opacity: 0.75 }), 0.075, s * 0.36, -0.08, 0.41, 1, 0.7, 0.35).castShadow = false;
      const ear = group(head, s * 0.31, 0.3, -0.02);
      ear.rotation.z = -s * 0.3;
      ear.name = s < 0 ? 'earL' : 'earR';
      mesh(softCone(0.21, 0.5), COL.fox, 0, 0, 0, ear).scale.z = 0.55;
      mesh(softCone(0.12, 0.33), COL.foxDark, 0, 0.05, 0.075, ear).scale.z = 0.4;
      if (asleep) curve(head, s * 0.2, 0.05, 0.46, 0.065, true, 0.016);
    }
    ball(head, COL.cream, 0.19, 0, -0.14, 0.44, 1, 0.76, 1);
    ball(head, clay(COL.ink, { roughness: 0.3 }), 0.062, 0, -0.06, 0.62, 1.15, 0.85, 0.8);
    curve(head, 0, -0.15, 0.622, 0.05, true, 0.011);
    return head;
  }

  // Fat tail along a curve, thick in the middle, with a cream tip.
  function foxTail(parent, points, fat = 0.24) {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    const rings = 40, sides = 20;
    const geo = new T.TubeGeometry(path, rings, 1, sides, false);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const body = new T.Color(COL.fox), tip = new T.Color(COL.cream);
    const c = new T.Vector3(), v = new T.Vector3();
    for (let i = 0; i <= rings; i++) {
      const t = i / rings;
      path.getPointAt(t, c);
      const r = fat * (0.32 * (1 - t) + Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.65)) * (t === 1 ? 0 : 1);
      const col = body.clone().lerp(tip, smooth((t - 0.66) / 0.05));
      for (let j = 0; j <= sides; j++) {
        const n = i * (sides + 1) + j;
        v.fromBufferAttribute(pos, n).sub(c).multiplyScalar(r).add(c);
        pos.setXYZ(n, v.x, v.y, v.z);
        col.toArray(colors, n * 3);
      }
    }
    geo.setAttribute('color', new T.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const holder = group(parent, ...points[0]);
    mesh(geo, clay('#ffffff', { vertexColors: true }), -points[0][0], -points[0][1], -points[0][2], holder);
    return holder;
  }

  function fox(parent, pose, x, y, z, turn = 0, size = 1) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root); // jumps and breathes; root keeps the place on the ground
    const f = { root, body, legs: [], arms: [], pose, jump: -9 };
    if (pose === 'walk') {
      const b = mesh(new T.CapsuleGeometry(0.33, 0.5, 12, 28), COL.fox, 0, 0.62, 0, body);
      b.rotation.x = Math.PI / 2;
      ball(body, COL.cream, 0.27, 0, 0.58, 0.32, 0.95, 1, 0.95);
      for (const [lx, lz] of [[-0.18, 0.34], [0.18, 0.34], [-0.18, -0.34], [0.18, -0.34]]) {
        const leg = group(body, lx, 0.45, lz);
        limb(leg, COL.foxDark, 0.095, [0, 0, 0], [0, -0.34, 0]);
        f.legs.push(leg);
      }
      f.head = foxHead(body, 0, 1.12, 0.5);
      f.tail = foxTail(body, [[0, 0.7, -0.5], [0, 0.85, -0.85], [0, 1.2, -1.12], [0, 1.6, -1.1]]);
    } else if (pose === 'sleep') {
      ball(body, COL.fox, 0.6, -0.08, 0.36, -0.05, 1.2, 0.66, 0.92);
      f.head = foxHead(body, 0.5, 0.42, 0.3, true);
      f.head.rotation.set(0.1, 0.15, -0.16);
      f.tail = foxTail(body, [[-0.68, 0.24, -0.2], [-0.85, 0.24, 0.3], [-0.45, 0.22, 0.66], [0.2, 0.2, 0.86]], 0.22);
    } else {
      const lift = pose === 'lift';
      const up = lift ? 0.14 : 0;
      ball(body, COL.fox, 0.44, 0, 0.5 + up, 0, 0.95, 1.2, 0.9);
      ball(body, COL.cream, 0.32, 0, 0.55 + up, 0.17, 0.84, 1.2, 0.8);
      for (const s of [-1, 1]) {
        ball(body, COL.foxDark, 0.15, s * 0.27, 0.12, 0.26, 0.9, 0.75, 1.4);
        const arm = group(body, s * (lift ? 0.33 : 0.15), lift ? 0.92 : 0.62, lift ? 0.08 : 0.3);
        if (lift) limb(arm, COL.foxDark, 0.085, [0, 0, 0], [s * 0.3, 0.98, 0.2]);
        else limb(arm, COL.foxDark, 0.09, [0, 0, 0], [s * 0.01, -0.5, 0.1]);
        f.arms.push(arm);
      }
      f.head = foxHead(body, 0, 1.3 + up, 0.12);
      f.tail = foxTail(body, [[0, 0.22, -0.32], [0.45, 0.2, -0.62], [0.88, 0.42, -0.5], [1, 0.9, -0.34]]);
    }
    f.rest = f.head.rotation.clone();
    f.sleep = pose === 'sleep' ? 1 : 0; // 0–1, for dozing off while sitting
    const setLids = pose === 'sleep' ? null : lids(f.head, [[-0.2, 0.06, 0.445], [0.2, 0.06, 0.445]], 0.068);
    f.ears = ['earL', 'earR'].map((n) => f.head.getObjectByName(n));
    f.earRest = f.ears.map((e) => e.rotation.z);
    tappable(body, 'fox', 0.95, pose === 'sleep' ? 0.45 : 0.85);
    f.look = 0; // head tilt up, in radians
    f.poke = (t) => (f.jump = t);
    f.step = (t, speed, amount) => f.legs.forEach((leg, i) => (leg.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * amount));
    f.update = (t) => {
      const breath = Math.sin(t * (pose === 'sleep' ? 1.3 : 2));
      const j = t - f.jump;
      const hop = pose === 'sleep' ? 0 : j >= 0 && j < 0.9 ? Math.abs(Math.sin((j / 0.45) * Math.PI)) * (j < 0.45 ? 0.6 : 0.22) : 0;
      body.position.y = hop;
      body.scale.set(1 + breath * 0.008, 1 + breath * (pose === 'sleep' ? 0.03 : 0.013), 1 + breath * 0.008);
      f.tail.rotation.y = Math.sin(t * 1.5) * (pose === 'sleep' ? 0.03 : 0.16);
      const doze = setLids ? f.sleep : 0;
      f.head.rotation.x = f.rest.x - f.look * (1 - doze) + doze * 0.36 + Math.sin(t * 0.9) * 0.025;
      f.head.rotation.z = f.rest.z + doze * 0.14 + (pose === 'sleep' ? 0 : Math.sin(t * 0.6) * 0.06 * (1 - doze));
      const twitch = Math.max(0, Math.sin(t * 0.8 + 1) - 0.94) * 3 * Math.sin(t * 26) + (j >= 0 && j < 0.7 ? Math.sin(j * 30) * 0.18 : 0);
      f.ears.forEach((e, i) => (e.rotation.z = f.earRest[i] + (i ? twitch : -twitch * 0.6)));
      setLids?.(Math.max(f.sleep, t % 4.3 > 4.15 ? 1 : 0));
    };
    return f;
  }

  // sleep 0–1 (not for mood 'sleepy', which never opens its eyes), sad 0–1. lit = false: no lamp inside,
  // for pages with many stars.
  function starKid(parent, x, y, z, size = 1, mood = 'happy', lit = true) {
    const root = group(parent, x, y, z);
    root.scale.setScalar(size);
    const body = group(root);
    const shape = new T.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.27 : 0.47;
      const a = (Math.PI / 5) * i + Math.PI / 2;
      shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 8, curveSegments: 4 });
    geo.translate(0, 0, -0.06);
    const skin = clay(COL.star, { emissive: '#ffa51f', emissiveIntensity: 0.6, roughness: 0.6 });
    mesh(geo, skin, 0, 0, 0, body).castShadow = false;
    for (const s of [-1, 1]) {
      if (mood === 'sleepy') curve(body, s * 0.13, 0.06, 0.19, 0.045, true, 0.013);
      ball(body, '#ff9f7a', 0.05, s * 0.22, -0.05, 0.175, 1, 0.7, 0.3).castShadow = false;
    }
    const setLids = mood === 'sleepy' ? null : lids(body, [[-0.13, 0.05, 0.185], [0.13, 0.05, 0.185]], 0.045);
    const smile = curve(body, 0, -0.05, 0.19, 0.05, true, 0.013), frown = curve(body, 0, -0.12, 0.19, 0.05, false, 0.013);
    if (mood === 'sad') ball(body, clay('#8fd3ff', { roughness: 0.2, emissive: '#3f8fd0', emissiveIntensity: 0.4 }), 0.035, -0.14, -0.05, 0.2, 0.8, 1.3, 0.6).name = 'tear';
    const halo = glow(body, '#ffc861', 2.7, 0.55);
    halo.position.z = -0.15;
    const light = new T.PointLight('#ffc46b', 7, 7, 1.7);
    light.position.set(0, 0, 0); // inside the star: lights the ground and friends, not its own face
    if (lit) body.add(light);
    tappable(body, 'star', 0.75);
    const s = { poke: (t) => (s.spin = t), root, body, light, halo, tear: body.getObjectByName('tear'), spin: -9, bright: 1, bob: 0.08, smile, sleep: 0, sad: mood === 'sad' ? 1 : 0 };
    s.update = (t, calm) => {
      const j = t - s.spin;
      const k = j >= 0 && j < 1.1 ? smooth(j / 1.1) : 0;
      body.rotation.y = k * TAU;
      body.rotation.z = Math.sin(t * 1.1) * 0.08;
      body.position.y = Math.sin(t * 1.6) * s.bob + Math.sin(k * Math.PI) * 0.35;
      const pulse = (calm ? 1 : 1 + Math.sin(t * 2.1) * 0.12) * s.bright * (1 + Math.sin(k * Math.PI) * 0.8);
      light.intensity = 7 * pulse;
      halo.material.opacity = Math.min(1, 0.5 * pulse);
      smile.visible = s.sad < 0.5;
      frown.visible = !smile.visible;
      setLids?.(s.sleep);
      if (s.tear) {
        s.tear.visible = s.sad >= 0.5;
        const d = (t * 0.45) % 1;
        s.tear.position.y = -0.03 - d * 0.16;
        s.tear.scale.setScalar(Math.sin(d * Math.PI));
      }
    };
    return s;
  }

  function owl(parent, x, y, z, turn, size) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root);
    ball(body, COL.owl, 0.46, 0, 0.5, 0, 0.98, 1.15, 0.88);
    ball(body, COL.owlLight, 0.34, 0, 0.38, 0.17, 0.9, 1.05, 0.72);
    for (let r = 0; r < 2; r++) {
      for (let i = -1 + r * 0.5; i <= 1 - r * 0.5; i++) curve(body, i * 0.13, 0.42 - r * 0.13, 0.415, 0.035, true, 0.012).material.color.set(COL.owl);
    }
    const head = group(body, 0, 0.98, 0.03);
    ball(head, COL.owl, 0.42, 0, 0, 0, 1.12, 0.88, 0.95);
    for (const s of [-1, 1]) {
      const tuft = mesh(softCone(0.12, 0.32), COL.owlDark, s * 0.31, 0.22, 0, head);
      tuft.rotation.z = -s * 0.5;
      ball(head, COL.cream, 0.18, s * 0.17, 0.02, 0.32, 1, 1, 0.45);
      // Little round glasses: the wise friend.
      mesh(new T.TorusGeometry(0.165, 0.016, 10, 32), COL.beak, s * 0.17, 0.02, 0.41, head);
      ball(body, COL.beak, 0.07, s * 0.14, 0.02, 0.24, 1, 0.6, 1.3);
    }
    const setLids = lids(head, [[-0.16, 0.02, 0.405], [0.16, 0.02, 0.405]], 0.085);
    const beak = mesh(softCone(0.065, 0.16), COL.beak, 0, -0.06, 0.42, head);
    beak.rotation.x = 2.7;
    const wings = [-1, 1].map((s) => {
      const w = group(body, s * 0.4, 0.75, 0);
      ball(w, COL.owlDark, 0.3, s * 0.03, -0.27, 0, 0.4, 1.15, 0.8);
      return w;
    });
    tappable(body, 'owl', 0.85, 0.6);
    // sleep 0–1, fly 0–1 (wings spread and beating), look = head tilt up
    const o = { root, body, flap: -9, sleep: 0, fly: 0, look: 0, poke: (t) => (o.flap = t) };
    o.update = (t) => {
      const j = t - o.flap;
      const on = j >= 0 && j < 1.2 ? Math.sin((j / 1.2) * Math.PI) : 0;
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * mix(0.12 + on * (1.2 + Math.sin(j * 22) * 0.45), 1.5 + Math.sin(t * 5.5) * 0.5, o.fly)));
      body.position.y = on * 0.18 + o.fly * Math.sin(t * 5.5 + 2.6) * 0.06;
      body.rotation.x = o.fly * 0.45;
      body.scale.y = 1 + Math.sin(t * 1.7) * 0.012;
      head.rotation.x = -o.look + o.sleep * 0.22 - o.fly * 0.2;
      head.rotation.y = Math.sin(t * 0.5) * 0.4 * (1 - o.sleep) * (1 - o.fly * 0.6);
      head.rotation.z = Math.sin(t * 0.37) * 0.14 * (1 - o.sleep);
      setLids(Math.max(o.sleep, t % 5.1 > 4.95 ? 1 : 0));
    };
    return o;
  }

  // Eyes that can close. spots = [x, y, z] of each eye; set(k): 0 wide open … 1 asleep.
  function lids(head, spots, r) {
    const open = spots.map((p) => eye(head, ...p, r));
    const shut = spots.map(([x, y, z]) => curve(head, x, y + r * 0.3, z + r * 0.35, r * 0.95, true, r * 0.2));
    return (k) => {
      const closed = k > 0.82;
      open.forEach((e) => { e.visible = !closed; e.scale.y = 1 - k * 0.8; });
      shut.forEach((e) => (e.visible = closed));
    };
  }

  // Shared life of the sitting animals: breathing, blinking, hopping when tapped, dozing off.
  // sleep 0–1, look = head tilt up, face = head turn, droop 0–1 = sad ears, reach 0–1 = arms up,
  // open 0–1 = arms apart (not for a fox or an owl).
  function sitter(name, parent, x, y, z, turn, size, parts) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root);
    const { head, ears = [], arms = [], stretch = 0, setLids, tap } = parts(body);
    const earRest = ears.map((e) => e.rotation.clone());
    tappable(body, name, ...tap);
    const beat = 0.6 + (Math.abs(x * 7 + z * 3) % 1) * 0.5; // so a row of animals is not in step
    const a = { root, body, head, ears, arms, sleep: 0, look: 0, face: 0, droop: 0, reach: 0, open: 0, jump: -9, poke: (t) => (a.jump = t) };
    a.update = (t) => {
      const j = t - a.jump, awake = 1 - a.sleep;
      const active = j >= 0 && j < 0.9;
      const breath = Math.sin(t * mix(2, 1.3, a.sleep) + beat * 9);
      body.position.y = active ? Math.abs(Math.sin((j / 0.45) * Math.PI)) * (j < 0.45 ? 0.55 : 0.2) * awake : 0;
      body.rotation.z = active ? Math.sin(j * 14) * 0.05 * a.sleep * (0.9 - j) : 0;
      body.scale.set(1 + breath * 0.008, 1 + breath * mix(0.012, 0.024, a.sleep), 1 + breath * 0.008);
      head.rotation.x = -a.look * awake + a.sleep * 0.38 + Math.sin(t * beat) * 0.03 * awake;
      head.rotation.y = a.face * awake + Math.sin(t * beat * 0.6) * 0.12 * awake;
      head.rotation.z = Math.sin(t * beat * 0.8) * 0.05 * awake + a.sleep * 0.14;
      const twitch = (Math.max(0, Math.sin(t * beat + 2) - 0.94) * 3 * Math.sin(t * 24) + (active ? Math.sin(j * 28) * 0.16 : 0)) * awake;
      ears.forEach((e, i) => {
        const out = i ? -1 : 1;
        e.rotation.z = earRest[i].z + out * (twitch + Math.max(a.droop, a.sleep * 0.6) * 0.75);
        e.rotation.x = earRest[i].x - Math.max(a.droop, a.sleep * 0.6) * 0.5;
      });
      arms.forEach((m, i) => { m.rotation.x = -a.reach * 2.3; m.rotation.z = (i ? 1 : -1) * a.open * 1.1; m.scale.setScalar(1 + a.open * stretch); });
      setLids(Math.max(a.sleep, (t * beat) % 3.1 > 3 ? 1 : 0));
    };
    return a;
  }
  const cheeks = (head, x, y, z, r) => [-1, 1].forEach((s) => {
    ball(head, clay(COL.blush, { transparent: true, opacity: 0.7 }), r, s * x, y, z, 1, 0.7, 0.35).castShadow = false;
  });

  const bear = (parent, x, y, z, turn = 0, size = 1) => sitter('bear', parent, x, y, z, turn, size, (body) => {
    ball(body, COL.bear, 0.6, 0, 0.66, 0, 1, 1.08, 0.92);
    ball(body, COL.bearLight, 0.42, 0, 0.62, 0.24, 0.95, 1.1, 0.8);
    const arms = [-1, 1].map((s) => group(body, s * 0.5, 0.98, 0.08));
    for (const s of [-1, 1]) {
      ball(body, COL.bear, 0.21, s * 0.38, 0.19, 0.5, 1, 1.05, 0.8);
      ball(body, COL.bearLight, 0.12, s * 0.38, 0.2, 0.63, 1, 1, 0.45);
      limb(arms[s < 0 ? 0 : 1], COL.bear, 0.14, [0, 0, 0], [s * 0.02, -0.4, 0.34]);
    }
    const head = group(body, 0, 1.56, 0.08);
    ball(head, COL.bear, 0.5, 0, 0, 0, 1.08, 0.94, 0.95);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.38, 0.34, 0);
      ball(e, COL.bear, 0.17, 0, 0, 0, 1, 1, 0.6);
      ball(e, COL.bearLight, 0.1, 0, 0, 0.07, 1, 1, 0.5);
      return e;
    });
    ball(head, COL.bearLight, 0.24, 0, -0.13, 0.38, 1.05, 0.8, 0.85);
    ball(head, clay(COL.ink, { roughness: 0.3 }), 0.075, 0, -0.03, 0.58, 1.25, 0.85, 0.7);
    curve(head, 0, -0.16, 0.578, 0.06, true, 0.012);
    cheeks(head, 0.35, -0.09, 0.36, 0.075);
    return { head, ears, arms, setLids: lids(head, [[-0.19, 0.09, 0.44], [0.19, 0.09, 0.44]], 0.062), tap: [0.95, 0.95] };
  });

  const bunny = (parent, x, y, z, turn = 0, size = 1, fur = COL.bunny) => sitter('bunny', parent, x, y, z, turn, size, (body) => {
    ball(body, fur, 0.4, 0, 0.44, 0, 0.98, 1.12, 0.95);
    ball(body, '#ffffff', 0.28, 0, 0.42, 0.17, 0.9, 1.1, 0.8);
    ball(body, '#ffffff', 0.15, 0, 0.27, -0.4);
    const arms = [-1, 1].map((s) => group(body, s * 0.26, 0.62, 0.2));
    for (const s of [-1, 1]) {
      ball(body, fur, 0.14, s * 0.2, 0.1, 0.32, 0.85, 0.7, 1.6);
      limb(arms[s < 0 ? 0 : 1], fur, 0.075, [0, 0, 0], [s * -0.14, -0.2, 0.2]);
    }
    const head = group(body, 0, 1.08, 0.08);
    ball(head, fur, 0.39, 0, 0, 0, 1.08, 0.95, 0.95);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.16, 0.28, -0.02);
      e.rotation.z = -s * 0.16;
      ball(e, fur, 0.115, 0, 0.34, 0, 1, 3.5, 0.62);
      ball(e, COL.pink, 0.065, 0, 0.35, 0.045, 1, 4.6, 0.6);
      return e;
    });
    for (const s of [-1, 1]) ball(head, '#ffffff', 0.12, s * 0.085, -0.12, 0.31, 1, 0.8, 0.8);
    ball(head, COL.pink, 0.045, 0, -0.05, 0.4, 1.3, 0.85, 0.8);
    curve(head, 0, -0.15, 0.4, 0.035, true, 0.01);
    cheeks(head, 0.27, -0.08, 0.28, 0.06);
    return { head, ears, arms, setLids: lids(head, [[-0.16, 0.05, 0.335], [0.16, 0.05, 0.335]], 0.056), tap: [0.75, 0.85] };
  });

  const mouse = (parent, x, y, z, turn = 0, size = 1) => sitter('mouse', parent, x, y, z, turn, size, (body) => {
    ball(body, COL.mouse, 0.29, 0, 0.31, 0, 1, 1.1, 0.95);
    ball(body, COL.cream, 0.2, 0, 0.3, 0.13, 0.9, 1.1, 0.8);
    const arms = [-1, 1].map((s) => group(body, s * 0.18, 0.44, 0.14));
    for (const s of [-1, 1]) {
      ball(body, COL.pink, 0.07, s * 0.14, 0.05, 0.24, 1, 0.6, 1.5);
      limb(arms[s < 0 ? 0 : 1], COL.mouse, 0.045, [0, 0, 0], [s * -0.11, -0.09, 0.13]);
    }
    const tail = new T.CatmullRomCurve3([[0, 0.1, -0.22], [0.3, 0.06, -0.42], [0.55, 0.12, -0.2], [0.72, 0.34, -0.12]].map((p) => new T.Vector3(...p)));
    mesh(new T.TubeGeometry(tail, 28, 0.028, 10), COL.pink, 0, 0, 0, body);
    const head = group(body, 0, 0.78, 0.06);
    ball(head, COL.mouse, 0.29, 0, 0, 0, 1.05, 0.92, 0.95);
    ball(head, COL.mouse, 0.14, 0, -0.07, 0.24, 0.95, 0.8, 1.1);
    ball(head, COL.pink, 0.045, 0, -0.04, 0.395);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.22, 0.2, -0.02);
      ball(e, COL.mouse, 0.19, s * 0.05, 0.07, 0, 1, 1, 0.32);
      ball(e, COL.pink, 0.125, s * 0.05, 0.07, 0.045, 1, 1, 0.3);
      return e;
    });
    cheeks(head, 0.2, -0.07, 0.2, 0.045);
    return { head, ears, arms, setLids: lids(head, [[-0.12, 0.05, 0.25], [0.12, 0.05, 0.25]], 0.045), tap: [0.55, 0.55] };
  });

  const hedgehog = (parent, x, y, z, turn = 0, size = 1) => sitter('hedgehog', parent, x, y, z, turn, size, (body) => {
    ball(body, COL.hedgehog, 0.43, 0, 0.43, -0.04, 1, 0.98, 0.98);
    ball(body, COL.bearLight, 0.34, 0, 0.36, 0.17, 0.95, 0.95, 0.8);
    // Spikes all over the back, joined into one mesh.
    const pos = [], normal = [], index = [];
    const up = new T.Vector3(0, 1, 0), dir = new T.Vector3(), q = new T.Quaternion();
    for (let i = 0; i < 230; i++) {
      const h = 1 - (2 * (i + 0.5)) / 230, a = i * 2.39996, r = Math.sqrt(1 - h * h);
      dir.set(Math.cos(a) * r, h, Math.sin(a) * r);
      if (dir.z > 0.32 + Math.max(0, h) * 0.12 || h < -0.72) continue;
      const cone = softCone(0.052, 0.21, 9).applyQuaternion(q.setFromUnitVectors(up, dir)).translate(dir.x * 0.4, 0.43 + dir.y * 0.4, dir.z * 0.4 - 0.04);
      const first = pos.length / 3;
      for (const v of cone.attributes.position.array) pos.push(v);
      for (const v of cone.attributes.normal.array) normal.push(v);
      for (const v of cone.index.array) index.push(v + first);
      cone.dispose();
    }
    const spikes = new T.BufferGeometry();
    spikes.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    spikes.setAttribute('normal', new T.Float32BufferAttribute(normal, 3));
    spikes.setIndex(index);
    mesh(spikes, COL.spike, 0, 0, 0, body);
    const arms = [-1, 1].map((s) => group(body, s * 0.22, 0.42, 0.34));
    for (const s of [-1, 1]) {
      ball(body, COL.bearLight, 0.09, s * 0.18, 0.06, 0.3, 1, 0.65, 1.4);
      limb(arms[s < 0 ? 0 : 1], '#c99f76', 0.055, [0, 0, 0], [s * -0.1, -0.12, 0.11]);
    }
    const head = group(body, 0, 0.58, 0.24);
    ball(head, COL.bearLight, 0.28, 0, 0, 0, 1.1, 0.92, 0.9);
    ball(head, COL.bearLight, 0.12, 0, -0.05, 0.24, 0.95, 0.85, 1.3);
    ball(head, clay(COL.ink, { roughness: 0.3 }), 0.052, 0, -0.02, 0.4);
    curve(head, 0, -0.12, 0.345, 0.035, true, 0.009);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.24, 0.18, 0);
      ball(e, COL.hedgehog, 0.075, 0, 0, 0, 1, 1, 0.5);
      return e;
    });
    cheeks(head, 0.2, -0.05, 0.19, 0.045);
    return { head, ears, arms, stretch: 1.3, setLids: lids(head, [[-0.12, 0.06, 0.23], [0.12, 0.06, 0.23]], 0.045), tap: [0.6, 0.5] };
  });

  // A yellow duck. arms = wings (reach / open), step() waddles, duck.jaw.rotation.x opens the beak.
  // duck.tuck 0–1 lays the head on the back with the beak under the wing on her +x side.
  // The goose is a white duck with a longer neck (tall).
  const goose = (...where) => rename(duck(...where, ['#fffdf8', '#e6e6f0', '#ffffff'], 0.3), 'goose'); // needs x, y, z, turn and size
  function duck(parent, x, y, z, turn = 0, size = 1, [skin, wing, front] = ['#ffd866', '#f0b93a', '#ffe79a'], tall = 0) {
    const orange = '#f08a3c';
    let legs, jaw, neck, wings;
    const a = sitter('duck', parent, x, y, z, turn, size, (body) => {
      ball(body, skin, 0.42, 0, 0.5, -0.02, 0.95, 0.86, 1.2);
      ball(body, front, 0.3, 0, 0.47, 0.2, 0.92, 0.95, 0.9);
      const tail = mesh(softCone(0.15, 0.36), skin, 0, 0.56, -0.38, body);
      tail.rotation.x = -0.95;
      tail.scale.x = 1.25;
      neck = limb(body, skin, 0.17, [0, 0.66, 0.2], [0, 0.95 + tall, 0.24]);
      legs = [-1, 1].map((s) => {
        const l = group(body, s * 0.17, 0.2, 0.04);
        limb(l, orange, 0.035, [0, 0, 0], [0, -0.15, 0]);
        ball(l, orange, 0.1, 0, -0.17, 0.06, 0.9, 0.3, 1.25);
        return l;
      });
      wings = [-1, 1].map((s) => {
        const w = group(body, s * 0.34, 0.66, 0.06);
        ball(w, wing, 0.27, s * 0.03, -0.13, -0.12, 0.34, 0.72, 1.2);
        return w;
      });
      const head = group(body, 0, 1.08 + tall, 0.26);
      ball(head, skin, 0.3, 0, 0, 0, 1.02, 0.96, 0.98);
      for (const i of [-1, 0, 1]) limb(head, skin, 0.028, [i * 0.03, 0.26, -0.02], [i * 0.08, 0.37, -0.09]);
      ball(head, orange, 0.12, 0, -0.045, 0.31, 1.1, 0.4, 1.15);
      jaw = group(head, 0, -0.075, 0.24);
      ball(jaw, '#d9702c', 0.1, 0, -0.012, 0.06, 1, 0.32, 1.1);
      cheeks(head, 0.2, -0.07, 0.2, 0.05);
      return { head, arms: wings, setLids: lids(head, [[-0.135, 0.075, 0.25], [0.135, 0.075, 0.25]], 0.05), tap: [0.7, 0.65] };
    });
    a.step = (t, speed, k) => {
      legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + i * Math.PI) * 0.6 * k));
      a.root.rotation.z = Math.sin(t * speed) * 0.09 * k;
    };
    const live = a.update, rest = a.head.position.clone(), back = new T.Vector3(0.13, 0.86, 0.02);
    const wing1 = wings[1].position.clone(), over = new T.Vector3(0.37, 0.86, -0.08); // the wing that covers the beak
    a.tuck = 0;
    a.update = (t) => {
      live(t);
      a.head.position.copy(rest).lerp(back, a.tuck);
      a.head.rotation.y += a.tuck * 2.6;
      a.head.rotation.x -= a.tuck * 0.75; // beak down into the feathers
      neck.rotation.x = mix(0.137, -0.75, a.tuck);
      neck.position.set(a.tuck * 0.06, 0.805 + tall / 2 - a.tuck * 0.04, mix(0.22, 0.14, a.tuck));
      wings[1].position.copy(wing1).lerp(over, a.tuck);
    };
    return Object.assign(a, { jaw });
  }

  // A small green frog, sitting.
  const frog = (parent, x, y, z, turn = 0, size = 1) => sitter('frog', parent, x, y, z, turn, size, (body) => {
    const green = '#7cc05a', light = '#dff0b0';
    ball(body, green, 0.3, 0, 0.27, -0.03, 1.05, 0.88, 1);
    ball(body, light, 0.22, 0, 0.25, 0.12, 0.98, 0.9, 0.8);
    const arms = [-1, 1].map((s) => group(body, s * 0.2, 0.28, 0.16));
    for (const s of [-1, 1]) {
      ball(body, '#69ab4a', 0.16, s * 0.27, 0.14, -0.02, 0.8, 0.8, 1.25);
      ball(body, green, 0.085, s * 0.3, 0.04, 0.2, 1.1, 0.4, 1.4);
      limb(arms[s < 0 ? 0 : 1], green, 0.05, [0, 0, 0], [s * 0.03, -0.2, 0.08]);
    }
    const head = group(body, 0, 0.56, 0.06);
    ball(head, green, 0.29, 0, 0, 0, 1.15, 0.78, 0.95);
    for (const s of [-1, 1]) {
      ball(head, green, 0.115, s * 0.17, 0.19, 0.08);
      ball(head, '#ffffff', 0.09, s * 0.17, 0.2, 0.13, 1, 1, 0.75);
    }
    curve(head, 0, 0.02, 0.268, 0.12, true, 0.012);
    cheeks(head, 0.22, -0.02, 0.2, 0.05);
    return { head, arms, setLids: lids(head, [[-0.17, 0.2, 0.185], [0.17, 0.2, 0.185]], 0.048), tap: [0.5, 0.4] };
  });

  // A turtle on four legs, facing +z. step(t, speed, how much 0–1) makes her walk; sleep / look / face as in sitter().
  // turtle.muzzle is the round part of the head (for a yawn), turtle.smile can be hidden meanwhile.
  function turtle(parent, x, y, z, turn = 0, size = 1) {
    const skin = '#9cc46f', shell = '#4f8a5b';
    let legs, muzzle, smile;
    const a = sitter('turtle', parent, x, y, z, turn, size, (body) => {
      ball(body, '#e8d9a0', 0.5, 0, 0.27, -0.05, 0.98, 0.3, 1.1);
      ball(body, '#7a5b3c', 0.56, 0, 0.32, -0.05, 1.02, 0.2, 1.12);
      const dome = [0.55, 0.47, 0.6];
      ball(body, shell, 1, 0, 0.34, -0.05, ...dome);
      // Plates: one on top, two rings around it, lying on the shell.
      const up = new T.Vector3(0, 0, 1), n = new T.Vector3();
      const plate = (tilt, round, r) => {
        const d = [Math.sin(tilt) * Math.sin(round), Math.cos(tilt), Math.sin(tilt) * Math.cos(round)];
        const p = ball(body, '#79b06a', r, d[0] * dome[0], 0.34 + d[1] * dome[1], -0.05 + d[2] * dome[2], 1, 1, 0.22);
        p.quaternion.setFromUnitVectors(up, n.set(d[0] / dome[0], d[1] / dome[1], d[2] / dome[2]).normalize());
      };
      plate(0, 0, 0.17);
      for (let i = 0; i < 6; i++) plate(0.78, (i * TAU) / 6, 0.14);
      for (let i = 0; i < 9; i++) plate(1.3, ((i + 0.5) * TAU) / 9, 0.085);
      legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([s, f]) => {
        const l = group(body, s * 0.36, 0.26, -0.05 + f * 0.36);
        limb(l, skin, 0.115, [0, 0, 0], [s * 0.05, -0.13, f * 0.03]);
        ball(l, skin, 0.13, s * 0.05, -0.19, f * 0.03 + 0.04, 1, 0.55, 1.2);
        return l;
      });
      const tail = mesh(softCone(0.07, 0.24, 16), skin, 0, 0.24, -0.72, body);
      tail.rotation.x = -1.9;
      const head = group(body, 0, 0.42, 0.48);
      limb(head, skin, 0.13, [0, -0.04, -0.08], [0, 0.2, 0.2]);
      muzzle = group(head, 0, 0.32, 0.28);
      ball(muzzle, skin, 0.29, 0, 0, 0, 1.02, 0.95, 0.98);
      smile = curve(muzzle, 0, -0.07, 0.28, 0.07, true, 0.012);
      cheeks(muzzle, 0.2, -0.06, 0.19, 0.05);
      for (const s of [-1, 1]) ball(muzzle, '#6f9a4c', 0.013, s * 0.03, 0.02, 0.286);
      return { head, setLids: lids(muzzle, [[-0.13, 0.07, 0.25], [0.13, 0.07, 0.25]], 0.055), tap: [0.75, 0.45] };
    });
    a.step = (t, speed, k) => {
      legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.42 * k));
      a.root.rotation.z = Math.sin(t * speed) * 0.025 * k;
    };
    return Object.assign(a, { muzzle, smile });
  }

  // A firefly with a face, about 1 high, its middle at x, y, z. name = its tap name. lit 0–1 = the lamp in the tail,
  // sad 0–1, sleep 0–1, fly 0–1 = wings beating, look / face = head turn. lamp = true adds a real light.
  function fireflyKid(parent, name, x, y, z, size = 1, lamp = false) {
    const root = group(parent, x, y, z);
    root.scale.setScalar(size);
    const body = group(root);
    const dark = '#8a76a3', off = new T.Color('#8f8a78'), on = new T.Color('#f4ff9a');
    const skin = clay('#8f8a78', { emissive: '#d3ee4e', emissiveIntensity: 0, roughness: 0.5 });
    ball(body, skin, 0.27, 0, -0.27, 0, 1, 1.12, 1).castShadow = false;
    for (const h of [-0.2, -0.36]) {
      const ring = mesh(new T.TorusGeometry(h < -0.3 ? 0.258 : 0.262, 0.012, 8, 36), '#a9a15c', 0, h, 0, body);
      ring.rotation.x = Math.PI / 2;
    }
    ball(body, dark, 0.2, 0, 0, 0, 1, 0.8, 0.95);
    for (const s of [-1, 1]) limb(body, dark, 0.03, [s * 0.16, -0.02, 0.1], [s * 0.22, -0.13, 0.2]);
    const head = group(body, 0, 0.25, 0.03);
    ball(head, dark, 0.27, 0, 0, 0, 1.05, 0.95, 0.95);
    ball(head, clay('#f6e2c6', { emissive: '#f6e2c6', emissiveIntensity: 0.28 }), 0.215, 0, -0.02, 0.085, 1.05, 0.92, 0.9);
    const feelers = [-1, 1].map((s) => {
      const f = group(head, s * 0.1, 0.22, 0);
      limb(f, dark, 0.016, [0, 0, 0], [s * 0.07, 0.2, 0.03]);
      ball(f, '#ffd98a', 0.04, s * 0.075, 0.22, 0.035);
      return f;
    });
    const setLids = lids(head, [[-0.095, 0.02, 0.255], [0.095, 0.02, 0.255]], 0.04);
    const smile = curve(head, 0, -0.065, 0.28, 0.045, true, 0.01), frown = curve(head, 0, -0.12, 0.262, 0.04, false, 0.01);
    cheeks(head, 0.155, -0.06, 0.215, 0.04);
    const glass = clay('#e4f2ff', { transparent: true, opacity: 0.55, roughness: 0.3, side: T.DoubleSide });
    const wings = [-1, 1].map((s) => {
      const w = group(body, s * 0.1, 0.08, -0.14);
      ball(w, glass, 0.26, s * 0.24, 0.08, 0, 1, 0.55, 0.1).castShadow = false;
      return w;
    });
    const halo = glow(body, '#e6ff8a', 2, 0);
    halo.position.set(0, -0.27, -0.1);
    const light = lamp ? new T.PointLight('#e6ff8a', 0, 6, 1.7) : null;
    if (light) { light.position.y = -0.27; body.add(light); }
    tappable(body, name, 0.6);
    const beat = 0.8 + (Math.abs(x * 5 + y * 3) % 1) * 0.5;
    const f = { root, body, head, lit: 1, sad: 0, sleep: 0, fly: 1, look: 0, face: 0, jump: -9, poke: (t) => (f.jump = t) };
    f.update = (t, calm) => {
      const j = t - f.jump, k = j >= 0 && j < 1 ? Math.sin(j * Math.PI) : 0;
      const shine = f.lit * (calm ? 1 : 1 + Math.sin(t * beat * 1.8) * 0.08) * (1 + k * 0.4);
      skin.color.copy(off).lerp(on, clamp01(f.lit));
      skin.emissiveIntensity = 0.75 * shine;
      halo.material.opacity = Math.min(1, 0.6 * shine);
      if (light) light.intensity = 6 * shine;
      body.position.y = Math.sin(t * beat * 1.7) * 0.06 * f.fly + k * 0.25;
      body.rotation.z = Math.sin(t * beat) * 0.06 * f.fly + (j >= 0 && j < 1 ? Math.sin(j * TAU) * 0.2 : 0);
      head.rotation.set(-f.look + f.sad * 0.25 + f.sleep * 0.35, f.face + Math.sin(t * beat * 0.6) * 0.1 * (1 - f.sleep), f.sleep * 0.14);
      feelers.forEach((e, i) => (e.rotation.z = (i ? -1 : 1) * (Math.max(f.sad, f.sleep * 0.7) * 0.9 + Math.sin(t * beat * 2) * 0.04)));
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * mix(-0.5, 0.35 + Math.sin(t * 24) * 0.4, f.fly)));
      smile.visible = f.sad < 0.5;
      frown.visible = !smile.visible;
      setLids(Math.max(f.sleep, f.sad * 0.35, (t * beat) % 4 > 3.88 ? 1 : 0));
    };
    return f;
  }

  // Snow falling all over the island. draw(t)
  function snowfall(parent, n = 130) {
    const any = (i) => Math.abs((Math.sin(i * 12.9898 + 4) * 43758.5453) % 1);
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const flakes = new T.Points(geo, new T.PointsMaterial({ map: softDot(), color: '#ffffff', size: 0.17, transparent: true, depthWrite: false }));
    flakes.frustumCulled = false; // they move all the time
    parent.add(flakes);
    const p = geo.attributes.position;
    return (t) => {
      for (let i = 0; i < n; i++) {
        const a = (any(i) + t * (0.075 + any(i + 50) * 0.05)) % 1, r = Math.sqrt(any(i + 100)) * 3.35, way = i * 2.4;
        p.setXYZ(i, Math.cos(way) * r + Math.sin(t * 0.8 + i) * 0.12, 5 - a * 5, Math.sin(way) * r + Math.cos(t * 0.7 + i) * 0.1);
      }
      p.needsUpdate = true;
    };
  }

  // A flat letter, number or music note ('note') that always faces us.
  const signs = {};
  function sign(parent, char, size = 0.4) {
    if (!signs[char]) {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const g = c.getContext('2d');
      g.fillStyle = g.strokeStyle = COL.cream;
      if (char === 'note') {
        g.lineWidth = 6;
        g.lineCap = g.lineJoin = 'round';
        g.beginPath();
        g.arc(24, 48, 10, 0, TAU);
        g.fill();
        g.beginPath();
        g.moveTo(32, 48); g.lineTo(32, 10); g.lineTo(46, 24);
        g.stroke();
      } else {
        g.font = 'bold 54px sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(char, 32, 35);
      }
      signs[char] = new T.CanvasTexture(c);
      signs[char].colorSpace = T.SRGBColorSpace;
    }
    const s = new T.Sprite(new T.SpriteMaterial({ map: signs[char], transparent: true, depthWrite: false }));
    s.scale.setScalar(size);
    parent.add(s);
    return s;
  }
  // A song: notes floating from a to b ([x, y, z]). draw(t, k): k = 0 silent … 1.
  function notes(parent, a, b, n = 4) {
    const all = Array.from({ length: n }, () => sign(parent, 'note'));
    return (t, k) => all.forEach((s, i) => {
      const f = (t * 0.17 + i / n) % 1;
      s.position.set(mix(a[0], b[0], f), mix(a[1], b[1], f) + Math.sin(f * 9 + i) * 0.12, mix(a[2], b[2], f));
      s.scale.setScalar(0.3 + f * 0.16);
      s.material.opacity = Math.sin(f * Math.PI) * 0.9 * k;
    });
  }

  // The head of the grey cat at x, y, z of parent: { head, ears, setLids }.
  const catHead = (parent, x, y, z) => {
    const fur = '#a9b2c8', dark = '#8791aa', light = '#f1f3f8';
    const head = group(parent, x, y, z);
    ball(head, fur, 0.38, 0, 0, 0, 1.12, 0.94, 0.94);
    for (const a of [-1, 0, 1]) limb(head, dark, 0.02, [a * 0.09, 0.3, 0.2], [a * 0.07, 0.2, 0.3]);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.24, 0.24, -0.02);
      e.rotation.z = -s * 0.22;
      mesh(softCone(0.16, 0.32), fur, 0, 0, 0, e).scale.z = 0.55;
      mesh(softCone(0.09, 0.21), COL.pink, 0, 0.03, 0.06, e).scale.z = 0.4;
      return e;
    });
    for (const s of [-1, 1]) {
      ball(head, light, 0.11, s * 0.08, -0.11, 0.3, 1, 0.8, 0.8);
      for (const k of [-1, 1]) limb(head, '#ffffff', 0.007, [s * 0.17, -0.1, 0.32], [s * 0.42, -0.1 + k * 0.045, 0.27]);
    }
    ball(head, COL.pink, 0.04, 0, -0.045, 0.385, 1.3, 0.85, 0.8);
    curve(head, 0, -0.13, 0.385, 0.035, true, 0.01);
    cheeks(head, 0.27, -0.07, 0.27, 0.055);
    return { head, ears, setLids: lids(head, [[-0.15, 0.06, 0.32], [0.15, 0.06, 0.32]], 0.056) };
  };

  // A grey cat, sitting, facing +z. sock = colour of the sock on one hind foot.
  const cat = (parent, x, y, z, turn = 0, size = 1, sock = null) => sitter('cat', parent, x, y, z, turn, size, (body) => {
    const fur = '#a9b2c8', dark = '#8791aa', light = '#f1f3f8';
    ball(body, fur, 0.4, 0, 0.46, 0, 0.95, 1.2, 0.92);
    ball(body, light, 0.28, 0, 0.48, 0.17, 0.85, 1.2, 0.8);
    const arms = [-1, 1].map((s) => group(body, s * 0.2, 0.64, 0.22));
    for (const s of [-1, 1]) {
      const worn = sock && s > 0;
      ball(body, worn ? sock : dark, 0.13, s * 0.26, 0.1, 0.3, 0.95, 0.8, 1.5);
      if (worn) mesh(new T.TorusGeometry(0.105, 0.035, 10, 28), '#fff6ea', s * 0.26, 0.14, 0.15, body);
      limb(arms[s < 0 ? 0 : 1], fur, 0.08, [0, 0, 0], [s * -0.04, -0.34, 0.2]);
    }
    const tail = new T.CatmullRomCurve3([[0, 0.14, -0.3], [0.4, 0.1, -0.55], [0.72, 0.26, -0.4], [0.76, 0.62, -0.32]].map((p) => new T.Vector3(...p)));
    mesh(new T.TubeGeometry(tail, 30, 0.07, 14), dark, 0, 0, 0, body);
    ball(body, dark, 0.07, 0.76, 0.62, -0.32);
    return { ...catHead(body, 0, 1.14, 0.08), arms, tap: [0.75, 0.8] };
  });

  // A wolf's head: pointed ears, a long nose and two sharp teeth; sly, but not scary.
  function wolfHead(body, fur, dark, light) {
    const head = group(body, 0, 1.17, 0.48);
    ball(head, fur, 0.36, 0, 0, 0, 1.04, 0.96, 0.95);
    for (const s of [-1, 1]) {
      ball(head, light, 0.13, s * 0.27, -0.14, 0.08, 1, 0.9, 1);
      limb(head, dark, 0.026, [s * 0.07, 0.165, 0.335], [s * 0.21, 0.23, 0.285]);
      for (const [tx, tz, r] of [[0.055, 0.565, 0.034], [0.125, 0.5, 0.026], [0.155, 0.41, 0.024]]) mesh(softCone(r, r * 3), '#ffffff', s * tx, -0.185, tz, head).rotation.x = Math.PI;
    }
    ball(head, light, 0.19, 0, -0.1, 0.36, 0.98, 0.76, 1.35);
    ball(head, fur, 0.13, 0, 0.0, 0.4, 0.8, 0.6, 1.5);
    ball(head, clay(COL.ink, { roughness: 0.3 }), 0.07, 0, -0.03, 0.615, 1.2, 0.9, 0.8);
    const ears = [-1, 1].map((s) => {
      const e = group(head, s * 0.2, 0.27, -0.02);
      e.rotation.z = s * -0.22;
      mesh(softCone(0.14, 0.36), dark, 0, 0.12, 0, e).scale.z = 0.6;
      mesh(softCone(0.08, 0.24), '#d9a9b4', 0, 0.1, 0.05, e).scale.z = 0.5;
      return e;
    });
    head.userData.open = yawner(head, -0.21, 0.5, 0.095);
    cheeks(head, 0.26, -0.03, 0.26, 0.05);
    return { head, ears, setLids: lids(head, [[-0.14, 0.09, 0.315], [0.14, 0.09, 0.315]], 0.054) };
  }

  // A cat, a dog or a wolf on four legs, facing +z; step(t, speed, how much) walks. bark 0–1 = the mouth open (dog, wolf),
  // low 0–1 = creeping close to the ground.
  function prowler(kind, parent, x, y, z, turn = 0, size = 1) {
    const isCat = kind === 'cat', isWolf = kind === 'wolf';
    const [fur, dark, light] = isCat ? ['#a9b2c8', '#8791aa', '#f1f3f8'] : isWolf ? ['#7f859b', '#565b72', '#dddfe8'] : ['#cf9560', '#8f5f3c', '#fff0dc'];
    let legs, tail, setBark = () => {}, tongue;
    const a = sitter(kind, parent, x, y, z, turn, size, (body) => {
      const b = mesh(new T.CapsuleGeometry(isCat ? 0.29 : 0.33, 0.62, 12, 28), fur, 0, 0.7, -0.08, body);
      b.rotation.x = Math.PI / 2;
      ball(body, light, 0.24, 0, 0.64, 0.24, 0.95, 1, 0.95);
      if (!isCat && !isWolf) ball(body, dark, 0.24, 0.16, 0.86, -0.3, 0.9, 0.7, 1.1);
      legs = [[-0.17, 0.27], [0.17, 0.27], [-0.17, -0.42], [0.17, -0.42]].map(([lx, lz]) => {
        const l = group(body, lx, 0.55, lz);
        limb(l, fur, 0.09, [0, 0, 0], [0, -0.4, 0]);
        ball(l, isCat ? dark : light, 0.11, 0, -0.475, 0.04, 1, 0.65, 1.3);
        return l;
      });
      tail = group(body, 0, 0.82, -0.62);
      if (isWolf) {
        const brush = group(tail, 0, -0.2, -0.24); // a bushy tail that hangs down
        brush.rotation.x = 0.85;
        ball(brush, fur, 0.15, 0, 0, 0, 0.9, 2.1, 0.9);
        ball(brush, dark, 0.12, 0, -0.24, 0, 0.9, 1.3, 0.9);
        return { ...wolfHead(body, fur, dark, light), tap: [0.95, 0.85] };
      }
      const way = (isCat ? [[0, 0, 0], [0, 0.12, -0.25], [0, 0.45, -0.32], [0, 0.75, -0.2]] : [[0, 0, 0], [0, 0.14, -0.14], [0, 0.32, -0.2], [0, 0.48, -0.16]]).map((p) => new T.Vector3(...p));
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(way), 24, isCat ? 0.065 : 0.075, 14), isCat ? dark : fur, 0, 0, 0, tail);
      ball(tail, isCat ? dark : light, isCat ? 0.065 : 0.085, way[3].x, way[3].y, way[3].z);
      if (isCat) return { ...catHead(body, 0, 1.13, 0.46), tap: [0.9, 0.8] };
      const head = group(body, 0, 1.17, 0.48);
      ball(head, fur, 0.38, 0, 0, 0, 1.05, 0.98, 0.95);
      ball(head, light, 0.12, 0, 0.17, 0.27, 0.6, 1.3, 0.7);
      ball(head, light, 0.21, 0, -0.12, 0.31, 1.1, 0.82, 1);
      ball(head, clay(COL.ink, { roughness: 0.3 }), 0.068, 0, -0.03, 0.51, 1.3, 0.9, 0.8);
      const ears = [-1, 1].map((s) => {
        const e = group(head, s * 0.33, 0.22, 0);
        e.rotation.z = s * 0.25;
        ball(e, dark, 0.15, s * 0.04, -0.2, 0, 0.55, 1.7, 0.95);
        return e;
      });
      setBark = yawner(head, -0.21, 0.42, 0.11);
      tongue = ball(head, '#f08a96', 0.055, 0, -0.25, 0.5, 1, 0.45, 1.2);
      cheeks(head, 0.27, -0.08, 0.27, 0.06);
      return { head, ears, setLids: lids(head, [[-0.15, 0.07, 0.325], [0.15, 0.07, 0.325]], 0.058), tap: [0.95, 0.85] };
    });
    a.bark = 0; a.low = 0;
    if (isWolf) setBark = a.head.userData.open;
    let walk = [0, 0, 0];
    a.step = (...how) => (walk = how);
    const live = a.update;
    a.update = (t) => {
      live(t);
      const [time, speed, k] = walk;
      legs.forEach((l, i) => { l.rotation.x = Math.sin(time * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * k; l.scale.y = 1 - a.low * 0.3; });
      a.body.position.y -= a.low * 0.16;
      tail.rotation.z = Math.sin(t * (isCat ? 1.4 : isWolf ? 2.2 : 9)) * (isCat || isWolf ? 0.25 : 0.4) * (1 - a.sleep) * (1 - a.droop);
      setBark(a.bark);
      if (tongue) tongue.visible = a.bark > 0.3;
    };
    return a;
  }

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

  // A lion facing +z. pose 'lie' (front paws stretched out: arms) or 'walk' (step()). roar 0–1 = mouth open.
  function lion(parent, pose, x, y, z, turn = 0, size = 1) {
    const fur = '#eebb62', dark = '#d99f48', mane = '#b8703a';
    let legs = [], tail, setRoar, smile;
    const a = sitter('lion', parent, x, y, z, turn, size, (body) => {
      const lie = pose === 'lie', arms = [];
      if (lie) {
        ball(body, fur, 0.56, 0, 0.42, -0.3, 1, 0.76, 1.45);
        for (const s of [-1, 1]) {
          ball(body, dark, 0.3, s * 0.44, 0.28, -0.62, 0.7, 0.9, 1.15);
          ball(body, dark, 0.14, s * 0.55, 0.11, -0.28, 1, 0.75, 1.5);
          const p = group(body, s * 0.32, 0.26, 0.3);
          limb(p, fur, 0.14, [0, 0, 0], [0, -0.1, 0.55]);
          ball(p, dark, 0.17, 0, -0.11, 0.66, 1.05, 0.78, 1.15);
          arms.push(p);
        }
      } else {
        const b = mesh(new T.CapsuleGeometry(0.38, 0.75, 12, 28), fur, 0, 0.85, -0.1, body);
        b.rotation.x = Math.PI / 2;
        legs = [[-0.22, 0.32], [0.22, 0.32], [-0.22, -0.52], [0.22, -0.52]].map(([lx, lz]) => {
          const l = group(body, lx, 0.65, lz);
          limb(l, fur, 0.12, [0, 0, 0], [0, -0.46, 0]);
          ball(l, dark, 0.145, 0, -0.55, 0.05, 1, 0.65, 1.25);
          return l;
        });
      }
      tail = group(body, 0, lie ? 0.42 : 1.0, lie ? -1.08 : -0.85);
      const way = lie ? [[0, 0, 0], [0.4, -0.2, -0.2], [0.8, -0.26, 0.1], [1.0, -0.1, 0.3]] : [[0, 0, 0], [0, 0.05, -0.3], [0, 0.35, -0.5], [0, 0.65, -0.42]];
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(way.map((p) => new T.Vector3(...p))), 28, 0.055, 12), fur, 0, 0, 0, tail);
      ball(tail, mane, 0.13, ...way[3], 0.9, 1.2, 0.9);
      const head = group(body, 0, lie ? 1.02 : 1.42, lie ? 0.4 : 0.52);
      ball(head, mane, 0.52, 0, 0, -0.14, 1.12, 1.08, 0.72);
      for (let i = 0; i < 13; i++) ball(head, mane, 0.19, Math.sin((i * TAU) / 13) * 0.5, Math.cos((i * TAU) / 13) * 0.48, -0.03);
      ball(head, fur, 0.42, 0, 0, 0.08, 1.08, 0.98, 0.92);
      const ears = [-1, 1].map((s) => {
        const e = group(head, s * 0.33, 0.35, 0.12);
        ball(e, fur, 0.13, 0, 0, 0, 1, 1, 0.55);
        ball(e, '#f7d9a8', 0.075, 0, 0, 0.05, 1, 1, 0.5);
        return e;
      });
      for (const s of [-1, 1]) ball(head, '#fff0d6', 0.15, s * 0.1, -0.13, 0.42, 1, 0.8, 0.85);
      ball(head, clay('#7a4636', { roughness: 0.4 }), 0.07, 0, -0.035, 0.53, 1.3, 0.85, 0.7);
      smile = curve(head, 0, -0.19, 0.54, 0.06, true, 0.013);
      setRoar = yawner(head, -0.25, 0.44, 0.11);
      setRoar(0);
      cheeks(head, 0.3, -0.09, 0.37, 0.065);
      return { head, ears, arms, setLids: lids(head, [[-0.17, 0.08, 0.43], [0.17, 0.08, 0.43]], 0.062), tap: lie ? [1, 0.7] : [1.05, 1] };
    });
    a.roar = 0;
    a.legs = legs; // front left, front right, back left, back right (only 'walk')
    a.step = (t, speed, k) => legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.42 * k));
    const live = a.update;
    a.update = (t) => {
      live(t);
      tail.rotation.y = Math.sin(t * 1.2) * 0.16 * (1 - a.sleep * 0.8);
      setRoar(a.roar);
      smile.visible = a.roar < 0.1;
    };
    return a;
  }

  // A big friendly ox on four legs, facing +z. dip 0–1 = head down to the water; step(t, speed, how much).
  function ox(parent, x, y, z, turn = 0, size = 1, [fur, dark, light] = ['#a9714d', '#80523a', '#fff3e2']) {
    let legs, neck, tail;
    const a = sitter('ox', parent, x, y, z, turn, size, (body) => {
      const b = mesh(new T.CapsuleGeometry(0.58, 0.85, 14, 32), fur, 0, 1.12, -0.15, body);
      b.rotation.x = Math.PI / 2;
      for (const [px, py, pz, r] of [[0.42, 1.3, -0.35, 0.27], [-0.44, 1.2, 0.02, 0.24], [-0.3, 1.45, -0.6, 0.22]]) ball(body, light, r, px, py, pz, 0.75, 1, 1.15);
      legs = [[-0.32, 0.38], [0.32, 0.38], [-0.32, -0.68], [0.32, -0.68]].map(([lx, lz]) => {
        const l = group(body, lx, 0.72, lz);
        limb(l, fur, 0.16, [0, 0, 0], [0, -0.42, 0]);
        mesh(new T.CylinderGeometry(0.165, 0.19, 0.2, 24), '#5c4038', 0, -0.62, 0, l);
        return l;
      });
      tail = group(body, 0, 1.4, -1.05);
      limb(tail, fur, 0.04, [0, 0, 0], [0, -0.6, -0.2]);
      ball(tail, dark, 0.1, 0, -0.68, -0.22, 0.8, 1.4, 0.8);
      neck = group(body, 0, 1.35, 0.55);
      limb(neck, fur, 0.32, [0, -0.05, 0], [0, 0.12, 0.5]);
      const head = group(neck, 0, 0.25, 0.75);
      ball(head, fur, 0.4, 0, 0, 0, 1, 0.95, 1);
      ball(head, light, 0.2, 0, 0.14, 0.27, 0.75, 1.3, 0.7);
      ball(head, '#f4c3b4', 0.27, 0, -0.17, 0.32, 1.15, 0.78, 0.85);
      for (const s of [-1, 1]) {
        ball(head, '#a8685e', 0.035, s * 0.11, -0.12, 0.54, 1, 1.2, 0.5);
        const horn = new T.CatmullRomCurve3([[s * 0.26, 0.27, -0.02], [s * 0.48, 0.34, 0], [s * 0.56, 0.56, 0.05]].map((p) => new T.Vector3(...p)));
        mesh(new T.TubeGeometry(horn, 16, 0.055, 12), '#f7e6c4', 0, 0, 0, head);
        ball(head, '#f7e6c4', 0.055, s * 0.56, 0.56, 0.05);
      }
      curve(head, 0, -0.22, 0.545, 0.08, true, 0.014);
      const ears = [-1, 1].map((s) => {
        const e = group(head, s * 0.36, 0.12, -0.04);
        ball(e, dark, 0.14, s * 0.12, -0.02, 0, 1.3, 0.65, 0.5);
        return e;
      });
      cheeks(head, 0.31, -0.08, 0.27, 0.065);
      return { head, ears, setLids: lids(head, [[-0.2, 0.08, 0.325], [0.2, 0.08, 0.325]], 0.062), tap: [1.2, 1.15] };
    });
    a.dip = 0;
    a.step = (t, speed, k) => legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.4 * k));
    const live = a.update;
    a.update = (t) => {
      live(t);
      neck.rotation.x = a.dip * 1.35;
      a.head.rotation.x -= a.dip * 0.35;
      tail.rotation.z = Math.sin(t * 1.6) * 0.25;
    };
    return a;
  }

  // A donkey on four legs: step, dip (neck down), bray 0–1; legs and neck can be bent by hand.
  function donkey(parent, x, y, z, turn = 0, size = 1) {
    const fur = '#a3a1b4', dark = '#5f5a70', light = '#f1ecf2';
    let legs, neck, tail, setBray;
    const a = sitter('donkey', parent, x, y, z, turn, size, (body) => {
      mesh(new T.CapsuleGeometry(0.36, 0.72, 14, 32), fur, 0, 0.98, -0.1, body).rotation.x = Math.PI / 2;
      ball(body, light, 0.33, 0, 0.9, -0.1, 0.95, 0.95, 1.6);
      legs = [[-0.19, 0.3], [0.19, 0.3], [-0.19, -0.5], [0.19, -0.5]].map(([lx, lz]) => {
        const l = group(body, lx, 0.72, lz);
        limb(l, fur, 0.095, [0, 0, 0], [0, -0.48, 0]);
        mesh(new T.CylinderGeometry(0.1, 0.12, 0.15, 24), dark, 0, -0.635, 0, l);
        return l;
      });
      tail = group(body, 0, 1.12, -0.78);
      limb(tail, fur, 0.035, [0, 0, 0], [0, -0.42, -0.14]);
      ball(tail, dark, 0.085, 0, -0.5, -0.16, 0.8, 1.5, 0.8);
      neck = group(body, 0, 1.12, 0.42);
      limb(neck, fur, 0.2, [0, -0.08, -0.04], [0, 0.45, 0.28]);
      [[0.02, -0.17], [0.18, -0.09], [0.34, 0.0], [0.5, 0.08], [0.66, 0.15]].forEach(([my, mz]) => ball(neck, dark, 0.105, 0, my, mz, 0.65, 1, 1));
      const head = group(neck, 0, 0.56, 0.4);
      ball(head, fur, 0.31, 0, 0, 0, 1, 1, 1);
      ball(head, fur, 0.23, 0, -0.08, 0.2, 1, 0.95, 1);
      ball(head, light, 0.225, 0, -0.15, 0.36, 1.05, 0.88, 1);
      ball(head, dark, 0.12, 0, 0.3, 0.06, 0.8, 1, 1.1);
      for (const s of [-1, 1]) {
        ball(head, '#8d8397', 0.03, s * 0.09, -0.08, 0.565, 1, 1.2, 0.5);
        ball(head, light, 0.095, s * 0.17, 0.08, 0.215, 0.95, 1.15, 0.6);
      }
      curve(head, 0, -0.17, 0.585, 0.08, true, 0.013);
      setBray = yawner(head, -0.24, 0.53, 0.085);
      const ears = [-1, 1].map((s) => {
        const e = group(head, s * 0.15, 0.23, -0.05);
        e.rotation.z = -s * 0.28;
        ball(e, fur, 0.13, 0, 0.27, 0, 0.62, 2.3, 0.45);
        ball(e, COL.pink, 0.08, 0, 0.26, 0.036, 0.6, 2.5, 0.4);
        return e;
      });
      cheeks(head, 0.23, -0.05, 0.24, 0.055);
      return { head, ears, setLids: lids(head, [[-0.165, 0.085, 0.275], [0.165, 0.085, 0.275]], 0.052), tap: [1.05, 1.05] };
    });
    Object.assign(a, { legs, neck, dip: 0, bray: 0 });
    a.step = (t, speed, k) => legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * k));
    const live = a.update;
    a.update = (t) => {
      live(t);
      neck.rotation.x = a.dip;
      tail.rotation.z = Math.sin(t * 2.2) * 0.35 * (1 - a.sleep);
      setBray(a.bray);
    };
    return a;
  }

  // A place in the picture as a place on somebody's body, for a.hold.
  const grip = (a, x, y, z, lean = 0) => { // lean: how far the body bends sideways (body.rotation.z)
    const p = a.root.position, r = a.root.rotation.y, s = a.root.scale.x, dx = (x - p.x) / s, h = (y - p.y) / s, dz = (z - p.z) / s;
    const side = dx * Math.cos(r) - dz * Math.sin(r);
    return [side * Math.cos(lean) + h * Math.sin(lean), h * Math.cos(lean) - side * Math.sin(lean), dx * Math.sin(r) + dz * Math.cos(r)];
  };

  // Gives a sitter two walking legs and hands that go where they are told: step(t, speed, 0–1), sit 0–1,
  // ride 0–1 (legs apart, on somebody's back), hold = [left, right], each a place on the body or null.
  function walker(a, legs, HIP, HAND) {
    const from = new T.Vector3(), to = new T.Vector3();
    a.sit = a.ride = 0;
    a.hold = null;
    let walk = [0, 0, 0];
    a.step = (...how) => (walk = how);
    const live = a.update;
    a.update = (t) => {
      a.arms.forEach((m) => (m.rotation.y = 0));
      live(t);
      a.body.position.y -= (HIP - 0.13) * a.sit;
      const [time, speed, k] = walk;
      legs.forEach((l, i) => { l.rotation.x = mix(Math.sin(time * speed + i * Math.PI) * 0.6 * k, -1.5, a.sit); l.rotation.z = (i ? 1 : -1) * a.ride; });
      a.arms.forEach((m, i) => {
        const s = i ? 1 : -1;
        if (!a.hold?.[i]) { m.rotation.x += Math.sin(time * speed + (i ? 0 : Math.PI)) * 0.5 * k * (1 - a.sit); return; }
        from.set(s * HAND[0], HAND[1], HAND[2]);
        to.set(...a.hold[i]).sub(m.position);
        m.scale.setScalar(to.length() / from.length());
        m.quaternion.setFromUnitVectors(from.normalize(), to.normalize());
      });
    };
    return a;
  }

  // A person standing on y, facing +z, about 1.8 high (children: size 0.8). sit 0–1 = down on the ground, legs in front;
  // step(t, speed, how much) walks; hold = [left, right]: where each hand is, in the body's own measure (null = free).
  function person(name, parent, x, y, z, turn = 0, size = 1, { skin = '#f6cfae', hair = '#6b4632', style = 'short', beard = null, hat = null, top = '#5a7a9a', legs: cloth = '#3a4a5a', shoes = '#5c4038', dress = false } = {}) {
    const HIP = 0.5, HAND = [0.11, -0.42, 0.12];
    const legs = [];
    let mouth; // person.cross(true) turns the smile over
    const a = sitter(name, parent, x, y, z, turn, size, (body) => {
      if (dress) {
        mesh(new T.CylinderGeometry(0.17, 0.36, 0.72, 36), top, 0, HIP + 0.18, 0, body);
        ball(body, top, 0.2, 0, HIP + 0.5, 0, 1.05, 0.6, 0.9);
        mesh(new T.TorusGeometry(0.355, 0.03, 10, 40), COL.cream, 0, HIP - 0.17, 0, body).rotation.x = Math.PI / 2;
      } else {
        mesh(new T.CapsuleGeometry(0.235, 0.24, 12, 28), top, 0, HIP + 0.27, 0, body).scale.z = 0.88;
        ball(body, cloth, 0.235, 0, HIP + 0.04, 0, 1, 0.75, 0.9);
      }
      for (const s of [-1, 1]) {
        const leg = group(body, s * 0.13, HIP, 0);
        limb(leg, dress ? skin : cloth, dress ? 0.08 : 0.105, [0, 0, 0], [0, -0.34, 0]);
        ball(leg, shoes, 0.115, 0, -0.42, 0.05, 0.95, 0.65, 1.4);
        legs.push(leg);
      }
      const arms = [-1, 1].map((s) => {
        const arm = group(body, s * 0.23, HIP + 0.48, 0.02);
        limb(arm, top, 0.08, [0, 0, 0], [s * 0.09, -0.32, 0.09]);
        ball(arm, skin, 0.088, s * HAND[0], HAND[1], HAND[2]);
        return arm;
      });
      const head = group(body, 0, HIP + 0.93, 0.02);
      ball(head, skin, 0.36, 0, 0, 0, 1.04, 0.98, 0.96);
      for (const s of [-1, 1]) ball(head, skin, 0.075, s * 0.37, -0.03, 0, 0.6, 1, 0.9);
      ball(head, '#eeb591', 0.045, 0, -0.045, 0.35);
      if (hair) {
        ball(head, hair, 0.385, 0, 0.06, -0.075, 1.04, 1, 0.98);
        for (const [hx, hy, r] of [[-0.2, 0.235, 0.12], [0.02, 0.275, 0.13], [0.21, 0.225, 0.11]]) ball(head, hair, r, hx, hy, 0.2, 1.25, 0.7, 0.8);
      }
      if (style === 'braids') for (const s of [-1, 1]) {
        [[0.37, -0.14, 0.105], [0.41, -0.28, 0.095], [0.42, -0.41, 0.085]].forEach(([hx, hy, r]) => ball(head, hair, r, s * hx, hy, 0));
        ball(head, COL.blush, 0.06, s * 0.42, -0.49, 0);
        ball(head, hair, 0.065, s * 0.42, -0.56, 0, 1, 1.3, 1);
      }
      if (beard) for (const [hx, hy, r] of [[0, -0.27, 0.17], [-0.16, -0.21, 0.13], [0.16, -0.21, 0.13], [-0.28, -0.1, 0.1], [0.28, -0.1, 0.1]]) ball(head, beard, r, hx, hy, 0.24 - Math.abs(hx) * 0.45, 1, 1, 0.75);
      if (hat) {
        mesh(new T.CylinderGeometry(0.6, 0.62, 0.05, 40), hat, 0, 0.24, -0.03, head).rotation.x = -0.12;
        ball(head, hat, 0.36, 0, 0.28, -0.05, 1, 0.75, 1);
        mesh(new T.TorusGeometry(0.352, 0.035, 10, 40), '#a8503c', 0, 0.29, -0.05, head).rotation.x = Math.PI / 2 - 0.12;
      }
      const smile = curve(head, 0, -0.11, 0.345, 0.075, true, 0.014);
      if (beard) smile.position.z = 0.385;
      mouth = smile;
      cheeks(head, 0.23, -0.1, 0.27, 0.06);
      return { head, arms, setLids: lids(head, [[-0.14, 0.035, 0.325], [0.14, 0.035, 0.325]], 0.047), tap: [0.8, HIP + 0.45] };
    });
    const happy = mouth.rotation.z, spot = mouth.position.clone();
    a.cross = (on) => { // lower down, or the nose would hide it
      mouth.rotation.z = happy + (on ? Math.PI : 0);
      mouth.position.set(spot.x, spot.y - (on ? 0.085 : 0), spot.z - (on && !beard ? 0.025 : 0));
    };
    return walker(a, legs, HIP, HAND);
  }

  // A white sheep on four legs, facing +z; step(t, speed, how much) walks. Give each its own tap name.
  function sheep(parent, name, x, y, z, turn = 0, size = 1) {
    let legs;
    const a = sitter(name, parent, x, y, z, turn, size, (body) => {
      const wool = '#fff8ee', skin = '#e9c9ae';
      ball(body, wool, 0.42, 0, 0.62, -0.05, 1, 0.92, 1.2);
      for (let i = 0; i < 20; i++) {
        const h = 1 - (2 * (i + 0.5)) / 20, w = i * 2.4, r = Math.sqrt(1 - h * h);
        ball(body, wool, 0.17, Math.cos(w) * r * 0.38, 0.62 + h * 0.34, -0.05 + Math.sin(w) * r * 0.46);
      }
      legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([s, f]) => {
        const l = group(body, s * 0.2, 0.34, -0.05 + f * 0.27);
        limb(l, skin, 0.065, [0, 0, 0], [0, -0.24, 0]);
        ball(l, '#8a6a62', 0.075, 0, -0.29, 0.015, 1, 0.6, 1.15);
        return l;
      });
      const head = group(body, 0, 0.9, 0.5);
      ball(head, skin, 0.24, 0, 0, 0, 0.98, 1, 0.95);
      ball(head, '#f6dcc6', 0.14, 0, -0.09, 0.14, 1.1, 0.8, 0.9);
      for (const [px, py, r] of [[0, 0.21, 0.13], [-0.13, 0.17, 0.11], [0.13, 0.17, 0.11]]) ball(head, wool, r, px, py, 0.02);
      ball(head, '#d98f8f', 0.03, 0, -0.045, 0.265, 1.4, 0.8, 0.7);
      curve(head, 0, -0.09, 0.262, 0.035, true, 0.009);
      const ears = [-1, 1].map((s) => {
        const e = group(head, s * 0.21, 0.06, -0.02);
        ball(e, skin, 0.09, s * 0.08, -0.03, 0, 1.3, 0.6, 0.6);
        return e;
      });
      cheeks(head, 0.16, -0.05, 0.175, 0.04);
      return { head, ears, setLids: lids(head, [[-0.1, 0.04, 0.205], [0.1, 0.04, 0.205]], 0.04), tap: [0.65, 0.65] };
    });
    a.step = (t, speed, k) => legs.forEach((l, i) => (l.rotation.x = Math.sin(t * speed + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5 * k));
    return a;
  }

  // ---------- Landscape ----------
  const R = 3.5; // island radius
  // A floating round island; height(x, z) is the shape of the grass on top.
  function island(parent, height, color = COL.grass, light = COL.grassLight) {
    const rings = 44, sides = 96;
    const pos = [], col = [], index = [];
    const low = new T.Color(color), high = new T.Color(light), c = new T.Color();
    for (let i = 0; i <= rings; i++) {
      for (let j = 0; j <= sides; j++) {
        const r = (R * i) / rings, a = (TAU * j) / sides;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        // The bumps fade out at the edge so the top meets the rim without a gap.
        pos.push(x, height(x, z) * (1 - smooth((r - R + 0.5) / 0.45)) - 0.3 * Math.pow(i / rings, 12), z);
        c.copy(low).lerp(high, clamp01(0.35 + 0.3 * Math.sin(x * 1.7 + 1) * Math.cos(z * 1.9) + height(x, z) * 0.12));
        col.push(c.r, c.g, c.b);
        if (i < rings && j < sides) {
          const n = i * (sides + 1) + j, m = n + sides + 1;
          index.push(n, n + 1, m, m, n + 1, m + 1);
        }
      }
    }
    const top = new T.BufferGeometry();
    top.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    top.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    top.setIndex(index);
    top.computeVertexNormals();
    mesh(top, clay('#ffffff', { vertexColors: true, roughness: 0.95 }), 0, 0, 0, parent);
    const lathe = (pts, mat) => mesh(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), 72), mat, 0, 0, 0, parent);
    lathe([[R - 0.55, -0.62], [R - 0.12, -0.6], [R + 0.05, -0.46], [R, -0.3]], clay(color, { side: T.DoubleSide }));
    lathe([[0, -1.75], [0.9, -1.68], [1.9, -1.35], [2.7, -0.95], [R - 0.25, -0.5]], clay(COL.soil, { side: T.DoubleSide }));
    lathe([[0, -1.8], [0.9, -1.72], [1.62, -1.48]], clay(COL.soilDark, { side: T.DoubleSide }));
  }

  function pine(parent, x, y, z, s) {
    const g = group(parent, x, y - 0.03, z);
    g.scale.setScalar(s);
    mesh(new T.CylinderGeometry(0.11, 0.15, 0.55, 16), COL.trunk, 0, 0.25, 0, g);
    [[0.72, 0.95, 0.4], [0.57, 0.85, 0.92], [0.41, 0.75, 1.4]].forEach(([r, h, at], i) => mesh(softCone(r, h), COL.leaf[i], 0, at, 0, g));
    return g;
  }
  function flower(parent, x, y, z, color) {
    const g = group(parent, x, y, z);
    limb(g, '#4c9670', 0.016, [0, 0, 0], [0, 0.2, 0]);
    for (let i = 0; i < 5; i++) ball(g, color, 0.05, Math.cos((i * TAU) / 5) * 0.062, 0.24, Math.sin((i * TAU) / 5) * 0.062, 1, 0.6, 1);
    ball(g, COL.beak, 0.042, 0, 0.26, 0);
    return g;
  }
  // One special big flower; the returned group can be tilted at the foot.
  function bloom(parent, x, y, z, size = 1) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    limb(g, '#4c9670', 0.035, [0, 0, 0], [0, 0.72, 0]);
    const leaf = ball(g, '#5fae80', 0.15, 0.14, 0.3, 0, 1.2, 0.3, 0.6);
    leaf.rotation.z = 0.6;
    const face = g.face = group(g, 0, 0.8, 0.02); // scale it to open the flower
    face.rotation.x = 0.35;
    for (let i = 0; i < 6; i++) ball(face, i % 2 ? '#f58fb0' : COL.pink, 0.14, Math.cos((i * TAU) / 6) * 0.17, Math.sin((i * TAU) / 6) * 0.17, 0, 1, 1, 0.55);
    ball(face, COL.star, 0.11, 0, 0, 0.05, 1, 1, 0.7);
    return g;
  }
  function mushroom(parent, x, y, z, s = 1) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(s);
    limb(g, COL.cream, 0.06, [0, 0, 0], [0, 0.14, 0]);
    ball(g, '#d9647a', 0.16, 0, 0.2, 0, 1, 0.68, 1);
    for (const [a, b] of [[0.3, 0.8], [2.3, 0.7], [4.2, 0.85]]) ball(g, COL.cream, 0.03, Math.cos(a) * 0.12 * b, 0.27, Math.sin(a) * 0.12 * b);
  }
  function tuft(parent, x, y, z) {
    const g = group(parent, x, y, z);
    for (const a of [-0.4, 0, 0.4]) {
      const b = mesh(softCone(0.045, 0.22), COL.grassLight, a * 0.13, -0.02, 0, g);
      b.rotation.z = -a;
    }
  }
  const stone = (parent, x, y, z, r) => ball(parent, COL.stone, r, x, y, z, 1.2, 0.65, 1);

  // Flowers, grass and stones, kept out of the way of the characters.
  function meadow(parent, height, spots) {
    const colors = ['#f3b6d0', '#c9b6f5', '#fff0dc', '#ffd47a'];
    spots.forEach(([kind, x, z, s = 1], i) => {
      const y = height(x, z);
      if (kind === 'f') flower(parent, x, y, z, colors[i % colors.length]).scale.setScalar(s);
      else if (kind === 'm') mushroom(parent, x, y, z, s);
      else if (kind === 's') stone(parent, x, y + 0.02, z, 0.16 * s);
      else if (kind === 'p') pine(parent, x, y, z, s);
      else tuft(parent, x, y, z);
    });
  }

  // ---------- Pond and oak ----------
  const POND = 0.07; // how high the water of a pond stands
  // A round pond at px, pz, half as wide as rx and rz.
  const pond = (g, px, pz, rx, rz, reeds = [3.6, 3.85, 4.1, 5.5, 5.75]) => { // reeds: where they stand, as angles
    const p = group(g, px, 0, pz);
    const edge = mesh(new T.TorusGeometry(1, 0.05, 12, 64), '#b79a6a', 0, 0.03, 0, p);
    edge.rotation.x = Math.PI / 2;
    edge.scale.set(rx, rz, 1.2);
    const top = mesh(new T.CylinderGeometry(1, 1, 0.1, 64), clay('#4f9fcf', { roughness: 0.25, emissive: '#1f5f96', emissiveIntensity: 0.35 }), 0, POND - 0.05, 0, p);
    top.scale.set(rx, 1, rz);
    top.castShadow = false;
    // Reeds and round stones at the back.
    for (const a of reeds) {
      const x = Math.cos(a) * rx * 1.08, z = Math.sin(a) * rz * 1.08, h = 0.75 + (a % 0.4);
      limb(p, '#5f9a56', 0.025, [x, 0, z], [x + 0.04, h, z]);
      limb(p, '#8a5a3c', 0.055, [x + 0.04, h, z], [x + 0.05, h + 0.2, z]);
    }
    for (const a of [2.7, 0.35, 4.7]) ball(p, COL.stone, 0.17, Math.cos(a) * rx * 1.07, 0.06, Math.sin(a) * rz * 1.07, 1.2, 0.7, 1);
    return p;
  };
  // Rings running outwards on the water around x, z. draw(t, k): k = 0 still water.
  const ripples = (g, x, z, size = 1) => {
    const all = [0, 1, 2].map(() => {
      const m = mesh(new T.TorusGeometry(1, 0.018, 8, 48), new T.MeshBasicMaterial({ color: '#e8f6ff', transparent: true }), x, POND + 0.012, z, g);
      m.rotation.x = Math.PI / 2;
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    return (t, k) => all.forEach((m, i) => {
      const a = (t * 0.32 + i / 3) % 1;
      m.scale.set((0.45 + a * 0.75) * size, (0.38 + a * 0.55) * size, 1);
      m.material.opacity = Math.sin(a * Math.PI) * 0.7 * k;
    });
  };
  // A round leafy tree with a thick trunk to lean on.
  const oak = (g, x, z, size = 1, y = 0) => {
    const o = group(g, x, y, z);
    o.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.24, 0.36, 1.9, 24), COL.trunk, 0, 0.9, 0, o);
    for (const a of [0.5, 2.1, 3.7, 5.3]) limb(o, COL.trunk, 0.09, [0, 0.18, 0], [Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5]);
    for (const [px, py, pz, r, c] of [[0, 2.45, 0, 0.95, '#5c9c4a'], [-0.72, 2.15, 0.1, 0.62, '#6bab54'], [0.74, 2.2, 0, 0.64, '#6bab54'], [0.15, 2.2, 0.55, 0.58, '#7ab95f'], [-0.1, 3.0, -0.1, 0.62, '#7ab95f']]) ball(o, c, r, px, py, pz, 1, 0.82, 1);
    return o;
  };

  // ---------- The sea ----------
  const wave = (x, z, t, high) => high * (0.05 * Math.sin(x * 1.5 - t * 1.1) + 0.035 * Math.sin(z * 2.1 + x * 0.7 - t * 0.8));
  // A floating round piece of sea. draw(t) moves the water; level(x, z, t) is how high it stands.
  function sea(g, high = 1) {
    const rings = 24, sides = 72, pos = [], normal = [], index = [];
    for (let i = 0; i <= rings; i++) {
      for (let j = 0; j <= sides; j++) {
        const r = (R * i) / rings, a = (TAU * j) / sides;
        pos.push(Math.cos(a) * r, 0, Math.sin(a) * r);
        normal.push(0, 1, 0);
        if (i < rings && j < sides) {
          const n = i * (sides + 1) + j, m = n + sides + 1;
          index.push(n, n + 1, m, m, n + 1, m + 1);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.Float32BufferAttribute(normal, 3));
    geo.setIndex(index);
    const top = mesh(geo, clay('#3a74aa', { roughness: 0.55, emissive: '#173f7a', emissiveIntensity: 0.35 }), 0, 0, 0, g);
    top.castShadow = false;
    top.frustumCulled = false; // its shape changes all the time
    const lathe = (pts, color) => mesh(new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), 72), clay(color, { side: T.DoubleSide }), 0, 0, 0, g);
    lathe([[2.9, -0.7], [R - 0.1, -0.55], [R + 0.03, -0.4], [R, -0.28]], '#356fa8');
    lathe([[0, -1.75], [0.9, -1.68], [1.9, -1.35], [2.7, -0.95], [R - 0.2, -0.5]], '#24508a');
    const p = geo.attributes.position, n = geo.attributes.normal, v = new T.Vector3();
    const level = (x, z, t) => wave(x, z, t, high) * (1 - smooth((Math.hypot(x, z) - R + 0.6) / 0.5));
    const draw = (t) => {
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), k = r / R;
        const y = level(x, z, t), rim = (3.4 * Math.pow(k, 11)) / R; // the edge bends down
        p.setY(i, y - 0.28 * Math.pow(k, 12));
        v.set((y - level(x + 0.05, z, t)) / 0.05 + (rim * x) / (r || 1), 1, (y - level(x, z + 0.05, t)) / 0.05 + (rim * z) / (r || 1)).normalize();
        n.setXYZ(i, v.x, v.y, v.z);
      }
      p.needsUpdate = n.needsUpdate = true;
    };
    return { draw, level };
  }

  // A little sailing boat, its bow to the right.
  function sailboat(g, size = 1.25) {
    const b = group(g);
    b.scale.setScalar(size);
    const wood = clay('#b9744a', { side: T.DoubleSide });
    const hull = mesh(new T.SphereGeometry(1, 40, 16, 0, TAU, Math.PI / 2, Math.PI / 2), wood, 0, 0.3, 0, b);
    hull.scale.set(1.2, 0.5, 0.6);
    const rim = mesh(new T.TorusGeometry(1, 0.055, 12, 56), '#e2a878', 0, 0.3, 0, b);
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(1.2, 0.6, 1);
    ball(b, '#94593a', 1, 0, 0.17, 0, 1.12, 0.05, 0.55);
    limb(b, '#8a6244', 0.04, [0, 0.1, -0.2], [0, 2.1, -0.2]);
    ball(b, COL.star, 0.06, 0, 2.15, -0.2);
    const cloth = new T.Shape();
    cloth.moveTo(0.06, 1.98);
    cloth.bezierCurveTo(0.55, 1.75, 0.85, 1.4, 0.95, 1.05);
    cloth.lineTo(0.06, 1.05);
    cloth.closePath();
    mesh(new T.ExtrudeGeometry(cloth, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 16 }), COL.cream, 0, 0, -0.2, b);
    return b;
  }
  // Lets the boat ride on the waves at x, z.
  const ride = (b, water, t, x, z) => {
    b.position.set(x, water.level(x, z, t) - 0.05, z);
    b.rotation.z = ((water.level(x + 0.6, z, t) - water.level(x - 0.6, z, t)) / 1.2) * 0.9 + Math.sin(t * 0.9) * 0.02;
    b.rotation.x = Math.sin(t * 0.7 + 1) * 0.03;
  };

  // A blue whale at the water line, facing +z. sing 0–1 = mouth open, look = head up, sleep 0–1, spout 0–1 = fountain, swim 0–1.
  function whale(parent, x, y, z, turn = 0, size = 1) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root);
    const blue = '#8fb9ee', light = '#f1f6fd';
    ball(body, blue, 0.8, 0, 0, 0, 1, 0.82, 1.35);
    ball(body, light, 0.72, 0, -0.14, 0.12, 1, 0.8, 1.31);
    ball(body, blue, 0.45, 0, 0.08, -0.95, 0.9, 0.75, 1.4);
    const tail = group(body, 0, 0.12, -1.35);
    ball(tail, blue, 0.24, 0, 0.06, -0.12, 0.85, 0.7, 1.7);
    for (const s of [-1, 1]) ball(tail, blue, 0.32, s * 0.3, 0.16, -0.5, 1.15, 0.24, 0.65).rotation.y = s * 0.55;
    const fins = [-1, 1].map((s) => {
      const f = group(body, s * 0.68, -0.18, 0.3);
      ball(f, blue, 0.3, s * 0.2, -0.04, -0.08, 1.1, 0.25, 0.6).rotation.y = s * 0.5;
      return f;
    });
    const setLids = lids(body, [[-0.36, 0.14, 0.93], [0.36, 0.14, 0.93]], 0.075);
    const smile = curve(body, 0, -0.03, 1.07, 0.13, true, 0.02);
    const mouth = ball(body, '#a8495c', 0.13, 0, -0.12, 1.02);
    cheeks(body, 0.5, -0.05, 0.83, 0.1);
    const drops = Array.from({ length: 12 }, () => ball(body, water(), 0.055, 0, 0, 0));
    tappable(body, 'whale', 1.05);
    const w = { root, body, sing: 0, sleep: 0, look: 0, face: 0, spout: 0, swim: 0, jump: -9, poke: (t) => (w.jump = t) };
    w.update = (t) => {
      const j = t - w.jump, k = j >= 0 && j < 1.6 ? Math.sin((j / 1.6) * Math.PI) : 0;
      const breath = Math.sin(t * mix(1.6, 1, w.sleep));
      body.position.y = breath * 0.035 + k * 0.3 * (1 - w.sleep * 0.7);
      body.rotation.set(-w.look - k * 0.15, w.face, Math.sin(t * 0.8) * 0.03);
      body.scale.setScalar(1 + breath * mix(0.006, 0.014, w.sleep));
      tail.rotation.x = -w.look * 0.6 + Math.sin(t * mix(1.4, 3.2, w.swim)) * mix(0.1, 0.3, w.swim);
      fins.forEach((f, i) => (f.rotation.z = (i ? -1 : 1) * (0.25 + Math.sin(t * 1.5) * 0.18 * (1 - w.sleep * 0.6))));
      const open = w.sing * (0.8 + Math.sin(t * 3) * 0.2);
      mouth.scale.set(Math.max(0.001, open * 1.1), Math.max(0.001, open), Math.max(0.001, open * 0.6));
      smile.visible = open < 0.12;
      const jet = Math.max(w.spout, k * (1 - w.sleep));
      drops.forEach((d, i) => {
        const a = (t * 0.75 + i / 12) % 1, way = i * 2.4;
        d.position.set(Math.cos(way) * a * 0.34, 0.62 + Math.sin(a * Math.PI * 0.86) * 0.75, 0.05 + Math.sin(way) * a * 0.34);
        d.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * jet));
      });
      setLids(Math.max(w.sleep, t % 4.7 > 4.55 ? 1 : 0));
    };
    return w;
  }

  // ---------- Helpers for the scene files (scenes3d/<story id>.js) ----------
  const flat = (x, z) => 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1);
  const mound = (h, w) => (x, z) => h * Math.pow(Math.cos(Math.min(1, Math.hypot(x, z) / w) * Math.PI / 2), 2);

  // A big old tree with a branch for Owl; the seat on the branch is at (0.75, 2.07, -0.05) of the returned group.
  function bigTree(parent, x = 0, z = 0) {
    const g = group(parent, x, 0, z);
    const bark = COL.trunk;
    mesh(new T.CylinderGeometry(0.36, 0.55, 3.3, 24), bark, 1.75, 1.6, -0.85, g);
    for (const [a, r] of [[0.4, 0.75], [2, 0.7], [3.6, 0.75], [5.2, 0.7]]) limb(g, bark, 0.13, [1.75, 0.3, -0.85], [1.75 + Math.cos(a) * r, 0, -0.85 + Math.sin(a) * r]);
    limb(g, bark, 0.15, [1.6, 1.75, -0.7], [0.35, 2.02, 0.1]);
    for (const [x, y, z, r, c] of [[1.8, 3.6, -1, 1.12, 0], [0.85, 3.5, -1.15, 0.78, 1], [2.75, 3.35, -0.85, 0.75, 1], [1.7, 3.3, -0.2, 0.72, 2], [1.9, 4.25, -1.1, 0.75, 2]]) {
      ball(g, COL.leaf[c], r, x, y, z, 1, 0.8, 1);
    }
    ball(g, COL.leaf[2], 0.16, 0.22, 2.12, 0.12, 1.3, 0.5, 1);
    return g;
  }

  // Floating "z z z" over a sleeper. Returns draw(t, k): k = 0 hidden … 1 fully asleep.
  function zzz(parent, x, y, z, size = 1) {
    const all = [0, 1, 2].map(() => {
      const s = new T.Sprite(new T.SpriteMaterial({ map: letterZ(), transparent: true, depthWrite: false }));
      parent.add(s);
      return s;
    });
    return (t, k) => all.forEach((s, i) => {
      const a = (t * 0.16 + i / 3) % 1;
      s.position.set(x + (a * 0.75 + Math.sin(a * 7) * 0.1) * size, y + a * 1.35 * size, z);
      s.scale.setScalar((0.24 + a * 0.24) * size);
      s.material.opacity = Math.sin(a * Math.PI) * 0.85 * k;
    });
  }

  // Fireflies drifting over the grass.
  function fireflies(parent, n = 9) {
    const all = Array.from({ length: n }, () => glow(parent, '#e9ff9a', 0.22, 0));
    return (t, calm) => all.forEach((d, i) => {
      const a = i * 2.4 + t * 0.12;
      d.position.set(Math.cos(a) * (1.2 + (i % 4) * 0.55), 0.6 + (i % 5) * 0.42 + Math.sin(t * 0.7 + i) * 0.2, Math.sin(a) * (1.2 + (i % 3) * 0.6));
      d.material.opacity = calm ? 0.6 : 0.35 + 0.45 * Math.sin(t * 1.4 + i * 1.9);
    });
  }

  // A log to sit on, lying along x.
  function log(parent, x, y, z, length, r = 0.24) {
    const g = group(parent, x, y, z);
    limb(g, COL.trunk, r, [-length / 2, 0, 0], [length / 2, 0, 0]);
    return g;
  }

  // ---------- Sky friends ----------
  // The round moon as a character. cold 0–1 (blue and shivering), sleep 0–1, warm 0–1 (extra glow).
  function moonKid(parent, x, y, z, size = 1) {
    const root = group(parent, x, y, z);
    root.scale.setScalar(size);
    const body = group(root);
    const skin = clay(COL.moon, { emissive: '#ffd98a', emissiveIntensity: 0.4 });
    ball(body, skin, 1, 0, 0, 0).castShadow = false;
    const spots = clay('#e9d48e', { emissive: '#d9b566', emissiveIntensity: 0.3 });
    for (const [a, b, r] of [[0.62, 0.62, 0.17], [-0.66, 0.5, 0.11], [-0.5, -0.66, 0.15], [0.68, -0.5, 0.1], [0.05, 0.86, 0.09]]) {
      const c = ball(body, spots, r, a, b, Math.sqrt(Math.max(0, 1 - a * a - b * b)), 1, 1, 0.3);
      c.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), c.position.clone().normalize());
      c.castShadow = false;
    }
    const setLids = lids(body, [[-0.3, 0.08, 0.93], [0.3, 0.08, 0.93]], 0.1);
    const smile = curve(body, 0, -0.12, 0.985, 0.13, true, 0.022);
    const frown = curve(body, 0, -0.3, 0.955, 0.1, false, 0.022);
    cheeks(body, 0.54, -0.14, 0.82, 0.13);
    const halo = glow(body, '#ffe6a8', 5, 0.35);
    halo.position.z = -0.5;
    tappable(body, 'moonKid', 1.15);
    const pale = new T.Color(COL.moon), blue = new T.Color('#b9cdf5'), tan = new T.Color('#e9d48e'), steel = new T.Color('#93a9dc');
    const m = { root, body, smile, cold: 0, sleep: 0, warm: 0, face: 0, look: 0, jump: -9, poke: (t) => (m.jump = t) };
    m.update = (t, calm) => {
      const j = t - m.jump, k = j >= 0 && j < 1.2 ? Math.sin((j / 1.2) * Math.PI) : 0;
      skin.color.copy(pale).lerp(blue, m.cold);
      spots.color.copy(tan).lerp(steel, m.cold);
      spots.emissiveIntensity = 0.3 * (1 - m.cold);
      skin.emissiveIntensity = 0.4 + m.warm * 0.12 + k * 0.25 - m.cold * 0.25;
      halo.material.opacity = 0.35 + m.warm * 0.25 + k * 0.3 - m.cold * 0.2;
      body.position.set(calm ? 0 : Math.sin(t * 34) * 0.018 * m.cold * (Math.sin(t * 1.7) > -0.3 ? 1 : 0), Math.sin(t * 0.9) * 0.05, 0);
      body.rotation.set(-m.look, m.face + Math.sin(t * 0.4) * 0.08, Math.sin(t * 0.7) * 0.04 + (k ? Math.sin(j * 9) * 0.12 * k : 0) + m.sleep * 0.1);
      body.scale.setScalar(1 + k * 0.07 + Math.sin(t * 1.4) * 0.008);
      smile.visible = m.cold < 0.5;
      frown.visible = !smile.visible;
      setLids(Math.max(m.sleep, t % 4.7 > 4.55 ? 1 : 0));
    };
    return m;
  }

  // The fluffy body of a cloud.
  function puffs(parent, material) {
    for (const [px, py, pz, r] of [[0, 0.08, 0, 0.5], [-0.5, -0.04, 0, 0.36], [0.52, -0.05, 0, 0.38], [-0.24, 0.3, -0.06, 0.34], [0.28, 0.27, -0.05, 0.31], [-0.84, -0.13, 0, 0.23], [0.87, -0.14, 0, 0.23], [0, -0.14, 0.05, 0.4]]) ball(parent, material, r, px, py, pz);
  }
  // A fluffy cloud with a face. name = its tap name, so several can share a page.
  function cloudKid(parent, name, x, y, z, size = 1) {
    const root = group(parent, x, y, z);
    root.scale.setScalar(size);
    const body = group(root);
    puffs(body, clay('#f3f1ff', { roughness: 1, emissive: '#8f8fd0', emissiveIntensity: 0.18 }));
    const setLids = lids(body, [[-0.17, 0.08, 0.475], [0.17, 0.08, 0.475]], 0.055);
    curve(body, 0, -0.02, 0.5, 0.055, true, 0.012);
    cheeks(body, 0.3, -0.03, 0.44, 0.07);
    tappable(body, name, 0.8);
    const beat = 0.7 + (Math.abs(x * 5 + y * 3) % 1) * 0.5;
    const c = { root, body, sleep: 0, face: 0, jump: -9, poke: (t) => (c.jump = t) };
    c.update = (t) => {
      const j = t - c.jump, k = j >= 0 && j < 1 ? Math.sin(j * Math.PI) : 0;
      body.position.y = Math.sin(t * beat + beat * 20) * 0.07 + k * 0.3;
      body.scale.set(1 + k * 0.14 + Math.sin(t * beat * 1.4) * 0.015, 1 - k * 0.08 + Math.sin(t * beat * 1.4 + 1) * 0.02, 1);
      body.rotation.y = c.face + Math.sin(t * beat * 0.5) * 0.12;
      setLids(Math.max(c.sleep, (t * beat) % 4 > 3.88 ? 1 : 0));
    };
    return c;
  }

  // ---------- Things and rooms ----------
  // A box with round corners; x, y, z is its middle.
  function slab(parent, color, w, h, d, x, y, z, r = 0.08) {
    const e = Math.min(r, w / 2.01, h / 2.01, d / 2.01), a = w / 2 - e, b = h / 2 - e;
    const shape = new T.Shape();
    shape.moveTo(-a, -b); shape.lineTo(a, -b); shape.lineTo(a, b); shape.lineTo(-a, b);
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, { depth: d - e * 2, bevelEnabled: true, bevelThickness: e, bevelSize: e, bevelSegments: 5, curveSegments: 4 });
    geo.translate(0, 0, e - d / 2);
    return mesh(geo, color, x, y, z, parent);
  }

  // A round room without a front: floor, rug, back wall and window. The wall is see-through from behind.
  function room(parent, { wall = '#7f78b8', floor = '#a8785a', rug = '#8f7fc4', day = false, stars = !day } = {}) {
    mesh(new T.CylinderGeometry(3.4, 3.2, 0.35, 72), floor, 0, -0.175, 0, parent);
    ball(parent, rug, 1.9, 0, 0, 0.7, 1.15, 0.018, 0.85);
    const geo = new T.CylinderGeometry(3.3, 3.3, 3.1, 64, 1, true, Math.PI * 0.56, Math.PI * 0.88);
    geo.scale(-1, 1, 1); // turns the faces to the inside
    const n = geo.attributes.normal;
    for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), n.getY(i), -n.getZ(i));
    mesh(geo, wall, 0, 1.55, 0, parent).castShadow = false;
    const win = group(parent, -1.15, 1.95, -3.0);
    win.rotation.y = 0.36;
    const pane = new T.MeshBasicMaterial({ color: day ? '#bfe6ff' : '#26336b' });
    slab(win, pane, 1.05, 1.15, 0.06, 0, 0, 0).castShadow = false;
    for (const [w, h, px, py] of [[1.25, 0.12, 0, 0.6], [1.35, 0.14, 0, -0.62], [0.12, 1.25, -0.56, 0], [0.12, 1.25, 0.56, 0], [0.07, 1.15, 0, 0], [1.05, 0.07, 0, 0]]) slab(win, '#f4e6d0', w, h, 0.14, px, py, 0.04, 0.03);
    if (stars) for (const [px, py] of [[-0.3, 0.33], [0.22, 0.2], [0.35, 0.42], [-0.2, -0.3]]) ball(win, new T.MeshBasicMaterial({ color: '#fff3c4' }), 0.03, px, py, 0.05);
  }

  // A bed with its foot to the front. Put a sitter at (0, 0.12, -0.55) of the returned group to tuck it in.
  function bed(parent, x, z, turn = 0, color = '#7c8fd1') {
    const g = group(parent, x, 0, z);
    g.rotation.y = turn;
    slab(g, '#8a6244', 1.9, 1.75, 0.16, 0, 0.87, -1.25, 0.08);
    slab(g, '#8a6244', 1.9, 0.62, 0.14, 0, 0.31, 1.15, 0.06);
    slab(g, '#fff6ea', 1.7, 0.4, 2.3, 0, 0.42, -0.05, 0.12);
    ball(g, '#ffffff', 0.62, 0, 0.95, -0.98, 1.2, 0.72, 0.36);
    slab(g, color, 1.82, 0.5, 1.5, 0, 0.52, 0.36, 0.2);
    const hump = ball(g, color, 0.72, 0, 0.62, 0.12, 1.08, 0.62, 1.15);
    slab(g, '#fff6ea', 1.7, 0.16, 0.3, 0, 0.79, -0.32, 0.07);
    return Object.assign(g, { hump });
  }

  const HONEY = { roughness: 0.22, emissive: '#c27a12', emissiveIntensity: 0.35 };
  function honeyPot(parent, x, y, z, size = 1) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    ball(g, '#c98a4b', 0.4, 0, 0.36, 0, 1, 0.92, 1);
    mesh(new T.TorusGeometry(0.29, 0.07, 12, 36), '#a86a35', 0, 0.68, 0, g).rotation.x = Math.PI / 2;
    ball(g, clay('#f6b32c', HONEY), 0.27, 0, 0.69, 0, 1, 0.35, 1);
    for (const [a, len] of [[0.25, 0.26], [0.75, 0.14], [-0.35, 0.16]]) limb(g, clay('#f6b32c', HONEY), 0.055, [Math.sin(a) * 0.33, 0.7, Math.cos(a) * 0.33], [Math.sin(a) * 0.41, 0.7 - len, Math.cos(a) * 0.41]);
    return g;
  }

  // A ball of cheese with holes.
  function cheese(parent, x, y, z, r = 0.5) {
    const g = group(parent, x, y, z);
    ball(g, clay('#ffcf4d', { emissive: '#e09a1a', emissiveIntensity: 0.3 }), r, 0, 0, 0);
    for (const [a, b, s] of [[-0.4, 0.4, 0.2], [0.35, 0.5, 0.13], [0.5, -0.1, 0.19], [-0.1, -0.05, 0.12], [-0.6, -0.25, 0.14], [0.05, -0.6, 0.18]]) {
      const c = ball(g, '#dc9a2c', r * s, a * r, b * r, Math.sqrt(1 - a * a - b * b) * r, 1, 1, 0.25);
      c.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), c.position.clone().normalize());
    }
    return g;
  }

  // A dream bubble; put things in the returned group in front of z = 0.3. from = where the small puffs start.
  // show(k): 0 hidden … 1 open.
  function thought(parent, x, y, z, size, from) {
    const g = group(parent, x, y, z);
    const skin = new T.MeshBasicMaterial({ color: '#dcd8f7' });
    const puffs = [0, 1, 2].map((i) => {
      const k = 0.12 + i * 0.2;
      return ball(parent, skin, 0.08 + i * 0.055, mix(from[0], x, k), mix(from[1], y, k), mix(from[2], z, k));
    });
    const lobes = [[0, 0, 1], [-0.75, -0.1, 0.72], [0.75, -0.1, 0.72], [-0.4, 0.42, 0.68], [0.42, 0.4, 0.7], [-0.4, -0.42, 0.66], [0.42, -0.42, 0.66]].map(([a, b, r]) => ball(g, skin, r, a, b, 0, 1, 1, 0.16));
    [...puffs, ...lobes].forEach((m) => (m.castShadow = m.receiveShadow = false));
    g.show = (t, k) => {
      puffs.forEach((p, i) => p.scale.setScalar(Math.max(0.001, smooth(k * 3 - i * 0.6) * (1 + Math.sin(t * 2 + i) * 0.06))));
      g.scale.setScalar(Math.max(0.001, smooth(k * 1.8 - 0.8)) * size);
      g.position.y = y + Math.sin(t * 0.8) * 0.05;
    };
    return g;
  }

  function heart(parent, x, y, z, size = 1) {
    const shape = new T.Shape();
    shape.moveTo(0, -0.3);
    shape.bezierCurveTo(-0.5, 0.02, -0.34, 0.42, 0, 0.18);
    shape.bezierCurveTo(0.34, 0.42, 0.5, 0.02, 0, -0.3);
    const m = mesh(new T.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 6, curveSegments: 20 }),
      clay('#ff8fa3', { emissive: '#ff5f7f', emissiveIntensity: 0.35 }), x, y, z, parent);
    m.scale.setScalar(size);
    return m;
  }

  const water = () => clay('#8fd3ff', { roughness: 0.2, emissive: '#3f8fd0', emissiveIntensity: 0.4 });
  // A tear running down from x, y, z on the head, over and over. draw(t, k): k = 0 dry.
  function tear(a, x, y, z, r = 0.045) {
    const drop = ball(a.head, water(), r, x, y, z, 0.8, 1.3, 0.7);
    return (t, k = 1) => {
      const d = (t * 0.4 + 0.5) % 1;
      drop.position.y = y - 0.02 - d * r * 4.4;
      drop.scale.setScalar(Math.max(0.001, Math.sin(d * Math.PI) * k));
    };
  }

  // Sparks flying apart from one spot. draw(k): 0 start … 1 gone; anything else is hidden.
  function burst(parent, x, y, z, reach = 0.8, color = '#ffd98a') {
    const all = Array.from({ length: 9 }, () => glow(parent, color, 0.4, 0));
    return (k) => all.forEach((b, i) => {
      const a = (i / 9) * TAU, r = 0.25 + clamp01(k * 1.15) * reach;
      b.position.set(x + Math.cos(a) * r, y + Math.sin(a) * r, z);
      b.material.opacity = k > 0 && k < 1 ? 1 - smooth(k) : 0;
    });
  }

  // Soil flying up from a hole at x, z while dig = 1.
  function digging(parent, x, z) {
    const all = Array.from({ length: 8 }, () => ball(parent, '#6b4a3a', 0.055, 0, 0, 0));
    return (t, dig) => all.forEach((b, i) => {
      const a = (t * 1.6 + i / 8) % 1, way = i * 2.4;
      b.position.set(x + Math.cos(way) * a * 0.7, 0.05 + Math.sin(a * Math.PI) * 0.55, z + Math.sin(way) * a * 0.4);
      b.scale.setScalar(Math.max(0.001, dig));
    });
  }

  // A watering can with its spout to the left; the water lands about 0.6 to the left and 0.35 behind.
  // draw(t, pour, show): pour 0–1 tilts it, show 0–1 = how big it is.
  function wateringCan(parent, x, y, z) {
    const can = group(parent, x, y, z);
    mesh(new T.CylinderGeometry(0.2, 0.23, 0.36, 24), '#7fb2d9', 0, 0, 0, can);
    limb(can, '#7fb2d9', 0.045, [-0.18, -0.06, 0], [-0.44, 0.2, 0]);
    ball(can, '#a9cde8', 0.09, -0.46, 0.22, 0, 0.6, 1, 1);
    mesh(new T.TorusGeometry(0.16, 0.03, 10, 24), '#a9cde8', 0.2, 0.03, 0, can);
    const drops = Array.from({ length: 10 }, () => {
      const d = ball(parent, clay('#9fdcff', { roughness: 0.2, emissive: '#4f9fd8', emissiveIntensity: 0.4 }), 0.035, 0, 0, 0, 1, 1.4, 1);
      d.castShadow = false;
      return d;
    });
    return (t, pour, show = 1) => {
      can.rotation.z = pour * 0.75;
      can.scale.setScalar(Math.max(0.001, show));
      can.position.y = y + Math.sin(t * 1.5) * 0.03;
      drops.forEach((d, i) => {
        const a = (t * 1.3 + i / 10) % 1;
        d.position.set(x - 0.5 - a * 0.1 + Math.sin(i * 5) * 0.05, y - 0.18 - a * a, z - a * 0.3 + Math.cos(i * 7) * 0.05);
        d.scale.setScalar(pour > 0.9 ? 1 : 0.001);
      });
    };
  }

  // A big soft leaf standing on its stem, facing +z, about 1.5 tall.
  function bigLeaf(parent, x, y, z, size = 1) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    const shape = new T.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(-0.72, 0.25, -0.62, 1.05, 0, 1.45);
    shape.bezierCurveTo(0.62, 1.05, 0.72, 0.25, 0, 0);
    mesh(new T.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 5, curveSegments: 20 }), '#6cc081', 0, 0, -0.015, g);
    limb(g, '#a4dfae', 0.022, [0, -0.18, 0.05], [0, 1.25, 0.05]);
    for (const [h, w] of [[0.3, 0.32], [0.6, 0.36], [0.88, 0.26]]) for (const s of [-1, 1]) limb(g, '#a4dfae', 0.013, [0, h, 0.052], [s * w, h + 0.2, 0.052]);
    return g;
  }

  // The sleeping world far below, for pages that happen up in the sky.
  function farWorld(parent) {
    const low = group(parent, 0, -1.35, -0.4);
    low.scale.setScalar(0.42);
    island(low, flat);
    meadow(low, flat, [['p', -2.4, -0.6, 1.1], ['p', -1.3, -1.8, 1.4], ['p', 0.5, -2.1, 1.15], ['p', 2.0, -1.2, 1.3], ['p', 2.6, 0.5, 0.9], ['p', -2.4, 1.2, 0.8], ['f', 0.4, 2.2, 1.4], ['f', 1.5, 1.7, 1.4], ['g', -0.8, 1.8]]);
    return low;
  }

  // Little waves on both sides of a hungry tummy at x, y, z. draw(t) returns how strong the grumble is.
  function grumble(parent, x, y, z) {
    const waves = [0, 1, 2, 3].map((i) => {
      const m = mesh(new T.TorusGeometry(0.3, 0.022, 8, 24, Math.PI * 0.55), new T.MeshBasicMaterial({ color: '#ffe9c0', transparent: true }), 0, 0, 0, parent);
      m.castShadow = m.receiveShadow = false;
      m.userData.side = i % 2 ? 1 : -1;
      m.rotation.z = (i % 2 ? 0 : Math.PI) - Math.PI * 0.275;
      return m;
    });
    return (t) => {
      const now = t % 3.6;
      waves.forEach((m, i) => {
        const a = clamp01((now - 0.9 - (i >> 1) * 0.4) / 1.1);
        m.position.set(x + m.userData.side * (0.55 + a * 0.4), y, z);
        m.scale.setScalar(0.8 + a * 0.7);
        m.material.opacity = Math.sin(a * Math.PI);
      });
      return now > 0.8 && now < 2.4 ? Math.sin(((now - 0.8) / 1.6) * Math.PI) : 0;
    };
  }

  // A small round house with a pointed roof; the door faces +z.
  function cottage(parent, x, z, turn = 0, size = 1) {
    const g = group(parent, x, 0, z);
    g.rotation.y = turn;
    g.scale.setScalar(size);
    mesh(new T.CylinderGeometry(0.85, 0.92, 1.25, 40), '#f3e2c4', 0, 0.6, 0, g);
    mesh(softCone(1.25, 1.25), '#c9604f', 0, 1.15, 0, g);
    slab(g, '#a86a4a', 0.24, 0.6, 0.24, 0.55, 1.95, -0.2, 0.04);
    slab(g, '#8a5a3c', 0.5, 0.82, 0.12, 0, 0.42, 0.88, 0.1);
    ball(g, COL.star, 0.04, 0.14, 0.42, 0.97);
    const light = new T.MeshBasicMaterial({ color: '#ffd98a' });
    for (const s of [-1, 1]) {
      const w = group(g, s * 0.58, 0.72, 0.68);
      w.rotation.y = s * 0.7;
      slab(w, '#fff6ea', 0.38, 0.4, 0.06, 0, 0, 0, 0.03);
      slab(w, light, 0.29, 0.31, 0.06, 0, 0, 0.02, 0.02).castShadow = false;
    }
    glow(g, '#ffc46b', 2, 0.25).position.set(0, 0.7, 1.05);
    return g;
  }

  // A red barn with a big white-edged door facing +z.
  function barn(parent, x, z, turn = 0, size = 1) {
    const g = group(parent, x, 0, z);
    g.rotation.y = turn;
    g.scale.setScalar(size);
    slab(g, '#b9493f', 2.0, 1.4, 1.5, 0, 0.7, 0, 0.05);
    const gable = new T.Shape();
    gable.moveTo(-1, 0); gable.lineTo(1, 0); gable.lineTo(0, 0.8); gable.lineTo(-1, 0);
    mesh(new T.ExtrudeGeometry(gable, { depth: 1.46, bevelEnabled: false }), '#b9493f', 0, 1.36, -0.73, g);
    for (const s of [-1, 1]) slab(g, '#6a4a52', 1.5, 0.1, 1.8, s * 0.55, 1.8, 0, 0.04).rotation.z = -s * 0.675;
    slab(g, '#fff0dc', 0.95, 1.05, 0.06, 0, 0.53, 0.75, 0.03);
    slab(g, '#8f3a34', 0.82, 0.95, 0.06, 0, 0.49, 0.78, 0.02);
    for (const s of [-1, 1]) limb(g, '#fff0dc', 0.03, [s * 0.36, 0.08, 0.82], [-s * 0.36, 0.92, 0.82]);
    slab(g, '#fff0dc', 0.42, 0.42, 0.06, 0, 1.62, 0.74, 0.03);
    slab(g, '#5a3a44', 0.3, 0.3, 0.06, 0, 1.62, 0.77, 0.02);
    return g;
  }

  // A small dark crow. fly 0–1, sing 0–1 = beak open, proud 0–1 = chest out, look / face = head turn,
  // droop 0–1 = sad. crow.hold sits at the tip of the beak: put things there to carry them.
  function crow(parent, x, y, z, turn = 0, size = 1, [dark, front, wing] = ['#454b70', '#5a6189', '#30355a']) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root);
    ball(body, dark, 0.34, 0, 0.44, 0, 0.95, 1.05, 1.1);
    ball(body, front, 0.24, 0, 0.42, 0.18, 0.9, 1.05, 0.7);
    for (const i of [-1, 0, 1]) limb(body, wing, 0.055, [i * 0.05, 0.36, -0.26], [i * 0.14, 0.24, -0.66]);
    for (const s of [-1, 1]) {
      limb(body, COL.beak, 0.026, [s * 0.12, 0.16, 0.03], [s * 0.12, 0.02, 0.05]);
      ball(body, COL.beak, 0.055, s * 0.12, 0.02, 0.09, 1, 0.5, 1.5);
    }
    const head = group(body, 0, 0.9, 0.1);
    ball(head, dark, 0.29, 0, 0, 0, 1.05, 0.96, 0.96);
    for (const i of [-1, 0, 1]) limb(head, wing, 0.03, [i * 0.03, 0.24, -0.04], [i * 0.08, 0.38, -0.1]);
    for (const s of [-1, 1]) {
      ball(head, COL.cream, 0.105, s * 0.13, 0.05, 0.2, 1, 1.1, 0.6);
      ball(head, clay(COL.blush, { transparent: true, opacity: 0.75 }), 0.05, s * 0.21, -0.07, 0.19, 1, 0.7, 0.4).castShadow = false;
    }
    const setLids = lids(head, [[-0.125, 0.05, 0.255], [0.125, 0.05, 0.255]], 0.055);
    const beak = (len) => {
      const b = group(head, 0, -0.05, 0.23);
      const m = mesh(softCone(0.075, len), COL.beak, 0, 0, 0, b);
      m.rotation.x = Math.PI / 2;
      m.scale.x = 0.9;
      return b;
    };
    const top = beak(0.3), jaw = beak(0.24);
    jaw.position.y = -0.075;
    const wings = [-1, 1].map((s) => {
      const w = group(body, s * 0.29, 0.62, -0.02);
      ball(w, wing, 0.27, s * 0.02, -0.21, -0.06, 0.35, 1.05, 0.85);
      return w;
    });
    const hold = group(head, 0, -0.1, 0.5);
    tappable(body, 'crow', 0.7, 0.6);
    const c = { root, body, head, hold, flap: -9, fly: 0, sing: 0, proud: 0, look: 0, face: 0, droop: 0, poke: (t) => (c.flap = t) };
    c.update = (t) => {
      const j = t - c.flap, on = j >= 0 && j < 1.2 ? Math.sin((j / 1.2) * Math.PI) : 0;
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * mix(0.1 + c.proud * 0.25 + on * (1.2 + Math.sin(j * 22) * 0.45), 1.5 + Math.sin(t * 13) * 0.65, c.fly)));
      body.position.y = on * 0.16;
      body.rotation.x = c.fly * 0.4 - c.proud * 0.16;
      body.scale.set(1 + c.proud * 0.07, 1 + Math.sin(t * 2) * 0.012, 1 + c.proud * 0.09);
      head.rotation.set(-c.look - c.fly * 0.3 + c.droop * 0.42, c.face + Math.sin(t * 0.6) * 0.14 * (1 - c.fly), Math.sin(t * 0.8) * 0.07);
      top.rotation.x = -c.sing * 0.4;
      jaw.rotation.x = c.sing * 0.55;
      setLids(Math.max(c.droop * 0.45, t % 4.7 > 4.55 ? 1 : 0));
    };
    return c;
  }

  const dove = (...where) => rename(crow(...where, ['#f4f2fb', '#ffffff', '#d5d6ec']), 'dove'); // needs x, y, z, turn and size

  // A tall white stork. dip 0–1 = long neck bent down with the beak pointing at the ground,
  // look / face = head turn, droop 0–1 = tired eyes.
  function stork(parent, x, y, z, turn = 0, size = 1) {
    const root = group(parent, x, y, z);
    root.rotation.y = turn;
    root.scale.setScalar(size);
    const body = group(root);
    const white = '#fbf6ee', red = '#ee7a52';
    ball(body, white, 0.37, 0, 1.1, -0.05, 0.92, 0.95, 1.3).rotation.x = -0.2;
    for (const s of [-1, 1]) {
      limb(body, red, 0.036, [s * 0.14, 0.85, 0], [s * 0.14, 0.04, 0]);
      ball(body, red, 0.045, s * 0.14, 0.45, 0);
      for (const i of [-1, 0, 1]) limb(body, red, 0.026, [s * 0.14, 0.03, 0], [s * 0.14 + i * 0.09, 0.02, 0.17 - Math.abs(i) * 0.03]);
    }
    const wings = [-1, 1].map((s) => {
      const w = group(body, s * 0.31, 1.25, 0.02);
      ball(w, white, 0.29, s * 0.02, -0.15, -0.06, 0.3, 0.85, 1.25);
      ball(w, '#3c3f58', 0.2, s * 0.025, -0.2, -0.38, 0.3, 0.7, 1.35);
      return w;
    });
    const neck = group(body, 0, 1.28, 0.28);
    const way = new T.CatmullRomCurve3([[0, -0.12, -0.12], [0, 0.12, 0.05], [0, 0.4, 0.04], [0, 0.75, 0]].map((p) => new T.Vector3(...p)));
    mesh(new T.TubeGeometry(way, 24, 0.105, 18), white, 0, 0, 0, neck);
    const head = group(neck, 0, 0.8, 0);
    ball(head, white, 0.22, 0, 0, 0, 1, 0.95, 1.05);
    const bill = mesh(softCone(0.072, 0.68), red, 0, -0.04, 0.17, head);
    bill.rotation.x = Math.PI / 2;
    cheeks(head, 0.15, -0.06, 0.13, 0.04);
    const setLids = lids(head, [[-0.12, 0.05, 0.175], [0.12, 0.05, 0.175]], 0.045);
    tappable(body, 'stork', 0.95, 1.25);
    const s = { root, body, head, flap: -9, dip: 0, look: 0, face: 0, droop: 0, poke: (t) => (s.flap = t) };
    s.update = (t) => {
      const j = t - s.flap, on = j >= 0 && j < 1.2 ? Math.sin((j / 1.2) * Math.PI) : 0;
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * (0.06 + on * (1.1 + Math.sin(j * 20) * 0.4))));
      body.position.y = on * 0.18;
      body.scale.y = 1 + Math.sin(t * 1.8) * 0.006;
      const bent = s.dip * 1.55, down = Math.min(1, s.dip * 1.2) * (Math.PI / 2), up = 1 - s.dip;
      neck.rotation.x = bent + Math.sin(t * 0.9) * 0.03 * up;
      head.rotation.set(down - bent + (s.droop * 0.3 - s.look) * up, (s.face + Math.sin(t * 0.55) * 0.18) * up, Math.sin(t * 0.7) * 0.06 * up);
      setLids(Math.max(s.droop * 0.45, t % 4.9 > 4.75 ? 1 : 0));
    };
    return s;
  }

  // Drops of sweat flying off a tired head (of a fox or a sitter); draw(t, k) with k = 0 none … 1 lots.
  function sweat(a, y, z) {
    const all = [0, 1, 2, 3].map(() => ball(a.head, water(), 0.05, 0, 0, 0, 0.8, 1.3, 0.8));
    return (t, k) => all.forEach((d, i) => {
      const n = (t * 0.6 + i / 4 + 0.1) % 1, side = i % 2 ? 1 : -1;
      d.position.set(side * (0.5 + n * 0.3), y + 0.25 - n * n * 0.5, z);
      d.scale.setScalar(Math.max(0.001, Math.sin(n * Math.PI) * k));
    });
  }

  // White streaks behind a fast runner. draw(x, z, way, on, y): way 1 = running right, -1 = left.
  function streaks(parent) {
    const skin = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 });
    const all = [0.35, 0.65, 0.95].map((y, i) => {
      const m = limb(parent, skin, 0.022, [-0.35 + i * 0.05, y, 0], [0.3, y, 0]);
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    const home = all.map((m) => m.position.clone());
    return (x, z, way, on, y = 0) => all.forEach((m, i) => {
      m.visible = on > 0.5;
      m.position.set(x - way * (0.95 + i * 0.12) + home[i].x * 0.2, home[i].y + y, z);
    });
  }

  // Gives a second animal of the same kind its own tap name.
  function rename(a, name) {
    a.root.traverse((o) => { if (o.userData.tap) o.userData.tap = name; });
    return a;
  }

  // A yawning mouth on a sitter's head; draw(k) with k = 0 closed … 1 wide.
  function yawner(head, y, z, r) {
    const m = ball(head, '#a8495c', r, 0, y, z);
    return (k) => m.scale.set(Math.max(0.001, k), Math.max(0.001, k * 1.3), Math.max(0.001, k * 0.5));
  }

  // Wraps up a scene made of characters: each moves by itself and does its thing when tapped.
  // before(t, calm) sets moods and places; after(t, calm) can adjust what the characters did.
  function play(cast, before, after) {
    const on = {};
    for (const [name, a] of Object.entries(cast)) on[name] = (t) => a.poke(t);
    return {
      on,
      update(t, calm) {
        before?.(t, calm);
        for (const a of Object.values(cast)) a.update(t, calm);
        after?.(t, calm);
      },
    };
  }

  const kit = {
    T, COL, TAU, clamp01, smooth, mix, clay, mesh, group, ball, limb, curve, softCone, glow, tappable, zzz, fireflies, log, play,
    fox, starKid, owl, bear, bunny, mouse, hedgehog, moonKid, cloudKid, slab, room, bed, honeyPot, HONEY, cheese, thought, rename, yawner, heart, water, tear, burst, digging, wateringCan, bigLeaf, puffs, farWorld, grumble, cottage, barn, crow, stork, sweat, turtle, duck, goose, frog, fireflyKid, person, sitter, walker, lids, cheeks, donkey, grip, ant, dove, catHead, prowler, cat, lion, ox, sheep, whale, sign, notes, snowfall, pond, ripples, oak, sea, sailboat, ride, streaks, island, meadow, pine, bloom, bigTree, flat, mound,
  };
  let zTexture = null;
  function letterZ() {
    if (zTexture) return zTexture;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    g.strokeStyle = COL.cream;
    g.lineWidth = 9;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(16, 16); g.lineTo(48, 16); g.lineTo(16, 48); g.lineTo(48, 48);
    g.stroke();
    zTexture = new T.CanvasTexture(c);
    zTexture.colorSpace = T.SRGBColorSpace;
    return zTexture;
  }
  const BOOKS = {}; // story id → one scene function per page, filled in by scenes3d/*.js

  // ---------- Stage: one canvas shared by all pages ----------
  let stage = null;

  // Light for each sky: air (all around), sun (from the front right, shine = how strong), how bright the stars are.
  const LIGHT = {
    night: { air: '#a9b8ff', power: 1.7, sun: '#e6e4ff', stars: 1 },
    dark: { air: '#7f8fd8', power: 0.95, sun: '#aab4f0', shine: 1.1, stars: 0.5 }, // deep in the forest
    rain: { air: '#b9c4f5', power: 1.75, sun: '#e9e6ff', stars: 0 }, // a rainy night, seen from a warm room
    dusk: { air: '#ffd0c0', power: 2, sun: '#ffd9b0', stars: 0.3 },
    day: { air: '#eaf4ff', power: 2.1, sun: '#fff3dc', stars: 0 },
    snow: { air: '#dfe9ff', power: 1.9, sun: '#fff4e4', shine: 1.7, stars: 0 }, // a grey-blue day full of snow
    gold: { air: '#ffe6b8', power: 2, sun: '#ffe9c0', stars: 0.35 },
  };
  const SKIES = {
    night: [[0, '#16204a'], [0.55, '#33407f'], [1, '#6a5c9c']],
    dark: [[0, '#0b1230'], [0.6, '#1a2452'], [1, '#33305f']],
    rain: [[0, '#1c2750'], [0.55, '#37457a'], [1, '#5c6494']],
    dusk: [[0, '#3f3f80'], [0.45, '#a4648f'], [0.78, '#f0957a'], [1, '#f7c58d']],
    day: [[0, '#6fb6ea'], [0.6, '#b5def6'], [1, '#fbeed2']],
    snow: [[0, '#7f97c4'], [0.55, '#aebfdf'], [1, '#dfe4f2']],
    gold: [[0, '#b9713f'], [0.5, '#eeb055'], [1, '#ffe3a0']],
  };
  function skyTexture(stops) {
    const c = document.createElement('canvas');
    c.width = 8; c.height = 256;
    const g = c.getContext('2d');
    const fill = g.createLinearGradient(0, 0, 0, 256);
    stops.forEach(([at, color]) => fill.addColorStop(at, color));
    g.fillStyle = fill;
    g.fillRect(0, 0, 8, 256);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function buildSky(scene) {
    const skies = Object.fromEntries(Object.entries(SKIES).map(([name, stops]) => [name, skyTexture(stops)]));

    // Stars in three sets so they do not all twinkle together. The sky stays put while the island turns.
    let seed = 11;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const twinkles = [0, 1, 2].map((n) => {
      const p = [];
      for (let i = 0; i < 34; i++) p.push((rand() - 0.5) * 30, rand() * 15 - 3.5, -14);
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      const pts = new T.Points(geo, new T.PointsMaterial({ map: softDot(), color: '#fff3d6', size: 0.3 + n * 0.14, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
      scene.add(pts);
      return pts;
    });

    const moon = group(scene, 4.7, 2.7, -8);
    const shape = new T.Shape();
    shape.absarc(0, 0, 1, 0.75, TAU - 0.75, false);
    shape.absarc(0.62, 0, Math.hypot(Math.cos(0.75) - 0.62, Math.sin(0.75)), -1.41, 1.41, true);
    const geo = new T.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 8, curveSegments: 40 });
    const m = mesh(geo, clay(COL.moon, { emissive: '#ffd98a', emissiveIntensity: 0.65 }), 0, 0, 0, moon);
    m.castShadow = m.receiveShadow = false;
    moon.rotation.z = -0.35;
    const halo = glow(moon, '#ffe6a8', 6, 0.4);
    halo.position.z = -0.3;
    tappable(moon, 'moon', 1.4);
    // The setting sun, only at dusk.
    const sunset = group(scene, -4.4, -0.6, -9);
    ball(sunset, new T.MeshBasicMaterial({ color: '#ffd9a0' }), 1.1, 0, 0, 0).castShadow = false;
    glow(sunset, '#ffb26b', 8, 0.55);
    // Sun and clouds, only by day.
    const daylight = group(scene, 0, 0, -10);
    const daySun = group(daylight, 5.6, 4.1, 0);
    ball(daySun, new T.MeshBasicMaterial({ color: '#fff0b0' }), 0.8, 0, 0, 0).castShadow = false;
    glow(daySun, '#ffe9a0', 5, 0.5).position.z = 0.2;
    for (const [x, y, s] of [[0.9, 3.9, 0.9], [-6.2, 2.4, 0.8], [7.2, 1.4, 0.7]]) {
      const c = group(daylight, x, y, 0);
      c.scale.set(s * 1.2, s, s * 0.5);
      puffs(c, clay('#ffffff', { roughness: 1, emissive: '#dcecff', emissiveIntensity: 0.45 }));
      c.traverse((o) => { o.castShadow = o.receiveShadow = false; });
    }
    return { skies, sunset, daylight, daySun, twinkles, moon, moonSkin: m.material, moonHalo: halo };
  }

  function createStage(onLost) {
    const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.toneMapping = T.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    const canvas = renderer.domElement;
    canvas.className = 'art3d';
    canvas.setAttribute('role', 'img');

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(32, 4 / 3, 0.1, 60);
    camera.position.set(0, 4.0, 13);
    camera.lookAt(0, 1.05, 0);
    const air = new T.HemisphereLight('#a9b8ff', '#4a3a6b', 1.7);
    scene.add(air);
    const sun = new T.DirectionalLight('#e6e4ff', 2.3);
    sun.position.set(4.5, 8, 5.5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5, near: 1, far: 22 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 4;
    scene.add(sun);
    const rim = new T.DirectionalLight('#ff9fc4', 0.8);
    rim.position.set(-5, 3, -5);
    scene.add(rim);

    const s = {
      renderer, canvas, scene, camera, sky: buildSky(scene), air, sun, world: group(scene), page: null, key: '',
      time: 0, last: 0, frame: 0, turn: 0, speed: 0, drag: null, moonTap: -9, width: 0, moveUntil: 0,
    };
    // Scrolled off the screen: no drawing either.
    s.seen = true;
    s.sight = new IntersectionObserver((all) => {
      s.seen = all[all.length - 1].isIntersecting;
      if (s.seen && s.page && canvas.clientWidth) start(s);
    });
    // Drawing stops while the picture is hidden (shelf, practice sheet); carry on once it has a size again.
    s.resize = new ResizeObserver(() => { if (canvas.clientWidth && s.page) start(s); });
    s.resize.observe(canvas);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); halt(s); s.resize.disconnect(); s.sight.disconnect(); onLost(); });
    canvas.addEventListener('pointerdown', (e) => {
      if (s.drag) return;
      s.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, moved: false };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      const d = s.drag;
      if (!d || d.id !== e.pointerId) return;
      if (Math.hypot(e.clientX - d.x0, e.clientY - d.y) > 8) d.moved = true;
      if (!d.moved) return;
      const step = ((e.clientX - d.x) / canvas.clientWidth) * 4;
      s.turn += step;
      s.speed = step * 40;
      d.x = e.clientX;
    });
    const end = (e) => {
      const d = s.drag;
      if (!d || d.id !== e.pointerId) return;
      s.drag = null;
      if (e.type === 'pointerup' && !d.moved) tap(s, e);
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    return s;
  }

  // A scene may ask for another sky ({ sky: 'dusk' }), let the moon come up ({ moonRise: true })
  // or hide it ({ noMoon: true }) because the moon is a character on the page; noSun: the same by day.
  function setSky(s, name = 'night', noMoon = false, noSun = false) {
    const light = LIGHT[name];
    s.scene.background = s.sky.skies[name];
    s.sky.sunset.visible = name === 'dusk';
    s.sky.daylight.visible = name === 'day';
    s.sky.daySun.visible = !noSun;
    s.sky.moon.visible = name === 'night' && !noMoon;
    s.air.color.set(light.air);
    s.air.intensity = light.power;
    s.sun.color.set(light.sun);
    s.sun.intensity = light.shine ?? 2.3;
  }

  function tap(s, e) {
    const box = s.canvas.getBoundingClientRect();
    const at = new T.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
    const ray = new T.Raycaster();
    ray.setFromCamera(at, s.camera);
    const hit = ray.intersectObjects(s.sky.moon.visible ? [s.world, s.sky.moon] : [s.world], true).find((h) => h.object.userData.tap);
    if (!hit) return;
    s.canvas.dispatchEvent(new CustomEvent('tap3d', { detail: hit.object.userData.tap, bubbles: true }));
    s.moveUntil = s.time + 10; // with reduced motion, only a tap makes things move
    if (hit.object.userData.tap === 'moon') s.moonTap = s.time;
    else s.page.on[hit.object.userData.tap]?.(s.time);
  }

  // Frees the graphics memory of the page being left. The two shared textures are kept.
  function clearWorld(s) {
    s.world.traverse((o) => {
      if (!o.isSprite) o.geometry?.dispose();
      o.material?.dispose();
      if (o.isLight) o.dispose();
    });
    s.world.clear();
  }

  function draw(s, now) {
    s.frame = 0;
    // Left the page, went back to the shelf or switched to 平面: stop until show() is called again.
    if (!s.seen || !s.canvas.isConnected || !s.canvas.clientWidth) return;
    const w = s.canvas.clientWidth, h = s.canvas.clientHeight || Math.round(w * 0.75);
    if (w !== s.width || h !== s.height) {
      s.width = w;
      s.height = h;
      // A page may choose its own camera for the shape of its picture (the shelf is wide, or tall on a phone).
      s.view = { y: 4, z: 13, look: 1.05, moon: [4.7, 2.7], ...s.page.view?.(w / h) };
      s.camera.aspect = w / h;
      s.camera.position.set(0, s.view.y, s.view.z);
      s.camera.lookAt(0, s.view.look, 0);
      s.camera.updateProjectionMatrix();
      s.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      s.renderer.setSize(w, h, false);
    }
    // Covered by the warm-up or The End card: keep the last picture and save the battery.
    if (s.time > 1 && document.querySelector('#warm:not([hidden]), #the-end:not([hidden])')) {
      s.last = now;
      s.frame = requestAnimationFrame((n) => draw(s, n));
      return;
    }
    const night = document.documentElement.classList.contains('night');
    const still = !!calmMotion?.matches;
    const calm = night || still;
    const dt = Math.min(0.05, (now - s.last) / 1000);
    s.last = now;
    if (!still || s.time < s.moveUntil) s.time += dt * (night ? 0.65 : 1);
    const t = s.time;
    if (!s.drag) {
      s.turn += s.speed * dt;
      s.speed *= Math.exp(-dt * 3.5);
    }
    s.world.rotation.y = s.turn + (still ? 0 : Math.sin(t * 0.3) * 0.07);
    const rise = still ? 1 : 1 - Math.pow(1 - clamp01(t / 0.9), 3);
    s.world.position.y = -0.35 - (1 - rise) * 0.7;
    s.world.scale.setScalar(mix(0.9, 1, rise));
    s.page.update(t, calm);
    s.sky.twinkles.forEach((p, i) => (p.material.opacity = (calm ? 0.7 : 0.72 + Math.sin(t * 1.3 + i * 2.1) * 0.28) * LIGHT[s.page.sky || 'night'].stars));
    s.sky.moon.position.x = s.view.moon[0];
    s.sky.moon.position.y = s.view.moon[1] - (s.page.moonRise ? (1 - smooth(t / 6)) * 5 : 0);
    const j = t - s.moonTap;
    const shine = j >= 0 && j < 2.2 ? Math.sin((j / 2.2) * Math.PI) : 0;
    s.sky.moonSkin.emissiveIntensity = 0.65 + shine * 0.6;
    s.sky.moonHalo.material.opacity = 0.4 + shine * 0.5;
    s.sky.moon.scale.setScalar(0.85 * (1 + shine * 0.12));
    s.renderer.render(s.scene, s.camera);
    s.frame = requestAnimationFrame((n) => draw(s, n));
  }

  function start(s) {
    if (s.frame) return;
    s.last = performance.now();
    s.frame = requestAnimationFrame((n) => draw(s, n));
  }

  function halt(s) {
    cancelAnimationFrame(s.frame);
    s.frame = 0;
  }

  /**
   * Puts the 3D picture of a page into box. Throws when the device cannot do WebGL.
   * onLost is called if the device drops the picture later on (graphics memory taken away).
   */
  let lost = null; // the onLost of whoever shows the picture now: the shelf and the reader share the stage
  function show(box, storyId, page, label, onLost, options) {
    lost = onLost;
    stage ||= createStage(() => { stage = null; lost(); });
    const s = stage;
    const key = `${storyId}/${page}`;
    const kept = s.key === key && s.canvas.isConnected && s.frame;
    if (!kept) {
      halt(s);
      clearWorld(s);
      s.page = BOOKS[storyId][page](s.world, options);
      s.width = 0; // the next drawing sets up the camera
      s.key = key;
      setSky(s, s.page.sky, s.page.noMoon, s.page.noSun);
      s.turn = s.speed = s.moveUntil = 0;
      // Reduced motion shows the end of the page's little scene (star landed, hill climbed) as a still.
      s.time = calmMotion?.matches ? 20 : 0;
      s.moonTap = -9;
      s.drag = null;
    }
    s.canvas.setAttribute('aria-label', label);
    if (s.canvas.parentNode !== box || box.childNodes.length > 1) box.replaceChildren(s.canvas);
    s.seen = true;
    s.sight.unobserve(s.canvas); // watching anew reports at once whether it is on the screen
    s.sight.observe(s.canvas);
    start(s);
  }

  return { show, add: (id, make) => (BOOKS[id] = make(kit)), has: (id) => id in BOOKS, pages: (id) => BOOKS[id] };
})();
