CAPS_PLACEHOLDER
const INCAR = 3.3, JSAY1 = 6.6, BURN = 9.6, SPIN = 10.36, DIZZY = 13.98, FART = 17.27, MIX = 18.7, TORN = 22.2, LIFT = 25.06, AIR = 27.1, LAND = 30.3, COPT = 32.72, JSAY = 34.44, ASH = 37.42, ENDC = 39.6;
const STAMPS2 = [[4.9, 'BABA ARABASI 🚗', '#ff9a3a'], [8.9, 'VRRRMMM 🔥', '#ff6a1a'], [12.3, 'PURNAAA 🌀', '#ffffff'], [15.5, 'OFFF 😵', '#ffd84a'], [FART + .35, 'OSSSSS 💨', '#9ccf5a'], [23.4, 'KASIRGA 🌪️', '#9ccf5a'], [27.9, 'HAVADA PURNA 🛸', '#3bd1ff']];
const RR = 2.2, WW = 6, Fi = x => x * x * x - x * x * x * x / 2;
function cPose(tt) { const th = WW * (4.3 * Fi(seg(tt, 10.2, 14.5)) + Math.max(0, tt - 14.5)) - WW * (1.4 * Fi(seg(tt, 29.6, 31.0)) + Math.max(0, tt - 31.0));
  const dr = .55 * (x => x * x * (3 - 2 * x))(seg(tt, 10.2, 12)) * (1 - seg(tt, 30.0, 31.0));
  const up = 6.5 * (x => x * x * (3 - 2 * x))(seg(tt, LIFT, 27.0)) * (1 - Math.pow(seg(tt, 29.6, LAND), 2)), air = up / 6.5;
  const R2 = RR + 2.6 * air; return { th, x: PRX + R2 * Math.cos(th), z: -R2 * Math.sin(th), y: up + Math.sin(tt * 3) * .3 * air, yaw: th + Math.PI / 2 + dr, tilt: Math.sin(tt * 4) * .15 * air, air }; }
const cLoc = (p, lx, ly, lz) => V3(p.x + lx * Math.cos(p.yaw) + lz * Math.sin(p.yaw), p.y + ly, p.z - lx * Math.sin(p.yaw) + lz * Math.cos(p.yaw));
const qY90 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
