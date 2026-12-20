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
  netA.visible = netB.visible = false; gym.visible = true; stg.visible = true; stg.position.copy(LQ(7, 0, 0, 0));
  lights('#20242a', null, 1.0, .7, LQ(7, 3, 9, 4), LQ(7, 0, 0, 0));
  const P = LQ(7, 2.5, .5, 6), Q = (x, y, z) => LQ(7, x, y, z);
  const hussM = (u, k, amp) => { const b = Math.max(0, Math.sin(t * Math.PI * 4 + k)); u.hd.rotation.x = -.35 * b * amp; u.aL.rotation.set(-1.4 - .7 * b * amp, 0, .4); u.aR.rotation.set(-1.4 - .7 * b * amp, 0, -.4); u.mo.scale.set(u.ms.x * (1 + b), u.ms.y * .5, u.ms.z); return b; };
  // seyirci
  const fanOn = t > TEN - .2 && t < WASTE + .5;
  fan2.forEach((g, i) => { const row = i % 6, col = Math.floor(i / 6); const u = putS(g, Q(-7.6 - row * 1.2, (row + 1) * .6, 2 + col * 2.2 + (row % 2) * 1.0 + hash(i) * .4), Math.PI / 2);
    if (t < AB) hussM(u, i * .4, .7);
    else if (t > FART + .3 && t < SHAKE) noseS(u, i);
    else if (t > SHAKE && t < TEN - .2) { g.position.y += Math.abs(Math.sin(t * 25 + i)) * .12; g.rotation.z = Math.sin(t * 30 + i) * .1; u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); u.aL.rotation.set(-2.8, 0, -.3); u.aR.rotation.set(-2.8, 0, .3); }
    else if (fanOn) { g.position.y += Math.abs(Math.sin(t * 8 + i)) * .25; u.aL.rotation.set(-2.8 + Math.sin(t * 9 + i) * .3, 0, -.3); u.aR.rotation.set(-2.8 + Math.cos(t * 9 + i) * .3, 0, .3); u.mo.scale.set(u.ms.x, u.ms.y * 4, u.ms.z); } });
  // yarışmacı 1 (stud[0]) ve 2 (usta)
  const s1 = stud[0]; { let p, yw = -Math.PI / 2; const side = Q(2.6, 0, 9.0);
    if (t < 5.0) p = side; else if (t < 7.9) p = P; else p = side; if (t > WASTE - .5) p = Q(1.4, 0, 8.6);
    const u = putS(s1, p, t > WASTE - .5 ? -Math.PI / 2 - .2 : yw);
    if (t > C1 && t < 7.8) { const b = hussM(u, 0, 1); if (b > .3) for (let j = 0; j < 6; j++) { const e = ((t * 4) % 1); pk(j, p.clone().add(V3(-.35 - e * .8 - j * .08, 1.45 + j * .02, (hash(j) - .5) * .2)), '#ffffff', .05 + e * .08, .6 * (1 - e)); } }
    if (t > WASTE - .5) { u.hd.rotation.x = .5; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.mo.scale.set(u.ms.x * .5, u.ms.y, u.ms.z); }
    else if (t > FART + .3 && t < WASTE - .5) noseS(u, 1); }
  { const U = usta; U.root.visible = true; U.root.rotation.order = 'YXZ'; U.face('angry'); let p = Q(3.3, 0, 9.4);
    if (t > 7.9 && t < 10.9) p = P; if (t > WASTE - .5) p = Q(1.4, 0, 9.6); U.root.position.copy(p); U.root.rotation.y = -Math.PI / 2;
    if (t > C2 && t < 10.9) { U.face('angry'); const b = Math.max(0, Math.sin(t * Math.PI * 4)); U.head.rotation.x = -.4 * b; U.armL.rotation.set(-1.6 - .9 * b, 0, .5); U.armR.rotation.set(-1.6 - .9 * b, 0, -.5); U.body.scale.set(1 + .15 * b, 1, 1 + .2 * b);
      if (b > .2) for (let j = 6; j < 16; j++) { const e = ((t * 4) % 1); pk(j, p.clone().add(V3(-.5 - e * 1.4 - (j - 6) * .1, 1.75 + (j % 3) * .05, (hash(j) - .5) * .3)), '#ffffff', .07 + e * .12, .7 * (1 - e)); } }
    else U.body.scale.set(1, 1, 1);
    if (t > FART + .3 && t < WASTE - .5) { U.face('shock'); nose(U); }
    if (t > WASTE - .5) { U.face('scared'); U.head.rotation.x = .5; } }
  // jüri
  const JR = [[yusuf, 5.0], [doc, 6.0], [osman, 7.0]];
  JR.forEach(([c, z], i) => { c.root.visible = true; c.root.rotation.order = 'YXZ'; c.root.position.copy(Q(-3.3, 0, z)); c.root.rotation.y = Math.PI / 2; c.face('happy');
    const showCard = (t > JURY && t < JURY + 1.6) || (t > TEN - .2 && t < WASTE); if (showCard) { c.armR.rotation.set(-2.9, 0, 0); const m = cards[i]; m.visible = true; m.material = t > TEN - .2 ? cardM['10'] : cardM[['6', '8', '7'][i]]; c.root.updateMatrixWorld(true); m.position.copy(H2(c)).add(V3(.25, .3, -.18)); m.rotation.set(0, Math.PI / 2, 0); }
    if (t > JURY && t < JURY + 1.6) c.face('happy');
    if (t > FART + .3 && t < SHAKE) { c.face('shock'); nose(c); }
    if (t > SHAKE && t < TEN - .2) { c.face('scared'); c.root.position.x += Math.sin(t * 30 + i) * .03; }
    if (t > TEN - .2 && t < WASTE) c.face('happy');
    if (c === doc && t > SAY - .3) { talk(c, SAY, 30.9, 'happy'); c.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); } });
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; A.face('happy');
  if (t < AB) A.root.visible = false;
  else if (t < 15.1) { walkTo(A, Q(2.5, .5, 9.2), P, AB, 15.0, -Math.PI / 2); A.root.position.y = .5; A.face('sneaky'); }
  else { A.root.position.copy(P); A.root.rotation.y = -Math.PI / 2;
    if (t < NOH) A.face('sneaky');
    else if (t < FART) { A.face('happy'); A.armL.rotation.set(0, 0, -.9); A.armR.rotation.set(0, 0, .9); A.head.rotation.z = .2 * Math.sin(t * 2); }
    else if (t < ASH) { A.face(t < FART + .7 ? 'shock' : 'sneaky'); if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; if (t > TEN) { A.armR.rotation.set(-2.8, 0, -.2); A.face('happy'); } }
    else { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); } }
  let bt = P.clone(), hA = P.clone().add(V3(0, 1.7, 0)); if (A.root.visible) { bt = butt(A); hA = H2(A); } fartFX(FART, bt, 3.0, 1);
  if (t > SHAKE && t < TEN - .2) { shk = Math.max(shk, .18); }
  if (t > FART && t < FART + .5) shk = Math.max(shk, .12);
  if (t > TEN && t < TEN + 2.5) cnf.forEach((m, i) => { const ph = (t * .4 + hash(i)) % 1; m.visible = true; m.position.copy(Q(-3 + (hash(i * 3) - .5) * 10, 6 - ph * 6, 6 + (hash(i * 5) - .5) * 10)); m.rotation.set(t * 3 + i, t * 2, 0); });
  // boşa giden huss balonları
  if (t > WASTE - .3 && t < SAY) for (let j = 16; j < 28; j++) { const e = t - WASTE + .3, k = Math.max(0, 1 - e / 2.5); pk(j, Q(1.4, 2.3 + (j % 3) * .3, 9.1).add(V3((hash(j) - .5) * 1.2, -e * .3, (hash(j * 3) - .5) * 1.2)), '#ffffff', (.1 + .12 * hash(j * 7)) * k, .8 * k); }
  // kamera
  doc.root.updateMatrixWorld(true); const hD = H2(doc); usta.root.updateMatrixWorld(true);
  if (t < 2.8) { cam.copy(Q(-1, 4.5, -3)); look.copy(Q(0, 1, 6)); fov = 60; }
  else if (t < 5.1) { cam.copy(Q(-3, 2.5, 8.8)); look.copy(Q(-9, 2.0, 5)); fov = 58; }
  else if (t < 7.9) { cam.copy(P).add(V3(-2.2, 1.2, .6)); look.copy(P).add(V3(0, 1.2, 0)); fov = 50; }
  else if (t < 11.3) { cam.copy(P).add(V3(-2.6, 1.9, -.7)); look.copy(P).add(V3(0, 1.85, 0)); fov = 50; }
  else if (t < 13.2) { cam.copy(Q(-.6, 1.9, 6.4)); look.copy(Q(-3.3, 1.5, 6)); fov = 58; }
  else if (t < 16.0) { cam.copy(Q(-1.5, 2.2, 3.0)); look.copy(P).add(V3(0, 1, 0)); fov = 55; }
  else if (t < 17.7) { cam.copy(hA).add(V3(-1.5, -.3, .25)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 20.6) { cam.copy(Q(.2, 1.3, 3.4)); look.copy(P).add(V3(0, .8, 0)); fov = 56; }
  else if (t < 22.5) { cam.copy(Q(-1, 4.5, -3)); look.copy(Q(-2, 1, 6)); fov = 62; }
  else if (t < 24.3) { cam.copy(Q(-.6, 1.9, 6.4)); look.copy(Q(-3.3, 1.6, 6)); fov = 60; }
  else if (t < 26.5) { cam.copy(Q(-1.4, 1.9, 9.1)); look.copy(Q(1.4, 1.4, 9.1)); fov = 60; }
  else if (t < ASH) { cam.copy(hD).add(V3(1.6, -.3, .1)); look.copy(hD).add(V3(0, -.4, 0)); fov = 52; }
  else { cam.copy(hA).add(V3(-1.45, -.3, .3)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  if (t > FART + .6 && t < FART + 2.8) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.2, FART + 2.8))}) hue-rotate(${25 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.2, FART + 2.8))}deg)`;
  if (t > SHAKE && t < TEN - .2) filt += ` brightness(${Math.floor(t * 12) % 2 ? 1.25 : .8})`;
  if (t > WASTE && t < SAY) filt += ` grayscale(.6)`;
