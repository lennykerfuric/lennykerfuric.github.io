{
const b=document.getElementById('copier-lien');
if(b)b.onclick=()=>window.copier(b,location.href,'Lien copié !');
const m=document.getElementById('mel');
if(m){const a=['lenny.kerfu','gmail.com'].join('@'),l=document.createElement('a');l.href='mailto:'+a+'?subject='+encodeURIComponent('Alternance 2027');l.textContent=a;l.dataset.goatcounterClick='clic-email';l.dataset.goatcounterTitle='Clique sur l\'e-mail';m.replaceChildren(l)}
}
