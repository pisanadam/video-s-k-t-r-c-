  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  pkG.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 60, 260), 1.0, .9, P3(20, 40, 30), P3(0, 0, 0));
  // ===== araba =====
  const cp = cPose(t); car.visible = true; car.position.set(cp.x, cp.y, cp.z); car.rotation.set(0, cp.yaw, cp.tilt); car.updateMatrixWorld(true);
  const spinning = t > BURN - .6 && t < 31.0; carW.forEach((w, i) => { w.rotation.z = spinning ? -t * (i < 2 ? 30 : 12) : 0; });
  if (t > BURN - .6 && t < SPIN) { car.rotation.y += Math.sin(t * 40) * .02; car.position.y += Math.abs(Math.sin(t * 33)) * .03; }
  if (t > LAND && t < LAND + .4) car.position.y += -.12 * Math.sin(seg(t, LAND, LAND + .4) * Math.PI);
  car.updateMatrixWorld(true);
  const SEAT = (c, lz) => { c.root.position.copy(car.localToWorld(V3(-.15, .38, lz))); c.root.quaternion.copy(car.quaternion).multiply(qY90); c.sit(); };
  skid.forEach((m, i) => { m.visible = t > 10.5; m.material.opacity = .55 * seg(t, 10.5, 16 + i * 2); });
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy');
  if (t < INCAR) { const k = seg(t, 0, INCAR - .5); const ax = lerp(PRX + 10, PRX + 4.3, k), az = lerp(8, .6, k); stand(A, ax, az, k < 1 ? Math.atan2(-5.7, -7.4) : -Math.PI / 2); stand(J, ax + .9, az - .9, k < 1 ? Math.atan2(-5.7, -7.4) : -Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); } else { talk(J, 2.0, 3.0); J.head.rotation.y = .4; } }
  else { SEAT(A, .42); SEAT(J, -.42); J.armL.rotation.x = J.armR.rotation.x = -1.25; A.armL.rotation.x = A.armR.rotation.x = -.3;
    if (t < BURN) { talk(J, JSAY1 + .1, 9.7); if (t > 7.9 && t < 9.6) { J.armR.rotation.x = -2.6; J.armR.rotation.z = .2; } A.head.rotation.y = t > JSAY1 ? .5 : 0; }
    else if (t < DIZZY) { J.face('happy'); A.face(t < 11.6 ? 'shock' : 'happy'); if (t > 11.6) { A.armL.rotation.x = A.armR.rotation.x = -2.8; } }
    else if (t < FART) { J.face('happy'); A.face(t < 15.2 ? 'scared' : 'shock'); A.head.rotation.z = Math.sin(t * 6) * .3 * seg(t, DIZZY, 15); A.body.rotation.z = Math.sin(t * 6 + 1) * .12 * seg(t, DIZZY, 15.5);
      if (t > 15.2) { const hp = A.headPos(); starRing(t, hp, hp.y + .45); } }
    else if (t < MIX + .1) { A.face(t < FART + .6 ? 'shock' : 'sneaky'); J.face(t < FART + .4 ? 'happy' : 'shock'); A.body.position.y = Math.abs(Math.sin(t * 30)) * .04 * (1 - seg(t, FART, MIX)); }
    else if (t < LIFT) { A.face('shock'); J.face('shock'); J.head.rotation.x = -.5; A.head.rotation.x = -.5; }
    else if (t < LAND) { A.face('happy'); J.face(t < AIR ? 'shock' : 'happy'); const s = Math.sin(t * 10); A.armL.rotation.x = -2.6 + s * .3; A.armR.rotation.x = -2.6 - s * .3; if (t > AIR) { J.armL.rotation.x = -2.7; } }
    else if (t < JSAY) { A.face('scared'); J.face('shock'); A.head.rotation.y = -.6; J.head.rotation.y = .5; }
    else { talk(J, JSAY + .05, 38.6); J.head.rotation.y = .7; J.armR.rotation.x = -1.5; J.armR.rotation.z = -.4; A.face(t < ASH ? 'sneaky' : 'happy'); A.head.rotation.y = -.3;
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } } }
  // ===== polis =====
  let copP = null;
  if (t > LAND) { const k = sm(seg(t, LAND, 31.5)); polC.visible = true; polC.position.set(lerp(PRX + 32, PRX + 9, k), 0, 7.2); polC.rotation.set(0, Math.PI, 0); polL[0].material.color.set(Math.floor(t * 6) % 2 ? '#ff2020' : '#550808'); polL[1].material.color.set(Math.floor(t * 6) % 2 ? '#0a1650' : '#2060ff');
    const ce = cPose(32), fx = Math.cos(ce.yaw), fz = -Math.sin(ce.yaw), sx = Math.sin(ce.yaw), sz = Math.cos(ce.yaw);
    copP = V3(ce.x + fx * 1.3 + sx * 2.1, 0, ce.z + fz * 1.3 + sz * 2.1);
    if (t > 31.5) { const U2 = osman; U2.root.visible = true; const kk = seg(t, 31.5, 32.6); const st = V3(PRX + 8.2, 0, 5.7); const px = lerp(st.x, copP.x, kk), pz = lerp(st.z, copP.z, kk);
      stand(U2, px, pz, kk < 1 ? Math.atan2(copP.x - st.x, copP.z - st.z) : Math.atan2(ce.x - copP.x, ce.z - copP.z)); if (kk < 1) U2.walk(t, 8, .6);
      U2.face('angry'); if (kk >= 1) { talk(U2, COPT + .05, 33.9, 'angry'); U2.armL.rotation.z = .7; U2.armR.rotation.z = -.7; U2.armL.rotation.x = U2.armR.rotation.x = -.3; }
      if (t > ASH) { U2.face('shock'); U2.armL.rotation.z = U2.armR.rotation.z = 0; U2.armL.rotation.x = U2.armR.rotation.x = 0; } } }
  // ===== dubalar kasırgaya =====
  cones.forEach((g, i) => { const a0 = i / 8 * Math.PI * 2 + .2; const k = seg(t, 22.8 + i * .25, 25.3 + i * .25); g.visible = k < 1; const r = lerp(7, 1.5, k), a = a0 + k * 9, h = k * k * 11; g.position.set(Math.cos(a) * r, h, Math.sin(a) * r); g.rotation.set(k * 8, 0, k * 5); });
  // ===== lastik dumanı =====
  const mixK = seg(t, 19.4, 22.2);
  smk.forEach((m, j) => { const life = 1.6, q = (t / life + hash(j)) % 1, tb = t - q * life; if (tb < BURN - .6 || tb > 25.0) return; const p = cPose(tb); const w = cLoc(p, -1.25, .15, j % 2 ? .9 : -.9);
    const amp = tb < SPIN ? .55 : 1; let x = w.x + (hash(j * 3) - .5) * q * 2.5, y = w.y + q * 1.6 * amp, z = w.z + (hash(j * 7) - .5) * q * 2.5;
    if (mixK > 0) { const a = Math.atan2(z, x - PRX) + mixK * t * 1.5, r = Math.hypot(x - PRX, z) * (1 - .4 * mixK); x = PRX + Math.cos(a) * r; z = Math.sin(a) * r; y += mixK * q * 2; }
    m.visible = true; m.position.set(x, y, z); m.scale.setScalar((.25 + q * 1.2) * amp); m.material.color.set('#d8d8d8').lerp(new THREE.Color('#8fcf4a'), mixK * (j % 3 ? 1 : .5)); m.material.opacity = .7 * (1 - q); });
  // ===== osuruk =====
  if (t > FART && t < FART + 3.8) { fC.forEach((m, j) => { const life = 1.4, q = (t / life + hash(j + 9)) % 1, tb = t - q * life; if (tb < FART || tb > FART + 2.3) return; const p = cPose(tb); const w = cLoc(p, -.55, .55, .42);
      m.visible = true; m.position.set(w.x + (hash(j * 3) - .5) * q * 1.6, w.y + q * 1.0 + (hash(j * 5) - .5) * q, w.z + (hash(j * 7) - .5) * q * 1.6); m.scale.setScalar(.18 + q * .8); m.material.opacity = .7 * (1 - q); });
    const ee = t - FART; if (ee < .9) { const src = car.localToWorld(V3(-.4, .6, .42)); rings.forEach((r, i) => { const qq = ee / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(src); r.scale.setScalar(.4 + qq * 3); r.material.opacity = .8 * (1 - qq); }); } }
  // ===== yeşil kasırga =====
  const tg = sm(seg(t, 21.4, 24.0)) * (1 - seg(t, 30.0, 31.6)); if (tg > 0) { const H = 13 * sm(seg(t, 21.4, 24.0)); tor.forEach((m, i) => { const h = (hash(i) * 13 + t * 2.2) % 13; if (h > H) return; const r = (.5 + h * .33) * (.6 + .4 * tg), a = i * 2.399 + t * (6 - h * .2);
      m.visible = true; m.position.set(PRX + Math.cos(a) * r, h + (1 - tg) * 0, Math.sin(a) * r); m.scale.setScalar((.45 + h * .07 + hash(i * 3) * .3) * (.5 + .5 * tg)); m.material.opacity = .55 * tg; }); if (t > TORN && t < LAND) shk = Math.max(shk, .03); }
  // ===== kamera =====
  const H2 = c => c.headPos();
  if (t < INCAR) { cam.copy(P3(12.5, 4.2, 12)); look.copy(P3(3.5, 1, 1.5)); fov = 52; }
  else if (t < JSAY1) { const k = seg(t, INCAR, JSAY1); cam.copy(P3(lerp(8.8, 7.2, k), 1.7, lerp(3.2, 1.8, k))); look.copy(P3(2.2, 1.1, 0)); fov = 50; }
  else if (t < BURN) { const h = H2(J); cam.copy(car.localToWorld(V3(2.7, 1.95, -.7))); look.copy(h).add(V3(0, -.25, 0)); fov = 48; }
  else if (t < SPIN) { cam.copy(car.localToWorld(V3(-3.6, .9, -2.6))); look.copy(car.localToWorld(V3(-1.2, .5, -.9))); fov = 55; shk = Math.max(shk, .04); }
  else if (t < DIZZY) { const a = .3 + (t - SPIN) * .08; cam.copy(P3(Math.sin(a) * 13, 6.5, Math.cos(a) * 13)); look.copy(P3(0, .6, 0)); fov = 56; }
  else if (t < FART) { const h = H2(A); cam.copy(car.localToWorld(V3(1.35, 2.05, .55))); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
  else if (t < MIX) { cam.copy(P3(0, 3.5, 9)); look.copy(P3(0, .9, 0)); fov = 58; }
  else if (t < TORN) { cam.copy(P3(0, 4, 10)); look.copy(P3(0, 1.2, 0)); fov = 58; }
  else if (t < LIFT) { cam.copy(P3(0, 1.0, 16)); look.copy(P3(0, 5.2, 0)); fov = 64; }
  else if (t < AIR) { cam.copy(P3(0, 2.5, 15)); look.copy(P3(0, car.position.y * .7 + 1, 0)); fov = 60; }
  else if (t < LAND - .5) { const a = (t - AIR) * .25; cam.copy(P3(Math.sin(a) * 13, 7.5, Math.cos(a) * 13)); look.copy(P3(0, car.position.y, 0)); fov = 55; }
  else if (t < COPT) { cam.copy(P3(-4, 2.6, 11)); look.copy(P3(3.5, 1, 3)); fov = 58; }
  else if (t < JSAY) { const h = H2(osman); const yw = osman.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.8, -.15, Math.cos(yw) * 1.8)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else if (t < ASH) { const h = H2(J); cam.copy(car.localToWorld(V3(1.9, 2.0, -.2))); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
  else { const h = H2(A); cam.copy(car.localToWorld(V3(1.6, 1.95, .75))); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
