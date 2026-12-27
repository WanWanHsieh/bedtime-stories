// 3D scenes for 〈兔子和刺蝟賽跑〉: short legs, a clever plan and two hedgehogs who look the same.
Art3D.add('hare-and-hedgehog', ({ T, smooth, mix, clamp01, clay, mesh, group, ball, limb, softCone, heart, thought, sweat, rename, play, bunny, hedgehog, cottage, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const GRASS = '#7fa850', SOIL = '#8a6248';
  const turnip = (parent, x, y, z, size = 1) => {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    ball(g, '#f6eef4', 0.17, 0, 0.03, 0);
    ball(g, '#c58bd0', 0.165, 0, 0.075, 0, 1.03, 0.75, 1.03);
    for (const [a, b] of [[-0.13, 0.05], [0, -0.04], [0.13, 0.05]]) {
      const leaf = mesh(softCone(0.07, 0.36), '#5fa65a', a * 0.4, 0.16, b * 0.4, g);
      leaf.rotation.set(b * 5, 0, -a * 3.4);
      leaf.scale.z = 0.45;
    }
    return g;
  };
  // Rows of turnips behind the running lane, and one ridge of soil in front of it to hide behind.
  const RIDGE = 1.75, LANE = 1.0;
  const field = (g) => {
    island(g, flat, GRASS);
    meadow(g, flat, [['p', -2.7, -1.5, 1.0], ['p', -1.3, -2.7, 1.2], ['p', 0.4, -2.9, 1.1], ['p', 1.9, -2.4, 1.15], ['g', -1.0, 2.8], ['f', 0.9, 2.8, 1.2]]);
    for (const [z, half] of [[-1.35, 2.2], [-0.6, 2.65], [0.1, 2.75], [RIDGE, 2.35]]) {
      const row = limb(g, SOIL, 0.2, [-half, 0.02, z], [half, 0.02, z]);
      row.scale.x = 0.75; // lies on its side, so this is its height
      for (let i = 0; i < 6; i++) turnip(g, mix(-half + 0.15, half - 0.15, i / 5), 0.13, z, z === RIDGE ? 0.7 : 1);
    }
  };
  const hops = (a, t, on, speed = 9, height = 0.35) => {
    a.root.position.y = Math.abs(Math.sin(t * speed)) * height * on;
    a.root.rotation.x = 0;
  };
  const waddle = (h, t, on) => {
    h.root.position.y = Math.abs(Math.sin(t * 7)) * 0.06 * on;
    h.root.rotation.z = Math.sin(t * 7) * 0.08 * on;
  };
  // A hedgehog down in the furrow: k = 0 hidden (a bit smaller, so no spikes stick out), 1 popped up.
  const pop = (h, k, size) => {
    h.root.position.y = mix(-0.72, 0.12, k);
    h.root.scale.setScalar(size * mix(0.6, 1, k));
  };
  const laugh = (a, t, k) => { a.look = 0.22 * k + Math.sin(t * 13) * 0.05 * k; };
  // White streaks behind a fast runner.
  const streaks = (g) => {
    const skin = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 });
    const all = [0.35, 0.65, 0.95].map((y, i) => {
      const m = limb(g, skin, 0.022, [-0.35 + i * 0.05, y, 0], [0.3, y, 0]);
      m.castShadow = m.receiveShadow = false;
      return m;
    });
    const home = all.map((m) => m.position.x);
    return (x, z, way, on) => all.forEach((m, i) => {
      m.visible = on > 0.5;
      m.position.x = x - way * (0.95 + i * 0.12) + home[i] * 0.2;
      m.position.z = z;
    });
  };
  return [
    // 1 A sunny morning in the turnip field
    (g) => {
      field(g);
      const c = { hedgehog: hedgehog(g, -2.2, 0, LANE, 1.3, 1.25) };
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.4) / 4.2), on = k > 0 && k < 1 ? 1 : 0, stop = at(t, 4.6, 0.8);
        c.hedgehog.root.position.x = mix(-2.2, 0.1, k);
        waddle(c.hedgehog, t, on);
        c.hedgehog.root.rotation.y = mix(1.3, 0.2, stop);
        c.hedgehog.face = Math.sin(t * 0.8) * 0.45 * stop; // looks at all his turnips
      }) };
    },
    // 2 The hare laughs at short legs
    (g) => {
      field(g);
      const c = { hedgehog: hedgehog(g, -0.95, 0, LANE, 0.7, 1.2), bunny: bunny(g, 2.3, 0, LANE, -1.3, 1.3) };
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 1.6);
        c.bunny.root.position.x = mix(2.6, 0.75, k);
        hops(c.bunny, t, k > 0 && k < 1 ? 1 : 0, 8);
        c.bunny.root.rotation.y = mix(-1.3, -0.65, at(t, 1.8, 0.5));
        const ha = at(t, 2.4, 0.6);
        laugh(c.bunny, t, ha);
        c.bunny.reach = 0.25 * ha;
        c.hedgehog.look = 0.12;
        c.hedgehog.droop = at(t, 3, 1);
      }) };
    },
    // 3 "Let us have a race. I think I can win."
    (g) => {
      field(g);
      const c = { hedgehog: hedgehog(g, -0.95, 0, LANE, 0.6, 1.2), bunny: bunny(g, 0.75, 0, LANE, -0.6, 1.3) };
      return { sky: 'day', ...play(c, (t) => {
        const say = at(t, 0.6, 0.6);
        c.hedgehog.reach = 0.75 * say;
        c.hedgehog.look = 0.25 * say;
        const ha = at(t, 2.4, 0.6);
        laugh(c.bunny, t, ha);
        c.bunny.reach = 0.3 * ha;
        c.bunny.root.position.y = Math.abs(Math.sin(t * 6)) * 0.1 * ha; // laughs so much that he bounces
      }) };
    },
    // 4 At home: a plan for two who look the same
    (g) => {
      island(g, flat, GRASS);
      meadow(g, flat, [['p', -2.8, -0.8, 1.05], ['p', -1.9, -2.1, 1.25], ['p', 2.8, -1.0, 1.05], ['f', -2.4, 1.5, 1.3], ['f', 2.5, 1.4, 1.3], ['g', -0.8, 2.7], ['g', 1.3, 2.5], ['m', 2.0, 0.5]]);
      cottage(g, 0.8, -1.2, -0.1, 1.15);
      const c = { hedgehog: hedgehog(g, -2.4, 0, 1.0, 1.3, 1.25), wife: rename(hedgehog(g, 0.95, 0, 0.95, -0.7, 1.25), 'wife') };
      // The plan: one hedgehog at each end of the field, and the hare in between.
      const plan = thought(g, -1.0, 2.95, 0.2, 0.68, [-0.75, 1.6, 0.8]);
      limb(plan, SOIL, 0.07, [-0.95, -0.42, 0.25], [0.95, -0.42, 0.25]);
      c.left = rename(hedgehog(plan, -0.85, -0.38, 0.4, 0.4, 0.52), 'left');
      c.right = rename(hedgehog(plan, 0.85, -0.38, 0.4, -0.4, 0.52), 'right');
      c.hare = rename(bunny(plan, 0, -0.38, 0.4, 1.2, 0.42), 'hare');
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 2.2);
        c.hedgehog.root.position.x = mix(-2.4, -0.6, k);
        waddle(c.hedgehog, t, k > 0 && k < 1 ? 1 : 0);
        c.hedgehog.root.rotation.y = mix(1.3, 0.7, at(t, 2.4, 0.6));
        c.hedgehog.reach = 0.5 * at(t, 2.8, 0.5);
        plan.show(t, at(t, 3, 1.4));
        c.wife.look = -0.18 * at(t, 5, 0.3) * (1 - at(t, 5.5, 0.4)) + 0.08; // nods
        c.hare.root.position.x = Math.sin(t * 1.4) * 0.35;
        c.hare.root.position.y = -0.38 + Math.abs(Math.sin(t * 6)) * 0.1;
        c.hare.root.rotation.y = mix(-1.2, 1.2, smooth(Math.cos(t * 1.4) * 1.5 + 0.5));
      }) };
    },
    // 5 "Ready, steady, go!" Three steps, and down into the furrow
    (g) => {
      field(g);
      const c = { hedgehog: hedgehog(g, -2.0, 0, 1.3, 1.3, 1.0), bunny: bunny(g, -1.75, 0, 0.62, 1.3, 1.2) };
      const wind = streaks(g);
      return { sky: 'day', ...play(c, (t) => {
        const a = t % 8.4, go = clamp01((a - 1.5) / 2.6), on = go > 0 && go < 1 ? 1 : 0; // at t = 20 the race is on
        const back = at(a, 6.2, 0.6);
        c.bunny.root.position.x = mix(-1.75, 2.35, go);
        c.bunny.root.scale.setScalar(1.2 * Math.max(0.001, 1 - at(a, 5.6, 0.4) + back)); // off, and back to the start
        if (a > 6) c.bunny.root.position.x = -1.75;
        hops(c.bunny, a, on, 11, 0.4);
        c.bunny.root.rotation.y = 1.3;
        c.bunny.droop = on * 0.9; // ears blown back
        wind(c.bunny.root.position.x, 0.62, 1, on);
        const steps = clamp01((a - 1.5) / 0.9), hide = at(a, 2.4, 0.5) * (1 - back);
        c.hedgehog.root.position.set(mix(mix(-2.0, -1.35, steps), -2.0, back), 0, 1.3);
        waddle(c.hedgehog, a * 1.4, steps > 0 && steps < 1 ? 1 : 0);
        c.hedgehog.root.position.y -= hide * 0.46;
        c.hedgehog.root.rotation.y = mix(1.3, 0.35, hide);
      }) };
    },
    // 6 Mrs. Hedgehog pops up: "I am here already!"
    (g) => {
      field(g);
      const c = { bunny: bunny(g, -2.3, 0, 0.75, 1.3, 1.25), wife: rename(hedgehog(g, 1.35, -0.7, 1.25, -0.5, 1.1), 'wife') };
      const wind = streaks(g);
      return { sky: 'day', ...play(c, (t) => {
        const k = clamp01((t - 0.2) / 1.9), on = k > 0 && k < 1 ? 1 : 0, up = at(t, 2.0, 0.35), gasp = at(t, 2.3, 0.3);
        c.bunny.root.position.x = mix(-2.5, -0.2, k);
        hops(c.bunny, t, on, 11, 0.4);
        c.bunny.droop = on * 0.9;
        c.bunny.root.rotation.y = mix(1.3, 0.75, gasp);
        c.bunny.root.position.y += Math.sin(clamp01((t - 2.3) / 0.6) * Math.PI) * 0.5;
        c.bunny.reach = 0.55 * gasp;
        wind(c.bunny.root.position.x, 0.75, 1, on);
        pop(c.wife, up, 1.1);
        c.wife.reach = 0.75 * up;
        c.wife.look = 0.2 * up;
      }, (t) => {
        c.bunny.head.rotation.y += Math.sin(t * 5) * 0.22 * at(t, 3.1, 0.4); // no, no, no
      }) };
    },
    // 7 Again and again, until the hare is too tired to run
    (g) => {
      field(g);
      const c = {
        hedgehog: hedgehog(g, -2.0, -0.7, 1.25, 0.5, 1.05), wife: rename(hedgehog(g, 2.0, -0.7, 1.25, -0.5, 1.05), 'wife'),
        bunny: bunny(g, 1.1, 0, 0.75, -1.3, 1.25),
      };
      const wind = streaks(g), drops = sweat(c.bunny, 0.15, 0.1);
      const LAPS = [1.5, 1.7, 2.0, 2.4]; // each run takes longer
      return { sky: 'dusk', ...play(c, (t) => {
        let lap = 0, left = Math.max(0, t - 0.4);
        while (lap < LAPS.length && left > LAPS[lap]) left -= LAPS[lap++];
        const run = lap < LAPS.length ? clamp01(left / (LAPS[lap] - 0.5)) : 1, way = lap % 2 ? 1 : -1; // odd runs go right
        const tired = at(t, 8.2, 1), on = lap < LAPS.length && run > 0 && run < 1 ? 1 : 0;
        const x = lap < LAPS.length ? mix(-way * 1.1, way * 1.1, run) : 1.1;
        c.bunny.root.position.x = mix(x, 0.1, tired);
        hops(c.bunny, t, on, 10 - lap * 1.5, 0.38 - lap * 0.06);
        c.bunny.root.rotation.y = mix(way * 1.3, 0.1, lap < LAPS.length ? 0 : tired);
        c.bunny.droop = Math.max(on * 0.7, tired);
        c.bunny.look = -0.32 * tired;
        wind(c.bunny.root.position.x, 0.75, way, on && lap < 2 ? 1 : 0);
        drops(t, at(t, 3, 2));
        // Whichever end he reaches, somebody is there already.
        const near = (s) => smooth((s * x - 0.35) / 0.4) * (1 - tired);
        pop(c.hedgehog, Math.max(near(-1) * (t > 0.6 ? 1 : 0), tired), 1.05);
        pop(c.wife, near(1), 1.05); // she stays hidden at the end: the hare must not see two
        c.hedgehog.reach = 0.75;
        c.wife.reach = 0.75;
      }, (t) => {
        c.bunny.body.scale.y *= 1 + Math.sin(t * 7) * 0.03 * at(t, 8.2, 1); // out of breath
      }) };
    },
    // 8 The two hedgehogs walk home together
    (g) => {
      island(g, flat, GRASS);
      meadow(g, flat, [['p', -2.8, -0.9, 1.05], ['p', -1.7, -2.2, 1.25], ['p', 0.0, -2.7, 1.1], ['f', -2.5, 1.5, 1.3], ['f', 2.6, 1.6, 1.3], ['f', 0.6, 2.6, 1.3], ['g', -0.9, 2.7], ['g', 1.7, 2.4]]);
      cottage(g, 1.7, -1.0, -0.3, 1.1);
      const c = {
        hedgehog: hedgehog(g, -1.7, 0, 1.2, 1.1, 1.15), wife: rename(hedgehog(g, -0.7, 0, 1.0, 1.1, 1.15), 'wife'),
        bunny: bunny(g, -1.95, 0, -0.45, 0.45, 1.05),
      };
      const love = heart(g, 0, 0, 0.9, 0.7);
      return { sky: 'dusk', ...play(c, (t) => {
        const k = clamp01((t - 0.4) / 5), on = k > 0 && k < 1 ? 1 : 0, stop = at(t, 5.4, 0.8);
        c.hedgehog.root.position.x = mix(-1.7, 0.05, k);
        c.wife.root.position.x = mix(-0.7, 1.15, k);
        waddle(c.hedgehog, t, on);
        waddle(c.wife, t + 0.25, on);
        c.hedgehog.root.rotation.y = mix(1.1, 0.45, stop);
        c.wife.root.rotation.y = mix(1.1, -0.45, stop);
        c.bunny.droop = 0.9;
        c.bunny.look = -0.15;
        love.position.set(0.6, 1.75 + Math.sin(t * 1.5) * 0.06, 1.1);
        love.scale.setScalar(Math.max(0.001, 0.7 * stop));
      }) };
    },
  ];
});
