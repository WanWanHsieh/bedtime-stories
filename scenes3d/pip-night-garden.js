// 3D scenes for 〈小兔皮普的夜晚花園〉: a tiny seed becomes a flower under the moon.
Art3D.add('pip-night-garden', ({ smooth, mix, clay, group, ball, limb, glow, burst, digging, wateringCan, thought, zzz, play, bunny, moonKid, island, meadow, bigTree, pine, bloom, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const trees = [['p', -2.8, -0.9, 1.05], ['p', -1.6, -2.3, 1.3], ['p', 0.4, -2.7, 1.1], ['p', 2.6, -1.2, 1.1]];
  const grass = [['f', -2.5, 1.5], ['f', 2.6, 1.4], ['g', -0.9, 2.7], ['g', 2.9, 0.4], ['g', 1.7, 2.5], ['m', -2.95, 0.4, 0.9], ['s', 0.2, 2.9, 0.7]];
  const place = (g, more = trees) => {
    island(g, flat);
    meadow(g, flat, [...more, ...grass]);
  };
  const SPOT = [0.75, 1.0]; // where the seed goes
  const heap = (g, size = 1) => ball(g, '#6b4a3a', 0.5 * size, SPOT[0], 0.02, SPOT[1], 1.2, 0.36, 0.9);
  const seed = (g, x, y, z) => ball(g, clay('#d99a45', { emissive: '#8a5a1a', emissiveIntensity: 0.4 }), 0.1, x, y, z, 1, 1.35, 0.8);
  // Two green leaves on a stem.
  const sprout = (parent, x, y, z) => {
    const s = group(parent, x, y, z);
    limb(s, '#6cc081', 0.035, [0, 0, 0], [0, 0.42, 0]);
    for (const k of [-1, 1]) ball(s, '#83d695', 0.17, k * 0.17, 0.47, 0, 1.15, 0.32, 0.65).rotation.z = k * 0.5;
    return s;
  };
  return [
    // 1 "I wonder what you will be"
    (g) => {
      island(g, flat);
      bigTree(g, 0.35, -0.3);
      meadow(g, flat, [['p', -2.8, -0.9, 1.0], ['p', -1.6, -2.3, 1.2], ...grass]);
      const c = { bunny: bunny(g, -1.0, 0, 0.9, 0.5, 1.5) };
      seed(g, 0.45, 0.12, 1.5);
      const shine = glow(g, '#ffe08a', 0.9, 0.5);
      shine.position.set(0.45, 0.15, 1.55);
      // Wonders: a flower? a tree? a pumpkin?
      const idea = thought(g, 0.3, 2.65, 1.1, 0.62, [-0.65, 2.0, 1.0]);
      const guess = [bloom(idea, 0, -0.62, 0.4, 1.1), pine(idea, 0, -0.68, 0.4, 0.62), group(idea, 0, -0.1, 0.45)];
      for (let i = 0; i < 6; i++) ball(guess[2], '#f0913c', 0.3, Math.cos(i * 1.047) * 0.2, 0, Math.sin(i * 1.047) * 0.2, 0.8, 1.05, 0.8);
      limb(guess[2], '#5fae80', 0.05, [0, 0.3, 0], [0.05, 0.44, 0]);
      const size = [1.1, 0.62, 1];
      return { noMoon: true, ...play(c, (t) => {
        shine.material.opacity = 0.4 + Math.sin(t * 2.5) * 0.2;
        const think = at(t, 1.6, 0.8);
        c.bunny.look = mix(-0.25, 0.12, think);
        c.bunny.face = mix(0.35, 0.25, think);
        idea.show(t, at(t, 1.8, 1.4));
        const n = Math.max(0, t - 3.2) / 2.6, now = Math.floor(n) % 3, part = n % 1;
        guess.forEach((o, i) => o.scale.setScalar(Math.max(0.001, i === now ? size[i] * smooth(part * 6) * (1 - smooth((part - 0.88) / 0.12)) : 0)));
      }) };
    },
    // 2 A small hole, the seed, and soil on top
    (g) => {
      place(g);
      const c = { bunny: bunny(g, -0.65, 0, 0.75, 0.6, 1.5) };
      const hole = ball(g, '#3a2620', 0.42, SPOT[0], 0.05, SPOT[1], 1.1, 0.12, 0.85), soil = heap(g), crumbs = digging(g, ...SPOT);
      const s = seed(g, 0, 0, 0);
      return play(c, (t) => {
        const dig = 1 - at(t, 2.6, 0.4), put = at(t, 3.2, 1), cover = at(t, 4.8, 1.6);
        hole.scale.setScalar(Math.max(0.001, at(t, 0.3, 2)));
        hole.scale.y *= 0.12;
        crumbs(t, Math.max(dig, t > 4.7 ? 1 - at(t, 6, 0.4) : 0));
        s.position.set(mix(-0.05, SPOT[0], put), mix(1.0, 0.12, put) + Math.sin(put * Math.PI) * 0.3, mix(1.4, SPOT[1], put));
        s.visible = t > 2.8 && cover < 0.6;
        soil.scale.set(1.2, 0.36, 0.9).multiplyScalar(Math.max(0.001, cover));
        const busy = Math.max(dig, t > 4.7 ? 1 - at(t, 6, 0.4) : 0);
        c.bunny.look = -0.25 + Math.sin(t * 8) * 0.08 * busy;
        c.bunny.face = 0.3;
        c.bunny.reach = busy * (0.25 + Math.sin(t * 8) * 0.2);
      });
    },
    // 3 "Grow, little seed"
    (g) => {
      place(g);
      const c = { bunny: bunny(g, 2.15, 0, 0.6, -0.65, 1.4) };
      heap(g);
      const can = wateringCan(g, 1.28, 1.28, 1.35);
      const lights = [0, 1, 2, 3].map(() => glow(g, '#c9f5a8', 0.4, 0));
      return play(c, (t) => {
        const a = t % 8.5, pour = at(a, 0.8, 0.7) * (1 - at(a, 4.6, 0.7));
        can(t, pour);
        c.bunny.reach = 0.45;
        c.bunny.look = -0.15 - at(a, 5, 0.7) * (1 - at(a, 6.3, 0.6)) * 0.15; // bends down to whisper
        c.bunny.face = -0.2;
        lights.forEach((s, i) => {
          const k = (t * 0.3 + i / 4) % 1;
          s.position.set(SPOT[0] + Math.sin(i * 2.4 + k * 3) * 0.35, 0.3 + k * 0.9, SPOT[1]);
          s.material.opacity = Math.sin(k * Math.PI) * 0.6;
        });
      });
    },
    // 4 "You are here!"
    (g) => {
      place(g);
      const c = { bunny: bunny(g, -0.75, 0, 0.75, 0.55, 1.5) };
      heap(g);
      const s = sprout(g, SPOT[0], 0.12, SPOT[1]), sparks = burst(g, SPOT[0], 0.75, SPOT[1] + 0.2, 0.7, '#d8ffa8');
      let hop = false;
      return play(c, (t) => {
        const up = at(t, 1.2, 1.6);
        s.scale.setScalar(Math.max(0.001, up * (1.5 + Math.sin(up * Math.PI) * 0.2)));
        s.rotation.z = Math.sin(t * 1.6) * 0.06;
        sparks((t - 2.3) / 1);
        if (!hop && t > 2.9) { c.bunny.poke(t); hop = true; }
        const joy = at(t, 2.8, 0.5);
        c.bunny.look = -0.2 * (1 - joy * 0.6);
        c.bunny.face = 0.3;
        c.bunny.open = joy * 0.8;
        c.bunny.reach = joy * 0.5;
      });
    },
    // 5 Taller and taller, then it opens under the bright moon
    (g) => {
      place(g);
      const c = { bunny: bunny(g, -1.05, 0, 0.7, 0.5, 1.4), moonKid: moonKid(g, 2.7, 3.35, -1.6, 0.95) };
      c.moonKid.face = -0.25;
      heap(g);
      const flower = bloom(g, SPOT[0], 0.12, SPOT[1], 1), leaves = sprout(g, SPOT[0], 0.12, SPOT[1]);
      const bud = ball(flower, '#83d695', 0.13, 0, 0.8, 0.02, 0.85, 1.25, 0.85);
      const halo = glow(g, '#ffc4dd', 2.4, 0), sparks = burst(g, SPOT[0], 1.75, SPOT[1] + 0.2, 1, '#ffc4dd');
      return { noMoon: true, ...play(c, (t) => {
        const tall = at(t, 0.3, 4.2), open = at(t, 5, 1.8);
        flower.scale.setScalar(0.45 + tall * 1.55);
        flower.rotation.z = Math.sin(t * 1.1) * 0.03;
        leaves.scale.setScalar(1.3);
        flower.face.scale.setScalar(Math.max(0.001, open * (1 + Math.sin(open * Math.PI) * 0.15)));
        bud.scale.set(0.85, 1.25, 0.85).multiplyScalar(Math.max(0.001, 1 - at(t, 5, 1)));
        halo.position.set(SPOT[0], 1.75, SPOT[1] - 0.2);
        halo.material.opacity = open * 0.45;
        sparks((t - 5.6) / 1.2);
        c.moonKid.warm = open;
        c.bunny.look = -0.15 + tall * 0.25 + open * 0.05;
        c.bunny.face = 0.3;
        c.bunny.reach = open * 0.4;
      }) };
    },
    // 6 Good night, Pip. Good night, little flower.
    (g) => {
      place(g);
      const c = { bunny: bunny(g, -0.75, 0, 0.8, 0.3, 1.45), moonKid: moonKid(g, 2.7, 3.35, -1.6, 0.95) };
      c.moonKid.face = -0.25;
      heap(g);
      const flower = bloom(g, SPOT[0], 0.12, SPOT[1], 1.85);
      const scent = Array.from({ length: 7 }, () => glow(g, '#ffc4dd', 0.3, 0));
      const z = zzz(g, -0.45, 2.45, 0.9, 0.75);
      return { noMoon: true, ...play(c, (t) => {
        const off = at(t, 2.4, 2.4);
        c.bunny.look = 0.12 * (1 - off);
        c.bunny.face = 0.3 * (1 - off);
        c.bunny.sleep = off;
        c.moonKid.sleep = at(t, 5.5, 2);
        c.moonKid.look = -0.12;
        flower.rotation.z = Math.sin(t * 0.8) * 0.04 + 0.05;
        scent.forEach((s, i) => {
          const k = (t * 0.16 + i / 7) % 1;
          s.position.set(SPOT[0] + Math.sin(i * 2.4 + k * 4) * (0.3 + k * 0.5), 1.7 + k * 1.1, SPOT[1] + 0.2);
          s.material.opacity = Math.sin(k * Math.PI) * 0.55;
        });
        z(t, at(t, 4.6, 1));
      }) };
    },
  ];
});
