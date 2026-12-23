// La carte OpenStreetMap ne se charge qu'après un clic : avant, aucune donnée ne part vers OpenStreetMap
{
const centre=[49.4938,0.1079],bleu='#1466d8';
const boite=document.getElementById('accord'),bouton=document.getElementById('afficher'),info=document.getElementById('info');
bouton.onclick=()=>{
  if(bouton.disabled)return;
  bouton.disabled=true;bouton.textContent='Chargement de la carte…';
  document.getElementById('carte').replaceChildren();
  const carte=L.map('carte',{zoomControl:false,fadeAnimation:false,zoomAnimation:false}).setView(centre,11);
  L.control.zoom({position:'bottomleft',zoomInTitle:'Zoomer',zoomOutTitle:'Dézoomer'}).addTo(carte);
  const fond=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',maxZoom:19});
  let recu=false;
  fond.on('tileload',()=>{if(recu)return;recu=true;boite.hidden=true;document.getElementById('carte').focus()});
  fond.on('load',()=>{if(recu)return;setTimeout(()=>carte.remove());info.textContent='La carte n\'a pas chargé. Vérifiez votre connexion puis réessayez.';bouton.disabled=false;bouton.textContent='Réessayer'});
  const zone=L.circle(centre,{radius:15000,color:bleu,weight:3,fillColor:bleu,fillOpacity:.12}).addTo(carte);
  L.marker(centre,{alt:'Le Havre',keyboard:false}).addTo(carte);
  carte.fitBounds(zone.getBounds(),{padding:[20,20]});
  fond.addTo(carte);
};
}
