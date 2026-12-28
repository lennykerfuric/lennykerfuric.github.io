import * as T from './three.module.min.js';import{OrbitControls}from'./OrbitControls.js';import{RoomEnvironment}from'./RoomEnvironment.js';import{gestes}from'./gestes.js';
import{construire}from'./cr10-modele.js?v=6';
const $=i=>document.getElementById(i),ok=r=>{if(!r.ok)throw 0;return r};
const src={av:'imp-avant.webp?v=2',ap:'imp-apres.webp?v=2',carte:'cr10-carte.png'};
const [m,b]=await Promise.all([fetch('cr10-l.json').then(ok).then(r=>r.json()),fetch('cr10-l.bin').then(ok).then(r=>r.arrayBuffer())]);
const vue=$('vue'),R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));vue.prepend(R.domElement);
const s=new T.Scene();s.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment()).texture;s.environmentIntensity=.72;
// lumiere fixe comme une lampe d'atelier, avec une ombre au sol
const petit=matchMedia('(pointer:coarse)').matches,l=new T.DirectionalLight(0xffffff,1.75);l.position.set(650,1500,700);l.target.position.set(75,150,-240);s.add(l,l.target);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;l.castShadow=true;l.shadow.mapSize.setScalar(petit?2048:4096);Object.assign(l.shadow.camera,{left:-900,right:900,top:900,bottom:-900,near:100,far:4000});l.shadow.bias=-.0004;l.shadow.normalBias=1.5;l.shadow.radius=5;
const sol=new T.Mesh(new T.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),new T.ShadowMaterial({opacity:.14}));sol.receiveShadow=true;s.add(sol);
const o=construire(m,b,src.carte);s.add(o);const U=o.userData,cam=new T.PerspectiveCamera(28,1,10,9000),C=new OrbitControls(cam,R.domElement);
R.domElement.style.touchAction='pan-y';C.enableDamping=true;C.dampingFactor=.12;C.enableZoom=false;C.minDistance=25;C.maxDistance=5200;
// aretes visibles, comme dans SolidWorks
{const trait=new T.LineBasicMaterial({color:'#14161a',transparent:true,opacity:.5}),vus=new Map(),q=[];
for(const p of U.pieces)if(!p.userData.champ)p.traverse(k=>{if(k.isMesh)q.push(k)});
for(const k of q){k.castShadow=true;for(const a of [k.material].flat())Object.assign(a,{polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2});if(k.isInstancedMesh||k.userData.sansTrait)continue;if(!vus.has(k.geometry))vus.set(k.geometry,new T.EdgesGeometry(k.geometry,32));const e=new T.LineSegments(vus.get(k.geometry),trait);e.raycast=()=>{};k.add(e)}}
o.updateMatrixWorld(true);for(const p of U.pieces)p.userData.bas=new T.Box3().setFromObject(p).min.y;
const ombre=()=>{let y=1e9;for(const p of U.pieces)if(p.visible&&!p.userData.champ)y=Math.min(y,p.userData.bas+p.position.z);sol.position.y=y-.5;sol.visible=!seul;R.shadowMap.needsUpdate=true};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ap=false,ec=0,ecV=0,champ=true,seul=null,vol=null,sale=true;const maj=()=>sale=true;U.maj=maj;C.addEventListener('change',maj);
const CEN=new T.Vector3(75,235,-240);
const recul=()=>{const a=vue.clientWidth/vue.clientHeight;return (ecV?2350:1900)*Math.max(1,1.02/a)};
const vise=gestes(C,cam,R.domElement,()=>U.pieces.filter(p=>p.visible&&!p.userData.champ),CEN,1500);
const aller=(cible,dir,dist)=>{vol={t:0,a:C.target.clone(),b:cible,p:cam.position.clone(),q:cible.clone().add(dir.clone().normalize().multiplyScalar(dist))};if(calme)vol.t=1;maj()};
const DIR=new T.Vector3(.62,.42,.76),dirNow=()=>cam.position.clone().sub(C.target);
const accueil=(d=DIR)=>aller(CEN.clone().add(ecV?new T.Vector3(-10,30,70):new T.Vector3()),d,recul());
const montre=()=>{U.pieces.forEach(p=>{const q=p.userData;p.visible=(!q.mode||q.mode==(ap?'ap':'av'))&&(!q.champ||champ)&&(!seul||p===seul)});ombre()};
const info=p=>{$('info').innerHTML='';if(!p){$('info').textContent=petit?'Un doigt pour tourner, deux doigts pour zoomer et déplacer. Touchez une pièce pour la voir de près.':'Glissez pour tourner. Cliquez sur une pièce pour la voir de près. La molette zoome là où vous pointez et le clic droit déplace la vue.';return}const n=document.createElement('span');n.className='nom';n.textContent=p.userData.nom;$('info').append(n);if(p.userData.note)$('info').append(p.userData.note)};
const legende=()=>{$('info').textContent=ap?"L'imprimante après mes modifications. En rouge, le champ du scanner.":"L'imprimante d'origine"};
const isole=p=>{seul=p;montre();$('retour').hidden=!p;info(p);if(!p){accueil(dirNow());return}o.updateMatrixWorld(true);const q=new T.Box3().setFromObject(p),r=q.getSize(new T.Vector3()).length()/2;aller(q.getCenter(new T.Vector3()),p.userData.dir||dirNow(),Math.max(90,r*4.6*Math.max(1,vue.clientHeight/vue.clientWidth)))};
const version=v=>{ap=v;U.teinte(v);$('bav').ariaPressed=!v;$('bap').ariaPressed=v;$('bch').hidden=!v||!$('photo').hidden;$('photo').src=v?src.ap:src.av;$('photo').alt=v?"Modèle 3D de l'imprimante Creality CR-10 avec écran tactile, caméra et scanner laser":"Modèle 3D de l'imprimante Creality CR-10 d'origine";if(seul&&seul.userData.mode&&seul.userData.mode!=(v?'ap':'av'))isole(null);if(!$('photo').hidden)legende();montre();maj()};
const mode3d=v=>{$('photo').hidden=v;R.domElement.style.visibility=v?'':'hidden';$('b3d').ariaPressed=v;$('bimg').ariaPressed=!v;$('bec').ariaPressed=v&&!!ecV;document.querySelector('.zoom').hidden=!v;$('bch').hidden=!v||!ap;$('retour').hidden=!v||!seul;v?info(seul):legende();maj()};
$('b3d').onclick=()=>mode3d(true);$('bimg').onclick=()=>mode3d(false);$('bav').onclick=()=>version(false);$('bap').onclick=()=>version(true);
$('bec').onclick=()=>{if(!$('photo').hidden){mode3d(true);if(ecV)return}ecV=ecV?0:1;$('bec').ariaPressed=!!ecV;if(seul){seul=null;$('retour').hidden=true;montre();info(null)}accueil(dirNow());maj()};
$('bch').onclick=()=>{champ=!champ;$('bch').ariaPressed=champ;montre();maj()};$('retour').onclick=()=>isole(null);$('reset').onclick=()=>{if(seul)isole(seul);else accueil()};
const zoomer=f=>{vise();const d=dirNow().multiplyScalar(f);aller(C.target.clone(),d,Math.min(5200,Math.max(25,d.length())))};$('plus').onclick=()=>zoomer(.72);$('moins').onclick=()=>zoomer(1.39);
const cv=R.domElement;let px,py;cv.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;C.enableZoom=true;vol=null});cv.addEventListener('pointerleave',()=>{C.enableZoom=false});
cv.addEventListener('pointerup',e=>{if(e.button||Math.hypot(e.clientX-px,e.clientY-py)>5||seul)return;const r=cv.getBoundingClientRect(),y=new T.Raycaster();y.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);const h=y.intersectObjects(U.pieces.filter(p=>p.visible),true).find(k=>!k.object.userData.passif);if(!h)return;let p=h.object;while(!U.pieces.includes(p))p=p.parent;isole(p)});
const taille=()=>{const w=vue.clientWidth,h=vue.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();maj()};new ResizeObserver(taille).observe(vue);taille();
cam.position.copy(CEN).add(DIR.clone().normalize().multiplyScalar(recul()));C.target.copy(CEN);version($('bap').getAttribute('aria-pressed')=='true');info(null);mode3d(true);
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;let av=performance.now(),k=0;
R.setAnimationLoop(n=>{const dt=Math.max(0,Math.min(.05,(n-av)/1000));av=n;
 if(k!==ecV){k=calme?ecV:Math.max(0,Math.min(1,k+Math.sign(ecV-k)*dt/1.8));ec=ease(k);U.eclater(ec);sol.material.opacity=.14-.1*ec;ombre();maj()}
 if(vol){vol.t=Math.min(1,vol.t+dt/.8);const e=ease(vol.t);C.target.lerpVectors(vol.a,vol.b,e);cam.position.lerpVectors(vol.p,vol.q,e);if(vol.t>=1)vol=null;maj()}
 C.update();if(sale){sale=false;R.render(s,cam)}});
window.app={U,cam,C,isole,etat:()=>({ap,k,seul:seul&&seul.userData.nom,dist:Math.round(dirNow().length()),vis:U.pieces.filter(p=>p.visible).length,appels:R.info.render.calls,tris:R.info.render.triangles})};