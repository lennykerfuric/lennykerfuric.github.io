{
const a=document.getElementById('avance'),h=document.documentElement;
const f=()=>{a.style.left=78*Math.min(1,h.scrollTop/Math.max(1,h.scrollHeight-innerHeight))+'%'};
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
const vue=document.getElementById('vue'),ia=document.getElementById('i-avant'),ip=document.getElementById('i-apres'),ba=document.getElementById('b-avant'),bp=document.getElementById('b-apres');
const montre=v=>{ia.hidden=!v;ip.hidden=v;vue.classList.toggle('avant',v);ba.setAttribute('aria-pressed',v);bp.setAttribute('aria-pressed',!v)};ba.onclick=()=>montre(true);bp.onclick=()=>montre(false);
for(const e of document.querySelectorAll('.cmp input'))e.oninput=()=>e.parentNode.style.setProperty('--x',e.value+'%');
const ks=document.querySelectorAll('[data-k]');for(const e of ks)e.onclick=()=>{montre(false);for(const x of ks)x.setAttribute('aria-pressed',x.dataset.k===e.dataset.k)};
const ma=['lenny.kerfu','gmail.com'].join('@'),mel=document.createElement('a');mel.href='mailto:'+ma;mel.textContent=ma;mel.dataset.goatcounterClick='clic-email';mel.dataset.goatcounterTitle='Clique sur l\'e-mail';document.getElementById('mel').replaceChildren(mel);
document.getElementById('voir').onclick=()=>{const n=['07','81','66','89','74'],l=document.createElement('a');l.href='tel:+33'+n.join('').slice(1);l.textContent=n.join(' ');document.getElementById('tel').replaceChildren(l);l.focus()};
}
