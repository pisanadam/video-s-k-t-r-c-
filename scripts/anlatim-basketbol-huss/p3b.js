  const sm = x => x * x * (3 - 2 * x);
  const stand = (c, x, z, yaw) => { c.root.position.set(x, 0, z); c.root.rotation.y = yaw; };
  const talk = (c, a, b, base = 'happy') => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : base);
  const pS = (g, x, z, yaw, s = 1) => { g.visible = true; g.position.set(x, 0, z); g.rotation.set(0, yaw, 0); g.scale.setScalar(s); const u = g.userData; u.aL.rotation.set(0, 0, 0); u.aR.rotation.set(0, 0, 0); u.lL.rotation.set(0, 0, 0); u.lR.rotation.set(0, 0, 0); u.mo.scale.copy(u.ms); };
  bbG.visible = true; hpR.g.visible = hpL.g.visible = true; lights('#8fd0ff', new THREE.Fog('#cfe8ff', 80, 300), .95, .85, B3(20, 40, 30), B3(0, 0, 0));
  hpR.bd.visible = t < BREAK; hpR.rim.position.set(-1.3, 3.05, 0); hpR.rim.rotation.set(0, 0, 0); hpR.rim.visible = true;
  const hussOn = t > DUNK && t < REF; const bph = ((t - DUNK) / .43) % 1, beat = hussOn ? Math.pow(1 - bph, 3) : 0;
  // skor tabelası
  { const away = t < GAME ? 0 : BTS.filter(b => t > b + .1).length * 2, home = t < 33.58 ? 0 : 100; const clk = t < LAST ? '2:47' : t < BREAK ? '0:01' : '0:00'; const gl = t > 33.58 && t < 34.4 ? Math.floor(t * 12) % 3 : -1;
    scb.draw(`${away}|${home}|${clk}|${gl}|${t > LAST && t < BREAK ? Math.floor(t * 4) % 2 : 0}`, (g, w, h) => { g.fillStyle = gl === 1 ? '#3a0a3a' : '#111'; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '900 34px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('EV', 128, 34); g.fillText('RAKİP', 384, 34);
      g.font = '900 120px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = gl >= 0 ? ['#ffd84a', '#7dff5a', '#ff8ac8'][gl] : '#ffd84a'; g.fillText(String(home), 128, 128); g.fillStyle = '#ff4040'; g.fillText(String(away), 384, 128);
      g.font = '900 44px Impact,"DejaVu Sans",sans-serif'; g.fillStyle = t > LAST && t < BREAK && Math.floor(t * 4) % 2 ? '#ff3030' : '#7dff5a'; g.fillText(clk, 256, 212); }); }
  // ===== seyirciler =====
  fans.forEach((g, i) => { const r = Math.floor(i / 9), c = i % 9; pS(g, BBX - 10 + c * 2.5 + (hash(i) - .5) * .6, -10.3 - r * 1.4, 0); g.position.y = .54 + r * .8; const u = g.userData;
    if (t > DUNK && t < REF + 1) { const ex = (t > BREAK && t < BOARD) || t > CROWD ? 1.5 : 1; g.position.y += beat * .3 * ex * ((i % 2) ? 1 : .7); u.aL.rotation.x = -2.8 + (i % 2 ? beat : 0); u.aR.rotation.x = -2.8 + (i % 2 ? 0 : beat); u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); g.rotation.y = Math.sin(t * 3 + i) * .3; }
    else if (t > GAME && t < SCORE) { u.aL.rotation.x = u.aR.rotation.x = -2.6 * (i % 3 === 0 ? 1 : 0); }
    else if (t > FART && t < DUNK) { u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); u.aL.rotation.x = -.6; g.rotation.y = Math.sin(t * 2 + i) * .1; } });
  // ===== karakterler =====
  A.root.visible = J.root.visible = true; A.face('happy'); J.face('happy'); let ballP = null;
  if (t < TALL) { const k = seg(t, 0, TALL - .3); stand(A, lerp(BBX - 7, BBX - 1.5, k), lerp(2.2, 1.4, k), Math.PI / 2); stand(J, lerp(BBX - 7.5, BBX - 1.8, k), lerp(.4, -.4, k), Math.PI / 2); if (k < 1) { A.walk(t, 8, .6); J.walk(t + .2, 8, .6); }
    J.armR.rotation.x = -.6; const hp = handPos(J, true); ballP = V3(hp.x + .1, .3 + (hp.y - .35) * Math.abs(Math.sin(t * 6)), hp.z + .15); }
  else if (t < GAME) { stand(A, BBX - 1.2, 1.0, Math.PI / 2); stand(J, BBX - 1.4, -.6, Math.PI / 2); A.face(t > 4.5 ? 'scared' : 'shock'); A.head.rotation.x = -.35; J.head.rotation.x = -.35;
    if (t > JL) { talk(J, 6.2, 9.3); J.head.rotation.x = -.1; J.armR.rotation.x = -1.5; J.armR.rotation.z = .3; A.head.rotation.y = -.5; } else J.face('shock');
    opp.forEach((g, i) => { pS(g, BBX + [2.4, 2.9, 2.4][i], [-1.4, .2, 1.8][i], -Math.PI / 2, 1.75); const u = g.userData; u.aL.rotation.z = -.2; u.aR.rotation.z = .2; if (t > JL) { u.aL.rotation.x = u.aR.rotation.x = -.3; } });
    const h0 = opp[1]; h0.userData.aR.rotation.x = -3.1; h0.updateMatrixWorld(true); ballP = h0.userData.aR.localToWorld(V3(0, -.62, 0)); }
  else if (t < SCORE) { stand(A, BBX - 6, 1.5, -Math.PI / 2); stand(J, BBX - 6.3, -.8, -Math.PI / 2); A.face('scared'); J.face('shock'); A.root.position.y = Math.abs(Math.sin(t * 9)) * .06;
    opp.forEach((g, i) => { pS(g, BBX - 10.7, [-.9, 0, .9][i], -Math.PI / 2, 1.75); });
    BTS.forEach((b, k) => { const g = opp[k % 3], u = g.userData; const e = t - (b - .3); if (e < 0 || e > .8) return; g.position.y = 1.0 * Math.sin(clamp(e / .7) * Math.PI); u.aR.rotation.x = u.aL.rotation.x = -3.0;
      if (e < .3) { g.updateMatrixWorld(true); ballP = u.aR.localToWorld(V3(0, -.62, 0)); } else if (e < .55) ballP = RIML.clone().add(V3(0, .35 - (e - .3) * 2, 0)); else ballP = RIML.clone().add(V3(0, -.15 - (e - .55) * 10, 0)); if (ballP.y < .25) ballP.y = .25; }); }
  else if (t < LAST) { A.root.visible = J.root.visible = false; }
  else { // son saniye ve sonrası
    if (t < CROWD) {
      if (t < JUMP) { stand(A, BBX + 7.3, 0, Math.PI / 2); stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); const k = seg(t, 16.4, 17.2); if (k < 1) { J.armR.rotation.x = -1.6 * (1 - k); J.armL.rotation.x = -1.6 * (1 - k); ballP = handPos(J, true).lerp(handPos(A, true), k).add(V3(0, Math.sin(k * Math.PI) * 1.2, 0)); } else { A.armL.rotation.x = A.armR.rotation.x = -1.2; ballP = handPos(A, true).add(handPos(A, false)).multiplyScalar(.5).add(V3(.15, 0, 0)); } A.face(t > 17.2 ? 'shock' : 'happy'); }
      else if (t < ROCKET) { stand(A, BBX + 7.3, 0, Math.PI / 2); stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); A.root.position.y = .35 * eo(seg(t, JUMP, JUMP + .45)) + (t > 19.2 ? Math.sin(t * 50) * .01 : 0); A.armR.rotation.x = -3.0; A.legL.rotation.x = -.4; A.legR.rotation.x = .2; ballP = handPos(A, true).add(V3(0, .2, 0)); A.face(t < FART ? (t > 19.3 ? 'scared' : 'happy') : (t < 21.2 ? 'shock' : 'sneaky')); J.face(t > FART ? 'shock' : 'scared'); }
      else if (t < DUNK) { let x, y; if (t < SKY) { x = 7.3; y = .35 + 16 * sm(seg(t, ROCKET, SKY + .2)); } else { const k = seg(t, SKY, DUNK); x = lerp(7.3, 12.0, sm(k)); y = lerp(16.3, 5.2, k) + 3 * Math.sin(Math.PI * k); }
        stand(A, BBX + x, 0, Math.PI / 2); A.root.position.y = y; A.armR.rotation.x = -3.0; A.armL.rotation.x = -1.0; A.legL.rotation.x = .3; A.legR.rotation.x = -.3; ballP = handPos(A, true).add(V3(0, .2, 0)); A.face(t < SKY ? 'shock' : 'angry');
        stand(J, BBX + 4, 2.6, Math.PI / 2 + .9); J.face('shock'); J.head.rotation.x = -.6; }
      else if (t < BREAK) { const k = sm(seg(t, DUNK, HANG)); stand(A, BBX + 12.0, 0, Math.PI / 2); A.root.position.y = lerp(5.2, .93, k); A.armR.rotation.x = -3.1; A.armL.rotation.x = t > HANG ? -3.1 : -1.0; A.face(t < HANG ? 'angry' : 'happy');
        if (t < 28.4) ballP = handPos(A, true).add(V3(0, .2, 0)); else { const e = t - 28.4; ballP = RIMR.clone().add(V3(0, .1 - e * 3.5, 0)); if (ballP.y < .25) { const e2 = e - (2.9 / 3.5); ballP.y = .25 + Math.abs(Math.sin(e2 * 6)) * .8 * Math.exp(-e2 * 1.5); ballP.x -= e2 * 1.2; } }
        if (t > HANG) { const sw = Math.sin((t - HANG) * 4) * .15; A.root.rotation.z = sw; hpR.rim.rotation.z = .25 * seg(t, HANG, BREAK); A.root.position.y -= .25 * seg(t, HANG, BREAK); A.legL.rotation.x = Math.sin(t * 6) * .5; A.legR.rotation.x = -Math.sin(t * 6) * .5; }
        stand(J, BBX + 6, 2.6, Math.PI / 2 + .3); J.face(t > HANG ? 'happy' : 'shock'); if (t > HANG) { J.armL.rotation.x = J.armR.rotation.x = -2.8; J.root.position.y = beat * .3; } }
      else { const k = seg(t, BREAK, BREAK + .4); stand(A, BBX + 12.0, 0, Math.PI / 2); A.root.position.y = Math.max(0, .68 * (1 - k * k)); A.armR.rotation.x = -3.1 * (1 - k) - .5; hpR.rim.position.set(-1.3 - .3 * k, 3.05 - 2.95 * k, .4 * k); hpR.rim.rotation.set(1.4 * k, 0, .25); A.face(k < 1 ? 'shock' : 'happy');
        stand(J, BBX + 6, 2.6, Math.PI / 2 + .3); J.face('shock'); }
      // rakipler (son saniye)
      opp.forEach((g, i) => { pS(g, BBX + [9.4, 8.2, 8.4][i], [0, -1.6, 1.8][i], -Math.PI / 2, 1.75); const u = g.userData; u.aL.rotation.x = u.aR.rotation.x = -3.0;
        if (t > FART) { const kb = eo(seg(t, FART + .05, FART + .5)); const d = V3(g.position.x - (BBX + 7.3), 0, g.position.z).normalize(); g.position.addScaledVector(d, 3.5 * kb); g.rotation.x = -1.45 * kb; g.position.y = .1 * kb; u.mo.scale.set(u.ms.x * .6, u.ms.y * 3, u.ms.z); } }); }
    else if (t < REF) { stand(A, BBX + .6, 2.2, .3); stand(J, BBX + 2.0, 2.3, -.3); A.root.position.y = beat * .45; J.root.position.y = (1 - beat) * .3; A.armL.rotation.x = A.armR.rotation.x = -2.8; J.armL.rotation.x = J.armR.rotation.x = -2.8; A.face('happy'); J.face('happy'); }
    else { stand(A, BBX + 7.2, 0, .25); stand(J, BBX + 6.0, .5, .55); A.face('sneaky'); J.face('relaxed');
      if (t > JSAY) { talk(J, 41.8, 45.3); J.armR.rotation.x = -1.5; J.armR.rotation.z = .35; A.face('happy'); }
      if (t > ASH) { shades.visible = true; A.armR.rotation.x = -2.7; } }
  }
  if (ballP && t < CROWD) { bal.visible = true; bal.position.copy(ballP); bal.rotation.set(t * 5, t * 3, 0); }
  // ===== osuruk + roket =====
  if (t > FART && t < ROCKET + .3) { const src = held(A, 0, .5, -.2); const ee = t - FART; fC.forEach((m, j) => { if (j > 30) return; const q = (ee * .9 + hash(j)) % 1; const a = hash(j * 3) * Math.PI * 2; m.visible = true; m.position.copy(src).add(V3(Math.cos(a) * q * 2.2, -q * .3, Math.sin(a) * q * 2.2)); m.scale.setScalar(.12 + q * .45); m.material.opacity = .6 * (1 - q); });
    if (ee < .9) rings.forEach((r, i) => { const q = ee / .9 + i * .1; if (q > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(Math.PI / 2, 0, 0); r.position.set(src.x, .15, src.z); r.scale.setScalar(.5 + q * 5); r.material.opacity = .8 * (1 - q); }); }
  if (t > ROCKET - .2 && t < DUNK) { A.root.updateMatrixWorld(true); flmB.forEach((m, i) => { const q = (t * 4 + hash(i)) % 1; m.visible = true; m.position.copy(held(A, (hash(i * 3) - .5) * .4, .55 - q * 1.8, -.15 + (hash(i * 5) - .5) * .3)); m.quaternion.copy(A.root.quaternion); m.rotation.x += Math.PI; m.scale.setScalar((1 - q) * 1.4 + .2); m.material.opacity = 1 - q; });
    fC.forEach((m, j) => { if (j < 31) return; const q = (t * 1.2 + hash(j)) % 1; m.visible = true; const p = A.root.position; m.position.set(p.x - (t > SKY ? q * 3 : 0) + (hash(j * 3) - .5) * q, p.y - q * 5, p.z + (hash(j * 7) - .5) * q); m.scale.setScalar(.2 + q * .6); m.material.opacity = .5 * (1 - q); }); }
  // pota kırılması
  if (t > BREAK && t < BREAK + 2.5) { const e = t - BREAK; const c0 = B3(12.9, 3.75, 0); dbr.forEach((m, i) => { m.visible = true; const a = hash(i) * Math.PI * 2, v = 2 + hash(i * 3) * 4; m.position.set(c0.x - Math.abs(Math.cos(a)) * v * e * .6, Math.max(.05, c0.y + Math.sin(a) * v * e * .6 + 2 * e - 6 * e * e), c0.z + (hash(i * 7) - .5) * v * e); m.rotation.set(e * 8 * hash(i), e * 6, e * 5); });
    if (e < .4) shk = Math.max(shk, .1 * (1 - e / .4)); }
  if (t > DUNK && t < DUNK + .3) shk = Math.max(shk, .06);
  // skor kıvılcımı
  if (t > 33.58 && t < 35.2) sprk.forEach((s, i) => { const q = (t * 2 + hash(i)) % 1; s.visible = true; s.position.set(BBX + (hash(i * 3) - .5) * 7, 7.4 + (hash(i * 5) - .5) * 3.3 + q * .5, -15.6); s.scale.setScalar(.5 * (1 - q) + .1); });
  // konfeti
  if (t > CROWD - .5 && t < REF || t > ASH) { const cx = t > ASH ? BBX + 7 : BBX + 1; cnf.forEach((m, i) => { const q = (t * .35 + hash(i)) % 1; m.visible = true; m.position.set(cx + (hash(i * 3) - .5) * 14, 9 - q * 9, (hash(i * 7) - .5) * 10 + 2); m.rotation.set(t * 4 + i, t * 3 + i * 2, 0); }); }
  // ===== hakem =====
  if (t > REF) { U.root.visible = true; const k = seg(t, REF, REF + .7); stand(U, lerp(BBX + 11, BBX + 8.6, k), lerp(3, .7, k), k < 1 ? -2.2 : -1.0); if (k < 1) U.walk(t, 10, .6);
    U.face('angry'); if (t < 39.8) { U.armR.rotation.x = -2.2; U.armR.rotation.z = .5; dud.visible = true; const hp = U.headPos(); dud.position.copy(hp).add(V3(Math.sin(U.root.rotation.y) * .32, -.48, Math.cos(U.root.rotation.y) * .32)); dud.rotation.y = U.root.rotation.y; }
    else { talk(U, 40.0, 41.2, 'angry'); U.armL.rotation.x = U.armR.rotation.x = -.3; U.armL.rotation.z = .7; U.armR.rotation.z = -.7; }
    if (t > ASH) U.face('shock'); }
  // ===== kamera =====
  if (t < TALL) { cam.copy(B3(-5, 2.4, 11)); look.copy(B3(-3, 1.4, 0)); fov = 56; }
  else if (t < JL) { cam.copy(B3(-3.2, .7, 3.4)); look.copy(B3(3.5, 2.6, 0)); fov = 62; }
  else if (t < GAME) { const h = J.headPos(); cam.set(h.x + 1.5, h.y - .1, h.z + .55); look.set(h.x, h.y - .3, h.z); fov = 50; }
  else if (t < SCORE) { cam.copy(B3(-4.5, 2.6, 8)); look.copy(B3(-10.5, 2.4, 0)); fov = 58; }
  else if (t < LAST || (t > BOARD && t < CROWD)) { cam.copy(B3(0, 6.2, -7.5)); look.copy(B3(0, 7.2, -16)); fov = 55; }
  else if (t < JUMP) { cam.copy(B3(5.2, 2.2, 8.5)); look.copy(B3(7.6, 1.6, 0)); fov = 56; }
  else if (t < ROCKET) { const p = A.root.position; cam.set(p.x - .6, 1.5, p.z + 4.2); look.set(p.x + .3, 1.2, p.z); fov = 54; }
  else if (t < SKY) { cam.copy(B3(4, .8, 10)); look.copy(A.root.position).add(V3(0, 1, 0)); fov = 64; }
  else if (t < DUNK) { const p = A.root.position; cam.set(p.x - 3.5, p.y + 1.2, p.z + 5.5); look.set(p.x, p.y + .9, p.z); fov = 60; }
  else if (t < BREAK) { cam.copy(B3(8.8, 2.8, 5.2)); look.copy(B3(12.1, 3.4, 0)); fov = 62; }
  else if (t < BOARD) { cam.copy(B3(6.5, 2.4, 8.5)); look.copy(B3(11.8, 2.2, 0)); fov = 58; }
  else if (t < REF) { cam.copy(B3(2, 2.2, 8)); look.copy(B3(.5, 2.6, -9)); fov = 60; }
  else if (t < JSAY) { cam.copy(B3(7.4, 1.9, 6.6)); look.copy(B3(7.6, 1.4, .5)); fov = 56; }
  else if (t < ASH) { const h = J.headPos(); const f = V3(Math.sin(.55), 0, Math.cos(.55)); cam.copy(h).addScaledVector(f, 1.5).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
  else { const h = A.headPos(); const f = V3(Math.sin(.25), 0, Math.cos(.25)); cam.copy(h).addScaledVector(f, 1.6).add(V3(0, -.08, 0)); look.copy(h).add(V3(0, -.3, 0)); fov = 50; }
