CAPS_PLACEHOLDER
const VS = 3.2, RIV = 5.5, WOOD = 8.4, HIT = 11.6, LOW = 13.36, FART = 18.08, FAINT = 22.0, SUCK = 22.7, PULL = 24.94, TDIN = 27.2, LAND = 29.6, SWARM = 30.38, TOWR = 32.8, FART2 = 35.72, POPS = 38.54, BACK = 40.3, WINS = 40.76, MOMI = 44.2, SAY = 46.0, ASH = 49.75, ENDC = 51.2;
const FARTS = [FART, FART2]; const SB = [TDIN, BACK];
const STAMPS2 = [[.8, 'PVP ZAMANI ⚔️', '#ffffff'], [6.2, 'ELMAS KILIÇ 💎', '#3bd1ff'], [10.1, 'TAHTA KILIÇ 🪵', '#c8904a'], [14.0, 'CAN %5 ❤️', '#ff5a5a'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [22.1, 'RAKİP BAYILDI 😵', '#ffd84a'], [25.6, 'İÇERİ ÇEKİLDİ 🌀', '#3bd1ff'], [30.6, 'BALON İSTİLASI 🎈', '#ff5a5a'], [33.1, 'KULELER YETİŞEMİYOR 😰', '#ffffff'], [FART2 + .3, 'OSSSSS 💨', '#9ccf5a'], [38.9, 'PAT PAT PAT 🎈💥', '#ffd84a'], [ASH + 1.0, 'OSURUK SAVAŞÇISI 😎', '#ffd84a']];
const gmCv = document.createElement('canvas'); gmCv.width = 512; gmCv.height = 288; const gmX = gmCv.getContext('2d'); const gmTex = new THREE.CanvasTexture(gmCv);
const pcG = new THREE.Group(); hom.add(pcG); block(pcG, C('#3a2a1a'), 1.9, .06, .8, 2.6, .76, 3.95); [[1.75, 3.65], [3.45, 3.65], [1.75, 4.25], [3.45, 4.25]].forEach(([x, z]) => block(pcG, C('#222'), .06, .76, .06, x, .38, z));
block(pcG, C('#111'), 1.42, .84, .06, 2.6, 1.3, 4.06); block(pcG, C('#222'), .1, .34, .1, 2.6, .95, 4.1); block(pcG, C('#222'), .4, .03, .25, 2.6, .8, 4.1);
const gmScr = plane(pcG, new THREE.MeshBasicMaterial({ map: gmTex }), 1.3, .73, 2.6, 1.3, 4.025, Math.PI);
block(pcG, C('#1a1a1a'), .8, .03, .25, 2.6, .8, 3.62); const pvK = block(pcG, new THREE.MeshBasicMaterial({ color: '#ff3a8a' }), .82, .01, .02, 2.6, .79, 3.49); block(pcG, C('#1a1a1a'), .08, .03, .12, 3.2, .8, 3.62);
block(pcG, C('#1a1a1a'), .7, .1, .7, 2.6, .45, 3.0); block(pcG, C('#2a50d0'), .7, .9, .12, 2.6, .95, 2.62); block(pcG, C('#1a1a1a'), .5, .3, .13, 2.6, 1.3, 2.62); block(pcG, C('#333'), .08, .4, .08, 2.6, .2, 3.0);
block(pcG, C('#222'), .05, .3, .05, 3.15, .93, 3.75); const pvMic = block(pcG, C('#333'), .09, .14, .09, 3.15, 1.12, 3.72);
// --- kule savunma dünyası (orijinal tasarım) ---
const td = (x, y, z) => LQ(20, x, y, z);
const tdG = hid(new THREE.Group()); scene.add(tdG); tdG.position.copy(td(0, 0, 0));
block(tdG, C('#5cbf3a'), 40, .2, 34, 0, -.1, -4);
const TDP = [[-14, -9], [-8, -9], [-8, -2], [-3, -2], [-3, -7], [3, -7], [3, -2], [8, -2], [8, -9], [14, -9]];
const tdSeg = []; let tdLen = 0; for (let i = 0; i < TDP.length - 1; i++) { const [x0, z0] = TDP[i], [x1, z1] = TDP[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); tdSeg.push([x0, z0, x1, z1, tdLen, L]); tdLen += L; block(tdG, C('#d8b878'), Math.abs(x1 - x0) + 1.6, .06, Math.abs(z1 - z0) + 1.6, (x0 + x1) / 2, .03, (z0 + z1) / 2); }
const tdAt = d => { for (const [x0, z0, x1, z1, s, L] of tdSeg) if (d <= s + L) { const k = (d - s) / L; return [x0 + (x1 - x0) * k, z0 + (z1 - z0) * k]; } return [14, -9]; };
for (let i = 0; i < 26; i++) { const x = (hash(i * 13) - .5) * 36, z = -18 + hash(i * 17) * 26; if (Math.abs(z + 5) < 6 && Math.abs(x) < 12) continue; block(tdG, C('#6b4a2a'), .4, 1.2, .4, x, .6, z); block(tdG, C(i % 2 ? '#2f8a2a' : '#3aa040'), 1.6, 1.4, 1.6, x, 1.8, z); }
const tdTow = [[-5.5, -4.5], [5.5, -4.5], [0, -10], [-11, -5], [11, -5]].map(([x, z], i) => { const b = block(tdG, C('#8a8a8a'), 1.3, 1.0, 1.3, x, .5, z); const p = new THREE.Group(); tdG.add(p); p.position.set(x, 1.3, z); block(p, C(['#d04040', '#3a6ad0', '#e0a020', '#8a40c0', '#20a0a0'][i]), .9, .6, .9, 0, 0, 0); block(p, C('#222'), .22, .22, 1.0, 0, .05, .6); return p; });
const BCOL = ['#ff2a2a', '#2a7aff', '#2ad04a', '#ffd82a', '#ff5ac8'];
const balG = new THREE.SphereGeometry(1, 14, 10), bitG = new THREE.BoxGeometry(.12, .12, .03);
const tdBal = []; for (let i = 0; i < 90; i++) { const m = new THREE.Mesh(balG, new THREE.MeshLambertMaterial({ color: BCOL[i % 5] })); m.scale.set(.36, .44, .36); tdG.add(m); const bits = []; for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(bitG, new THREE.MeshBasicMaterial({ color: BCOL[i % 5] })); tdG.add(b); bits.push(b); } tdBal.push([m, bits]); }
const tdRing = new THREE.Mesh(new THREE.TorusGeometry(1, .18, 8, 48), new THREE.MeshBasicMaterial({ color: '#9ccf5a', transparent: true, depthWrite: false })); tdRing.rotation.x = Math.PI / 2; tdG.add(tdRing);
const tdRing2 = new THREE.Mesh(new THREE.TorusGeometry(1, .5, 8, 48), new THREE.MeshBasicMaterial({ color: '#7ab040', transparent: true, opacity: .35, depthWrite: false })); tdRing2.rotation.x = Math.PI / 2; tdG.add(tdRing2);
// --- PvP oyun ekranı (orijinal çizim) ---
function pvFig(g, x, y, s, dir, o) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(dir * s, s);
  g.fillStyle = o.pants; g.fillRect(-8, -30, 7, 30); g.fillRect(1, -30, 7, 30); g.fillStyle = o.shirt; g.fillRect(-10, -62, 20, 32);
  g.fillStyle = o.skin; g.fillRect(-11, -86, 22, 22); g.fillStyle = o.hair; g.fillRect(-11, -88, 22, 7);
  if (o.x) { g.strokeStyle = '#111'; g.lineWidth = 2; [[1, -80], [7, -80]].forEach(([a, b]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(a + 4, b + 4); g.moveTo(a + 4, b); g.lineTo(a, b + 4); g.stroke(); }); }
  else { g.fillStyle = '#fff'; g.fillRect(0, -80, 5, 4); g.fillRect(6, -80, 5, 4); g.fillStyle = '#222'; g.fillRect(3, -80, 2, 4); g.fillRect(9, -80, 2, 4); }
  g.fillStyle = '#3a1a0a'; g.fillRect(2, -71, 7, 2);
  g.save(); g.translate(2, -56); g.rotate(o.ang || 0); g.fillStyle = o.arm; g.fillRect(0, -3, 18, 7); g.fillStyle = '#6b3a1a'; g.fillRect(17, -4, 5, 9); g.fillStyle = o.blade; g.fillRect(22, -2, o.len, 5); g.fillStyle = o.guard; g.fillRect(20, -7, 3, 15); g.restore();
  if (o.tint) { g.globalAlpha = o.tint; g.fillStyle = o.tc; g.fillRect(-12, -90, 24, 90); g.globalAlpha = 1; }
  g.restore(); }
