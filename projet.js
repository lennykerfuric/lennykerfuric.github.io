{
const b=document.getElementById('copier-lien');
if(b)b.onclick=function(){
  navigator.clipboard.writeText(location.href).then(()=>{
    const t=this.textContent;this.textContent='Lien copié !';this.disabled=true;
    setTimeout(()=>{this.textContent=t;this.disabled=false},1500)
  })
};
}
