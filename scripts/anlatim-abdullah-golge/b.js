  // --- gölge ---
  const inY = t < 5.2; yo.visible = inY; mah.visible = !inY; bnt.visible = gob.visible = false; glT.forEach(m => m.visible = false); ykp.rotation.y = 0;
  if (inY) lights('#bcd8ff', null, 1.5, .9, V3(0, 9, 0), V3(0, 0, 0)); else gun();
  const TX = 9, TZ = -7; // ağaç
  gI.position.set(0, 0, 0); gI.rotation.set(0, 0, 0); gH.rotation.set(0, 0, 0); [gL, gR, gbL, gbR].forEach(g => g.rotation.set(0, 0, 0)); gX.visible = false; gGz.forEach(g => { g.visible = true; g.scale.setScalar(1); }); gAg.scale.set(.22, .05, .02); 
  const gY = ES(19.5, 20.6) * (1 - ES(22.2, 23.4) * .0); gm.color.set('#15101f').lerp(new THREE.Color('#b8ff2a'), t < 24.6 ? gY : 1 - ES(24.6, 26)); 
  const gP = (p, yw, rx = 0, rz = 0) => { glg.visible = true; glg.position.copy(p); glg.rotation.order = 'YXZ'; glg.rotation.set(rx, yw, rz); glg.scale.setScalar(1); };
  const gRun = (sp = 15, a = .9) => { const s = S7(sp); gbL.rotation.x = s * a; gbR.rotation.x = -s * a; gL.rotation.x = -s * a; gR.rotation.x = s * a; gI.position.y = Math.abs(Math.cos(t * sp)) * .1; };
  const mir = t * .6;
  if (inY) {
    yrg.visible = true;
    if (t < 1.25) { aP(yoP(-2.7, .95, -1.35), 0, t < .7 ? 'relaxed' : 'happy'); A.root.rotation.x = -1.45 * (1 - ES(.6, 1.0)); A.legL.rotation.x = A.legR.rotation.x = -1.5 * ES(.6, 1); A.root.position.y -= .55 * ES(.6, 1); A.root.position.z += -.6 + .2; kl(-2.7 * ES(.8, 1.1), -2.7 * ES(.8, 1.1), .3); yrg.position.z = -1.4 + .4 * ES(.6, 1.0); yrg.position.y = .82; }
    else { aP(yoP(0, 0, -.6), .15, t < 2 ? 'happy' : t < 3.4 ? 'scared' : 'shock'); A.body.rotation.x = IN(1.9, 3.35) ? .22 : 0; A.head.rotation.x = IN(1.9, 3.35) ? .35 : 0; if (IN(1.9, 3.35)) { kl(-.5, -.5, .5); A.head.rotation.y = .6 * S7(5); } else if (t < 1.9) kl(-2.6, -2.6, .4); else kl(-2.3, -2.3, .5);
      if (t > 3.35) { const u = ES(3.5, 4.0), k = ES(4.25, 5.15); gP(yoP(.45 + 2.7 * k, .03, .55 - 3.9 * k), t < 4.25 ? .1 : 2.5, -1.5 * (1 - u)); if (t > 4.25) gRun(18); else if (u >= 1) { gR.rotation.z = 2.6 + .4 * S7(20); gR.rotation.x = 0; } for (let j = 0; j < 8; j++) { const e = seg(t, 3.5, 3.95); if (e > 0 && e < 1) pk(j, yoP(.45 + Math.cos(j) * e, .1 + e * .4, .1 + Math.sin(j) * e), '#c8a8ff', .08, 1 - e); } ykp.rotation.y = -1.7 * ES(4.2, 4.6);
        A.root.rotation.y = .15 + .9 * k; } }
  } else {
    const kd = (x, z) => { cat2.visible = true; cat2.position.copy(st(x, 0, z)); cat2.rotation.set(0, 0, 0); };
    if (t < 8.65) { const x = -10 + (t - 5.2) * 3.6; gP(st(x, 0, .8), 1.25); gRun(17); gH.rotation.y = t > 6.9 ? -.3 : 0; gR.rotation.z = t > 6.9 ? 1.2 : 0; gGz.forEach(g => g.scale.setScalar(1.15));
      if (t > 5.9) { const d = t < 6.9 ? 5 : 2.6 + .3 * S7(3); aP(st(x - d, 0, .9), 1.57, 'angry'); yur(17, 1); A.armR.rotation.set(-1.7, 0, 0); if (t > 7) A.armL.rotation.set(-1.7, 0, 0); }
      for (let j = 0; j < 8; j++) { const e = (t * 2.2 + j / 8) % 1; pk(j, st(x - .3 - e * 1.1, .1 + e * .3, .8 + (hash(j) - .5) * .5), '#d8d0c0', .06 + e * .14, .7 * (1 - e)); } }
    else if (t < 10.65) { const s = S7(9); gP(st(-.8, 0, -.3), .2 + .25 * S7(4.5)); gI.position.y = Math.abs(s) * .22; gL.rotation.z = -1.4 - s * .9; gR.rotation.z = 1.4 - s * .9; gI.rotation.z = s * .14; gbL.rotation.z = Math.max(0, s) * -.6; gbR.rotation.z = Math.max(0, -s) * .6;
      kd(.75, 0); cat2.rotation.order = 'YXZ'; cat2.rotation.set(-1.2, .1 + .6 * S7(4.5, 1), s * .2); cat2.position.y += .45 + Math.abs(s) * .25; cat2.scale.setScalar(2.1);
      aP(st(-3.6, 0, -1.6), 1.0, 'shock'); kl(-.4, -.4, .6); for (let j = 0; j < 12; j++) { const e = (t * .8 + j / 12) % 1; pk(j, st(-2.2 + hash(j) * 4.6, .6 + e * 2.8, -.8 + hash(j * 3)), ['#ff5a8a', '#ffd84a', '#7ad8ff', '#c08aff'][j % 4], .07, 1 - e); } }
    else if (t < 11.75) { const u = t - 10.65, x = -1.5 + (u > .45 ? (u - .45) ** 2 * 9 : 0); gob.visible = true; gob.position.copy(st(x, Math.abs(S7(24)) * .03, 4.6)); gTk.forEach(w => w.rotation.z = -(x) * 2); gP(st(x + .75, .75, 3.95), Math.PI); gR.rotation.z = 2.5 + .5 * S7(16); gH.rotation.z = .15 * S7(8);
      aP(st(-6.5 + u * 4.6, 0, 1.5), 1.45, 'angry'); yur(17, 1); A.armR.rotation.set(-1.8, 0, 0); }
    else if (t < 21.05) { // ağaç
      const k = ES(11.85, 13.1); if (t < 13.15) { gP(st(TX, 3.0 * k, TZ + .42), Math.PI); const s = S7(16); gL.rotation.z = -2.6 + s * .4; gR.rotation.z = 2.6 + s * .4; gbL.rotation.z = -.4 + s * .3; gbR.rotation.z = .4 + s * .3; } else { gP(st(TX - .2, 4.75, TZ + 1.25), 0); gbL.rotation.x = gbR.rotation.x = -1.5; gbL.rotation.z = .1; if (t < FART) { gR.rotation.z = 2.4 + .4 * S7(12); gL.rotation.z = -.6; gAg.scale.y = .09; }
        else if (t < 18.0) { gL.rotation.z = -.5; gR.rotation.z = .5; gGz.forEach(g => g.scale.setScalar(1.3)); }
        else if (t < 19.5) { gH.rotation.x = -.15 + .15 * S7(14); gGz.forEach(g => g.scale.y = .35); gL.rotation.z = -.5; gR.rotation.z = .5; } else { gH.rotation.z = .35 * S7(6); gAg.scale.set(.16, .14, .02); gL.rotation.z = -.9; gR.rotation.z = .9; gI.position.x = .12 * S7(5); } }
      const ax = TX - 1.5, az = TZ + 3.0; if (t < 13.2) { const kk = ES(11.75, 12.6); aP(st(ax - 4 * (1 - kk), 0, az), kk < 1 ? 1.57 : 2.5, 'angry'); if (kk < 1) yur(17, 1); else kl(-2.6 + .3 * S7(12), -2.6 - .3 * S7(12)); }
      else { const kb = ES(14.6, 15.2); aP(st(ax, 0, az), -.55 + 2.15 * kb, t < 14.6 ? 'relaxed' : t < FART ? 'scared' : t < 17.8 ? 'relaxed' : 'sneaky'); A.body.rotation.x = .25 + .5 * kb * (1 - ES(17.6, 18)); kl(-.9, -.9, .1); if (t < 14.6) A.body.position.y = -.04 + .04 * S7(9); if (IN(FART, 16.6)) A.root.position.y += .12 + .06 * S7(40); if (t > 17.8) { A.body.rotation.x = 0; kl(0, 0); A.root.rotation.y = 2.6; A.head.rotation.x = -.4; }
        if (t < 14.6) for (let j = 0; j < 8; j++) { const e = (t * 1.2 + j / 8) % 1; pk(j, held(A, (hash(j) - .5) * .8, 2 - e, .3), '#5ac8ff', .05, 1 - e); } }
      if (t > FART) { osur(2.6, 1.2); for (let j = 8; j < 40; j++) { const e = (t * .45 + hash(j)) % 1; if (t - FART < 1.4 && e > (t - FART) / 1.4) continue; pk(j, st(ax - .1 + (TX - ax) * e + Math.sin(e * 7 + j) * .45, .8 + e * 4.4, az - .3 + (TZ + 1.5 - az) * e + (hash(j * 3) - .5) * .6), j % 2 ? '#9ccf5a' : '#7ab83a', .14 + .2 * e, .55 * (1 - e * .7)); } } }
    else if (t < 24.65) { // düştü, bantladı
      const gx = TX - .6, gz2 = TZ + 3.4; const f = seg(t, 21.05, 21.5); if (t < 21.5) gP(st(TX - .2 + (gx - TX + .2) * f, 4.75 * (1 - f * f) + .03, TZ + 1.25 + (gz2 - TZ - 1.25) * f), 0, -1.5 * f, f * 6.28); else { gP(st(gx, .04, gz2), 0, -1.55); if (t < 21.8) shk = .12; glg.scale.set(1 + .25 * (1 - seg(t, 21.5, 21.9)), 1, 1); }
      gGz.forEach(g => g.visible = t < 21.5); gX.visible = t >= 21.5; gL.rotation.z = -1.3; gR.rotation.z = 1.3; gbL.rotation.z = -.4; gbR.rotation.z = .4; gAg.scale.set(.16, .14, .02);
      const h = ES(22.3, 22.7); aP(st(gx - 1.6 * (1 - h), 0, gz2 + .15 * h + .1), t < 22.4 ? 1.7 : 0, t < 22.4 ? 'shock' : 'sneaky'); if (t > 22.65) { A.body.rotation.x = .55; const s = S7(18); kl(-1.0 + .3 * s, -1.0 - .3 * s, .1); bnt.visible = true; bnt.position.copy(st(gx + .3 * Math.sin(t * 6), .5, gz2 + .75)); bnt.rotation.set(1.2, 0, t * 9); glT.forEach((m, i) => m.visible = t > 23.1 + i * .5); }
      for (let j = 0; j < 10; j++) { const e = seg(t, 21.5, 22.2); if (e > 0 && e < 1) pk(j, st(gx + Math.cos(j * .63) * e * 1.6, .15 + e * .3, gz2 - .8 + Math.sin(j * .63) * e * 1.3), '#e8e0d0', .1 + .2 * e, .8 * (1 - e)); } }
    else { // amuda gölge
      const ters = (p, yw, wk) => { gP(p, yw); gI.rotation.z = Math.PI; gI.position.y = 2.18; const s = S7(9); gL.rotation.z = -3.05 + (wk ? .22 * s : 0); gR.rotation.z = 3.05 + (wk ? .22 * s : 0); gI.position.y += wk ? Math.abs(s) * .08 : 0; gbL.rotation.z = -.35 + .2 * S7(5); gbR.rotation.z = .35 + .2 * S7(5, 1); gbL.rotation.x = gbR.rotation.x = 0; };
      if (t < 26.6) { const p = ES(24.8, 25.3); aP(st(-.7, 0, 0), .3, t < 25.4 ? 'happy' : 'shock'); ters(st(.55, 2.6 * 0, -.1), .15); gI.rotation.z = Math.PI * p; gI.position.y = 2.18 * p + Math.sin(p * 3.14) * .8; if (t < 24.8) { gL.rotation.z = -.4; gR.rotation.z = .4; } if (t > 25.4) { A.root.rotation.y = 1.0; A.head.rotation.z = .5; kl(-.4, -2.4, .3); A.armR.rotation.z = -.3; } }
      else { const wx = -4 + (Math.min(t, 29.0) - 26.6) * 2.4, go = t < 29.0; aP(st(wx, 0, 0), go ? 1.57 : t < ASH ? .9 : .2, go ? 'happy' : 'sneaky'); if (go) yur(9, .7); ters(st(wx - 1.15, 0, -.1), go ? 2.75 : .3, go);
        [0, 1].forEach(i => { const v = putS(stud[i], st(-2.4 + i * 2.0, 0, 2.5), Math.PI); if (IN(27.2, SAY)) { eller(v); agz(v, false); } v.hd.rotation.y = 0; });
        if (t > 28.3) { yusuf.root.visible = true; const k = ES(28.3, 29.2); yusuf.root.position.copy(st(6.8 - 3.5 * k, 0, .9)); yusuf.root.rotation.y = k < 1 ? -1.57 : -1.2; if (k < 1) yusuf.walk(t, 12, .8); else if (t < SAY) { yusuf.armL.rotation.x = yusuf.armR.rotation.x = -2.5; } talk(yusuf, SAY, ASH - .2, t < SAY ? 'shock' : 'angry'); if (t > SAY) { yusuf.armR.rotation.x = -1.5 - .2 * blink(5); } } } }
  }
  // kamera
  if (inY) cek(yoP, [[1.25, [.4, 2.2, 2.6], [-2.4, 1.3, -1.6], 52, .12], [3.35, [1.1, 2.1, 3.4], [0, .95, -.4], 50], [99, [-1.2, 1.7, 4.2], [.9, 1.0, -.8], 56]]);
  else if (t < 8.65) { const x = -10 + (t - 5.2) * 3.6; if (t < 6.9) { cam.copy(st(x + 3.2, 1.3, -2.8)); look.copy(st(x - .6, 1.1, .9)); fov = 56; } else { cam.copy(st(x + 1.8, 1.8, -4.6)); look.copy(st(x - 1.4, 1.1, .8)); fov = 52; } }
  else if (t < 10.65) { cam.copy(st(1.4 + S7(1) * .4, 1.5, 4.8)); look.copy(st(-.6, 1.1, -.2)); fov = 48; }
  else if (t < 11.75) { cam.copy(st(1.6, 2.0, -4.2)); look.copy(st(-.6 + ES(11.1, 11.75) * 2.5, 1.5, 4)); fov = 58; }
  else if (t < 21.05) cek(st, [[13.2, [TX - .8, 2.2, 3.4], [TX - .6, 2.4, TZ + .5], 58], [FART - .6, [TX - 3.4, 1.7, -.4], [TX - 1.4, 1.2, -4.2], 48], [18.0, [TX + 2.6, 1.9, 1.7], [TX - .9, 2.4, TZ + 2], 62], [99, [TX + 1.3, 5.6, TZ + 5.4], [TX - .2, 5.6, TZ + 1.2], 48, .2]], 11.75);
  else if (t < 24.65) cek(st, [[22.3, [TX - .2, 3.0, 1.2], [TX - .8, 1.0, TZ + 2.6], 56], [99, [TX + 1.3, 2.7, .2], [TX - .5, .6, TZ + 3.0], 52]], 21.05);
  else if (t < 26.6) { cam.copy(st(.8, 1.6, 4.4)); look.copy(st(0, 1.15, 0)); fov = 50; }
  else if (t < 28.7) { const x = -4 + (t - 26.6) * 2.4; cam.copy(st(x + 1.6, 1.6, 5.0 - .2)); look.copy(st(x - .4, 1.15, 0)); fov = 52; cam.z = st(0, 0, -4.8).z; }
  else if (t < SAY) { cam.copy(st(.5, 1.8, 6.0)); look.copy(st(1.8, 1.2, 0)); fov = 50; }
  else if (t < ASH) yakinC(yusuf);
  else { cam.copy(st(1.7, 1.75, 2.9)); look.copy(st(1.35, 1.45, 0)); fov = 50; glT[0].visible = false; }
  if (IN(27.2, SAY) && t < 28.7) { yusuf.root.visible = t > 28.3; }
  if (t < 8.65 || t > 10.65) cat2.scale.setScalar(1);
  fin();
