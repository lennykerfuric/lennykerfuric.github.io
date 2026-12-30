import * as T from './three.module.min.js';import{OrbitControls}from'./OrbitControls.js';import{gestes}from'./gestes.js?v=2';import{ombre,aretes,silhouettes,regle,vives}from'./rendu-sw.js?v=3';
import{construire}from'./cr10-modele.js?v=16';
const $=i=>document.getElementById(i),ok=r=>{if(!r.ok)throw 0;return r};
const src={av:'imp-avant.webp?v=8',ap:'imp-apres.webp?v=8',carte:'cr10-carte.png'};
const [m,b]=await Promise.all([fetch('cr10-pieces.json?v=3').then(ok).then(r=>r.json()),fetch('cr10-pieces.bin?v=3').then(ok).then(r=>r.arrayBuffer())]);
const vue=$('vue'),R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));vue.prepend(R.domElement);
const s=new T.Scene(),petit=matchMedia('(pointer:coarse)').matches;
const o=construire(m,b,src.carte);s.add(o);const U=o.userData,cam=new T.OrthographicCamera(-1,1,1,-1,-9000,15000),C=new OrbitControls(cam,R.domElement);
R.domElement.style.touchAction='pan-y';C.enableDamping=true;C.dampingFactor=.12;C.enableZoom=false;
// eclairage, aretes et silhouettes comme dans SolidWorks
{const g=new Map(),q=[],f=new Set();for(const p of U.pieces)if(!p.userData.champ)p.traverse(k=>{if(k.isMesh)q.push(k)});
for(const k of q){for(const a of[k.material].flat())if(!f.has(a)&&!a.isMeshBasicMaterial){f.add(a);ombre(a,.42)}if(k.isInstancedMesh||k.userData.sansTrait)continue;
if(!g.has(k.geometry))k.geometry.computeBoundingSphere(),g.set(k.geometry,[aretes(k.geometry.userData.normales?vives(k.geometry,32):new T.EdgesGeometry(k.geometry,32).attributes.position.array),k.geometry.boundingSphere.radius>(petit?9:2.5)?silhouettes(k.geometry):null]);for(const l of g.get(k.geometry))if(l)k.add(l())}}
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ap=false,ec=0,ecV=0,champ=true,seul=null,vol=null,sale=true;const maj=()=>sale=true;U.maj=maj;C.addEventListener('change',maj);
const CEN=new T.Vector3(75,235,-240);
const recul=()=>{const a=vue.clientWidth/vue.clientHeight;return (ecV?2350:1900)*Math.max(1,1.02/a)};
const vise=gestes(C,cam,R.domElement,()=>U.pieces.filter(p=>p.visible&&!p.userData.champ),CEN,1500);
const TAN=Math.tan(14*Math.PI/180),LOIN=3000;let H=1900*TAN;const ech=()=>H/cam.zoom/TAN,cadre=()=>{const a=vue.clientWidth/vue.clientHeight;cam.top=H;cam.bottom=-H;cam.right=H*a;cam.left=-H*a;C.minZoom=H/(5200*TAN);C.maxZoom=H/(25*TAN);cam.updateProjectionMatrix()};
const aller=(cible,dir,dist)=>{C.enableDamping=false;C.update();C.enableDamping=true;vol={t:0,a:C.target.clone(),b:cible,p:dirNow().normalize(),q:dir.clone().normalize(),h:ech(),k:dist};if(calme)vol.t=1;maj()};
const DIR=new T.Vector3(.62,.42,.76),dirNow=()=>cam.position.clone().sub(C.target);
const accueil=(d=DIR)=>aller(CEN.clone().add(ecV?new T.Vector3(-10,30,70):new T.Vector3()),d,recul());
const montre=()=>{U.pieces.forEach(p=>{const q=p.userData;p.visible=(!q.mode||q.mode==(ap?'ap':'av'))&&(!q.champ||champ&&ec<.02)&&(!seul||p===seul)})};
const info=p=>{$('info').innerHTML='';if(!p){$('info').textContent=petit?'Un doigt pour tourner, deux doigts pour zoomer et déplacer. Touchez une pièce pour la voir de près.':'Glissez pour tourner. Cliquez sur une pièce pour la voir de près. La molette zoome là où vous pointez et le clic droit déplace la vue.';return}const n=document.createElement('span');n.className='nom';n.textContent=p.userData.nom;$('info').append(n);if(p.userData.materiau){const k=document.createElement('span');k.className='mat';k.textContent='Matériau : '+p.userData.materiau+'. ';$('info').append(k)}if(p.userData.note)$('info').append(p.userData.note)};
const legende=()=>{$('info').textContent=$('deux')?"Choisissez « Modèle 3D » pour tourner autour de l'imprimante et voir chaque pièce de près.":ap?"L'imprimante après mes modifications. En rouge, le champ du scanner.":"L'imprimante d'origine"};
const isole=p=>{seul=p;montre();$('retour').hidden=!p;info(p);if(!p){accueil(dirNow());return}o.updateMatrixWorld(true);const q=new T.Box3().setFromObject(p),r=q.getSize(new T.Vector3()).length()/2;aller(q.getCenter(new T.Vector3()),p.userData.dir||dirNow(),Math.max(90,r*4.6*Math.max(1,vue.clientHeight/vue.clientWidth)))};
const version=v=>{ap=v;U.teinte(v);$('bav').ariaPressed=!v;$('bap').ariaPressed=v;$('bch').hidden=!v||!$('photo').hidden||!!ecV;$('photo').src=v?src.ap:src.av;$('photo').alt=v?"Modèle 3D de l'imprimante Creality CR-10 avec écran tactile, caméra et scanner laser":"Modèle 3D de l'imprimante Creality CR-10 d'origine";if(seul&&seul.userData.mode&&seul.userData.mode!=(v?'ap':'av'))isole(null);if(!$('photo').hidden)legende();else info(seul);montre();maj()};
const mode3d=v=>{$('photo').hidden=v;R.domElement.style.visibility=v?'':'hidden';$('b3d').ariaPressed=v;$('bimg').ariaPressed=!v;$('bec').ariaPressed=v&&!!ecV;document.querySelector('.zoom').hidden=!v;$('bch').hidden=!v||!ap||!!ecV;$('retour').hidden=!v||!seul;v?info(seul):legende();maj()};
$('b3d').onclick=()=>mode3d(true);$('bimg').onclick=()=>mode3d(false);$('bav').onclick=()=>version(false);$('bap').onclick=()=>version(true);
$('bec').onclick=()=>{if(!$('photo').hidden){mode3d(true);if(ecV)return}ecV=ecV?0:1;$('bec').ariaPressed=!!ecV;$('bch').hidden=!ap||!!ecV;if(seul){seul=null;$('retour').hidden=true;montre();info(null)}accueil(dirNow());maj()};
$('bch').onclick=()=>{champ=!champ;$('bch').ariaPressed=champ;montre();maj()};$('retour').onclick=()=>isole(null);$('reset').onclick=()=>{if(seul)isole(seul);else accueil()};
const zoomer=f=>{vise();aller(C.target.clone(),dirNow(),Math.min(5200,Math.max(25,ech()*f)))};$('plus').onclick=()=>zoomer(.72);$('moins').onclick=()=>zoomer(1.39);
const cv=R.domElement;let px,py;cv.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;C.enableZoom=true;vol=null});cv.addEventListener('pointerleave',()=>{C.enableZoom=false});
cv.addEventListener('pointerup',e=>{if(e.button||Math.hypot(e.clientX-px,e.clientY-py)>5||seul)return;const r=cv.getBoundingClientRect(),y=new T.Raycaster();y.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);const h=y.intersectObjects(U.pieces.filter(p=>p.visible),true).find(k=>!k.object.userData.passif);if(!h)return;let p=h.object;while(!U.pieces.includes(p))p=p.parent;isole(p)});
const taille=()=>{const w=vue.clientWidth,h=vue.clientHeight;R.setSize(w,h,false);cadre();maj()};new ResizeObserver(taille).observe(vue);taille();
cam.position.copy(CEN).add(DIR.clone().normalize().multiplyScalar(LOIN));C.target.copy(CEN);H=recul()*TAN;cadre();version($('bap').getAttribute('aria-pressed')=='true');info(null);mode3d(true);
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;let av=performance.now(),k=0;
R.setAnimationLoop(n=>{const dt=Math.max(0,Math.min(.05,(n-av)/1000));av=n;
 if(k!==ecV){k=calme?ecV:Math.max(0,Math.min(1,k+Math.sign(ecV-k)*dt/1.8));ec=ease(k);U.eclater(ec);montre();maj()}
 if(vol){vol.t=Math.min(1,vol.t+dt/.8);const e=ease(vol.t);C.target.lerpVectors(vol.a,vol.b,e);cam.position.lerpVectors(vol.p,vol.q,e).normalize().multiplyScalar(LOIN).add(C.target);H=vol.h*Math.pow(vol.k/vol.h,e)*TAN;cam.zoom=1;cadre();if(vol.t>=1)vol=null;maj()}
 C.update();if(sale){sale=false;regle(R,vue.clientWidth,vue.clientHeight,Math.min(1.4,.85*Math.pow(1900/ech(),.3)));R.render(s,cam)}});
window.app={U,cam,C,isole,etat:()=>({ap,k,seul:seul&&seul.userData.nom,dist:Math.round(ech()),vis:U.pieces.filter(p=>p.visible).length,appels:R.info.render.calls,tris:R.info.render.triangles})};