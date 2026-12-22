{
const a=document.getElementById('avance'),h=document.documentElement;
const f=()=>{a.style.left=78*Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-innerHeight))+'%'};
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
const vue=document.getElementById('vue'),ia=document.getElementById('i-avant'),ip=document.getElementById('i-apres'),ba=document.getElementById('b-avant'),bp=document.getElementById('b-apres');
const montre=v=>{ia.hidden=!v;ip.hidden=v;vue.classList.toggle('avant',v);ba.setAttribute('aria-pressed',v);bp.setAttribute('aria-pressed',!v)};ba.onclick=()=>montre(true);bp.onclick=()=>montre(false);
for(const e of document.querySelectorAll('.cmp input'))e.oninput=()=>e.parentNode.style.setProperty('--x',e.value+'%');
const ks=document.querySelectorAll('[data-k]');for(const e of ks)e.onclick=()=>{montre(false);for(const x of ks)x.setAttribute('aria-pressed',x.dataset.k===e.dataset.k)};
const ma=['lenny.kerfu','gmail.com'].join('@'),mel=document.createElement('a');mel.href='mailto:'+ma+'?subject='+encodeURIComponent('Alternance 2027');mel.textContent=ma;mel.dataset.goatcounterClick='clic-email';mel.dataset.goatcounterTitle='Clique sur l\'e-mail';document.getElementById('mel').replaceChildren(mel);

const copie=(bouton,texte)=>{navigator.clipboard.writeText(texte).then(()=>{const t=bouton.textContent;bouton.textContent='Copié !';bouton.disabled=true;setTimeout(()=>{bouton.textContent=t;bouton.disabled=false},1500)})};
document.getElementById('copier-mail').onclick=function(){copie(this,ma)};

let telNumero=null;
const cTel=document.getElementById('copier-tel');
document.getElementById('voir').onclick=()=>{const n=['07','81','66','89','74'],l=document.createElement('a');telNumero=n.join(' ');l.href='tel:+33'+n.join('').slice(1);l.textContent=telNumero;document.getElementById('tel').replaceChildren(l);l.focus();cTel.hidden=false};
cTel.onclick=function(){if(telNumero)copie(this,telNumero)};

const haut=document.getElementById('haut');
const bascule=()=>haut.classList.toggle('visible',h.scrollTop>500);
addEventListener('scroll',bascule,{passive:true});bascule();
haut.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});

fetch('https://api.github.com/repos/lennykerfuric/lennykerfuric.github.io/commits?path=index.html&per_page=1').then(r=>r.ok?r.json():null).then(j=>{
  if(!j||!j[0])return;
  const d=new Date(j[0].commit.author.date);
  document.getElementById('maj').textContent=' · Mis à jour le '+d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
}).catch(()=>{});
}
