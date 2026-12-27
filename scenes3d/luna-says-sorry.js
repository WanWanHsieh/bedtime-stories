// 3D scenes for 〈露娜說對不起〉: Luna knocks over Bunny's flower and makes up for it.
Art3D.add('luna-says-sorry', ({ T, COL, TAU, clamp01, smooth, mix, clay, mesh, group, ball, limb, glow, zzz, play, bunny, fox, island, meadow, bloom, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const place = (g, more = []) => {
    island(g, flat);
    meadow(g, flat, [
      ['p', -2.9, -1.3, 1.0], ['p', -1.1, -3.0, 1.1], ['p', 0.6, -3.05, 0.95], ['p', 2.8, -1.4, 1.05],
      ['g', -2.9, 0.9], ['g', 0.6, 2.95], ['g', 2.9, 0.8], ['f', -2.1, 2.3], ['f', 2.2, 2.3], ['m', 3.0, 0.2, 0.8], ...more,
    ]);
  };
  // Lies on its side: 0 standing … 1 knocked over, falling to the right.
  const tip = (flower, k) => (flower.rotation.z = -k * 1.42);
  const tear = (a, side) => {
    const drop = ball(a.head, clay('#8fd3ff', { roughness: 0.2, emissive: '#3f8fd0', emissiveIntensity: 0.4 }), 0.045, side * 0.19, 0, 0.36, 0.8, 1.3, 0.7);
    return (t) => {
      const d = (t * 0.4) % 1;
      drop.position.y = -0.02 - d * 0.2;
      drop.scale.setScalar(Math.sin(d * Math.PI));
    };
  };
  return [
    // 1 Luna loved to run; Bunny had a new pink flower
    (g) => {
      place(g);
      bloom(g, -0.55, 0, 0.35, 1.25);
      const c = { bunny: bunny(g, 0.5, 0, 0.1, -0.35, 1.15), fox: fox(g, 'walk', 0, 0, 0, 0, 0.88) };
      return play(c, (t) => {
        const a = 2.4 - t * 0.62;
        c.fox.root.position.set(Math.cos(a) * 2.6, 0, Math.sin(a) * 2.05);
        c.fox.root.rotation.y = Math.atan2(Math.sin(a) * 2.6, -Math.cos(a) * 2.05);
        c.fox.step(t, 9, 0.75);
      }, (t) => { c.fox.body.position.y += Math.abs(Math.sin(t * 9)) * 0.1; });
    },
    // 2 Crash!
    (g) => {
      place(g);
      const flower = bloom(g, 0.25, 0, 0.6, 1.25);
      const c = { bunny: bunny(g, 1.95, 0, 0.35, -0.75, 1.15), fox: fox(g, 'walk', -2.9, 0, 0.6, Math.PI / 2, 1) };
      const bits = Array.from({ length: 9 }, () => glow(g, '#ffd98a', 0.4, 0));
      const HIT = 1.7;
      let start = 0, shocked = false;
      c.fox.poke = (t) => { if (t - start > HIT + 2) { start = t; shocked = false; } };
      return play(c, (t) => {
        const s = t - start, k = clamp01(s / HIT), after = s - HIT;
        c.fox.root.position.x = mix(-2.9, -0.85, k);
        c.fox.step(t, 13, k < 1 ? 0.8 : 0);
        if (!shocked && after > 0) { c.fox.jump = t; c.bunny.poke(t); shocked = true; }
        // Falls with a small bounce.
        tip(flower, after < 0 ? 0 : after < 0.45 ? Math.pow(after / 0.45, 2) : 1 - Math.abs(Math.sin((after - 0.45) * 6)) * 0.12 * Math.max(0, 1 - (after - 0.45) * 1.4));
        c.fox.look = -0.25 * at(after, 0.9, 0.8);
        c.bunny.droop = at(after, 1, 1);
        bits.forEach((b, i) => {
          const a = (i / 9) * TAU, r = 0.25 + clamp01(after / 0.7) * 0.8;
          b.position.set(0.25 + Math.cos(a) * r, 0.75 + Math.sin(a) * r, 0.75);
          b.material.opacity = after > 0 ? 1 - smooth(after / 0.8) : 0;
        });
      }, (t) => { if (t - start < HIT) c.fox.body.position.y += Math.abs(Math.sin(t * 13)) * 0.1; });
    },
    // 3 Bunny was sad, Luna looked down at her feet
    (g) => {
      place(g);
      tip(bloom(g, -0.4, 0.05, 1.15, 1.15), 1);
      const c = { fox: fox(g, 'sit', -1.45, 0, 0.35, 0.45, 1.2), bunny: bunny(g, 1.35, 0, 0.35, -0.4, 1.3) };
      c.bunny.droop = 1;
      c.bunny.look = -0.22;
      const cry = tear(c.bunny, -1);
      return play(c, (t) => {
        c.fox.look = -0.38;
        cry(t);
      });
    },
    // 4 "I am sorry, Bunny." "Thank you."
    (g) => {
      place(g);
      tip(bloom(g, -0.4, 0.05, 1.75, 1.0), 1);
      const c = { fox: fox(g, 'sit', -1.15, 0, 0.3, 0.8, 1.25), bunny: bunny(g, 1.1, 0, 0.35, -0.75, 1.3) };
      const shape = new T.Shape();
      shape.moveTo(0, -0.3);
      shape.bezierCurveTo(-0.5, 0.02, -0.34, 0.42, 0, 0.18);
      shape.bezierCurveTo(0.34, 0.42, 0.5, 0.02, 0, -0.3);
      const heart = mesh(new T.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 6, curveSegments: 20 }),
        clay('#ff8fa3', { emissive: '#ff5f7f', emissiveIntensity: 0.35 }), 0, 2.4, 0.4, g);
      const halo = glow(g, '#ff9fb4', 1.8, 0);
      return play(c, (t) => {
        c.fox.look = -0.42 * at(t, 0.6, 0.8) * (1 - at(t, 2.4, 1)); // bows, then looks up
        c.bunny.droop = 1 - at(t, 2.6, 1.2);
        const k = at(t, 3.2, 1.2);
        heart.scale.setScalar(Math.max(0.001, k * (1.05 + Math.sin(t * 2.4) * 0.06)));
        heart.position.y = 2.3 + k * 0.45 + Math.sin(t * 1.2) * 0.06;
        halo.position.set(0, heart.position.y, 0.3);
        halo.material.opacity = k * 0.4;
      });
    },
    // 5 They dig a hole, Luna puts in a new flower, Bunny waters it
    (g) => {
      place(g);
      const soil = ball(g, '#6b4a3a', 0.42, 0, 0.02, 0.75, 1.2, 0.3, 0.9);
      const crumbs = Array.from({ length: 8 }, () => ball(g, '#6b4a3a', 0.055, 0, 0, 0));
      const flower = bloom(g, 0, 0.08, 0.75, 1);
      const c = { fox: fox(g, 'sit', -1.5, 0, 0.45, 0.65, 1.2), bunny: bunny(g, 1.6, 0, 0.45, -0.7, 1.2) };
      const can = group(g, 0.62, 1.3, 1.1);
      mesh(new T.CylinderGeometry(0.2, 0.23, 0.36, 24), '#7fb2d9', 0, 0, 0, can);
      limb(can, '#7fb2d9', 0.045, [-0.18, -0.06, 0], [-0.44, 0.2, 0]);
      ball(can, '#a9cde8', 0.09, -0.46, 0.22, 0, 0.6, 1, 1);
      mesh(new T.TorusGeometry(0.16, 0.03, 10, 24), '#a9cde8', 0.2, 0.03, 0, can);
      const drops = Array.from({ length: 10 }, () => {
        const d = ball(g, clay('#9fdcff', { roughness: 0.2, emissive: '#4f9fd8', emissiveIntensity: 0.4 }), 0.035, 0, 0, 0, 1, 1.4, 1);
        d.castShadow = false;
        return d;
      });
      return play(c, (t) => {
        const pour = at(t, 4, 0.8) * (1 - at(t, 9.5, 0.8));
        can.rotation.z = pour * 0.75;
        can.scale.setScalar(Math.max(0.001, 1 - at(t, 10.4, 0.7))); // put away once the flower is tall
        can.position.y = 1.3 + Math.sin(t * 1.5) * 0.03;
        drops.forEach((d, i) => {
          const a = (t * 1.3 + i / 10) % 1;
          d.position.set(0.12 - a * 0.1 + Math.sin(i * 5) * 0.05, 1.12 - a * a * 1.0, 1.1 - a * 0.3 + Math.cos(i * 7) * 0.05);
          d.scale.setScalar(pour > 0.9 ? 1 : 0.001);
        });
        // Digging: both nod over the hole and the soil flies up.
        const dig = 1 - at(t, 2.2, 0.4);
        soil.scale.setScalar(0.4 + at(t, 0.3, 1.8) * 0.6);
        soil.scale.y *= 0.3;
        crumbs.forEach((b, i) => {
          const a = (t * 1.6 + i / 8) % 1, way = i * 2.4;
          b.position.set(Math.cos(way) * a * 0.7, 0.05 + Math.sin(a * Math.PI) * 0.55, 0.75 + Math.sin(way) * a * 0.4);
          b.scale.setScalar(Math.max(0.001, dig));
        });
        // Luna's seedling goes from her paws into the soil, then grows.
        const put = at(t, 2.5, 1.2), grow = at(t, 5, 4.5);
        flower.position.set(mix(-0.85, 0, put), mix(0.7, 0.08, put) + Math.sin(put * Math.PI) * 0.25, mix(1.0, 0.75, put));
        flower.scale.setScalar(Math.max(0.001, at(t, 1.9, 0.5) * (0.42 + grow * 1.03)));
        flower.rotation.z = Math.sin(t * 1.1) * 0.04;
        c.fox.look = -0.12 + grow * 0.1 - dig * (0.15 + Math.sin(t * 7) * 0.12);
        c.bunny.look = -0.1 + grow * 0.1 - dig * (0.12 + Math.sin(t * 7 + 2) * 0.12);
      });
    },
    // 6 The moon came up; friends again
    (g) => {
      place(g);
      const flower = bloom(g, 0.05, 0, 0.65, 1.4);
      const c = { fox: fox(g, 'sit', -1.3, 0, 0.45, 0.3, 1.2), bunny: bunny(g, 1.35, 0, 0.5, -0.3, 1.25) };
      const z = [zzz(g, -0.95, 2.35, 0.7, 0.7), zzz(g, 1.65, 2.2, 0.7, 0.7)];
      return {
        moonRise: true,
        ...play(c, (t) => {
          c.bunny.look = 0.25 * (1 - at(t, 5, 2));
          c.bunny.sleep = at(t, 6.5, 2.5);
          flower.rotation.z = Math.sin(t * 0.8) * 0.04;
          c.fox.look = 0.25 * (1 - at(t, 4.5, 2));
          c.fox.sleep = at(t, 8.5, 2.5);
          z[0](t, at(t, 10.6, 1));
          z[1](t, at(t, 8.6, 1));
        }),
      };
    },
  ];
});
