// 3D version of the story pictures (立體模式). Loaded by app.js only after 立體 is switched on,
// right after vendor/three-lite.js. Every model is built from code; there are no model files.
const Art3D = (() => {
  const T = THREE;
  const COL = {
    fox: '#f08a3c', foxDark: '#b9561f', cream: '#fff0dc', ink: '#2a1e1a', blush: '#ff8f8f',
    owl: '#8f6b4d', owlDark: '#694a35', owlLight: '#e0c19b', beak: '#f2b33d',
    star: '#ffd24a', moon: '#ffeeb0',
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
  function softCone(r, h) {
    const pts = [new T.Vector2(0, 0), new T.Vector2(r * 0.86, 0), new T.Vector2(r, h * 0.07)];
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * (Math.PI / 2);
      pts.push(new T.Vector2(r * 0.2 * Math.cos(a), h * 0.86 + h * 0.14 * Math.sin(a)));
    }
    return new T.LatheGeometry(pts, 32);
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
      else eye(head, s * 0.2, 0.06, 0.445, 0.068).name = s < 0 ? 'eyeL' : 'eyeR';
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
    f.blinks = ['eyeL', 'eyeR'].map((n) => f.head.getObjectByName(n)).filter(Boolean);
    f.ears = ['earL', 'earR'].map((n) => f.head.getObjectByName(n));
    f.earRest = f.ears.map((e) => e.rotation.z);
    tappable(body, 'fox', 0.95, pose === 'sleep' ? 0.45 : 0.85);
    f.look = 0; // head tilt up, in radians
    f.update = (t) => {
      const breath = Math.sin(t * (pose === 'sleep' ? 1.3 : 2));
      const j = t - f.jump;
      const hop = pose === 'sleep' ? 0 : j >= 0 && j < 0.9 ? Math.abs(Math.sin((j / 0.45) * Math.PI)) * (j < 0.45 ? 0.6 : 0.22) : 0;
      body.position.y = hop;
      body.scale.set(1 + breath * 0.008, 1 + breath * (pose === 'sleep' ? 0.03 : 0.013), 1 + breath * 0.008);
      f.tail.rotation.y = Math.sin(t * 1.5) * (pose === 'sleep' ? 0.03 : 0.16);
      f.head.rotation.x = f.rest.x - f.look + Math.sin(t * 0.9) * 0.025;
      f.head.rotation.z = f.rest.z + (pose === 'sleep' ? 0 : Math.sin(t * 0.6) * 0.06);
      const twitch = Math.max(0, Math.sin(t * 0.8 + 1) - 0.94) * 3 * Math.sin(t * 26) + (j >= 0 && j < 0.7 ? Math.sin(j * 30) * 0.18 : 0);
      f.ears.forEach((e, i) => (e.rotation.z = f.earRest[i] + (i ? twitch : -twitch * 0.6)));
      const shut = t % 4.3 > 4.15 ? 0.12 : 1;
      f.blinks.forEach((e) => (e.scale.y = shut));
    };
    return f;
  }

  function starKid(parent, x, y, z, size = 1, mood = 'happy') {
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
      else eye(body, s * 0.13, 0.05, 0.185, 0.045);
      ball(body, '#ff9f7a', 0.05, s * 0.22, -0.05, 0.175, 1, 0.7, 0.3).castShadow = false;
    }
    curve(body, 0, mood === 'sad' ? -0.12 : -0.05, 0.19, 0.05, mood !== 'sad', 0.013);
    if (mood === 'sad') ball(body, clay('#8fd3ff', { roughness: 0.2, emissive: '#3f8fd0', emissiveIntensity: 0.4 }), 0.035, -0.14, -0.05, 0.2, 0.8, 1.3, 0.6).name = 'tear';
    const halo = glow(body, '#ffc861', 2.7, 0.55);
    halo.position.z = -0.15;
    const light = new T.PointLight('#ffc46b', 7, 7, 1.7);
    light.position.set(0, 0, 0); // inside the star: lights the ground and friends, not its own face
    body.add(light);
    tappable(body, 'star', 0.75);
    const s = { root, body, light, halo, tear: body.getObjectByName('tear'), spin: -9, bright: 1, bob: 0.08 };
    s.update = (t, calm) => {
      const j = t - s.spin;
      const k = j >= 0 && j < 1.1 ? smooth(j / 1.1) : 0;
      body.rotation.y = k * TAU;
      body.rotation.z = Math.sin(t * 1.1) * 0.08;
      body.position.y = Math.sin(t * 1.6) * s.bob + Math.sin(k * Math.PI) * 0.35;
      const pulse = (calm ? 1 : 1 + Math.sin(t * 2.1) * 0.12) * s.bright * (1 + Math.sin(k * Math.PI) * 0.8);
      light.intensity = 7 * pulse;
      halo.material.opacity = Math.min(1, 0.5 * pulse);
      if (s.tear) {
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
      eye(head, s * 0.16, 0.02, 0.405, 0.085);
      // Little round glasses: the wise friend.
      mesh(new T.TorusGeometry(0.165, 0.016, 10, 32), COL.beak, s * 0.17, 0.02, 0.41, head);
      ball(body, COL.beak, 0.07, s * 0.14, 0.02, 0.24, 1, 0.6, 1.3);
    }
    const beak = mesh(softCone(0.065, 0.16), COL.beak, 0, -0.06, 0.42, head);
    beak.rotation.x = 2.7;
    const wings = [-1, 1].map((s) => {
      const w = group(body, s * 0.4, 0.75, 0);
      ball(w, COL.owlDark, 0.3, s * 0.03, -0.27, 0, 0.4, 1.15, 0.8);
      return w;
    });
    tappable(body, 'owl', 0.85, 0.6);
    const o = { root, flap: -9 };
    o.update = (t) => {
      const j = t - o.flap;
      const on = j >= 0 && j < 1.2 ? Math.sin((j / 1.2) * Math.PI) : 0;
      wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * (0.12 + on * (1.2 + Math.sin(j * 22) * 0.45))));
      body.position.y = on * 0.18;
      body.scale.y = 1 + Math.sin(t * 1.7) * 0.012;
      head.rotation.y = Math.sin(t * 0.5) * 0.4;
      head.rotation.z = Math.sin(t * 0.37) * 0.14;
    };
    return o;
  }

  // ---------- Landscape ----------
  const R = 3.5; // island radius
  // A floating round island; height(x, z) is the shape of the grass on top.
  function island(parent, height, color = COL.grass) {
    const rings = 44, sides = 96;
    const pos = [], col = [], index = [];
    const low = new T.Color(color), high = new T.Color(COL.grassLight), c = new T.Color();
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

  // ---------- The seven pages of Luna and the Lost Star ----------
  // Each returns { update(t, calm), on: { name: tap action } }; t = seconds since the page opened.
  const flat = (x, z) => 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1);
  const mound = (h, w) => (x, z) => h * Math.pow(Math.cos(Math.min(1, Math.hypot(x, z) / w) * Math.PI / 2), 2);
  const luna = [
    // 1 Luna counts the stars at the edge of the forest
    (g) => {
      island(g, flat);
      meadow(g, flat, [
        ['p', -2.35, -0.7, 1.15], ['p', -1.45, -1.8, 1.4], ['p', -0.2, -2.5, 1.1], ['p', 1.1, -2.2, 1.3], ['p', 2.3, -1.2, 1.0], ['p', -2.7, 0.65, 0.75],
        ['m', -1.6, 1.4], ['m', -1.3, 1.65, 0.7], ['f', 1.7, 1.3], ['f', 2.1, 0.8], ['f', 1.3, 2.1], ['g', 0.9, 1.6], ['g', -0.7, 2.3], ['g', 2.6, 0.2], ['s', 2.35, 1.5], ['s', -2.2, 1.5, 0.8],
      ]);
      const f = fox(g, 'sit', 0.1, 0, 0.5, 0.35, 1.25);
      return {
        update: (t) => { f.look = 0.32 + Math.sin(t * 0.5) * 0.1; f.update(t); f.head.rotation.y = Math.sin(t * 0.35) * 0.35; },
        on: { fox: (t) => (f.jump = t) },
      };
    },
    // 2 The star falls into the meadow
    (g) => {
      island(g, flat);
      meadow(g, flat, [
        ['p', -2.5, -1.1, 1.0], ['p', -1.7, -2.1, 1.2], ['p', 2.3, -1.7, 0.95],
        ['f', 0.5, 1.7], ['f', 2.1, 1.5], ['f', 2.6, 0.5], ['f', 1.9, -0.7], ['f', 0.6, -0.9], ['f', -0.4, 2.2], ['f', -0.6, -1.6], ['f', 1.3, 2.2],
        ['g', 0.2, 0.9], ['g', 2.3, 1.0], ['g', 1.2, -1.4], ['g', -1.6, 1.7], ['s', -2.4, 1.0], ['m', 0.4, -2.3],
      ]);
      const f = fox(g, 'sit', -1.35, 0, 0.35, 0.85, 1.1);
      const s = starKid(g, 1.35, 0.62, 0.55, 0.95, 'sleepy');
      const trail = Array.from({ length: 14 }, () => glow(g, '#ffd27a', 0.5, 0));
      const at = (k) => [mix(-2.2, 1.35, k), mix(4.9, 0.62, Math.pow(k, 1.35)), mix(-2.6, 0.55, k)];
      let start = 0.5;
      return {
        update: (t, calm) => {
          const k = clamp01((t - start) / 2.2);
          const land = t - start - 2.2;
          s.root.position.set(...at(k));
          if (land > 0 && land < 1) s.root.position.y += Math.abs(Math.sin(land * TAU)) * 0.4 * (1 - land);
          s.bob = k < 1 ? 0 : 0.03;
          s.update(t, calm);
          if (k < 1) s.body.rotation.z = -k * TAU * 1.5;
          trail.forEach((d, i) => {
            d.position.set(...at(clamp01(k - (i + 1) * 0.045)));
            d.material.opacity = k > 0 ? 0.65 * (1 - i / 14) * (1 - smooth(land / 0.8)) : 0;
            d.scale.setScalar(0.75 * (1 - i / 18));
          });
          f.look = mix(0.5, -0.08, smooth(k));
          f.update(t);
        },
        on: { fox: (t) => (f.jump = t), star: (t) => { if (t - start > 3.2) start = t; } },
      };
    },
    // 3 "I am lost," said the little star
    (g) => {
      island(g, flat);
      meadow(g, flat, [
        ['p', -2.4, -1.4, 0.9], ['p', 2.5, -1.3, 1.05], ['p', 1.6, -2.3, 0.8],
        ['f', -0.2, 1.9], ['f', 0.4, 2.3], ['f', 2.3, 1.2], ['f', 2.6, 0.4], ['f', -2.5, 0.9], ['f', -0.3, -1.4], ['f', -1.2, -2.2], ['m', 2.0, 1.8, 0.9],
        ['g', 0.1, 1.2], ['g', -1.9, 1.7], ['g', 1.3, -1.0], ['g', -0.9, 2.6], ['s', -1.4, 2.3, 0.9],
      ]);
      const f = fox(g, 'sit', -0.95, 0, 0.3, 0.75, 1.3);
      const s = starKid(g, 1.25, 0.95, 0.65, 1.25, 'sad');
      s.root.rotation.y = -0.4;
      let cheer = -9;
      return {
        update: (t, calm) => {
          s.update(t, calm);
          const j = t - cheer;
          if (j < 0 || j > 1.1) s.body.rotation.z += 0.1;
          f.look = -0.05;
          f.update(t);
          f.head.rotation.z += 0.12;
        },
        on: { fox: (t) => (f.jump = t), star: (t) => (cheer = s.spin = t) },
      };
    },
    // 4 Owl on the branch: "Climb the tallest hill"
    (g) => {
      island(g, flat);
      const bark = COL.trunk;
      mesh(new T.CylinderGeometry(0.36, 0.55, 3.3, 24), bark, 1.75, 1.6, -0.85, g);
      for (const [a, r] of [[0.4, 0.75], [2, 0.7], [3.6, 0.75], [5.2, 0.7]]) limb(g, bark, 0.13, [1.75, 0.3, -0.85], [1.75 + Math.cos(a) * r, 0, -0.85 + Math.sin(a) * r]);
      limb(g, bark, 0.15, [1.6, 1.75, -0.7], [0.35, 2.02, 0.1]);
      for (const [x, y, z, r, c] of [[1.8, 3.6, -1, 1.12, 0], [0.85, 3.5, -1.15, 0.78, 1], [2.75, 3.35, -0.85, 0.75, 1], [1.7, 3.3, -0.2, 0.72, 2], [1.9, 4.25, -1.1, 0.75, 2]]) {
        ball(g, COL.leaf[c], r, x, y, z, 1, 0.8, 1);
      }
      ball(g, COL.leaf[2], 0.16, 0.22, 2.12, 0.12, 1.3, 0.5, 1);
      meadow(g, flat, [
        ['p', -2.5, -1.3, 1.0], ['p', -1.4, -2.3, 1.2], ['m', 2.5, 0.4, 1.1], ['m', 2.75, 0.05, 0.8], ['f', -2.6, 0.7], ['f', 1.8, 1.6], ['f', 0.9, 2.3],
        ['g', 1.3, 1.2], ['g', -0.5, 2.3], ['g', -2.0, 1.7], ['s', 2.2, 1.4],
      ]);
      const o = owl(g, 0.75, 2.07, -0.05, -0.35, 0.95);
      const f = fox(g, 'sit', -1.25, 0, 0.75, 0.75, 1.15);
      const s = starKid(g, 0.1, 0.75, 1.35, 0.72);
      return {
        update: (t, calm) => { o.update(t); s.update(t, calm); f.look = 0.3; f.update(t); },
        on: { fox: (t) => (f.jump = t), star: (t) => (s.spin = t), owl: (t) => (o.flap = t) },
      };
    },
    // 5 Up the hill, step by step
    (g) => {
      const h = mound(2.1, 3.3);
      island(g, h);
      // The path winds from the front left round to the right and up to the top.
      const spot = (k) => {
        const a = mix(2.5, 0.35, k), r = mix(2.75, 0.55, k);
        return [Math.cos(a) * r, Math.sin(a) * r];
      };
      for (let i = 0; i <= 15; i++) {
        const [x, z] = spot(i / 15);
        const p = mesh(new T.SphereGeometry(0.17, 20, 12), COL.path, x, h(x, z) + 0.01, z, g);
        p.scale.set(1.25, 0.3, 1);
      }
      meadow(g, h, [
        ['p', -2.6, -1.0, 0.8], ['p', -1.8, -2.1, 0.95], ['p', 2.5, -1.4, 0.85], ['p', 2.9, 0.5, 0.65], ['p', 0.4, -2.9, 0.8],
        ['f', 1.9, 1.7], ['f', 1.3, 2.3], ['f', -1.7, 0.5], ['f', -1.0, 0.2], ['g', 0.4, 2.8], ['g', 2.2, 1.0], ['g', -2.3, 0.4], ['s', 0.9, 2.8], ['m', 1.75, 2.35, 0.8],
      ]);
      const f = fox(g, 'walk', 0, 0, 0, 0, 0.92);
      const s = starKid(g, 0, 0, 0, 0.62);
      const WALK = 17;
      return {
        update: (t, calm) => {
          const k = 0.08 + 0.86 * clamp01(t / WALK);
          const [x, z] = spot(k), [nx, nz] = spot(k + 0.03);
          const y = h(x, z), run = Math.hypot(nx - x, nz - z);
          const moving = t < WALK ? 1 : 0;
          f.root.position.set(x, y, z);
          f.root.rotation.order = 'YXZ';
          f.root.rotation.y = mix(Math.atan2(nx - x, nz - z), 0.3, smooth((t - WALK) / 1.2));
          f.root.rotation.x = -Math.atan2(h(nx, nz) - y, run) * 0.75 * (1 - smooth((t - WALK) / 1.2));
          f.update(t);
          if (moving) f.body.position.y += Math.abs(Math.sin(t * 4.2)) * 0.05;
          f.legs.forEach((leg, i) => (leg.rotation.x = moving * Math.sin(t * 4.2 + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5));
          const [sx, sz] = spot(Math.min(1.12, k + 0.24));
          s.root.position.set(sx, h(sx, sz) + 1.15, sz);
          s.update(t, calm);
        },
        on: { fox: (t) => (f.jump = t), star: (t) => (s.spin = t) },
      };
    },
    // 6 Back up to the sky
    (g) => {
      const h = mound(1.0, 2.9);
      island(g, h);
      meadow(g, h, [
        ['p', -2.7, -0.9, 0.75], ['p', -2.0, -2.0, 0.9], ['p', 2.4, -1.6, 0.85], ['f', -1.5, 1.6], ['f', 1.6, 1.5], ['f', 2.3, 0.6], ['f', -2.4, 0.8],
        ['g', 0.6, 2.2], ['g', -0.7, 2.0], ['g', 1.4, 0.7], ['s', -0.2, 2.8], ['m', 2.5, 1.4, 0.8],
      ]);
      const f = fox(g, 'lift', 0, 0.96, 0.1, 0.15, 1.05);
      const s = starKid(g, 0, 0, 0, 0.8);
      const dust = Array.from({ length: 16 }, () => glow(g, '#ffe09a', 0.2, 0));
      let start = 2;
      return {
        update: (t, calm) => {
          const k = smooth((t - start) / 7);
          const sway = Math.sin(k * 7) * 0.4 * (1 - k);
          const x = mix(0.05, -0.5, k) + sway, y = mix(3.72, 4.6, k), z = mix(0.45, -1.8, k);
          s.root.position.set(x, y, z);
          s.root.scale.setScalar(mix(0.8, 0.62, k));
          s.bright = 1 + k * 0.6;
          s.update(t, calm);
          dust.forEach((d, i) => {
            const a = (t * 0.35 + i / 16) % 1;
            d.position.set(x + Math.sin(i * 2.4) * 0.35 * (1 + a), y - 0.2 - a * 1.5, z + Math.cos(i * 2.4) * 0.3);
            d.material.opacity = k > 0.01 && k < 0.99 ? (1 - a) * 0.8 : 0;
          });
          f.look = 0.38;
          f.update(t);
          f.arms.forEach((arm, i) => (arm.rotation.z = (i ? 1 : -1) * Math.sin(t * 3) * 0.1 * k));
        },
        on: { fox: (t) => (f.jump = t), star: (t) => { if (t - start > 8) start = t + 0.4; else s.spin = t; } },
      };
    },
    // 7 Good night, Luna
    (g) => {
      island(g, flat);
      meadow(g, flat, [
        ['p', -2.4, -1.2, 1.1], ['p', -1.3, -2.2, 1.3], ['p', 1.5, -2.1, 1.15], ['p', 2.5, -0.9, 0.9],
        ['f', -2.2, 1.0], ['f', -1.7, 1.8], ['f', 2.1, 1.3], ['f', 1.5, 2.1], ['f', 2.6, 0.5], ['g', 0.3, 2.4], ['g', -2.7, 0.3], ['g', 1.9, 0.6], ['m', -1.9, -0.2, 1.1], ['s', 0.9, 2.6],
      ]);
      const bed = ball(g, '#4f9a78', 1.35, 0.1, 0.02, 0.55, 1.1, 0.1, 0.9);
      bed.castShadow = false;
      const f = fox(g, 'sleep', 0, 0.1, 0.5, 0.1, 1.4);
      const s = starKid(g, -0.5, 4.2, -1.2, 0.72);
      s.bright = 1.5;
      const zs = [0, 1, 2].map(() => {
        const z = new T.Sprite(new T.SpriteMaterial({ map: letterZ(), transparent: true, depthWrite: false }));
        g.add(z);
        return z;
      });
      let dream = -9;
      return {
        update: (t, calm) => {
          f.update(t);
          s.update(t, calm);
          const j = t - dream;
          f.body.rotation.z = j >= 0 && j < 1.4 ? Math.sin(j * 9) * 0.03 * (1.4 - j) : 0;
          zs.forEach((z, i) => {
            const a = (t * 0.16 + i / 3) % 1;
            z.position.set(1.1 + a * 0.75 + Math.sin(a * 7) * 0.1, 1.45 + a * 1.35, 0.8);
            z.scale.setScalar(0.24 + a * 0.24);
            z.material.opacity = Math.sin(a * Math.PI) * 0.85;
          });
        },
        on: { fox: (t) => (dream = f.jump = t), star: (t) => (s.spin = t) },
      };
    },
  ];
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
  const BOOKS = { 'luna-lost-star': luna };

  // ---------- Stage: one canvas shared by all pages ----------
  let stage = null;

  function buildSky(scene) {
    const c = document.createElement('canvas');
    c.width = 8; c.height = 256;
    const g = c.getContext('2d');
    const fill = g.createLinearGradient(0, 0, 0, 256);
    fill.addColorStop(0, '#16204a');
    fill.addColorStop(0.55, '#33407f');
    fill.addColorStop(1, '#6a5c9c');
    g.fillStyle = fill;
    g.fillRect(0, 0, 8, 256);
    scene.background = new T.CanvasTexture(c);
    scene.background.colorSpace = T.SRGBColorSpace;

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
    return { twinkles, moon, moonSkin: m.material, moonHalo: halo };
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
    scene.add(new T.HemisphereLight('#a9b8ff', '#4a3a6b', 1.7));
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
      renderer, canvas, scene, camera, sky: buildSky(scene), world: group(scene), page: null, key: '',
      time: 0, last: 0, frame: 0, turn: 0, speed: 0, drag: null, moonTap: -9, width: 0, moveUntil: 0,
    };
    // Drawing stops while the picture is hidden (shelf, practice sheet); carry on once it has a size again.
    s.resize = new ResizeObserver(() => { if (canvas.clientWidth && s.page) start(s); });
    s.resize.observe(canvas);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); halt(s); s.resize.disconnect(); onLost(); });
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

  function tap(s, e) {
    const box = s.canvas.getBoundingClientRect();
    const at = new T.Vector2(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
    const ray = new T.Raycaster();
    ray.setFromCamera(at, s.camera);
    const hit = ray.intersectObjects([s.world, s.sky.moon], true).find((h) => h.object.userData.tap);
    if (!hit) return;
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
    if (!s.canvas.isConnected || !s.canvas.clientWidth) return;
    const w = s.canvas.clientWidth;
    if (w !== s.width) {
      s.width = w;
      s.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      s.renderer.setSize(w, Math.round(w * 0.75), false);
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
    s.sky.twinkles.forEach((p, i) => (p.material.opacity = calm ? 0.7 : 0.72 + Math.sin(t * 1.3 + i * 2.1) * 0.28));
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
  function show(box, storyId, page, label, onLost) {
    stage ||= createStage(() => { stage = null; onLost(); });
    const s = stage;
    const key = `${storyId}/${page}`;
    const kept = s.key === key && s.canvas.isConnected && s.frame;
    if (!kept) {
      halt(s);
      clearWorld(s);
      s.page = BOOKS[storyId][page](s.world);
      s.key = key;
      s.turn = s.speed = s.moveUntil = 0;
      // Reduced motion shows the end of the page's little scene (star landed, hill climbed) as a still.
      s.time = calmMotion?.matches ? 20 : 0;
      s.moonTap = -9;
      s.drag = null;
    }
    s.canvas.setAttribute('aria-label', label);
    if (s.canvas.parentNode !== box || box.childNodes.length > 1) box.replaceChildren(s.canvas);
    start(s);
  }

  return { show, books: Object.keys(BOOKS) };
})();
