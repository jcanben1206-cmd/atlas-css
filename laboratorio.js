"use strict";
const estudioAtlas = (() => {
  const uno = selector => document.querySelector(selector);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  // ZIP sin compresión. Dos archivos de texto, compatibles con el Explorador de Windows.
  function zip(archivos) {
    const locales=[], centrales=[], codificar=new TextEncoder(); let offset=0;
    function bloque(tamano,campos) {
      const bytes=new Uint8Array(tamano), vista=new DataView(bytes.buffer);
      for(const [pos,ancho,valor] of campos) vista[ancho===2?"setUint16":"setUint32"](pos,valor,true);
      return bytes;
    }
    for(const [nombre,texto] of archivos) {
      const n=codificar.encode(nombre), datos=codificar.encode(texto); let crc=-1;
      for(const byte of datos){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
      crc=(crc^-1)>>>0;
      const local=bloque(30,[[0,4,0x04034b50],[4,2,20],[12,2,33],[14,4,crc],[18,4,datos.length],[22,4,datos.length],[26,2,n.length]]);
      locales.push(local,n,datos);
      centrales.push(bloque(46,[[0,4,0x02014b50],[4,2,20],[6,2,20],[14,2,33],[16,4,crc],[20,4,datos.length],[24,4,datos.length],[28,2,n.length],[42,4,offset]]),n);
      offset+=local.length+n.length+datos.length;
    }
    const largo=centrales.reduce((s,p)=>s+p.length,0);
    return new Blob([...locales,...centrales,bloque(22,[[0,4,0x06054b50],[8,2,archivos.length],[10,2,archivos.length],[12,4,largo],[16,4,offset]])],{type:"application/zip"});
  }
  function descargar({id,html,css}) {
    const doc='<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Práctica de Atlas CSS</title>\n<link rel="stylesheet" href="estilos.css">\n</head>\n<body>\n'+html+'\n</body>\n</html>\n';
    const url=URL.createObjectURL(zip([["index.html",doc],["estilos.css",css]]));
    const a=document.createElement("a");a.href=url;a.download="atlas-"+id+".zip";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function enfocar(editor,campo,linea) {
    if(editor){
      editor.focus();
      if(linea){const n=Math.min(linea,editor.getModel().getLineCount());editor.setPosition({lineNumber:n,column:1});editor.revealLineInCenter(n);}
    } else {
      campo.focus();
      if(linea){const inicio=campo.value.split("\n").slice(0,linea-1).join("\n").length+(linea>1?1:0);campo.setSelectionRange(inicio,inicio);}
    }
  }
  function iniciar(obtener) {
    const estudio=uno(".estudio"), ampliar=uno("#modo-estudio");
    uno("#exportar").onclick=()=>descargar(obtener());
    function expandido(){return document.fullscreenElement===estudio || estudio.classList.contains("ampliado");}
    function sincronizar(){
      ampliar.setAttribute("aria-pressed",expandido());
      ampliar.textContent=expandido()?"Salir de concentración":"Concentración";
    }
    function alternarReserva(activo){
      estudio.classList.toggle("ampliado",activo);
      document.body.classList.toggle("estudio-abierto",activo);
      for(let nodo=estudio;nodo.parentElement && nodo!==document.body;nodo=nodo.parentElement){
        for(const hermano of nodo.parentElement.children){
          if(hermano===nodo || ["SCRIPT","LINK","STYLE"].includes(hermano.tagName))continue;
          if(activo && !hermano.inert){hermano.inert=true;hermano.dataset.reservaAtlas="";}
          if(!activo && hermano.hasAttribute("data-reserva-atlas")){hermano.inert=false;delete hermano.dataset.reservaAtlas;}
        }
      }
      sincronizar();ampliar.focus();
    }
    ampliar.onclick=async()=>{
      if(document.fullscreenElement===estudio) await document.exitFullscreen();
      else if(estudio.classList.contains("ampliado")) alternarReserva(false);
      else if(estudio.requestFullscreen){try{await estudio.requestFullscreen()}catch{alternarReserva(true)}}
      else alternarReserva(true);
      sincronizar();
    };
    document.addEventListener("fullscreenchange",sincronizar);
    document.addEventListener("keydown",ev=>{if(ev.key==="Escape" && estudio.classList.contains("ampliado"))alternarReserva(false)});
    const divisor=uno("#divisor");
    if(divisor){
      const paneles=divisor.parentElement;
      const fijar=n=>{const valor=Math.round(Math.max(28,Math.min(72,n)));paneles.style.setProperty("--reparto",valor+"%");divisor.setAttribute("aria-valuenow",valor);divisor.setAttribute("aria-valuetext",valor+" % para el editor");};
      const mover=e=>{const caja=paneles.getBoundingClientRect();fijar(100*(e.clientX-caja.left)/caja.width)};
      divisor.onpointerdown=e=>{if(e.button!==0)return;divisor.setPointerCapture(e.pointerId);paneles.classList.add("arrastrando");mover(e)};
      divisor.onpointermove=e=>{if(divisor.hasPointerCapture(e.pointerId))mover(e)};
      divisor.onlostpointercapture=()=>paneles.classList.remove("arrastrando");
      divisor.onkeydown=e=>{const v=Number(divisor.getAttribute("aria-valuenow"));const teclas={ArrowLeft:v-2,ArrowRight:v+2,Home:28,End:72};if(e.key in teclas){e.preventDefault();fijar(teclas[e.key]);}};
      const selector=uno("#ancho"), marco=uno("#vista"), carcasa=uno(".dispositivo");
      selector.onchange=()=>{
        const antes=carcasa.getBoundingClientRect().width;
        carcasa.style.width=selector.value;
        marco.style.width="100%";
        const despues=carcasa.getBoundingClientRect().width;
        if(!reduce.matches && antes && despues && antes!==despues && carcasa.animate)carcasa.animate([{transform:"scaleX("+antes/despues+")"},{transform:"scaleX(1)"}],{duration:200,easing:"ease-out"});
      };
    }
    const mezcla=uno("#mezcla");
    if(mezcla){
      const foto=uno("#superpuesta");
      const cambiar=()=>{foto.style.opacity=mezcla.value/100;uno("#porcentaje").textContent=mezcla.value+" %"};
      mezcla.oninput=cambiar;
      window.addEventListener("hashchange",()=>{mezcla.value=0;cambiar()});
    }
  }
  return {iniciar,enfocar};
})();
