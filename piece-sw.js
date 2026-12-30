// Pieces de Lenny Kerfuric en 3D : image ombree avec aretes et couleur du materiau, a tourner avec la souris ou le doigt.
import * as T from './three.module.min.js';
import { OrbitControls } from './OrbitControls.js';
import { gestes } from './gestes.js?v=2';
import { ombre, aretes, silhouettes, regle } from './rendu-sw.js?v=3';
const V = (...a) => new T.Vector3(...a), P2 = 2 * Math.PI;
// couleur et reflet des apparences : aluminium poli, acier poli, plastique
const MAT = { alu: ['#e5eaed', .42], acier: ['#c6c1bc', .59], bleu: ['#1e8cff', .25], gris: ['#657fa5', .25] };

// ---------- geometries ----------
const maille = (p, n) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; };
// surface de revolution autour de X : pts = [[x, r], ...] sur une meme face, donc lisse entre les points
const revolution = (pts, S = 144) => {
  const p = [], n = [], N = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dr = b[1] - a[1], l = Math.hypot(dx, dr) || 1; return [-dr / l, dx / l]; });
  const som = (i, j) => { const a = j / S * P2; p.push(pts[i][0], pts[i][1] * Math.cos(a), pts[i][1] * Math.sin(a)); n.push(N[i][0], N[i][1] * Math.cos(a), N[i][1] * Math.sin(a)); };
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < S; j++) { som(i, j); som(i + 1, j + 1); som(i + 1, j); som(i, j); som(i, j + 1); som(i + 1, j + 1); }
  return maille(p, n);
};
// filetage M12 x 1,75 : le profil suit l'helice, il part du chanfrein et finit dans la gorge
const filetage = (S = 144) => {
  const pas = 1.75, x0 = -45, x1 = -30.6 - Math.sqrt(2.25 - .95 * .95), u = [0, .109, .656, 1.094, 1.641, 1.75], p = [], n = [], L = [];
  const creux = v => { const d = Math.abs(v - pas / 2) < 1e-9 ? pas / 2 : Math.min(v, pas - v); return 6 - .95 * Math.min(1, Math.max(0, (d - .109) / .547)); }, borne = x => Math.min(x1, Math.max(x0, x));
  const r = (x, v) => Math.min(creux(v), 5.07 + x - x0, x > -32.1 ? 6 - Math.sqrt(Math.max(0, 2.25 - (x + 30.6) ** 2)) : 9), pt = (x, q, t) => [x, q * Math.cos(t), q * Math.sin(t)];
  const lignes = []; for (let k = -1; k < 9; k++) for (let i = 0; i < 5; i++) for (let m = 0; m < 3; m++) lignes.push([k * pas, u[i] + (u[i + 1] - u[i]) * m / 3, u[i] + (u[i + 1] - u[i]) * (m + 1) / 3]);
  for (let j = 0; j < S; j++) { const T = [j / S * P2, (j + 1) / S * P2], D = T.map(t => x0 + pas * t / P2);
    for (const [k, v, w] of lignes) { const q = D.map(d => [v, w].map(e => { const x = borne(d + k + e); return [x, r(x, Math.min(pas, Math.max(0, x - d - k)))]; })); if (q[0][1][0] - q[0][0][0] < 1e-6 && q[1][1][0] - q[1][0][0] < 1e-6) continue;
      const N = q.map(([a, b], i) => { const e = b[0] - a[0] > 1e-6 ? (b[1] - a[1]) / (b[0] - a[0]) : 0, s = -e * pas / P2 / a[1], l = Math.hypot(e, 1, s); return [-e / l, (Math.cos(T[i]) + s * Math.sin(T[i])) / l, (Math.sin(T[i]) - s * Math.cos(T[i])) / l]; }), P = q.map((c, i) => c.map(([x, y]) => pt(x, y, T[i])));
      p.push(...P[0][0], ...P[1][1], ...P[0][1], ...P[0][0], ...P[1][0], ...P[1][1]); n.push(...N[0], ...N[1], ...N[0], ...N[0], ...N[1], ...N[1]); }
    for (let k = -1; k < 9; k++) for (const v of u.slice(1, 5)) { const c = D.map(d => d + k * pas + v); if (c[0] > x0 && c[1] < x1) c.forEach((x, i) => L.push(...pt(x, r(x, v), T[i]))); } }
  return [maille(p, n), L];
};
// Appui d'amortisseur d'apres le plan : M12, gorge R1,5, D24,6, conge R1,6, D48,5, conge R0,8, six pans de 50,8 sur D56 a 10 degres, conge R1,6, D38 et dome R19
const appui = () => {
  const G = [], L = [], cercle = (x, r) => { const l = []; for (let j = 0; j < 180; j++) for (const k of [j, j + 1]) l.push(x, r * Math.cos(k / 180 * P2), r * Math.sin(k / 180 * P2)); L.push(...l); };
  const face = (...pts) => { G.push(revolution(pts)); cercle(...pts[pts.length - 1]); }, PI = Math.PI, dix = PI / 18, tg = Math.tan(dix);
  const arc = (x0, r0, R, a0, a1, k = 12) => Array.from({ length: k + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / k; return [x0 + R * Math.cos(a), r0 + R * Math.sin(a)]; });
  face([-45, 0], [-45, 5.07]); { const [g, l] = filetage(); G.push(g); L.push(...l); } face(...arc(-30.6, 6, 1.5, -PI + Math.asin(.95 / 1.5), 0, 20)); face([-29.1, 6], [-29.1, 11.7]); face([-29.1, 11.7], [-28.1, 12.3]);
  face([-28.1, 12.3], [11.3, 12.3]); face(...arc(11.3, 13.9, 1.6, -PI / 2, 0)); face([12.9, 13.9], [12.9, 24.25]); face([12.9, 24.25], [13.23, 24.25]); face(...arc(13.23, 25.05, .8, -PI / 2, -dix));
  { const A = 25.4, R = 28, c0 = Math.acos(A / R), r1 = 24.911, r2 = 20.322, xa = r => 14.018 + (r - r1) * tg, xb = r => 22.114 - (r - r2) * tg, K = 24, p = [], n = [], c = Math.cos(dix), q = Math.sin(dix);
    const pt = (x, r, t) => [x, r * Math.cos(t), r * Math.sin(t)], quad = (a, b, c, d, na, nb) => { p.push(...a, ...c, ...b, ...a, ...d, ...c); n.push(...na, ...nb, ...na, ...na, ...nb, ...nb); };
    for (let k = 0; k < 6; k++) {
      const m = k * PI / 3, ang = []; for (let i = 0; i <= K; i++) ang.push(m - c0 + 2 * c0 * i / K); for (let i = 1; i <= 6; i++) ang.push(m + c0 + (PI / 3 - 2 * c0) * i / 6);
      const ray = t => { const d = Math.abs(t - m); return d <= c0 + 1e-9 ? A / Math.cos(d) : R; };
      for (let i = 0; i < ang.length - 1; i++) {
        const t = ang[i], u = ang[i + 1], r = ray(t), s = ray(u), nr = a => pt(0, 1, i < K ? m : a), nc = (a, x) => pt(x * c, q, a);
        quad(pt(xa(r), r, t), pt(xb(r), r, t), pt(xb(s), s, u), pt(xa(s), s, u), nr(t), nr(u)); quad(pt(xa(r1), r1, t), pt(xa(r), r, t), pt(xa(s), s, u), pt(xa(r1), r1, u), nc(t, -1), nc(u, -1)); quad(pt(xb(r), r, t), pt(xb(r2), r2, t), pt(xb(r2), r2, u), pt(xb(s), s, u), nc(t, 1), nc(u, 1));
        L.push(...pt(xa(r), r, t), ...pt(xa(s), s, u), ...pt(xb(r), r, t), ...pt(xb(s), s, u)); if (i == 0 || i == K) L.push(...pt(xa(r), r, t), ...pt(xb(r), r, t));
      }
    }
    G.push(maille(p, n)); cercle(xb(r2), r2); }
  face(...arc(23.69, 20.6, 1.6, dix - PI, -PI / 2)); face([23.69, 19], [25.65, 19]); G.push(revolution(arc(25.65, 0, 19, PI / 2, 0, 48)));
  return { corps: G.map(g => [g, 'alu']), traits: L };
};
// normales lisses sauf aux aretes vives, a partir d'un maillage indexe
const vif = (pos, idx, deg) => {
  const co = Math.cos(deg * Math.PI / 180), F = [], aut = Array.from({ length: pos.length / 3 }, () => []), a = V(), b = V(), c = V();
  for (let f = 0; f < idx.length; f += 3) { a.fromArray(pos, idx[f] * 3); b.fromArray(pos, idx[f + 1] * 3).sub(a); c.fromArray(pos, idx[f + 2] * 3).sub(a); const n = b.clone().cross(c); F.push([n.clone().normalize(), n]); for (let k = 0; k < 3; k++) aut[idx[f + k]].push(f / 3); }
  const p = [], n = []; for (let f = 0; f < idx.length; f += 3) for (let k = 0; k < 3; k++) { const v = idx[f + k], s = V(); for (const g of aut[v]) if (F[g][0].dot(F[f / 3][0]) > co) s.add(F[g][1]); s.normalize(); p.push(pos[3 * v], pos[3 * v + 1], pos[3 * v + 2]); n.push(s.x, s.y, s.z); }
  return maille(p, n);
};
// Arbre a bride d'apres le plan : longueur 315, D78 avec chanfrein 2 x 45, bride D155 x 35 avec chanfreins 1 x 45, cone a 45 degres jusqu'a 60, alesage D105 x 27, 6 trous de M16 (percage D14) sur D125
const arbre = () => {
  const X0 = -157.5, RP = 62.5, RT = 7, K = 24, C = Math.SQRT1_2, p = [], n = [], L = [];
  const fm = Math.asin(RT / RP), f1 = Math.acos((64 * 64 + RP * RP - RT * RT) / (128 * RP)); // demi-angle d'un trou, angle ou il coupe le bord du cone
  const demi = [...Array.from({ length: K + 1 }, (_, i) => fm * Math.sin(i / K * Math.PI / 2)), f1].sort((a, b) => a - b), trou = [...demi.slice(1).reverse().map(a => -a), ...demi];
  // memes angles pour toutes les faces, donc aucune fente entre elles : A = [angle, angle depuis l'axe du trou ou null]
  const A = []; for (let h = 0; h < 6; h++) { const c = Math.PI / 6 + h * Math.PI / 3; for (const f of trou) A.push([c + f, f]); for (let i = 1; i < 20; i++) A.push([c + fm + (Math.PI / 3 - 2 * fm) * i / 20, null]); } A.push([A[0][0] + P2, A[0][1]]);
  const bord = (f, s) => RP * Math.cos(f) + s * Math.sqrt(Math.max(0, RT * RT - (RP * Math.sin(f)) ** 2)); // rayon des deux bords du trou
  const pt = (x, r, a) => [x + X0, r * Math.cos(a), r * Math.sin(a)], dir = (x, r, a) => [x, r * Math.cos(a), r * Math.sin(a)], u = V(), v = V();
  const tri = (a, b, c, na, nb, nc) => { u.fromArray(b).sub(v.fromArray(a)); const w = V(...c).sub(v).cross(u).negate(); if (w.length() < 1e-7) return; const ok = w.dot(V(...na)) > 0; p.push(...a, ...(ok ? b : c), ...(ok ? c : b)); n.push(...na, ...(ok ? nb : nc), ...(ok ? nc : nb)); };
  const carre = (a, b, c, d, na, nb) => { tri(a, b, c, na, na, nb); tri(a, c, d, na, nb, nb); }; // a et b sur un rayon, c et d sur le suivant
  const tour = f => { for (let j = 0; j < A.length - 1; j++) f(A[j], A[j + 1]); }, vide = (a, b) => a[1] !== null && b[1] !== null && Math.max(Math.abs(a[1]), Math.abs(b[1])) <= fm + 1e-9;
  // face de revolution entre deux cercles ; perce : les trous la traversent
  const face = (x0, r0, x1, r1, nx, nr, perce) => tour((a, b) => {
    const x = r => r1 == r0 ? x1 : x0 + (x1 - x0) * (r - r0) / (r1 - r0), q = (r, s, r2, s2) => carre(pt(x(r), r, a[0]), pt(x(s), s, a[0]), pt(x(s2), s2, b[0]), pt(x(r2), r2, b[0]), dir(nx, nr, a[0]), dir(nx, nr, b[0]));
    if (r0 == r1) return carre(pt(x0, r0, a[0]), pt(x1, r1, a[0]), pt(x1, r1, b[0]), pt(x0, r0, b[0]), dir(nx, nr, a[0]), dir(nx, nr, b[0]));
    if (!perce || !vide(a, b)) return q(r0, r1, r0, r1); const g = r => Math.min(r1, Math.max(r0, r));
    q(r0, g(bord(a[1], -1)), r0, g(bord(b[1], -1))); q(g(bord(a[1], 1)), r1, g(bord(b[1], 1)), r1);
  });
  const cercle = (x, r) => tour((a, b) => { if (r == 64 && vide(a, b) && Math.max(Math.abs(a[1]), Math.abs(b[1])) <= f1 + 1e-9) return; L.push(...pt(x, r, a[0]), ...pt(x, r, b[0])); });
  face(315, 0, 315, 37, 1, 0); face(315, 37, 313, 39, C, C); face(60, 39, 313, 39, 0, 1); face(60, 39, 35, 64, C, C, true); face(35, 64, 35, 76.5, 1, 0, true); face(35, 76.5, 34, 77.5, C, C);
  face(1, 77.5, 34, 77.5, 0, 1); face(0, 76.5, 1, 77.5, -C, C); face(0, 52.5, 0, 76.5, -1, 0, true); face(0, 52.5, 27, 52.5, 0, -1); face(27, 0, 27, 52.5, -1, 0);
  for (const [x, r] of [[315, 37], [313, 39], [60, 39], [35, 64], [35, 76.5], [34, 77.5], [1, 77.5], [0, 76.5], [0, 52.5], [27, 52.5]]) cercle(x, r);
  for (let h = 0; h < 6; h++) { // paroi des trous : elle s'arrete sur la face de la bride ou sur le cone
    const c = Math.PI / 6 + h * Math.PI / 3, cy = RP * Math.cos(c), cz = RP * Math.sin(c), T = [...trou.map(f => [f, 1]), ...trou.slice(0, -1).reverse().map(f => [f, -1])].map(([f, s]) => { const r = bord(f, s), [, y, z] = pt(0, r, c + f), haut = r >= 64 ? 35 : 99 - r; return [[X0, y, z], [haut + X0, y, z], [0, (cy - y) / RT, (cz - z) / RT]]; });
    for (let i = 0; i < T.length - 1; i++) { const [a, b, na] = T[i], [d, e, nb] = T[i + 1]; carre(a, b, e, d, na, nb); L.push(...a, ...d, ...b, ...e); }
  }
  return { corps: [[maille(p, n), 'acier']], traits: L };
};
// contour du logo : [x, y] fin d'une ligne, [x, y, i, j] fin d'un arc qui passe par i, j
const LOGO = [[[190.5,274.7],[116.6,381.3],[186.3,431.9],[154.2,542.5,162.8,489.8],[68.7,542.5],[62.5,675.5],[150,675.5],[178.5,793.8,156.3,736.6],[107.1,832.6],[170.3,951],[237.4,912.2],[264.8,944.7],[363.4,854.4],[520.3,702.8,515.1,854.4],[611.9,613.8],[541.8,546.8],[377.3,372.3,380.1,528.3],[285.4,286],[257.5,318.9],[190.5,274.7]],[[293.9,962.2],[332,1000.3],[290.2,1064.6],[389.1,1140],[436.4,1073.7],[543.5,1111.3,492.1,1100.2],[536.7,1195.1],[664.1,1206],[669.2,1120],[776.4,1101.9,728.5,1117.6],[814.5,1183.7],[926.7,1132.2],[890.6,1045.8],[923.1,1028.7],[641.4,681.4],[558.9,747.6],[386,884.8,532.3,898],[293.9,962.2]],[[967.6,161.1],[862.8,96.8],[808.2,185.2],[708.1,154,760,163.8],[709.1,59],[585.9,57.5],[581.3,148.6],[479.9,169.4,529.8,152.2],[436,89.8],[326.9,149],[364,222.5],[322.4,255.8],[406.7,344.7],[546.9,491.7,402.3,488.5],[627.1,574],[942.9,277.6],[917.8,248.9],[967.6,161.1]],[[760.6,537],[648.4,634.5],[795.4,783.8],[760.6,537,835,652.4]],[[821.8,467.4],[775.9,506.2],[807.9,799.6,884.9,647.3],[862,839],[821.8,467.4,955.4,641.4]],[[994,355.9],[900.3,454.2],[899.7,886,988.4,669.7],[1021.1,985],[994,355.9,1136.1,665.9]]];
const soude = g => { const q = g.attributes.position, m = new Map(), pos = [], idx = []; for (let i = 0; i < q.count; i++) { const c = [q.getX(i), q.getY(i), q.getZ(i)], k = c.map(x => Math.round(x * 100)).join(); if (!m.has(k)) { m.set(k, pos.length / 3); pos.push(...c); } idx.push(m.get(k)); } return [pos, idx]; };
const logo = () => {
  const corps = [], traits = []; LOGO.forEach((q, k) => { const s = new T.Shape(), p = (x, y) => [(x - 560) * .2, (560 - y) * .2]; let d = p(...q[0]); s.moveTo(...d); q.slice(1).forEach(([x, y, i, j]) => { const f = p(x, y); if (i === undefined) s.lineTo(...f); else { const m = p(i, j), [ax, ay, bx, by] = [m[0] - d[0], m[1] - d[1], f[0] - d[0], f[1] - d[1]], k = 2 * (ax * by - ay * bx), A = ax * ax + ay * ay, B = bx * bx + by * by, cx = d[0] + (by * A - ay * B) / k, cy = d[1] + (ax * B - bx * A) / k, r = Math.hypot(d[0] - cx, d[1] - cy), u = Math.atan2(d[1] - cy, d[0] - cx); let v = Math.atan2(f[1] - cy, f[0] - cx) - u; if (k > 0 && v < 0) v += 2 * Math.PI; if (k < 0 && v > 0) v -= 2 * Math.PI; const n = Math.ceil(Math.abs(v) / .05); for (let t = 1; t < n; t++) s.lineTo(cx + r * Math.cos(u + v * t / n), cy + r * Math.sin(u + v * t / n)); s.lineTo(...f); } d = f; }); const g = new T.ExtrudeGeometry(s, { depth: 22, bevelEnabled: false }).translate(0, 0, -11).rotateX(-Math.PI / 2); corps.push([vif(...soude(g), 24), k < 3 ? 'bleu' : 'gris']); traits.push(...new T.EdgesGeometry(g, 24).attributes.position.array); });
  return { corps, traits };
};
// direction de vue : isometrique pour l'appui et l'arbre, plus de dessus pour le logo
const PIECES = { appui: [appui, [-1, 1, 1], 1.02], arbre: [arbre, [-1, 1, 1], 1.02], logo: [logo, [-.42, 1.5, 1], 1.12] };

