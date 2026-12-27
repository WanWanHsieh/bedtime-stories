// 3D scenes for 〈月亮小船〉: two friends sail over a round, quiet sea to the light of the moon.
Art3D.add('moon-boat', ({ T, COL, TAU, smooth, mix, clamp01, clay, mesh, group, ball, limb, glow, zzz, yawner, play, duck, turtle, moonKid }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const R = 3.5;
  const wave = (x, z, t, high) => high * (0.05 * Math.sin(x * 1.5 - t * 1.1) + 0.035 * Math.sin(z * 2.1 + x * 0.7 - t * 0.8));
  // A floating round piece of sea. draw(t) moves the water; level(x, z, t) is how high it stands.
  const sea = (g, high = 1) => {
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
  };
  // The beach on the left. SAND(x, z) is its height.
  const BX = -1.6, BZ = 0.35, BR = 1.8, BH = 0.42;
  const SAND = (x, z) => -0.08 + BH * Math.sqrt(Math.max(0, 1 - ((x - BX) / BR) ** 2 - ((z - BZ) / (BR * 1.1)) ** 2));
  const beach = (g) => {
    ball(g, clay('#ecd6a2', { roughness: 1 }), 1, BX, -0.08, BZ, BR, BH, BR * 1.1);
    // A palm, a shell and a starfish.
    const y = SAND(-2.45, -0.5);
    const trunk = new T.CatmullRomCurve3([[-2.45, y - 0.1, -0.5], [-2.4, y + 0.7, -0.52], [-2.2, y + 1.4, -0.55], [-1.9, y + 1.95, -0.55]].map((p) => new T.Vector3(...p)));
    mesh(new T.TubeGeometry(trunk, 24, 0.09, 12), '#8a6244', 0, 0, 0, g);
    const crown = group(g, -1.9, y + 1.95, -0.55);
    for (let i = 0; i < 7; i++) {
      const leaf = group(crown);
      leaf.rotation.y = (i / 7) * TAU;
      for (const [x, h, r] of [[0.25, 0.08, 0.2], [0.55, 0.03, 0.18], [0.82, -0.12, 0.13]]) ball(leaf, i % 2 ? '#3f8a62' : '#4f9f70', r, x, h, 0, 1.5, 0.28, 0.8).rotation.z = -x * 0.6;
    }
    for (const [a, h] of [[0.4, -0.08], [2.4, -0.1], [4.4, -0.08]]) ball(crown, '#8a5a3c', 0.09, Math.cos(a) * 0.12, h, Math.sin(a) * 0.12);
    for (const [x, z, color] of [[-2.35, 1.3, '#f4b6c0'], [-1.1, 1.75, '#fff0dc']]) {
      const s = group(g, x, SAND(x, z) + 0.03, z);
      for (let i = -2; i <= 2; i++) limb(s, color, 0.035, [0, 0, 0.06], [i * 0.05, 0.03, -0.09]);
    }
  };
  // The moon's picture in the water: a big silver plate, and light running towards us.
  // lift: higher above the water, for big waves.
  const mirror = (g, x, z, size = 1, lift = 0) => {
    const skin = new T.MeshBasicMaterial({ color: '#eef0e2', transparent: true, opacity: 0.85 });
    const shade = new T.MeshBasicMaterial({ color: '#cfd6e2', transparent: true, opacity: 0.8 });
    const flatBall = (m, r, px, pz) => { const b = ball(g, m, r, px, 0, pz); b.castShadow = b.receiveShadow = false; return b; };
    const plate = flatBall(skin, 0.8 * size, x, z);
    const marks = [[0.3, -0.15, 0.13], [-0.32, 0.1, 0.1], [0.05, 0.3, 0.08]].map(([a, b, r]) => Object.assign(flatBall(shade, r * size, x + a * size, z + b * size), { a, b }));
    const strips = [0, 1, 2, 3].map((i) => z + (0.92 + i * 0.2) * size).filter((far) => far < 3.1).map((far) => flatBall(skin, 0.42 * size, x, far)); // none beyond the edge of the sea
    const halo = glow(g, '#dfe8ff', 3 * size, 0.3);
    return (t, level, k = 1) => {
      const y = 0.06 + lift + level(x, z, t) * 0.5;
      halo.position.set(x, y + 0.15, z - 0.6 * size); // behind the plate, or it would be cut in two
      halo.material.opacity = 0.3 * k;
      plate.position.set(x, y, z);
      plate.scale.set((1 + Math.sin(t * 1.3) * 0.03) * Math.max(0.001, k), 0.03, 0.72 * Math.max(0.001, k));
      marks.forEach((m) => { m.position.y = y + 0.025; m.scale.set(Math.max(0.001, k), 0.03, 0.72 * Math.max(0.001, k)); });
      strips.forEach((s, i) => {
        s.position.x = x + Math.sin(t * 1.4 + i * 1.6) * 0.09;
        s.position.y = 0.05 + lift * 0.5 + level(x, s.position.z, t) * 0.7;
        s.scale.set((1.25 - i * 0.22 + Math.sin(t * 1.7 + i * 2) * 0.12) * Math.max(0.001, k), 0.03, 0.15);
      });
    };
  };
  // A little sailing boat, its bow to the right. Seats: where two friends fit in.
  const SEATS = { duck: [0.5, 0.1, 0.1], turtle: [-0.45, 0.2, 0] };
  const SIZE = 1.25;
  const boat = (g) => {
    const b = group(g);
    b.scale.setScalar(SIZE);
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
  };
  // Lets the boat ride on the waves at x, z.
  const ride = (b, water, t, x, z) => {
    b.position.set(x, water.level(x, z, t) - 0.05, z);
    b.rotation.z = ((water.level(x + 0.6, z, t) - water.level(x - 0.6, z, t)) / 1.2) * 0.9 + Math.sin(t * 0.9) * 0.02;
    b.rotation.x = Math.sin(t * 0.7 + 1) * 0.03;
  };
  const crew = (b) => ({
    duck: duck(b, ...SEATS.duck, 0.35, 0.72),
    turtle: turtle(b, ...SEATS.turtle, 0.45, 0.62),
  });
  const moonAt = (g, x, y, size) => moonKid(g, x, y, -2.4, size);
  return [
    // 1 A quiet night by the sea
    (g) => {
      const water = sea(g, 0.7);
      beach(g);
      const c = { duck: duck(g, 0, 0, 0, 1.1, 1.05), turtle: turtle(g, 0, 0, 0, 1.1, 1.05) };
      return { view: NEAR, ...play(c, (t) => {
        water.draw(t);
        const k = clamp01(t / 3.2), j = clamp01(t / 4.6);
        const dx = mix(-1.65, -0.5, k), tx = mix(-2.7, -1.85, j);
        c.duck.root.position.set(dx, SAND(dx, 0.55), 0.55);
        c.duck.step(t, 7, Math.min(1, (1 - k) * 10));
        c.turtle.root.position.set(tx, SAND(tx, 1.25), 1.25);
        c.turtle.step(t, 4, 1 - at(t, 4, 0.6));
        c.duck.look = c.turtle.look = 0.15 * at(t, 4.6, 1);
        c.duck.root.rotation.y = mix(1.3, 0.85, at(t, 3.4, 0.8));
        c.duck.face = Math.sin(t * 0.5) * 0.3 * at(t, 4.4, 1);
      }) };
    },
    // 2 "The moon is in the water."
    (g) => {
      const water = sea(g, 0.7);
      beach(g);
      const c = { duck: duck(g, -0.5, SAND(-0.5, 0.55), 0.55, 0.9, 1.05), turtle: turtle(g, -1.85, SAND(-1.85, 1.25), 1.25, 0.95, 1.05), moonKid: moonAt(g, 1.45, 3.15, 0.72) };
      const plate = mirror(g, 1.5, 0.55, 1.05);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        plate(t, water.level, at(t, 0.2, 1.6));
        const see = at(t, 1, 0.5);
        c.duck.open = see * (0.45 + Math.sin(t * 6) * 0.3) * (1 - at(t, 5, 0.8));
        c.duck.look = -0.15 * see;
        c.duck.jaw.rotation.x = 0.3 * see;
        c.turtle.look = 0.1 - 0.1 * at(t, 2, 0.8);
        c.moonKid.warm = 0.4;
        c.moonKid.look = -0.25;
      }) };
    },
    // 3 "Let us go to the moon." They climb in
    (g) => {
      const water = sea(g, 0.7);
      beach(g);
      const b = boat(g);
      const c = { duck: duck(g, 0, 0, 0, 0.9, 0.9), turtle: turtle(g, 0, 0, 0, 0.95, 0.925), moonKid: moonAt(g, 1.9, 3.3, 0.62) };
      const plate = mirror(g, 2.35, -0.6, 0.6), seat = new T.Vector3();
      // From x, z on the sand into the boat: a walk, then a hop (from t = go).
      const board = (a, name, t, x0, z0, x1, z1, start, go, high) => {
        const k = clamp01((t - start) / (go - start)), j = clamp01((t - go) / 0.9);
        const x = mix(x0, x1, k), z = mix(z0, z1, k);
        seat.set(...SEATS[name]).multiplyScalar(SIZE).applyQuaternion(b.quaternion).add(b.position);
        a.root.position.set(mix(x, seat.x, j), mix(SAND(x, z), seat.y, j) + Math.sin(j * Math.PI) * high, mix(z, seat.z, j));
        a.root.rotation.y = mix(1.2, 0.35, j);
        a.step(t, name === 'duck' ? 8 : 5, Math.min(1, k * 8, (1 - k) * 8));
        return j;
      };
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        ride(b, water, t, 1.2, 0.75);
        plate(t, water.level);
        const j = board(c.duck, 'duck', t, -1.1, 0.35, -0.35, 0.5, 0.8, 2.0, 0.95);
        const s = board(c.turtle, 'turtle', t, -1.9, 1.15, -0.4, 0.95, 0.8, 4.4, 0.8);
        c.turtle.root.scale.setScalar(mix(0.925, 0.775, s)); // as big as on the other pages in the boat
        c.duck.open = Math.sin(j * Math.PI);
        c.duck.face = -0.5 * at(t, 3, 0.5) * (1 - at(t, 5.2, 0.6)); // waits for her friend
        c.moonKid.warm = 0.3;
      }) };
    },
    // 4 Up and down, up and down
    (g) => {
      const water = sea(g, 2.1);
      const b = boat(g);
      const c = { ...crew(b), moonKid: moonAt(g, 1.75, 3.25, 0.68) };
      const plate = mirror(g, 2.0, -0.75, 0.7, 0.09);
      const foam = Array.from({ length: 6 }, () => { const f = ball(g, new T.MeshBasicMaterial({ color: '#dff0ff', transparent: true }), 0.16, 0, 0, 0); f.castShadow = f.receiveShadow = false; return f; });
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        plate(t, water.level);
        const k = clamp01(t / 40), x = mix(-1.4, 0.7, k);
        ride(b, water, t, x, 0.9);
        foam.forEach((f, i) => {
          const a = (t * 0.22 + i / 6) % 1, fx = x - 1.35 - a * 1.0, fz = 0.9 + (i % 2 ? 1 : -1) * (0.12 + a * 0.35);
          f.position.set(fx, water.level(fx, fz, t) + 0.015, fz);
          f.scale.set(0.6 + a, 0.05, 0.3 + a * 0.3);
          f.material.opacity = Math.hypot(fx, fz) < 3.1 ? Math.sin(a * Math.PI) * 0.6 : 0;
        });
        c.duck.look = 0.18;
        c.duck.open = 0.12 + Math.sin(t * 1.1) * 0.1;
        c.turtle.look = 0.15;
        c.turtle.face = Math.sin(t * 0.5) * 0.3;
        c.moonKid.warm = 0.4;
      }) };
    },
    // 5 In the light of the moon: two big yawns
    (g) => {
      const water = sea(g, 0.8);
      const b = boat(g);
      const c = { ...crew(b), moonKid: moonAt(g, 0.95, 3.15, 0.95) };
      const plate = mirror(g, 0.1, 0.75, 1.75);
      const beam = glow(g, '#ffeab0', 6.5, 0.22);
      beam.position.set(0.1, 1.4, -1.6);
      const yawn = yawner(c.turtle.muzzle, -0.1, 0.27, 0.085);
      const gape = (t, start, hold) => at(t, start, 0.6) * (1 - at(t, start + hold, 0.6));
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        plate(t, water.level);
        ride(b, water, t, mix(-1.3, 0, at(t, 0, 5)), 0.75);
        const a = t % 13.5, tilly = gape(a, 4.2, 2.4), daisy = gape(a, 5.4, 1.7); // both at once at t = 20
        c.turtle.look = 0.15 + 0.2 * tilly;
        c.turtle.sleep = Math.max(0.6 * tilly, 0.4 * at(t, 7, 1));
        c.duck.look = 0.15 + 0.25 * daisy;
        c.duck.sleep = Math.max(0.6 * daisy, 0.4 * at(t, 9.6, 1));
        c.duck.jaw.rotation.x = 0.65 * daisy;
        c.duck.open = 0.6 * daisy;
        c.moonKid.warm = 1;
        c.moonKid.look = -0.25;
      }, (t) => {
        const k = gape(t % 13.5, 4.2, 2.4);
        yawn(k);
        c.turtle.smile.visible = k < 0.1;
      }) };
    },
    // 6 Back home, fast asleep
    (g) => {
      const water = sea(g, 0.6);
      beach(g);
      const b = boat(g);
      const c = { ...crew(b), moonKid: moonAt(g, 1.6, 3.25, 0.72) };
      const plate = mirror(g, 2.45, -0.55, 0.6), z = zzz(g, 1.3, 2.0, 1.4, 0.85);
      return { noMoon: true, view: NEAR, ...play(c, (t) => {
        water.draw(t);
        plate(t, water.level);
        ride(b, water, t, mix(1.7, 1.1, at(t, 0, 6)), 0.95);
        c.duck.sleep = at(t, 1.5, 2);
        c.turtle.sleep = at(t, 0.6, 2);
        c.moonKid.sleep = at(t, 6, 2);
        c.moonKid.warm = 0.4;
        z(t, at(t, 4.5, 1.5));
      }) };
    },
  ];
});
