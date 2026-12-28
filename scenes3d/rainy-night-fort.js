// 3D scenes for 〈雨夜的枕頭城堡〉: thunder outside, a blanket fort inside, and the rain sings Mia to sleep.
Art3D.add('rainy-night-fort', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, slab, glow, notes, zzz, thought, yawner, honeyPot, cloudKid, bear, person, play, room, bed }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const CLOSE = () => ({ y: 3.2, z: 9.2, look: 1.2 });
  const DAD = { hair: '#5a3d2e', top: '#6f9ac4', legs: '#46587a', shoes: '#c98a5a' };
  const MIA = { style: 'braids', hair: '#7a4e34', top: '#f4a7b9', shoes: '#e58fa3', dress: true };
  const dad = (g, x, y, z, turn, size = 1.2) => person('dad', g, x, y, z, turn, size, DAD);
  const mia = (g, x, y, z, turn, size = 0.88) => person('mia', g, x, y, z, turn, size, MIA);

  // The living room on a stormy night. storm(t, rain 0–1, flash 0–1): drops outside, lightning in the window and the sky.
  const den = (g) => {
    room(g, { wall: '#66719f', rug: '#c99a6a', stars: false });
    const skin = new T.MeshBasicMaterial({ color: '#b9d4ff', transparent: true, opacity: 0.55 });
    const drop = new T.CapsuleGeometry(0.014, 0.26, 4, 6), any = (i) => Math.abs((Math.sin(i * 12.9898 + 4) * 43758.5453) % 1);
    const outside = Array.from({ length: 56 }, () => { const m = new T.Mesh(drop, skin); g.add(m); return m; });
    // Drops running down the window.
    const win = group(g, -1.15, 1.95, -3.0);
    win.rotation.y = 0.36;
    const running = Array.from({ length: 14 }, () => { const m = new T.Mesh(drop, skin); m.scale.set(0.9, 0.5, 0.9); win.add(m); return m; });
    const light = new T.MeshBasicMaterial({ color: '#e6ecff', transparent: true, opacity: 0 });
    slab(win, light, 1.02, 1.12, 0.02, 0, 0, 0.04, 0.005).castShadow = false;
    // The lightning: one soft zigzag above the wall.
    const zig = new T.Shape();
    [[0.1, 0.7], [-0.28, -0.05], [-0.02, -0.02], [-0.2, -0.75], [0.3, 0.12], [0.04, 0.1], [0.34, 0.7]].forEach(([x, y], i) => (i ? zig.lineTo(x, y) : zig.moveTo(x, y)));
    zig.closePath();
    const bright = new T.MeshBasicMaterial({ color: '#ffe48a', transparent: true, opacity: 0 });
    const bolt = mesh(new T.ExtrudeGeometry(zig, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 }), bright, 1.5, 3.95, -3.6, g);
    bolt.castShadow = bolt.receiveShadow = false;
    const halo = glow(g, '#cfd8ff', 6, 0);
    halo.position.set(1.5, 3.9, -4);
    return (t, rain, flash = 0) => {
      outside.forEach((m, i) => {
        const a = (any(i) + t * (0.5 + any(i + 40) * 0.2)) % 1, way = Math.PI + any(i + 80) * Math.PI, r = 3.75 + any(i + 120) * 2.2;
        m.position.set(Math.cos(way) * r, 5.4 - a * 7.5, Math.sin(way) * r * 0.9 - 0.4);
        m.visible = i / 56 < rain;
      });
      running.forEach((m, i) => {
        const a = (any(i + 7) + t * (0.22 + any(i + 9) * 0.2)) % 1;
        m.position.set(-0.45 + any(i) * 0.9, 0.5 - a, 0.05);
        m.visible = i / 14 < rain;
      });
      light.opacity = flash * 0.85;
      bright.opacity = flash;
      halo.material.opacity = flash * 0.6;
    };
  };
  // One slow, soft flash of lightning every 9 seconds; with calm there is none. first = when it comes for the first time.
  const thunder = (t, first, calm) => {
    const n = (t - first) % 9;
    return t < first ? 0 : (n < 1.5 ? Math.sin((n / 1.5) * Math.PI) : 0) * (calm ? 0 : 1);
  };
  const pillow = (g, color, x, y, z, turn = 0, size = 1) => {
    const p = group(g, x, y, z);
    p.rotation.y = turn;
    p.scale.setScalar(size);
    ball(p, color, 0.5, 0, 0, 0, 1.1, 0.4, 0.75);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ball(p, color, 0.13, a * 0.42, 0, b * 0.26);
    return p;
  };
  const CREAM = '#fff3dc', ROSE = '#e58fa3', BLUE = '#8fb0e0';
  // The fort: half a dome of blanket, open to the front, with pillows at its feet.
  const fort = (g, W = 2.2, H = 2.45, D = 1.75, z = -0.35) => {
    const f = group(g, 0, 0, z), N = 36, M = 16, pos = [], col = [], index = [];
    const a1 = new T.Color('#8f6ab8'), a2 = new T.Color('#b391da');
    for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
      // Walls run straight back and only close at the very end, like a blanket over chairs.
      const a = (i / N) * Math.PI, d = 1 - Math.pow(1 - j / M, 1.6), r = Math.sqrt(Math.max(0, 1 - Math.pow(d, 5)));
      const fold = 1 + 0.018 * Math.sin(a * 9 + j * 0.7);
      pos.push(-Math.cos(a) * W * r * fold, Math.pow(Math.sin(a), 0.75) * H * r * fold * (1 - 0.03 * Math.sin(a * 3)), 0.25 - d * D);
      const c = j % 4 < 2 ? a1 : a2;
      col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
      const p = j * (N + 1) + i;
      index.push(p, p + 1, p + N + 1, p + 1, p + N + 2, p + N + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    mesh(geo, clay('#ffffff', { vertexColors: true, side: T.DoubleSide }), 0, 0, 0, f);
    // A thick hem around the opening.
    const hem = Array.from({ length: N + 1 }, (_, i) => new T.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3(hem), 60, 0.06, 10), '#c9aeea', 0, 0, 0, f);
    pillow(f, CREAM, -W - 0.1, 0.2, 0.35, 0.3);
    pillow(f, ROSE, W + 0.05, 0.2, 0.35, -0.3);
    pillow(f, BLUE, W - 0.05, 0.52, 0.3, 0.2, 0.8);
    return f;
  };
  // Warm light inside. shine(k)
  const lamp = (g, x, y, z) => {
    const l = new T.PointLight('#ffc877', 0, 6, 1.4), halo = glow(g, '#ffcf85', 3.2, 0);
    l.position.set(x, y, z);
    halo.position.set(x, y, z);
    g.add(l);
    return (k) => { l.intensity = 9 * k; halo.material.opacity = 0.42 * k; };
  };
  // A flashlight pointing along +z; beam(k)
  const torch = (g, x, y, z, size = 1) => {
    const f = group(g, x, y, z);
    f.scale.setScalar(size);
    limb(f, '#e2574c', 0.07, [0, 0, -0.3], [0, 0, 0]);
    const cup = mesh(new T.CylinderGeometry(0.13, 0.08, 0.16, 24), '#e2574c', 0, 0, 0.1, f);
    cup.rotation.x = Math.PI / 2;
    const lens = new T.MeshBasicMaterial({ color: '#6a6470' }), dark = new T.Color('#6a6470'), lit = new T.Color('#fff2b8');
    ball(f, lens, 0.115, 0, 0, 0.18, 1, 1, 0.35).castShadow = false;
    const ray = new T.MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide });
    const cone = mesh(new T.CylinderGeometry(0.55, 0.11, 1.5, 32, 1, true), ray, 0, 0, 0.94, f);
    cone.rotation.x = Math.PI / 2;
    cone.castShadow = cone.receiveShadow = false;
    f.beam = (k) => { lens.color.copy(dark).lerp(lit, k); ray.opacity = 0.22 * k; };
    return f;
  };
  // Mia with a pillow in her arms.
  const hug = (a) => { pillow(a.body, CREAM, 0, 0.78, 0.33, 0, 0.62).rotation.x = Math.PI / 2 - 0.25; a.hold = [[-0.2, 0.72, 0.46], [0.2, 0.72, 0.46]]; };

  return [
    // 1 Boom! The blanket up to the chin
    (g) => {
      const storm = den(g), b = bed(g, 0.75, -0.55, -0.12, '#7c8fd1');
      const c = { mia: mia(b, 0, 0.36, -0.52, 0, 0.98) };
      c.mia.sit = 1;
      const quilt = slab(b, '#8fa0de', 1.75, 0.34, 0.3, 0, 0.98, -0.12, 0.14);
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t, calm) => {
        const f = thunder(t, 1.2, calm), n = (t - 1.2) % 9, fear = t < 1.2 ? 0 : 1 - at(n, 4.5, 1.5);
        storm(t, 1, f);
        c.mia.root.position.x = Math.sin(t * 34) * 0.008 * fear * (calm ? 0 : 1);
        c.mia.face = -0.45 * fear;
        quilt.position.y = 0.88 + 0.08 * fear;
        c.mia.hold = [[-0.3, 0.98 - 0.08 * (1 - fear), 0.42], [0.3, 0.98 - 0.08 * (1 - fear), 0.42]];
      }) };
    },
    // 2 "I can not sleep"
    (g) => {
      const storm = den(g), b = bed(g, 1.15, -0.75, -0.2, '#5a8f7a');
      const c = { dad: dad(b, 0, 0.3, -0.55, 0, 1.08), mia: mia(g, -2, 0, 1.0, 1.4, 0.98) };
      c.dad.sit = 1;
      hug(c.mia);
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t, calm) => {
        storm(t, 1, thunder(t, 6.5, calm) * 0.7);
        const k = clamp01(t / 3), go = Math.min(1, k * 6, (1 - k) * 6);
        c.mia.root.position.set(mix(-2.3, -0.75, k), 0, mix(0.9, 0.85, k));
        c.mia.root.rotation.y = mix(1.4, 0.95, at(t, 2.6, 0.8));
        c.mia.step(t, 7, go);
        c.mia.look = 0.12;
        c.dad.sleep = 1 - at(t, 2.6, 0.7);
        c.dad.face = -0.6 * at(t, 3, 0.7);
        c.dad.look = -0.1;
      }) };
    },
    // 3 "Let us build a fort!"
    (g) => {
      const storm = den(g);
      const c = { dad: dad(g, -1.8, 0, 0.35, 1.15, 1.25), mia: mia(g, 1.62, 0, 0.45, -1.15, 1.08) };
      const heap = [[CREAM, 0, 0.2, 0.2, 0.1, 1.25], [ROSE, 0.05, 0.62, 0.15, -0.15, 1.1], [BLUE, -0.05, 1.0, 0.2, 0.2, 0.95]].map((p) => pillow(g, ...p));
      // The blanket between them; draw(height, t).
      const N = 20, M = 10, geo = new T.BufferGeometry(), index = [], col = [];
      const a1 = new T.Color('#8f6ab8'), a2 = new T.Color('#b391da');
      for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const k = i % 4 < 2 ? a1 : a2; col.push(k.r, k.g, k.b); }
      for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const p = j * (N + 1) + i; index.push(p, p + N + 1, p + 1, p + 1, p + N + 1, p + N + 2); }
      geo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array((N + 1) * (M + 1) * 3), 3));
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      geo.setIndex(index);
      const cloth = mesh(geo, clay('#ffffff', { vertexColors: true, side: T.DoubleSide }), 0, 0, 0, g), p = geo.attributes.position;
      cloth.frustumCulled = false;
      const corner = new T.Vector3(), back = g.matrix.clone();
      const L = [-1.24, 0.62], RR = [1.17, 0.66];
      const draw = (left, right, t) => {
        for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) {
          const u = i / N, v = j / M, w = Math.sin(u * Math.PI);
          p.setXYZ(j * (N + 1) + i, mix(L[0], RR[0], u), mix(left, right, u) + w * 0.42 * (0.8 + Math.sin(t * 1.3 + v * 3) * 0.2) - (1 - Math.sin(v * Math.PI)) * 0.1 * w - Math.pow(1 - v, 3) * 0.25, mix(-0.95, L[1], v) + w * v * 0.12);
        }
        p.needsUpdate = true;
        geo.computeVertexNormals();
      };
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t) => {
        storm(t, 0.9);
        heap.forEach((h, i) => { const k = clamp01((t - 0.3 - i * 0.6) / 0.6); h.visible = k > 0; h.position.y = [0.2, 0.62, 1.0][i] + (1 - k) * (1 - k) * 1.6; });
        const up = at(t, 2.6, 1.8), high = mix(1.05, 1.5, up) + Math.sin(t * 1.3) * 0.04 * up;
        draw(high + 0.18, high, t);
        // Hands on the corners of the blanket.
        const hand = (x, y, z) => corner.set(x, y, z).applyMatrix4(back).toArray();
        for (const [a, y, x, z] of [[c.dad, high + 0.18, L[0], L[1]], [c.mia, high, RR[0], RR[1]]]) {
          a.root.updateMatrix();
          back.copy(a.root.matrix).invert();
          const h = hand(x, y, z), far = hand(x, y - 0.06, z - 0.45);
          a.hold = a === c.dad ? [h, far] : [far, h];
          a.look = 0.12 * up;
        }
      }) };
    },
    // 4 A warm light fills the fort
    (g) => {
      const storm = den(g);
      fort(g);
      const c = { mia: mia(g, -0.2, 0, 0.35, 0.1, 1.05), dad: dad(g, 2.45, 0, 1.0, -0.9, 1.2) }, warm = lamp(g, 0.1, 1.75, 0.9), t1 = torch(c.mia.body, 0.02, 0.78, 0.5, 0.9);
      c.mia.sit = 1;
      c.mia.hold = [[-0.1, 0.72, 0.38], [0.12, 0.74, 0.4]];
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t) => {
        storm(t, 0.9);
        const k = clamp01(t / 2), on = at(t, 2.8, 0.7);
        c.mia.root.position.set(mix(0.7, -0.2, k), Math.abs(Math.sin(k * Math.PI * 3)) * 0.08, mix(1.3, 0.35, k));
        c.mia.root.rotation.y = mix(-2.4, 0.1, at(t, 1.6, 0.8));
        t1.beam(on);
        t1.rotation.x = -0.25;
        warm(on * (0.96 + Math.sin(t * 1.4) * 0.04));
        c.mia.look = 0.12 * on;
        c.dad.face = -0.15;
        c.dad.look = -0.12;
        c.dad.reach = 0.42 * (1 - at(t, 2.2, 0.8));
      }) };
    },
    // 5 A story about Benny the bear
    (g) => {
      const storm = den(g);
      fort(g);
      const c = { dad: dad(g, -0.75, 0, 0.25, 0.35, 1.15), mia: mia(g, 0.75, 0, 0.4, -0.35, 1.02) }, warm = lamp(g, 0, 1.6, 1.3);
      c.dad.sit = c.mia.sit = 1;
      hug(c.mia);
      const tale = thought(g, 0.35, 3.3, -0.1, 0.72, [-0.4, 1.9, 0.5]);
      c.bear = bear(tale, -0.3, -0.72, 0.25, 0.25, 0.62);
      honeyPot(tale, 0.52, -0.6, 0.3, 0.75);
      return { noMoon: true, sky: 'rain', view: () => ({ y: 3.6, z: 11, look: 1.5 }), ...play(c, (t) => {
        storm(t, 0.7);
        warm(1);
        tale.show(t, at(t, 0.8, 1.6));
        c.bear.sleep = at(t % 10, 5, 1.4) * (1 - at(t % 10, 9, 0.9));
        c.dad.face = 0.3 + Math.sin(t * 0.8) * 0.15;
        c.dad.hold = null;
        c.dad.reach = 0.35 + Math.sin(t * 1.6) * 0.12;
        c.dad.open = 0.25;
        c.mia.face = -0.3;
        c.mia.look = 0.15;
      }) };
    },
    // 6 "That is only the sky yawning"
    (g) => {
      const storm = den(g);
      fort(g);
      const c = { dad: dad(g, -0.75, 0, 0.25, 0.35, 1.15), mia: mia(g, 0.75, 0, 0.4, -0.35, 1.02) }, warm = lamp(g, 0, 1.6, 1.3);
      c.dad.sit = c.mia.sit = 1;
      c.cloud = cloudKid(g, 'cloud', 0.1, 3.45, -0.7, 0.85);
      const yawn = yawner(c.cloud.body, -0.06, 0.5, 0.13);
      return { noMoon: true, sky: 'rain', view: () => ({ y: 3.6, z: 11, look: 1.5 }), ...play(c, (t, calm) => {
        storm(t, 1, thunder(t, 0.8, calm));
        warm(1);
        const jump = at(t, 1.2, 0.2) * (1 - at(t, 3.4, 0.8)), n = t % 5, big = at(n, 3.4, 0.6) + 1 - at(n, 1, 0.6), k = at(t, 3, 1);
        c.mia.root.position.y = 0.32 * Math.sin(clamp01((t - 1.2) / 0.6) * Math.PI);
        c.mia.open = 0.9 * jump;
        c.mia.reach = 0.5 * jump;
        c.mia.face = -0.35 + 0.35 * at(t, 5, 0.8);
        c.mia.look = 0.3 * at(t, 5, 0.8);
        c.dad.face = 0.35;
        c.dad.hold = [null, k > 0 ? [mix(0.34, 0.55, k), mix(0.56, 1.35, k), mix(0.14, 0.3, k)] : null]; // points at the sky
        c.cloud.root.scale.setScalar(Math.max(0.001, 0.85 * at(t, 2.4, 1)));
        c.cloud.sleep = 0.6 + 0.4 * big;
        yawn(big);
      }) };
    },
    // 7 A rabbit and a bird on the wall of the fort
    (g) => {
      const storm = den(g);
      fort(g, 2.35, 2.75, 1.75, -0.45);
      const c = { dad: dad(g, -1.25, 0, 0.55, 0.75, 1.1), mia: mia(g, 1.25, 0, 0.65, -0.8, 1.0) }, warm = lamp(g, 0, 1.3, 1.4);
      c.dad.sit = c.mia.sit = 1;
      const spot = group(g, 0, 1.3, -1.45);
      const disc = ball(spot, new T.MeshBasicMaterial({ color: '#ffe9ae' }), 0.98, 0, 0, 0, 1.05, 1, 0.03);
      disc.castShadow = disc.receiveShadow = false;
      const ink = new T.MeshBasicMaterial({ color: '#4d3550' });
      const flatBall = (p, r, x, y, sx = 1, sy = 1, turn = 0) => { const m = ball(p, ink, r, x, y, 0, sx, sy, 0.05); m.rotation.z = turn; m.castShadow = m.receiveShadow = false; return m; };
      // The shadow of two hands: a rabbit.
      const hare = group(spot, -0.25, -0.2, 0.06);
      flatBall(hare, 0.3, -0.08, -0.22, 1.2, 0.95);
      flatBall(hare, 0.2, 0.2, 0.1, 1.2, 0.95);
      const ears = [flatBall(group(hare, 0.13, 0.22, 0), 0.085, 0, 0.2, 0.8, 2.8), flatBall(group(hare, 0.24, 0.22, 0), 0.085, 0, 0.2, 0.8, 2.8)].map((m) => m.parent);
      flatBall(hare, 0.09, -0.44, -0.2);
      flatBall(hare, 0.08, 0.12, -0.46, 1.7, 0.8);
      const bird = group(spot, 0.52, 0.42, 0.07);
      flatBall(bird, 0.09, 0, 0, 1.5, 0.9);
      const wings = [-1, 1].map((s) => { const w = group(bird, 0, 0.02, 0); flatBall(w, 0.09, s * 0.15, 0.03, 1.8, 0.6, s * 0.3); return w; });
      const light = torch(g, 0, 0.12, 0.95, 1.1);
      light.rotation.set(-0.42, Math.PI, 0);
      return { noMoon: true, sky: 'rain', view: CLOSE, ...play(c, (t) => {
        storm(t, 0.7);
        warm(0.75);
        light.beam(1);
        const h = Math.abs(Math.sin(t * 2.4));
        hare.position.set(-0.22 + Math.sin(t * 0.6) * 0.14, -0.2 + h * 0.16, 0.06);
        ears.forEach((e, i) => (e.rotation.z = (i ? -0.25 : 0.12) + Math.sin(t * 2.4 + i) * 0.14));
        const b = at(t, 2, 1);
        bird.scale.setScalar(Math.max(0.001, b));
        bird.position.set(0.5 + Math.sin(t * 0.9) * 0.12, 0.4 + Math.sin(t * 1.7) * 0.08, 0.07);
        wings.forEach((w, i) => (w.rotation.z = (i ? 1 : -1) * Math.sin(t * 6) * 0.5));
        const ha = Math.abs(Math.sin(t * 5)) * 0.03;
        c.dad.root.position.y = ha;
        c.mia.root.position.y = Math.abs(Math.sin(t * 5 + 1)) * 0.03;
        c.dad.hold = [[0.02, 0.98 + h * 0.05, 0.5], [0.16, 1.0 + h * 0.05, 0.52]];
        const w = Math.sin(t * 6) * 0.05 * b;
        c.mia.hold = [[-0.16, mix(0.7, 1.0, b) + w, 0.46], [0.0, mix(0.7, 1.0, b) + w, 0.48]];
        c.dad.look = c.mia.look = 0.05;
      }) };
    },
    // 8 Pitter, patter: a gentle song
    (g) => {
      const storm = den(g);
      fort(g, 1.9, 2.2, 1.6, -0.5).position.x = 0.75;
      const c = { dad: dad(g, 0.25, 0, 0.2, 0.05, 1.05), mia: mia(g, 1.35, 0, 0.35, -0.35, 0.95) }, warm = lamp(g, 0.8, 1.6, 1.3);
      c.dad.sit = c.mia.sit = 1;
      hug(c.mia);
      const song = notes(g, [-1.2, 1.7, -2.4], [1.2, 3.3, -0.3], 5);
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t) => {
        storm(t * 0.6, mix(0.8, 0.4, at(t, 0, 4)));
        song(t, at(t, 1, 1.5));
        warm(0.8);
        c.dad.face = -0.4;
        c.mia.face = -0.3;
        c.dad.sleep = c.mia.sleep = 0.45 + 0.1 * Math.sin(t * 0.7);
        c.dad.root.rotation.z = Math.sin(t * 0.9) * 0.03;
        c.mia.root.rotation.z = Math.sin(t * 0.9) * 0.05;
      }) };
    },
    // 9 "Good night, rain"
    (g) => {
      const storm = den(g);
      fort(g);
      const c = { mia: mia(g, 1.15, 0.36, 0.55, 0, 1.05), dad: dad(g, -1.15, 0, -0.35, 0.5, 1.12) }, warm = lamp(g, -0.2, 1.7, 1.3);
      c.dad.sit = 1;
      c.mia.root.rotation.z = Math.PI / 2 - 0.12; // on her side, head on the pillow
      pillow(g, CREAM, -0.45, 0.2, 0.5, 0.1, 1.15);
      ball(g, '#7c8fd1', 0.62, 0.92, 0.26, 0.52, 1.4, 0.95, 0.95);
      const light = torch(g, -0.35, 0.09, 1.5, 1), z = zzz(g, -0.1, 1.15, 0.7, 0.9);
      light.rotation.y = 1.1;
      return { noMoon: true, sky: 'rain', view: NEAR, ...play(c, (t) => {
        storm(t * 0.6, 0.4);
        const off = at(t, 3.2, 1.2);
        warm(mix(0.95, 0.3, off));
        light.beam(1 - off);
        c.mia.sleep = at(t, 3.8, 1.6);
        c.mia.reach = 0.3;
        c.dad.face = 0.45;
        c.dad.look = -0.2;
        c.dad.sleep = 0.5 * at(t, 6, 1.5);
        z(t, at(t, 5.4, 1));
      }) };
    },
  ];
});
