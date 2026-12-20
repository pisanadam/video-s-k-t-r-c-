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
  netA.visible = netB.visible = false;
  clG.visible = true; lights('#e8e0c8', null, 1.0, .7, C3(-10, 12, 6), C3(0, 0, 0)); clkH.rotation.z = -Math.floor(t) * .3;
  deskG.forEach(g => { g.visible = true; g.position.set(SNX + g.userData.x, 0, g.userData.z); g.rotation.set(0, 0, 0); }); aSeat.forEach(m => m.visible = true);
  const bt8 = Math.sin(t * Math.PI * 4), hb = Math.max(0, bt8);
  const hussing = t < INH, frozen = t > FART + .6 && t < RITM, dancing = t > RITM + .4 && t < SAY;
  // öğrenciler
  stud.forEach((g, i) => { const [x, z] = SPOS[i]; const ph = i * .37;
    if (dancing) { const u = putS(g, V3(SNX + x + .35, Math.abs(Math.sin(t * Math.PI * 2 + ph)) * .3, z - .3), Math.PI + Math.sin(t * 2 + i) * .5); const s = Math.sin(t * Math.PI * 2 + ph); u.aL.rotation.set(-2.8 + s * .4, 0, -.4); u.aR.rotation.set(-2.8 - s * .4, 0, .4); u.lL.rotation.x = s * .5; u.lR.rotation.x = -s * .5; u.mo.scale.set(u.ms.x, u.ms.y * 3, u.ms.z); g.rotation.z = s * .1; }
    else { const u = putS(g, V3(SNX + x, -.3, z), Math.PI); seatS(u); u.aL.rotation.set(-.7, 0, 0); u.aR.rotation.set(-.9, 0, 0);
      if (hussing) { const b = Math.max(0, Math.sin(t * Math.PI * 4 + ph)); u.hd.rotation.x = .35 * b - .1; u.aR.rotation.set(-1.4 - .5 * b, 0, -.3); u.aL.rotation.set(-1.4 - .5 * b, 0, .3); g.position.y += .05 * b; u.mo.scale.set(u.ms.x * (1 + b), u.ms.y * .5, u.ms.z); }
      if (t > FART + .3 && t < RITM) { noseS(u, i); if (t > HUSH - .2) u.hd.rotation.z = 0; }
      if (t > RITM && !dancing) { u.hd.rotation.x = .25 * Math.max(0, Math.sin(t * Math.PI * 4 + ph)); } } });
  // huss nefes buharı
  if (hussing) for (let j = 0; j < 20; j++) { const i = j % stud.length, g = stud[i]; if (!g.visible) continue; const ph = ((t * 2 + i * .37 / Math.PI / 2) % 1); const p = g.position.clone().add(V3(0, 1.45, -.35 - ph * .5)); pk(j, p, '#ffffff', .03 + ph * .06, .5 * (1 - ph)); }
  // Abdullah
  A.root.visible = true; A.root.rotation.order = 'YXZ'; const seatP = C3(-.9, 0, 1.0), stP = C3(-.25, 0, 1.0);
  if (t < SIRA) { A.root.position.copy(seatP); A.root.rotation.y = Math.PI; A.sit(); A.face('happy'); const b = Math.max(0, Math.sin(t * Math.PI * 4)); A.head.rotation.x = .3 * b - .1; A.armL.rotation.set(-1.4 - .5 * b, 0, .3); A.armR.rotation.set(-1.4 - .5 * b, 0, -.3); }
  else { A.root.position.copy(seatP.clone().lerp(stP, sm(seg(t, SIRA, SIRA + .6)))); A.root.rotation.y = Math.PI;
    if (t < INH) { A.face('sneaky'); A.armR.rotation.set(-2.6, 0, -.2); A.head.rotation.x = -.15; }
    else if (t < FART) { A.face('happy'); const k = seg(t, INH, FART); A.body.scale.set(1 + .12 * k, 1, 1 + .2 * k); A.armL.rotation.set(.4 * k, 0, -.3 * k); A.armR.rotation.set(.4 * k, 0, .3 * k); A.head.rotation.x = -.3 * k; }
    else if (t < RITM) { A.face(t < FART + .7 ? 'shock' : 'scared'); if (t < FART + .8) A.root.position.y += Math.abs(Math.sin(t * 30)) * .06; }
    else if (t < SAY) { A.face('happy'); const s = Math.sin(t * Math.PI * 2); A.root.position.y += Math.abs(s) * .15; A.armL.rotation.set(-2.6 + s * .5, 0, -.4); A.armR.rotation.set(-1.0 - s * .5, 0, .4); A.root.rotation.y = Math.PI + Math.sin(t * 2) * .4; A.body.rotation.z = s * .1; }
    else if (t < ASH) A.face('sneaky');
    else { A.face('happy'); shades.visible = true; A.armL.rotation.x = -2.7 * sm(seg(t, ASH, ASH + .3)) * (1 - sm(seg(t, ASH + .6, ASH + 1.0))); const s = Math.sin(t * Math.PI * 2); A.head.rotation.x = .2 * Math.max(0, s); } }
  if (!(t > INH && t < FART)) A.body.scale.set(1, 1, 1);
  const bt = butt(A), hA = H2(A); fartFX(FART, bt, 2.4, 1);
  // ritimli mini osuruklar
  if (t > RITM && t < SAY) { const e = (t - RITM) % .5; const r = rings[0]; if (e < .35) { r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(bt); r.scale.setScalar(.2 + e * 2); r.material.opacity = .7 * (1 - e / .35); } }
  if (dancing) cnf.forEach((m, i) => { const ph = (t * .3 + hash(i)) % 1; m.visible = true; m.position.copy(C3((hash(i * 3) - .5) * 9, 3.8 - ph * 3.8, (hash(i * 5) - .5) * 9 - 1)); m.rotation.set(t * 3 + i, t * 2, 0); });
  // hoca
  const H = hoca; H.root.visible = true; H.root.rotation.order = 'YXZ'; H.root.position.copy(C3(-2.4, 0, -4.2)); H.root.rotation.y = .7; H.face('angry');
  if (t < HOC) { H.armR.rotation.set(-1.0, 0, 0); }
  else if (t < FART) { H.face('happy'); const b = Math.max(0, Math.sin(t * Math.PI * 4)); H.head.rotation.x = .35 * b - .1; H.armL.rotation.set(-1.5 - .6 * b, 0, .3); H.armR.rotation.set(-1.5 - .6 * b, 0, -.3); H.root.position.y += .05 * b; if (t > SIRA) { H.armR.rotation.set(-1.6, -.6, 0); H.head.rotation.x = 0; } }
  else if (t < RITM) { H.face(t < FART + .6 ? 'shock' : 'scared'); nose(H); }
  else if (t < SAY) { H.face('happy'); const s = Math.sin(t * Math.PI * 2 + 1); H.root.position.y += Math.abs(s) * .2; H.armL.rotation.set(-2.7 + s * .4, 0, -.3); H.armR.rotation.set(-2.7 - s * .4, 0, .3); H.root.rotation.y = .7 + s * .3; }
  else { talk(H, SAY, 24.5, 'happy'); H.armR.rotation.set(-1.6 - (Math.floor(t * 6) % 2) * .3, 0, 0); H.root.rotation.y = .5; }
  if (t > FART && t < FART + .5) shk = Math.max(shk, .1);
  H.root.updateMatrixWorld(true); const hH = H2(H); const fH = V3(Math.sin(H.root.rotation.y), 0, Math.cos(H.root.rotation.y));
  // kamera
  if (t < HOC - .1) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.6)); fov = 58; }
  else if (t < SIRA - .2) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
  else if (t < 7.6) { cam.copy(hA).add(V3(.3, -.3, -1.5)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  else if (t < 10.4) { cam.copy(C3(1.6, 1.3, 2.9)); look.copy(C3(-.4, .85, .9)); fov = 56; }
  else if (t < RITM - .1) { cam.copy(C3(3.4, 2.5, -3.4)); look.copy(C3(-.5, .9, 1.6)); fov = 58; }
  else if (t < 18.2) { const a = .9 + (t - RITM) * .12; cam.copy(C3(-.3 + Math.sin(a) * 4.8, 2.6, .8 - Math.cos(a) * 4.8)); look.copy(C3(-.3, 1.0, .8)); fov = 60; }
  else if (t < 20.2) { cam.copy(hA).add(V3(.4, -.3, -1.6)); look.copy(hA).add(V3(0, -.4, 0)); fov = 52; }
  else if (t < ASH) { cam.copy(hH).add(fH.clone().multiplyScalar(1.9)).add(V3(0, -.35, 0)); look.copy(hH).add(V3(0, -.45, 0)); fov = 52; }
  else { cam.copy(hA).add(V3(.3, -.3, -1.45)); look.copy(hA).add(V3(0, -.4, 0)); fov = 50; }
  if (t > FART + .6 && t < FART + 2.8) filt += ` sepia(${.3 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.2, FART + 2.8))}) hue-rotate(${25 * seg(t, FART + .6, FART + 1.2) * (1 - seg(t, FART + 2.2, FART + 2.8))}deg)`;
  if (t > HUSH && t < RITM) filt += ` grayscale(.5)`;
  if (dancing) filt += ` hue-rotate(${Math.floor(t * 2) * 60}deg) saturate(1.4)`;
