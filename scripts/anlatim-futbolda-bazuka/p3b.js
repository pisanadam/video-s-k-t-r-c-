  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const pS = (g, x, z, yaw, s = 1) => { g.visible = true; g.position.set(x, 0, z); g.rotation.set(0, yaw, 0); g.scale.setScalar(s); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); };
  fbG.visible = true; glR.g.visible = glL.g.visible = true; glR.back.visible = t < TEAR; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), .95, .85, B3(20, 40, 30), B3(0, 0, 0));
  const hussOn = t > GOL && t < REF; const bph = ((t - GOL) / .43) % 1, beat = hussOn ? Math.pow(1 - bph, 3) : 0;
  // skor
  { const home = t < GOL ? 0 : 1, gf = t > GOL && t < REF ? Math.floor(t * 6) % 2 : -1;
    scb.draw(`${home}|${gf}`, (g, w, h) => { g.fillStyle = gf === 1 ? '#0a3a0a' : '#111'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
      if (gf >= 0) { g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = gf ? '#ffd84a' : '#7dff5a'; g.fillText('GOOOL!', 256, 100); g.font = '900 52px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV 1 - 0 RAKİP', 256, 200); return; }
      g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV', 128, 34); g.fillText('RAKİP', 384, 34);
      g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#ffd84a'; g.fillText(String(home), 128, 128); g.fillStyle = '#ff4040'; g.fillText('0', 384, 128);
      g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#7dff5a'; g.fillText("89:59", 256, 212); }); }
  // ===== seyirciler =====
  fans.forEach((g, i) => { const u = g.userData; if (i < 27) { const r = Math.floor(i / 9), c = i % 9; pS(g, FBX - 12 + c * 3 + (hash(i) - .5) * .8, -13.3 - r * 1.4, 0); g.position.y = .54 + r * .8; }
    else { const k = i - 27, r = Math.floor(k / 6), c = k % 6; pS(g, FBX + 19 + r * 1.4, -6.5 + c * 2.6 + (hash(i) - .5) * .6, -Math.PI / 2); g.position.y = .54 + r * .8;
      if (t > 26.2 && t < 27.6) { const d = seg(t, 26.2, 26.5) * (1 - seg(t, 27.3, 27.6)); g.position.y -= .6 * d; u.aL.rotation.x = u.aR.rotation.x = -2.9 * d; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
    if (t > GOL && t < REF + 1) { g.position.y += beat * .35 * (i % 2 ? 1 : .7); u.aL.rotation.x = -2.8 + (i % 2 ? beat : 0); u.aR.rotation.x = -2.8 + (i % 2 ? 0 : beat); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); g.rotation.y += Math.sin(t * 3 + i) * .3; }
    else if (t > FART && t < GOL && i < 27) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = -.6; } });
  // ===== kaleci =====
  let kp = B3(14.3, 0, 0), kRot = 0, kVis = t < OUT + 2;
  { pS(kpr, kp.x, kp.z, -Math.PI / 2, 3.0); const u = kpr.userData; u.aL.rotation.z = -1.35; u.aR.rotation.z = 1.35; if (t < HITK) { kpr.position.z = Math.sin(t * 2.2) * .5; u.aL.rotation.z += Math.sin(t * 6) * .1; u.aR.rotation.z -= Math.sin(t * 6) * .1; }
    if (t > FART && t < HITK) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); }
    if (t > HITK) { const k1 = eo(seg(t, HITK, HITK + 1.2)); kpr.position.x = FBX + 14.3 + 2.0 * k1; kpr.rotation.set(-.6 * k1, -Math.PI / 2, 0); kpr.position.z = 0; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.set(-2.6, 0, 0); u.aR.rotation.set(-2.6, 0, 0);
      if (t > TEAR) { const e = t - TEAR; kpr.position.set(FBX + 16.3 + 4 * e, 6 * e - .3 * e * e, 0); kpr.rotation.set(-.6 - e * 4, -Math.PI / 2, e * 2); } }
    kpr.visible = kVis; }
  // ===== top yolu =====
  const misP = k => V3(FBX + lerp(4, 14.0, k), .22 + 9 * Math.sin(Math.PI * k) * (1 - k * .3) + 2.6 * k * k, 5 * Math.sin(2 * Math.PI * k));
  let ballP = B3(4, .22, 0);
  if (t < KEEP) ballP = B3(0, .22, 0);
  if (t > MIS && t < HITK) ballP = misP(sm(seg(t, MIS, HITK)));
  else if (t >= HITK && t < TEAR) { ballP = kpr.position.clone().add(V3(-.6, 2.4, 0)); }
  else if (t >= TEAR) { ballP = kpr.position.clone().add(V3(-.6, 2.4, 0)); }
  if (t > FART && t < MIS) { ballP.x += Math.sin(t * 60) * .03 * seg(t, FART + .3, MIS); }
  bal.visible = t < OUT + 2; bal.position.copy(ballP); bal.rotation.set(t * (t > MIS ? 20 : 2), t * 3, 0);
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < KEEP) { const k = seg(t, 0, KEEP - .2); stand(A, lerp(FBX - 6, FBX - .8, k), lerp(2.4, 1.2, k), Math.PI / 2); stand(J, lerp(FBX - 6.5, FBX - 1.2, k), lerp(.2, -.8, k), Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else if (t < RUN) { stand(A, FBX + 2.2, 1.4, Math.PI / 2); stand(J, FBX + 1.8, -1.3, Math.PI / 2); A.face(t < JL ? 'shock' : 'scared'); J.face(t < JL ? 'shock' : 'happy'); A.head.rotation.x = -.25;
    if (t > JL) { talk(J, 7.2, 10.1); J.root.rotation.y = Math.PI / 2 - 1.1; J.armR.rotation.x = -1.6; J.armR.rotation.z = .5; A.head.rotation.y = -.7; } }
  else if (t < GOL) {
    stand(J, FBX + 1.0, -2.6, Math.PI / 2 + .3); J.face(t > FART ? 'shock' : 'happy'); if (t > MIS) { J.head.rotation.x = -.4; J.armL.rotation.x = J.armR.rotation.x = -2.8; }
    if (t < SLIP) { const k = seg(t, 12.3, SLIP); stand(A, FBX + lerp(.4, 3.5, sm(k)), 0, Math.PI / 2); A.face(t > 13.8 ? 'angry' : 'happy'); if (k > 0 && k < 1) A.walk(t, 14, .9); if (t < 12.3) { A.armL.rotation.x = -.3; A.root.position.y = Math.abs(Math.sin(t * 6)) * .03; } }
    else { const k = eo(seg(t, SLIP, SLIP + .55)); stand(A, FBX + 3.5, 0, Math.PI / 2); A.root.rotation.x = -1.45 * k; A.root.position.y = .35 * Math.sin(k * Math.PI) + .12 * k; A.legL.rotation.x = -1.3 * k; A.legR.rotation.x = -.8 * k; A.armL.rotation.x = A.armR.rotation.x = -2.6 * k;
      A.face(t < FALL ? 'shock' : t < FART ? 'scared' : t < 19.2 ? 'shock' : 'sneaky'); if (t > FART && t < FART + .4) A.root.position.y += .25 * Math.sin(seg(t, FART, FART + .4) * Math.PI);
      if (t > MIS) { A.head.rotation.x = .5; A.armR.rotation.x = -2.9; } } }
  else if (t < REF) { stand(A, FBX + .6, 2.2, .3); stand(J, FBX + 2.0, 2.3, -.3); A.root.position.y = beat * .45; J.root.position.y = (1 - beat) * .3; A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; }
  else { stand(A, FBX + 7.2, 0, .25); stand(J, FBX + 6.0, .5, .55); A.face('sneaky'); J.face('relaxed');
    if (t > JSAY) { talk(J, 35.6, 39.3); J.armR.rotation.x = -1.5; J.armR.rotation.z = .35; A.face('happy'); }
    if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
  // ===== osuruk + füze =====
  if (t > FART && t < MIS + 1) { A.root.updateMatrixWorld(true); const src = held(A, 0, .7, -.15); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3(q * 2.4 + (hash(j * 5) - .5) * q, .1 + q * .6 * hash(j * 3), (hash(j * 3) - .5) * q * 1.6)); m.scale.setScalar(.12 + q * .45); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, Math.PI / 2, 0); r.position.copy(src).add(V3(q * 2, 0, 0)); r.scale.setScalar(.4 + q * 2.5); r.material.opacity = .8 * (1 - q); }); }
  if (t > MIS && t < HITK) { const k = sm(seg(t, MIS, HITK)); const d = misP(Math.min(1, k + .01)).sub(misP(k)).normalize(); flmB.forEach((m, i) => { const q = (t * 5 + hash(i)) % 1; m.visible = true; m.position.copy(ballP).addScaledVector(d, -.25 - q * 1.2).add(V3((hash(i * 3) - .5) * .2, (hash(i * 5) - .5) * .2, 0)); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().negate()); m.scale.setScalar((1 - q) * 1.3 + .2); m.material.opacity = 1 - q; });
    fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.4 + hash(j)) % 1; m.visible = true; const p = misP(Math.max(0, k - q * .12)); m.position.copy(p).add(V3((hash(j * 3) - .5) * q, (hash(j * 5) - .5) * q, (hash(j * 7) - .5) * q)); m.scale.setScalar(.15 + q * .5); m.material.opacity = .5 * (1 - q); }); }
  if (t > HITK && t < HITK + .4) shk = Math.max(shk, .1 * (1 - (t - HITK) / .4));
  // ağ yırtılması
  glR.back.scale.set(1, 1, 1); glR.back.position.x = 1.8; if (t > HITK && t < TEAR) { const b = eo(seg(t, HITK + .6, HITK + 1.4)); glR.back.position.x = 1.8 + .9 * b; }
  if (t > TEAR && t < TEAR + 2.5) { const e = t - TEAR; netP.forEach((m, i) => { m.visible = true; const zz = -3 + (i % 6) * 1.2, yy = .6 + Math.floor(i / 6) * 1.1; m.position.set(FBX + 15 + 2.7 + e * (2 + hash(i) * 3), Math.max(.1, yy + e * (2 + hash(i * 3) * 2) - 3 * e * e), zz + (hash(i * 5) - .5) * e * 3); m.rotation.set(e * 4 * hash(i), Math.PI / 2 + e * 3, e * 2); }); }
  // dışarı çıkış yıldızı
  if (t > 28.0 && t < 28.6) sprk.forEach((s, i) => { const q = seg(t, 28.0, 28.6); s.visible = true; const a = i / 10 * Math.PI * 2; s.position.set(FBX + 25.5 + Math.cos(a) * q * 1.5, 13.5 + Math.sin(a) * q * 1.5, 0); s.scale.setScalar(.8 * (1 - q) + .2); });
  // konfeti
  if (t > GOL && t < REF || t > ASH) { const cx = t > ASH ? FBX + 7 : FBX + 1; cnf.forEach((m, i) => { const q = (t * .35 + hash(i)) % 1; m.visible = true; m.position.set(cx + (hash(i * 3) - .5) * 14, 9 - q * 9, (hash(i * 7) - .5) * 10 + 2); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); }); }
  // ===== hakem =====
  if (t > REF) { U.root.visible = true; const k = seg(t, REF, REF + .6); stand(U, lerp(FBX + 11, FBX + 8.6, k), lerp(3, .7, k), k < 1 ? -2.2 : -1.0); if (k < 1) U.walk(t, 10, .6);
    U.face('angry'); if (t < 33.85) { U.armR.rotation.x = -2.2; U.armR.rotation.z = .5; dud.visible = true; const hp = U.headPos(); dud.position.copy(hp).add(V3(Math.sin(U.root.rotation.y) * .32, -.48, Math.cos(U.root.rotation.y) * .32)); dud.rotation.y = U.root.rotation.y; }
    else { talk(U, 33.9, 35.0, 'angry'); U.armL.rotation.x = U.armR.rotation.x = -.3; U.armL.rotation.z = .7; U.armR.rotation.z = -.7; }
    if (t > ASH) U.face('shock'); }
  // ===== kamera =====
  if (t < KEEP) { cam.copy(B3(-8, 5, 15)); look.copy(B3(2, 1, 0)); fov = 56; }
  else if (t < JL) { cam.copy(B3(.2, 1.4, 0)); look.copy(B3(14.3, 3.0, 0)); fov = 60; }
  else if (t < RUN) { const h = J.headPos(); const f = V3(Math.sin(Math.PI / 2 - 1.1), 0, Math.cos(Math.PI / 2 - 1.1)); cam.copy(h).addScaledVector(f, 1.6).add(V3(0, -.1, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < FART - .9) { cam.copy(B3(2.2, 1.6, 7)); look.copy(B3(2.8, 1.0, 0)); fov = 56; }
  else if (t < MIS) { cam.copy(B3(3.2, 1.0, 3.6)); look.copy(B3(3.0, .5, 0)); fov = 54; }
  else if (t < HITK) { cam.copy(ballP).add(V3(-4.5, 1.6, 3.5)); look.copy(ballP); fov = 58; }
  else if (t < TEAR) { cam.copy(B3(9, 2.6, 7)); look.copy(B3(15, 2.2, 0)); fov = 56; }
  else if (t < GOL) { cam.copy(B3(5, 2.6, 9)); look.copy(B3(17, 2, 0)).lerp(ballP, .6); fov = 62; }
  else if (t < CROWD) { cam.copy(B3(0, 6.2, -10.5)); look.copy(B3(0, 7.2, -19)); fov = 55; }
  else if (t < REF) { cam.copy(B3(2, 2.2, 8)); look.copy(B3(.5, 2.6, -9)); fov = 60; }
  else if (t < JSAY) { cam.copy(B3(7.4, 1.9, 6.6)); look.copy(B3(7.6, 1.4, .5)); fov = 56; }
  else if (t < ASH) { const h = J.headPos(); const f = V3(Math.sin(.55), 0, Math.cos(.55)); cam.copy(h).addScaledVector(f, 1.5).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else { const h = A.headPos(); const f = V3(Math.sin(.25), 0, Math.cos(.25)); cam.copy(h).addScaledVector(f, 1.6).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
