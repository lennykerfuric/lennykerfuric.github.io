// Avant / apres et choix entre images et modele 3D. Les images marchent meme si la 3D ne se charge pas.
{
const $=i=>document.getElementById(i);let ap=false,enc=false;
const v=a=>{ap=a;$('photo').src=a?'imp-apres.webp?v=10':'imp-avant.webp?v=10';$('photo').alt=a?"Modèle 3D de l'imprimante Creality CR-10 avec écran tactile, caméra et scanner laser":"Modèle 3D de l'imprimante Creality CR-10 d'origine";$('bav').setAttribute('aria-pressed',!a);$('bap').setAttribute('aria-pressed',a);if(!enc)leg()};
const leg=()=>{$('info').textContent=$('deux')?"Choisissez « Modèle 3D » pour tourner autour de l'imprimante et voir chaque pièce de près.":ap?"L'imprimante après mes modifications. En rouge, le champ du scanner.":"L'imprimante d'origine"};
let p=null;const go=()=>p||=charge();const charge=async()=>{enc=true;$('info').textContent='Le modèle 3D se charge…';try{await import('./cr10-vue.js?v=27');return true}catch{enc=false;p=null;$('info').textContent="Le modèle 3D n'a pas pu se charger ici. Les images restent disponibles."}};
$('bav').onclick=()=>v(false);$('bap').onclick=()=>v(true);$('b3d').onclick=go;v(false);$('b3d').closest('[hidden]')?.removeAttribute('hidden');$('bec').hidden=false;$('bec').onclick=async()=>{if(await go())$('bec').click()};
// lien direct du portfolio PDF et des QR codes : ouvre tout de suite la 3D, sur la version Avant
if(location.hash=='#3d'){go();const la=()=>$('vue').scrollIntoView({block:'center'});la();addEventListener('load',la)}
// les images s'affichent en premier, la 3D se charge au clic sur Modele 3D ou Vue eclatee
}