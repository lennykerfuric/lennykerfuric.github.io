// Empêche l'enregistrement simple des images : clic droit, glisser-déposer, appui long sur téléphone
(() => {
  const css = document.createElement('style');
  css.textContent = 'img{pointer-events:none}img,canvas,svg{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}';
  document.head.append(css);
  const zone = 'img,canvas,svg,figure,[data-piece],#scene';
  const bloque = e => {
    const c = e.target instanceof Element ? e.target : e.target.parentElement;
    if (!c || c.closest('a,figcaption')) return;
    if (c.closest(zone) || [...document.images].some(i => { const r = i.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; })) e.preventDefault();
  };
  addEventListener('contextmenu', bloque, true);
  addEventListener('dragstart', e => { if (e.target instanceof Element && e.target.matches('img,canvas')) e.preventDefault(); }, true);
})();
