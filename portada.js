/* El tema se resuelve en la cabecera del documento, antes de pintar la página. */
(() => {
  "use strict";
  const root = document.documentElement;
  const sistema = matchMedia("(prefers-color-scheme: dark)");
  const reducido = matchMedia("(prefers-reduced-motion: reduce)");
  const clave = "atlas-tema";
  let elegido = null;
  try { elegido = localStorage.getItem(clave); } catch { /* El tema funciona durante la sesión. */ }
  function aplicarTema() {
    const oscuro = elegido === "dark" || (elegido !== "light" && sistema.matches);
    root.dataset.theme = oscuro ? "dark" : "light";
    const control = document.getElementById("cambia-tema");
    if (control) {
      control.setAttribute("aria-pressed", String(oscuro));
      control.title = oscuro ? "Usar tema claro" : "Usar tema oscuro";
      control.querySelector("path").setAttribute("d", oscuro
        ? "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8ZM12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2m0-15.6-2.2 2.2M6.4 17.6l-2.2 2.2"
        : "M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = oscuro ? "#191a1e" : "#f8f5ed";
  }
  aplicarTema();
  sistema.addEventListener("change", aplicarTema);
  window.addEventListener("storage", e => {
    if (e.key === clave || e.key === null) { elegido=e.newValue; aplicarTema(); }
  });

  function alAparecer(nodo, accion) {
    if (!("IntersectionObserver" in window)) { accion(); return; }
    const obs = new IntersectionObserver(entradas => {
      if (entradas.some(e => e.isIntersecting)) { obs.disconnect(); accion(); }
    }, {threshold:0.15});
    obs.observe(nodo);
  }
  function iniciarDemo(figura) {
    const tarjeta=figura.querySelector(".tarjeta-demo");
    const lineas=[...figura.querySelectorAll("[data-regla]")].map(nodo => ({
      nodo, texto:nodo.textContent, propiedad:nodo.dataset.regla,
      valor:nodo.textContent.split(":")[1].trim().replace(/;$/,"")
    }));
    let frame=0;
    function finalizar() {
      cancelAnimationFrame(frame);
      for (const l of lineas) { l.nodo.textContent=l.texto; tarjeta.style.setProperty(l.propiedad,l.valor); }
    }
    function reproducir() {
      cancelAnimationFrame(frame);
      if (reducido.matches) { finalizar(); return; }
      for (const l of lineas) { l.nodo.textContent=""; tarjeta.style.removeProperty(l.propiedad); }
      const inicio=performance.now();
      function escribir(ahora) {
        let letras=Math.floor((ahora-inicio)/33);
        for (const l of lineas) {
          const parte=l.texto.slice(0,Math.max(0,letras));
          if (parte!==l.nodo.textContent) l.nodo.textContent=parte;
          if (letras>=l.texto.length) tarjeta.style.setProperty(l.propiedad,l.valor);
          letras-=l.texto.length;
        }
        if (letras<0) frame=requestAnimationFrame(escribir);
      }
      frame=requestAnimationFrame(escribir);
    }
    finalizar();
    alAparecer(figura,reproducir);
    document.getElementById("repetir-demo").addEventListener("click",reproducir);
    reducido.addEventListener("change",()=>{if(reducido.matches) finalizar();});
  }
  function cifras(grupo) {
    const numeros=[...grupo.querySelectorAll("[data-cifra]")];
    alAparecer(grupo,()=>{
      const inicio=performance.now();
      function actualizar(t) {
        const avance=reducido.matches ? 1 : Math.min(1,(t-inicio)/780);
        for (const nodo of numeros) nodo.textContent=String(Math.round(Number(nodo.dataset.cifra)*(1-(1-avance)**3)));
        if(avance<1) requestAnimationFrame(actualizar);
      }
      actualizar(inicio);
    });
  }
  document.addEventListener("DOMContentLoaded",()=>{
    aplicarTema();
    document.getElementById("cambia-tema").addEventListener("click",()=>{
      elegido=root.dataset.theme==="dark"?"light":"dark";
      try {localStorage.setItem(clave,elegido);} catch { /* Preferencia en memoria. */ }
      if(document.startViewTransition && !reducido.matches) document.startViewTransition(aplicarTema);
      else aplicarTema();
    });
    const barra=document.querySelector(".atlas-bar"), indicador=barra.querySelector(".lectura i");
    let pendiente=false;
    function medir() {
      pendiente=false;
      const total=document.documentElement.scrollHeight-window.innerHeight;
      indicador.style.transform="scaleX("+Math.max(0,Math.min(1,total>0?window.scrollY/total:0))+")";
      root.style.setProperty("--header-block",(barra.offsetHeight+6)+"px");
    }
    function actualizar() {if(!pendiente){pendiente=true;requestAnimationFrame(medir);}}
    window.addEventListener("scroll",actualizar,{passive:true});window.addEventListener("resize",actualizar);
    if("ResizeObserver" in window){const obs=new ResizeObserver(actualizar);obs.observe(barra);obs.observe(document.body);}
    medir();
    const figura=document.querySelector(".demo-atlas"), grupo=document.querySelector(".cifras");
    if(figura) iniciarDemo(figura);
    if(grupo) cifras(grupo);
  });
})();
