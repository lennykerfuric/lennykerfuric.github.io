// Charge la 3D sans ralentir le premier affichage : toute seule après chargement sur ordinateur et sur l'accueil, au clic sur téléphone pour les autres pages.
// Affiche l'avancement et explique le problème si la 3D ne peut pas s'ouvrir.
{
const URL3D='piece.js?v=30',POIDS=955000;
const auto=matchMedia('(min-width:821px) and (pointer:fine)').matches||(!!document.getElementById('scene')&&!(navigator.connection&&navigator.connection.saveData));
const st=document.createElement('style');
st.textContent='.voir3d{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;justify-content:center;min-height:48px;width:max-content;max-width:92%;padding:8px 22px;border-radius:24px;border:2px solid #fff;background:#1a2123;color:#fff;font:500 17px/1.25 Jost,sans-serif;cursor:pointer}.voir3d:disabled{cursor:progress;opacity:1}.voir3d[hidden]{display:none}@media print{.voir3d{display:none}}';
document.head.append(st);
const bs=[];
const dit=(t,actif)=>bs.forEach(b=>{b.hidden=!t;b.textContent=t;b.disabled=!actif});
const webgl=()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}};
let encours=false;
const go=async()=>{
  if(encours)return;encours=true;
  if(!webgl()){dit('3D indisponible sur ce navigateur',false);return}
  dit('Chargement de la 3D…',false);
  try{
    const r=await fetch(URL3D);if(!r.ok)throw 0;
    if(r.body){
      const l=r.body.getReader();let n=0;
      for(;;){const {done,value}=await l.read();if(done)break;n+=value.length;dit('Chargement de la 3D '+Math.min(99,Math.round(100*n/POIDS))+' %',false)}
    }
    await new Promise((ok,non)=>{const s=document.createElement('script');s.src=URL3D;s.onload=ok;s.onerror=()=>{s.remove();non()};document.body.append(s)});
    bs.forEach(b=>b.remove());
  }catch{encours=false;dit(navigator.onLine?'La 3D n\'a pas chargé. Réessayer':'Pas de connexion. Réessayer',true)}
};
const ajoute=e=>{const b=document.createElement('button');b.type='button';b.className='voir3d';b.textContent='Manipuler en 3D';b.hidden=auto;b.onclick=go;e.append(b);bs.push(b)};
const sc=document.getElementById('scene');if(sc)ajoute(sc);
document.querySelectorAll('[data-piece]').forEach(ajoute);
// lien direct du portfolio PDF et des QR codes : lance la 3D et l'amène à l'écran
const p3=location.hash=='#3d'&&!sc&&document.querySelector('[data-piece]');if(p3){const la=()=>p3.scrollIntoView({block:'center'});la();addEventListener('load',la);go()}
if(auto)addEventListener('load',()=>(window.requestIdleCallback||setTimeout)(go));
}
