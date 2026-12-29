// Manipulation facon logiciel de CAO, commune a toutes les vues 3D :
// zoom la ou on pointe, deplacement au clic droit ou a deux doigts, rotation aussi au clic molette.
import * as T from './three.module.min.js';
export function gestes(C, cam, cv, objets, centre, rayon, libre = true) {
  C.zoomToCursor = true; C.enablePan = libre; C.cursor.copy(centre); C.maxTargetRadius = rayon;
  C.mouseButtons = { LEFT: T.MOUSE.ROTATE, MIDDLE: T.MOUSE.ROTATE, RIGHT: T.MOUSE.PAN };
  // la bibliotheque compte le pincement depuis le haut de la page et non depuis le haut de l'ecran
  const zp = C._updateZoomParameters; let doigts = false; C._updateZoomParameters = (x, y) => zp.call(C, doigts ? x - scrollX : x, doigts ? y - scrollY : y);
  const rc = new T.Raycaster(), p = new T.Vector2(), av = new T.Vector3(), v = new T.Vector3(); let t = 0, x0, y0;
  // place le pivot a la profondeur de la surface visee : la vue ne bouge pas mais zoom et rotation partent de cet endroit
  const vise = (x, y) => {
    const r = cv.getBoundingClientRect(); x == null ? p.set(0, 0) : p.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2);
    rc.setFromCamera(p, cam); const h = rc.intersectObjects(objets(), true).find(k => k.object.isMesh && !k.object.userData.passif); if (!h) return;
    const d = v.copy(h.point).sub(cam.position).dot(cam.getWorldDirection(av)); if (cam.isOrthographicCamera || d > C.minDistance) C.target.copy(cam.position).addScaledVector(av, d);
  };
  cv.addEventListener('wheel', e => { doigts = false; C.zoomSpeed = 2.4; if (C.enableZoom && e.timeStamp - t > 180) vise(e.clientX, e.clientY); t = e.timeStamp; }, { capture: true, passive: true });
  cv.addEventListener('mousedown', e => { if (e.button == 1) e.preventDefault(); });
  if (!libre) return vise;
  // telephone : un doigt de haut en bas fait defiler la page ; apres un toucher sur la piece, le doigt la tourne dans tous les sens
  const deux = e => { if (e.touches.length < 2) return; e.preventDefault(); if (e.type == 'touchstart') { doigts = true; C.zoomSpeed = 1; const [a, b] = e.touches; vise((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2); } };
  cv.addEventListener('touchstart', deux, { capture: true, passive: false }); cv.addEventListener('touchmove', deux, { passive: false });
  cv.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  cv.addEventListener('pointerup', e => { if (e.pointerType != 'mouse' && Math.hypot(e.clientX - x0, e.clientY - y0) < 8) cv.style.touchAction = 'none'; });
  document.addEventListener('pointerdown', e => { if (e.target != cv && !cv.parentElement.contains(e.target)) cv.style.touchAction = 'pan-y'; });
  return vise;
}
