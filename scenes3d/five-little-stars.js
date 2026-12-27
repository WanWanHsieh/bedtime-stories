// 3D scenes for 〈五顆小星星〉: one by one the stars float down to their cloud beds.
Art3D.add('five-little-stars', ({ smooth, mix, clay, group, zzz, play, starKid, moonKid, puffs, rename, yawner, island, meadow, flat }) => {
  const at = (t, start, takes = 2) => smooth((t - start) / takes);
  const AIR = [[-2.75, 2.2], [-1.3, 2.7], [0.1, 3.45], [1.55, 2.75], [2.95, 3.35]];
  const BED = [[-2.35, 0.95], [-1.2, 1.55], [0.05, 1.75], [1.3, 1.5], [2.4, 0.9]];
  const REST = 0.62; // height of a star lying in its bed
  // asleep = how many are already in bed; goes = the one that yawns and flies down now (-1: nobody).
  // extra(g) may add more characters; more(t, stars) runs before the stars move.
  const night = (asleep, goes, { extra = () => ({}), more, still } = {}) => (g) => {
    island(g, flat);
    meadow(g, flat, [['p', -2.6, -1.1, 1.0], ['p', -1.5, -2.2, 1.2], ['p', 0.2, -2.7, 1.05], ['p', 1.8, -2.1, 1.2], ['p', 2.8, -1.0, 0.95], ['f', -0.7, 2.75], ['f', 0.8, 2.75], ['g', -2.0, 2.3], ['g', 2.1, 2.3], ['m', -0.6, 0.3, 0.8]]);
    const soft = clay('#dcdcff', { roughness: 1, emissive: '#8f8fd0', emissiveIntensity: 0.15 });
    BED.forEach(([x, z]) => {
      const b = group(g, x, 0.2, z);
      b.scale.set(0.5, 0.36, 0.5);
      puffs(b, soft);
    });
    const stars = AIR.map(([x, y], i) => rename(starKid(g, x, y, 0.2, 0.8, 'happy', false), `star${i}`));
    const cast = { ...Object.fromEntries(stars.map((s, i) => [`star${i}`, s])), ...extra(g) };
    const yawn = goes >= 0 ? yawner(stars[goes].body, -0.07, 0.2, 0.06) : null;
    const z = stars.map((_, i) => (i <= Math.max(asleep - 1, goes) ? zzz(g, BED[i][0] + 0.25, 1.1, BED[i][1], 0.42) : null));
    // The moon is a character here: it only shows up on page 6.
    return { noMoon: true, ...play(cast, (t, calm) => {
      stars.forEach((s, i) => {
        const inBed = i < asleep, down = inBed ? 1 : i === goes ? at(t, 3.6, 3) : 0;
        const [ax, ay] = AIR[i], [bx, bz] = BED[i];
        // The ones who are awake play: they swing round their place in the sky.
        const play1 = (1 - down) * (still ? 0.25 : 1);
        s.root.position.set(
          mix(ax, bx, down) + Math.sin(t * 0.9 + i * 1.7) * 0.22 * play1,
          mix(ay, REST, down) + Math.cos(t * 1.1 + i * 2.3) * 0.18 * play1 + Math.sin(down * Math.PI) * 0.25,
          mix(0.2, bz, down),
        );
        s.sleep = inBed ? 1 : i === goes ? at(t, 3, 0.8) : 0;
        s.bright = mix(calm ? 1 : 1 + Math.sin(t * 2.6 + i * 2) * 0.25, 0.4, s.sleep);
        s.bob = 0.08 - s.sleep * 0.055;
        z[i]?.(t, inBed ? 1 : at(t, 6.8, 1));
      });
      more?.(t, stars, cast);
    }, (t) => {
      stars.forEach((s) => (s.body.rotation.x = -0.3 * s.sleep));
      if (!yawn) return;
      const k = at(t, 1.2, 0.6) * (1 - at(t, 2.8, 0.6));
      yawn(k);
      stars[goes].smile.visible = k < 0.1;
      if (goes === 3) stars[3].body.rotation.z += Math.sin(t * 9) * 0.3 * at(t, 3.6, 0.3) * (1 - at(t, 5.6, 0.5)); // waves good night
    }) };
  };
  const moon = (x, y) => (g) => ({ moonKid: moonKid(g, x, y, -1.4, 1.05) });
  return [
    // 1 Five little stars twinkled and played all night
    night(0, -1),
    // 2–5 One after the other yawns and goes to sleep
    night(0, 0),
    night(1, 1),
    night(2, 2),
    night(3, 3),
    // 6 All alone, until the big moon smiles
    night(4, -1, {
      extra: moon(-0.1, 2.9),
      still: true,
      more: (t, stars, { moonKid: m }) => {
        const glad = at(t, 3.4, 1);
        stars[4].sad = 1 - glad;
        stars[4].bright = 0.6 + glad * 0.6;
        stars[4].root.position.x -= glad * 0.75; // "Come, little star"
        m.face = 0.4;
        m.look = -0.1;
        m.warm = glad;
      },
    }),
    // 7 "Good night, moon." Now all five are asleep
    night(4, 4, {
      extra: moon(-0.1, 2.9),
      still: true,
      more: (t, stars, { moonKid: m }) => {
        m.face = 0.3 * (1 - at(t, 6, 1.5));
        m.look = -0.15;
        m.sleep = at(t, 8, 2);
      },
    }),
  ];
});
