// Petits messages qui confirment une action ou expliquent un problème
{
const css=document.createElement('style');
css.textContent='#message{position:fixed;left:50%;bottom:24px;z-index:60;transform:translate(-50%,12px);width:max-content;max-width:min(88vw,460px);padding:12px 22px;border-radius:24px;background:#fff;color:#262626;font:500 16px/1.4 Jost,sans-serif;box-shadow:0 2px 14px #0008;opacity:0;visibility:hidden;transition:opacity .2s,transform .2s,visibility .2s}#message.visible{opacity:1;visibility:visible;transform:translate(-50%,0)}@media(prefers-reduced-motion:reduce){#message{transition:none}}@media print{#message{display:none}}';
document.head.append(css);
const m=document.createElement('div');m.id='message';m.setAttribute('role','status');document.body.append(m);
let fin;
window.message=(texte,duree=3500)=>{clearTimeout(fin);m.textContent=texte;m.classList.add('visible');fin=setTimeout(()=>m.classList.remove('visible'),duree)};
window.copier=(bouton,texte,ok='Copié !')=>{
  if(bouton.disabled)return;
  const t=bouton.textContent;bouton.disabled=true;
  const rate=()=>{bouton.disabled=false;window.message('La copie est bloquée par votre navigateur. À copier à la main : '+texte,9000)};
  if(!navigator.clipboard)return rate();
  navigator.clipboard.writeText(texte).then(()=>{bouton.textContent=ok;setTimeout(()=>{bouton.textContent=t;bouton.disabled=false},1500)},rate);
};
for(const a of document.querySelectorAll('a[download]'))a.addEventListener('click',()=>window.message(a.download.startsWith('CV')?'Téléchargement du CV lancé':'Téléchargement du portfolio lancé'));
}
