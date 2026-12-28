// Pieces de Lenny Kerfuric en 3D : image ombree avec aretes et couleur du materiau, a tourner avec la souris ou le doigt.
import * as T from './three.module.min.js';
import { OrbitControls } from './OrbitControls.js';
import { RoomEnvironment } from './RoomEnvironment.js';
import { gestes } from './gestes.js';
const V = (...a) => new T.Vector3(...a), P2 = 2 * Math.PI;
const MAT = { alu: ['#b9bdc2', .4, .5], acier: ['#8f9297', .42, .5], bleu: ['#0b5fd0', .6, 0], gris: ['#3d4a5c', .6, 0] };

// ---------- geometries ----------
const maille = (p, n) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; };
// surface de revolution autour de X : pts = [[x, r], ...] sur une meme face, donc lisse entre les points
const revolution = (pts, S = 144) => {
  const p = [], n = [], N = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dr = b[1] - a[1], l = Math.hypot(dx, dr) || 1; return [-dr / l, dx / l]; });
  const som = (i, j) => { const a = j / S * P2; p.push(pts[i][0], pts[i][1] * Math.cos(a), pts[i][1] * Math.sin(a)); n.push(N[i][0], N[i][1] * Math.cos(a), N[i][1] * Math.sin(a)); };
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < S; j++) { som(i, j); som(i + 1, j + 1); som(i + 1, j); som(i, j); som(i, j + 1); som(i + 1, j + 1); }
  return maille(p, n);
};
// Appui d'amortisseur, cotes du plan : M12, D24,6, epaulement D48,5, six pans de 50,8 sur D56, D38 et dome R19
const appui = () => {
  const G = [], L = [], cercle = (x, r) => { const l = []; for (let j = 0; j < 180; j++) for (const k of [j, j + 1]) l.push(x, r * Math.cos(k / 180 * P2), r * Math.sin(k / 180 * P2)); L.push(...l); };
  const face = (...pts) => G.push(revolution(pts)), arc = (x0, r0, R, a0, a1, k = 10) => Array.from({ length: k + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / k; return [x0 + R * Math.cos(a), r0 + R * Math.sin(a)]; });
  face([-45, 0], [-45, 4.5]); cercle(-45, 4.5);
  // filetage M12 pas 1,75 : profil a 60 degres enroule en helice, chanfrein a l'entree
  { const pas = 1.75, S = 96, x0 = -45, x1 = -32.6, m = 150, p = [], q = (x, a) => { const u = ((x / pas - a / P2) % 1 + 1) % 1, d = Math.abs(u - .5) * 2, r = 6 - 1.05 * Math.max(0, Math.min(1, (d - .125) / .7)), fin = Math.max(0, (x + 33.6)); return Math.min(4.5 + Math.max(0, x + 45), r + fin * (6 - r)); };
    const s = (i, j) => { const x = x0 + (x1 - x0) * i / m, a = j / S * P2, r = q(x, a); return [x, r * Math.cos(a), r * Math.sin(a)]; };
    for (let i = 0; i < m; i++) for (let j = 0; j < S; j++) { const a = s(i, j), b = s(i + 1, j), c = s(i + 1, j + 1), d = s(i, j + 1); p.push(...a, ...c, ...b, ...a, ...d, ...c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); G.push(g);
    for (const [u0, r0] of [[.4375, 6], [.5625, 6], [.0875, 4.95], [.9125, 4.95]]) { let av = null; for (let k = 0; k <= 7.2 * 60; k++) { const a = k / 60 * P2, x = -45.6 + (u0 + k / 60) * pas; if (x < -45 + r0 - 4.5 || x > -33.6) { av = null; continue; } const c = [x, r0 * Math.cos(a), r0 * Math.sin(a)]; if (av) L.push(...av, ...c); av = c; } } }
  cercle(-32.6, 6); face([-32.6, 6], [-32.02, 5.24], [-31.43, 4.94], [-30.85, 4.74], [-30.27, 4.6], [-29.68, 4.53], [-29.1, 4.5]); cercle(-29.1, 4.5);
  face([-29.1, 4.5], [-29.1, 11.7]); cercle(-29.1, 11.7); face([-29.1, 11.7], [-28.1, 12.3]); cercle(-28.1, 12.3);
  face([-28.1, 12.3], [11.37, 12.3]); face(...arc(11.37, 13.5, 1.2, -Math.PI / 2, 0)); cercle(12.57, 13.5);
  face([12.57, 13.5], [12.57, 24.25]); cercle(12.57, 24.25); face([12.57, 24.25], [12.9, 24.25]); cercle(12.9, 24.25);
  // tete : D56 coupe par six pans de 50,8 avec deux chanfreins
  { const A = 25.4, R = 28, c0 = Math.acos(A / R), xa = r => 12.9 + (r - 24.25) * .64 / 3.75, xb = r => 23 - (r - 24.25) * .6 / 3.75, K = 24, p = [], n = [];
    const pt = (x, r, t) => [x, r * Math.cos(t), r * Math.sin(t)], quad = (a, b, c, d, na, nb) => { p.push(...a, ...c, ...b, ...a, ...d, ...c); n.push(...na, ...nb, ...na, ...na, ...nb, ...nb); };
    for (let k = 0; k < 6; k++) {
      const m = k * Math.PI / 3, nf = [0, Math.cos(m), Math.sin(m)], ang = [];
      for (let i = 0; i <= K; i++) ang.push(m - c0 + 2 * c0 * i / K); for (let i = 1; i <= 6; i++) ang.push(m + c0 + (Math.PI / 3 - 2 * c0) * i / 6);
      const ray = t => { const d = Math.abs(t - m); return d <= c0 + 1e-9 ? A / Math.cos(d) : R; };
      for (let i = 0; i < ang.length - 1; i++) {
        const t = ang[i], u = ang[i + 1], r = ray(t), s = ray(u), plat = i < K, nr = a => [0, Math.cos(a), Math.sin(a)];
        quad(pt(xa(r), r, t), pt(xb(r), r, t), pt(xb(s), s, u), pt(xa(s), s, u), plat ? nf : nr(t), plat ? nf : nr(u));
        const l1 = Math.hypot(3.75, .64), l2 = Math.hypot(3.75, .6), nc = (a, x, y) => [x, y * Math.cos(a), y * Math.sin(a)];
        quad(pt(12.9, 24.25, t), pt(xa(r), r, t), pt(xa(s), s, u), pt(12.9, 24.25, u), nc(t, -3.75 / l1, .64 / l1), nc(u, -3.75 / l1, .64 / l1));
        quad(pt(xb(r), r, t), pt(23, 24.25, t), pt(23, 24.25, u), pt(xb(s), s, u), nc(t, 3.75 / l2, .6 / l2), nc(u, 3.75 / l2, .6 / l2));
        L.push(...pt(xa(r), r, t), ...pt(xa(s), s, u), ...pt(xb(r), r, t), ...pt(xb(s), s, u));
        if (i == 0 || i == K) L.push(...pt(xa(r), r, t), ...pt(xb(r), r, t));
      }
    }
    G.push(maille(p, n)); }
  cercle(23, 24.25); face([23, 24.25], [23, 19]); cercle(23, 19); face([23, 19], [25.65, 19]); cercle(25.65, 19); face(...arc(25.65, 0, 19, Math.PI / 2, 0, 40));
  return { corps: G.map(g => [g, 'alu']), traits: L };
};
// normales lisses sauf aux aretes vives, a partir d'un maillage indexe
const vif = (pos, idx, deg) => {
  const co = Math.cos(deg * Math.PI / 180), F = [], aut = Array.from({ length: pos.length / 3 }, () => []), a = V(), b = V(), c = V();
  for (let f = 0; f < idx.length; f += 3) { a.fromArray(pos, idx[f] * 3); b.fromArray(pos, idx[f + 1] * 3).sub(a); c.fromArray(pos, idx[f + 2] * 3).sub(a); const n = b.clone().cross(c); F.push([n.clone().normalize(), n]); for (let k = 0; k < 3; k++) aut[idx[f + k]].push(f / 3); }
  const p = [], n = []; for (let f = 0; f < idx.length; f += 3) for (let k = 0; k < 3; k++) { const v = idx[f + k], s = V(); for (const g of aut[v]) if (F[g][0].dot(F[f / 3][0]) > co) s.add(F[g][1]); s.normalize(); p.push(pos[3 * v], pos[3 * v + 1], pos[3 * v + 2]); n.push(s.x, s.y, s.z); }
  return maille(p, n);
};
const arbre = async () => {
  const b = await fetch('arbre-bride.bin').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), h = new Uint16Array(b, 0, 2), n = h[0], t = h[1], q = new Int16Array(b, 4, n * 3), idx = new Uint16Array(b.slice(4 + n * 6)), pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { pos[3 * i] = q[3 * i + 2] / 20 - 160; pos[3 * i + 1] = q[3 * i] / 20; pos[3 * i + 2] = q[3 * i + 1] / 20; } // axe couche suivant X
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex([...idx.subarray(0, t * 3)]);
  return { corps: [[vif(pos, idx.subarray(0, t * 3), 30), 'acier']], traits: [...new T.EdgesGeometry(g, 24).attributes.position.array] };
};
const LOGO = [[190.5,274.7,116.6,381.3,186.3,431.9,181.6,440.8,177.2,449.9,172.8,460.1,169.2,469.6,165.6,480.1,162.8,489.8,160.1,500.6,158.1,510.4,156.3,521.4,155.1,531.4,154.2,542.5,68.7,542.5,62.5,675.5,150,675.5,149.9,685.6,150.3,695.7,151.1,705.7,152.3,715.8,154,725.7,156.3,736.6,158.9,746.3,161.9,756,165.3,765.5,169.1,774.8,173.4,784,178.5,793.8,107.1,832.6,170.3,951,237.4,912.2,264.8,944.7,363.4,854.4,370.2,860.4,377.4,865.8,385,870.6,394,875.2,402.3,878.6,410.9,881.3,419.8,883.3,429.7,884.6,438.7,885,447.8,884.7,457.7,883.5,466.6,881.6,475.2,879,483.6,875.6,492.6,871.1,500.3,866.4,507.6,861,515.1,854.4,521.3,847.9,527,840.8,532.1,833.4,537,824.6,540.6,816.3,543.6,807.8,545.9,799.1,547.6,789.2,548.3,780.2,548.3,771.1,547.4,761.1,545.8,752.2,543.5,743.5,540.5,735,536.3,725.9,531.8,718,526.7,710.6,520.3,702.8,611.9,613.8,541.8,546.8,534.3,551.8,526.4,556.3,517.3,560.5,508.9,563.6,500.2,566.1,490.4,568.1,481.4,569.2,471.4,569.6,462.4,569.3,453.4,568.3,443.5,566.5,434.8,564.1,426.3,561,417.2,557,409.2,552.6,400.8,547.1,393.7,541.6,387,535.6,380.1,528.3,374.4,521.3,369.2,513.9,364.2,505.2,360.3,497.1,356.6,487.7,354.1,479.1,352.1,470.3,350.7,460.3,350.2,451.3,350.3,442.3,351.3,432.3,352.8,423.4,355.4,413.7,358.3,405.2,361.8,396.9,366.5,388,371.3,380.4,377.3,372.3,285.4,286,257.5,318.9],[293.9,962.2,332,1000.3,290.2,1064.6,389.1,1140,436.4,1073.7,445.1,1079,453.9,1083.9,463,1088.5,473.1,1093.1,482.5,1096.8,492.1,1100.2,501.8,1103.2,512.5,1106,522.4,1108.1,532.4,1109.8,543.5,1111.3,536.7,1195.1,664.1,1206,669.2,1120,678.3,1120.8,688.4,1121.2,698.5,1121,708.5,1120.4,718.6,1119.3,728.5,1117.6,738.4,1115.4,748.2,1112.8,757.7,1109.6,767.2,1106,776.4,1101.9,814.5,1183.7,926.7,1132.2,890.6,1045.8,923.1,1028.7,641.4,681.4,558.9,747.6,563.6,755.3,567.6,763.4,571.3,772.7,573.9,781.4,575.8,790.2,577,800.1,577.3,809.2,577,818.2,575.7,828.1,573.7,836.9,570.7,846.5,567.3,854.9,563.2,862.9,557.9,871.4,552.5,878.7,546.6,885.4,539.3,892.4,532.3,898,523.9,903.6,516,907.9,507.8,911.6,498.3,914.9,489.6,917.1,480.7,918.7,470.7,919.5,461.6,919.4,451.7,918.5,442.8,916.9,434,914.6,424.6,911.3,416.4,907.5,408.5,903.1,400.2,897.4,393.2,891.7,386,884.8],[967.6,161.1,862.8,96.8,808.2,185.2,799.3,180.2,790.3,175.7,780,171.1,770.6,167.4,760,163.8,750.2,161,740.3,158.6,729.3,156.5,719.2,155,708.1,154,709.1,59,585.9,57.5,581.3,148.6,571.2,148.3,561,148.4,550.9,149.1,539.8,150.5,529.8,152.2,519.8,154.5,509.1,157.6,499.5,160.9,490.1,164.7,479.9,169.4,436,89.8,326.9,149,364,222.5,322.4,255.8,406.7,344.7,400.4,351.2,394.7,358.2,389.1,366.6,384.8,374.5,381.2,382.8,378.1,392.4,376.2,401.2,374.9,411.2,374.6,420.2,375.2,429.3,376.7,439.2,378.9,448,381.9,456.5,386.1,465.7,390.6,473.5,396.4,481.7,402.3,488.5,408.8,494.8,416.7,501.1,424.2,506.1,433.1,510.8,441.5,514.3,450.1,517,459.9,519.1,468.9,520.1,478,520.4,488,519.7,496.9,518.2,506.6,515.7,515.1,512.6,523.3,508.8,532,503.7,539.3,498.4,546.9,491.7,627.1,574,942.9,277.6,917.8,248.9],[760.6,537,648.4,634.5,795.4,783.8,801.2,776.9,806.6,769.7,812.1,761.3,816.7,753.5,821.2,744.5,824.8,736.2,827.9,727.7,830.9,718.1,833,709.3,834.8,699.4,835.9,690.5,836.4,681.4,836.5,671.4,836.1,662.4,835,652.4,833.5,643.5,831.5,634.7,828.7,625,825.7,616.5,821.8,607.2,817.8,599.1,813.4,591.2,808,582.8,802.7,575.4,796.3,567.7,790.2,561,783.7,554.7,776.1,548.1,768.9,542.6],[821.8,467.4,775.9,506.2,784.4,509.4,792.6,513.1,801.5,517.7,809.3,522.3,817.6,527.9,824.7,533.4,831.6,539.3,838.8,546.2,845,552.9,851.3,560.6,856.7,567.9,861.6,575.5,866.5,584.2,870.5,592.3,874.4,601.5,877.4,610,880,618.7,882.3,628.4,883.8,637.3,884.9,647.3,885.4,656.3,885.3,666.4,884.8,675.4,883.7,684.3,881.9,694.2,879.8,703,876.9,712.6,873.8,721,870.3,729.3,865.8,738.3,861.3,746.1,855.7,754.5,850.4,761.7,844.6,768.7,837.7,776,831.2,782.2,823.5,788.7,816.3,794.1,807.9,799.6,862,839,869.5,833.9,876.7,828.4,883.7,822.7,890.4,816.6,896.8,810.3,903.7,803,909.5,796.1,915.1,789,920.3,781.6,925.2,774,929.8,766.2,934.5,757.4,938.3,749.2,941.9,740.9,945,732.4,947.8,723.8,950.4,714.1,952.4,705.3,954,696.4,955.2,687.5,956.1,678.5,956.5,669.5,956.6,659.4,956.2,650.4,955.4,641.4,954.3,632.5,952.8,623.5,950.6,613.7,948.3,605,945.6,596.4,942.5,587.9,939.1,579.5,935.3,571.3,930.7,562.4,926.2,554.6,921.3,547,916.2,539.6,910.7,532.4,904.2,524.7,898.1,518.1,891.7,511.7,885.1,505.6,878.1,499.8,871,494.3,862.7,488.5,855.1,483.7,847.3,479.2,839.3,475,831.1,471.2],[994,355.9,900.3,454.2,906.5,460.7,912.5,467.4,918.4,474.3,924,481.4,929.4,488.6,935.2,496.8,940.2,504.4,944.9,512,949.4,519.9,953.7,527.8,957.7,535.9,962,545,965.5,553.3,968.8,561.7,971.8,570.2,974.6,578.8,977.2,587.4,979.7,597.2,981.7,606,983.4,614.8,984.9,623.7,986.1,632.7,987.1,641.6,987.8,651.6,988.2,660.7,988.4,669.7,988.3,678.7,987.9,687.7,987.1,697.7,986.2,706.7,984.9,715.7,983.5,724.6,981.7,733.4,979.7,742.2,977.2,752,974.7,760.6,971.9,769.2,968.8,777.7,965.5,786.1,962,794.4,957.8,803.5,953.8,811.6,949.5,819.6,945,827.4,940.2,835.1,935.3,842.6,929.5,850.8,924.1,858,918.5,865.1,912.6,872,906.6,878.7,899.7,886,1021.1,985,1027.1,978.2,1032.9,971.3,1038.6,964.3,1044.1,957.2,1049.5,950,1054.8,942.7,1060.5,934.4,1065.4,926.9,1070.2,919.2,1074.8,911.5,1079.3,903.6,1083.6,895.7,1088.2,886.8,1092.2,878.7,1096,870.6,1099.7,862.3,1103.2,854,1106.5,845.6,1109.6,837.2,1112.9,827.7,1115.7,819.1,1118.3,810.5,1120.8,801.8,1123.1,793.1,1125.2,784.3,1127.3,774.5,1129,765.7,1130.5,756.8,1131.9,747.9,1133.1,738.9,1134.1,730,1135,720,1135.6,711,1136.1,702,1136.3,693,1136.4,684,1136.3,674.9,1136.1,665.9,1135.5,655.9,1134.9,646.9,1134,637.9,1133,629,1131.8,620,1130.4,611.1,1128.7,601.3,1127,592.4,1125,583.6,1122.9,574.8,1120.6,566.1,1118.2,557.4,1115.2,547.9,1112.4,539.3,1109.4,530.8,1106.3,522.3,1102.9,513.9,1099.4,505.6,1095.4,496.5,1091.5,488.3,1087.5,480.3,1083.3,472.3,1079,464.3,1074.5,456.5,1069.9,448.8,1064.5,440.3,1059.6,432.8,1054.4,425.4,1049.2,418,1043.8,410.8,1038.2,403.7,1031.9,396,1026,389.1,1020,382.3,1013.9,375.7,1007.7,369.2,1001.3,362.8]];
const logo = () => {
  const corps = [], traits = []; LOGO.forEach((q, k) => { const s = new T.Shape(); for (let i = 0; i < q.length; i += 2) s[i ? 'lineTo' : 'moveTo']((q[i] - 560) * .2, (560 - q[i + 1]) * .2); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: 22, bevelEnabled: false }).translate(0, 0, -11); corps.push([g, k < 3 ? 'bleu' : 'gris']); traits.push(...new T.EdgesGeometry(g, 24).attributes.position.array); });
  return { corps, traits };
};
const PIECES = { appui: [appui, [-.62, .42, .8], 1.02], arbre: [arbre, [-.7, .42, .75], 1.02], logo: [logo, [-.35, .3, 1], 1.0] };

