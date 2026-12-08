  const O = osman, Y = yusuf; const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const seatIn = (c, obj, x, s, z) => { obj.updateMatrixWorld(true); obj.getWorldQuaternion(c.root.quaternion); c.root.position.copy(obj.localToWorld(V3(x, s - .8, z))); c.legL.rotation.x = c.legR.rotation.x = -Math.PI / 2; };
  lpG.visible = true; A.root.visible = J.root.visible = true;
  if (t < FW) lights('#8fd0ff', new THREE.Fog('#cfe8ff', 90, 340), .95, .85, W3(30, 40, 30), W3(0, 0, 0));
  else lights('#141a3a', new THREE.Fog('#141a3a', 90, 340), .62, .38, W3(-30, 40, 30), W3(0, 0, 0));
  capB.forEach(m => m.visible = !(t > CAP && t < JSAY + .5));
  // ===== dönme dolap =====
  const phi = t < WHEEL ? .1 * (t - WHEEL) : Math.PI * sm(seg(t, WHEEL, 7.4)) + .05 * Math.max(0, t - 7.4);
  whR.rotation.z = phi; gnd.forEach((g, i) => { const a = -Math.PI / 2 + phi + i * Math.PI / 4; g.visible = true; g.position.set(LPX + WHX + WR * Math.cos(a), WHY + WR * Math.sin(a), WHZ); g.rotation.z = .04 * Math.sin(t * 2 + i); });
  // ===== hız treni =====
  const cartPose = (tt, o) => { const e = Math.max(0, tt - COAST); const u = 3.44 + .8 * Math.min(e, 1.6) + 1.9 * Math.max(0, e - 1.6); const p = cP(u), d = cP(u + .02).sub(p); o.position.copy(p).add(V3(0, .12, 0)); o.rotation.set(-Math.atan2(d.y, Math.hypot(d.x, d.z)), Math.atan2(d.x, d.z), 0); return u; };
  cart.visible = true; cartPose(t < CANDY ? t : COAST, cart);
  // ===== karakterler =====
  A.face('happy'); J.face('happy'); const torso = A.body.children[0];
  let bell = eo(seg(t, GULP + .3, GULP + .7)) * (1 - seg(t, FART, FART + .6)); torso.scale.set(1 + .35 * bell, 1 + .05 * bell, 1 + 1.0 * bell);
  if (t < WHEEL) { const k = seg(t, 0, WHEEL); stand(A, LPX - .7, lerp(28, 21, k), Math.PI); stand(J, LPX + .7, lerp(28.4, 21.4, k), Math.PI); A.walk(t, 8, .6); J.walk(t + .2, 8, .6); A.head.rotation.y = -.5; J.head.rotation.y = -.6; }
  else if (t < COAST) { seatIn(A, gnd[0], -.45, -1.89, -.3); seatIn(J, gnd[0], .45, -1.89, -.3); talk(J, 5.4, 8.9);
    if (t > CITY) { J.armR.rotation.x = -1.7; J.armR.rotation.z = .2; A.face(t > 7.9 ? 'shock' : 'happy'); } else { A.head.rotation.y = .3 * Math.sin(t * 1.5); J.head.rotation.y = -.3; } }
  else if (t < CANDY) { seatIn(A, cart, -.38, .62, -.15); seatIn(J, cart, .38, .62, -.15);
    if (t > 11.6) { const sc = Math.floor(t * 6) % 2 ? 'shock' : 'scared'; A.face(sc); J.face(sc); A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; A.armL.rotation.z = -.3; A.armR.rotation.z = .3; J.armL.rotation.z = -.3; J.armR.rotation.z = .3; }
    if (t > CAP && t < CAP + 1.2) { J.face('shock'); J.armR.rotation.x = -3.0; J.armL.rotation.x = -3.0; J.head.rotation.y = .5; } }
  else if (t < BUMP) { const tr = t < TURN; stand(A, LPX + 1.5, 8.6, tr ? Math.PI : 0); stand(J, LPX + 3.1, 8.7, tr ? Math.PI : -.5);
    Y.root.visible = true; stand(Y, LPX + 2.2, 4.9, 0); Y.face('happy'); talk(Y, 17.4, 18.6); Y.armR.rotation.x = t < TURN ? -1.4 : 0;
    cnd.visible = true; let cp, cs = .3 + 1.2 * eo(seg(t, 17.5, 18.6));
    if (t < HAND) cp = handPos(Y, true);
    else if (t < TURN) { A.armR.rotation.x = -1.4; cp = handPos(Y, true).lerp(handPos(A, true), eo(seg(t, HAND, HAND + .5))); if (t > HAND + .5) Y.armR.rotation.x = -.3; }
    else { A.armR.rotation.x = -1.0; A.armR.rotation.z = .25; cp = handPos(A, true); A.face(t > 20.2 ? 'sneaky' : 'happy'); J.face('shock'); J.head.rotation.y = -.5;
      if (t > GULP) { const k = clamp((t - GULP) / .3); const mo = A.headPos().sub(V3(0, .48, -.2)); cs = 1.5 * (1 - k); cp = cp.clone().lerp(mo.sub(V3(0, 1.45 * cs, 0)), eo(k)); A.face('talk'); if (k >= 1) cnd.visible = false; }
      if (t > GULP + .3) { A.face(t < RUMB ? 'happy' : 'scared'); A.armR.rotation.set(0, 0, 0); }
      if (t > RUMB) { torso.scale.x += .1 * Math.sin(t * 25); torso.scale.z += .14 * Math.sin(t * 31); A.armL.rotation.x = A.armR.rotation.x = -.55; A.armL.rotation.z = .35; A.armR.rotation.z = -.35; A.root.position.x += Math.sin(t * 40) * .02; J.face('shock'); J.head.rotation.y = -.8; } }
    cnd.position.copy(cp); cnd.scale.setScalar(Math.max(.001, cs)); cnd.rotation.set(0, 0, 0);
    if (t < TURN && t > 17.6) { A.head.rotation.x = -.15; } }
  // ===== çarpışan arabalar =====
  const setCar = (g, x, z, yaw, y = 0, rx = 0, rz = 0) => { g.visible = true; g.position.set(AX + x, y, AZ + z); g.rotation.set(rx, yaw, rz); };
  const E = th => [8 * Math.cos(th), -.5 + 5 * Math.sin(th), Math.atan2(8 * Math.sin(th), -5 * Math.cos(th))];
  const aP = tt => E(Math.PI / 2 - 1.6 * (tt - ROCK));
  const skyP = e => [4 + 14 * Math.sin(1.1 * e), 19 + 4 * Math.sin(2.2 * e)];
  let carA = null;
  if (t >= BUMP) {
    bcars.forEach((g, i) => { if (i < 2) return; const u = g.userData; const k = NPK[i - 2]; const hT = ROCK + k / 1.6; const th = Math.PI / 2 - k + .15 * Math.max(0, ROCK - t); const [x, z, yaw] = E(th);
      u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms);
      if (t < hT) { setCar(g, x, z, yaw); if (t > FART) { u.aL.rotation.x = -.5; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }
      else if (t < FW) { const e = t - hT; setCar(g, x + Math.cos(th) * 4 * e, z + Math.sin(th) * 3 * e, yaw + e * 3, 10 * e + 3 * e * e, -e * 5 * (i % 2 ? 1 : -1), e * 4); u.aL.rotation.x = u.aR.rotation.x = -2.9; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } });
    // J arabası
    if (t < HIT) { const k = seg(t, LANE, HIT); const ax = lerp(-9, -.8, seg(t, BUMP, HIT)); setCar(bcars[1], ax - 2.3 - 3 * (1 - k) * (1 - k), 4.5, Math.PI / 2); }
    else setCar(bcars[1], -3.1 - .4 * eo(seg(t, HIT, HIT + .3)), 4.5, Math.PI / 2);
    // A arabası
    const cA = bcars[0];
    if (t < HIT) setCar(cA, lerp(-9, -.8, seg(t, BUMP, HIT)), 4.5, Math.PI / 2);
    else if (t < ROCK) { const k = eo(seg(t, HIT, HIT + .35)); setCar(cA, -.8 + .8 * k, 4.5, Math.PI / 2, 0, t < HIT + .4 ? -.15 * Math.sin(seg(t, HIT, HIT + .4) * Math.PI) : 0); if (t > 32.4) { const v = seg(t, 32.4, ROCK); cA.position.y = Math.abs(Math.sin(t * 40)) * .07 * v; cA.rotation.z = Math.sin(t * 33) * .04 * v; shk = Math.max(shk, .02 * v); } }
    else if (t < LAUNCH) { const [x, z, yaw] = aP(t); setCar(cA, x, z, yaw, 0, 0, -.12); shk = Math.max(shk, .03); }
    else if (t < FW) { const e = t - LAUNCH; const [x, z, yaw] = aP(LAUNCH); setCar(cA, x, z, yaw, 9 * e + 6 * e * e, -1.2 * eo(seg(e, 0, .4)), Math.sin(e * 8) * .2); }
    else if (t < LAND) { const e = t - FW; const [x, y] = skyP(e); const dx = 15.4 * Math.cos(1.1 * e), dy = 8.8 * Math.cos(2.2 * e); cA.visible = true; cA.position.set(LPX + x, y, -14); cA.rotation.set(-Math.atan2(dy, Math.abs(dx)), dx > 0 ? Math.PI / 2 : -Math.PI / 2, Math.sin(e * 3) * .3); carA = 'sky'; }
    else { const k = seg(t, LAND, LAND + .5); setCar(cA, 0, 0, 0, 25 * (1 - k) * (1 - k), 0, k < 1 ? 0 : .08); if (t > LAND + .5 && t < LAND + 1.0) shk = Math.max(shk, .12 * (1 - seg(t, LAND + .5, LAND + 1.0))); }
    if (t < HIT + .3 && t > HIT) shk = Math.max(shk, .08);
    seatIn(A, cA, 0, .82, -.25);
    if (t < FW || t > LAND) { if (t < LAND) seatIn(J, bcars[1], 0, .82, -.25); else { stand(J, AX + 2.3, AZ + .9, -1.2); } } else J.root.visible = false;
    // yüzler
    if (t < HIT) { A.face('happy'); J.face(t > LANE ? 'sneaky' : 'happy'); }
    else if (t < FART) { A.face('shock'); J.face('happy'); A.head.rotation.y = .6; }
    else if (t < ROCK) { A.face(t < 32.3 ? 'shock' : t < 32.9 ? 'sneaky' : 'scared'); J.face('shock'); }
    else if (t < FW) { A.face('shock'); A.armL.rotation.x = A.armR.rotation.x = -2.8; J.face('shock'); }
    else if (t < LAND) { A.face('happy'); A.armL.rotation.x = A.armR.rotation.x = -2.8; A.armL.rotation.z = -.4; A.armR.rotation.z = .4; }
    else if (t < GOR) { A.face('shock'); J.face('shock'); }
    else if (t < JSAY) { A.face('sneaky'); J.face('relaxed'); A.head.rotation.y = -.3; }
    else { talk(J, 48.7, 52.5); J.armR.rotation.x = -1.6; J.armR.rotation.z = .35; A.face('happy'); if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
    // osuruk bulutu
    if (t > FART && t < FART + 2.2) { const src = cA.localToWorld(V3(0, .8, -1.2)); const ee = t - FART; fC.forEach((m, j) => { if (j > 22) return; const q = (ee * .8 + hash(j)) % 1; m.visible = true; m.position.copy(src).add(V3(-q * 1.8, q * 1.1, (hash(j * 3) - .5) * q * 1.2)); m.scale.setScalar(.1 + q * .35); m.material.opacity = .6 * (1 - q) * (1 - seg(ee, 1.6, 2.2)); }); }
    // roket alevi
    if (t > 33.0 && t < LAND) { const sz = t < ROCK ? seg(t, 33.0, ROCK) : 1.6; cA.updateMatrixWorld(true); flmB.forEach((m, i) => { const q = (t * 4 + hash(i)) % 1; m.visible = true; m.position.copy(cA.localToWorld(V3((hash(i * 3) - .5) * .7, .5 + (hash(i * 5) - .5) * .3, -1.2 - q * 1.6 * sz))); m.quaternion.copy(cA.quaternion).multiply(qX90); m.scale.setScalar((1 - q) * sz + .2); m.material.opacity = 1 - q; }); }
    // gökyüzünde yeşil iz
    if (carA === 'sky') { const e = t - FW; fC.forEach((m, j) => { const q = (e * 1.5 + hash(j)) % 1; const [x, y] = skyP(e - q * .9); m.visible = true; m.position.set(LPX + x + (hash(j * 3) - .5) * q, y + (hash(j * 5) - .5) * q, -14.5); m.scale.setScalar(.25 + q * .7); m.material.opacity = .55 * (1 - q); }); }
    // iniş dumanı
    if (t > LAND + .5) { const e = t - LAND - .5; smk.forEach((m, j) => { const q = (e * .35 + hash(j)) % 1; m.visible = true; m.position.set(AX + (hash(j * 3) - .5) * 1.5 + q * .5, .8 + q * 3.5, AZ - .6 + (hash(j * 7) - .5)); m.scale.setScalar(.2 + q * .6); m.material.opacity = .55 * (1 - q) * Math.min(1, e * 3); });
      if (e < .9) rings.forEach((r, i) => { const q = e / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#ffd84a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(AX, .3, AZ); r.scale.setScalar(.5 + q * 6); r.material.opacity = .8 * (1 - q); }); }
  } else { bcars.forEach(g => g.visible = false); }
  // ===== uçan şapka =====
  if (t > CAP && t < CANDY) { cartPose(CAP, dmy); dmy.updateMatrixWorld(true); const p0 = dmy.localToWorld(V3(.38, 1.85, -.15)); const fw = V3(0, 0, 1).applyQuaternion(dmy.quaternion); const e = t - CAP; capF.visible = true; capF.position.copy(p0).addScaledVector(fw, 7.5 * (1 - Math.exp(-2 * e))).add(V3(0, 2.5 * e, 0)); capF.rotation.set(e * 7, e * 5, e * 3); }
  if (t > JSAY && t < JSAY + .5) { const k = seg(t, JSAY, JSAY + .5); capF.visible = true; capF.position.copy(J.headPos()).add(V3(0, -.07 + 6 * (1 - k) * (1 - k), 0)); capF.rotation.set(0, J.root.rotation.y + (1 - k) * 9, 0); }
  // ===== görevli =====
  if (t > GOR) { O.root.visible = true; const k = seg(t, GOR, GOR + 1.0); stand(O, lerp(AX - 7, AX - 2.1, k), lerp(AZ + 3.2, AZ + 1.0, k), k < 1 ? Math.PI / 2 + .3 : Math.PI / 2 - .35); if (k < 1) O.walk(t, 9, .6);
    O.face('angry'); if (t > 46.5 && t < 48.3) { talk(O, 46.6, 48.1, 'angry'); O.armR.rotation.x = -1.5; O.armR.rotation.z = Math.sin(t * 10) * .25; O.armL.rotation.x = -.4; }
    if (t > ASH) O.face('shock'); }
  // ===== havai fişekler =====
  FWB.forEach(([t0, x, y, z, col, sz], b) => { const base = (b % 6) * 30; const e = t - t0; if (e < -.7 || e > 2.2) return; const c = W3(x, y, z);
    if (e < 0) { const s = fwP[base + 29]; s.visible = true; const k = 1 + e / .7; s.position.set(c.x, lerp(0, c.y, k), c.z); s.scale.setScalar(.6); s.material.color.set('#ffe9a0'); s.material.opacity = 1; return; }
    for (let j = 0; j < 28; j++) { const s = fwP[base + j]; const yy = 1 - 2 * (j + .5) / 28, rr = Math.sqrt(1 - yy * yy), ph = j * 2.39996; const r = sz * (1 - Math.pow(1 - Math.min(e / 1.2, 1), 3));
      s.visible = true; s.position.set(c.x + Math.cos(ph) * rr * r, c.y + yy * r - 1.2 * e * e, c.z + Math.sin(ph) * rr * r); s.scale.setScalar((sz / 7) * (1.4 * (1 - e / 2.4) + .3)); s.material.color.set(col); s.material.opacity = (1 - seg(e, 1.0, 2.1)) * (.75 + .25 * Math.sin(t * 40 + j)); } });
  // ===== kamera =====
  if (t < WHEEL) { cam.copy(W3(7, 2.4, 34)); look.copy(W3(-.5, 3.2, 19)); fov = 56; }
  else if (t < JL) { cam.copy(W3(WHX + 7, 3.2, 14)); look.copy(W3(WHX, 9.5, WHZ)); fov = 62; }
  else if (t < CITY) { const h = J.headPos(); cam.set(h.x - .5, h.y - .5, h.z + 1.6); look.set(h.x - .1, h.y - .45, h.z); fov = 50; }
  else if (t < COAST) { const g = gnd[0].position; cam.set(g.x + 1.7, g.y - 1.2, g.z - 1.1); look.set(g.x - 3, g.y - 9, g.z + 40); fov = 62; }
  else if (t < 11.6) { cam.copy(W3(CSX + 2, 4.5, CSZ + 16)); look.copy(W3(CSX, 3, CSZ)); fov = 62; }
  else if (t < 13.2 || (t > 15.3 && t < CANDY)) { cart.updateMatrixWorld(true); cam.copy(cart.localToWorld(V3(0, 1.7, 2.8))); look.copy(cart.localToWorld(V3(0, 1.1, -.2))); fov = 60; }
  else if (t < 15.3) { const p = cart.position; const out = p.clone().sub(W3(CSX, 0, CSZ)).setY(0).normalize(); cam.copy(p).addScaledVector(out, 6).add(V3(0, 2, 0)); look.copy(p).add(V3(0, .8, 0)); fov = 56; }
  else if (t < TURN) { cam.copy(W3(STL.x + 5.5, 2.4, 13.5)); look.copy(W3(STL.x, 1.6, 7.2)); fov = 56; }
  else if (t < RUMB) { const h = A.headPos(); cam.set(h.x + .4, h.y + .2, h.z + 3.6); look.set(h.x, h.y + .2, h.z); fov = 55; }
  else if (t < BUMP) { cam.copy(W3(2.4, 1.4, 12.8)); look.copy(W3(2.2, 1.2, 8.6)); fov = 55; }
  else if (t < LANE) { cam.copy(W3(ACX - 12, 7.5, ACZ + 15)); look.copy(W3(ACX, 0, ACZ)); fov = 60; }
  else if (t < 30.8) { cam.copy(W3(ACX - 2, 2.7, ACZ + 11.5)); look.copy(W3(ACX - 2, .9, ACZ + 4.5)); fov = 58; }
  else if (t < ROCK) { const h = A.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + 1.4); look.set(h.x - .4, h.y - .4, h.z); fov = 52; }
  else if (t < 34.3) { cam.copy(W3(ACX + 1, 1.6, ACZ + 13)); look.copy(bcars[0].position).add(V3(0, .8, 0)); fov = 60; }
  else if (t < LAUNCH) { cam.copy(W3(ACX - 12, 7.5, ACZ + 15)); look.copy(W3(ACX, 1.5, ACZ)); fov = 64; }
  else if (t < FW) { cam.copy(W3(ACX - 4, 1.6, ACZ + 14)); look.copy(bcars[0].position); fov = 64; }
  else if (t < LAND) { cam.copy(W3(0, 1.7, 14)); look.copy(W3(2, 16, -14)); fov = 64; }
  else if (t < GOR) { cam.copy(W3(ACX - 9, 6, ACZ + 14)); look.copy(W3(ACX, 1, ACZ)); fov = 58; }
  else if (t < JSAY) { cam.copy(W3(ACX - .3, 2.2, ACZ + 6.5)); look.copy(W3(ACX - .4, 1.3, ACZ)); fov = 56; }
  else if (t < ASH) { const h = J.headPos(); const f = V3(Math.sin(-1.2), 0, Math.cos(-1.2)); cam.copy(h).addScaledVector(f, 1.5).add(V3(0, -.05, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else { const h = A.headPos(); cam.set(h.x + .7, h.y - .2, h.z + 2.5); look.set(h.x, h.y + .1, h.z - 1); fov = 55; }
