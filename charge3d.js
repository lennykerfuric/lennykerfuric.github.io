// Charge la 3D sans ralentir le premier affichage : après chargement sur ordinateur, au clic sur téléphone
{
const bs=[];
const go=()=>{if(go.f)return;go.f=1;bs.forEach(b=>b.remove());const s=document.createElement('script');s.src='piece.js?v=29';document.body.append(s)};
if(matchMedia('(min-width:821px) and (pointer:fine)').matches){addEventListener('load',()=>(window.requestIdleCallback||setTimeout)(go))}
else{
const st=document.createElement('style');
st.textContent='.voir3d{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);z-index:2;display:inline-flex;align-items:center;min-height:48px;padding:8px 22px;border-radius:24px;border:2px solid #fff;background:#1a2123d9;color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;white-space:nowrap}@media print{.voir3d{display:none}}';
document.head.append(st);
const add=e=>{const b=document.createElement('button');b.type='button';b.className='voir3d';b.textContent='Manipuler en 3D';b.onclick=go;e.append(b);bs.push(b)};
const sc=document.getElementById('scene');if(sc)add(sc);
document.querySelectorAll('[data-piece]').forEach(add);
}
}
