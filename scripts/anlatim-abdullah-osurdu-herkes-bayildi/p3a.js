CAPS_PLACEHOLDER
const GURL = 4.2, FART = 6.82, FA1 = 11.04, FA2 = 12.96, DOMI = 14.6, HRN = 17.5, HFT = 19.6, MUDR = 20.9, MFT = 22.22, ALN = 23.4, WAK = 26.4, SAY = 27.9, ASH = 31.95, ENDC = 33.4;
const FARTS = [FART]; const SB = [];
const STAMPS2 = [[.9, 'SINAV 📝🤫', '#ffffff'], [GURL + .1, 'GURUL GURUL 🫃', '#ffb02a'], [FART + .3, 'OSSSSS 💨', '#9ccf5a'], [FA1 + .1, 'BAYILDI 😵', '#ff5a7a'], [FA2 + .1, 'BAYILDI 😵😵', '#ff5a7a'], [DOMI + .7, 'DOMIİNO 😵😵😵', '#ff5a7a'], [HFT + .1, 'HOCA DA 😵', '#ff5a7a'], [MFT + .1, 'MÜDÜR BİLE 😵', '#ff5a7a'], [24.4, 'AYAKTA KALAN: 1 🧍', '#ffd84a'], [ASH + 1.0, 'BAYILTMA MAKİNESİ 😎', '#ffd84a']];
const FTM = (() => { const r = SPOS.map(([x, z], i) => ({ i, d: Math.hypot(x + .9, z - 1.0), x, z })); const ft = new Array(SPOS.length).fill(0);
  let fk = r.slice().sort((a, b) => Math.hypot(a.x + .9, a.z + 1.6) - Math.hypot(b.x + .9, b.z + 1.6))[0].i; ft[fk] = FA1;
  const back = r.filter(o => o.z > 3 && o.i !== fk); back.forEach((o, k) => ft[o.i] = FA2 + k * .06);
  const rest = r.filter(o => !ft[o.i]).sort((a, b) => a.d - b.d); rest.forEach((o, k) => ft[o.i] = DOMI + k * 1.3 / Math.max(1, rest.length - 1));
  return { ft, fk }; })();
const exB2 = plane(clG, new THREE.MeshBasicMaterial({ map: pixTex(640, 224, g => { g.fillStyle = '#24463a'; g.fillRect(0, 0, 640, 224); g.font = '900 64px "DejaVu Sans",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4f4f4'; g.fillText('MATEMATİK SINAVI', 320, 80); g.fillStyle = '#ffd84a'; g.font = '900 52px "DejaVu Sans",sans-serif'; g.fillText('SESSİZ OL! 🤫', 320, 160); }, true) }), 6.2, 2.2, 0, 2.2, -5.35);
const dkD = plane(clG, new THREE.MeshBasicMaterial({ color: '#1a1a1a' }), 1.6, 2.8, 7.32, 1.4, -3.7, -Math.PI / 2);
