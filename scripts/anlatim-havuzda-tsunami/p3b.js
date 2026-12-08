  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const pS = (g, x, y, z, yaw) => { g.visible = true; g.position.set(x, y, z); g.rotation.set(0, yaw, 0); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); };
  hvG.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), 1.0, .9, B3(20, 40, 30), B3(0, 0, 0));
  // su seviyesi
  const lvl = t < SPL ? 2.05 : 2.05 * (1 - sm(seg(t, SPL + .3, 28.6))) + (t > SPL && t < SPL + .8 ? .25 * Math.sin(seg(t, SPL, SPL + .8) * Math.PI) : 0);
  wtr.visible = lvl > .02; wtr.scale.y = Math.max(.01, lvl); wtr.position.y = -PDEP + lvl / 2; const wy = -PDEP + lvl;
  const bob = (i) => Math.sin(t * 2 + i) * .05;
  // ===== yüzücüler =====
  swm.forEach((g, i) => { const [x, z] = SWP[i]; const u = g.userData;
    if (t < SPL + .15) { pS(g, HVX + x, wy - 1.25 + bob(i), z, i * 1.1); u.aL.rotation.z = -.8; u.aR.rotation.z = .8; if (t > LAUNCH) { g.rotation.y = Math.atan2(-5 - x, -z) * 0 + 1.57 * (x > 0 ? -1 : 1) * .5; u.aL.rotation.x = -2.6; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
    else { const e = t - SPL - .15; const d = V3(x, 0, z).normalize(); const fly = Math.min(e, 2.2); const px = x + d.x * 7 * fly, pz = z + d.z * 7 * fly, py = Math.max(0, -1.0 + 9 * fly - 4.5 * fly * fly);
      pS(g, HVX + px, py, pz, i); if (e < 2.2) { g.rotation.x = e * 5; u.aL.rotation.x = u.aR.rotation.x = -2.8; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } else { g.rotation.x = -1.5; g.position.y = .12; } } });
  if (t < SPL + .15) { ring2.visible = true; ring2.position.set(HVX + 1.5, wy + .05 + bob(7), .8); duck.visible = true; duck.position.set(HVX - 2, wy - .05 + bob(3), -1); duck.rotation.set(0, t * .3, 0); }
  else { const e = Math.min(t - SPL - .15, 2.0); ring2.visible = duck.visible = true; ring2.position.set(HVX + 1.5 + 6 * e, Math.max(.1, 10 * e - 5 * e * e), .8 + 3 * e); ring2.rotation.set(Math.PI / 2 + e * 5, 0, 0); duck.position.set(HVX - 2 - 5 * e, Math.max(0, 12 * e - 6 * e * e), -1 - 4 * e); duck.rotation.set(e * 6, e * 4, 0); }
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < TOWER) { const k = seg(t, 0, TOWER - .2); stand(A, lerp(HVX + 2, HVX - 6.5, k), lerp(9.5, 6.0, k), -2.3); stand(J, lerp(HVX + 3, HVX - 5.5, k), lerp(10.5, 7.0, k), -2.3); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else if (t < CLIMB) { stand(A, HVX + TWX + .4, 3.4, Math.PI); stand(J, HVX + TWX + 1.6, 3.7, Math.PI + .3); A.head.rotation.x = -.6; J.head.rotation.x = -.6; A.face(t > 4.0 ? 'scared' : 'shock');
    if (t > JL) { talk(J, 5.5, 8.4); J.root.rotation.y = Math.PI - 2.4; J.head.rotation.x = 0; J.armR.rotation.x = -2.9; A.head.rotation.x = -.3; A.head.rotation.y = .6; } }
  else { stand(J, HVX + TWX + 1.6, 3.7, Math.PI + .3); J.head.rotation.x = -.6; J.face(t > FART ? 'shock' : 'happy');
    if (t > SPL) { stand(J, HVX - 4, PD / 2 + 1.2, Math.PI); J.head.rotation.x = .5; J.face(t > WAVE ? 'shock' : 'happy'); J.root.position.z += t < SPL + 1.5 ? 0 : 0; if (t > SPL && t < SPL + 1.2) { J.armL.rotation.x = J.armR.rotation.x = -2.6; } }
    if (t > GUARD) { stand(J, HVX - .8, PD / 2 + .8, Math.PI + .3); J.head.rotation.x = .45; J.face('relaxed'); }
    if (t > JSAY) { talk(J, 37.1, 40.9); J.armR.rotation.x = -1.4; J.armR.rotation.z = .3; }
    if (t < LOOK) { const k = seg(t, CLIMB, LOOK - .2); stand(A, HVX + TWX, 1.55, Math.PI); A.root.position.y = k * (TWH + .15); if (k < 1) { const s = Math.sin(t * 12); A.armL.rotation.x = -2.4 + s * .5; A.armR.rotation.x = -2.4 - s * .5; A.legL.rotation.x = -s * .6; A.legR.rotation.x = s * .6; } else { A.root.position.set(HVX + TWX + .5, TWH + .15, 0); A.root.rotation.y = Math.PI / 2; } A.face('happy'); }
    else if (t < LAUNCH) { const k = seg(t, LOOK, LOOK + .6); stand(A, lerp(HVX + TWX + .5, TIP.x - .3, k), 0, Math.PI / 2); A.root.position.y = TWH + .12; if (k < 1) A.walk(t, 8, .4);
      A.head.rotation.x = .55; A.face(t < 12.0 ? 'happy' : 'scared'); if (t > SHAKE) { A.legL.rotation.z = Math.sin(t * 40) * .15; A.legR.rotation.z = -Math.sin(t * 40) * .15; A.root.position.x += Math.sin(t * 35) * .02; A.armL.rotation.x = A.armR.rotation.x = -.4; A.head.rotation.x = .3; }
      if (t > FART) { A.face(t < 16.9 ? 'shock' : 'sneaky'); A.root.position.y += Math.abs(Math.sin(t * 30)) * .05 * seg(t, FART, LAUNCH); } }
    else if (t < SPL) { let x, y, rx = 0; if (t < APEX) { const k = eo(seg(t, LAUNCH, APEX)); x = lerp(TIP.x - .3, HVX - 2, k); y = lerp(TWH + .12, 30, k); }
      else if (t < FALL) { const k = seg(t, APEX, FALL); x = lerp(HVX - 2, HVX - .5, k); y = 30 + .8 * Math.sin(k * Math.PI); rx = sm(k) * Math.PI * 6; }
      else { const k = seg(t, FALL, SPL); x = HVX - .5 + .5 * k; y = 30 - 30 * k * k + (wy - 1) * k * k; }
      // gövde merkezi etrafında döndür
      const ctr = V3(x, y + .9, 0); poseQ(A, ctr, -rx, Math.PI / 2, 0, .9); A.face(t < APEX ? 'shock' : t < FALL ? 'happy' : 'angry');
      if (t > FALL - 1.5 || (t > APEX && t < FALL)) { A.legL.rotation.x = A.legR.rotation.x = -2.0; A.armL.rotation.x = A.armR.rotation.x = -1.1; A.armL.rotation.z = .3; A.armR.rotation.z = -.3; } else { A.armL.rotation.x = A.armR.rotation.x = -2.8; A.legL.rotation.x = .3; A.legR.rotation.x = -.3; } }
    else { // boş havuz dibi
      stand(A, HVX, 1.0, 0); A.sit(); A.root.position.y = -PDEP - .65; A.face(t < EMPTY ? 'shock' : t < ASH ? 'sneaky' : 'happy'); A.head.rotation.x = t > GUARD ? -.45 : 0;
      if (t > EMPTY && t < GUARD) { const hp = A.headPos(); sprk.forEach((s, i) => { const a = t * 5 + i * 1.05; s.visible = true; s.position.set(hp.x + Math.cos(a) * .45, hp.y + .1, hp.z + Math.sin(a) * .45); s.scale.setScalar(.2); }); }
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } } }
  // ===== cankurtaran =====
  U.root.visible = true;
  if (t < WAVE) { U.root.position.set(LGP.x, 2.68 - .5, LGP.z); U.root.rotation.y = 0; U.sit(); U.face(t > SPL ? 'shock' : 'relaxed'); if (t < SPL) { U.armR.rotation.x = -1.2; dud.visible = t > 23.4; } }
  else if (t < GUARD) { const e = t - WAVE; U.root.position.set(LGP.x + 3 * e, 2.4 + 9 * e - 1.2 * e * e, LGP.z - 7 * e); U.root.rotation.set(-e * 4, 0, e * 2); U.face('shock'); U.armL.rotation.x = U.armR.rotation.x = -2.8; if (e > 2.0) U.root.visible = false; }
  else { const k = seg(t, GUARD, GUARD + .7); stand(U, lerp(HVX + 6, HVX + 1.2, k), PD / 2 + .9, k < 1 ? -Math.PI / 2 : Math.PI - .3); if (k < 1) U.walk(t, 9, .6); U.head.rotation.x = .45; U.face('angry'); if (t > GUARD + .7 && t < 36.4) { talk(U, 34.6, 36.1, 'angry'); U.armL.rotation.z = .7; U.armR.rotation.z = -.7; U.armL.rotation.x = U.armR.rotation.x = -.3; } if (t > ASH) U.face('shock'); }
  if (dud.visible) { const hp = U.headPos(); dud.position.copy(hp).add(V3(0, -.48, .3)); }
  // ===== balık =====
  if (t > 27.8) { fish.visible = true; const f = Math.abs(Math.sin(t * 7)); fish.position.set(HVX + 2.2, -PDEP + .15 + f * .4, 2.0); fish.rotation.set(0, t, Math.sin(t * 14) * .8); }
  // ===== osuruk + iz =====
  if (t > FART && t < LAUNCH + .6) { const src = held(A, 0, .55, -.15); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3((hash(j * 3) - .5) * q * 1.5, -q * 3, (hash(j * 5) - .5) * q * 1.5)); m.scale.setScalar(.12 + q * .5); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src).add(V3(0, -q * 2, 0)); r.scale.setScalar(.4 + q * 3); r.material.opacity = .8 * (1 - q); }); }
  if (t > LAUNCH && t < APEX + .5) { const p = A.root.position; fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.3 + hash(j)) % 1; m.visible = true; m.position.set(p.x - q * 3 + (hash(j * 3) - .5) * q, p.y - q * 4, p.z + (hash(j * 7) - .5) * q); m.scale.setScalar(.2 + q * .6); m.material.opacity = .5 * (1 - q); }); }
  // ===== sıçrama =====
  if (t > SPL && t < SPL + 3.5) { const e = t - SPL; wp.forEach((m, i) => { const a = hash(i) * Math.PI * 2, sp = 2 + hash(i * 3) * 9, up = 8 + hash(i * 5) * 14; const ee = Math.max(0, e - hash(i * 7) * .3);
      m.visible = ee > 0; m.position.set(HVX + Math.cos(a) * sp * ee * .9, Math.max(-1, wy + up * ee - 6 * ee * ee), Math.sin(a) * sp * ee * .6); m.scale.setScalar(.25 + hash(i * 11) * .3 + ee * .2); m.material.opacity = .85 * (1 - seg(e, 2.6, 3.5)); });
    if (e < 1.2) rings.forEach((r, i) => { const q = e / 1.2 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#e8f8ff'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(HVX, wy + .05, 0); r.scale.setScalar(.6 + q * 8); r.material.opacity = .9 * (1 - q); });
    if (e < .6) shk = Math.max(shk, .12 * (1 - e / .6)); }
  // dalga cankurtarana
  if (t > 28.4 && t < WAVE + .6) { const e = t - 28.4; wp.forEach((m, i) => { if (i > 40) return; m.visible = true; const q = (e * 1.2 + hash(i)) % 1; m.position.set(LGP.x + (hash(i * 3) - .5) * 4, .5 + q * 3.5 * (1 - q) * 2, LGP.z + 3 - q * 4); m.scale.setScalar(.4 + hash(i) * .3); m.material.opacity = .8; }); }
  // ===== kamera =====
  if (t < TOWER) { cam.copy(B3(6, 4.5, 16)); look.copy(B3(-3, 2, 2)); fov = 58; }
  else if (t < JL) { cam.copy(B3(TWX + 3.5, 1.2, 7.5)); look.copy(B3(TWX + .8, 8, 0)); fov = 64; }
  else if (t < CLIMB) { const h = J.headPos(); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.1, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < LOOK) { cam.copy(B3(TWX + 3.5, A.root.position.y + 1.2, 6.5)); look.copy(A.root.position).add(V3(0, 1, 0)); fov = 56; }
  else if (t < 12.4) { const p = A.root.position; cam.set(p.x + .25, p.y + 1.6, p.z + .15); look.set(p.x + 4, wy, 0); fov = 70; }
  else if (t < FART) { const h = A.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + .9); look.set(h.x, h.y - .35, h.z); fov = 52; }
  else if (t < LAUNCH) { cam.copy(B3(TWX + 6.5, TWH - .5, 5)); look.copy(A.root.position).add(V3(0, .8, 0)); fov = 56; }
  else if (t < APEX) { const p = A.root.position; cam.set(p.x + 2, p.y - 1, p.z + 7); look.set(p.x, p.y + .8, p.z); fov = 60; }
  else if (t < FALL) { const p = A.root.position; cam.set(p.x + .5, p.y + .5, p.z + 6); look.set(p.x, p.y + .2, p.z); fov = 58; }
  else if (t < SPL) { cam.copy(B3(-1, 1.5, 5.6)); look.copy(A.root.position).add(V3(0, .4, 0)); fov = 46; }
  else if (t < 28.4) { cam.copy(B3(0, 4.5, 16)); look.copy(B3(0, 2.5, 0)); fov = 64; }
  else if (t < EMPTY) { cam.copy(B3(-4, 3, 8)); look.copy(B3(3, 3.5, -6)); fov = 60; }
  else if (t < GUARD) { cam.copy(B3(-2, 5.5, 9)); look.copy(B3(0, -1.6, 0)); fov = 56; }
  else if (t < JSAY) { cam.copy(B3(-1, 6, 7.2)); look.copy(B3(.3, -1, 2.4)); fov = 60; }
  else if (t < ASH) { const h = J.headPos(); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.2, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.4, 0)); fov = 50; }
  else { const h = A.headPos(); cam.set(h.x + .3, h.y + .9, h.z + 1.6); look.set(h.x, h.y - .2, h.z); fov = 52; }
