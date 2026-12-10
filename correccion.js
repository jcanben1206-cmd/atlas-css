"use strict";
const correccionCSS = (() => {
  const panel = document.getElementById("revision");
  const boton = document.getElementById("comprobar");
  const salida = document.getElementById("diagnostico");
  let version = 0;
  let irALinea;
  function limpiar() {
    version++;
    salida.replaceChildren(); boton.disabled = false;
    delete salida.dataset.tipo;
  }
  function editado() {
    version++; boton.disabled=false;
    if (salida.children.length && !salida.querySelector("small")) {
      salida.dataset.tipo="anterior";
      salida.querySelectorAll(".ir-linea").forEach(b=>b.disabled=true);
      const nota=document.createElement("small");
      nota.textContent="Has editado el código. Vuelve a comprobarlo para actualizar el resultado.";
      salida.prepend(nota,document.createElement("br"));
    }
  }
  function comprobarHTML(html) {
    if(!html.trim()) return ["El HTML está vacío.",["Añade las etiquetas y el contenido del ejercicio."]];
    const fallos=window.HTMLHint.HTMLHint.verify(html,{"tag-pair":true,"attr-no-duplication":true,"id-unique":true});
    const lista=[];
    for(const f of fallos) {
      let mensaje;
      if(f.rule.id==="tag-pair") {
        const cierres=f.message.match(/missing: \[ ([^\]]+)/)?.[1]?.match(/<\/[\w-]+>/g) ?? [];
        const necesarios=cierres.filter(t=>!/^<\/(?:html|head|body|li|p|dt|dd|rt|rp|option|optgroup|colgroup|thead|tbody|tfoot|tr|th|td)>$/i.test(t));
        if(cierres.length && !necesarios.length) continue;
        const cierre=f.message.match(/no start tag: \[ (.*?) \]/)?.[1];
        mensaje=cierre ? "El cierre "+cierre+" no tiene una apertura correspondiente. Revisa el orden de las etiquetas." :
          "Revisa las etiquetas anidadas. "+(necesarios.length?"Falta cerrar "+necesarios.join(" ")+". ":"Cierra primero la etiqueta que abriste en último lugar.");
      } else if(f.rule.id==="id-unique") mensaje="Este id aparece más de una vez. Pon un id distinto a cada elemento.";
      else mensaje="La etiqueta repite un atributo. Agrupa sus valores en un único atributo.";
      lista.push("Línea "+f.line+" · "+mensaje);
    }
    return lista.length ? ["Revisa la estructura del HTML.",lista.slice(0,5)] :
      ["El HTML pasa las comprobaciones básicas.",["Se han revisado los cierres de etiquetas, los atributos repetidos y los identificadores duplicados."],"acierto"];
  }
  function mostrar(titulo, detalles = [], tipo="revisar") {
    salida.dataset.tipo=tipo;
    const cabecera = document.createElement("strong");
    cabecera.textContent = titulo;
    salida.replaceChildren(cabecera);
    if (!detalles.length) return;
    const lista = document.createElement("ul");
    for (const texto of detalles) {
      const item = document.createElement("li"); item.textContent = texto; lista.append(item);
      const linea=texto.match(/(?:^Línea |en la línea )(\d+)/);
      if(linea){
        const enlace=document.createElement("button");
        enlace.type="button";enlace.className="ir-linea";enlace.textContent="Ir a línea "+linea[1];
        enlace.onclick=()=>irALinea(Number(linea[1]));item.append(" ",enlace);
      }
    }
    salida.append(lista);
    if(tipo==="revisar" && salida.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      salida.animate([{opacity:.55,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],{duration:180});
    }
    if(tipo==="acierto" && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      const fiesta=document.createElement("span");fiesta.className="confeti";fiesta.setAttribute("aria-hidden","true");
      for(let i=0;i<9;i++){
        const pieza=document.createElement("i");pieza.style.setProperty("--x",(i-4)*12+"px");
        pieza.style.setProperty("--y",(-22-Math.sin(i)*13)+"px");pieza.style.setProperty("--giro",(i*45)+"deg");
        fiesta.append(pieza);
      }
      salida.append(fiesta);setTimeout(()=>fiesta.remove(),760);
    }
  }
  function analizar(css) {
    const errores = [], pila = [], lineas = new Map(), propiedades = new Set(), pseudos = new Set();
    function problema(linea, texto) {
      const msg = "Línea " + linea + " · " + texto;
      if (!errores.includes(msg)) errores.push(msg);
    }
    const lineaEn = offset => css.slice(0,offset).split("\n").length;
    const apertura = {"{-token":"}", "[-token":"]", "(-token":")", "function-token":")"};
    csstree.tokenize(css,(tipo,ini,fin) => {
      const nombre = csstree.tokenNames[tipo], fragmento = css.slice(ini,fin);
      if (apertura[nombre]) pila.push([apertura[nombre],ini]);
      else if (["}-token","]-token",")-token"].includes(nombre)) {
        if (pila.at(-1)?.[0] === fragmento) pila.pop();
        else problema(lineaEn(ini),"Sobra «" + fragmento + "» o falta cerrar el bloque anterior.");
      } else if (nombre === "comment-token" && !fragmento.endsWith("*/")) problema(lineaEn(ini),"Cierra el comentario con */ para que el navegador lea las reglas siguientes.");
      else if (nombre === "bad-string-token" || (nombre==="string-token" && (fragmento.length===1 || fragmento.at(-1)!==fragmento[0]))) problema(lineaEn(ini),"Cierra las comillas del texto.");
    });
    if (pila.length) { const [cierre,ini] = pila.at(-1); problema(lineaEn(ini),"El bloque que empieza aquí necesita «" + cierre + "»."); }
    const ast = csstree.parse(css,{positions:true,onParseError(e) {
      problema(e.line || 1,"Revisa la sintaxis cerca de «" + (css.split("\n")[(e.line||1)-1] || "").trim().slice(0,65) + "». Escribe cada declaración como propiedad: valor; y coloca el selector antes de las llaves.");
    }});
    csstree.walk(ast, function(n) {
      if (n.type === "PseudoElementSelector") pseudos.add("::" + n.name);
      if (n.type !== "Declaration") return;
      const p = n.property, v = csstree.generate(n.value);
      lineas.set(p,n.loc.start.line); propiedades.add(p);
      if (this.atrule && ["property","font-face","counter-style","page"].includes(this.atrule.name)) return;
      if (!p.startsWith("--") && !CSS.supports(p,v)) {
        const conocida = CSS.supports(p,"initial");
        problema(n.loc.start.line, conocida
          ? "«" + v + "» no es un valor válido para " + p + ". Revisa la unidad, la ortografía o si falta un punto y coma antes de la siguiente propiedad."
          : "El navegador no reconoce la propiedad «" + p + "». Comprueba cómo se escribe.");
      }
    });
    return {ast, errores, propiedades:[...propiedades], pseudos:[...pseudos], lineas};
  }
  const estados = new Set(["hover","active","focus","focus-visible","focus-within","checked","valid","invalid","in-range","out-of-range","placeholder-shown"]);
  function prepararPrueba(ast) {
    const activos = new Set();
    const copia = csstree.clone(ast);
    csstree.walk(copia,{visit:"PseudoClassSelector",enter(n,item,lista) {
      if (!estados.has(n.name) || !lista) return;
      activos.add(n.name);
      const selector = csstree.parse("[data-prueba-"+n.name+"]",{context:"selector"});
      lista.replace(item, lista.createItem(selector.children.first));
    }});
    return {css:csstree.generate(copia),activos};
  }
  function documento(html) {
    const marco = document.createElement("iframe");
    marco.title = "Comprobación de estilos"; marco.setAttribute("aria-hidden","true"); marco.tabIndex = -1;
    marco.setAttribute("sandbox","allow-same-origin");
    marco.style.cssText="position:fixed;left:-20000px;top:0;width:680px;height:430px;opacity:0;pointer-events:none;border:0";
    // El marco usa una plantilla inerte y admite solo el marcado necesario para los ejercicios.
    const seguro = document.createElement("template"); seguro.innerHTML = html;
    const etiquetas = new Set("article main header footer section aside div span small h1 h2 h3 h4 h5 h6 p a b strong i em ol ul li form fieldset legend label input button nav table thead tbody tr th td br hr".split(" "));
    for (const nodo of seguro.content.querySelectorAll("*")) {
      if (!etiquetas.has(nodo.localName)) { nodo.remove(); continue; }
      for (const a of [...nodo.attributes]) {
        if (!/^(?:id|class|type|for|value|required|disabled|checked|min|max|placeholder|scope|data-[\w-]+)$/.test(a.name) && !(a.name==="href" && a.value.startsWith("#"))) nodo.removeAttribute(a.name);
      }
    }
    const listo = new Promise((ok,fallo) => {
      const plazo=setTimeout(()=>fallo(new Error("Tiempo de espera agotado")),5000);
      marco.onload=()=>{clearTimeout(plazo);ok()};
    });
    marco.srcdoc = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'"><body>';
    document.body.append(marco);
    return {marco, listo: listo.then(()=>{marco.contentDocument.body.append(seguro.content.cloneNode(true))})};
  }
  const nombres = {color:"color del texto","background-color":"color de fondo",padding:"relleno interior",margin:"margen exterior","font-size":"tamaño de letra",display:"disposición",width:"ancho",height:"alto","text-align":"alineación del texto","font-weight":"grosor de letra"};
  function nombreElemento(n) {
    return n.tagName.toLowerCase() + (n.id ? "#"+n.id : n.classList.length ? "."+[...n.classList].join(".") : "") +
      (n.children.length===0 && n.textContent.trim() ? " («"+n.textContent.trim().slice(0,30)+"»)" : "");
  }
  function instantanea(elementos, props, pseudos) {
    const valores=[];
    for (const elemento of elementos) for (const pseudo of pseudos) {
      const estilo=elemento.ownerDocument.defaultView.getComputedStyle(elemento,pseudo || null);
      for (const p of props) valores.push(estilo.getPropertyValue(p).trim());
    }
    return valores;
  }
  async function evaluar(op) {
    const tu = analizar(op.css);
    if (tu.errores.length) return ["Hay que corregir la sintaxis.",tu.errores.slice(0,5)];
    if (!tu.propiedades.length) return ["Todavía falta una declaración CSS.",["Selecciona un elemento del HTML y escribe una propiedad y un valor entre las llaves."]];
    const ref=analizar(op.meta), a=prepararPrueba(tu.ast), b=prepararPrueba(ref.ast);
    const {marco,listo}=documento(op.html);
    try {
      await listo;
      const doc=marco.contentDocument;
      const base=doc.createElement("style"), estilo=doc.createElement("style"), quieto=doc.createElement("style");
      doc.head.append(base,estilo,quieto); base.textContent=op.base;
      quieto.textContent="*,*::before,*::after{transition-duration:0s!important;animation-play-state:paused!important}";
      const elementos=[doc.documentElement,doc.body,...doc.body.querySelectorAll("*")];
      if (elementos.length>250) return ["CSS leído correctamente.",["Esta plantilla supera el tamaño de la prueba automática. Compara el resultado con el objetivo."]];
      const props=ref.propiedades.filter(p=>!["syntax","inherits","initial-value"].includes(p));
      const pseudos=["",...ref.pseudos], avisos=[], vistos=new Set();
      let comprobados=0;
      function comparar(contexto) {
        estilo.textContent=""; const antes=instantanea(elementos,props,pseudos);
        estilo.textContent=b.css; const meta=instantanea(elementos,props,pseudos);
        estilo.textContent=a.css; const respuesta=instantanea(elementos,props,pseudos);
        for(let i=0;i<meta.length;i++) {
          const p=props[i%props.length], j=Math.floor(i/props.length);
          const elem=elementos[Math.floor(j/pseudos.length)], pseudo=pseudos[j%pseudos.length];
          if (meta[i]!==antes[i]) comprobados++;
          if (meta[i]===respuesta[i] || vistos.has(p) || avisos.length>=4) continue;
          vistos.add(p);
          const lugar=nombreElemento(elem)+pseudo;
          const esperado=meta[i]||"(sin valor)", obtenido=respuesta[i]||"(sin valor)";
          const linea=tu.lineas.get(p);
          avisos.push(lugar+" · "+(nombres[p]||p)+". La referencia da «"+esperado+"» y tu CSS da «"+obtenido+"»"+contexto+". "+
            (meta[i]===antes[i] ? "Ese elemento también recibe un cambio. Revisa el alcance del selector." :
             respuesta[i]===antes[i] ? "El valor sigue como al principio. Comprueba el selector y si otra regla sobrescribe la propiedad." :
             "Revisa el valor, las unidades y el elemento al que aplicas la regla.") +
             (linea ? " Has escrito "+p+" en la línea "+linea+"." : ""));
        }
      }
      comparar("");
      if (/(@media|@container|min\(|max\(|clamp\(|\bvw\b)/i.test(op.meta)) {
        for(const ancho of [280,390,540]) {marco.style.width=ancho+"px"; marco.getBoundingClientRect(); comparar(" con una vista de "+ancho+" px");}
      }
      for(const estado of b.activos) {
        const controles=["checked","valid","invalid","in-range","out-of-range","placeholder-shown"].includes(estado);
        for(const n of elementos.filter(e=>controles ? e.matches("input") : !["HTML","BODY"].includes(e.tagName))) {
          n.setAttribute("data-prueba-"+estado,""); comparar(" en el estado :"+estado); n.removeAttribute("data-prueba-"+estado);
        }
      }
      if(avisos.length) return ["Hay diferencias con el objetivo.",avisos];
      if(!comprobados && a.css===b.css && op.original.replace(/>\s+</g,"><")===op.html.replace(/>\s+</g,"><")) return ["Las reglas coinciden con la solución.",["Prueba la interacción o preferencia indicada para ver el efecto en la vista previa."],"acierto"];
      if(!comprobados) return ["La sintaxis es válida. Falta comprobar el efecto.",["Esta prueba no ha podido distinguir el resultado del estado inicial. Revisa el HTML y prueba la interacción o condición indicada en el enunciado."]];
      return [op.clon ? "Los estilos comprobados coinciden con la referencia." : "Correcto en las comprobaciones del ejercicio.",[op.clon ? "¡Lo has conseguido! Compara los detalles con la captura ampliada." : "¡Bien hecho! Tu CSS consigue el resultado de referencia para los elementos y estados comprobados."],"acierto"];
    } finally {marco.remove();}
  }
  function conectar(obtener,volver) {
    irALinea=volver;
    boton.onclick=async()=>{
      const turno=++version;
      boton.disabled=true; mostrar("Comprobando el código…");
      try {const op=obtener(); const resultado=op.lenguaje==="html" ? comprobarHTML(op.html) : await evaluar(op); if(turno===version) mostrar(...resultado);}
      catch {if(turno===version) mostrar("No se pudo completar esta comprobación.",["Tu código sigue en el editor. Revisa la estructura de las reglas y vuelve a intentarlo."]);}
      finally {if(turno===version) boton.disabled=false;}
    };
    panel.querySelector("[data-editar]").onclick=()=>volver();
  }
  function lenguaje(tipo) {
    limpiar();
    boton.textContent="Comprobar "+tipo.toUpperCase();
    panel.querySelector("[data-editar]").textContent="Volver a mi "+tipo.toUpperCase();
  }
  return {conectar,limpiar,editado,lenguaje};
})();
