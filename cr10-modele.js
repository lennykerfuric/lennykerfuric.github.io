// Modele 3D de la Creality CR-10 du projet U34 de Lenny Kerfuric.
// Contient des pieces de https://github.com/Creality3DPrinting/CR-10, converties, simplifiees et modifiees en decembre 2026.
// Licence GPL-3.0 : voir cr10-gpl-3.0.txt
// Imprimante du projet U34. Repere en mm : X vers la droite, Y vers l'arriere, Z vers le haut, Z=0 = dessus du cadre.
// « Creality » = piece de la CAO officielle (GPL-3.0) ; « Word » = piece refaite d'apres les images du dossier, cotes approchees.
import * as T from './three.module.min.js';
const L = 414, PR = 488, YP = 288, V = (...a) => new T.Vector3(...a);
// Avant : le gris par defaut de SolidWorks partout, sans materiau. Apres : couleur, rugosite et metal de chaque materiau.
const GRIS = '#cad1ee', CREUX = '#53555f'; // gris par defaut de SolidWorks
// version amelioree : couleur, reflet et nom du materiau (apparences de SolidWorks)
const TEINTES = {
  alu: ['#3c3c3c', .3, 'aluminium anodisé noir'], plateau: ['#d6d9da', .42, 'aluminium'], culasse: ['#aab2c4', .42, 'aluminium moulé'],
  plaque: ['#f72121', .3, 'acier peint en rouge'], avant: ['#3d4040', .35, 'acier peint en noir'], dessus: ['#363939', .35, 'acier peint en noir'], moteur: ['#232527', .35, 'acier peint en noir'],
  boitier: ['#a5a4a1', .5, 'acier'], face: ['#a5a4a1', .5, 'acier'], support: ['#c6c1bc', .59, 'acier'], acier: ['#cccecc', .59, 'acier'], laiton: ['#d3aa21', .59, 'laiton'],
  noir: ['#26262a', .2, 'ABS noir'], extru: ['#232528', .2, 'ABS noir'], brun: ['#212226', .2, 'ABS noir'], blanc: ['#ee2222', .2, 'ABS rouge'], prise: ['#f4f4f0', .2, 'ABS blanc'], bleu: ['#1a4fe0', .2, 'ABS bleu'],
  galet: ['#1f2022', .1, 'POM noir'], pied: ['#ee2222', 0, 'caoutchouc'], courroie: ['#303133', 0, 'caoutchouc'],
  ecran: ['#1a1670', .75, 'verre'], trou: ['#0b0b0c', 0, '']
};
// Eclate facon SolidWorks : etapes droites, dans l'axe de montage. Le cadre et les montants restent fixes.
const SN = Math.sin(Math.atan2(56, 68)), CS = Math.cos(Math.atan2(56, 68)), nrm = d => [0, -SN * d, CS * d];
const NUL = [0, 0, 0];
const ETAPES = {
  'Tôle avant': [[0, -100, 0]], 'Tôle arrière': [[0, 100, 0]], 'Vis de la tôle avant': [[0, -150, 0]], 'Vis de la tôle arrière': [[0, 150, 0]],
  'Écrous des pieds': [[0, 0, -25]], 'Plaques sous les angles': [[0, 0, -55]], 'Vis des plaques d\'angle': [[0, 0, -92]], 'Pieds': [[0, 0, -115]], 'Vis des pieds': [[0, 0, -165]],
  'Vis des galets': [[0, 0, 22]], 'Galets du plateau': [[0, 0, 50]], 'Entretoises des galets': [[0, 0, 75]], 'Écrous du plateau': [[0, 0, 80]], 'Chariot du plateau': [[0, 0, 105]], 'Écrous des galets': [[0, 0, 125]], 'Plateau chauffant': [[0, 0, 165]], 'Vis du plateau': [[0, 0, 235]],
  'Moteur du plateau (axe Y)': [[0, 0, -100]], 'Courroie du plateau': [[0, 0, 20]],
  'Traverse du haut': [[0, 0, 110]], 'Équerres du haut': [[0, 0, 50]], 'Équerre en T gauche': [[-80, 0, 0]], 'Équerre en T droite': [[80, 0, 0]],
  'Moteur Z gauche': [[0, 100, 0]], 'Moteur Z droite': [[0, 100, 0]], 'Accouplement Z gauche': [[0, 100, 0], [0, 0, 30]], 'Accouplement Z droite': [[0, 100, 0], [0, 0, 30]],
  'Vis trapézoïdale Z gauche': [[0, 100, 0], [0, 0, 75]], 'Vis trapézoïdale Z droite': [[0, 100, 0], [0, 0, 75]], 'Palier haut gauche': [[0, 100, 0], [0, 0, 135]], 'Palier haut droite': [[0, 100, 0], [0, 0, 135]],
  'Galets côté gauche': [[0, -45, 0]], 'Galets côté droit': [[0, -45, 0]], 'Plaque du moteur X': [[0, -95, 0]], 'Plaque de guidage droite': [[0, -95, 0]], 'Capot du moteur X': [[0, -100, 0], [-170, 0, 0]], 'Fin de course X': [[0, -45, 0], [-170, 0, 0]], 'Poulie du moteur X': [[0, -10, 0], [-170, 0, 0]], 'Moteur X': [[0, 60, 0], [-170, 0, 0]], 'Vis du moteur X et du capot': [[0, 125, 0], [-170, 0, 0]], 'Contre-plaque droite': [[0, 45, 0]],
  'Équerre de l\'extrudeur': [[0, 170, 0]], 'Moteur de l\'extrudeur': [[0, 170, 0], [0, 0, -60]], 'Extrudeur': [[0, 170, 0], [0, 0, 50]],
  'Profilé de l\'axe X': [[0, -150, 0]], 'Galets de la tête': [[0, -195, 0]], 'Chariot de la tête': [[0, -240, 0]], 'Bloc à côté de la tête': [[0, -285, 0]], 'Buse et corps de chauffe': [[0, -285, 0]], 'Patte du ventilateur': [[0, -330, 0]], 'Ventilateur': [[0, -375, 0]],
  'Dessus du boîtier': [[0, 0, 130]], 'Carte mère avec Wi-Fi': [[0, 0, 65]], 'Petit écran': [nrm(60)], 'Molette': [nrm(60)], 'Grand écran tactile': [nrm(60)],
  // support : il sort du profile, la vis de la rotule sort sur le cote, puis tout monte dans l'axe
  'Vis longues du bras': [[0, -180, 0], NUL, NUL], 'Bras mécano-soudé': [[0, -100, 0], NUL, NUL], 'Écrous du bras': [[0, 45, 0], NUL, NUL],
  'Vis de la rotule': [[0, -100, 0], [35, 0, 0], NUL], 'Écrou de la rotule': [[0, -100, 0], [-35, 0, 0], NUL],
  'Socle de la rotule': [[0, -100, 0], NUL, [0, 0, 25]], 'Bague de serrage': [[0, -100, 0], NUL, [0, 0, 48]]
};
export function construire(meta, bin, carteUrl) {
  const mats = {}; for (const k in TEINTES) { const t = TEINTES[k]; mats[k] = new T.MeshPhongMaterial({ color: t[0], side: T.DoubleSide }); mats[k].userData.nom = t[2]; }
  mats.champ = new T.MeshBasicMaterial({ color: '#ff3b45', transparent: true, opacity: .2, side: T.DoubleSide, depthWrite: false });
  // --- geometries officielles
  const geos = meta.g.map(o => { if (!o) return null; const q = new Uint16Array(bin, o.p, o.v * 4), p = new Float32Array(o.v * 3); for (let i = 0; i < o.v; i++) for (let j = 0; j < 3; j++) p[3 * i + j] = q[4 * i + j] / 65535 * o.s[j] + o.a[j]; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bin, o.n, o.v * 4), 4, true)); g.setIndex(new T.BufferAttribute(new (o.w == 2 ? Uint16Array : Uint32Array)(bin, o.x, o.k), 1)); g.computeBoundingBox(); return g; });
  { const a = geos[8].boundingBox.getCenter(V()), g = new T.LatheGeometry([[6.8, .4], [6.8, -.4], [8, -.5], [8, -5], [10, -5.1], [12, -3.1], [12, 3.1], [10, 5.1], [8, 5], [8, .5], [6.8, .4]].map(q => new T.Vector2(...q)), 64).toNonIndexed(); // aretes vives entre les faces
    const p = g.attributes.position, n = new Float32Array(p.count * 3), A = V(), B = V(), C = V(); for (let i = 0; i < p.count; i += 3) { A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C).normalize(); const r = Math.hypot(B.x, B.z), u = Math.sign(B.x * A.x + B.z * A.z) || 1; for (let j = 0; j < 3; j++) { A.fromBufferAttribute(p, i + j); const h = Math.hypot(A.x, A.z) || 1; n.set([A.x / h * r * u, B.y, A.z / h * r * u], (i + j) * 3); } }
    g.setAttribute('normal', new T.BufferAttribute(n, 3)); g.setIndex([...Array(p.count).keys()]); g.translate(a.x, a.y, a.z); g.computeBoundingBox(); geos[8] = g; }
  const N = new T.Matrix4().set(0, 0, 1, -391, -1, 0, 0, 286, 0, -1, 0, -26, 0, 0, 0, 1);
  const inst = meta.i.map((o, k) => { if (!o) return null; const r = o.r, t = o.t, m = N.clone().multiply(new T.Matrix4().set(r[0], r[1], r[2], t[0], r[3], r[4], r[5], t[1], r[6], r[7], r[8], t[2], 0, 0, 0, 1)), g = geos[o.g], b = g.boundingBox.clone().applyMatrix4(m); return { k, m, g, b, c: b.getCenter(V()), n: o.n, s: o.s, tri: g.index.count / 3 }; });
  const utilises = new Set();
  const racine = new T.Group(), pieces = []; let P;
  const piece = (nom, src, ex, mode = '') => { P = new T.Group(); const et = (ETAPES[nom] || []).map(e => V(...e)); P.userData = { nom, src, et, ex: et.reduce((a, b) => a.add(b), V()), mode }; racine.add(P); pieces.push(P); return P; };
  const pose = (geo, mat, m) => { const e = new T.Mesh(geo, mats[mat]); if (m) { e.matrixAutoUpdate = false; e.matrix.copy(m); } P.add(e); return e; };
  const MIR = new T.Matrix4().makeScale(-1, 1, 1).setPosition(L, 0, 0);
  const off = (i, mat, d = [0, 0, 0], miroir) => { utilises.add(i.k); const m = new T.Matrix4().makeTranslation(...d).multiply(i.m); return pose(i.g, mat, miroir ? MIR.clone().multiply(m) : m); };
  // etire une piece officielle dans une boite donnee (longueur de profile), avec rotation eventuelle
  const cale = (k, mat, a, b, rot) => { const i = inst[k]; utilises.add(k); const m = (rot || new T.Matrix4()).clone().multiply(i.m), q = i.g.boundingBox.clone().applyMatrix4(m), s = q.getSize(V()); const S = new T.Matrix4().makeTranslation(...a).multiply(new T.Matrix4().makeScale((b[0] - a[0]) / s.x, (b[1] - a[1]) / s.y, (b[2] - a[2]) / s.z)).multiply(new T.Matrix4().makeTranslation(-q.min.x, -q.min.y, -q.min.z)); return pose(i.g, mat, S.multiply(m)); };
  // --- formes simples
  // plaque claire aux deux bouts d'un moteur, coins coupes, comme sur les images de Lenny
  const flasque = (c, a, b, axe = 'z') => { const r = 21.6, k = 3.7, s = new T.Shape([[-r + k, -r], [r - k, -r], [r, -r + k], [r, r - k], [r - k, r], [-r + k, r], [-r, r - k], [-r, -r + k]].map(q => new T.Vector2(...q))), m = axe == 'z' ? new T.Matrix4().makeTranslation(c[0], c[1], a) : new T.Matrix4().makeTranslation(c[0], b, c[1]).multiply(new T.Matrix4().makeRotationX(Math.PI / 2)); return plat('culasse', s, b - a, m); };
  const boite = (mat, a, b) => { const e = pose(new T.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]), mat); e.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return e; };
  const cyl = (mat, r, h, x, y, z, axe = 'z', n = 28, r2 = r) => { const g = new T.CylinderGeometry(r2, r, h, n); if (axe == 'z') g.rotateX(Math.PI / 2); if (axe == 'x') g.rotateZ(-Math.PI / 2); const e = pose(g, mat); e.position.set(x, y, z); return e; };
  const vis = (x, y, z, axe = 'z', r = 4.2, h = 3) => { cyl('acier', r, h, x, y, z, axe, 20); };
  const forme = pts => { const s = new T.Shape(); pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); return s; };
  const plat = (mat, s, ep, m, bis = 0) => pose(new T.ExtrudeGeometry(s, { depth: ep, bevelEnabled: bis > 0, bevelSize: bis, bevelThickness: bis, bevelSegments: 2, curveSegments: 20 }), mat, m);
  const mXZ = y => new T.Matrix4().set(1, 0, 0, 0, 0, 0, -1, y, 0, 1, 0, 0, 0, 0, 0, 1); // dessin en X,Z, epaisseur vers -Y
  const mYZ = x => new T.Matrix4().set(0, 0, 1, x, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1); // dessin en Y,Z, epaisseur vers +X
  const trou = (s, x, y, r) => { const h = new T.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(h); };
  const bague = (mat, r, ri, z0, z1, x, y, n = 28) => { const s = new T.Shape(); if (n < 12) { for (let i = 0; i < n; i++) s[i ? 'lineTo' : 'moveTo'](r * Math.cos(i * 2 * Math.PI / n), r * Math.sin(i * 2 * Math.PI / n)); } else s.absarc(0, 0, r, 0, Math.PI * 2); trou(s, 0, 0, ri); return plat(mat, s, z1 - z0, new T.Matrix4().makeTranslation(x, y, z0)); };
  // repere local : origine (x, y, z), axe Z local dirige vers « axe »
  const AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], '-x': [-1, 0, 0], '-y': [0, -1, 0], '-z': [0, 0, -1] };
  const vers3 = (axe, x, y, z) => new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 0, 1), V(...AX[axe]))).setPosition(x, y, z);
  const disque = r => { const s = new T.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); return s; };
  const hexa = (C, r, s = new C()) => { for (let i = 0; i < 6; i++) s[i ? 'lineTo' : 'moveTo'](r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3)); s.closePath(); return s; };
  const tourne = (mat, pts, m, n = 40) => pose(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), n).rotateX(Math.PI / 2), mat, m);
  const filetage = (r, z0, z1, m, pas = .9, mat = 'acier') => { const p = [[0, z0], [r * .8, z0]], n = Math.max(1, Math.round((z1 - z0) / pas)), h = (z1 - z0) / n; for (let i = 0; i < n; i++) p.push([r, z0 + (i + .5) * h], [r * .84, z0 + (i + 1) * h]); p.push([0, z1]); const g = new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 16).rotateX(Math.PI / 2).toNonIndexed(); g.computeVertexNormals(); const e = pose(g, mat, m); e.userData.sansTrait = true; return e; };
  // vis a tete cylindrique six pans creux : m = dessous de la tete, tige vers +Z local
  const chc = (m, d, l) => { const rt = d * .9, h = d, a = disque(rt); a.holes.push(hexa(T.Path, d * .48)); plat('acier', a, h * .6, m.clone().multiply(new T.Matrix4().makeTranslation(0, 0, -h))); plat('acier', disque(rt), h * .4, m.clone().multiply(new T.Matrix4().makeTranslation(0, 0, -h * .4))); filetage(d / 2, 0, l, m, Math.max(.8, d * .22)); };
  // boite avec un vrai trou filete dessous, en (x, y)
  const boiteTaraudee = (mat, a, b, x, y, r, prof) => { const e = boite(mat, a, b), g = e.geometry; g.setIndex([...g.index.array].slice(0, 30)); g.clearGroups(); const s = forme([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]]); trou(s, x, y, r); pose(new T.ShapeGeometry(s, 20).translate(0, 0, a[2]), mat);
    const p = [], n = Math.round(prof / 1.3), h = prof / n; for (let i = 0; i < n; i++) p.push([r, a[2] + i * h], [r * .86, a[2] + (i + .5) * h]); p.push([r, a[2] + prof], [0, a[2] + prof]); const l = new T.LatheGeometry(p.map(q => new T.Vector2(...q)), 20).rotateX(Math.PI / 2).toNonIndexed(); l.computeVertexNormals(); const t = pose(l, 'acier', new T.Matrix4().makeTranslation(x, y, 0)); t.userData.sansTrait = true; };
  const ecrou = (m, d, h) => { const a = hexa(T.Shape, d * .98), t = new T.Path(); t.absarc(0, 0, d * .5, 0, Math.PI * 2, true); a.holes.push(t); plat('acier', a, h, m); };
  const petit = i => i.n === '' && i.tri < 220; // billes de roulement, cachees dans les galets
  const dedans = (i, a) => i.c.x > a[0] && i.c.x < a[1] && i.c.y > a[2] && i.c.y < a[3] && i.c.z > a[4] && i.c.z < a[5];
  const mat = i => /Roller/.test(i.n) ? 'galet' : /Screw|nut|washer|pillow|column|Slot|Spacers/i.test(i.n) || i.n === '' ? 'acier' : /motor$/.test(i.n) ? 'moteur' : 'plaque';
  const s5 = inst.filter(i => i && i.s == 5 && !petit(i) && ![343, 344, 493].includes(i.k));

  // ===== base =====
  const RX = [112, 282];
  piece('Profilés de côté', 'Creality', [0, 0, -60]);
  cale(1, 'alu', [0, 0, -20], [40, PR, 0]); cale(1, 'alu', [L - 40, 0, -20], [L, PR, 0]);
  piece('Traverses du cadre', 'Creality', [0, 0, -60]);
  for (const y of [0, PR - 20]) for (const [a, b] of [[40, RX[0]], [RX[0] + 20, RX[1]], [RX[1] + 20, L - 40]]) cale(495, 'alu', [a, y, -20], [b, y + 20, 0]);
  piece('Les deux rails du plateau', 'Creality', [0, 0, 0]);
  const couche = new T.Matrix4().makeRotationY(Math.PI / 2); for (const x of RX) cale(1, 'alu', [x, 0, -20], [x + 20, PR, 20], couche);
  for (const [nom, y0, sens] of [['Tôle avant', 0, -1], ['Tôle arrière', PR + 3, 1]]) {
    piece(nom, 'Word', [0, 110 * sens, 0]);
    const t = forme([[108, -21], [306, -21], [306, 20], [289, 20], [270, -4], [144, -4], [125, 20], [108, 20]]); for (const x of RX) for (const z of [-10, 10]) trou(t, x + 10, z, 2.2);
    plat('avant', t, 3, mXZ(y0));
    piece('Vis de la ' + nom[0].toLowerCase() + nom.slice(1), 'Montage');
    for (const x of RX) for (const z of [-10, 10]) { vis(x + 10, y0 + (sens < 0 ? -4.5 : 1.5), z, 'y'); filetage(2, 0, 16, vers3(sens < 0 ? 'y' : '-y', x + 10, y0 + (sens < 0 ? -3 : 0), z)); }
  }
  // pieds : une vis par dessous traverse le pied et la plaque puis se visse dans un ecrou glisse dans la rainure du profile
  const PIEDS = [30, L - 30].flatMap(x => [25, PR - 25].map(y => [x, y]));
  piece('Pieds', 'Word');
  for (const [x, y] of PIEDS) tourne('pied', [[2.2, -24.7], [10.4, -24.7], [8.4, -42.6], [7.6, -43.6], [4.6, -43.6], [4.6, -34], [2.2, -34], [2.2, -24.7]], new T.Matrix4().makeTranslation(x, y, 0));
  piece('Vis des pieds', 'Montage');
  for (const [x, y] of PIEDS) chc(vers3('z', x, y, -34), 4, 19);
  piece('Écrous des pieds', 'Montage');
  for (const [x, y] of PIEDS) { plat('acier', forme([[-4.9, -18.1], [4.9, -18.1], [4.9, -16.3], [3.1, -14.4], [-3.1, -14.4], [-4.9, -16.3]]), 12, new T.Matrix4().makeTranslation(x, 0, 0).multiply(mXZ(y + 6))); for (const z of [-18.13, -14.37]) cyl('trou', 2, .02, x, y, z); }
  piece('Plaques sous les angles', 'Creality', [0, 0, -95]);
  const angles = inst.filter(i => i && i.s == 0 && i.k >= 241 && i.k <= 260 && !/Cushion/.test(i.n)), poseAngle = i => off(i, /Connecting/.test(i.n) ? 'noir' : 'acier', [i.c.x > 200 ? 14 : 0, i.c.y > 250 ? PR - 500 : 0, 0]);
  angles.filter(i => /Connecting/.test(i.n)).forEach(poseAngle);
  piece('Vis des plaques d\'angle', 'Creality'); angles.filter(i => !/Connecting/.test(i.n)).forEach(poseAngle);

  // ===== plateau =====
  const PX = L / 2, PY = 270, DX = 155.5, DY = 165;
  // percages : 4 vis de coin (plateau + chariot) et 6 axes de galets (chariot)
  const COINS = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * (DX - 7), b * (DY - 7)]), GX = [RX[0] - 9.7, RX[1] + 29.7], GY = [195, 269, 343];
  piece('Plateau chauffant', 'Word', [0, 0, 150]);
  { const s = new T.Shape(), r = 4; s.moveTo(-DX + r, -DY); s.lineTo(DX - r, -DY); s.quadraticCurveTo(DX, -DY, DX, -DY + r); s.lineTo(DX, DY - r); s.quadraticCurveTo(DX, DY, DX - r, DY); s.lineTo(-DX + r, DY); s.quadraticCurveTo(-DX, DY, -DX, DY - r); s.lineTo(-DX, -DY + r); s.quadraticCurveTo(-DX, -DY, -DX + r, -DY); for (const c of COINS) trou(s, ...c, 2.3); plat('plateau', s, 3.4, new T.Matrix4().makeTranslation(PX, PY, 41.2)); }
  for (const [x, y] of [[0, -DY + 3], [0, DY - 3], [-DX + 3, 0], [DX - 3, 0]]) cyl('acier', 2, 1.6, PX + x, PY + y, 45.2);
  piece('Vis du plateau', 'Word', [0, 0, 195]);
  for (const [a, b] of COINS) { cyl('acier', 2, 29.6, PX + a, PY + b, 29.8); cyl('acier', 4.6, 6, PX + a, PY + b, 47.6, 'z', 6); }
  piece('Écrous du plateau', 'Word', [0, 0, 80]);
  for (const [a, b] of COINS) bague('acier', 4.6, 2, 17.5, 21.5, PX + a, PY + b, 6);
  piece('Chariot du plateau', 'Word', [0, 0, 95]);
  { const s = new T.Shape(), x = DX, y = DY, c = 14, e = 62; s.moveTo(-x, -y + c); s.quadraticCurveTo(-x, -y, -x + c, -y); s.bezierCurveTo(-x + 78, -y, -x + 60, -y + e, 0, -y + e); s.bezierCurveTo(x - 60, -y + e, x - 78, -y, x - c, -y); s.quadraticCurveTo(x, -y, x, -y + c); s.bezierCurveTo(x, -y + 82, x - 36, -y + 78, x - 36, 0); s.bezierCurveTo(x - 36, y - 78, x, y - 82, x, y - c); s.quadraticCurveTo(x, y, x - c, y); s.bezierCurveTo(x - 78, y, x - 60, y - e, 0, y - e); s.bezierCurveTo(-x + 60, y - e, -x + 78, y, -x + c, y); s.quadraticCurveTo(-x, y, -x, y - c); s.bezierCurveTo(-x, y - 82, -x + 36, y - 78, -x + 36, 0); s.bezierCurveTo(-x + 36, -y + 78, -x, -y + 82, -x, -y + c); for (const q of COINS) trou(s, ...q, 2.3); GX.forEach((gx, i) => GY.forEach(gy => trou(s, gx - PX, gy - PY, i ? 3.7 : 2.8))); plat('plaque', s, 3, new T.Matrix4().makeTranslation(PX, PY, 21.5)); }
  piece('Galets du plateau', 'Creality', [0, 0, 55]);
  // empilage repris de la CAO Creality : vis M5 par dessous, galet, entretoise (excentrique a droite), chariot perce, rondelle, ecrou frein
  const axes = f => GX.forEach((x, i) => GY.forEach(y => f(x, y, i)));
  axes((x, y) => { const i = inst[24]; off(i, 'galet', [x - i.c.x, y - i.c.y, 10 - i.c.z]); bague('acier', 5.5, 2.6, 4.8, 15.2, x, y); });
  piece('Vis des galets', 'Montage', [0, 0, 22]); axes((x, y) => { cyl('acier', 2.5, 25, x, y, 17.3); cyl('acier', 4.75, 2.9, x, y, 3.3); });
  piece('Entretoises des galets', 'Montage', [0, 0, 75]); axes((x, y, i) => { bague('acier', i ? 5.7 : 4, 2.6, 15.2, 21.5, x, y, i ? 6 : 28); if (i) bague('acier', 3.6, 2.6, 21.5, 23.9, x, y); });
  piece('Écrous des galets', 'Montage', [0, 0, 125]); axes((x, y) => { bague('acier', 5, 2.6, 24.5, 25.1, x, y); bague('acier', 4.6, 2.5, 25.1, 29, x, y, 6); });

  // ===== axe Y =====
  piece('Moteur du plateau (axe Y)', 'Creality', [0, 60, -110]);
  { const d = [PX - 20, 440 - 332, -36]; off(inst[345], 'moteur', d); flasque([PX, 440], -8, -.2); flasque([PX, 440], -34, -26); }
  piece('Support du moteur Y', 'Word', [0, 60, -50]);
  boite('plaque', [PX - 30, 416, 0], [PX + 30, PR, 3]); for (const x of [-15.5, 15.5]) for (const y of [424.5, 455.5]) vis(PX + x, y, 4.2, 'z', 2.8, 2.4); for (const x of [-20, 20]) vis(PX + x, 478, 4.5);
  piece('Tendeur de courroie', 'Word', [0, -70, 60]);
  boite('plaque', [PX - 24, 0, 0], [PX + 24, 36, 3]); for (const x of [-17, 17]) vis(PX + x, 10, 4.5); cyl('acier', 8, 9, PX, 25, 11); cyl('acier', 9.5, 1.4, PX, 25, 6); cyl('acier', 9.5, 1.4, PX, 25, 16); cyl('acier', 3.8, 6, PX, 25, 20, 'z', 6);
  piece('Courroie du plateau', 'Word', [0, 0, 30]);
  for (const x of [-8.6, 8.6]) boite('courroie', [PX + x - .7, 25, 8], [PX + x + .7, 440, 14]);
  for (const [y, a] of [[25, Math.PI], [440, 0]]) { const g = new T.CylinderGeometry(9.3, 9.3, 6, 24, 1, true, a + Math.PI / 2, Math.PI); g.rotateX(Math.PI / 2); pose(g, 'courroie').position.set(PX, y, 11); }
  cyl('acier', 7.9, 12, PX, 440, 11);

  // ===== portique =====
  piece('Montants', 'Creality', [0, 0, 60]);
  cale(343, 'alu', [0, YP, 0], [40, YP + 20, 538]); cale(343, 'alu', [L - 40, YP, 0], [L, YP + 20, 538]);
  piece('Traverse du haut', 'Creality', [0, 0, 190]); cale(495, 'alu', [0, YP, 538], [L, YP + 20, 558]);
  piece('Équerres du haut', 'Word', [0, 0, 130]);
  for (const m of [0, 1]) { const x = a => m ? L - a : a, o = (a, b) => [Math.min(x(a), x(b)), Math.max(x(a), x(b))]; let [p, q] = o(40, 43); boite('plaque', [p, YP + 1, 514], [q, YP + 19, 538]);[p, q] = o(43, 64); boite('plaque', [p, YP + 1, 535], [q, YP + 19, 538]); cyl('acier', 3.6, 2.4, x(44), YP + 10, 523, 'x', 20); cyl('acier', 3.6, 2.4, x(54), YP + 10, 534, 'z', 20); filetage(2, 0, 11, vers3(m ? 'x' : '-x', x(43), YP + 10, 523)); filetage(2, 0, 11, vers3('z', x(54), YP + 10, 535)); }
  for (const g of [1, 0]) { piece(g ? 'Équerre en T gauche' : 'Équerre en T droite', 'Creality', [g ? -90 : 90, 0, 0]); inst.filter(i => i && i.s >= 3 && i.s <= 18 && i.s != 5 && i.c.x > 380 && i.c.z < 60).forEach(i => off(i, /T-jiont/.test(i.n) ? 'plaque' : 'acier', [14, -2, 0], !!g)); }

  // ===== axe Z, a gauche et a droite =====
  const YX = 211; const bas = s5.filter(i => i.b.max.z < 95 && i.c.x < 60 && ![343, 344].includes(i.k)), haut = s5.filter(i => i.c.z > 545 && i.c.x < 60 && !/Endcap|2020-L4/.test(i.n));
  for (const m of [false, true]) {
    const c = m ? 'droite' : 'gauche', x = m ? 1 : -1;
    piece('Moteur Z ' + c, 'Creality', [70 * x, 90, 0]); bas.forEach(i => { if (!/coupler/.test(i.n)) off(i, /Z motor/.test(i.n) ? 'plaque' : mat(i), [0, -2, 0], m); }); { const a = m ? L - 20 : 20; flasque([a, 330], 2, 9); flasque([a, 330], 28, 36); }
    piece('Accouplement Z ' + c, 'Creality', [70 * x, 90, 45]); off(inst[349], 'acier', [0, -2, 0], m);
    piece('Vis trapézoïdale Z ' + c, 'Creality', [70 * x, 90, 90]); { const e = off(inst[494], 'acier', [0, -2, -12], m); }
    piece('Palier haut ' + c, 'Word', [70 * x, 60, 200]); { const a = m ? L - 40 : 0; boite('plaque', [a, 308, 538], [a + 40, 337, 558]); cyl('acier', 6.5, 1.2, a + 20, 330, 558.4); cyl('trou', 4.2, 1.6, a + 20, 330, 558.6); }
  }

  // ===== axe X =====
  const D = [0, -2, 177], sansCapot = i => ![476, 482].includes(i.k) && !(i.k >= 712 && i.k <= 721);
  piece('Profilé de l\'axe X', 'Creality', [0, -80, 0]); off(inst[495], 'alu', D);
  const g = s5.filter(i => sansCapot(i) && i.k != 495 && i.k != 494 && dedans(i, [-80, 130, 150, 420, 190, 335]) && i.c.y > 256);
  const estE = i => i.k >= 456 && i.k <= 479, dX = i => i.k >= 480 && i.k <= 492;
  piece('Plaque du moteur X', 'Creality', [-110, -60, 0]); g.filter(i => !estE(i) && !dX(i) && ![352, 455].includes(i.k) && i.c.y < 289).forEach(i => off(i, mat(i), D));
  piece('Galets côté gauche', 'Creality', [-110, -20, 0]); g.filter(i => !estE(i) && !dX(i) && ![352, 455].includes(i.k) && i.c.y >= 289).forEach(i => off(i, mat(i), D));
  piece('Moteur X', 'Creality', [-150, 60, 0]); g.filter(i => i.k == 480).forEach(i => off(i, 'moteur', D)); { flasque([-25, 426], 285.2, 293, 'y'); flasque([-25, 426], 317, 325.1, 'y'); }
  piece('Poulie du moteur X', 'Creality'); g.filter(i => i.k == 481).forEach(i => off(i, 'acier', D));
  // fin de course Creality, recule de quelques mm pour tenir dans le capot ferme de Lenny
  piece('Fin de course X', 'Creality'); for (const k of [476, 483, 484]) off(inst[k], k == 476 ? 'boitier' : 'acier', [-7.4, -4.9, 177]);
  // quatre vis longues par l'arriere : elles traversent le moteur et la plaque puis se vissent dans les plots du capot
  const VX = [-15.5, 15.5].flatMap(x => [-15.5, 15.5].map(z => [x, z]));
  piece('Vis du moteur X et du capot', 'Montage'); for (const [x, z] of VX) chc(vers3('-y', -25 + x, 325.2, 426 + z), 3, 52);
  // capot du moteur X : lisse et ferme devant a la demande de Lenny, creux comme dans le fichier Creality (il cache la poulie) ; encombrement Creality
  piece('Capot du moteur X', 'Creality ferme', [0, 0, 0]); {
    const b = .8, h = 34 - 2 * b, ep = 2.2, rond = (C, r, k) => { const s = new C(); s.moveTo(-r + k, -r); s.lineTo(r - k, -r); s.absarc(r - k, -r + k, k, -Math.PI / 2, 0); s.lineTo(r, r - k); s.absarc(r - k, r - k, k, 0, Math.PI / 2); s.lineTo(-r + k, r); s.absarc(-r + k, r - k, k, Math.PI / 2, Math.PI); s.lineTo(-r, -r + k); s.absarc(-r + k, -r + k, k, Math.PI, Math.PI * 1.5); return s; };
    const m = new T.Matrix4().makeTranslation(-25.3, 281.7 - b, 426).multiply(new T.Matrix4().makeRotationX(Math.PI / 2)), r = 21 - b;
    // retire la face arriere pour ouvrir le capot cote plaque
    const ouvert = (g, z) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, q = g.attributes.normal, P2 = [], N2 = []; for (let i = 0; i < p.count; i += 3) { if ([0, 1, 2].every(j => p.getZ(i + j) < z + .001)) continue; for (let j = 0; j < 3; j++) { P2.push(p.getX(i + j), p.getY(i + j), p.getZ(i + j)); N2.push(q.getX(i + j), q.getY(i + j), q.getZ(i + j)); } } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P2, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N2, 3)); return o; };
    pose(ouvert(new T.ExtrudeGeometry(rond(T.Shape, r, 5.2), { depth: h, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: 20 }), -b), 'noir', m);
    pose(ouvert(new T.ExtrudeGeometry(rond(T.Shape, r - ep, 3.4), { depth: h + b - ep, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -b), -b), 'noir', m);
    const bord = rond(T.Shape, r, 5.2); bord.holes.push(rond(T.Path, r - ep, 3.4)); pose(new T.ShapeGeometry(bord, 20).translate(0, 0, -b), 'noir', m);
    for (const [x, z] of VX) { const q = disque(3.1); trou(q, 0, 0, 1.5); plat('noir', q, 13, m.clone().multiply(new T.Matrix4().makeTranslation(x + .3, z, -b))); }
  }
  piece('Équerre de l\'extrudeur', 'Creality', [-60, 100, 0]); off(inst[352], 'plaque', D);
  piece('Moteur de l\'extrudeur', 'Creality', [-30, 170, 0]); off(inst[455], 'moteur', D); { const i = inst[455], x = i.c.x; flasque([x, 345], 426.9, 434.5); flasque([x, 345], 459, 466.9); }
  piece('Extrudeur', 'Creality', [-30, 170, 60]); s5.filter(i => estE(i) && i.k != 476 && i.c.y > 290).forEach(i => off(i, [457, 462].includes(i.k) ? 'extru' : /Screw|washer|Spring|joint|gear/i.test(i.n) ? 'acier' : 'extru', D));

  const d = s5.filter(i => sansCapot(i) && i.k != 495 && dedans(i, [300, 440, 150, 420, 190, 335]) && !(i.c.x > 396 && i.c.y < 281 && i.k > 700));
  piece('Plaque de guidage droite', 'Creality', [110, -60, 0]); d.filter(i => i.c.y < 289).forEach(i => off(i, mat(i), [14, -2, 177]));
  piece('Galets côté droit', 'Creality', [110, -20, 0]); d.filter(i => i.c.y >= 289).forEach(i => off(i, mat(i), [14, -2, 177]));
  piece('Contre-plaque droite', 'Word', [130, 70, 0]);
  { const s = new T.Shape(); s.moveTo(366, 384); s.quadraticCurveTo(366, 372, 378, 372); s.lineTo(416, 372); s.quadraticCurveTo(430, 372, 430, 386); s.lineTo(430, 398); s.quadraticCurveTo(430, 408, 422, 412); s.lineTo(422, 428); s.quadraticCurveTo(430, 432, 430, 442); s.lineTo(430, 454); s.quadraticCurveTo(430, 468, 416, 468); s.lineTo(378, 468); s.quadraticCurveTo(366, 468, 366, 456); plat('plaque', s, 3, mXZ(YP + 27)); boite('plaque', [377, YP + 24, 468], [411, YP + 56, 471]); cyl('laiton', 5.5, 8, L - 20, YP + 42, 473); }

  // ===== tete =====
  const C = [37, -2, 177], tete = s5.filter(i => dedans(i, [130, 212, 150, 420, 190, 335]) && ![495, 597, 598, 605, 606, 607, 608, 609, 610].includes(i.k) && i.c.y > 262);
  piece('Chariot de la tête', 'Creality', [0, -150, 0]); tete.filter(i => i.k == 496 || (i.c.y < 275 && !/Roller/.test(i.n))).forEach(i => off(i, mat(i), C));
  piece('Galets de la tête', 'Creality', [0, -115, 0]); tete.filter(i => i.k != 496 && !(i.c.y < 275 && !/Roller/.test(i.n))).forEach(i => off(i, mat(i), C));
  piece('Buse et corps de chauffe', 'Creality', [0, -210, 0]); inst.filter(i => i && i.s == 22 && i.k != 762 && !petit(i)).forEach(i => off(i, /nozzle$/i.test(i.n) ? 'laiton' : 'acier', [32, -11, 162]));
  piece('Ventilateur', 'Creality', [0, -270, 0]); { off(inst[598], 'noir', [25, 0, 162]); }
  piece('Patte du ventilateur', 'Word', [0, -240, 0]); boite('plaque', [186, 226, 421], [236, 229, 432]); boite('plaque', [224, 229, 385], [236, 232, 432]);
  piece('Bloc à côté de la tête', 'Word', [-45, -190, 30]); boite('plaque', [176, 232, 418], [204, 262, 428]); cyl('blanc', 8.4, 20, 190, 238, 438); cyl('brun', 4.2, 8, 186, 238, 452); cyl('brun', 4.8, 13, 194, 238, 454);

  // ===== boitiers =====
  const BX = -262, BY = 40, BZ = -44, B = (pts) => forme(pts.map(([y, z]) => [BY + y, BZ + z])), pente = Math.atan2(56, 68);
  const surPente = (w, t, sort = 0) => { const n = [-Math.sin(pente), Math.cos(pente)]; return new T.Matrix4().set(1, 0, 0, BX + w, 0, Math.cos(pente), n[0], BY + 68 * t + n[0] * sort, 0, Math.sin(pente), n[1], BZ + 48 + 56 * t + n[1] * sort, 0, 0, 0, 1); };
  const arr = (x0, y0, w, h, r) => { const s = new T.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + h - r); s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
  const coque = () => { plat('boitier', B([[0, 0], [0, 48], [68, 104], [300, 104], [300, 0]]), 2, mYZ(BX)); plat('boitier', B([[0, 0], [0, 48], [68, 104], [300, 104], [300, 0]]), 2, mYZ(BX + 123)); boite('boitier', [BX + 2, BY, BZ], [BX + 123, BY + 300, BZ + 2]); boite('boitier', [BX + 2, BY, BZ + 2], [BX + 123, BY + 2, BZ + 48]); boite('boitier', [BX + 2, BY + 298, BZ + 2], [BX + 123, BY + 300, BZ + 104]); };
  // facade de 2 mm avec une vraie ouverture ; l'ecran s'y encastre, a fleur, avec 0,3 mm de jeu
  const ECR = { av: [11, 36, 72, 42, .5], ap: [13, 8, 99, 71, 11] };
  const pan = v => { const s = arr(.05, 0, 124.9, 88.1, .1), [x, y, l, h, r] = ECR[v]; s.holes.push(arr(x - .3, y - .3, l + .6, h + .6, r + .3)); plat('face', s, 2, surPente(0, 0, -1.85)); };
  const ecran = v => plat('ecran', arr(...ECR[v]), 2, surPente(0, 0, -1.85));
  const LG = [-190, -30, 60];
  piece('Boîtier d\'origine', 'Word', LG, 'av'); coque(); boite('dessus', [BX, BY + 68, BZ + 104], [BX + 125, BY + 300, BZ + 105.6]); pan('av');
  for (const y of [75, 224]) for (const z of [21, 46]) cyl('trou', 2.3, .6, BX + 125, BY + y, BZ + z, 'x');
  piece('Petit écran', 'Word', [-190, -110, 130], 'av'); ecran('av');
  piece('Molette', 'Word', [-190, -150, 100], 'av'); { const m = surPente(66, 0, 0); const a = pose(new T.CylinderGeometry(9, 10.5, 5, 32).rotateX(Math.PI / 2), 'acier', m.clone().multiply(new T.Matrix4().makeTranslation(0, 17, 3))); pose(new T.CylinderGeometry(6, 7, 15, 24).rotateX(Math.PI / 2), 'acier', m.clone().multiply(new T.Matrix4().makeTranslation(0, 17, 12))); }
  piece('Boîtier', 'Word', LG, 'ap'); coque(); pan('ap');
  for (const y of [57, 222]) cyl('trou', 2.6, .6, BX + 125, BY + y, BZ + 19, 'x');
  { const rang = [[72, 5], [36, 5]], pts = []; for (const [z, n] of rang) for (let r = 0; r < n; r++) for (let c = 0; c < 31; c++) pts.push([78 + c * 6.2 + (r % 2) * 3.1, z + r * 5]); for (const x of [BX + 125.1, BX - .1]) { const im = new T.InstancedMesh(new T.CircleGeometry(1.75, 12).rotateY(Math.PI / 2), mats.trou, pts.length); pts.forEach(([y, z], i) => im.setMatrixAt(i, new T.Matrix4().makeTranslation(x, BY + y, BZ + z))); P.add(im); } }
  boite('trou', [BX + 124.8, BY + 126, BZ + 97], [BX + 125.3, BY + 152, BZ + 100.5]); boite('trou', [BX + 124.8, BY + 157, BZ + 97], [BX + 125.3, BY + 165, BZ + 100.5]); boite('prise', [BX + 124.8, BY + 104, BZ + 16], [BX + 125.6, BY + 118, BZ + 27]);
  piece('Dessus du boîtier', 'Word', [-190, -30, 190], 'ap'); boite('dessus', [BX, BY + 68, BZ + 104], [BX + 125, BY + 300, BZ + 106]);
  piece('Grand écran tactile', 'Word', [-190, -130, 130], 'ap'); ecran('ap');
  piece('Carte mère avec Wi-Fi', 'Word', [-190, -30, 120], 'ap');
  { const t = new T.TextureLoader().load(carteUrl, () => racine.userData.maj && racine.userData.maj()); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.MeshStandardMaterial({ map: t, roughness: .6 }); boite('noir', [BX + 12, BY + 140, BZ + 8], [BX + 112, BY + 262, BZ + 9.6]); const e = new T.Mesh(new T.PlaneGeometry(100, 122), m); e.position.set(BX + 62, BY + 201, BZ + 9.8); P.add(e); }

  // ===== camera et scanner =====
  // d'apres les diapos 9 et 10 du projet U34 : bras en L mecano-soude, platine a quatre vis longues, te qui coulisse dans la rainure, rotule, embouts filetes
  const SX = 82, YB = -64.5, ZC = -10, ZR = 23.5, RO = 50; // axe du bras, axe du montant vertical, milieu de la rainure, vis de la rotule, centre de la rotule
  const VB = [-15, 15].flatMap(x => [-6.3, 6.3].map(z => [SX + x, ZC + z]));
  piece('Bras mécano-soudé', 'Word', [], 'ap');
  { // deux flancs en L, un gousset entre les deux
    const f = forme([[-8, ZC - 7.5], [-70.5, ZC - 7.5], [-72, ZC - 6], [-72, 27], [-57, 27], [-57, ZC + 7.5], [-8, ZC + 7.5]]); trou(f, YB, ZR, 2.6);
    plat('support', f, 4.5, mYZ(SX - 7)); plat('support', f, 4.5, mYZ(SX + 2.5));
    plat('support', forme([[-8, ZC - 15.5], [-14.7, ZC - 15.5], [-22.5, ZC - 7.5], [-22.5, ZC + 7.5], [-14.7, ZC + 15.5], [-8, ZC + 15.5]]), 5, mYZ(SX - 2.5));
    // platine percee, aretes verticales arrondies cote exterieur
    const p = forme([[SX - 20.5, ZC - 15.5], [SX + 20.5, ZC - 15.5], [SX + 20.5, ZC + 15.5], [SX - 20.5, ZC + 15.5]]); for (const v of VB) trou(p, ...v, 1.7); plat('support', p, 8, mXZ(0));
    for (const k of [-1, 1]) { const b = new T.Shape(), a = SX + 20.5 * k; b.moveTo(a, 0); b.lineTo(a, -8); b.quadraticCurveTo(a + 2.5 * k, -8, a + 2.5 * k, -5.5); b.lineTo(a + 2.5 * k, 0); plat('support', b, 31, new T.Matrix4().makeTranslation(0, 0, ZC - 15.5)); }
    // tenon en T soude au dos de la platine, d'apres la piece surlignee en jaune sur la capture de Lenny : il suit la rainure
    // (levre, flanc puis paroi a 45 degres) avec 0,25 a 0,3 mm de jeu pour coulisser, et il est creuse au milieu pour ne pas toucher le fond
    const demi = [[0, 3], [2.05, 3], [2.05, 4.95], [3.7, 4.95], [5.1, 3.55], [4.3, 3.55]];
    plat('support', forme([...demi, ...demi.slice().reverse().map(([y, z]) => [y, -z])].map(([y, z]) => [y, ZC + z])), 8, mYZ(SX - 4));
  }
  piece('Vis longues du bras', 'Word', [], 'ap'); for (const [x, z] of VB) chc(vers3('y', x, -8, z), 3, 32);
  piece('Écrous du bras', 'Word', [], 'ap'); for (const [x, z] of VB) ecrou(vers3('y', x, 20, z), 3, 2.4);
  piece('Perçages du profilé', 'Word', [], 'ap'); for (const [x, z] of VB) for (const y of [-.03, 20.03]) cyl('trou', 1.6, .04, x, y, z, 'y').userData.passif = true;

  piece('Socle de la rotule', 'Word', [], 'ap');
  { const r = 15.5, a = Math.asin(4.9 / r), b = new T.Shape(); for (let i = 0; i < 4; i++) b.absarc(0, 0, r, i * Math.PI / 2 + a, (i + 1) * Math.PI / 2 - a); plat('acier', b, 12, new T.Matrix4().makeTranslation(SX, YB, 28));
    // deux oreilles de chaque cote du bras, puis la coupelle de la rotule
    const o = new T.Shape(); o.moveTo(YB + 7.5, 28); o.lineTo(YB + 7.5, ZR); o.absarc(YB, ZR, 7.5, 0, -Math.PI, true); o.lineTo(YB - 7.5, 28); trou(o, YB, ZR, 2.6); plat('acier', o, 4, mYZ(SX - 11.1)); plat('acier', o, 4, mYZ(SX + 7.1));
    const c = []; for (let i = 0; i <= 8; i++) { const t = i * Math.PI / 18; c.push([9.6 * Math.sin(t), RO - 9.6 * Math.cos(t)]); } c.push([11.2, 48.3], [11.2, 40]); tourne('acier', c, new T.Matrix4().makeTranslation(SX, YB, 0)); }
  piece('Vis de la rotule', 'Word', [], 'ap'); chc(vers3('-x', SX + 11.1, YB, ZR), 5, 28);
  piece('Écrou de la rotule', 'Word', [], 'ap'); ecrou(vers3('-x', SX - 11.1, YB, ZR), 5, 4);
  piece('Bague de serrage', 'Word', [], 'ap'); tourne('acier', [[11.3, 40.1], [12.5, 40.1], [12.5, 51.3], [11.8, 52], [9.4, 52], [9.75, 49.2], [11.3, 49.2], [11.3, 40.1]], new T.Matrix4().makeTranslation(SX, YB, 0));

  // au-dessus de la rotule tout suit l'inclinaison de la plaque ; d = montee dans cet axe pour l'eclate
  const vers = (nom, d, mode) => { piece(nom, 'Word', [], mode); const h = new T.Group(); h.position.set(SX, YB, RO); h.rotation.set(-.1, 0, -Math.atan2(PX - SX, PY - YB), 'ZYX'); P.add(h); const u = P.userData; u.et = [V(0, -100, 0), V(), V(0, 0, d).applyEuler(h.rotation).add(V(0, 0, 72))]; u.ex = u.et[0].clone().add(u.et[2]); return f => { const avant = P; P = h; f(); P = avant; }; };
  const Z0 = 14.5, Z1 = 21.5, EC = [24, 1], ES = [-24, -1], ici = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z); // dessous et dessus de la plaque, embouts camera et scanner
  vers('Rotule', 0, 'ap')(() => { pose(new T.SphereGeometry(9.5, 32, 22), 'acier'); filetage(3, 8.6, 20, ici(0, 0, 0)); });
  vers('Écrous des embouts', 17, 'ap')(() => { for (const [x, y] of [EC, ES]) ecrou(ici(x, y, Z0 - 4), 7.2, 4); });
  vers('Plaque de montage', 36, 'ap')(() => {
    const s = new T.Shape(), x = 48, y = 32, r = 6; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    trou(s, ...EC, 3.8); trou(s, ...ES, 3.8); plat('noir', s, Z1 - Z0, ici(0, 0, Z0));
    const b = q => { const c = forme([[-15.5, -17], [15.5, -17], [15.5, 17], [-15.5, 17]]); trou(c, 0, 0, q); return c; }; plat('noir', b(6.8), 3, ici(0, 0, 7.6)); plat('noir', b(3.1), Z0 - 10.6, ici(0, 0, 10.6));
  });
  vers('Embouts filetés', 68, 'ap')(() => { filetage(3.7, Z0 - 5.5, Z1 + 12, ici(...EC, 0), 1.3); filetage(3.7, Z0 - 5.5, Z1 + 8, ici(...ES, 0), 1.3); });
  vers('Caméra', 108, 'ap')(() => { const z = Z1 + 4; boiteTaraudee('noir', [4, -8, z], [44, 10, z + 42], ...EC, 4.1, 11); boite('noir', [8, 10, z + 4], [40, 12.5, z + 38]); cyl('noir', 12, 5, 24, 15, z + 21, 'y'); cyl('noir', 7.5, 6, 24, 20, z + 21, 'y'); cyl('noir', 5.4, 5, 24, 25, z + 21, 'y'); cyl('acier', 4, .3, 24, 27.6, z + 21, 'y'); });
  vers('Scanner laser', 108, 'ap')(() => { boiteTaraudee('noir', [-44, -30, Z1], [-4, 28, Z1 + 34], ...ES, 4.1, 11); boite('plateau', [-37, 27.6, Z1 + 7], [-11, 28.5, Z1 + 27]); cyl('bleu', 4, 1, -24, -8, Z1 + 34.4); });
  vers('Champ du scanner', 108, 'ap')(() => { const c = new T.ConeGeometry(92, 300, 48, 1, true); c.rotateX(Math.PI); c.translate(0, 150, 0); const e = new T.Mesh(c, mats.champ); e.position.set(-24, 29, Z1 + 17); e.rotation.x = .24; e.userData.passif = true; P.add(e); });
  pieces.at(-1).userData.champ = true;

  const NOTES = {
    'Capot du moteur X': 'Boîte creuse qui cache la poulie et le fin de course. Le moteur est juste derrière la plaque.',
    'Fin de course X': 'Petit interrupteur qui indique à la machine que la tête est arrivée au bout de l\'axe X.',
    'Bras mécano-soudé': 'Le tenon en T au dos suit la forme de la rainure du profilé avec un petit jeu. Le bras coulisse puis quatre vis longues et quatre écrous le bloquent.',
    'Caméra': 'Un trou fileté dessous : elle se visse sur son embout.', 'Scanner laser': 'Un trou fileté dessous : il se visse sur son embout.',
    'Embouts filetés': 'Ils traversent la plaque de montage et sont bloqués par un écrou dessous.',
    'Pieds': 'Une vis par dessous traverse chaque pied et se prend dans un écrou logé dans la rainure du profilé.'
  };
  for (const p of pieces) p.userData.note = NOTES[p.userData.nom] || '';
  const PRECIS = { 'Plaques sous les angles': 'acier peint en noir', 'Plaque de montage': 'acier peint en noir', 'Carte mère avec Wi-Fi': 'époxy (circuit imprimé)', 'Accouplement Z': 'aluminium', 'Poulie du moteur X': 'aluminium', 'Buse et corps de chauffe': 'laiton et aluminium', 'Fin de course X': 'ABS noir', 'Scanner laser': 'ABS noir', 'Palier haut': 'ABS rouge' };
  // materiau de chaque piece : celui qui a le plus de surface d'abord, deux au plus
  for (const p of pieces) { const s = {}, a = V(), b = V(), c = V(); p.traverse(o => { if (!o.isMesh || Array.isArray(o.material)) return; const n = o.material.userData.nom, q = o.geometry.attributes.position, x = o.geometry.index; if (!n) return; const N = x ? x.count : q.count, at = i => x ? x.getX(i) : i; let t = 0; for (let i = 0; i < N; i += 3) { a.fromBufferAttribute(q, at(i)); b.fromBufferAttribute(q, at(i + 1)).sub(a); c.fromBufferAttribute(q, at(i + 2)).sub(a); t += b.cross(c).length(); } s[n] = (s[n] || 0) + t; });
    const l = Object.entries(s).sort((x, y) => y[1] - x[1]), t = l.reduce((x, y) => x + y[1], 0); p.userData.materiau = PRECIS[p.userData.nom.replace(/ (gauche|droite)$/, '')] || l.filter(x => x[1] > t * .08).slice(0, 2).map(x => x[0]).join(' et '); }
  pieces.find(p => p.userData.nom == 'Bras mécano-soudé').userData.dir = V(.62, .3, -.62);

  // t de 0 a 1 : les etapes s'enchainent, comme dans l'animation d'eclatement
  const eclater = t => { for (const p of pieces) { const et = p.userData.et, n = et.length; p.position.set(0, 0, 0); et.forEach((e, i) => p.position.addScaledVector(e, Math.max(0, Math.min(1, t * n - i)))); } };
  eclater(0);
  racine.userData = { mats, pieces, utilises, eclater, teinte(ap) { for (const k in TEINTES) { mats[k].color.set(ap ? TEINTES[k][0] : k == 'trou' ? CREUX : GRIS); if (mats[k].userData.reflet) mats[k].userData.reflet.value = ap ? TEINTES[k][1] : .17; } mats.ecran.transparent = ap; mats.ecran.opacity = ap ? .92 : 1; } };
  racine.rotation.x = -Math.PI / 2;
  return racine;
}
