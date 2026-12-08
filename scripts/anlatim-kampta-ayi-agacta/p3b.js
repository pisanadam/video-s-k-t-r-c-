  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  kpG.visible = true;
  const nk = sm(seg(t, NIGHT, NIGHT + .9)) * (1 - sm(seg(t, MORN - .4, MORN + .5)));
  const bgc = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#0b1030'), nk), fgc = new THREE.Color('#cfe8ff').lerp(new THREE.Color('#0b1030'), nk);
  lights('#' + bgc.getHexString(), new THREE.Fog(fgc, lerp(60, 18, nk), lerp(260, 70, nk)), lerp(1.0, .45, nk), lerp(.9, .3, nk), K3(20, 40, 30), K3(0, 0, 0));
  moon.visible = nk > .3; moon.position.copy(K3(-30, 38, -85)); starsK.forEach(m => m.visible = nk > .5);
  // ===== çadır + ateş =====
  tent.visible = t > TENT; tent.scale.set(1, Math.max(.01, easeOutBack(clamp(seg(t, TENT + .1, TENT + .7)))), 1);
  const fOn = seg(t, 4.3, 4.9), boomK = t > BOOM ? 1 - seg(t, BOOM + .8, BOOM + 1.8) : 0, green = t > 21.0 && t < BOOM + 1.8;
  if (fOn > 0) fire.forEach((m, i) => { const a = i * 2.1 + t * 3, r = .12 + hash(i) * .25, fl = .7 + .3 * Math.sin(t * 17 + i * 3); const big = 1 + boomK * (4 + hash(i * 3) * 4);
    m.visible = true; m.position.set(KX + Math.cos(a) * r * (1 + boomK * 1.5), .3 * fl * fOn * big, Math.sin(a) * r * (1 + boomK * 1.5)); m.scale.set(fOn * (1 + boomK * 2), fl * fOn * big, fOn * (1 + boomK * 2)); m.rotation.set(0, 0, Math.sin(t * 9 + i) * .15);
    m.material.color.set(green ? ['#b8ff6a', '#7dff3a', '#3fdc2a'][i % 3] : ['#ffd84a', '#ff8a1a', '#ff4a1a'][i % 3]); });
  fLt.position.copy(K3(0, 1.2, 0)); fLt.color.set(green ? '#7dff3a' : '#ff9a3a'); fLt.intensity = fOn * (6 + 14 * nk) * (.85 + .15 * Math.sin(t * 23)) * (1 + boomK * 3);
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  const SIT = (c, x) => { stand(c, KX + x, 2.25, Math.PI); c.sit(); c.root.position.y = .15; };
  if (t < TENT) { const k = seg(t, 0, TENT - .3); stand(A, lerp(KX + 5, KX - .6, k), lerp(10, 3.3, k), Math.PI + .7 * (1 - k)); stand(J, lerp(KX + 6.2, KX + .6, k), lerp(10.6, 3.6, k), Math.PI + .7 * (1 - k)); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } }
  else { SIT(A, -.6); SIT(J, .6);
    if (t > 5.4) { stk[0].visible = stk[1].visible = true; A.armR.rotation.x = J.armR.rotation.x = -1.0; A.armR.rotation.z = J.armR.rotation.z = -.2; }
    msh.forEach(m => m.material.color.set(t > BOOM + .2 ? '#1a1a1a' : t > 8 ? '#f0d8a8' : '#ffffff'));
    if (t < NIGHT) { talk(J, JSAY1 + .1, 8.6); if (t > JSAY1) J.head.rotation.y = .5; if (t < 5.4) { A.armR.rotation.x = -.3; } }
    else if (t < SCARE) { const look = t > 10.4; A.head.rotation.y = J.head.rotation.y = look ? -.7 : 0; A.face(t > 11.2 ? 'scared' : 'happy'); J.face(t > 11.2 ? 'shock' : 'happy'); if (t > BEARW) { A.head.rotation.y = J.head.rotation.y = -.35; } }
    else if (t < FART) { A.face('scared'); J.face('scared'); A.root.position.x += Math.sin(t * 40) * .02; A.armL.rotation.x = -1.2; A.armL.rotation.z = .4; }
    else if (t < BOOM) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); J.face('shock'); J.head.rotation.y = .6; A.root.position.y += Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, DRIFT)); }
    else if (t < MORN) { A.face('shock'); J.face('shock'); A.head.rotation.x = J.head.rotation.x = t < CLIMB ? -.2 : -.5; A.head.rotation.y = J.head.rotation.y = t < CLIMB ? 0 : .5; if (t < BOOM + .7) { A.root.position.z += .3 * Math.sin(seg(t, BOOM, BOOM + .7) * Math.PI); J.root.position.z += .3 * Math.sin(seg(t, BOOM, BOOM + .7) * Math.PI); } }
    else if (t < JSAY) { A.face('relaxed'); J.face('happy'); A.head.rotation.y = J.head.rotation.y = .4; }
    else { talk(J, JSAY + .05, 38.2); J.head.rotation.y = .8; J.armL.rotation.x = -1.3; J.armL.rotation.z = .5; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.3;
      if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } } }
  // ===== ayı =====
  const bw = (sp) => bLeg.forEach((g, i) => g.rotation.x = Math.sin(t * sp + (i === 0 || i === 3 ? 0 : Math.PI)) * .6);
  if (t > 10.3) { bear.visible = true; bMo.scale.copy(bear.userData.ms); bHead.rotation.set(0, 0, 0); bear.rotation.set(0, 0, 0); bLeg.forEach(g => g.rotation.set(0, 0, 0));
    if (t < BEARW) { const k = sm(seg(t, 10.3, 11.1)); bear.position.set(KX + 5, 0, lerp(-8.6, -5.6, k)); bear.rotation.y = -.5; if (k < 1) bw(10);
      if (t > 11.1) { const r = sm(seg(t, 11.1, 11.5)) * (1 - seg(t, 12.2, 12.5)); bear.rotation.x = -r * .9; bear.position.y = r * .4; bMo.scale.y = bear.userData.ms.y * (1 + 5 * r); bLeg[0].rotation.x = bLeg[1].rotation.x = -r * 1.6; } }
    else if (t < BOOM) { const k = seg(t, BEARW, 15.1); bear.position.set(lerp(KX + 4.7, KX + BEND[0], k), 0, lerp(-5.4, BEND[1], k)); bear.rotation.y = Math.atan2(-2.4, 3.5); if (k < 1) bw(7); bMo.scale.y = bear.userData.ms.y * (1.8 + Math.sin(t * 8)); if (t > FART) bHead.rotation.y = -.4; }
    else if (t < CLIMB + 1.0) { const k = sm(seg(t, CLIMB, CLIMB + 1.0)); if (t < CLIMB) { bear.position.set(KX + BEND[0] + seg(t, BOOM, BOOM + .4) * .8, Math.sin(seg(t, BOOM, BOOM + .6) * Math.PI) * 1.2, BEND[1] - seg(t, BOOM, BOOM + .4) * .5); bear.rotation.y = Math.atan2(-2.4, 3.5); bear.rotation.x = -.5 * Math.sin(seg(t, BOOM, BOOM + .6) * Math.PI); bMo.scale.y = bear.userData.ms.y * 5; }
      else { bear.position.set(lerp(KX + BEND[0] + .8, KX + TRX + 1.9, k), 0, lerp(BEND[1] - .5, TRZ, k)); bear.rotation.y = -Math.PI / 2 - .3 * (1 - k); bw(16); bMo.scale.y = bear.userData.ms.y * 5; } }
    else { const k = sm(seg(t, CLIMB + 1.0, TOP)); bear.rotation.set(0, -Math.PI / 2, 0); bear.rotation.order = 'YXZ'; bear.rotation.x = -Math.PI / 2 * Math.min(1, k * 3) * (t < TOP ? 1 : 1); bear.position.set(KX + TRX + 1.15 + .3, lerp(0, 5.6, k) + .9, TRZ); bMo.scale.y = bear.userData.ms.y * 3;
      if (k < 1) bLeg.forEach((g, i) => g.rotation.x = Math.sin(t * 14 + i * 1.6) * .6); else { bLeg[0].rotation.x = bLeg[1].rotation.x = -.6; bHead.rotation.x = .9; bHead.rotation.y = Math.sin(t * 2) * .3; if (t > 33.1 && t < 33.8) { bLeg[1].rotation.x = -1.6 + Math.sin(t * 20) * .4; } } } }
  // ===== bekçi =====
  if (t > MORN) { U.root.visible = true; rHat.visible = rShirt.visible = rBadge.visible = true; const k = seg(t, MORN + .3, 30.6); const px = lerp(KX + 9, KX + 1.8, k), pz = lerp(6, -1.0, k);
    stand(U, px, pz, k < 1 ? Math.atan2(-7.2, -7) : Math.atan2(TRX - 1.8, TRZ + 1.0)); if (k < 1) U.walk(t, 8, .6); U.face('relaxed');
    if (k >= 1) { U.head.rotation.x = -.4; U.face('shock'); talk(U, RSAY + .05, 33.1, 'shock'); if (t > 32.3) { U.armR.rotation.x = -2.6; } } if (t > ASH) { U.face('shock'); U.head.rotation.x = 0; U.root.rotation.y = Math.atan2(-1.6, 3.4); } }
  // ===== osuruk =====
  if (t > FART && t < BOOM + .3) { const src = held(A, 0, .5, .25); const ee = t - FART;
    fC.forEach((m, j) => { const life = 1.8, q = (t / life + hash(j + 4)) % 1, tb = t - q * life; if (tb < FART) return; const drift = seg(t, DRIFT, 21.4); const tx = KX, tz = 0;
      const bx = src.x + (hash(j * 3) - .5) * q * 1.2, bz = src.z + q * .6 + (hash(j * 7) - .5) * q, by = src.y + q * .8;
      m.visible = true; m.position.set(lerp(bx, tx + (hash(j * 3) - .5) * .8, drift * (.5 + .5 * q)), lerp(by, .5 + q * .6, drift), lerp(bz, tz + (hash(j * 7) - .5) * .8, drift * (.5 + .5 * q))); m.scale.setScalar(.15 + q * .6); m.material.opacity = .65 * (1 - q * .7); });
    if (ee < .9) rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); }
  // ===== patlama =====
  if (t > BOOM && t < BOOM + 2.0) { const e = t - BOOM; fC.forEach((m, j) => { const a = hash(j) * Math.PI * 2, sp = 1 + hash(j * 3) * 4, up = 4 + hash(j * 5) * 8; m.visible = true; const ee = Math.min(e, 2.5);
      m.position.set(KX + Math.cos(a) * sp * ee * .8, Math.max(.2, up * ee - 2.5 * ee * ee), Math.sin(a) * sp * ee * .8); m.scale.setScalar(.4 + ee * .9); m.material.opacity = .7 * (1 - seg(e, .9, 2.0)); });
    if (e < 1.2) rings.forEach((r, i) => { const qq = e / 1.2 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#b8ff6a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(K3(0, .4 + i * .8, 0)); r.scale.setScalar(.6 + qq * 9); r.material.opacity = .9 * (1 - qq); });
    if (e < .8) shk = Math.max(shk, .14 * (1 - e / .8)); }
  // ===== kamera =====
  const H2 = c => c.headPos();
  if (t < TENT) { cam.copy(K3(7, 2.8, 13)); look.copy(K3(0, 1.2, 2)); fov = 54; }
  else if (t < JSAY1) { cam.copy(K3(.6, 2.6, 7.4)); look.copy(K3(-1.6, .9, -1.2)); fov = 56; }
  else if (t < NIGHT) { const h = H2(J); cam.copy(h).add(V3(-.5, -.15, -1.5)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < BUSH) { cam.copy(K3(1.5, 2.4, 9)); look.copy(K3(-1, 4, -6)); fov = 58; }
  else if (t < BEARW) { cam.copy(K3(1.2, 1.6, 1.5)); look.copy(K3(4.8, 1.2, -6.2)); fov = 52; if (t > 11.1 && t < 12.2) shk = Math.max(shk, .04); }
  else if (t < SCARE) { cam.copy(K3(-5.5, 2.6, 6.5)); look.copy(K3(1.5, 1.1, -1)); fov = 54; }
  else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.5, -.1, -1.4)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else if (t < DRIFT) { cam.copy(K3(-3.4, 1.3, 4.6)); look.copy(K3(-.6, .8, 2.2)); fov = 54; }
  else if (t < 21.7) { cam.copy(K3(-3.2, 2.2, 5.4)); look.copy(K3(-.2, .7, .8)); fov = 56; }
  else if (t < CLIMB) { cam.copy(K3(0, 3.2, 12)); look.copy(K3(0, 2.8, 0)); fov = 60; }
  else if (t < TOP) { cam.copy(K3(3, 3.5, -13)); look.copy(bear.position).add(V3(0, 1, 0)); fov = 58; }
  else if (t < MORN) { cam.copy(K3(-2.6, 5.6, 0)); look.copy(bear.position).add(V3(0, .3, 0)); fov = 56; }
  else if (t < RSAY) { cam.copy(K3(7, 3, 10)); look.copy(K3(-1.5, 2.2, -2)); fov = 58; }
  else if (t < 33.1) { const h = H2(U); const yw = U.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.9, -.1, Math.cos(yw) * 1.9)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < JSAY) { cam.copy(K3(-1.5, 5.4, 2.5)); look.copy(bear.position).add(V3(0, .3, 0)); fov = 54; }
  else if (t < ASH) { const h = H2(J); cam.copy(h).add(V3(-1.0, -.1, -1.5)); look.copy(h).add(V3(-.2, -.25, 0)); fov = 50; }
  else { const h = H2(A); cam.copy(h).add(V3(.3, -.05, -1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
