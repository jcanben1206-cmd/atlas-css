"use strict";
const rutaAtlas=(()=>{
  // Una clave por fecha evita que dos pestañas sobrescriban el día de estudio.
  const prefijo="atlas-estudio-dia-";
  const sesion=new Set();
  function diaLocal(fecha=new Date()){
    return Math.floor(Date.UTC(fecha.getFullYear(),fecha.getMonth(),fecha.getDate())/86400000);
  }
  function activo(dia){
    if(sesion.has(dia))return true;
    try{return localStorage.getItem(prefijo+dia)==="1"}catch{return false}
  }
  function racha(hoy=diaLocal()){
    let dia=activo(hoy)?hoy:hoy-1, cuenta=0;
    while(activo(dia--))cuenta++;
    return cuenta;
  }
  function estudiar(){
    const dia=diaLocal();
    if(sesion.has(dia))return;
    sesion.add(dia);
    try{localStorage.setItem(prefijo+dia,"1")}catch{/* Disponible durante la sesión. */}
    actualizarRacha();
  }
  function actualizarRacha(){
    const nodo=document.getElementById("dias-rach");
    if(nodo){const valor=racha();nodo.textContent=valor+(valor===1?" día":" días");}
  }
  const colores=["#c05832","#926226","#6455b2","#247457","#337394","#90517c","#8a5939","#4c677f","#935438","#555c9f"];
  const trazos=[
    "m4 8 8-4 8 4-8 4z M4 12l8 4 8-4 M4 16l8 4 8-4",
    "M3 3h18v18H3z M7 7h10v10H7z",
    "m5 3 14 9-7 1-3 7z",
    "M3 5h18v14H3z M6 9h5m-5 5h11",
    "M3 5v14m18-14v14 M6 8h4v8H6z M14 6h4v12h-4z",
    "M3 3h18v18H3z M3 11h18 M12 11v10",
    "M3 4h12v12H3z M15 9h6v12H9v-5",
    "M2 5h15v11H2z M6 20h8 M17 10h5v11h-5z",
    "M2 17c7 0 6-13 13-13 M11 17l5-4-5-4z M18 17l4-4-4-4",
    "M3 6h18 M3 12h18 M3 18h18 M7 3v6 M16 9v6 M9 15v6"
  ];
  function icono(m){
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","icono-modulo");
    const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d",trazos[m%trazos.length]);svg.append(path);return svg;
  }
  function nodo(tag,texto,clase){
    const e=document.createElement(tag);if(texto!=null)e.textContent=texto;if(clase)e.className=clase;return e;
  }
  function actualizar(lecciones,hechas){
    const mapa=document.getElementById("mapa-modulos"), grupos=new Map(), niveles=new Map();
    for(const l of lecciones){
      if(!grupos.has(l.modulo))grupos.set(l.modulo,[]);
      grupos.get(l.modulo).push(l);
      if(!niveles.has(l.modulo.level))niveles.set(l.modulo.level,[]);
      niveles.get(l.modulo.level).push(l);
    }
    const cuenta=grupo=>grupo.filter(l=>hechas[l.numero]).length;
    const total=cuenta(lecciones);
    document.getElementById("total-ruta").textContent=total+" de "+lecciones.length+" · "+Math.round(total*100/lecciones.length)+" %";
    const avance=document.getElementById("avance-global");avance.max=lecciones.length;avance.value=total;
    const tarjetas=[];
    for(const [m,grupo] of grupos){
      const i=grupo[0].m, completas=cuenta(grupo), destino=grupo.find(l=>!hechas[l.numero])||grupo[0];
      const a=nodo("a",null,"modulo-ruta");a.href="#leccion-"+destino.numero;a.style.setProperty("--color-mod",colores[i%colores.length]);
      const nivel=nodo("small",m.level,"nivel-tag");nivel.dataset.nivel=m.level;
      const cab=nodo("span",null,"modulo-cab");cab.append(icono(i),nivel);
      const titulo=nodo("strong",m.name);
      const contador=nodo("span",completas+" / "+grupo.length+" completadas","modulo-conteo");
      const medidor=document.createElement("progress");medidor.max=grupo.length;medidor.value=completas;medidor.setAttribute("aria-label","Progreso de "+m.name);
      a.append(cab,titulo,contador,medidor);tarjetas.push(a);
    }
    mapa.replaceChildren(...tarjetas);
    const insignias=[];
    for(const [nivel,grupo] of niveles){
      const n=cuenta(grupo),ganada=n===grupo.length;
      const ficha=nodo("div",null,"insignia");ficha.dataset.ganada=ganada;
      const emblema=nodo("span",ganada?"★":"☆","medalla");emblema.setAttribute("aria-hidden","true");
      const texto=nodo("div");texto.append(nodo("strong",nivel),nodo("small",ganada?"Conseguida":n+" de "+grupo.length+" lecciones"));
      ficha.append(emblema,texto);insignias.push(ficha);
    }
    document.getElementById("insignias").replaceChildren(...insignias);actualizarRacha();
  }
  document.getElementById("comprobar")?.addEventListener("click",estudiar);
  window.addEventListener("storage",e=>{if(e.key===null||e.key.startsWith(prefijo))actualizarRacha()});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)actualizarRacha()});
  return {estudiar,racha,actualizar,icono,colores};
})();
