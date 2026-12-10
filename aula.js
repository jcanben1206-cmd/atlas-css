"use strict";
const el = id => document.getElementById(id);
const lecciones = modulos.flatMap((modulo, m) => modulo.lessons.map((leccion, i) => ({
  ...leccion, modulo, m, i, numero: m * 20 + i + 1
})));
const baseEjercicio = "body{font:16px/1.45 system-ui,sans-serif;color:#302d37;margin:18px}button,input{font:inherit}";
let actual, pestana = "css", borrador, memoria = {}, persistente = true;
let editor, numeroEditor;
const modelos = new Map();
const estadosEditor = new Map();
try {
  memoria = JSON.parse(localStorage.getItem("atlas-css-v1") || "{}") || {};
} catch { persistente = false; }
memoria.borradores ??= {};
memoria.hechas ??= {};
function guardar(cambio="ultima") {
  try {
    const reciente=JSON.parse(localStorage.getItem("atlas-css-v1")||"null")||memoria;
    if(cambio==="borrador"){
      reciente.borradores??={};reciente.borradores[actual.numero]=borrador;
    }else if(cambio==="hecha"){
      reciente.hechas??={};reciente.hechas[actual.numero]=memoria.hechas[actual.numero];
    }else reciente.ultima=actual.numero;
    localStorage.setItem("atlas-css-v1", JSON.stringify(reciente));
    memoria=reciente;memoria.borradores??={};memoria.hechas??={};
  }
  catch { persistente = false; }
  el("estado").textContent = persistente ? "Cambios guardados en este navegador." : "Cambios disponibles durante esta sesión.";
}
function numero(n) { return String(n).padStart(3, "0"); }
function clave(texto) { return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); }
function formatear(css) {
  let nivel = 0, pieza = "", comilla = "", lineas = [];
  function linea() {
    if (pieza.trim()) lineas.push("  ".repeat(nivel) + pieza.trim());
    pieza = "";
  }
  for (const c of css) {
    if (comilla) { pieza += c; if (c === comilla) comilla = ""; continue; }
    if (c === '"' || c === "'") { comilla = c; pieza += c; }
    else if (c === "{") { pieza = pieza.trim() + " {"; linea(); nivel++; }
    else if (c === "}") { linea(); nivel = Math.max(0,nivel-1); pieza = "}"; linea(); }
    else if (c === ";") { pieza += c; linea(); }
    else pieza += c;
  }
  linea(); return lineas.join("\n");
}
function vista() {
  const politica = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'";
  const base = baseEjercicio;
  el("vista").srcdoc = '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="' + politica + '"><style>' + base + '\n' + actual.modulo.base + '\n' + borrador.css.replace(/<\/style/gi,"<\\/style") + '</style><body>' + borrador.html + '</body></html>';
}
function pestaña(nombre) {
  if(pestana!==nombre) correccionCSS.lenguaje(nombre);
  pestana = nombre;
  el("cssTab").setAttribute("aria-pressed", nombre === "css");
  el("htmlTab").setAttribute("aria-pressed", nombre === "html");
  el("codigo").value = borrador[nombre];
  el("codigo").setAttribute("aria-label", "Editor de " + nombre.toUpperCase());
  if (editor) mostrarArchivo(nombre);
}
function htmlInicial(fragmento) {
  let profundidad = 0;
  return fragmento.replace(/>\s*</g, ">\n<").split("\n").map(linea => {
    if (/^<\//.test(linea)) profundidad = Math.max(0, profundidad - 1);
    const texto = "    ".repeat(profundidad) + linea;
    if (/^<[\w-]+(?:\s[^>]*)?>$/.test(linea) && !/^<(?:input|br|hr|img)\b/i.test(linea)) profundidad++;
    return texto;
  }).join("\n");
}
function mostrarArchivo(lenguaje) {
  const anterior = editor.getModel();
  if (anterior) estadosEditor.set(anterior.uri.toString(), editor.saveViewState());
  if (numeroEditor !== actual.numero) {
    editor.setModel(null);
    for (const modelo of modelos.values()) modelo.dispose();
    modelos.clear();
    estadosEditor.clear();
    numeroEditor = actual.numero;
  }
  if (!modelos.has(lenguaje)) {
    const archivo = lenguaje === "html" ? "index.html" : "estilos.css";
    const uri = monaco.Uri.parse("file:///leccion-" + actual.numero + "/" + archivo);
    const modelo = monaco.editor.createModel(borrador[lenguaje], lenguaje, uri);
    modelo.updateOptions({ tabSize: 4, insertSpaces: true });
    modelos.set(lenguaje, modelo);
  }
  const modelo = modelos.get(lenguaje);
  editor.setModel(modelo);
  const estado = estadosEditor.get(modelo.uri.toString());
  if (estado) editor.restoreViewState(estado);
  editor.updateOptions({ ariaLabel: "Editor de " + lenguaje.toUpperCase() });
}
function iniciarEditor() {
  const base = "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/";
  const loader = document.createElement("script");
  loader.src = base + "vs/loader.js";
  const fallo = () => { el("estado").textContent = "Monaco no ha podido cargar. Puedes seguir escribiendo en el editor básico."; };
  loader.onerror = fallo;
  loader.onload = () => {
    window.MonacoEnvironment = {
      getWorkerUrl() {
        const inicio = "self.MonacoEnvironment={baseUrl:" + JSON.stringify(base) + "};importScripts(" + JSON.stringify(base + "vs/base/worker/workerMain.js") + ");";
        return "data:text/javascript;charset=utf-8," + encodeURIComponent(inicio);
      }
    };
    window.require.config({ paths: { vs: base + "vs" }, "vs/nls": { availableLanguages: { "*": "es" } } });
    window.require(["vs/editor/editor.main"], () => {
      if (window.emmetMonaco) {
        emmetMonaco.emmetHTML(monaco);
        emmetMonaco.emmetCSS(monaco);
      }
      const campo = el("codigo");
      const panel = document.createElement("div");
      panel.className = "editor-monaco";
      campo.after(panel);
      editor = monaco.editor.create(panel, {
        fontFamily: "'IBM Plex Mono', Consolas, monospace", tabCompletion:"on", quickSuggestionsDelay: 70, model: null, theme: "vs-dark", automaticLayout: true,
        minimap: { enabled: false }, fontSize: 14, lineHeight: 22,
        tabSize: 4, insertSpaces: true, detectIndentation: false,
        autoIndent: "full", autoClosingBrackets: "always", autoClosingQuotes: "always",
        guides: { indentation: true, bracketPairs: true }, bracketPairColorization: { enabled: true },
        lineNumbersMinChars: 2, folding: true, glyphMargin: false, scrollBeyondLastLine: false,
        fixedOverflowWidgets: true, wordWrap: "on", padding: { top: 10, bottom: 10 }
      });
      mostrarArchivo(pestana);
      campo.hidden = true;
      el("cssTab").textContent = "estilos.css";
      el("htmlTab").textContent = "index.html";
      editor.onDidChangeModelContent(() => {
        const modelo = editor.getModel();
        if (modelo && modelo === modelos.get(pestana)) {
          campo.value = modelo.getValue();
          campo.oninput();
        }
      });
    }, fallo);
  };
  document.head.append(loader);
}
function progreso() {
  const cuenta = lecciones.filter(l => memoria.hechas[l.numero]).length;
  el("progreso").textContent = cuenta + " / " + lecciones.length + " completadas";
  const hecha = !!memoria.hechas[actual.numero];
  el("hecha").textContent = hecha ? "✓ Completada" : "Marcar completada";
  el("hecha").setAttribute("aria-pressed", hecha);
  rutaAtlas.actualizar(lecciones,memoria.hechas);
}
const capitulos = ["Introducción y primeras reglas","Modelo de caja","Pseudoclases y selectores","Estados interactivos","Distribución con Flexbox","Primeros pasos con Grid","Posicionamiento","Unidades relativas y absolutas","Animaciones y transiciones","La cascada"];
function abrirLeccion(n) {
  correccionCSS.limpiar();
  actual = lecciones[n-1] || lecciones[0];
  const m = actual.modulo;
  const guardado = memoria.borradores[actual.numero];
  borrador = guardado || {css:"/* Escribe tu CSS aquí */\n",html:htmlInicial(m.html)};
  if (guardado && guardado.html === m.html.replace(/></g, ">\n<")) {
    borrador.html = htmlInicial(m.html);
  }
  el("nivel").textContent = m.level;
  el("nivel").dataset.nivel=m.level;
  el("posicion").textContent = numero(actual.numero) + " / 200 · " + m.name;
  el("titulo").textContent = actual.title;
  document.querySelector(".fichero-ide").textContent = numero(actual.numero)+" / "+actual.title;
  el("teoria").textContent = actual.theory;
  el("reto").textContent = actual.goal;
  el("respuesta").textContent = formatear(actual.css);
  el("tutorial").open = false; el("solucion").open = false;
  const inicio = actual.css.split("{")[0].trim();
  const propiedad = actual.css.match(/(?:^|[;{])\s*([\w-]+)\s*:/)?.[1];
  const pasos = ["Abre HTML y localiza las etiquetas y clases que menciona el ejercicio.",
    "Vuelve a CSS. Empieza por «" + inicio + "» y abre un bloque con llaves.",
    propiedad ? "Dentro del bloque correspondiente, prueba la propiedad «" + propiedad + "». " + actual.goal : actual.goal,
    "Compara la vista con el objetivo. Si te atascas, abre la solución y prueba a cambiar un valor para observar su efecto."];
  el("pasos").replaceChildren(...pasos.map(p=>{const li=document.createElement("li");li.textContent=p;return li}));
  el("capitulo").href = "https://www.youtube.com/watch?v=TlJbu0BMLaY&t=" + m.video + "s";
  el("videoTema").textContent = capitulos[actual.m] + " · Abrir en el minuto correspondiente.";
  el("anterior").disabled = actual.numero === 1;
  el("siguiente").disabled = actual.numero === lecciones.length;
  for(const [id,paso,nombre] of [["anterior",-1,"Anterior"],["siguiente",1,"Siguiente"]]){
    const btn=el(id), destino=lecciones[actual.numero-1+paso], titulo=document.createElement("strong"),detalle=document.createElement("span");
    titulo.textContent=id==="anterior"?"← "+nombre:nombre+" →";
    detalle.textContent=destino ? numero(destino.numero)+" · "+destino.title : (paso<0?"Inicio del curso":"Fin del curso");
    btn.replaceChildren(titulo,detalle);btn.setAttribute("aria-keyshortcuts","Alt+Shift+Arrow"+(paso<0?"Left":"Right"));
  }
  memoria.ultima = actual.numero;
  pestaña("css"); vista(); progreso(); guardar();
}
function ir(n) {
  if (n < 1 || n > lecciones.length) return;
  if (location.hash === "#leccion-" + n) { abrirLeccion(n); el("aula").scrollIntoView(); }
  else location.hash = "leccion-" + n;
}
function ruta(inicial) {
  const n = Number(location.hash.match(/^#leccion-(\d+)$/)?.[1]);
  if (n >= 1 && n <= lecciones.length) {
    abrirLeccion(n); el("aula").scrollIntoView();
    if(!inicial){
      el("titulo").focus({preventScroll:true});
      if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.querySelector(".guia").animate?.([{opacity:.55,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:180});
    }
  } else if (inicial) abrirLeccion(memoria.ultima || 1);
}
function indice() {
  const buscado = clave(el("buscar").value.trim()), nivel = el("filtro").querySelector('[aria-pressed="true"]').dataset.nivel;
  const lista = el("listado"); lista.replaceChildren(); let total = 0;
  for (const m of modulos) {
    const grupo = lecciones.filter(l => l.modulo === m && (nivel==="Todos" || nivel===m.level) &&
      clave([numero(l.numero),l.title,m.name,l.theory,l.css,m===modulos[2]?"pseudoclases":""].join(" ")).includes(buscado));
    if (!grupo.length) continue;
    total += grupo.length;
    const d = document.createElement("details"), s = document.createElement("summary");
    const modulo=grupo[0].m, etiqueta=document.createElement("small"),nombre=document.createElement("span");
    etiqueta.className="nivel-tag";etiqueta.dataset.nivel=m.level;etiqueta.textContent=m.level;
    nombre.textContent=m.name+" · "+grupo.length;
    s.append(rutaAtlas.icono(modulo),nombre,etiqueta);
    d.style.setProperty("--color-mod",rutaAtlas.colores[modulo]);d.style.setProperty("--orden",String(lista.childElementCount));d.append(s);
    d.open = !!buscado || m === actual.modulo;
    for (const l of grupo) {
      const enlace = document.createElement("a"); enlace.href = "#leccion-" + l.numero;
      enlace.textContent = numero(l.numero) + "   " + l.title + (memoria.hechas[l.numero] ? "  ✓" : "");
      if(memoria.hechas[l.numero]){enlace.classList.add("terminada");enlace.setAttribute("aria-label",l.title+" · Completada");}
      if (l === actual) enlace.setAttribute("aria-current","page");
      enlace.onclick = ev => {ev.preventDefault();el("indice").close();ir(l.numero)};
      d.append(enlace);
    }
    lista.append(d);
  }
  el("cuenta").textContent = total ? total + " lecciones disponibles" : "Sin resultados. Prueba otro término o nivel.";
}
el("abrir").onclick = () => {indice();el("indice").showModal();el("buscar").focus()};
el("cerrar").onclick = () => el("indice").close();
el("buscar").oninput = indice;
el("filtro").onclick = e=>{
  const btn=e.target.closest("[data-nivel]");if(!btn)return;
  for(const c of el("filtro").querySelectorAll("button"))c.setAttribute("aria-pressed",c===btn);
  indice();
};
el("cssTab").onclick = () => pestaña("css"); el("htmlTab").onclick = () => pestaña("html");
el("continuar").onclick = () => ir(actual.numero);
el("anterior").onclick = () => ir(actual.numero-1);
el("siguiente").onclick = () => ir(actual.numero+1);
el("hecha").onclick = () => {
  memoria.hechas[actual.numero] = !memoria.hechas[actual.numero];
  if(memoria.hechas[actual.numero])rutaAtlas.estudiar();
  guardar("hecha");progreso();
};
el("codigo").oninput = () => {
  correccionCSS.editado();
  borrador[pestana] = el("codigo").value;
  memoria.borradores[actual.numero] = borrador;
  rutaAtlas.estudiar();vista();guardar("borrador");
};
correccionCSS.conectar(() => ({
  css:borrador.css, html:borrador.html, lenguaje:pestana, meta:actual.css, original:actual.modulo.html,
  base:baseEjercicio+"\n"+actual.modulo.base
}), linea => {
  estudioAtlas.enfocar(editor,el("codigo"),linea);
});
estudioAtlas.iniciar(()=>({id:"leccion-"+actual.numero,html:borrador.html,css:"/* Estilos iniciales del ejercicio */\n"+baseEjercicio+"\n"+actual.modulo.base+"\n\n"+borrador.css}));
window.addEventListener("hashchange",()=>ruta(false));
window.addEventListener("storage",e=>{
  if(e.key!=="atlas-css-v1"||!e.newValue)return;
  try{const nueva=JSON.parse(e.newValue);memoria.hechas=nueva.hechas||{};memoria.borradores=nueva.borradores||{};progreso();if(el("indice").open)indice();}catch{}
});
document.addEventListener("keydown",e=>{
  if(e.defaultPrevented||!e.altKey||!e.shiftKey||e.ctrlKey||e.metaKey||el("indice").open||document.fullscreenElement||document.querySelector(".estudio.ampliado"))return;
  if(e.target.closest?.("input,textarea,select,[contenteditable=true],.monaco-editor"))return;
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();ir(actual.numero+(e.key==="ArrowLeft"?-1:1));}
});
ruta(true);
iniciarEditor();
