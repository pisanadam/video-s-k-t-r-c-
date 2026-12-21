  const sm = x => x * x * (3 - 2 * x);
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  const pk = (i, p, col, s, op) => { const m = prt[i]; m.visible = true; m.position.copy(p); m.scale.setScalar(s); m.material.color.set(col); m.material.opacity = op; };
  const place = (c, i, x, y, z, yw) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(LQ(i, x, y, z)); c.root.rotation.y = yw; };
  const fw = c => V3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y));
  const putS = (g, p, yw) => { g.visible = true; g.position.copy(p); g.rotation.set(0, yw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.hd.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); return u; };
  const seatS = u => { u.lL.rotation.set(-Math.PI / 2, 0, 0); u.lR.rotation.set(-Math.PI / 2, 0, 0); };
  const noseS = (u, k = 0) => { u.aL.rotation.set(-2.3, 0, .55); u.mo.scale.set(u.ms.x * .6, u.ms.y * .6, u.ms.z); u.hd.rotation.z = Math.sin(t * 9 + k) * .12; };
  const runS = (u, k = 0) => { u.lL.rotation.x = Math.sin(t * 14 + k) * .8; u.lR.rotation.x = -Math.sin(t * 14 + k) * .8; u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); };
  const nose = c => { c.armL.rotation.x = -2.4; c.armL.rotation.z = -.45; };
  const butt = c => { c.root.updateMatrixWorld(true); return held(c, 0, .55, -.25); };
  const fartFX = (F0, src, spread, op = 1) => { const ee = t - F0; if (ee < 0) return;
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set(i % 2 ? '#9ccf5a' : '#8a7a2a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.3 + qq * 2.2); r.material.opacity = .85 * (1 - qq); });
    const gf = seg(t, F0, F0 + 2.4); fC.forEach((m, j) => { if (j > 44) return; m.visible = true; m.position.copy(src).add(V3((hash(j) - .5) * spread * 2 * gf + Math.sin(t * .7 + j) * .12, -.4 + hash(j * 3) * 2.6 * gf, (hash(j * 5) - .5) * spread * 2 * gf + Math.cos(t * .6 + j) * .12)); m.scale.setScalar(.22 + .3 * hash(j * 7) + .3 * gf); m.material.opacity = .2 * Math.min(1, gf * 3) * op * (1 - .8 * seg(t, F0 + 3.5, F0 + 5)); }); };
  const walkTo = (c, p0, p1, a, b, yEnd) => { const k = sm(seg(t, a, b)); c.root.position.copy(p0.clone().lerp(p1, k)); if (k > 0 && k < 1) { c.root.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z); c.walk(t, 12, .9); } else if (k >= 1) c.root.rotation.y = yEnd; return k; };
  netA.visible = netB.visible = false;
  const inS = t > STRT;
  klSt.visible = inS;
  if (!inS) { hom.visible = true; lights('#c8d8ff', null, .9, .7, LQ(9, -2, 4.5, -2), LQ(9, 0, 0, 2)); calP.material = calM[0]; tblG.visible = false; flw.forEach(([sg]) => sg.visible = false); }
  else lights('#8fd0ff', fogS, 1.0, .9, st(-6, 14, 8), st(0, 0, -2));
  const wear = t > KWEAR + .5; klParts.forEach(m => m.visible = wear); klCape.visible = t > KCAPE + .9; klHeld.visible = false; klTow.visible = false;
  A.root.visible = true; A.root.rotation.order = 'YXZ'; A.face('happy');
  const hip = () => { A.armL.rotation.set(0, 0, -.45); A.armR.rotation.set(0, 0, .45); };
  klCape.rotation.set(.12 + .05 * Math.sin(t * 3), 0, 0);
  if (!inS) {
    A.root.position.copy(LQ(9, -1.9, 0, 2.0)); A.root.rotation.y = Math.PI;
    if (t < KFIND) { A.face('sneaky'); A.armR.rotation.set(-.9, 0, .2); A.body.rotation.x = .25 * Math.sin(Math.min(1, t / 1.5) * Math.PI / 2); A.root.rotation.y = Math.PI - .9; }
    else if (t < KWEAR) { A.face('shock'); A.armL.rotation.set(-3.0, 0, .2); A.armR.rotation.set(-3.0, 0, -.2); A.root.rotation.y = Math.PI - .9 * (1 - sm(seg(t, KFIND, KFIND + .4))); const hp = H2(A); klHeld.visible = true; klHeld.position.copy(hp).add(V3(0, .5, -.2)); klHeld.rotation.set(0, Math.PI + Math.sin(t * 3) * .2, 0); }
    else if (t < KCAPE) { const k = seg(t, KWEAR, KWEAR + .8); A.root.rotation.y = Math.PI + (k < 1 ? k * 18.85 : 0); A.root.position.y += .3 * Math.sin(Math.min(1, k) * Math.PI); A.face(k < 1 ? 'shock' : 'happy'); if (k >= 1) hip(); if (k < 1) for (let j = 0; j < 14; j++) { const a = t * 9 + j * .45; pk(j, A.root.position.clone().add(V3(Math.cos(a) * .7, .2 + j * .12, Math.sin(a) * .7)), '#ffe14a', .05, 1); } }
    else if (t < MIRR) { hip(); A.face('happy'); const k = sm(seg(t, KCAPE, KCAPE + .9)); if (k < 1) { klTow.visible = true; const p0 = LQ(9, -1.0, .7, 2.0), p1 = A.root.position.clone().add(V3(0, 1.0, .18)); klTow.position.copy(p0.lerp(p1, k)); klTow.position.y += Math.sin(k * Math.PI) * .9; klTow.rotation.set(k * 6, k * 4, 0); } }
    else { A.root.rotation.y = Math.PI * (1 - sm(seg(t, MIRR, MIRR + .5))); hip(); A.face('happy'); A.body.rotation.x = -.08; if (t > KSHOUT - .1) { A.armR.rotation.set(-3.0, 0, -.1); A.face('talk'); if (Math.floor(t * 7) % 2) A.face('happy'); } if (t > 10.3) A.face('happy'); }
  } else {
    let p = klPath(t); A.root.position.copy(klSt.localToWorld(p.clone()));
    const yToTree = Math.atan2(3 - 1.5, -2.5 + .5);
    if (t < 12.2) { const k = sm(seg(t, STRT + .2, 12.2)); const q = new THREE.Vector3(-1, 0, 6.6).lerp(KP0, k); A.root.position.copy(klSt.localToWorld(q)); A.root.rotation.y = Math.atan2(KP0.x + 1, KP0.z - 6.6); if (k < 1) { A.walk(t, 16, 1.0); } A.face('happy'); }
    else if (t < 14.5) { A.root.rotation.y = yToTree; A.face('shock'); A.armR.rotation.set(-2.2, 0, 0); }
    else if (t < JUMP) { A.root.rotation.y = yToTree; hip(); A.face('sneaky'); A.root.position.y -= .12 * seg(t, 14.5, 15.0); A.body.rotation.x = .15; }
    else if (t < FLOP) { const k = seg(t, JUMP, FLOP); A.root.rotation.y = yToTree; A.root.position.y += Math.sin(k * Math.PI) * .7; A.armL.rotation.set(-3.0, 0, .1); A.armR.rotation.set(-3.0, 0, -.1); A.face('happy'); A.root.rotation.x = 1.4 * k; }
    else if (t < 19.9) { A.root.rotation.y = yToTree; A.root.rotation.x = 1.45; A.root.position.y += .14; A.root.position.add(V3(Math.sin(yToTree) * .5, 0, Math.cos(yToTree) * .5)); A.armL.rotation.set(-3.0, 0, .2); A.armR.rotation.set(-3.0, 0, -.2); A.face(t < 19.4 ? 'scared' : 'sneaky'); if (t < 18.2) for (let s = 0; s < 3; s++) { const a = t * 5 + s * 2.1; pk(s, A.root.position.clone().add(V3(Math.cos(a) * .3 + Math.sin(yToTree) * .9, .6, Math.sin(a) * .3 + Math.cos(yToTree) * .9)), '#ffe14a', .07, 1); } }
    else if (t < ROCK) { A.root.rotation.y = yToTree; A.root.rotation.x = 1.45 * (1 - sm(seg(t, 19.9, 20.4))); A.face(t < FART ? 'sneaky' : 'shock'); A.body.scale.set(t < FART ? 1.06 + .03 * Math.sin(t * 40) : 1, 1, t < FART ? 1.1 : 1); A.armL.rotation.set(-.6, 0, .4); A.armR.rotation.set(-.6, 0, -.4); }
    else if (t < 31.4) { const p2 = klPath(t + .05), d = p2.clone().sub(p); A.root.rotation.y = Math.atan2(d.x, d.z) || yToTree; A.root.rotation.x = 1.25; A.armL.rotation.set(-3.0, 0, .1); A.armR.rotation.set(-3.0, 0, -.1); A.legL.rotation.x = .1; A.legR.rotation.x = -.1; A.face('happy'); klCape.rotation.set(1.25 + .25 * Math.sin(t * 22), 0, .15 * Math.sin(t * 13));
      if (t > 25.9 && t < CIRC) { A.root.rotation.y = Math.atan2(3 - KCAT.x, -3 - KCAT.z); A.root.rotation.x = .2; A.armR.rotation.set(-2.2, 0, 0); A.armL.rotation.set(-2.2, 0, 0); klCape.rotation.set(.5 + .1 * Math.sin(t * 9), 0, 0); }
      if (t > 30.3) { const k = seg(t, 30.3, 31.4); A.root.rotation.x = 1.25 * (1 - k); } }
    else { A.root.rotation.y = Math.atan2(-1.6, .9); A.face('happy'); hip(); if (t > CLAP && t < MOMK + 1.0) { A.armR.rotation.set(-3.0, 0, -.1); } if (t > MOMK + .6) A.face('sneaky'); }
    if (t > ASH) { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); A.head.rotation.x = .2 * Math.max(0, Math.sin(t * Math.PI * 2)); }
    // kedi
    cat2.visible = true; cat2.rotation.set(0, 0, 0); cat2.scale.setScalar(1.2);
    if (t < CATG) { cat2.position.copy(st(2.75, 4.11, -3)); cat2.rotation.y = Math.PI * .8 + Math.sin(t * 2) * .2; cat2.position.x += .02 * Math.sin(t * 40); }
    else { A.root.updateMatrixWorld(true); const hp = held(A, 0, 1.55, .45); cat2.position.copy(hp).add(V3(0, -.15, 0)); cat2.rotation.y = A.root.rotation.y; if (t > 31.4) cat2.position.copy(held(A, .45, .95, .3)); }
    // kalabalık
    for (let i = 0; i < 6; i++) { const g = stud[i]; const px = -5 + (i % 3) * 1.1, pz = .5 + Math.floor(i / 3) * 1.1; const yw = Math.atan2(1.8 - px, -1 - pz); const u = putS(g, st(px, 0, pz), yw);
      if (t > 12.3 && t < LAUGH) { u.aR.rotation.set(-2.4, 0, 0); u.mo.scale.set(u.ms.x, u.ms.y * 2.5, u.ms.z); }
      if (t > LAUGH && t < FART) { u.mo.scale.set(u.ms.x * 1.4, u.ms.y * (Math.floor(t * 8 + i) % 2 ? 4 : 2), u.ms.z); g.position.y += Math.abs(Math.sin(t * 12 + i)) * .12; u.aL.rotation.set(-.4, 0, .6); u.aR.rotation.set(-.4, 0, -.6); g.rotation.x = -.15; }
      if (t > FART && t < CLAP) { u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.6, 0, .4); u.aR.rotation.set(-2.6, 0, -.4); }
      if (t > CLAP && t < MOMK + 1) { const c = Math.sin(t * 22 + i); u.aL.rotation.set(-1.4, 0, -.3 + c * .35); u.aR.rotation.set(-1.4, 0, .3 - c * .35); g.position.y += Math.abs(Math.sin(t * 9 + i)) * .1; } }
    if (t > CLAP && t < 33.0) for (let j = 0; j < 30; j++) { const x = (hash(j) - .5) * 8, y = 6 - ((t - CLAP) * 2.2 + hash(j * 3) * 5) % 6, z = -1 + hash(j * 7) * 4; pk(10 + j, st(x, y, z), ['#ff4a4a', '#ffd84a', '#4aa8ff', '#9ccf5a'][j % 4], .07, 1); }
    // osuruk izi
    if (t > 21.0 && t < 31.4) for (let j = 0; j < 9; j++) { const tt = t - j * .12; const q = klSt.localToWorld(klPath(tt)); pk(40 - j * 0 + (j % 6), q.add(V3(0, .6, 0)), '#9ccf5a', .2 + j * .05, .55 * (1 - j / 9)); }
  }
  // anne
  let hM = null; if (t > MOMK) { const u = putS(mom, LQ(22, 0, 0, 0), 0); walkTo({ root: mom, walk: () => { u.lL.rotation.x = Math.sin(t * 14) * .8; u.lR.rotation.x = -Math.sin(t * 14) * .8; } }, st(-1, 0, 6.8), st(-.4, 0, 2.1), MOMK, MOMK + 1.2, Math.atan2(1.4 + .4, .6 - 2.1));
    if (t > SAY && t < ASH - .2) { u.mo.scale.set(u.ms.x, u.ms.y * (Math.floor(t * 7) % 2 ? 4 : 1), u.ms.z); u.aR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); u.aL.rotation.set(0, 0, 1.0); }
    hM = mom.position.clone().add(V3(0, 1.2, 0)); }
  const bt = butt(A), hA = H2(A), fA = fw(A);
  if (inS && t < ROCK + .4) fartFX(FART, bt, 2.0, .9);
  // kamera
  const face = () => { cam.copy(hA).add(fA.clone().multiplyScalar(.95)).add(V3(-.3, -.3, 0)); look.copy(hA).add(V3(0, -.3, 0)); fov = 60; };
  if (t < KWEAR) { cam.copy(LQ(9, -.2, 1.6, .3)); look.copy(LQ(9, -1.5, 1.0, 2.0)); fov = 56; if (t > KFIND) { cam.copy(LQ(9, -1.4, 1.5, .6)); look.copy(LQ(9, -1.9, 1.7, 2.0)); fov = 58; } }
  else if (t < MIRR) { cam.copy(LQ(9, -.6, 1.5, .2)); look.copy(LQ(9, -1.7, 1.0, 2.0)); fov = 56; }
  else if (t < STRT) { cam.copy(LQ(9, -2.0, 1.5, 3.3)); look.copy(LQ(9, -1.9, 1.15, 2.0)); fov = 62; }
  else if (t < 12.2) { cam.copy(st(-6, 2.5, -3)); look.copy(st(-.5, 1, 3)); fov = 58; }
  else if (t < 14.4) { cam.copy(st(4.6, 1.0, .8)); look.copy(st(2.75, 4.0, -3)); fov = 56; }
  else if (t < 16.3) { cam.copy(st(3.6, 1.2, 1.4)); look.copy(st(1.5, .9, -.6)); fov = 58; }
  else if (t < LAUGH) { cam.copy(st(.6, 1.0, 1.0)); look.copy(st(1.9, .3, -.9)); fov = 56; }
  else if (t < 19.5) { cam.copy(st(-1.2, 1.5, -1.2)); look.copy(st(-3.9, 1.0, 1.0)); fov = 60; }
  else if (t < ROCK) { cam.copy(st(-3.2, 2.0, 4.0)); look.copy(st(1.5, 1.2, -.5)); fov = 58; }
  else if (t < 25.9) { cam.copy(st(-4, 3, 4.5)); look.copy(A.root.position); fov = 55; }
  else if (t < CIRC) { cam.copy(st(.9, 3.9, .6)); look.copy(st(2.75, 4.0, -2.6)); fov = 56; }
  else if (t < 30.4) { const p = A.root.position; cam.copy(p).add(V3(-2.6, 1.0, 3.2)); look.copy(p); fov = 55; }
  else if (t < SAY - .1) { cam.copy(st(-1.5, 2.2, 7)); look.copy(st(-.5, 1, 1)); fov = 58; }
  else if (t < ASH) { const yw = mom.rotation.y; cam.copy(hM).add(V3(Math.sin(yw), 0, Math.cos(yw)).multiplyScalar(1.4)); look.copy(hM).add(V3(0, -.05, 0)); fov = 52; }
  else face();
  if ((t > FART && t < FART + .6) || (t > FLOP && t < FLOP + .3) || (t > ROCK && t < ROCK + .4)) shk = Math.max(shk, .12);
  if (t > KWEAR + .3 && t < KWEAR + .6) { fl = Math.max(fl, .6); fcol = '#fff'; }
  if (t > ROCK + .4 && t < 31.4) fC.forEach(m => m.visible = false);
