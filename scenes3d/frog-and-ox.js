// 3D scenes for 〈青蛙與牛〉: a huge ox, a mother who puffs herself up, and a big POP.
Art3D.add('frog-and-ox', ({ T, smooth, mix, clamp01, group, ball, thought, heart, burst, puffs, rename, play, frog, ox, pond, ripples, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const NEAR = () => ({ y: 3.6, z: 10.8, look: 1.15 });
  const GRASS = '#7fa850';
  // Grass that is flat around the pond at px, pz.
  const shore = (px, pz, rx, rz) => (x, z) => flat(x, z) * 0.5 * smooth((Math.hypot((x - px) / rx, (z - pz) / rz) - 1) / 0.4);
  const PINES = [['p', -2.8, -0.9, 1.05], ['p', -1.9, -2.1, 1.25], ['p', 0.2, -2.8, 1.1], ['p', 2.0, -2.0, 1.2]];
  const place = (g, px, pz, rx, rz, spots, pines = PINES, reeds) => {
    const land = shore(px, pz, rx, rz);
    island(g, land, GRASS);
    meadow(g, land, [...pines, ...spots]);
    pond(g, px, pz, rx, rz, reeds);
  };
  const hops = (k, n, high) => Math.abs(Math.sin(k * Math.PI * n)) * high;
  const SPOTS = [['f', -2.7, 1.2, 1.2], ['f', 2.8, 1.1, 1.2], ['g', -1.3, 2.8], ['g', 1.3, 2.8]];
  // The pond of pages 2 to 5, at the back.
  const home = (g) => place(g, 0.1, -1.05, 1.7, 0.65, SPOTS);
  const MOM = [1.05, 0.95];
  // Mother and her two little ones; children look at her.
  const family = (g) => ({
    frog: frog(g, MOM[0], 0, MOM[1], -0.5, 1.75), frog2: rename(frog(g, -1.35, 0, 0.75, 0.85, 1.05), 'frog2'), frog3: rename(frog(g, -0.75, 0, 1.75, 0.95, 0.95), 'frog3'),
  });
  // How big she has made herself: k = 0 as always, 1 = huge. Wider than high, like a balloon.
  const blow = (a, k, t) => {
    const w = 1.75 * (1 + k * 0.75) * (1 + Math.sin(t * 9) * 0.012 * k);
    a.root.scale.set(w, 1.75 * (1 + k * 0.5), w);
  };
  const no = (a, t, k) => { a.face = Math.sin(t * 7) * 0.45 * k; };
  return [
    // 1 Thump, thump!
    (g) => {
      place(g, 0.55, 0.75, 1.25, 0.8, [['f', -2.5, 1.7, 1.2], ['f', 2.8, 0.2, 1.2], ['g', -1.3, 2.7]], PINES.slice(1), [5.1, 5.5, 5.75]); // room for the ox
      const c = { ox: ox(g, -2.2, 0, -0.5, 1.1, 1.25), frog2: rename(frog(g, 2.2, 0, 1.45, -0.7, 1.0), 'frog2'), frog3: rename(frog(g, 1.2, 0, 2.15, -0.8, 0.9), 'frog3') };
      const rings = ripples(g, 0.25, 0.75, 0.55);
      const dust = [0, 1, 2, 3].map(() => { const d = ball(g, new T.MeshBasicMaterial({ color: '#e8dcb8', transparent: true }), 0.12, 0, 0, 0); d.castShadow = d.receiveShadow = false; return d; });
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 3.6), go = Math.min(1, k * 8, (1 - k) * 8), x = mix(-1.65, -1.35, k), z = mix(-0.38, -0.05, k);
        c.ox.root.position.set(x, 0, z);
        c.ox.root.rotation.y = mix(0.95, 1.1, at(t, 2.8, 0.8));
        c.ox.step(t, 5, go);
        const drink = at(t, 4.4, 1.2);
        c.ox.dip = drink;
        rings(t, at(t, 5.4, 0.8));
        // Every thump lifts the little frogs off the ground.
        const n = (t * 1.6) % 1, thump = Math.sin(n * Math.PI) * go;
        dust.forEach((d, i) => {
          d.position.set(x + (i % 2 ? 0.7 : -0.5), 0.1 + n * 0.15, z + (i > 1 ? 0.75 : 0.35));
          d.scale.setScalar(0.5 + n);
          d.material.opacity = Math.sin(n * Math.PI) * 0.5 * go;
        });
        [c.frog2, c.frog3].forEach((f) => {
          f.root.position.y = thump * 0.16;
          f.look = 0.35 * at(t, 0.8, 0.6) - 0.15 * drink;
          f.open = 0.5 * at(t, 1, 0.5);
        });
      }) };
    },
    // 2 "Mom! We saw a monster!"
    (g) => {
      home(g);
      const c = family(g), idea = thought(g, -1.0, 2.85, -0.4, 0.8, [-1.1, 1.0, 0.9]);
      const beast = ox(idea, -0.1, -0.62, 0.35, 0.75, 0.42);
      beast.root.scale.z *= 0.6;
      c.ox = beast;
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const k = clamp01(t / 2.4), tell = at(t, 2.8, 0.5);
        c.frog2.root.position.set(mix(-2.8, -1.35, k), hops(k, 4, 0.4) + Math.abs(Math.sin(t * 4)) * 0.12 * tell, 0.75);
        c.frog3.root.position.set(mix(-2.3, -0.75, k), hops(k, 4, 0.36) + Math.abs(Math.sin(t * 4 + 1)) * 0.12 * tell, mix(1.6, 1.75, k));
        c.frog2.open = c.frog3.open = tell * (0.8 + Math.sin(t * 5) * 0.2);
        c.frog2.look = c.frog3.look = 0.25;
        c.frog.look = -0.05;
        c.frog.open = 0.4 * at(t, 3.6, 0.6);
        idea.show(t, at(t, 3, 1.4));
      }) };
    },
    // 3 "Was it as big as this?" "Much bigger!"
    (g) => {
      home(g);
      const c = family(g);
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const big = 0.38 * at(t, 1, 2.2), say = at(t, 3.6, 0.6);
        blow(c.frog, big, t);
        c.frog.reach = 0.1 + 0.2 * at(t, 3, 0.6);
        c.frog.look = 0.12 * at(t, 1, 1);
        no(c.frog2, t, say);
        no(c.frog3, t + 0.4, say);
        c.frog2.open = c.frog3.open = 0.35 + 0.6 * say * (0.6 + Math.sin(t * 3) * 0.4);
        c.frog2.look = c.frog3.look = 0.2;
      }) };
    },
    // 4 Bigger, bigger … POP!
    (g) => {
      home(g);
      const c = family(g), pop = burst(g, MOM[0], 1.1, MOM[1] + 0.5, 1.8, '#fff0b0');
      const air = group(g, MOM[0], 0.6, MOM[1]);
      puffs(air, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 }));
      air.traverse((o) => { o.castShadow = o.receiveShadow = false; });
      const skin = air.children[0].material, POP = 5.2;
      return { sky: 'day', view: NEAR, ...play(c, (t) => {
        const big = 0.38 * at(t, 0, 0.8) + 0.3 * at(t, 1.4, 0.9) + 0.32 * at(t, 3.2, 1.2), j = t - POP;
        if (j < 0) blow(c.frog, big, t * (1 + big));
        else {
          // Flat like a balloon, with a little wobble, then slowly round again.
          const flop = Math.exp(-j * 1.6) * Math.cos(j * 11) * 0.3;
          c.frog.root.scale.set(1.75 * (1.35 - flop * 0.5), 1.75 * Math.max(0.2, 0.5 + flop), 1.75 * (1.3 - flop * 0.5));
        }
        c.frog.root.position.y = Math.abs(Math.sin(t * 30)) * 0.015 * at(t, 4, 0.8) * (j < 0 ? 1 : 0);
        c.frog.root.rotation.z = j > 0 ? Math.sin(j * 9) * 0.1 * Math.exp(-j * 1.2) : 0;
        c.frog.droop = j > 0 ? 1 : 0;
        c.frog.sleep = j > 0 ? 0.45 * at(j, 0.2, 0.6) : 0;
        pop(j / 1.2);
        const a = clamp01(j / 1.4);
        air.scale.setScalar(Math.max(0.001, 0.4 + a * 1.2) * (j > 0 && a < 1 ? 1 : 0.001));
        skin.opacity = 0.7 * (1 - a);
        const say = at(t, 0.6, 0.4) * (1 - at(t, POP - 0.4, 0.3)), oh = at(t, POP, 0.3);
        no(c.frog2, t, say);
        no(c.frog3, t + 0.4, say);
        c.frog2.open = c.frog3.open = 0.4 + 0.55 * oh;
        c.frog2.root.position.y = c.frog3.root.position.y = j > 0 && j < 0.6 ? Math.sin((j / 0.6) * Math.PI) * 0.4 : 0;
        c.frog2.look = c.frog3.look = mix(0.3, 0.02, oh);
      }) };
    },
    // 5 "I am a frog, not an ox"
    (g) => {
      home(g);
      const c = {
        frog: frog(g, 0.35, 0, 0.95, -0.05, 1.75), frog2: rename(frog(g, -0.85, 0, 1.35, 0.5, 1.05), 'frog2'), frog3: rename(frog(g, 1.5, 0, 1.45, -0.5, 0.95), 'frog3'),
        ox: ox(g, -2.0, 0, -0.75, 0.6, 0.85),
      };
      const love = heart(g, 0.35, 2.35, 0.9, 0.6);
      return { sky: 'dusk', view: NEAR, ...play(c, (t) => {
        const ha = 0.5 + 0.5 * Math.sin(t * 0.9), jig = (n) => Math.abs(Math.sin(t * 3.2 + n)) * 0.14;
        c.frog.look = 0.08 + 0.12 * ha;
        c.frog.root.position.y = Math.abs(Math.sin(t * 6)) * 0.03 * ha;
        c.frog.open = 0.75;
        c.frog2.root.position.y = jig(0);
        c.frog3.root.position.y = jig(1.2);
        c.frog2.reach = c.frog3.reach = 0.5;
        c.frog2.look = c.frog3.look = 0.2;
        c.ox.look = 0.05;
        love.scale.setScalar(Math.max(0.001, 0.6 * at(t, 1, 0.8) * (1 + Math.sin(t * 2.4) * 0.07)));
        love.position.y = 2.35 + Math.sin(t * 1.4) * 0.06;
      }) };
    },
  ];
});
