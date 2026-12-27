// 3D scenes for 〈想睡覺的小雲朵〉: a little cloud waters the flowers and goes to bed on a hill.
Art3D.add('sleepy-cloud', ({ COL, smooth, mix, clay, group, ball, limb, curve, slab, heart, water, zzz, yawner, play, moonKid, cloudKid, puffs, cottage, bloom, farWorld, island, meadow, flat, mound }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  // A flower with a face; awake 0–1 = dry and drooping … fresh and smiling.
  const smiler = (g, name, x, z, size, side) => {
    const b = bloom(g, x, 0, z, size);
    const eyes = [-1, 1].map((s) => ball(b.face, clay(COL.ink, { roughness: 0.3 }), 0.017, s * 0.04, 0.02, 0.125));
    const smile = curve(b.face, 0, -0.012, 0.13, 0.028, true, 0.008), sad = curve(b.face, 0, -0.045, 0.125, 0.024, false, 0.008);
    b.traverse((o) => { if (o.isMesh) o.userData.tap = name; });
    const f = { root: b, body: b, awake: 0, jump: -9, poke: (t) => (f.jump = t) };
    f.update = (t) => {
      const j = t - f.jump, k = j >= 0 && j < 1 ? Math.sin(j * Math.PI) : 0;
      b.rotation.z = side * (1 - f.awake) * 0.42 + Math.sin(t * 1.3 + x * 3) * 0.05 + (k ? Math.sin(j * 14) * 0.15 * k : 0);
      b.scale.setScalar(size * (mix(0.86, 1, f.awake) + k * 0.1));
      b.face.rotation.x = mix(0.95, 0.12, f.awake);
      smile.visible = f.awake > 0.5;
      sad.visible = !smile.visible;
      const blink = (t + x * 2 + 9) % 3.7 > 3.55;
      eyes.forEach((e) => (e.scale.y = blink ? 0.2 : 1));
    };
    return f;
  };
  const BED = [[-1.75, 1.0, 1.15], [-0.75, 1.5, 1.35], [0.4, 1.3, 1.5], [1.5, 1.05, 1.2]];
  const flowers = (g) => Object.fromEntries(BED.map(([x, z, s], i) => [`flower${i}`, smiler(g, `flower${i}`, x, z, s, i < 2 ? 1 : -1)]));
  const field = (g) => {
    island(g, flat);
    meadow(g, flat, [['p', -2.7, -1.0, 1.0], ['p', -1.7, -2.2, 1.15], ['p', 2.5, -1.4, 1.0], ['p', 1.4, -2.4, 1.2], ['g', -2.6, 1.7], ['g', 2.4, 1.9], ['g', -0.2, 2.7], ['s', 2.7, 0.5, 1]]);
  };
  // Rain from under the cloud: k = how strong.
  const rain = (g, n = 12) => {
    const drops = Array.from({ length: n }, () => {
      const d = ball(g, water(), 0.05, 0, 0, 0, 0.8, 1.5, 0.8);
      d.castShadow = false;
      return d;
    });
    return (t, k, x, y, z) => drops.forEach((d, i) => {
      const a = (t * 0.55 + i / n) % 1;
      d.position.set(x + Math.sin(i * 2.4) * 0.72, mix(y - 0.35, 0.15, a * a), z + Math.cos(i * 4.1) * 0.25);
      d.scale.set(0.8, 1.5, 0.8).multiplyScalar(Math.max(0.001, k * Math.min(1, a * 6, (1 - a) * 8)));
    });
  };
  // Small clouds far away, drifting.
  const others = (g, spots) => {
    const skin = clay('#b9b6e6', { roughness: 1, emissive: '#6f6fb5', emissiveIntensity: 0.2 });
    const all = spots.map(([x, y, z, s]) => {
      const c = group(g, x, y, z);
      c.scale.set(s, s * 0.8, s * 0.6);
      puffs(c, skin);
      return c;
    });
    return (t) => all.forEach((c, i) => (c.position.x = spots[i][0] + Math.sin(t * 0.15 + i * 2) * 0.35));
  };
  return [
    // 1 The little cloud smiles at the moon
    (g) => {
      farWorld(g);
      const drift = others(g, [[-2.7, 1.3, -1.5, 0.5], [2.6, 0.9, -1.2, 0.45], [-0.6, 3.6, -2.4, 0.4]]);
      const c = { cloud: cloudKid(g, 'cloud', -1.0, 1.7, 0.9, 1.15), moonKid: moonKid(g, 1.55, 2.85, -1.0, 0.85) };
      return { noMoon: true, ...play(c, (t) => {
        drift(t);
        c.cloud.root.position.x = -1.0 + Math.sin(t * 0.35) * 0.35;
        c.cloud.face = 0.35;
        c.moonKid.face = -0.4;
        c.moonKid.look = -0.15;
        c.moonKid.warm = 0.5;
      }, () => { c.cloud.body.rotation.x = -0.18; }) };
    },
    // 2 Over the town and the river
    (g) => {
      const low = group(g, 0, -0.75, 0);
      low.scale.setScalar(0.85);
      island(low, flat);
      for (const [x, z, turn, s] of [[-2.2, -0.9, 0.3, 0.62], [-0.9, -1.6, 0.1, 0.7], [0.6, -1.5, -0.1, 0.62], [2.0, -1.0, -0.35, 0.68], [-1.4, -0.2, 0.2, 0.5], [1.1, -0.3, -0.2, 0.52]]) cottage(low, x, z, turn, s);
      meadow(low, flat, [['p', -2.9, 0.1, 0.6], ['p', 2.9, 0.0, 0.6], ['p', -0.1, -2.6, 0.8], ['f', -0.8, 2.6, 1.3], ['f', 0.9, 2.6, 1.3]]);
      const river = group(low, 0, 0.02, 1.3);
      river.scale.y = 0.16;
      limb(river, clay('#5f9fd8', { roughness: 0.25, emissive: '#2f62a8', emissiveIntensity: 0.35 }), 0.55, [-2.3, 0, 0], [2.3, 0, 0]);
      const boats = ['#e2725b', '#f2b33d'].map((color, i) => {
        const b = group(low, 0, 0.18, i ? 1.55 : 1.1);
        ball(b, color, 0.3, 0, 0, 0, 1.25, 0.42, 0.55);
        limb(b, '#8a6244', 0.022, [0, 0.08, 0], [0, 0.68, 0]);
        slab(b, '#fff6ea', 0.3, 0.38, 0.04, 0.17, 0.45, 0, 0.02);
        return b;
      });
      const c = { cloud: cloudKid(g, 'cloud', 0, 2.5, 0.9, 1.05) };
      return play(c, (t) => {
        c.cloud.root.position.x = -1.5 * Math.cos(t * 0.24);
        c.cloud.face = 0.25 * Math.sin(t * 0.24);
        boats.forEach((b, i) => {
          b.position.x = Math.sin(t * 0.18 + i * 2.6) * 1.9;
          b.position.y = 0.18 + Math.sin(t * 1.8 + i) * 0.02;
          b.rotation.z = Math.sin(t * 1.4 + i * 2) * 0.06;
        });
      }, () => { c.cloud.body.rotation.x = 0.28; }); // looking down
    },
    // 3 "I am so sleepy"
    (g) => {
      farWorld(g);
      const drift = others(g, [[-2.5, 2.9, -1.6, 0.5], [2.7, 1.2, -1.4, 0.5]]);
      const c = { cloud: cloudKid(g, 'cloud', 0, 1.9, 0.9, 1.45) };
      const yawn = yawner(c.cloud.body, -0.06, 0.47, 0.075), z = zzz(g, 1.1, 2.6, 1.0, 0.8);
      return play(c, (t) => {
        drift(t);
        // Her eyes fall shut; every now and then they open halfway and close again.
        c.cloud.sleep = Math.min(1, 0.45 * at(t, 0.8, 0.8) + 0.55 * at(t, 4, 1.2) * (1 - at(t % 9, 0, 0.2) * (1 - at(t % 9, 1.6, 0.8)) * (t > 9 ? 1 : 0)));
        c.cloud.root.position.y = 1.9 - 0.25 * at(t, 4, 3);
        z(t, at(t, 5.5, 1) * c.cloud.sleep);
      }, (t) => {
        yawn(at(t, 1.6, 0.6) * (1 - at(t, 3.2, 0.6)));
        c.cloud.body.rotation.z = Math.sin(t * 0.8) * 0.06;
      });
    },
    // 4 A tiny bit of rain for the dry flowers
    (g) => {
      field(g);
      const c = { cloud: cloudKid(g, 'cloud', -0.2, 2.75, 1.2, 1.2), ...flowers(g) };
      const drip = rain(g);
      return play(c, (t) => {
        const x = Math.sin(t * 0.4) * 1.1 - 0.1;
        c.cloud.root.position.x = x;
        c.cloud.sleep = 0.25;
        drip(t, at(t, 1.4, 0.8), x, 2.75, 1.25);
        BED.forEach((_, i) => (c[`flower${i}`].awake = 0.42 * at(t, 4 + i, 4)));
      }, () => { c.cloud.body.rotation.x = 0.3; });
    },
    // 5 "Thank you, little cloud"
    (g) => {
      field(g);
      const c = { cloud: cloudKid(g, 'cloud', 0, 2.85, 0.7, 1.2), ...flowers(g) };
      const drip = rain(g), love = [0, 1, 2].map(() => heart(g, 0, 0, 0, 0.3));
      return play(c, (t) => {
        c.cloud.root.position.x = Math.sin(t * 0.4) * 0.35;
        drip(t, 1 - at(t, 2.5, 1.5), c.cloud.root.position.x, 2.85, 0.9);
        BED.forEach((_, i) => (c[`flower${i}`].awake = mix(0.42, 1, at(t, 0.8 + i * 0.5, 1.4))));
        love.forEach((h, i) => {
          const a = (t * 0.2 + i / 3) % 1;
          h.position.set(-1.1 + i * 1.1 + Math.sin(a * 5 + i) * 0.12, 1.55 + a * 0.95, 1.35);
          h.scale.setScalar(Math.max(0.001, Math.sin(a * Math.PI) * 0.34 * at(t, 3, 1)));
        });
      }, () => { c.cloud.body.rotation.x = 0.3; });
    },
    // 6 Good night on top of the hill
    (g) => {
      const hill = mound(1.35, 2.7);
      island(g, hill);
      meadow(g, hill, [['p', -2.8, -0.7, 0.95], ['p', -2.0, -2.0, 1.1], ['p', 2.3, -1.7, 1.1], ['p', 2.9, -0.4, 0.8], ['f', -1.7, 1.6, 1.3], ['f', -0.4, 2.3, 1.3], ['f', 1.2, 2.0, 1.3], ['f', 2.3, 1.1, 1.3], ['g', 0.4, 2.7], ['g', -2.5, 1.2]]);
      const c = { cloud: cloudKid(g, 'cloud', -2.2, 3.2, 0.2, 1.2) };
      const z = zzz(g, 0.75, 2.35, 0.4, 0.8);
      let lie = 0;
      return play(c, (t) => {
        const k = at(t, 0.3, 4);
        lie = at(t, 4, 1.4);
        c.cloud.root.position.set(mix(-2.0, 0, k), mix(3.0, 1.78, k), 0.25);
        c.cloud.sleep = mix(0.4, 1, at(t, 4.6, 1.2));
        z(t, at(t, 6.4, 1));
      }, (t) => {
        c.cloud.body.position.y *= 1 - lie * 0.85; // she rests on the grass
        c.cloud.body.scale.y *= 1 - lie * 0.12;
        c.cloud.body.scale.x *= 1 + lie * 0.08;
        c.cloud.body.rotation.z = lie * 0.1;
      });
    },
  ];
});
