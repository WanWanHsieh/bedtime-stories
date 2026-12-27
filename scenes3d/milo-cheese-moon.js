// 3D scenes for 〈小老鼠米羅和起司月亮〉: a hungry little mouse thinks the moon is cheese.
Art3D.add('milo-cheese-moon', ({ T, COL, smooth, mix, mesh, group, ball, limb, zzz, play, owl, mouse, moonKid, cheese, thought, rename, yawner, island, meadow, bigTree, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const grass = [['g', -0.8, 2.6], ['g', 2.5, 1.1], ['f', -2.5, 1.3], ['f', 2.1, 2.1], ['f', 0.5, 2.8], ['m', -2.9, 0.2, 0.9], ['s', 1.3, 2.4, 0.8]];
  const moon = (g, x = 2.7, y = 3.2, size = 0.95) => {
    const m = moonKid(g, x, y, -1.6, size);
    m.face = -0.3;
    return m;
  };
  // Milo's home: a little hill with a round door.
  const home = (g, x, z) => {
    const h = group(g, x, 0, z);
    ball(h, '#4f9474', 1.05, 0, 0, 0, 1.15, 1.05, 0.9);
    const door = group(h, -0.12, 0.42, 0.86);
    door.rotation.set(-0.15, -0.12, 0);
    ball(door, '#8a6244', 0.46, 0, 0, 0, 1, 1.05, 0.22);
    ball(door, '#2b2030', 0.35, 0, -0.02, 0.05, 1, 1.05, 0.22);
    for (const [a, b] of [[0.5, 0.8], [-0.55, 0.75], [0.1, 1.08]]) ball(h, '#f3b6d0', 0.06, a, b, 0.55 - Math.abs(a) * 0.2);
  };
  // High above the forest: only the top of the tall tree is near.
  const treetop = (g) => {
    const low = group(g, 0, -2.6, 0);
    island(low, flat);
    meadow(low, flat, [['p', -2.7, 0.6, 1.0], ['p', 2.5, 0.3, 1.15], ['p', 1.8, 1.6, 0.95], ['p', -1.7, 1.9, 0.9], ['p', 2.6, -1.4, 1.2]]);
    bigTree(low, -2, 0);
  };
  return [
    // 1 "That is a ball of cheese!"
    (g) => {
      island(g, flat);
      meadow(g, flat, [['p', -2.7, -0.9, 1.1], ['p', -1.7, -2.1, 1.35], ['p', 0.2, -2.6, 1.05], ...grass]);
      const c = { mouse: mouse(g, -0.9, 0, 1.0, 0.45, 1.75), moonKid: moon(g) };
      const idea = thought(g, 0.75, 2.35, 0.9, 0.55, [-0.45, 1.75, 1.0]);
      const ball3 = cheese(idea, 0, 0, 0.5, 0.72);
      return { noMoon: true, ...play(c, (t) => {
        c.mouse.look = 0.32 * at(t, 0.4, 1);
        c.mouse.reach = 0.55 * at(t, 1.6, 0.7);
        idea.show(t, at(t, 1.8, 1.6));
        ball3.rotation.y = Math.sin(t * 0.7) * 0.5;
      }) };
    },
    // 2 Climbs a tall tree, up and up
    (g) => {
      island(g, flat);
      const tree = bigTree(g, -1.75, 0.35);
      meadow(g, flat, [['p', -2.7, -0.7, 0.95], ['p', 2.4, -1.2, 0.9], ...grass]);
      const c = { mouse: mouse(tree, 1.7, 0.1, -0.1, Math.PI, 1.05), moonKid: moon(g) };
      return { noMoon: true, ...play(c, (t) => {
        // Up the trunk in little pulls, then out on the branch and a look at the moon.
        const up = Math.min(1, t / 6.5), pull = up + Math.sin(up * 60) * 0.008 * (up < 1 ? 1 : 0), out = at(t, 6.6, 1.6);
        c.mouse.root.position.set(mix(1.72, 0.72, out), mix(mix(0.05, 1.75, pull), 2.1, at(t, 6.4, 0.7)), mix(mix(-0.05, -0.2, up), -0.05, out));
        c.mouse.root.rotation.y = Math.PI * (1 - out) + 0.55 * out;
        c.mouse.root.rotation.z = up < 1 ? Math.sin(t * 9) * 0.09 : 0;
        c.mouse.reach = up < 1 ? 0.75 + Math.sin(t * 9) * 0.2 : 0.75 * (1 - out);
        c.mouse.look = 0.25 * out;
      }) };
    },
    // 3 At the top he stretches out his paws, but the moon is far away
    (g) => {
      treetop(g);
      const c = { mouse: mouse(g, -0.1, 2.14, -1.0, 0.6, 1.2), moonKid: moon(g, 2.95, 3.35, 0.85) };
      return { noMoon: true, ...play(c, (t) => {
        const tries = Math.max(0, Math.sin((t - 0.6) * 1.5)), sad = at(t, 6.4, 1.2);
        const k = t > 0.6 ? tries * (1 - sad) : 0;
        c.mouse.reach = 0.35 * (1 - sad) + k * 0.65;
        c.mouse.look = 0.3 * (1 - sad) + k * 0.12 - sad * 0.22;
        c.mouse.droop = sad;
      }, (t) => {
        const k = t > 0.6 ? Math.max(0, Math.sin((t - 0.6) * 1.5)) * (1 - at(t, 6.4, 1.2)) : 0;
        c.mouse.body.scale.y *= 1 + k * 0.14; // on tiptoe
        c.mouse.body.rotation.x = k * 0.12;
      }) };
    },
    // 4 Owl comes by and explains
    (g) => {
      treetop(g);
      const c = { mouse: mouse(g, 0.05, 2.14, -1.0, -0.3, 1.15), owl: owl(g, -1.2, 1.5, -0.95, 0.5, 0.95), moonKid: moon(g, 2.95, 3.35, 0.85) };
      return { noMoon: true, ...play(c, (t) => {
        const land = at(t, 0.1, 2.6);
        c.owl.root.position.set(mix(-4.6, -1.22, land), mix(3.4, 1.48, land) + Math.sin(land * Math.PI) * 0.35, mix(1.2, -0.95, land));
        c.owl.root.rotation.y = mix(1.2, 0.55, land);
        c.owl.fly = 1 - at(t, 2.2, 0.6);
        // "It is made of rock": Milo turns from Owl to the moon and back.
        const toMoon = at(t, 4.2, 1) * (0.5 + 0.5 * Math.sin((t - 5) * 0.8));
        c.mouse.face = mix(-0.55, 0.85, toMoon);
        c.mouse.look = 0.1 + toMoon * 0.2;
        c.owl.look = 0.05;
      }) };
    },
    // 5 Home with a big yawn
    (g) => {
      island(g, flat);
      home(g, 1.85, -0.3);
      meadow(g, flat, [['p', -2.7, -0.8, 1.05], ['p', -1.6, -2.2, 1.3], ['p', 0.2, -2.6, 1.1], ...grass]);
      for (let i = 0; i < 6; i++) ball(g, COL.path, 0.17, -2.1 + i * 0.62, 0.05, 1.25 - i * 0.07, 1.25, 0.25, 0.85);
      const c = { mouse: mouse(g, -2.2, 0, 1.2, 1.1, 1.35), moonKid: moon(g, 0.35, 3.3, 0.8) };
      c.moonKid.sleep = 1;
      const yawn = yawner(c.mouse.head, -0.13, 0.33, 0.075);
      return { noMoon: true, ...play(c, (t) => {
        const go = Math.min(1, Math.max(0, (t - 0.4) / 7)), walking = go > 0 && go < 1;
        c.mouse.root.position.set(mix(-2.2, 0.95, go), walking ? Math.abs(Math.sin(t * 6)) * 0.07 : 0, mix(1.3, 0.95, go));
        c.mouse.root.rotation.y = mix(1.1, 0.35, at(t, 7.2, 0.8));
        c.mouse.root.rotation.z = walking ? Math.sin(t * 6) * 0.05 : 0;
        const again = (t - 8.4) % 5.3; // and every now and then at the door
        const k = Math.max(at(t, 2.6, 0.6) * (1 - at(t, 4.2, 0.6)), t > 8.4 ? at(again, 0, 0.6) * (1 - at(again, 1.6, 0.6)) : 0);
        yawn(k);
        c.mouse.look = k * 0.3;
        c.mouse.sleep = Math.max(k * 0.9, at(t, 10.4, 1) * 0.5);
      }) };
    },
    // 6 A dream of a moon made of cheese
    (g) => {
      island(g, flat);
      home(g, -2.0, -0.7);
      meadow(g, flat, [['p', -0.6, -2.5, 1.1], ['p', 2.6, -1.1, 1.1], ['f', -2.5, 1.5], ['f', 2.4, 1.6], ['g', 0.9, 2.6], ['g', -1.7, 2.3], ['m', 2.9, 0.4, 0.9]]);
      const c = { mouse: mouse(g, -0.75, 0, 1.0, 0.3, 1.5) };
      c.mouse.sleep = 1;
      const dream = thought(g, 1.45, 2.65, 0.4, 0.95, [-0.35, 1.5, 0.9]);
      const big = cheese(dream, 0.28, 0.05, 0.6, 0.62);
      const little = rename(mouse(dream, -0.72, -0.55, 0.55, 0.9, 0.72), 'little');
      const z = zzz(g, -1.2, 1.75, 0.9, 0.5);
      const scene = play(c, (t) => {
        dream.show(t, at(t, 0.6, 2));
        // He ate and ate: the cheese gets smaller bite by bite, and then there is a new one.
        const a = Math.max(0, t - 3) % 12, bites = Math.min(5, Math.floor(a / 1.6));
        const fresh = a > 10.4 ? smooth((a - 10.4) / 1.2) : 0;
        big.scale.setScalar(mix(1 - bites * 0.11, 1, fresh));
        big.rotation.y = Math.sin(t * 0.5) * 0.4;
        little.look = 0.08;
        little.reach = 0.35 + (a < 9 ? Math.abs(Math.sin((a / 1.6) * Math.PI)) * 0.25 : 0);
        little.update(t);
        z(t, 1);
      });
      scene.on.little = (t) => little.poke(t);
      return { noMoon: true, ...scene };
    },
  ];
});
