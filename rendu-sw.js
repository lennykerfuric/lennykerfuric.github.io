// Affichage "image ombree avec aretes" : eclairage a trois lumieres fixes par rapport a la piece, vue sans perspective,
// aretes vives, aretes tangentes et silhouettes en noir a epaisseur constante a l'ecran.
import * as T from './three.module.min.js';
export const RES = { value: new T.Vector2(1, 1) }, EP = { value: 1.4 };
// piece : lumieres par defaut de SolidWorks ; assemblage : reglage releve sur les captures de l'imprimante
const LUM = { piece: ['vec3(7.1, 7.1, 0.)', 'vec3(-3.4, 6.1, -7.1)', 'vec3(-9.2, 3.4, -1.8)', 'vec3(.3, .1, .2)', '.3'], assemblage: ['vec3(.155, .31, .455)', 'vec3(-3.4, 6.1, -7.1)', 'vec3(-9.2, 3.4, -1.8)', 'vec3(.572, .06, .12)', '.3'] };
const ECL = ([l1, l2, l3, d, r]) => `{
 vec3 nM = normalize(inverseTransformDirection(normal, viewMatrix)), vM = normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
 vec3 l1 = normalize(${l1}), l2 = normalize(${l2}), l3 = normalize(${l3});
 vec3 k = vec3(dot(nM, l1), dot(nM, l2), dot(nM, l3)), h = max(vec3(dot(nM, normalize(l1 + vM)), dot(nM, normalize(l2 + vM)), dot(nM, normalize(l3 + vM))), 0.);
 float dif = .4 + dot(max(k, 0.), ${d}), ref = ${r} * dot(pow(h, vec3(46.)), step(0., k));
 gl_FragColor.rgb = min(sRGBTransferOETF(vec4(diffuseColor.rgb, 1.)).rgb * dif + reflet * ref, 1.);
}`;
// applique cet eclairage a un materiau existant : sa couleur, sa transparence et son image sont gardees
export const ombre = (m, reflet = .42, lum = 'piece') => {
  m.userData.reflet = { value: reflet }; Object.assign(m, { polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 3 });
  m.onBeforeCompile = s => { s.uniforms.reflet = m.userData.reflet; s.fragmentShader = 'uniform float reflet;\n' + s.fragmentShader.replace('#include <colorspace_fragment>', ECL(LUM[lum])); };
  m.customProgramCacheKey = () => 'sw-' + lum; return m;
};
const TRAIT = `uniform vec2 res; uniform float ep;
void trait(vec3 a, vec3 b) {
 vec4 p = projectionMatrix * modelViewMatrix * vec4(a, 1.), q = projectionMatrix * modelViewMatrix * vec4(b, 1.), r = mix(p, q, position.x);
 vec2 d = (q.xy / q.w - p.xy / p.w) * res; float l = length(d); d = l > 1e-6 ? d / l : vec2(1., 0.);
 r.xy += (vec2(-d.y, d.x) * position.y + d * (position.x * 2. - 1.) * .4) * ep / res * r.w; gl_Position = r;
}`;
const mat = v => new T.ShaderMaterial({ uniforms: { res: RES, ep: EP }, vertexShader: v, fragmentShader: 'void main() { gl_FragColor = vec4(0., 0., 0., 1.); }', side: T.DoubleSide });
const ARETE = mat('attribute vec3 a, b;\n' + TRAIT + 'void main() { trait(a, b); }');
const SILH = mat('attribute vec3 a, b, c, na, nb, nc;\n' + TRAIT + `void main() {
 vec3 s = vec3((normalMatrix * na).z, (normalMatrix * nb).z, (normalMatrix * nc).z); bvec3 u = greaterThan(s, vec3(0.));
 if (u.x == u.y && u.y == u.z) { gl_Position = vec4(2., 2., 2., 1.); return; }
 vec3 o, x, y, t; if (u.y == u.z) { o = a; x = b; y = c; t = s.xyz; } else if (u.x == u.z) { o = b; x = c; y = a; t = s.yzx; } else { o = c; x = a; y = b; t = s.zxy; }
 trait(mix(o, x, t.x / (t.x - t.y)), mix(o, y, t.x / (t.x - t.z)));
}`);
const quad = () => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
const lignes = (tab, pas, noms, m) => {
  const g = quad(), b = new T.InstancedInterleavedBuffer(tab, pas); noms.forEach((n, i) => g.setAttribute(n, new T.InterleavedBufferAttribute(b, 3, i * 3))); g.instanceCount = tab.length / pas; g.boundingBox = new T.Box3(); // boite vide : les traits ne comptent pas quand on cadre une piece
  return () => { const k = new T.Mesh(g, m); k.frustumCulled = false; k.raycast = () => {}; return k; };
};
// points : [ax, ay, az, bx, by, bz, ...]
export const aretes = points => lignes(points instanceof Float32Array ? points : new Float32Array(points), 6, ['a', 'b'], ARETE);
// aretes vives d'une piece dont chaque face a ses vraies normales : on compare les normales des deux faces et non les triangles,
// sinon les petits triangles etires d'un arrondi donnent de faux traits
export const vives = (geo, deg) => {
  const p = geo.attributes.position, n = geo.attributes.normal, ix = geo.index.array, co = Math.cos(deg * Math.PI / 180), som = new Map(), num = [], A = new Map(), t = [];
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!som.has(k)) som.set(k, som.size); num.push(som.get(k)); }
  const vif = (i, j) => { const a = [n.getX(i), n.getY(i), n.getZ(i)], b = [n.getX(j), n.getY(j), n.getZ(j)]; return a[0] * b[0] + a[1] * b[1] + a[2] * b[2] <= co * Math.hypot(...a) * Math.hypot(...b); };
  const trace = (i, j) => t.push(p.getX(i), p.getY(i), p.getZ(i), p.getX(j), p.getY(j), p.getZ(j));
  for (let f = 0; f < ix.length; f += 3) { const q = [ix[f], ix[f + 1], ix[f + 2]], s = q.map(i => num[i]); if (s[0] == s[1] || s[1] == s[2] || s[2] == s[0]) continue;
    for (let e = 0; e < 3; e++) { let i = q[e], j = q[(e + 1) % 3]; if (num[i] > num[j]) [i, j] = [j, i]; const k = num[i] + '_' + num[j], v = A.get(k); if (v === undefined) A.set(k, [i, j]); else if (v) { if (vif(v[0], i) || vif(v[1], j)) trace(i, j); A.set(k, null); } } }
  for (const v of A.values()) if (v) trace(...v);
  return new Float32Array(t);
};
// contours apparents des faces courbes, calcules a chaque image a partir des normales ; null si la piece n'a que des faces planes
export const silhouettes = geo => {
  const p = geo.attributes.position, n = geo.attributes.normal, ix = geo.index, N = ix ? ix.count : p.count, t = [], at = k => ix ? ix.getX(k) : k;
  for (let f = 0; f < N; f += 3) {
    const i = [at(f), at(f + 1), at(f + 2)], [a, b, c] = i, plat = (u, v) => Math.abs(n.getX(u) - n.getX(v)) + Math.abs(n.getY(u) - n.getY(v)) + Math.abs(n.getZ(u) - n.getZ(v)) < 1e-3;
    if (plat(a, b) && plat(a, c)) continue; for (const k of i) t.push(p.getX(k), p.getY(k), p.getZ(k)); for (const k of i) t.push(n.getX(k), n.getY(k), n.getZ(k));
  }
  return t.length ? lignes(new Float32Array(t), 18, ['a', 'b', 'c', 'na', 'nb', 'nc'], SILH) : null;
};
// epaisseur d'une arete : 1,4 pixel comme a l'ecran d'un PC, un peu moins sur une petite vue
export const regle = (R, w, h, max = 1.4) => { const d = R.getPixelRatio(); RES.value.set(w * d, h * d); EP.value = d * Math.max(.85, Math.min(max, w / 460)); };
