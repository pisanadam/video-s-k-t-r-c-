CAPS_PLACEHOLDER
const GAR = 2.72, JMP = 6.34, STK = 8.96, SUN = 10.88, JS1 = 12.7, OAS = 15.94, RUN = 17.96, SRP = 19.68, CML = 21.2, EAT = 22.82, ASAY = 25.14, MAD = 28.68, FART = 30.87, STORM = 33.22, LIFT = 35.64, SPIT = 37.96, JSAY = 40.58, ASH = 43.5, ENDC = 45.3;
const STAMPS2 = [[GAR + .9, '🔧🏜️', '#ffd84a'], [JMP + .3, 'VIIIIN 💨', '#ffb347'], [9.9, 'GÖMÜLDÜ 😩', '#ffb347'], [OAS + .7, '🌴💧✨', '#7fd0ff'], [20.0, 'SERAP 🤡', '#ff6b6b'], [24.05, 'HAM! 🐪', '#ffd84a'], [FART + .3, 'OSSSSSS 💨', '#9ccf5a'], [STORM + .3, '🌪️🌪️🌪️', '#e0b070'], [39.35, 'PÜH! 🐪💦', '#7fd0ff']];
function renderAt(t) {
  t = clamp(t, 0, DUR - 1e-4);
  if (CARD !== null) return renderCard(t);
  el.title.style.top = ''; el.small.style.top = ''; el.title.style.fontSize = ''; el.title.style.transform = ''; el.title.style.color = ''; el.small.style.fontSize = '';
  all.concat([usta]).forEach(c => { c.reset(); c.root.rotation.order = 'YXZ'; c.root.quaternion.identity(); c.root.scale.setScalar(c === osman ? 1.1 : c === usta ? 1.15 : c === hoca ? 1.13 : c === doc ? 1.05 : c === yusuf ? 1.08 : 1); c.head.rotation.set(0, 0, 0); c.root.visible = false; c.body.rotation.set(0, 0, 0); }); parts.forEach(m => m.visible = false);
  sen.body.children[0].scale.set(1, 1, 1);
  big.visible = false; heli.forEach(m => m.visible = false); heliStr.visible = false; pool.visible = false;
  G.forEach(g => g.visible = false); room.visible = false; gM.visible = false; gO.visible = false; G2.visible = false; G2.position.set(OX, 0, 0); bus.visible = false;
  drops.forEach(m => m.visible = false); splats2.forEach(m => m.visible = false); geyser.forEach(m => m.visible = false); pipeSegs.forEach(([m, j]) => { m.visible = false; j.visible = false; }); tipCap.visible = false; flood.visible = false; vPipe.forEach(m => m.visible = false); tramp.visible = false; clouds.forEach(m => m.visible = false);
  amb.visible = false; heliG.visible = false; rope.visible = false; kit.visible = false; simit.visible = false; tube.visible = false; ambGlow.intensity = 0; pink.intensity = 0; glow.visible = false; auraP.forEach(m => m.visible = false);
  HIDE.forEach(m => m.visible = false); creeper.visible = false; cobble.visible = false; shades.visible = false;
  watchS.visible = false; watchS.parent.children.forEach(m => { if (m.isMesh && m.scale.y === .09) m.visible = false; });
  const cam = new THREE.Vector3(), look = new THREE.Vector3(); let fov = 55, shk = 0, fl = 0, fcol = '#fff', filt = 'saturate(1.2) contrast(1.06)';
  const A = sen, J = jonny, U = usta; const f8 = Math.floor(t * 8);
  const sc = t < GAR ? 'd' : t < JMP - .1 ? 'g' : 'd';
  const SEAT = (c, lz) => { bgy.updateMatrixWorld(true); c.root.position.copy(bgy.localToWorld(V3(-.15, .78, lz))); c.root.rotation.y = bgy.rotation.y + Math.PI / 2; c.root.rotation.x = 0; c.sit(); };
  const PA = V3(X0 - 3.2, 0, 2.4), PJ = V3(X0 - 4.7, 0, 2.2);
  const stand = (c, p, yaw) => { c.root.position.copy(p); c.root.rotation.y = yaw; };
  const talk = (c, a, b) => c.face(t > a && t < b && Math.floor(t * 7) % 2 ? 'talk' : 'happy');
  A.root.visible = J.root.visible = true; bgy.visible = true; let spin = 0;
  // ================= GARAJ =================
  if (sc === 'g') { gar.visible = true; lights('#8fd0ff', null, .85, .75, V3(GX + 6, 14, 18), V3(GX, 0, 10)); bgy.position.set(GX, 0, 12.5); bgy.rotation.set(0, 0, 0);
    A.root.position.set(GX - 2.8, 0, 15.0); J.root.position.set(GX - 1.8, 0, 15.3); A.root.rotation.y = .4; J.root.rotation.y = .2; A.face('happy'); J.face('happy'); if (t > 4.4) { A.armL.rotation.x = A.armR.rotation.x = -1.3 + Math.abs(Math.sin(t * 9)) * .3; J.armL.rotation.x = J.armR.rotation.x = -2.8; J.armL.rotation.z = Math.sin(t * 10) * .3; }
    U.root.visible = true; U.root.position.set(GX + 1.4, 0, 14.0); U.root.rotation.y = t < 4.4 ? Math.PI * .85 : -.2; U.face(t < 4.4 ? 'relaxed' : 'happy'); U.armR.rotation.x = t < 4.4 ? -1.3 + Math.sin(t * 20) * .2 : -2.6; wrn.visible = true; wrn.position.copy(handPos(U, true)); wrn.quaternion.copy(U.root.quaternion);
    if (t < 4.4) sparkS.forEach((s, i) => { const ph = (t * 4 + hash(i)) % 1; s.visible = true; s.position.set(GX + 1.0 + (hash(i * 3) - .5) * ph, .9 + ph * .6, 13.3 + (hash(i * 7) - .3) * ph * .6); s.scale.setScalar(.15 * (1 - ph) + .05); });
    cam.set(GX + 2.8, 2.0, 20.0); look.set(GX - .3, 1.2, 12.8); fov = 54; }
  // ================= ÇÖL =================
  if (sc === 'd') { dsG.visible = true; const stormK = t > STORM ? seg(t, STORM, STORM + 1.2) * (1 - seg(t, 37.3, 38.2)) : 0;
    lights('#9fd4f0', new THREE.Fog(stormK > .02 ? '#d8b47a' : '#f2dcae', lerp(80, 4, stormK), lerp(500, 45, stormK)), .95, .9, V3(DSX + 30, 40, 40), V3(DSX, 0, 0)); filt = `saturate(1.25) contrast(1.06) sepia(${.12 + .35 * stormK})`;
    // araba
    let bx, by = 0, bp = 0, br = 0;
    if (t < GAR) { bx = DSX - 100 + 14 * t; by = Math.abs(Math.sin(t * 6)) * .08; spin = t * 14 / .55; }
    else if (t < STK + .1) { bx = bxD(t); const ph = (bx - (DSX - 26)) / 8; by = t < 9.0 ? 1.5 * Math.abs(Math.sin(Math.PI * ph)) : 0; bp = t < 9.0 ? -.18 * Math.cos(Math.PI * ph) * Math.sign(Math.sin(Math.PI * ph)) : 0; spin = bx / .55; }
    else { bx = bxD(t); spin = bx / .55 + (t < 10.4 ? Math.sin(t * 40) * .5 : 0); const k = seg(t, 9.4, 10.0); by = -.45 * k; bp = -.12 * k; br = .05 * k; if (t > 9.4 && t < 10.4) shk = .02; }
    if (t > LIFT && t < 37.5) { const k = seg(t, LIFT + .15, 36.6), k2 = seg(t, 36.6, 37.2); by = -.45 + 4.2 * eo(k) - 3.75 * (k2 * k2); bp = Math.sin(t * 5) * .3 * (1 - k2); }
    if (t >= 37.2) { by = 0; bp = 0; br = 0; }
    bgy.position.set(bx, by, 0); bgy.rotation.set(br, (t > LIFT && t < 37.2 ? (t - LIFT) * 6 * (1 - seg(t, 36.6, 37.2)) : 0), bp); bWh.forEach(w => w.rotation.z = -spin);
    const b = bgy.position.clone();
    if (t < 37.2 && t > STK + .4 && t < 10.6) puf.forEach((m, i) => { const ph = (t * 2 + hash(i)) % 1; m.visible = true; m.material.color.set('#e0bf80'); m.position.set(b.x + (i % 2 ? 1.1 : -1.05) + (hash(i * 3) - .5) * ph * 2, .2 + ph * 1.2 - ph * ph, (i % 4 < 2 ? 1 : -1) * (.95 + ph * 1.4)); m.scale.setScalar(.12 + ph * .25); m.material.opacity = .8 * (1 - ph); });
    if (t < STK + .9) { puf.forEach((m, i) => { if (i > 23) return; const ph = (t * 3 + hash(i)) % 1; m.visible = true; m.material.color.set('#e8c890'); m.position.set(b.x - 1.4 - ph * 3.5, .2 + ph * .9, (i % 2 ? 1 : -1) * (.95 + ph * .8)); m.scale.setScalar(.15 + ph * .4); m.material.opacity = .7 * (1 - ph); }); }
    // karakterler
    A.face('happy'); J.face('happy');
    if (t < SUN) { SEAT(A, .38); SEAT(J, -.38); if (t < STK) { A.armR.rotation.x = -2.8; A.armR.rotation.z = Math.sin(t * 10) * .3; J.armL.rotation.x = J.armR.rotation.x = -2.8; if (t > JMP) { A.face('shock'); A.armL.rotation.x = -2.8; } } else { A.face('shock'); J.face('scared'); A.armL.rotation.x = A.armR.rotation.x = -1.5; } }
    else if (t < OAS) { stand(A, PA, 0); stand(J, PJ, t > JS1 ? 0 : .2); A.face('scared'); J.face(t > JS1 ? (t > 14.0 && t < 15.4 && Math.floor(t * 7) % 2 ? 'talk' : 'scared') : 'scared'); A.root.rotation.z = Math.sin(t * 3) * .04; J.root.rotation.z = -Math.sin(t * 3) * .04;
      A.armR.rotation.x = -2.2; A.armR.rotation.z = -.4; if (t < JS1) { J.armL.rotation.x = -2.2; J.armL.rotation.z = .4; }
      swd.forEach((m, i) => { const c = i % 2 ? A : J; const h = c.headPos(); const ph = (t * 1.3 + hash(i)) % 1; m.visible = true; m.position.set(h.x + (hash(i * 3) - .5) * .5, h.y + .2 - ph * 1.2, h.z + .3); });
      if (t > 13.9) { btl.visible = true; J.armR.rotation.x = -2.4; btl.position.copy(handPos(J, true)).add(V3(0, .3, .1)); btl.rotation.set(0, 0, Math.PI); const dk = (t - 14.6) % 1.2; if (dk > 0) { swd[0].position.copy(btl.position).add(V3(0, -.3 - dk * dk * 4, 0)); } } }
    else if (t < CML) { oas.visible = true; oas.position.set(X0 - 3.9, 0, -34); const fade = 1 - seg(t, 19.8, 20.3); oaM.forEach(m => m.opacity = fade * (.85 + Math.sin(t * 9) * .1)); oas.scale.set(1 + Math.sin(t * 6) * .03, 1 + Math.sin(t * 7.3) * .05, 1); oas.visible = fade > .01;
      const rk = seg(t, RUN, 20.0); const rz = -10.5 * rk; stand(A, V3(PA.x + .2, 0, PA.z + rz), Math.PI); stand(J, V3(PJ.x - .2, 0, PJ.z + rz), Math.PI); A.face('happy'); J.face('happy');
      if (t < RUN) { A.armR.rotation.x = -2.6; J.armL.rotation.x = -2.6; A.root.position.y = J.root.position.y = Math.abs(Math.sin(t * 8)) * .15; }
      else if (t < 20.0) { A.walk(t, 14, .8); J.walk(t + .2, 14, .8); }
      else { const fk = eo(seg(t, 20.0, 20.35)); A.root.rotation.x = J.root.rotation.x = 1.45 * fk; A.face('shock'); J.face('shock'); A.armL.rotation.x = A.armR.rotation.x = J.armL.rotation.x = J.armR.rotation.x = -2.9 * fk;
        if (t > 20.25) puf.forEach((m, i) => { const ph = clamp((t - 20.25) * 1.5 + hash(i) * .2); m.visible = ph < 1; m.material.color.set('#e0bf80'); const c = i % 2 ? A : J; m.position.copy(c.root.position).add(V3((hash(i * 3) - .5) * 2 * ph, .2 + Math.sin(ph * Math.PI) * .8, -1.2 + (hash(i * 5) - .5) * 2 * ph)); m.scale.setScalar(.12 + ph * .2); m.material.opacity = .8 * (1 - ph); }); } }
    else { stand(A, PA, 0); stand(J, PJ, .25); A.face('happy'); J.face('relaxed');
      // tablet
      const tabOn = (t < 24.0) || (t > 39.7); const tabA = () => { A.armL.rotation.x = A.armR.rotation.x = -1.25; A.armL.rotation.z = .25; A.armR.rotation.z = -.25; tab.visible = true; tab.position.copy(held(A, 0, 1.62, .55)); tab.scale.setScalar(1.6); tab.quaternion.copy(A.root.quaternion); tab.rotateX(.25); };
      if (tabOn) tabA();
      // deve
      cml.visible = true; cml.rotation.set(0, Math.PI, 0); let cx = X0 - .8, th = .25, jaw = 0; cLeg.forEach(l => l.rotation.z = 0);
      if (t < 23.25) { const k = seg(t, CML + .1, 23.25); cx = lerp(X0 + 14, X0 - .8, k); if (k < 1) cLeg.forEach((l, i) => l.rotation.z = Math.sin(t * 9 + (i % 2) * Math.PI + (i > 1 ? 1 : 0)) * .45); cml.position.y = Math.abs(Math.sin(t * 9)) * .05 * (1 - k); }
      if (t > 23.25 && t < 24.6) { th = .25 + 1.25 * eo(seg(t, 23.25, 23.75)) * (1 - seg(t, 24.2, 24.6)); jaw = t > 23.7 && t < 24.3 ? -Math.abs(Math.sin((t - 23.7) * 14)) * .5 : 0; if (t > 23.8 && t < 24.0) tabA(); }
      if (t > 24.6 && t < MAD) jaw = -Math.abs(Math.sin(t * 7)) * .25;
      if (t > STORM && t < 37.6) { cLeg.forEach((l, i) => l.rotation.z = (i < 2 ? .35 : -.35)); cml.rotation.z = Math.sin(t * 7) * .06; th = -.1; jaw = -.3; }
      if (t > 38.3 && t < 39.6) { const k = seg(t, 38.3, 38.7); cml.position.y = Math.sin(k * Math.PI) * .9; th = -.2 + (t > 39.0 ? 1.0 * seg(t, 39.0, 39.25) : 0); jaw = t > 39.2 ? -.6 : -.2; }
      if (t > 39.6) { th = .4; jaw = 0; }
      cml.position.x = cx; cml.position.z = PA.z + .55; if (t < 38.3 || t > 39.6) cml.position.y = t < 23.25 ? cml.position.y : 0; cNeck.rotation.z = -th; cHead.rotation.z = th; cJaw.rotation.z = jaw;
      // tükürük: tablet uçar
      if (t > 39.2 && t <= 39.7) { cml.updateMatrixWorld(true); const m0 = cHead.localToWorld(V3(.6, 0, 0)), m1 = held(A, 0, 1.62, .55); const k = seg(t, 39.2, 39.7); tab.visible = true; tab.position.lerpVectors(m0, m1, k); tab.position.y += Math.sin(k * Math.PI) * 1.2; tab.scale.setScalar(1.6); tab.rotation.set(t * 14, t * 9, 0); }
      if (t > 39.2 && t < 40.2) puf.forEach((m, i) => { if (i > 14) return; const ph = clamp((t - 39.2) * 1.6 + hash(i) * .2); m.visible = ph < 1; m.material.color.set('#bfe8ff'); m.position.copy(tab.position).add(V3((hash(i * 3) - .5) * ph, (hash(i * 5) - .5) * ph, (hash(i * 7) - .5) * ph)); m.scale.setScalar(.05 + ph * .07); m.material.opacity = .9 * (1 - ph); });
      // A tepkileri
      if (t > 23.9 && t < MAD) { A.face(t < ASAY ? 'shock' : (t > 26.3 && t < 28.2 && Math.floor(t * 7) % 2 ? 'talk' : 'angry')); A.armL.rotation.x = A.armR.rotation.x = -1.4; A.armL.rotation.z = .5; A.armR.rotation.z = -.5; if (t > 26.3) A.head.rotation.y = Math.sin(t * 11) * .15; J.face('shock'); }
      if (t > MAD && t < STORM) { A.face('angry'); J.face('scared'); const sh = t < FART ? .06 : 0; A.root.position.x += Math.sin(t * 50) * sh; A.armL.rotation.x = A.armR.rotation.x = -.3; A.armL.rotation.z = .6; A.armR.rotation.z = -.6;
        if (t < FART) puf.forEach((m, i) => { if (i > 15) return; const ph = (t * 2.2 + hash(i)) % 1; const h = A.headPos(); m.visible = true; m.material.color.set('#ffffff'); m.position.set(h.x + (i % 2 ? .35 : -.35) + (i % 2 ? 1 : -1) * ph * .4, h.y + .3 + ph * 1.2, h.z); m.scale.setScalar(.08 + ph * .2); m.material.opacity = .85 * (1 - ph); });
        if (t > FART - .4) { A.root.rotation.y = Math.PI / 2; A.face(t < FART + 1.2 ? 'shock' : 'angry'); } }
      if (t > FART) { const src = held(A, 0, .82, -.3); const bk = held(A, 0, .82, -1.3).sub(src).normalize(); const ee = t - FART; if (ee < 3) { fC.forEach((m, j) => { if (j > 44) return; const ph = (ee * .8 + hash(j)) % 1; m.visible = true; m.position.copy(src).addScaledVector(bk, ph * 4).add(V3(0, (hash(j * 3) - .5) * ph * 1.4 + ph * .5, (hash(j * 7) - .5) * ph * 1.8)); m.scale.setScalar(.15 + ph * .6); m.material.opacity = .7 * (1 - ph) * (1 - seg(ee, 2.4, 3)); });
        if (ee < 1.3) rings.forEach((r, i) => { const q2 = ee * .9 + i * .12; if (q2 > 1) return; r.visible = true; r.material.color.set('#9ccf5a'); r.rotation.set(0, 0, Math.PI / 2); r.position.copy(src).addScaledVector(bk, q2 * 1.6); r.scale.setScalar(.3 + q2 * 1.6); r.material.opacity = .8 * (1 - q2); }); } if (ee < .6) shk = Math.max(shk, .06); }
      if (t > STORM && t < 38.2) { A.root.rotation.y = t * 3; A.armL.rotation.x = A.armR.rotation.x = -2.8; A.face('angry'); J.face('scared'); J.root.rotation.z = Math.sin(t * 8) * .12; J.armL.rotation.x = J.armR.rotation.x = -2.6; shk = Math.max(shk, .03 * stormK); }
      if (stormK > .01) stm.forEach((m, i) => { const a = hash(i) * 6.283 + t * (2.5 + hash(i * 3) * 2.5); const r = (.8 + hash(i * 5) * 7) * (.4 + .6 * stormK); const y = hash(i * 7) * 8 * stormK; m.visible = true; m.position.set(PA.x + Math.cos(a) * r, y, PA.z - 1 + Math.sin(a) * r * .8); const s = .12 + hash(i * 11) * .3; m.scale.set(s, s, s); m.rotation.set(t * 3 + i, t * 2, 0); m.material.opacity = Math.min(1, stormK * 1.5); });
      if (t > 38.2 && t < SPIT + 2) { A.face('shock'); A.root.rotation.y = 0; }
      if (t > 39.7) { A.face('happy'); J.face('happy'); A.root.rotation.y = 0; }
      if (t > JSAY) { J.root.rotation.y = 0; talk(J, 41.7, 44.6); J.armR.rotation.x = -1.6; J.armR.rotation.z = .4; }
      if (t > ASH) { shades.visible = true; A.face('happy'); A.armL.rotation.set(0, 0, 0); A.armR.rotation.set(-2.9, 0, -.2); tab.visible = true; tab.position.copy(handPos(A, true)).add(V3(0, .35, .05)); tab.quaternion.copy(A.root.quaternion); tab.scale.setScalar(1.6); } }
    // kamera
    if (t < GAR) { cam.set(b.x - 6.5, 2.4, 7.5); look.set(b.x + 1, 1.0, 0); fov = 55; }
    else if (t < STK) { cam.set(b.x - 3.0, 1.6, 9.0); look.set(b.x + 2.5, 1.5, 0); fov = 56; }
    else if (t < SUN) { cam.set(X0 + 4.5, 2.2, 7.5); look.set(X0, .9, 0); fov = 54; }
    else if (t < JS1) { cam.set(X0 - 2.6, 1.15, 6.2); look.set(X0 - 5.5, 4.8, -10); fov = 62; }
    else if (t < OAS) { const h = J.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else if (t < CML) { const cz = Math.min(A.root.position.z, J.root.position.z); if (t < 20.0) { cam.set(X0 - 4.0, 3.3, cz + 6.0); look.set(X0 - 3.9, 1.0, cz - 24); } else { cam.set(X0 - 1.4, 1.6, cz + 3.2); look.set(X0 - 3.9, .5, cz - 1); } fov = 56; }
    else if (t < EAT) { cam.set(X0 - 1.5, 2.6, 11.5); look.set(X0 - 1.2, 1.4, 2.6); fov = 56; }
    else if (t < ASAY) { cam.set(X0 - 1.5, 2.0, 7.4); look.set(X0 - 2.2, 1.6, 2.8); fov = 52; }
    else if (t < MAD) { const h = A.headPos(); cam.set(h.x + .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else if (t < FART - .4) { cam.set(PA.x + .6, 1.8, PA.z + 3.8); look.set(PA.x, 1.6, PA.z); fov = 52; }
    else if (t < STORM) { cam.set(PA.x + .5, 2.2, PA.z + 8.5); look.set(PA.x - .6, 1.2, PA.z); fov = 56; }
    else if (t < 37.6) { cam.set(X0 - 1.5, 3.8, 16); look.set(X0 - 2, 2.4, 0); fov = 58; }
    else if (t < JSAY) { cam.set(X0 - 1.6, 2.2, 9.0); look.set(X0 - 1.8, 1.6, 2.6); fov = 54; }
    else if (t < ASH) { const h = J.headPos(); cam.set(h.x - .2, h.y - .05, h.z + 1.6); look.set(h.x, h.y - .3, h.z); fov = 50; }
    else { const h = A.headPos(); cam.set(h.x + .3, h.y + .1, h.z + 3.0); look.set(h.x + .25, h.y - .15, h.z); fov = 50; } }
  if (PORT) fov = 2 * Math.atan(Math.tan(fov * Math.PI / 360) * 1.75) * 180 / Math.PI;
  camera.fov = fov; camera.near = .03; camera.far = 3000; camera.updateProjectionMatrix();
  camera.position.copy(cam).add(shake(t, shk)); camera.up.set(0, 1, 0); camera.lookAt(look);
  if (t > ENDC) filt += ` brightness(${1 - .6 * seg(t, ENDC, ENDC + .4)})`;
  canvas.style.filter = filt; renderer.render(scene, camera);
  ['top', 'phone'].forEach(k => el[k] && (el[k].style.opacity = 0)); $('watch').style.opacity = 0; $('say').style.opacity = 0; el.aura.style.opacity = 0;
  const cap = t > ENDC ? '' : timed(CAPS2, t); setHTML(el.cap, cap); el.cap.style.color = /OSSSS/.test(cap) ? '#9ccf5a' : /"/.test(cap) ? '#ff6b6b' : '#fff'; el.cap.style.opacity = cap ? 1 : 0;
  let stA = null; for (const s of STAMPS2) if (t >= s[0] && t < s[0] + .9) stA = s;
  setHTML(el.stamp, stA ? stA[1] : ''); const sk = stA ? seg(t, stA[0], stA[0] + .25) : 0; el.stamp.style.opacity = stA ? 1 - seg(t, stA[0] + .6, stA[0] + .9) : 0; el.stamp.style.color = stA ? stA[2] : '#fff';
  const s2 = shake(t, 1.2); el.stamp.style.transform = `translate(${s2.x}cqw, calc(-50% + ${s2.y}cqw)) scale(${1 + .7 * (1 - easeOutBack(sk))}) rotate(-4deg)`;
  if (t < 1.9) { setHTML(el.title, 'ABDULLAH & JONNY BRO<br>ÇÖLDE 🏜️🐪'); setHTML(el.small, ''); el.title.style.fontSize = '4.6cqw'; el.title.style.top = '22%'; el.title.style.color = '#ffb347'; el.title.style.opacity = seg(t, .05, .3) * (1 - seg(t, 1.6, 1.9)); el.small.style.opacity = 0; }
  else if (t < ENDC) { el.title.style.opacity = 0; el.small.style.opacity = 0; }
  else { setHTML(el.title, 'ÇÖLDE BİLE OSURAN<br>ARKADAŞINA GÖNDER 🏜️💨'); setHTML(el.small, 'su: 0 · deve: korktu · kum fırtınası: abdullah'); el.title.style.fontSize = '4.4cqw'; el.title.style.top = '40%'; el.small.style.top = '72%'; el.small.style.fontSize = PORT ? '4cqw' : '2.4cqw'; el.title.style.color = '#ffb347'; el.title.style.opacity = seg(t, ENDC + .1, ENDC + .5); el.small.style.opacity = seg(t, ENDC + .6, ENDC + 1.0); }
  if (t < .25) { fl = 1 - t / .25; fcol = '#000'; }
  if (t > FART && t < FART + .3) { fl = Math.max(fl, .45 * (1 - (t - FART) / .3)); fcol = '#c8ffb0'; }
  if (t > 20.0 && t < 20.2) { fl = Math.max(fl, .3); fcol = '#fff'; }
  if (t > 37.1 && t < 37.3) { fl = Math.max(fl, .35); fcol = '#ffe0a0'; }
  el.flash.style.opacity = fl; el.flash.style.background = fcol;
  el.bar.style.width = (t / DUR * 100) + '%';
}
