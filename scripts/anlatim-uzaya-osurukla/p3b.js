  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const H2 = c => c.headPos();
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy'); rkt.visible = true; rkt.rotation.set(0, 0, 0); rktD.rotation.set(0, 0, 0); rktD.position.set(0, 4.15, 1.17);
  const IN = (c, lx) => { rkt.updateMatrixWorld(true); c.root.position.copy(rkt.localToWorld(V3(lx, 3.67, .15))); c.root.quaternion.copy(rkt.quaternion); };
  const trail = (base, dir, life, n, t0, t1, sc) => { fC.forEach((m, j) => { const q = (t / life + hash(j + 3)) % 1, tb = t - q * life; if (tb < t0 || tb > t1) return; const p = base(tb); m.visible = true;
      m.position.set(p.x + dir.x * q * 3 + (hash(j * 3) - .5) * q * 2.2 * sc, p.y + dir.y * q * 3 + (hash(j * 5) - .5) * q * sc, p.z + dir.z * q * 3 + (hash(j * 7) - .5) * q * 2.2 * sc); m.scale.setScalar((.25 + q * 1.3) * sc); m.material.opacity = .7 * (1 - q); }); };
  if (t < SPACE) {
    // ===== fırlatma alanı =====
    uzG.visible = true; const alt = rktY(t); const sk = seg(alt, 25, 110);
    const bgc = new THREE.Color('#8fd0ff').lerp(new THREE.Color('#02020a'), sk);
    lights('#' + bgc.getHexString(), alt > 20 ? null : new THREE.Fog('#cfe8ff', 80, 300), 1.0, .9, U3(20, 40 + alt, 30), U3(0, alt, 0));
    stPts.visible = sk > .5; stPts.position.copy(U3(0, alt, 0)); cloudsU.forEach(g => g.visible = t > CHASE);
    rkt.position.copy(U3(0, .3 + alt, 0));
    if (t > FIZZ && t < FIZZ + .5) rkt.position.y += Math.sin(seg(t, FIZZ, FIZZ + .5) * Math.PI) * .25;
    if (t > FART && t < LAUNCH) { rkt.position.x += Math.sin(t * 50) * .04 * seg(t, FART, LAUNCH); rkt.rotation.z = Math.sin(t * 37) * .01; }
    if (t < INSIDE) { stand(A, UX - 1.7, 2.6, .2); stand(J, UX + 1.5, 2.8, -.2); talk(J, 1.0, 3.0); A.armR.rotation.x = -2.5; J.armL.rotation.x = -1.2; J.armL.rotation.z = .5; }
    else { IN(A, -.4); IN(J, .4);
      if (t < CD3) { talk(J, INSIDE + .05, 6.1); J.armR.rotation.x = -2.6; A.head.rotation.y = -.4; }
      else if (t < FIZZ) { A.face('happy'); J.face('happy'); J.armR.rotation.x = -2.8; }
      else if (t < EXC) { A.face(t < 10.2 ? 'shock' : 'sneaky'); J.face(t < 10.2 ? 'shock' : 'angry'); J.head.rotation.x = .3; }
      else if (t < FART) { A.face('happy'); A.root.position.y += Math.abs(Math.sin(t * 9)) * .2; A.armL.rotation.x = A.armR.rotation.x = -2.6 + Math.sin(t * 9) * .3; J.face('sneaky'); }
      else if (t < LAUNCH) { A.face(t < FART + .5 ? 'shock' : 'sneaky'); J.face('shock'); }
      else { A.face('shock'); J.face('shock'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -2.8; if (t > 19.2) { A.face('happy'); J.face('happy'); } } }
    // pıt
    if (t > FIZZ && t < FIZZ + .8) { const e = (t - FIZZ) / .8; rings.forEach((r, i) => { const qq = e + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#bbbbbb'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(U3(0, .1, 0)); r.scale.setScalar(.4 + qq * 1.2); r.material.opacity = .6 * (1 - qq); }); }
    // osuruk nozuldan
    if (t > FART && t < LAUNCH + .1) { const e = t - FART; fC.forEach((m, j) => { const q = (t / 1.1 + hash(j)) % 1; m.visible = true; const a = hash(j * 3) * Math.PI * 2, r = q * (1.5 + hash(j) * 3) * Math.min(1, e * 2);
        m.position.copy(U3(Math.cos(a) * r, .3 + q * .8, Math.sin(a) * r)); m.scale.setScalar(.3 + q * 1.1); m.material.opacity = .7 * (1 - q * .6); });
      if (e < .9) rings.forEach((r, i) => { const qq = e / .9 + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(U3(0, .2, 0)); r.scale.setScalar(.6 + qq * 5); r.material.opacity = .8 * (1 - qq); }); }
    if (t > LAUNCH) trail(tb => U3(0, rktY(tb) + .1, 0), V3(0, -1, 0), 1.2, 60, LAUNCH, 99, 1 + Math.min(1, (t - LAUNCH) * .3));
    if (t > LAUNCH && t < LAUNCH + 1.5) shk = Math.max(shk, .1 * (1 - (t - LAUNCH) / 1.5));
    // kamera
    if (t < INSIDE) { cam.copy(U3(5.5, 3.2, 12)); look.copy(U3(0, 3, 0)); fov = 55; }
    else if (t < CD3) { const h = H2(J); cam.copy(h).add(V3(-.3, -.1, 1.7)); look.copy(h).add(V3(-.2, -.25, 0)); fov = 50; }
    else if (t < FIZZ) { const z = 13 - (t - CD3) * 1.2; cam.copy(U3(3, 1.2, z)); look.copy(U3(0, 4, 0)); fov = 55; }
    else if (t < 10.4) { cam.copy(U3(2.6, .9, 4.2)); look.copy(U3(0, .7, 0)); fov = 55; }
    else if (t < EXC) { rkt.updateMatrixWorld(true); cam.copy(rkt.localToWorld(V3(0, 4.9, 2.9))); look.copy(rkt.localToWorld(V3(0, 4.6, 0))); fov = 50; }
    else if (t < FART) { const h = H2(A); cam.copy(h).add(V3(.3, -.1, 1.6)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
    else if (t < LAUNCH) { cam.copy(U3(5, 1.6, 9)); look.copy(U3(0, 2, 0)); fov = 58; }
    else if (t < CHASE) { cam.copy(U3(6, 1, 11)); look.copy(rkt.position).add(V3(0, 3, 0)); fov = 62; }
    else { cam.copy(rkt.position).add(V3(6, -1.5, 10)); look.copy(rkt.position).add(V3(0, 4, 0)); fov = 58; }
  } else if (t < MOON) {
    // ===== uzay =====
    const e = t - SPACE; const P = V3(UX + e * 14, 2000 + Math.sin(t * 2) * .3, 0); lights('#02020a', null, .7, 1.0, P.clone().add(V3(20, 10, 30)), P);
    rkt.position.copy(P); rkt.rotation.set(0, 0, -Math.PI / 2 + Math.sin(t * 1.5) * .05); IN(A, -.4); IN(J, .4); A.face('happy'); J.face('happy'); A.armR.rotation.x = -2.6;
    stPts.visible = true; stPts.position.copy(P); earth.visible = true; earth.position.copy(P).add(V3(-25, -30, -110)); earth.scale.setScalar(28); earth.rotation.y = t * .1;
    streak.forEach((m, i) => { m.visible = true; const q = (t * 2.5 + hash(i)) % 1; m.position.set(P.x + 20 - q * 40, P.y + (hash(i * 3) - .5) * 14, (hash(i * 7) - .5) * 14); m.rotation.set(0, Math.PI / 2, 0); m.scale.z = 3; });
    trail(tb => V3(UX + (tb - SPACE) * 14, 2000, 0), V3(-1, 0, 0), .9, 60, SPACE - 1, 99, 1);
    rkt.updateMatrixWorld(true); cam.copy(P).add(V3(5, .8, 7)); look.copy(rkt.localToWorld(V3(0, 4.2, 0))); fov = 56;
  } else {
    // ===== ay =====
    mnG.visible = true; lights('#02020a', null, .6, 1.1, M3(-20, 30, 20), M3(0, 0, 0)); stPts.visible = true; stPts.position.copy(M3(0, 0, 0)); earth.visible = true; earth.position.copy(M3(-30, 42, -140)); earth.scale.setScalar(20); earth.rotation.y = t * .1;
    const k = sm(seg(t, MOON, LANDM)); rkt.position.copy(M3(0, 22 * (1 - k), 0));
    if (t < LANDM + .3) trail(tb => M3(0, 22 * (1 - sm(seg(tb, MOON, LANDM))), 0), V3(0, -1, 0), .7, 60, MOON, LANDM, .7);
    if (t > LANDM && t < LANDM + 1.0) { const ee = t - LANDM; rings.forEach((r, i) => { const qq = ee + i * .1; if (qq > 1) return; r.visible = true; r.material.color.set('#c8c8c8'); r.rotation.set(Math.PI / 2, 0, 0); r.position.copy(M3(0, .1, 0)); r.scale.setScalar(.6 + qq * 5); r.material.opacity = .7 * (1 - qq); }); }
    helm.forEach(m => m.visible = true);
    if (t < OUT) { IN(A, -.4); IN(J, .4); A.face(t < LANDM ? 'shock' : 'happy'); J.face('happy'); }
    else { rktD.position.set(.35, 4.15, 1.17); rktD.rotation.y = 1.4;
      const hop = c => Math.abs(Math.sin(t * 3.2)) * .35;
      stand(A, MNX - 1.3, 2.7, t > UFOT + 1 ? .9 : .2); stand(J, MNX + 1.0, 2.6, t > UFOT + 1 ? .9 : -.2); if (t < UFOT) { A.root.position.y = hop(); A.armL.rotation.x = A.armR.rotation.x = -2.4; }
      flag.visible = true; if (t < FLAGT) { const hp = held(J, .45, 1.0, .25); flag.position.set(hp.x, hp.y - 1.0, hp.z); J.armR.rotation.x = -.9; flag.rotation.set(0, 0, -.2); }
      else { const kk = seg(t, FLAGT, FLAGT + .3); flag.position.copy(M3(1.7, lerp(.4, 0, kk), 3.2)); flag.rotation.set(0, 0, 0); }
      flagT.rotation.y = Math.sin(t * 3) * .15;
      if (t < UFOT) { A.face('happy'); J.face('happy'); }
      else if (t < JSAY) { A.face(t > 29.9 ? 'shock' : 'happy'); J.face(t > 29.9 ? 'shock' : 'happy'); }
      else { talk(J, JSAY + .05, 37.9); J.root.rotation.y = -1.2; J.armR.rotation.x = -1.4; J.armR.rotation.z = -.4; A.face(t < ASH ? 'sneaky' : 'happy'); A.root.rotation.y = .5;
        if (t > ASH) { shades.visible = true; A.armL.rotation.x = -2.7; } }
      // osuruk bulutu
      if (t > 30.6 && t < JSAY) { const src = held(A, 0, .5, -.2); fC.forEach((m, j) => { if (j > 25) return; const q = (t / 1.6 + hash(j)) % 1; m.visible = true; m.position.set(src.x + (hash(j * 3) - .5) * 1.6 * q, src.y + q * 1.2, src.z - q * .8 + (hash(j * 5) - .5) * q); m.scale.setScalar(.15 + q * .5); m.material.opacity = .5 * (1 - q); }); }
    }
    // ufo + uzaylı
    if (t > UFOT) { ufo.visible = true; const kk = sm(seg(t, UFOT, 29.7)); ufo.position.copy(M3(lerp(14, 5.5, kk), lerp(22, 3.4, kk), lerp(-8, -1.5, kk))); ufo.rotation.y = t * 2; ufoBeam.visible = t > 29.5 && t < 30.5;
      if (t > 29.8) { const al = alien; al.root.visible = true; const d = seg(t, 29.8, 30.3), w = seg(t, 30.4, 31.2); al.root.position.set(lerp(MNX + 5.5, MNX + 3.2, w), lerp(1.4, 0, d), lerp(-1.5, 1.8, w)); al.root.rotation.y = w > 0 && w < 1 ? Math.atan2(-2.3, 3.3) : -1.3; if (w > 0 && w < 1) al.walk(t, 6, .6);
        al.face(t < ASAY ? 'happy' : t < ASH ? 'angry' : 'shock'); if (t > ASAY && t < ASH) { talk(al, ASAY + .05, 32.95, 'angry'); al.armR.rotation.x = -2.2; al.armR.rotation.z = .55; al.armL.rotation.z = .5; } } }
    // kamera
    if (t < LANDM + .8) { cam.copy(M3(8, 3, 15)); look.copy(rkt.position).add(V3(0, 3, 0)); fov = 56; }
    else if (t < OUT) { rkt.updateMatrixWorld(true); cam.copy(rkt.localToWorld(V3(0, 4.9, 2.9))); look.copy(rkt.localToWorld(V3(0, 4.6, 0))); fov = 50; }
    else if (t < UFOT) { cam.copy(M3(.5, 2.0, 9.5)); look.copy(M3(0, 1.6, 2)); fov = 56; }
    else if (t < ASAY) { cam.copy(M3(-2, 2.2, 8.5)); look.copy(M3(2.8, 2.2, 0)); fov = 58; }
    else if (t < JSAY) { const h = H2(alien); const yw = alien.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.8, -.1, Math.cos(yw) * 1.8)); look.copy(h).add(V3(0, -.2, 0)); fov = 52; }
    else if (t < ASH) { const h = H2(J); const yw = J.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.6 + .3, -.1, Math.cos(yw) * 1.6 + .6)); look.copy(h).add(V3(0, -.25, 0)); fov = 50; }
    else { const h = H2(A); const yw = A.root.rotation.y; cam.copy(h).add(V3(Math.sin(yw) * 1.5, -.05, Math.cos(yw) * 1.5)); look.copy(h).add(V3(0, -.15, 0)); fov = 50; }
  }
