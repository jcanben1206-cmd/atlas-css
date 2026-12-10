"use strict";
const porId = id => document.getElementById(id);
const escritos = new Map();
const baseMonaco = "https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/";
let reto, editor, modeloCSS, modeloHTML, lenguaje = "css", cargaIniciada = false;
function leer(id) {
  if (escritos.has(id)) return escritos.get(id);
  try { return localStorage.getItem("atlas-clon-css-" + id) ?? ""; }
  catch { return ""; }
}
function guardar(css) {
  rutaAtlas.estudiar();
  correccionCSS.editado();
  escritos.set(reto.id, css);
  try {
    localStorage.setItem("atlas-clon-css-" + reto.id, css);
    porId("aviso").textContent = "CSS guardado en este navegador.";
  } catch { porId("aviso").textContent = "CSS disponible durante esta sesión."; }
  pintar(css);
}
function pintar(css) {
  const politica = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'";
  porId("salida").srcdoc = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + politica + '"><style>' + css.replace(/<\/style/gi,"<\\/style") + '</style></head><body>' + reto.html + '</body></html>';
}
function ajustar() { porId("salida").style.transform = "scale(" + porId("visor").clientWidth / 680 + ")"; }
new ResizeObserver(ajustar).observe(porId("visor"));
function seleccionar(tipo) {
  lenguaje = tipo;
  const html = tipo === "html", campo = porId("simple");
  campo.readOnly = html; campo.value = html ? reto.html : leer(reto.id);
  campo.setAttribute("aria-label", html ? "HTML de referencia, solo lectura" : "Editor de CSS");
  porId("estilo").setAttribute("aria-pressed", !html);
  porId("plantilla").setAttribute("aria-pressed", html);
  if (editor) {
    editor.setModel(html ? modeloHTML : modeloCSS);
    editor.updateOptions({readOnly:html, ariaLabel:campo.getAttribute("aria-label")});
  }
}
function modelos() {
  editor.setModel(null);
  modeloCSS?.dispose(); modeloHTML?.dispose();
  modeloCSS = monaco.editor.createModel(leer(reto.id), "css");
  modeloHTML = monaco.editor.createModel(reto.html, "html");
  modeloCSS.updateOptions({tabSize:4,insertSpaces:true});
  modeloCSS.onDidChangeContent(() => guardar(modeloCSS.getValue()));
  seleccionar(lenguaje);
}
function cargarEditor() {
  if (cargaIniciada) return;
  cargaIniciada = true;
  const script = document.createElement("script");
  script.src = baseMonaco + "vs/loader.js";
  script.onload = () => {
    window.MonacoEnvironment = {getWorkerUrl() {
      const inicio = "self.MonacoEnvironment={baseUrl:" + JSON.stringify(baseMonaco) + "};importScripts(" + JSON.stringify(baseMonaco+"vs/base/worker/workerMain.js") + ");";
      return "data:text/javascript;charset=utf-8," + encodeURIComponent(inicio);
    }};
    window.require.config({paths:{vs:baseMonaco+"vs"}, "vs/nls":{availableLanguages:{"*":"es"}}});
    window.require(["vs/editor/editor.main"], () => {
      if (window.emmetMonaco) {
        emmetMonaco.emmetHTML(monaco);
        emmetMonaco.emmetCSS(monaco);
      }
      porId("monacoClon").hidden = false;
      editor = monaco.editor.create(porId("monacoClon"), {fontFamily: "'IBM Plex Mono', Consolas, monospace", tabCompletion:"on",quickSuggestionsDelay:70,model:null,theme:"vs-dark",automaticLayout:true,
        minimap:{enabled:false},fontSize:14,lineHeight:22,autoIndent:"full",tabSize:4,insertSpaces:true,
        detectIndentation:false,scrollBeyondLastLine:false,wordWrap:"on",lineNumbersMinChars:2,
        bracketPairColorization:{enabled:true},guides:{indentation:true,bracketPairs:true}});
      porId("simple").hidden = true; modelos();
    });
  };
  document.head.append(script);
}
function catalogo() {
  for (const r of retos) {
    const enlace = document.createElement("a"); enlace.href = "#" + r.id; enlace.className = "reto";
    const imagen = new Image(680,430); imagen.src = r.foto; imagen.alt = "";
    const texto = document.createElement("div");
    for (const [tag,valor] of [["small",r.nivel],["h2",r.nombre],["p",r.tema]]) {
      const nodo = document.createElement(tag); nodo.textContent = valor; texto.append(nodo);
    }
    enlace.append(imagen,texto); porId("tarjetas").append(enlace);
  }
}
function navegar() {
  correccionCSS.limpiar();
  const elegido = retos.find(r => "#" + r.id === location.hash);
  porId("catalogo").hidden = !!elegido; porId("taller").hidden = !elegido;
  if (porId("zoom").open) porId("zoom").close();
  window.scrollTo(0,0);
  if (!elegido) { document.title = "Clona la página · Atlas CSS"; return; }
  reto = elegido; lenguaje = "css"; document.title = reto.nombre + " · Atlas CSS";
  porId("nombreClon").textContent = reto.nombre; porId("objetivoClon").textContent = reto.objetivo;
  porId("nivelClon").textContent = reto.nivel + " · " + reto.tema;
  porId("pistaClon").textContent = reto.pista; porId("paletaClon").textContent = reto.paleta;
  porId("ayuda").open = false; porId("aviso").textContent = "Tu CSS se guarda por separado para cada reto.";
  for (const id of ["referencia","grande"]) {
    porId(id).src = reto.foto; porId(id).alt = "Diseño objetivo de " + reto.nombre + ". " + reto.objetivo;
  }
  porId("superpuesta").src=reto.foto;
  if (editor) modelos(); else { seleccionar("css"); cargarEditor(); }
  pintar(leer(reto.id)); ajustar();
}
porId("simple").oninput = () => { if (lenguaje === "css") guardar(porId("simple").value); };
porId("estilo").onclick = () => seleccionar("css");
porId("plantilla").onclick = () => seleccionar("html");
porId("ampliar").onclick = () => porId("zoom").showModal();
porId("cerrarZoom").onclick = () => porId("zoom").close();
correccionCSS.conectar(() => ({
  css:leer(reto.id), html:reto.html, meta:metasClones[reto.id], original:reto.html, base:"", clon:true
}), linea => {
  seleccionar("css");
  estudioAtlas.enfocar(editor,porId("simple"),linea);
});
estudioAtlas.iniciar(()=>({id:reto.id,html:reto.html,css:leer(reto.id)}));
window.addEventListener("hashchange", navegar);
catalogo(); navegar();
