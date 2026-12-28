// Avant / apres et choix entre images et modele 3D. Les images marchent meme si la 3D ne se charge pas.
{
const $=i=>document.getElementById(i);let ap=false,enc=false;
const v=a=>{ap=a;$('photo').src=a?'imp-apres.webp?v=2':'imp-avant.webp?v=2';$('photo').alt=a?"Modèle 3D de l'imprimante Creality CR-10 avec écran tactile, caméra et scanner laser":"Modèle 3D de l'imprimante Creality CR-10 d'origine";$('bav').setAttribute('aria-pressed',!a);$('bap').setAttribute('aria-pressed',a);if(!enc)leg()};
const leg=()=>{$('info').textContent=ap?"L'imprimante après mes modifications. En rouge, le champ du scanner.":"L'imprimante d'origine"};
let p=null;const go=()=>p||=charge();const charge=async()=>{enc=true;$('info').textContent='Le modèle 3D se charge…';try{await import('./cr10-vue.js?v=6');return true}catch{enc=false;p=null;$('info').textContent="Le modèle 3D n'a pas pu se charger ici. Les images restent disponibles."}};
$('bav').onclick=()=>v(false);$('bap').onclick=()=>v(true);$('b3d').onclick=go;v(false);$('b3d').closest('[hidden]')?.removeAttribute('hidden');$('bec').hidden=false;$('bec').onclick=async()=>{if(await go())$('bec').click()};
// sur telephone la 3D attend un clic pour ne pas consommer de forfait
if(matchMedia('(min-width:821px) and (pointer:fine)').matches)addEventListener('load',()=>{const io=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){io.disconnect();(window.requestIdleCallback||setTimeout)(go)}},{rootMargin:'500px'});io.observe($('vue'))});
}