// ---------- vue ----------
const bouton = (t, l, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = l; b.setAttribute('aria-label', l); b.style.cssText = 'width:38px;height:38px;min-height:0;margin:0;padding:0;border-radius:50%;border:1px solid #ffffff66;background:#000000a0;color:#fff;font:600 21px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;box-shadow:none'; b.onclick = e => { e.stopPropagation(); f(); }; return b; };
export async function vue(el, nom) {
  const [fab, dir, marge] = PIECES[nom], { corps, traits } = await fab(), sombre = el.id == 'scene';
  const R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); el.append(R.domElement);
  const s = new T.Scene(), o = new T.Group(), taille = { value: V(1, 1) }; s.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment()).texture; s.environmentIntensity = .75;
  const l = new T.DirectionalLight(0xffffff, 1.7); s.add(o, l, l.target);
  // contour des surfaces courbes, comme les aretes de silhouette d'un logiciel de CAO
  const contour = new T.MeshBasicMaterial({ color: '#14161a', side: T.BackSide }); contour.onBeforeCompile = c => { c.uniforms.taille = taille; c.vertexShader = 'uniform vec2 taille;\n' + c.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 nc = projectionMatrix * modelViewMatrix * vec4(normal, 0.); gl_Position.xy += normalize(nc.xy + 1e-6) * 2.3 / taille * gl_Position.w; gl_Position.z += .0004 * gl_Position.w;'); };
  const M = {}; for (const [g, m] of corps) { const [c, r, k] = MAT[m]; M[m] ||= new T.MeshStandardMaterial({ color: c, roughness: r, metalness: k, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }); o.add(new T.Mesh(g, M[m]), new T.Mesh(g, contour)); }
  const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(traits, 3)); o.add(new T.LineSegments(tg, new T.LineBasicMaterial({ color: '#14161a', transparent: true, opacity: .9 })));
  const B = new T.Box3().setFromObject(o), c = B.getCenter(V()), cam = new T.PerspectiveCamera(20, 1, 1, 9000), C = new OrbitControls(cam, R.domElement), D = V(...dir).normalize();
  C.enableDamping = true; C.dampingFactor = .12; C.enableZoom = false; R.domElement.style.touchAction = 'pan-y'; C.target.copy(c);
  const vise = gestes(C, cam, R.domElement, () => o.children.filter(m => m.isMesh && m.material != contour), c, B.getSize(V()).length() / 2, !sombre);
  let sale = true, visible = true, dist = 1; const maj = () => { sale = true; }; C.addEventListener('change', maj);
  // distance pour que la piece remplisse la vue
  const cadre = () => { const f = Math.tan(cam.fov * Math.PI / 360), x = V().crossVectors(V(0, 1, 0), D).normalize(), y = V().crossVectors(D, x), v = V(); let d = 0; const p = tg.attributes.position; for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).sub(c); const z = v.dot(D); d = Math.max(d, z + Math.abs(v.dot(y)) / f, z + Math.abs(v.dot(x)) / (f * cam.aspect)); } return d * marge * (sombre ? 1.36 : 1.1); };
  const depart = () => { C.enableDamping = false; C.update(); C.enableDamping = true; C.target.copy(c); dist = cadre(); cam.position.copy(c).addScaledVector(D, dist); C.minDistance = dist * .05; C.maxDistance = dist * 1.6; C.update(); maj(); };
  const zoom = f => { C.touche = true; vise(); const q = C.target, d = cam.position.clone().sub(q), n = Math.min(C.maxDistance, Math.max(C.minDistance, d.length() * f)); cam.position.copy(q).addScaledVector(d.normalize(), n); C.update(); maj(); };
  const mesure = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setSize(w, h, false); taille.value.set(w, h).multiplyScalar(R.getPixelRatio()); cam.aspect = w / h; cam.updateProjectionMatrix(); if (!C.touche) depart(); maj(); };
  new ResizeObserver(mesure).observe(el); mesure();
  const cv = R.domElement; cv.addEventListener('pointerdown', () => { C.touche = true; C.enableZoom = true; }); cv.addEventListener('pointerleave', () => { C.enableZoom = false; }); cv.addEventListener('dblclick', () => { C.touche = false; depart(); });
  const z = document.createElement('div'); z.className = 'zoom3d'; z.style.cssText = 'position:absolute;right:12px;bottom:12px;display:flex;gap:8px;z-index:3'; z.append(bouton('+', 'Zoomer', () => zoom(.77)), bouton('\u2212', 'D\u00e9zoomer', () => zoom(1.3)), bouton('\u21ba', 'Vue de d\u00e9part', () => { C.touche = false; depart(); })); if (!sombre) el.append(z);
  new IntersectionObserver(e => { visible = e.at(-1).isIntersecting; }).observe(el);
  const dl = V(); R.setAnimationLoop(() => { if (!visible) return; C.update(); if (!sale) return; sale = false; dl.set(-.45, .85, .55).applyQuaternion(cam.quaternion); l.position.copy(c).addScaledVector(dl, 500); l.target.position.copy(c); R.render(s, cam); });
  sombre ? document.getElementById('accueil').classList.add('trois') : el.classList.add('ok');
  return { R, s, cam, C, o, D, depart };
}
// ---------- depart : la piece se charge quand elle approche de l'ecran, l'image reste si la 3D ne s'ouvre pas ----------
const lance = el => vue(el, el.dataset.piece || 'appui').then(v => { (window.vues ||= {})[el.dataset.piece || 'scene'] = v; }).catch(() => {});
const vu = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { vu.unobserve(x.target); lance(x.target); } }), { rootMargin: '400px' });
document.querySelectorAll('#scene,[data-piece]').forEach(e => vu.observe(e));
if (location.hash == '#3d') { const p = document.querySelector('[data-piece]'), la = () => p && p.scrollIntoView({ block: 'center' }); la(); addEventListener('load', la); }