const pvA = { pants: '#2a3a8a', shirt: '#1e9a4a', skin: '#8a5a3a', hair: '#1a0a05', arm: '#1e9a4a', blade: '#b8864a', guard: '#7a4a1a', len: 16 };
const pvR = { pants: '#4ab8d0', shirt: '#5ad8f0', skin: '#c8906a', hair: '#5ad8f0', arm: '#5ad8f0', blade: '#7af0ff', guard: '#2a8aa0', len: 34 };
function gmDraw(t) { const sm = x => x * x * (3 - 2 * x); const g = gmX, W = 512, H = 288; g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; const F = s => `900 ${s}px "DejaVu Sans",sans-serif`;
  const done = () => { g.restore(); gmTex.needsUpdate = true; };
  if (t > BACK - .1) { g.fillStyle = '#ffcf2a'; g.fillRect(0, 0, W, H); for (let j = 0; j < 50; j++) { g.fillStyle = BCOL[j % 5]; const x = hash(j) * W, y = ((t - BACK) * 90 * (1 + hash(j * 3)) + hash(j * 5) * H) % H; g.fillRect(x, y, 8, 5); }
    const k = sm(seg(t, WINS, WINS + .5)); g.fillStyle = '#7a3a00'; g.font = F(Math.round(20 + 34 * k)); g.fillText('ABDULLAH', W / 2, 110); g.fillText('KAZANDI! 🏆', W / 2, 165); return done(); }
  if (t > SUCK) { const k = seg(t, SUCK, PULL + 1.5); g.fillStyle = '#0a2a0a'; g.fillRect(0, 0, W, H); g.translate(W / 2, H / 2); for (let j = 0; j < 140; j++) { const a = j * .35 + t * (3 + 6 * k), r = (j * 2.2) * (1 - .4 * k); g.fillStyle = j % 2 ? 'rgba(140,220,90,.8)' : 'rgba(80,160,50,.8)'; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r * .8, 6 + j * .08, 0, 7); g.fill(); } g.fillStyle = '#000'; g.beginPath(); g.arc(0, 0, 20 + 60 * k, 0, 7); g.fill(); return done(); }
  // arena
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5ab0ff'); gr.addColorStop(1, '#b8e0ff'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#fff'; [[80, 50], [300, 36], [440, 70]].forEach(([x, y]) => { g.fillRect(x, y, 60, 14); g.fillRect(x + 12, y - 8, 30, 10); });
  g.fillStyle = '#7a7a7a'; [[40, 150], [460, 130]].forEach(([x, y]) => { for (let yy = y; yy < 236; yy += 16) g.fillRect(x, yy, 16, 15); });
  for (let x = 0; x < W; x += 16) { g.fillStyle = '#4aa83a'; g.fillRect(x, 236, 15, 6); g.fillStyle = '#8a5a2a'; g.fillRect(x, 242, 15, 46); g.fillStyle = '#7a4a1a'; g.fillRect(x + 4, 252 + (x % 3) * 8, 4, 4); }
  if (t < RIV) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, H); pvFig(g, 150, 236, 1.6, 1, pvA); pvFig(g, 362, 236, 1.6, -1, pvR); g.fillStyle = '#ffd84a'; g.font = F(40 + 6 * Math.sin(t * 6)); g.fillText('VS', W / 2, 140); g.font = F(16); g.fillStyle = '#fff'; g.fillText('Abdullah67', 150, 40); g.fillText('PRO_OYUNCU', 362, 40); g.font = F(14); g.fillStyle = '#ffd84a'; g.fillText('⚔️ PVP ARENA ⚔️', W / 2, 270); return done(); }
  if (t < WOOD) { g.fillStyle = 'rgba(0,0,40,.5)'; g.fillRect(0, 0, W, H); const sp = g.createRadialGradient(W / 2, 140, 10, W / 2, 140, 170); sp.addColorStop(0, 'rgba(120,240,255,.6)'); sp.addColorStop(1, 'rgba(120,240,255,0)'); g.fillStyle = sp; g.fillRect(0, 0, W, H);
    pvFig(g, W / 2 - 20, 270, 2.6, 1, Object.assign({}, pvR, { ang: -.9 + .1 * Math.sin(t * 3) })); for (let j = 0; j < 8; j++) { const a = t * 3 + j; g.fillStyle = '#fff'; g.font = F(14); g.fillText('✦', W / 2 + 70 + Math.cos(a) * 40, 70 + Math.sin(a * 1.3) * 30); }
    g.fillStyle = '#7af0ff'; g.font = F(18); g.fillText('PRO_OYUNCU', W / 2, 22); g.textAlign = 'left'; g.fillText('💎 ELMAS KILIÇ', 330, 110); g.fillText('🛡️ TAM ZIRH', 330, 136); return done(); }
  if (t < HIT) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, H); pvFig(g, W / 2 - 20, 270, 2.6, 1, Object.assign({}, pvA, { ang: .2 + .15 * Math.sin(t * 9) })); g.fillStyle = '#fff'; g.font = F(18); g.fillText('Abdullah67', W / 2, 22); g.textAlign = 'left'; g.fillStyle = '#ffd8a0'; g.fillText('🪵 TAHTA KILIÇ', 330, 110); g.fillText('😬', 330, 136); return done(); }
  // dövüş
  const hitP = .48, hk = t < FART - 2.5 ? ((t - HIT) % hitP) / hitP : 0; const hp = Math.max(.05, 1 - .95 * seg(t, HIT + .3, 15.0));
  let rx = 330, ra = -1.2, ax = 170, aTint = 0;
  if (t < FART - 2.5) { const sw = Math.sin(hk * Math.PI); rx = 330 - 80 * sw; ra = -1.4 + 2.2 * sw; if (hk > .4 && hk < .7) { aTint = .5; ax = 170 - 10 * Math.sin((hk - .4) / .3 * Math.PI); } }
  else if (t < FART) { rx = 260; ra = -1.9 - .2 * seg(t, FART - 2.5, FART); }
  else { rx = 260; ra = -1.9 * (1 - seg(t, FART, FART + .4)); }
  const gk = seg(t, FART + .3, FART + 2.5); const fall = sm(seg(t, FAINT, FAINT + .5)); const wob = t > 20.8 && t < FAINT ? Math.sin(t * 9) * .2 : 0;
  pvFig(g, ax, 236, 1.5, 1, Object.assign({}, pvA, { ang: .3, tint: aTint, tc: '#ff0000' }));
  pvFig(g, rx, 236, 1.5, -1, Object.assign({}, pvR, { ang: ra, rot: wob - fall * 1.5707, x: t > 20.8, tint: .55 * gk, tc: '#5aff3a' }));
  if (t > FART) { const k = seg(t, FART, FART + 2.2); for (let j = 0; j < 30; j++) { const a = hash(j) * 6.28, d = k * (60 + 260 * hash(j * 3)); g.fillStyle = `rgba(120,${190 + 40 * hash(j)},70,${.5 * (1 - .4 * seg(t, FAINT, SUCK))})`; g.beginPath(); g.arc(ax + 30 + Math.cos(a) * d, 180 + Math.sin(a) * d * .5, 18 + 30 * k, 0, 7); g.fill(); } g.font = F(22); g.fillText('🎤💨', ax, 110 - 10 * k); }
  if (t > FAINT) { g.fillStyle = '#ffd84a'; g.font = F(26); g.fillText('BAYILDI 😵', rx, 150 - 6 * Math.sin(t * 6)); }
  // can barları
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, 34); g.font = F(11); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText('Abdullah67', 10, 10); g.textAlign = 'right'; g.fillText('PRO_OYUNCU', W - 10, 10);
  g.fillStyle = '#400'; g.fillRect(10, 18, 200, 10); g.fillRect(W - 210, 18, 200, 10); g.fillStyle = hp < .3 ? (Math.floor(t * 6) % 2 ? '#ff2a2a' : '#a00') : '#3ad04a'; g.fillRect(10, 18, 200 * hp, 10);
  const rh = t > FAINT ? 0 : 1 - .99 * seg(t, FART + .5, FAINT); g.fillStyle = '#3ad04a'; g.fillRect(W - 210 + 200 * (1 - rh), 18, 200 * rh, 10);
  if (hp < .3 && t < FART) { g.textAlign = 'center'; g.fillStyle = '#ff2a2a'; g.font = F(20); g.fillText('CAN %5 ❤️', 170, 60); }
  return done(); }