// ---------- vue ----------
const bouton = (t, l, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.title = l; b.setAttribute('aria-label', l); b.style.cssText = 'width:38px;height:38px;min-height:0;margin:0;padding:0;border-radius:50%;border:1px solid #ffffff66;background:#000000a0;color:#fff;font:600 21px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;box-shadow:none'; b.onclick = e => { e.stopPropagation(); f(); }; return b; };
export async function vue(el, nom) {
  const [fab, dir, marge] = PIECES[nom], { corps, traits } = await fab(), sombre = el.id == 'scene';
  const R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); el.append(R.domElement);
  const s = new T.Scene(), o = new T.Group(), M = {}, faces = []; s.add(o);
  for (const [g, m] of corps) { M[m] ||= ombre(new T.MeshPhongMaterial({ color: MAT[m][0], side: T.DoubleSide }), MAT[m][1]); const k = new T.Mesh(g, M[m]); faces.push(k); o.add(k); const c = silhouettes(g); if (c) o.add(c()); }
  o.add(aretes(traits)());
  const B = new T.Box3(); for (const f of faces) B.expandByObject(f); const c = B.getCenter(V()), rayon = B.getSize(V()).length() / 2, loin = rayon * 8;
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, -loin * 2, loin * 4), C = new OrbitControls(cam, R.domElement), D = V(...dir).normalize();
  C.enableDamping = true; C.dampingFactor = .12; C.enableZoom = false; R.domElement.style.touchAction = 'pan-y'; C.target.copy(c); C.minZoom = .6; C.maxZoom = 25;
  const vise = gestes(C, cam, R.domElement, () => faces, c, rayon, !sombre);
  let sale = true, visible = true; const maj = () => { sale = true; }; C.addEventListener('change', maj);
  // demi-largeur et demi-hauteur de la piece vue dans la direction de depart
  const X = V().crossVectors(V(0, 1, 0), D).normalize(), Y = V().crossVectors(D, X); let hx = 0, hy = 0; { const v = V(); for (const f of faces) { const p = f.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).sub(c); hx = Math.max(hx, Math.abs(v.dot(X))); hy = Math.max(hy, Math.abs(v.dot(Y))); } } }
  const depart = () => { C.enableDamping = false; C.update(); C.enableDamping = true; C.target.copy(c); cam.position.copy(c).addScaledVector(D, loin); cam.zoom = 1; cam.updateProjectionMatrix(); C.update(); maj(); };
  const zoom = f => { C.touche = true; vise(); cam.zoom = Math.min(C.maxZoom, Math.max(C.minZoom, cam.zoom * f)); cam.updateProjectionMatrix(); C.update(); maj(); };
  const mesure = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; R.setSize(w, h, false); const k = Math.max(hx / w, hy / h) * marge * (sombre ? 1.24 : 1.12); cam.right = w * k; cam.left = -cam.right; cam.top = h * k; cam.bottom = -cam.top; cam.updateProjectionMatrix(); if (!C.touche) depart(); maj(); };
  new ResizeObserver(mesure).observe(el); mesure();
  const cv = R.domElement; cv.addEventListener('pointerdown', () => { C.touche = true; C.enableZoom = true; }); cv.addEventListener('pointerleave', () => { C.enableZoom = false; }); cv.addEventListener('dblclick', () => { C.touche = false; depart(); });
  const z = document.createElement('div'); z.className = 'zoom3d'; z.style.cssText = 'position:absolute;right:12px;bottom:12px;display:flex;gap:8px;z-index:3'; z.append(bouton('+', 'Zoomer', () => zoom(1.3)), bouton('\u2212', 'D\u00e9zoomer', () => zoom(.77)), bouton('\u21ba', 'Vue de d\u00e9part', () => { C.touche = false; depart(); })); if (!sombre) el.append(z);
  new IntersectionObserver(e => { visible = e.at(-1).isIntersecting; if (visible) maj(); }).observe(el);
  R.setAnimationLoop(() => { if (!visible) return; C.update(); if (!sale) return; sale = false; regle(R, el.clientWidth, el.clientHeight); R.render(s, cam); });
  sombre ? document.getElementById('accueil').classList.add('trois') : el.classList.add('ok');
  return { R, s, cam, C, o, D, faces, depart };
}
// ---------- depart : la piece se charge quand elle approche de l'ecran, l'image reste si la 3D ne s'ouvre pas ----------
const lance = el => vue(el, el.dataset.piece || 'appui').then(v => { (window.vues ||= {})[el.dataset.piece || 'scene'] = v; }).catch(() => {});
const vu = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { vu.unobserve(x.target); lance(x.target); } }), { rootMargin: '400px' });
document.querySelectorAll('#scene,[data-piece]').forEach(e => vu.observe(e));
if (location.hash == '#3d') { const p = document.querySelector('[data-piece]'), la = () => p && p.scrollIntoView({ block: 'center' }); la(); addEventListener('load', la); }
