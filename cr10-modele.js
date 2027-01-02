// Modele 3D de la Creality CR-10 du projet U34 de Lenny Kerfuric.
// Pieces redessinees une par une aux cotes de la CR-10 en decembre 2026.
// Imprimante du projet U34. Repere en mm : X vers la droite, Y vers l'arriere, Z vers le haut, Z=0 = dessus du cadre.
// « CAO » = piece redessinee avec CadQuery ; « Word » = piece refaite d'apres les images du dossier, cotes approchees.
import * as T from './three.module.min.js';
const L = 414, PR = 488, YP = 288.55, V = (...a) => new T.Vector3(...a);
// couleur, reflet et nom de chaque materiau (apparences de SolidWorks), les memes avant et apres
const TEINTES = {
  alu: ['#3c3c3c', .3, 'aluminium anodisé noir'], plateau: ['#e5eaed', .42, 'aluminium'], culasse: ['#e5eaed', .42, 'aluminium moulé'],
  plaque: ['#f72121', .3, 'acier peint en rouge'], avant: ['#3d4040', .35, 'acier peint en noir'], dessus: ['#363939', .35, 'acier peint en noir'], moteur: ['#232527', .35, 'acier peint en noir'],
  boitier: ['#c6c1bc', .5, 'acier'], face: ['#c6c1bc', .5, 'acier'], support: ['#c6c1bc', .5, 'acier'], acier: ['#c6c1bc', .5, 'acier'], laiton: ['#d3aa21', .59, 'laiton'],
  noir: ['#26262a', .2, 'ABS noir'], extru: ['#232528', .2, 'ABS noir'], brun: ['#212226', .2, 'ABS noir'], blanc: ['#ee2222', .2, 'ABS rouge'], prise: ['#f4f4f0', .2, 'ABS blanc'], bleu: ['#1a4fe0', .2, 'ABS bleu'], circuit: ['#1c6b35', .2, 'époxy'], module: ['#1b3f8b', .2, 'époxy'], connecteur: ['#e9e5d6', .2, 'nylon'], bornier: ['#3f9a2f', .2, 'plastique vert'],
  galet: ['#1f2022', .1, 'POM noir'], pied: ['#ee2222', 0, 'caoutchouc'], courroie: ['#303133', 0, 'caoutchouc'],
  ecran: ['#1a1670', .75, 'verre'], trou: ['#0b0b0c', 0, '']
};
// Eclate facon SolidWorks : etapes droites, dans l'axe de montage. Le cadre et les montants restent fixes.
const SN = Math.sin(Math.atan2(56, 68)), CS = Math.cos(Math.atan2(56, 68)), nrm = d => [0, -SN * d, CS * d];
const NUL = [0, 0, 0], SORTIE = [nrm(-30), [0, 75, 0], [0, 0, 130]]; // l'ecran recule puis sort par le haut du boitier
const ETAPES = {
  'Tôle avant': [[0, -100, 0]], 'Tôle arrière': [[0, 100, 0]], 'Vis de la tôle avant': [[0, -150, 0]], 'Vis de la tôle arrière': [[0, 150, 0]],
  'Écrous des pieds': [[0, 0, -25]], 'Plaques sous les angles': [[0, 0, -55]], 'Vis des plaques d\'angle': [[0, 0, -92]], 'Pieds': [[0, 0, -115]], 'Vis des pieds': [[0, 0, -165]],
  'Vis des galets': [[0, 0, 22]], 'Galets du plateau': [[0, 0, 54]], 'Entretoises des galets': [[0, 0, 75]], 'Ressorts du plateau': [[0, 0, 130]], 'Molettes de réglage': [[0, 0, 85]], 'Chariot du plateau': [[0, 0, 105]], 'Écrous des galets': [[0, 0, 125]], 'Plateau chauffant': [[0, 0, 165]], 'Vis du plateau': [[0, 0, 235]],
  'Support du moteur Y': [[0, 200, 0], NUL], 'Moteur du plateau (axe Y)': [[0, 200, 0], [-80, 0, 0]], 'Poulie du moteur Y': [[0, 200, 0], [60, 0, 0]], 'Fin de course Y': [[0, 0, 55]], 'Fin de course Z': [[-45, 0, 0]],
  'Traverse du haut': [[0, 0, 110]], 'Équerres du haut': [[0, 0, 50]], 'Équerre en T gauche': [[-80, 0, 0]], 'Équerre en T droite': [[80, 0, 0]],
  'Moteur Z': [[0, 100, 0]], 'Accouplement Z': [[0, 100, 0], [0, 0, 30]],
  'Vis trapézoïdale Z': [[0, 100, 0], [0, 0, 75]], 'Palier haut': [[0, 100, 0], [0, 0, 135]],
  'Galets côté gauche': [[0, -45, 0]], 'Galets côté droit': [[0, -45, 0]], 'Plaque du moteur X': [[0, -95, 0]], 'Plaque de guidage droite': [[0, -95, 0]], 'Capot du moteur X': [[0, -100, 0], [-170, 0, 0]], 'Fin de course X': [[0, -45, 0], [-170, 0, 0]], 'Poulie du moteur X': [[0, -10, 0], [-170, 0, 0]], 'Moteur X': [[0, 60, 0], [-170, 0, 0]], 'Vis du moteur X et du capot': [[0, 125, 0], [-170, 0, 0]],
  'Équerre de l\'extrudeur': [[0, 170, 0]], 'Moteur de l\'extrudeur': [[0, 170, 0], [0, 0, -60]], 'Extrudeur': [[0, 170, 0], [0, 0, 50]],
  'Profilé de l\'axe X': [[0, -150, 0]], 'Courroie de l\'axe X': [[0, -172, 0]], 'Tendeur de l\'axe X': [[0, -150, 0], [60, 0, 0]], 'Vis du ventilateur': [[0, -425, 0]], 'Vis de la carte mère': [[0, 0, 95]], 'Galets de la tête': [[0, -195, 0]], 'Chariot de la tête': [[0, -240, 0]], 'Bloc à côté de la tête': [[0, -285, 0]], 'Buse et corps de chauffe': [[0, -285, 0]], 'Patte du ventilateur': [[0, -330, 0]], 'Ventilateur': [[0, -375, 0]],
  'Dessus du boîtier': [[0, 0, 190]], 'Dessus du boîtier d\'origine': [[0, 0, 190]], 'Carte mère': [[0, 0, 65]], 'Connecteur du module Wi-Fi': [[0, 0, 65]], 'Module Wi-Fi': [[0, 0, 105]], 'Molette': [nrm(60)], 'Petit écran': SORTIE, 'Grand écran tactile': SORTIE, 'Entretoises de l\'écran': [...SORTIE, nrm(20)], 'Écrous de l\'écran': [...SORTIE, nrm(-20)],
  // support : il sort du profile, la vis de la rotule sort sur le cote, puis tout monte dans l'axe
  'Vis longues du bras': [[0, -180, 0], NUL, NUL], 'Bras mécano-soudé': [[0, -100, 0], NUL, NUL], 'Écrous du bras': [[0, 45, 0], NUL, NUL],
  'Vis de la rotule': [[0, -100, 0], [35, 0, 0], NUL], 'Écrou de la rotule': [[0, -100, 0], [-35, 0, 0], NUL],
  'Socle de la rotule': [[0, -100, 0], NUL, [0, 0, 25]], 'Bague de serrage': [[0, -100, 0], NUL, [0, 0, 48]]
};
export function construire(meta, bin) {
  const mats = {}; for (const k in TEINTES) { const t = TEINTES[k]; mats[k] = new T.MeshPhongMaterial({ color: t[0], side: T.DoubleSide }); mats[k].userData.nom = t[2]; }
  mats.champ = new T.MeshBasicMaterial({ color: '#ff2a2a', transparent: true, opacity: .15, vertexColors: true, side: T.DoubleSide, depthWrite: false }); mats.laser = new T.MeshBasicMaterial({ color: '#ff1a1a' });
  // --- geometries des pieces
  const geos = meta.g.map(o => { if (!o) return null; const q = new Uint16Array(bin, o.p, o.v * 4), p = new Float32Array(o.v * 3); for (let i = 0; i < o.v; i++) for (let j = 0; j < 3; j++) p[3 * i + j] = q[4 * i + j] / 65535 * o.s[j] + o.a[j]; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bin, o.n, o.v * 4), 4, true)); g.setIndex(new T.BufferAttribute(new (o.w == 2 ? Uint16Array : Uint32Array)(bin, o.x, o.k), 1)); g.computeBoundingBox(); g.userData.normales = true; return g; });
  const N = new T.Matrix4().set(0, 0, 1, -391, -1, 0, 0, 286, 0, -1, 0, -26, 0, 0, 0, 1);
  const inst = meta.i.map((o, k) => { if (!o) return null; const r = o.r, t = o.t, m = N.clone().multiply(new T.Matrix4().set(r[0], r[1], r[2], t[0], r[3], r[4], r[5], t[1], r[6], r[7], r[8], t[2], 0, 0, 0, 1)), g = geos[o.g], b = g.boundingBox.clone().applyMatrix4(m); return { k, m, g, b, c: b.getCenter(V()), n: o.n, s: o.s, tri: g.index.count / 3 }; });
  const utilises = new Set();
  const racine = new T.Group(), pieces = []; let P;
  const piece = (nom, src, ex, mode = '') => { P = new T.Group(); const et = (ETAPES[nom] || []).map(e => V(...e)); P.userData = { nom, src, et, ex: et.reduce((a, b) => a.add(b), V()), mode }; racine.add(P); pieces.push(P); return P; };
  const pose = (geo, mat, m) => { const e = new T.Mesh(geo, mats[mat]); if (m) { e.matrixAutoUpdate = false; e.matrix.copy(m); } P.add(e); return e; };
  const MIR = new T.Matrix4().makeScale(-1, 1, 1).setPosition(L, 0, 0);
  const billes = []; // un repere par roulement 625, son axe est Y
  const off = (i, mat, d = [0, 0, 0], miroir) => { utilises.add(i.k); const m = new T.Matrix4().makeTranslation(...d).multiply(i.m); if (i.n == 'roulement-bague-ext') billes.push([P, m]); return pose(i.g, mat, miroir ? MIR.clone().multiply(m) : m); };
  // piece deja a sa place dans le repere de la machine (profiles perces)
  const monde = (nom, mat, m) => pose(geos[meta.m[nom]], mat, m);
  // plusieurs formes reunies en une seule, avec leurs vraies normales
  const fusion = l => { const p = [], n = [], x = [], v = V(); for (const [g, y] of l) { const o = p.length / 3, a = g.attributes; for (let i = 0; i < a.position.count; i++) { v.fromBufferAttribute(a.position, i); p.push(v.x, v.y + y, v.z); n.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)); } for (const k of g.index.array) x.push(k + o); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setIndex(x); g.userData.normales = true; return g; };
  // ce qui relie un galet a son axe, d'apres la nomenclature de la CR-10 : deux roulements 625ZZ et une rondelle M5 entre les deux
  const moyeu = fusion([...[-3, 3].flatMap(y => [[geos[12], y], [geos[17], y], [geos[11], y + 2], [geos[15], y - 2]]), [geos[9], 0]]);
  const debout = new T.Matrix4().makeRotationX(Math.PI / 2), renverse = new T.Matrix4().makeRotationX(-Math.PI / 2);
  // --- formes simples
  // plaque claire aux deux bouts d'un moteur, coins coupes, comme sur les images de Lenny
  const flasque = (c, a, b, axe = 'z') => { // quatre trous a l'entraxe de 31
     const r = 21, k = 4, s = new T.Shape([[-r + k, -r], [r - k, -r], [r, -r + k], [r, r - k], [r - k, r], [-r + k, r], [-r, r - k], [-r, -r + k]].map(q => new T.Vector2(...q))), m = axe == 'z' ? new T.Matrix4().makeTranslation(c[0], c[1], a) : new T.Matrix4().makeTranslation(c[0], b, c[1]).multiply(new T.Matrix4().makeRotationX(Math.PI / 2)); for (const x of [-15.5, 15.5]) for (const y of [-15.5, 15.5]) trou(s, x, y, 1.62); return plat('culasse', s, b - a, m); };
  const boite = (mat, a, b) => { const e = pose(new T.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]), mat); e.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return e; };
  const cyl = (mat, r, h, x, y, z, axe = 'z', n = 28, r2 = r) => { const g = new T.CylinderGeometry(r2, r, h, n); if (axe == 'z') g.rotateX(Math.PI / 2); if (axe == 'x') g.rotateZ(-Math.PI / 2); const e = pose(g, mat); e.position.set(x, y, z); return e; };
  const vis = (x, y, z, axe = 'z', r = 4.2, h = 3) => { cyl('acier', r, h, x, y, z, axe, 20); };
  const forme = pts => { const s = new T.Shape(); pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); return s; };
  const plat = (mat, s, ep, m, bis = 0) => pose(new T.ExtrudeGeometry(s, { depth: ep, bevelEnabled: bis > 0, bevelSize: bis, bevelThickness: bis, bevelSegments: 2, curveSegments: 20 }), mat, m);
  const mXZ = y => new T.Matrix4().set(1, 0, 0, 0, 0, 0, -1, y, 0, 1, 0, 0, 0, 0, 0, 1); // dessin en X,Z, epaisseur vers -Y
  const mYZ = x => new T.Matrix4().set(0, 0, 1, x, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1); // dessin en Y,Z, epaisseur vers +X
  const trou = (s, x, y, r) => { const h = new T.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(h); };
  const bague = (mat, r, ri, z0, z1, x, y, n = 28) => { const s = new T.Shape(); if (n < 12) { for (let i = 0; i < n; i++) s[i ? 'lineTo' : 'moveTo'](r * Math.cos(i * 2 * Math.PI / n), r * Math.sin(i * 2 * Math.PI / n)); } else s.absarc(0, 0, r, 0, Math.PI * 2); trou(s, 0, 0, ri); return plat(mat, s, z1 - z0, new T.Matrix4().makeTranslation(x, y, z0)); };
  // rondelle M5 de 0,6 d'axe Y
  const bagueY = (x, z, y0, y1) => { const s = new T.Shape(); s.absarc(0, 0, 5.1, 0, Math.PI * 2); trou(s, 0, 0, 2.65); return plat('acier', s, y1 - y0, new T.Matrix4().makeTranslation(x, y1, z).multiply(new T.Matrix4().makeRotationX(Math.PI / 2))); };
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
  const dedans = (i, a) => i.c.x > a[0] && i.c.x < a[1] && i.c.y > a[2] && i.c.y < a[3] && i.c.z > a[4] && i.c.z < a[5];
  const mat = i => /^galet/.test(i.n) ? 'galet' : /^(vis|ecrou|rondelle|roulement|flasque|entretoise)/.test(i.n) ? 'acier' : /^moteur/.test(i.n) ? 'moteur' : 'plaque';
  const s5 = inst.filter(i => i && i.s == 5 && ![343, 344, 493].includes(i.k));

  // ===== base =====
  const RX = [112, 282];
  piece('Profilés de côté', 'CAO', [0, 0, -60]);
  monde('cote-g', 'alu'); monde('cote-d', 'alu');
  piece('Traverses du cadre', 'CAO', [0, 0, -60]);
  for (let i = 1; i < 6; i++) monde('traverse-' + i, 'alu');
  // les quatre trous du bras n'existent que sur la version modifiee
  const pleine = monde('traverse-0', 'alu'), percee = monde('traverse-0-percee', 'alu'); pleine.userData.mode = 'av'; percee.userData.mode = 'ap';
  piece('Les deux rails du plateau', 'CAO', [0, 0, 0]);
  monde('rail-g', 'alu'); monde('rail-d', 'alu');
  for (const [nom, y0, sens] of [['Tôle avant', 0, -1], ['Tôle arrière', PR + 3, 1]]) {
    piece(nom, 'Word', [0, 110 * sens, 0]);
    const t = forme([[108, -21], [306, -21], [306, 20], [289, 20], [270, -4], [144, -4], [125, 20], [108, 20]]); for (const x of RX) for (const z of [-10, 10]) trou(t, x + 10, z, 2.2); if (sens > 0) for (const x of [202, 218]) trou(t, x, -10, 2.6); // vis du support moteur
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
  for (const [x, y] of PIEDS) monde('ecrou-rainure', 'acier', new T.Matrix4().makeTranslation(x, y, 0));
  piece('Plaques sous les angles', 'CAO', [0, 0, -95]);
  const angles = inst.filter(i => i && i.s == 0 && i.k >= 241 && i.k <= 260), poseAngle = i => off(i, /^plaque-angle/.test(i.n) ? 'noir' : 'acier', [i.c.x > 200 ? 14 : 0, i.c.y > 250 ? PR - 500 : 0, 0]);
  angles.filter(i => /^plaque-angle/.test(i.n)).forEach(poseAngle);
  piece('Vis des plaques d\'angle', 'CAO'); angles.filter(i => !/^plaque-angle/.test(i.n)).forEach(poseAngle);

  // ===== plateau =====
  // plateau de 310 x 310 pose sur quatre ressorts et regle par quatre molettes, comme sur la CR-10
  const PX = L / 2, PY = 270, GX = [RX[0] - 9.9, RX[1] + 29.9], GY = [195, 269, 343];
  piece('Plateau chauffant', 'Word'); monde('plateau', 'plateau');
  for (const [x, y] of [[0, -152], [0, 152], [-152, 0], [152, 0]]) cyl('acier', 2, 1.6, PX + x, PY + y, 47.85);
  piece('Vis du plateau', 'Word'); monde('vis-plateau', 'acier');
  piece('Ressorts du plateau', 'Word'); monde('ressorts', 'acier');
  piece('Molettes de réglage', 'Word'); monde('molettes', 'noir');
  piece('Chariot du plateau', 'Word'); monde('chariot-plateau', 'plaque');
  piece('Galets du plateau', 'CAO', [0, 0, 55]);
  // empilage : vis M5x30 par dessous, galet avec ses deux roulements, entretoise (excentrique a droite), chariot perce, rondelle, ecrou frein
  const axes = f => GX.forEach((x, i) => GY.forEach(y => f(x, y, i)));
  axes((x, y) => { const i = inst[24], m = debout.clone().setPosition(x, y, 10); off(i, 'galet', [x - i.c.x, y - i.c.y, 10 - i.c.z]); pose(moyeu, 'acier', m); for (const k of [-3, 3]) billes.push([P, m.clone().multiply(new T.Matrix4().makeTranslation(0, k, 0))]); });
  piece('Vis des galets', 'Montage', [0, 0, 22]); axes((x, y) => pose(geos[19], 'acier', renverse.clone().setPosition(x, y, 18.125)));
  piece('Entretoises des galets', 'Montage', [0, 0, 75]); axes((x, y, i) => i ? monde('excentrique', 'acier', new T.Matrix4().makeTranslation(x, y, 15.5)) : bague('acier', 4, 2.75, 15.5, 23.85, x, y));
  piece('Écrous des galets', 'Montage', [0, 0, 125]); axes((x, y) => { bague('acier', 5, 2.6, 26.85, 27.45, x, y); bague('acier', 4.6, 2.5, 27.45, 31.35, x, y, 6); });

  // ===== axe Y =====
  // moteur couche derriere le cadre, courroie a la verticale au milieu : elle est accrochee dans deux encoches du chariot
  piece('Moteur du plateau (axe Y)', 'CAO'); monde('moteur-y', 'moteur'); monde('moteur-y-alu', 'culasse');
  piece('Support du moteur Y', 'Word'); monde('support-y', 'plaque'); monde('support-y-vis', 'acier');
  // tendeur en U : deux roulements a collerette F624ZZ sur une vis M4x50
  piece('Tendeur de courroie', 'Word'); monde('tendeur-y', 'plaque'); monde('tendeur-y-acier', 'acier');
  for (const [x, s] of [[204.5, -1], [209.5, 1]]) monde('roulement-f624zz', 'acier', new T.Matrix4().makeRotationY(s * Math.PI / 2).setPosition(x, 31, 13));
  piece('Poulie du moteur Y', 'CAO'); monde('poulie-y', 'acier');
  piece('Courroie du plateau', 'Word'); monde('courroie-y', 'courroie'); monde('serre-y', 'laiton');
  // fin de course Y : le bord arriere du chariot appuie dessus en bout de course
  piece('Fin de course Y', 'CAO'); monde('fdc-y', 'boitier'); monde('fdc-y-support', 'plaque'); monde('fdc-y-acier', 'acier');

  // ===== portique =====
  piece('Montants', 'CAO', [0, 0, 60]);
  monde('montant-g', 'alu'); monde('montant-d', 'alu');
  piece('Traverse du haut', 'CAO', [0, 0, 190]); monde('haut', 'alu');
  piece('Équerres du haut', 'Word', [0, 0, 130]);
  for (const m of [0, 1]) { const x = a => m ? L - a : a, o = (a, b) => [Math.min(x(a), x(b)), Math.max(x(a), x(b))]; let [p, q] = o(40, 43); { const s = forme([[YP + 1, 514], [YP + 19, 514], [YP + 19, 538], [YP + 1, 538]]); trou(s, YP + 10, 523, 2.1); plat('plaque', s, 3, mYZ(p)); }[p, q] = o(43, 64); { const s = forme([[p, YP + 1], [q, YP + 1], [q, YP + 19], [p, YP + 19]]); trou(s, x(54), YP + 10, 2.1); plat('plaque', s, 3, new T.Matrix4().makeTranslation(0, 0, 535)); } cyl('acier', 3.6, 2.4, x(44.2), YP + 10, 523, 'x', 20); cyl('acier', 3.6, 2.4, x(54), YP + 10, 533.8, 'z', 20); filetage(2, 0, 11, vers3(m ? 'x' : '-x', x(43), YP + 10, 523)); filetage(2, 0, 11, vers3('z', x(54), YP + 10, 535)); }
  for (const g of [1, 0]) { piece(g ? 'Équerre en T gauche' : 'Équerre en T droite', 'CAO', [g ? -90 : 90, 0, 0]); inst.filter(i => i && i.s >= 3 && i.s <= 18 && i.s != 5 && i.c.x > 380 && i.c.z < 60).forEach(i => g && /^equerre-t/.test(i.n) ? monde('equerre-t-g', 'plaque') : off(i, /^equerre-t/.test(i.n) ? 'plaque' : 'acier', [14, -2, 0], !!g)); }
  piece('Fin de course Z', 'CAO'); monde('fdc-z', 'boitier'); monde('fdc-z-vis', 'acier');

  // ===== axe Z : un seul moteur, a gauche =====
  const YX = 211; const bas = s5.filter(i => i.b.max.z < 95 && i.c.x < 60 && ![343, 344].includes(i.k)), haut = s5.filter(i => i.c.z > 545 && i.c.x < 60);
  piece('Moteur Z', 'CAO'); bas.forEach(i => { if (!/^accouplement/.test(i.n)) off(i, /^support-moteur-z/.test(i.n) ? 'plaque' : mat(i), [0, -2, 0]); }); flasque([20.4, 329.6], .37, 7.97); flasque([20.4, 329.6], 26.12, 34.12);
  piece('Accouplement Z', 'CAO'); off(inst[349], 'acier', [0, -2, 0]);
  piece('Vis trapézoïdale Z', 'CAO'); off(inst[494], 'acier', [0, -2, -12]);
  piece('Palier haut', 'Word'); monde('palier-haut', 'plaque', new T.Matrix4().makeTranslation(0, YP + 20, 538)); monde('roulement-f688zz', 'acier', new T.Matrix4().makeTranslation(20.4, 329.6, 552)); // un roulement F688ZZ guide le haut de la vis

  // ===== axe X =====
  const D = [0, -2, 177], sansCapot = i => ![476, 482].includes(i.k) && !(i.k >= 712 && i.k <= 721);
  piece('Profilé de l\'axe X', 'CAO', [0, -80, 0]); monde('axe-x-long', 'alu');
  // courroie dans les rainures du profile, accrochee aux deux pattes du chariot de la tete ; a droite elle tourne sur deux roulements F688ZZ
  piece('Courroie de l\'axe X', 'Word'); monde('courroie-x', 'courroie'); monde('serre-x', 'laiton');
  piece('Tendeur de l\'axe X', 'Word'); monde('tendeur-x', 'plaque'); monde('tendeur-x-acier', 'acier');
  for (const [y, s] of [[269.25, 1], [274.25, -1]]) monde('roulement-f688zz', 'acier', new T.Matrix4().makeRotationX(s * Math.PI / 2).setPosition(442.72, y, 424.97));
  const g = s5.filter(i => sansCapot(i) && i.k != 495 && i.k != 494 && dedans(i, [-80, 130, 150, 420, 190, 335]) && i.c.y > 256);
  const estE = i => i.k >= 456 && i.k <= 479, dX = i => i.k >= 480 && i.k <= 492;
  piece('Plaque du moteur X', 'CAO', [-110, -60, 0]); g.filter(i => !estE(i) && !dX(i) && ![352, 455].includes(i.k) && i.c.y < 289).forEach(i => off(i, mat(i), D));
  piece('Galets côté gauche', 'CAO', [-110, -20, 0]); g.filter(i => !estE(i) && !dX(i) && ![352, 455].includes(i.k) && i.c.y >= 289).forEach(i => off(i, mat(i), D));
  bagueY(50.7, 425.4, 314.95, 315.55);
  piece('Moteur X', 'CAO', [-150, 60, 0]); g.filter(i => i.k == 480).forEach(i => off(i, 'moteur', D)); { flasque([-25.3, 425.95], 284.75, 292.75, 'y'); flasque([-25.3, 425.95], 317.15, 324.75, 'y'); }
  piece('Poulie du moteur X', 'CAO'); g.filter(i => i.k == 481).forEach(i => off(i, 'acier', D));
  // fin de course : son levier depasse du capot, le chariot de la tete vient appuyer dessus
  piece('Fin de course X', 'CAO'); for (const k of [476, 483, 484]) off(inst[k], k == 476 ? 'boitier' : 'acier', [-7.4, -4.1, 177]);
  // quatre vis longues par l'arriere : elles traversent le moteur et la plaque puis se vissent dans les plots du capot
  const VX = [-15.5, 15.5].flatMap(x => [-15.5, 15.5].map(z => [x, z]));
  piece('Vis du moteur X et du capot', 'Montage'); for (const [x, z] of VX) chc(vers3('-y', -25.3 + x, 324.8, 425.95 + z), 3, 52);
  // capot du moteur X : ferme devant, une fenetre cote chariot laisse passer le levier du fin de course
  piece('Capot du moteur X', 'CAO'); monde('capot-x', 'noir');
  piece('Équerre de l\'extrudeur', 'CAO', [-60, 100, 0]); off(inst[352], 'plaque', D);
  piece('Moteur de l\'extrudeur', 'CAO', [-30, 170, 0]); off(inst[455], 'moteur', D); { const i = inst[455], x = i.c.x; flasque([x, 344.95], 427, 434.6); flasque([x, 344.95], 459, 466.97); }
  piece('Extrudeur', 'CAO', [-30, 170, 60]); s5.filter(i => estE(i) && i.k != 476 && i.c.y > 290).forEach(i => off(i, [457, 462].includes(i.k) ? 'extru' : /^(vis|rondelle|ressort|raccord|pignon)/.test(i.n) ? 'acier' : 'extru', D));

  const d = s5.filter(i => sansCapot(i) && i.k != 495 && dedans(i, [300, 440, 150, 420, 190, 335]) && !(i.c.x > 396 && i.c.y < 281 && i.k > 700));
  piece('Plaque de guidage droite', 'CAO', [110, -60, 0]); d.filter(i => i.c.y < 289).forEach(i => off(i, mat(i), [14, -2, 177]));
  piece('Galets côté droit', 'CAO', [110, -20, 0]); d.filter(i => i.c.y >= 289).forEach(i => off(i, mat(i), [14, -2, 177]));

  // ===== tete =====
  const C = [37, -2, 177], tete = s5.filter(i => dedans(i, [130, 212, 150, 420, 190, 335]) && ![495, 597, 598, 605, 606, 607, 608, 609, 610].includes(i.k) && i.c.y > 262);
  piece('Chariot de la tête', 'CAO', [0, -150, 0]); monde('chariot-tete', 'plaque'); tete.filter(i => i.k != 496 && (i.c.y < 275 && !/^(galet|roulement|flasque|rondelle-m5$)/.test(i.n))).forEach(i => off(i, mat(i), C)); off(inst[594], 'acier', C); bagueY(207.8, 405.7, 254.8, 255.4);
  piece('Galets de la tête', 'CAO', [0, -115, 0]); tete.filter(i => i.k != 496 && !(i.c.y < 275 && !/^(galet|roulement|flasque|rondelle-m5$)/.test(i.n))).forEach(i => off(i, mat(i), C));
  piece('Buse et corps de chauffe', 'CAO', [0, -210, 0]); inst.filter(i => i && i.s == 22 && i.k != 762 ).forEach(i => off(i, /^buse/.test(i.n) ? 'laiton' : 'acier', C));
  piece('Ventilateur', 'CAO', [0, -270, 0]); { off(inst[598], 'noir', C); }
  piece('Patte du ventilateur', 'Word'); monde('patte-ventilo', 'plaque');
  piece('Vis du ventilateur', 'Montage'); monde('vis-ventilo', 'acier');
  piece('Bloc à côté de la tête', 'Word', [-45, -190, 30]); boite('plaque', [176, 232, 418], [204, 255.35, 428]); cyl('blanc', 8.4, 20, 190, 238, 438); cyl('brun', 4, 8, 185.8, 238, 452); cyl('brun', 4.5, 12.5, 194.4, 238, 454.25);

  // ===== boitiers =====
  const BX = -262, BY = 40, BZ = -44, B = (pts) => forme(pts.map(([y, z]) => [BY + y, BZ + z])), pente = Math.atan2(56, 68);
  const surPente = (w, t, sort = 0) => { const n = [-Math.sin(pente), Math.cos(pente)]; return new T.Matrix4().set(1, 0, 0, BX + w, 0, Math.cos(pente), n[0], BY + 68 * t + n[0] * sort, 0, Math.sin(pente), n[1], BZ + 48 + 56 * t + n[1] * sort, 0, 0, 0, 1); };
  const arr = (x0, y0, w, h, r) => { const s = new T.Shape(); s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r); s.lineTo(x0 + w, y0 + h - r); s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h); s.lineTo(x0 + r, y0 + h); s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
  // quatre fixations de la carte mere, a la place des trous de la carte
  const FIX = [[300, 15.5], [13.5, 72.5], [12.5, 397.5], [299.5, 398]].map(([a, b]) => [BX + 20 + (a - 1) * 85 / 330, BY + 253.5 - (b - 2) * 105 / 407]);
  // cotes du boitier : aeration, fentes et prise percees a travers la tole
  const AER = []; for (const z of [72, 36]) for (let r = 0; r < 5; r++) for (let c = 0; c < 31; c++) AER.push([78 + c * 6.2 + (r % 2) * 3.1, z + r * 5, 1.75]);
  const mur = (x, ronds, rects = []) => { const s = B([[0, 0], [0, 48], [68, 104], [300, 104], [300, 0]]); for (const [y, z, r] of ronds) trou(s, BY + y, BZ + z, r); for (const [a, b, c, d] of rects) { const h = new T.Path(); h.moveTo(BY + a, BZ + c); h.lineTo(BY + a, BZ + d); h.lineTo(BY + b, BZ + d); h.lineTo(BY + b, BZ + c); s.holes.push(h); } pose(new T.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false, curveSegments: 6 }), 'boitier', mYZ(BX + x)); };
  const coque = v => { if (v == 'ap') { mur(0, AER); mur(123, [...AER, [57, 19, 2.6], [222, 19, 2.6]], [[126, 152, 97, 100.5], [157, 165, 97, 100.5], [104, 118, 16, 27]]); } else { mur(0, []); mur(123, [75, 224].flatMap(y => [21, 46].map(z => [y, z, 2.3]))); } { const s = forme([[BX + 2, BY], [BX + 123, BY], [BX + 123, BY + 300], [BX + 2, BY + 300]]); for (const c of FIX) trou(s, ...c, 2.9); plat('boitier', s, 2, new T.Matrix4().makeTranslation(0, 0, BZ)); } boite('boitier', [BX + 2, BY, BZ + 2], [BX + 123, BY + 2, BZ + 48]); boite('boitier', [BX + 2, BY + 298, BZ + 2], [BX + 123, BY + 300, BZ + 104]); };
  // facade de 2 mm avec une vraie ouverture ; l'ecran s'y encastre, a fleur, avec 0,3 mm de jeu
  const ECR = { av: [11, 36, 72, 42, .5], ap: [13, 8, 99, 71, 11] };
  const pan = v => { const s = arr(.05, 0, 124.9, 88.1, .1), [x, y, l, h, r] = ECR[v]; s.holes.push(arr(x - .3, y - .3, l + .6, h + .6, r + .3)); if (v == 'av') trou(s, 66, 17, 3.5); plat('face', s, 2, surPente(0, 0, -1.85)); };
  const ecran = v => { plat('ecran', arr(...ECR[v]), 2, surPente(0, 0, -1.85)); for (const [k, m] of [['circuit', 'circuit'], ['noir', 'noir'], ['blanc', 'connecteur'], ['dore', 'laiton'], ['acier', 'acier']]) if (`ecran-${v}-${k}` in meta.m) monde(`ecran-${v}-${k}`, m); };
  // module monte par l'interieur : goujons soudes derriere la facade, entretoises, ecrous
  const serrage = v => { piece('Entretoises de l\'écran', 'Montage', null, v); monde(`ecran-${v}-entretoises`, 'acier'); piece('Écrous de l\'écran', 'Montage', null, v); monde(`ecran-${v}-ecrous`, 'acier'); };
  const LG = [-190, -30, 60];
  piece('Boîtier d\'origine', 'Word', LG, 'av'); coque('av'); pan('av'); monde('ecran-av-goujons', 'acier');
  piece('Dessus du boîtier d\'origine', 'Word', [-190, -30, 190], 'av'); boite('dessus', [BX, BY + 68, BZ + 104], [BX + 125, BY + 300, BZ + 105.6]);
  piece('Petit écran', 'Word', [-190, -110, 130], 'av'); ecran('av'); serrage('av');
  piece('Molette', 'Word', [-190, -150, 100], 'av'); { const m = surPente(66, 0, 0); const a = pose(new T.CylinderGeometry(9, 10.5, 5, 32).rotateX(Math.PI / 2), 'acier', m.clone().multiply(new T.Matrix4().makeTranslation(0, 17, 3))); pose(new T.CylinderGeometry(6, 7, 15, 24).rotateX(Math.PI / 2), 'acier', m.clone().multiply(new T.Matrix4().makeTranslation(0, 17, 12))); }
  piece('Boîtier', 'Word', LG, 'ap'); coque('ap'); pan('ap'); monde('ecran-ap-goujons', 'acier');
  monde('prise-usb', 'prise');
  piece('Dessus du boîtier', 'Word', [-190, -30, 190], 'ap'); boite('dessus', [BX, BY + 68, BZ + 104], [BX + 125, BY + 300, BZ + 106]);
  piece('Grand écran tactile', 'Word', [-190, -130, 130], 'ap'); ecran('ap'); serrage('ap');
  piece('Entretoises de la carte mère', 'Montage'); monde('carte-entretoises', 'acier');
  piece('Vis de la carte mère', 'Montage'); monde('carte-vis', 'acier');
  // carte 85 x 105, meme implantation que la capture du dossier ; le module Wi-Fi s'enfiche dessus dans la version modifiee
  piece('Carte mère', 'Word', [-190, -30, 120]);
  for (const [k, m] of [['circuit', 'circuit'], ['connecteurs', 'connecteur'], ['broches', 'laiton'], ['noir', 'noir'], ['radiateurs', 'alu'], ['metal', 'acier'], ['marques', 'trou'], ['borniers', 'bornier'], ['bornes', 'acier']]) monde('carte-' + k, m);
  piece('Connecteur du module Wi-Fi', 'Word', [-190, -30, 120], 'ap'); monde('wifi-prise', 'noir');
  piece('Module Wi-Fi', 'Word', [-190, -30, 120], 'ap'); monde('wifi', 'module'); monde('wifi-puces', 'noir'); monde('wifi-dore', 'laiton'); monde('wifi-texte', 'connecteur');

  // ===== camera et scanner =====
  // d'apres les diapos 9 et 10 du projet U34 : bras en L mecano-soude, platine a quatre vis longues, te qui coulisse dans la rainure, rotule, embouts filetes
  const RAL = 45, SX = 82, YB = -64.5 - RAL, ZC = -10, ZR = 23.5, RO = 50; // rallonge du bras pour laisser avancer le plateau avec une piece imprimee dessus, axe du bras, axe du montant vertical, milieu de la rainure, vis de la rotule, centre de la rotule
  const VB = [-15, 15].flatMap(x => [-6.3, 6.3].map(z => [SX + x, ZC + z]));
  piece('Bras mécano-soudé', 'Word', [], 'ap');
  { // deux flancs en L, un gousset et une ame entre les deux
    const f = forme([[-8, ZC - 7.5], [-70.5 - RAL, ZC - 7.5], [-72 - RAL, ZC - 6], [-72 - RAL, 27], [-57 - RAL, 27], [-57 - RAL, ZC + 7.5], [-8, ZC + 7.5]]); trou(f, YB, ZR, 2.6);
    plat('support', f, 4.5, mYZ(SX - 7)); plat('support', f, 4.5, mYZ(SX + 2.5));
    // ame soudee entre les deux flancs : elle evite que le bras parte sur le cote
    plat('support', forme([[-22.5, ZC - 7.5], [-57 - RAL, ZC - 7.5], [-57 - RAL, ZC + 7.5], [-22.5, ZC + 7.5]]), 5, mYZ(SX - 2.5));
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

  piece('Socle de la rotule', 'Word', [], 'ap');
  { const r = 15.5, a = Math.asin(4.9 / r), b = new T.Shape(); for (let i = 0; i < 4; i++) b.absarc(0, 0, r, i * Math.PI / 2 + a, (i + 1) * Math.PI / 2 - a); plat('acier', b, 12, new T.Matrix4().makeTranslation(SX, YB, 28));
    // deux oreilles de chaque cote du bras, puis la coupelle de la rotule
    const o = new T.Shape(); o.moveTo(YB + 7.5, 28); o.lineTo(YB + 7.5, ZR); o.absarc(YB, ZR, 7.5, 0, -Math.PI, true); o.lineTo(YB - 7.5, 28); trou(o, YB, ZR, 2.6); plat('acier', o, 4, mYZ(SX - 11.1)); plat('acier', o, 4, mYZ(SX + 7.1));
    const c = []; for (let i = 0; i <= 8; i++) { const t = i * Math.PI / 18; c.push([9.6 * Math.sin(t), RO - 9.6 * Math.cos(t)]); } c.push([11.2, 48.3], [11.2, 40], [0, 40]); tourne('acier', c, new T.Matrix4().makeTranslation(SX, YB, 0)); }
  piece('Vis de la rotule', 'Word', [], 'ap'); chc(vers3('-x', SX + 11.1, YB, ZR), 5, 28);
  piece('Écrou de la rotule', 'Word', [], 'ap'); ecrou(vers3('-x', SX - 11.1, YB, ZR).multiply(new T.Matrix4().makeRotationZ(Math.PI / 6)), 5, 4);
  piece('Bague de serrage', 'Word', [], 'ap'); tourne('acier', [[11.3, 40.1], [12.5, 40.1], [12.5, 51.3], [11.8, 52], [9.4, 52], [9.75, 49.2], [11.3, 49.2], [11.3, 40.1]], new T.Matrix4().makeTranslation(SX, YB, 0));

  // au-dessus de la rotule tout suit l'inclinaison de la plaque ; d = montee dans cet axe pour l'eclate
  const vers = (nom, d, mode) => { piece(nom, 'Word', [], mode); const h = new T.Group(); h.position.set(SX, YB, RO); h.rotation.set(-.1, 0, -Math.atan2(PX - SX, PY - YB), 'ZYX'); P.add(h); const u = P.userData; u.et = [V(0, -100, 0), V(), V(0, 0, d).applyEuler(h.rotation).add(V(0, 0, 72))]; u.ex = u.et[0].clone().add(u.et[2]); return f => { const avant = P; P = h; f(); P = avant; }; };
  const Z0 = 14.5, Z1 = 21.5, EC = [24, 1], ES = [-24, -1], ici = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z); // dessous et dessus de la plaque, embouts camera et scanner
  vers('Rotule', 0, 'ap')(() => { pose(new T.SphereGeometry(9.5, 32, 22), 'acier'); filetage(3, 8.6, 14.4, ici(0, 0, 0)); });
  vers('Écrous des embouts', 17, 'ap')(() => { for (const [x, y] of [EC, ES]) ecrou(ici(x, y, Z0 - 4), 7.2, 4); });
  vers('Plaque de montage', 36, 'ap')(() => {
    const s = new T.Shape(), x = 48, y = 32, r = 6; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    trou(s, ...EC, 3.8); trou(s, ...ES, 3.8); plat('noir', s, Z1 - Z0, ici(0, 0, Z0));
    const b = q => { const c = forme([[-15.5, -17], [15.5, -17], [15.5, 17], [-15.5, 17]]); trou(c, 0, 0, q); return c; }; plat('noir', b(6.8), 3, ici(0, 0, 7.6)); plat('noir', b(3.1), Z0 - 10.6, ici(0, 0, 10.6));
  });
  vers('Embouts filetés', 68, 'ap')(() => { filetage(3.7, Z0 - 5.5, Z1 + 12, ici(...EC, 0), 1.3); filetage(3.7, Z0 - 5.5, Z1 + 8, ici(...ES, 0), 1.3); });
  vers('Caméra', 108, 'ap')(() => { const z = Z1 + 4; boiteTaraudee('noir', [4, -8, z], [44, 10, z + 42], ...EC, 4.1, 11); boite('noir', [8, 10, z + 4], [40, 12.5, z + 38]); cyl('noir', 12, 5, 24, 15, z + 21, 'y'); cyl('noir', 7.5, 5.5, 24, 20.25, z + 21, 'y'); cyl('noir', 5.4, 4.5, 24, 25.25, z + 21, 'y'); cyl('acier', 4, .3, 24, 27.6, z + 21, 'y'); });
  vers('Scanner laser', 108, 'ap')(() => { boiteTaraudee('noir', [-44, -30, Z1], [-4, 28, Z1 + 34], ...ES, 4.1, 11); boite('plateau', [-37, 27.6, Z1 + 7], [-11, 28.5, Z1 + 27]); cyl('bleu', 4, 1, -24, -8, Z1 + 34.4); });
  // champ du scanner : le volume couvert depuis la fenetre du scanner, avec la grille de mesure au bout, juste au-dessus du plateau
  piece('Champ du scanner', 'Word', [], 'ap'); { const q = P.userData, s = pieces.find(p => p.userData.nom == 'Scanner laser').userData; q.et = s.et.map(e => e.clone()); q.ex = s.ex.clone();
    const W = [[57.6, -67.4, 76.5], [81, -75.2, 76.5], [81.4, -73.6, 94.4], [58, -65.8, 94.4]].map(e => V(...e)), loin = V(69.5 + .3735 * 400, -70.6 + .9277 * 400, 0), F = [[-95, 48], [95, 48], [95, 178], [-95, 178]].map(([l, z]) => V(loin.x + .9277 * l, loin.y - .3735 * l, z));
    // le volume : plus dense pres du scanner
    const pts = [], c = []; const tri = (...l) => { for (const [v, a] of l) { pts.push(v.x, v.y, v.z); c.push(1, 1, 1, a); } };
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tri([W[i], .8], [F[i], .25], [F[j], .25], [W[i], .8], [F[j], .25], [W[j], .8]); } tri([F[0], .5], [F[1], .5], [F[2], .5], [F[0], .5], [F[2], .5], [F[3], .5]);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4)); const vol = new T.Mesh(g, mats.champ); vol.userData.passif = true; vol.renderOrder = 5; P.add(vol);
    // les traits : quatre aretes, le cadre et la grille de 12 sur 8
    const fil = (a, b, r) => { const d = b.clone().sub(a), e = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 8), mats.laser); e.position.copy(a).add(b).multiplyScalar(.5); e.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); e.userData.passif = true; e.renderOrder = 6; P.add(e); }, entre = (a, b, k) => a.clone().lerp(b, k);
    for (let i = 0; i < 4; i++) { fil(W[i], F[i], .6); fil(F[i], F[(i + 1) % 4], .9); } for (let k = 1; k < 8; k++) fil(entre(F[0], F[3], k / 8), entre(F[1], F[2], k / 8), .45); for (let k = 1; k < 12; k++) fil(entre(F[0], F[1], k / 12), entre(F[3], F[2], k / 12), .45); }
  pieces.at(-1).userData.champ = true;

  // neuf billes dans chaque roulement 625
  { const q = new Map(); for (const [p, m] of billes) q.set(p, [...(q.get(p) || []), m]); const g = new T.SphereGeometry(1.25, 8, 6); for (const [p, l] of q) { const im = new T.InstancedMesh(g, mats.acier, l.length * 9); l.forEach((m, k) => { for (let j = 0; j < 9; j++) { const a = j * Math.PI * 2 / 9; im.setMatrixAt(k * 9 + j, m.clone().multiply(new T.Matrix4().makeTranslation(5.25 * Math.cos(a), 0, 5.25 * Math.sin(a)))); } }); p.add(im); } }
  for (const p of pieces) if (/^(Accouplement Z|Poulie du moteur [XY]|Buse et corps)/.test(p.userData.nom)) p.traverse(k => { if (k.material === mats.acier) k.material = mats.plateau; });
  const NOTES = {
    'Capot du moteur X': 'Boîte creuse qui cache la poulie et le fin de course. Une ouverture sur le côté laisse passer le levier. Le moteur est juste derrière la plaque.',
    'Fin de course X': 'Petit interrupteur qui indique à la machine que la tête est arrivée au bout de l\'axe X.',
    'Bras mécano-soudé': 'Le tenon en T au dos suit la forme de la rainure du profilé avec un petit jeu. Le bras coulisse puis quatre vis longues et quatre écrous le bloquent. Une âme soudée entre les deux flancs le rigidifie.',
    'Caméra': 'Elle filme l\'impression. Un trou fileté dessous : elle se visse sur son embout.', 'Scanner laser': 'Il mesure la forme de la pièce pendant l\'impression. Un trou fileté dessous : il se visse sur son embout.',
    'Embouts filetés': 'Ils traversent la plaque de montage et sont bloqués par un écrou dessous.',
    'Galets du plateau': 'Dans chaque galet, deux roulements 625 et une rondelle M5 font le lien entre la roue et la vis. La roue tourne, la vis reste fixe.',
    'Tendeur de courroie': 'La courroie tourne sur deux roulements à collerette montés sur une vis M4. On le fait glisser pour tendre la courroie.',
    'Pieds': 'Une vis par dessous traverse chaque pied et se prend dans un écrou logé dans la rainure du profilé.',
    'Palier haut': 'Un roulement guide le haut de la vis trapézoïdale.',
    'Molettes de réglage': 'On les tourne à la main pour mettre le plateau à niveau. Les ressorts le poussent vers le haut.',
    'Ressorts du plateau': 'Ils poussent le plateau vers le haut pendant que les molettes le tirent vers le bas.',
    'Courroie de l\'axe X': 'Elle passe dans les rainures du profilé. Ses deux bouts sont accrochés au chariot de la tête.',
    'Courroie du plateau': 'Ses deux bouts sont accrochés dans les encoches du chariot.',
    'Tendeur de l\'axe X': 'On le fait glisser dans la rainure du profilé pour tendre la courroie puis on serre les deux vis.',
    'Fin de course Y': 'Il indique à la machine que le plateau est arrivé au bout.', 'Fin de course Z': 'Il indique à la machine que la buse est en bas.',
    'Entretoises de la carte mère': 'Quatre entretoises M3 vissées par dessous. La carte ne touche pas la tôle du boîtier.',
    'Grand écran tactile': 'Il se monte par l\'intérieur du boîtier. Sa carte se pose sur quatre goujons soudés derrière la façade et aucune vis ne se voit de devant.',
    'Petit écran': 'Il se monte par l\'intérieur du boîtier. Sa carte se pose sur quatre goujons soudés derrière la façade et porte aussi le bouton de la molette.',
    'Écrous de l\'écran': 'Quatre écrous M3 serrent la carte de l\'écran contre les entretoises.',
    'Entretoises de l\'écran': 'Elles laissent la place de l\'afficheur entre la façade et la carte.',
    'Carte mère': 'Elle commande les moteurs et le chauffage. Les connecteurs blancs reçoivent les fils des moteurs et des capteurs et les borniers verts l\'alimentation. Les radiateurs noirs refroidissent les puces.',
    'Module Wi-Fi': 'Un petit module du commerce de 25 × 14 mm. Il s\'enfiche sur la carte mère et se retire sans outil.',
    'Connecteur du module Wi-Fi': 'Huit contacts au pas de 2,54 mm. C\'est lui qui tient le module.'
  };
  for (const p of pieces) p.userData.note = NOTES[p.userData.nom] || '';
  const PRECIS = { 'Plaques sous les angles': 'acier peint en noir', 'Plaque de montage': 'acier peint en noir', 'Module Wi-Fi': 'époxy (circuit imprimé)', 'Carte mère': 'époxy (circuit imprimé)', 'Accouplement Z': 'aluminium', 'Poulie du moteur X': 'aluminium', 'Poulie du moteur Y': 'aluminium', 'Buse et corps de chauffe': 'laiton et aluminium', 'Fin de course X': 'ABS noir', 'Fin de course Y': 'ABS noir et acier peint en rouge', 'Fin de course Z': 'ABS noir', 'Moteur du plateau (axe Y)': 'acier peint en noir et aluminium moulé', 'Moteur Z': 'acier peint en noir et aluminium moulé', 'Moteur X': 'acier peint en noir et aluminium moulé', 'Courroie du plateau': 'caoutchouc', 'Scanner laser': 'ABS noir', 'Palier haut': 'ABS rouge et acier' };
  // materiau de chaque piece : celui qui a le plus de surface d'abord, deux au plus
  for (const p of pieces) { const s = {}, a = V(), b = V(), c = V(); p.traverse(o => { if (!o.isMesh || Array.isArray(o.material)) return; const n = o.material.userData.nom, q = o.geometry.attributes.position, x = o.geometry.index; if (!n) return; const N = x ? x.count : q.count, at = i => x ? x.getX(i) : i; let t = 0; for (let i = 0; i < N; i += 3) { a.fromBufferAttribute(q, at(i)); b.fromBufferAttribute(q, at(i + 1)).sub(a); c.fromBufferAttribute(q, at(i + 2)).sub(a); t += b.cross(c).length(); } s[n] = (s[n] || 0) + t; });
    const l = Object.entries(s).sort((x, y) => y[1] - x[1]), t = l.reduce((x, y) => x + y[1], 0); p.userData.materiau = PRECIS[p.userData.nom.replace(/ (gauche|droite)$/, '')] || l.filter(x => x[1] > t * .08).slice(0, 2).map(x => x[0]).join(' et '); }
  pieces.find(p => p.userData.nom == 'Bras mécano-soudé').userData.dir = V(.62, .3, -.62);

  // t de 0 a 1 : les etapes s'enchainent, comme dans l'animation d'eclatement
  const eclater = t => { for (const p of pieces) { const et = p.userData.et, n = et.length; p.position.set(0, 0, 0); et.forEach((e, i) => p.position.addScaledVector(e, Math.max(0, Math.min(1, t * n - i)))); } };
  eclater(0);
  percee.visible = false;
  racine.userData = { mats, pieces, utilises, eclater, teinte(ap) { pleine.visible = !ap; percee.visible = ap; for (const k in TEINTES) { mats[k].color.set(TEINTES[k][0]); if (mats[k].userData.reflet) mats[k].userData.reflet.value = TEINTES[k][1]; } } };
  racine.rotation.x = -Math.PI / 2;
  return racine;
}
