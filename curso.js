const modulos = [
  {
    "name": "Primeros estilos",
    "level": "Inicial",
    "html": "<article class=\"postal\"><small>CUADERNO DE VIAJE</small><h1>Un día en Sevilla</h1><p>El paseo empieza junto al río. Cruza el puente y sigue la calle hasta el mercado.</p><a href=\"#ruta\">Leer la ruta</a></article>",
    "base": "",
    "video": 0,
    "lessons": [
      {
        "title": "Tu primera regla",
        "goal": "Pon el título de la postal en azul marino.",
        "theory": "HTML aporta el contenido y CSS decide su aspecto. Una regla empieza con un selector como h1. Entre llaves escribes una propiedad, dos puntos y un valor. El punto y coma separa declaraciones.",
        "css": "h1 { color: navy; }"
      },
      {
        "title": "El fondo del papel",
        "goal": "Pinta de crema toda la postal.",
        "theory": "background-color rellena la caja del elemento, incluido su espacio interior. Una clase del HTML se selecciona escribiendo un punto delante de su nombre.",
        "css": ".postal { background-color: papayawhip; }"
      },
      {
        "title": "Una familia de letras",
        "goal": "Haz que la postal use una letra con remates.",
        "theory": "font-family se hereda de padres a hijos. Una familia genérica como serif permite usar una fuente disponible en el dispositivo.",
        "css": ".postal { font-family: Georgia, serif; }"
      },
      {
        "title": "Tamaño del titular",
        "goal": "Aumenta el título a 36 píxeles.",
        "theory": "font-size controla el tamaño del texto. Un número distinto de cero necesita una unidad de longitud cuando expresa un tamaño fijo.",
        "css": "h1 { font-size: 36px; }"
      },
      {
        "title": "Peso del enlace",
        "goal": "Marca el enlace en negrita.",
        "theory": "font-weight cambia el grosor de los trazos. El peso 700 suele corresponder a negrita en las familias habituales.",
        "css": "a { font-weight: 700; }"
      },
      {
        "title": "Una nota en cursiva",
        "goal": "Inclina el texto de la entradilla pequeña.",
        "theory": "font-style permite usar la variante cursiva de la familia. El navegador puede simularla si la fuente carece de esa variante.",
        "css": "small { font-style: italic; }"
      },
      {
        "title": "Centrar líneas",
        "goal": "Centra el titular sin mover la postal.",
        "theory": "text-align alinea el contenido en línea dentro del ancho del bloque. En un encabezado ancho el efecto se aprecia enseguida.",
        "css": "h1 { text-align: center; }"
      },
      {
        "title": "Interlineado legible",
        "goal": "Da al párrafo un interlineado de 1,7.",
        "theory": "Un line-height sin unidad multiplica el tamaño de letra del propio elemento. Estrecha la vista para ver varias líneas.",
        "css": "p { line-height: 1.7; }"
      },
      {
        "title": "Espacio entre letras",
        "goal": "Separa 3 px las letras del antetítulo.",
        "theory": "letter-spacing añade distancia entre caracteres. Los rótulos cortos permiten apreciar su efecto con facilidad.",
        "css": "small { letter-spacing: 3px; }"
      },
      {
        "title": "Espacio entre palabras",
        "goal": "Separa las palabras del párrafo 5 px adicionales.",
        "theory": "word-spacing modifica los espacios entre palabras y conserva la separación interna de sus letras.",
        "css": "p { word-spacing: 5px; }"
      },
      {
        "title": "Mayúsculas visuales",
        "goal": "Muestra el enlace en mayúsculas.",
        "theory": "text-transform cambia la presentación del texto. El contenido original del HTML se conserva al editarlo.",
        "css": "a { text-transform: uppercase; }"
      },
      {
        "title": "Subrayado doble",
        "goal": "Dale al enlace dos líneas de subrayado.",
        "theory": "text-decoration-style cambia el trazo de una decoración existente. Los enlaces suelen llevar subrayado por defecto.",
        "css": "a { text-decoration-style: double; }"
      },
      {
        "title": "Separar el subrayado",
        "goal": "Aleja 5 px el subrayado de las letras.",
        "theory": "text-underline-offset evita que la línea quede demasiado pegada a los trazos descendentes.",
        "css": "a { text-underline-offset: 5px; }"
      },
      {
        "title": "Sangría de entrada",
        "goal": "Sangra 2 em la primera línea del párrafo.",
        "theory": "text-indent desplaza el comienzo de la primera línea. La unidad em toma como referencia el tamaño de letra del elemento.",
        "css": "p { text-indent: 2em; }"
      },
      {
        "title": "Un color hexadecimal",
        "goal": "Colorea el antetítulo con el verde #20544d.",
        "theory": "Un color hexadecimal de seis cifras dedica dos a rojo, dos a verde y dos a azul. El símbolo inicial forma parte del valor.",
        "css": "small { color: #20544d; }"
      },
      {
        "title": "Color con transparencia",
        "goal": "Aplica un fondo azul al 15 % de opacidad al título.",
        "theory": "En la sintaxis moderna de rgb el canal alfa se escribe después de una barra. Solo ese color incorpora transparencia.",
        "css": "h1 { background-color: rgb(0 100 255 / 15%); }"
      },
      {
        "title": "Matiz y saturación",
        "goal": "Da al enlace un violeta de matiz 265 grados.",
        "theory": "hsl separa el matiz, la saturación y la luminosidad. Mantén los porcentajes y cambia el ángulo para recorrer los colores.",
        "css": "a { color: hsl(265 70% 40%); }"
      },
      {
        "title": "Compartir una declaración",
        "goal": "Pinta del mismo granate el título y el enlace usando una regla.",
        "theory": "Las comas agrupan selectores independientes. La declaración se aplica a cada grupo de coincidencias.",
        "css": "h1, a { color: maroon; }"
      },
      {
        "title": "Orden de aparición",
        "goal": "Escribe dos reglas de color para el párrafo y haz que gane teal sobre brown.",
        "theory": "Con el mismo origen, capa, importancia y especificidad gana la declaración válida que aparece después. Invierte las reglas para comprobarlo.",
        "css": "p { color: brown; } p { color: teal; }"
      },
      {
        "title": "Herencia explícita",
        "goal": "Pinta la postal de morado y consigue que el enlace copie ese color.",
        "theory": "Los enlaces tienen un color propio de la hoja del navegador. inherit pide expresamente el valor calculado del padre.",
        "css": ".postal { color: purple; } a { color: inherit; }"
      }
    ]
  },
  {
    "name": "Cajas y medidas",
    "level": "Inicial",
    "html": "<article class=\"caja\"><b>Billete de ida</b><p>Sevilla · Córdoba</p><small>Andén 04</small></article>",
    "base": ".caja {background:#fff1cd;border:2px solid #735625}",
    "video": 5220,
    "lessons": [
      {
        "title": "Ancho fijo",
        "goal": "Haz que la caja mida 180 px de ancho de contenido.",
        "theory": "width controla el ancho. Con content-box el borde se suma al tamaño indicado.",
        "css": ".caja { width: 180px; }"
      },
      {
        "title": "Ancho relativo",
        "goal": "Haz que el billete ocupe el 75 % del ancho disponible.",
        "theory": "Un porcentaje de ancho se resuelve respecto al bloque contenedor. Cambia el ancho de la vista y observa el resultado.",
        "css": ".caja { width: 75%; }"
      },
      {
        "title": "Ancho máximo",
        "goal": "Deja crecer la caja hasta 240 px como máximo.",
        "theory": "max-width establece un techo. Si el contenedor se estrecha, un bloque de ancho automático puede encogerse.",
        "css": ".caja { max-width: 240px; }"
      },
      {
        "title": "Altura mínima",
        "goal": "Reserva como mínimo 160 px de altura.",
        "theory": "min-height garantiza espacio sin impedir el crecimiento si añades contenido.",
        "css": ".caja { min-height: 160px; }"
      },
      {
        "title": "Aire interior",
        "goal": "Separa 20 px el contenido de todos los bordes.",
        "theory": "padding crea espacio dentro del fondo pintado. Compara la distancia del título al borde antes y después.",
        "css": ".caja { padding: 20px; }"
      },
      {
        "title": "Dos ejes de relleno",
        "goal": "Añade 8 px arriba y abajo y 24 px a los lados.",
        "theory": "Con dos valores de padding el primero corresponde al eje vertical y el segundo al horizontal.",
        "css": ".caja { padding: 8px 24px; }"
      },
      {
        "title": "Cuatro lados",
        "goal": "Aplica rellenos de 4, 12, 24 y 32 px empezando por arriba.",
        "theory": "La notación de cuatro valores gira en sentido horario desde el borde superior.",
        "css": ".caja { padding: 4px 12px 24px 32px; }"
      },
      {
        "title": "Separación exterior",
        "goal": "Deja 24 px de espacio exterior a cada lado.",
        "theory": "margin separa la caja de sus vecinos. Ese espacio muestra el fondo que hay detrás del billete.",
        "css": ".caja { margin: 24px; }"
      },
      {
        "title": "Centrar un bloque",
        "goal": "Limita el ancho a 180 px y centra el billete.",
        "theory": "Dos márgenes automáticos horizontales se reparten el espacio disponible. El bloque necesita espacio sobrante para desplazarse.",
        "css": ".caja { width: 180px; margin-inline: auto; }"
      },
      {
        "title": "Grosor del borde",
        "goal": "Engrosa el borde existente hasta 6 px.",
        "theory": "border-width modifica los cuatro lados manteniendo el estilo y color definidos anteriormente.",
        "css": ".caja { border-width: 6px; }"
      },
      {
        "title": "Borde discontinuo",
        "goal": "Haz que el contorno del billete parezca una línea de corte.",
        "theory": "border-style admite dashed para guiones y dotted para puntos. El grosor afecta al tamaño del dibujo.",
        "css": ".caja { border-style: dashed; }"
      },
      {
        "title": "Borde de acento",
        "goal": "Destaca solo el borde inicial con 8 px azules.",
        "theory": "border-inline-start sigue la dirección de escritura. En texto horizontal de izquierda a derecha coincide con el borde izquierdo.",
        "css": ".caja { border-inline-start: 8px solid royalblue; }"
      },
      {
        "title": "Esquinas redondas",
        "goal": "Redondea las cuatro esquinas con un radio de 16 px.",
        "theory": "border-radius curva tanto el borde como el fondo en las esquinas.",
        "css": ".caja { border-radius: 16px; }"
      },
      {
        "title": "Una sola esquina",
        "goal": "Curva únicamente la esquina superior derecha 32 px.",
        "theory": "Los radios individuales permiten siluetas asimétricas sin añadir elementos al documento.",
        "css": ".caja { border-top-right-radius: 32px; }"
      },
      {
        "title": "Contar bordes y rellenos",
        "goal": "Consigue 200 px de ancho total con 24 px de relleno y el borde existente.",
        "theory": "border-box incluye el borde y el relleno en el ancho indicado. El área de contenido absorbe la diferencia.",
        "css": ".caja { box-sizing: border-box; width: 200px; padding: 24px; }"
      },
      {
        "title": "Sombra exterior",
        "goal": "Proyecta una sombra suave hacia abajo.",
        "theory": "box-shadow recibe desplazamiento horizontal, vertical y desenfoque. Un color translúcido suaviza el efecto.",
        "css": ".caja { box-shadow: 0 8px 16px #39290040; }"
      },
      {
        "title": "Sombra interior",
        "goal": "Oscurece ligeramente el interior del borde.",
        "theory": "La palabra inset dibuja la sombra hacia el interior. Prueba a quitarla y compara la dirección del relieve.",
        "css": ".caja { box-shadow: inset 0 0 14px #80600066; }"
      },
      {
        "title": "Contorno separado",
        "goal": "Rodea el billete con una línea verde a 4 px del borde.",
        "theory": "outline se dibuja fuera del borde sin reservar espacio en el flujo. outline-offset desplaza su trazado.",
        "css": ".caja { outline: 2px solid teal; outline-offset: 4px; }"
      },
      {
        "title": "Proporción del billete",
        "goal": "Dale una proporción de dos a uno con ancho de 220 px.",
        "theory": "aspect-ratio propone una relación entre ancho y alto. Deja una de las dimensiones automática para que pueda calcularse.",
        "css": ".caja { width: 220px; aspect-ratio: 2 / 1; }"
      },
      {
        "title": "Ajustarse al texto",
        "goal": "Haz que el billete deje de ocupar toda la fila y abrace su contenido.",
        "theory": "fit-content calcula un ancho ajustado al contenido y al espacio disponible. Observa dónde acaba el borde derecho.",
        "css": ".caja { width: fit-content; padding: 12px; }"
      }
    ]
  },
  {
    "name": "Selectores y pseudoelementos",
    "level": "Inicial",
    "html": "<section id=\"garaje\"><h2>Parrilla de salida</h2><ol class=\"lista\"><li data-marca=\"Toyota\">Supra</li><li class=\"activo\" data-marca=\"Mazda\">RX-7</li><li data-marca=\"BMW\">M3</li><li data-marca=\"Toyota\">AE86</li></ol><p>Elige tu coche favorito.</p><p>Salida en cinco minutos.</p></section>",
    "base": "li {padding:4px}",
    "video": 2537,
    "lessons": [
      {
        "title": "Seleccionar por tipo",
        "goal": "Subraya todos los nombres de coche.",
        "theory": "Un selector de tipo coincide con cada etiqueta de ese nombre. Todos los coches son elementos li.",
        "css": "li { text-decoration: underline; }"
      },
      {
        "title": "Seleccionar por clase",
        "goal": "Marca de azul el coche que lleva la clase activo.",
        "theory": "Una clase puede compartirse entre elementos. El punto indica que buscas un valor del atributo class.",
        "css": ".activo { color: blue; }"
      },
      {
        "title": "Seleccionar por identificador",
        "goal": "Pon un borde verde alrededor de todo el garaje.",
        "theory": "El prefijo # localiza un id. En un documento cada id debe identificar un único elemento.",
        "css": "#garaje { border: 2px solid teal; }"
      },
      {
        "title": "Descendientes",
        "goal": "Pon en cursiva los coches que estén dentro de la lista.",
        "theory": "Un espacio entre selectores busca descendientes a cualquier profundidad.",
        "css": ".lista li { font-style: italic; }"
      },
      {
        "title": "Hijos directos",
        "goal": "Subraya el aviso de cada párrafo que sea hijo directo del garaje.",
        "theory": "El combinador > exige un solo salto entre padre e hijo. Un párrafo dentro de otro bloque quedaría fuera.",
        "css": "#garaje > p { text-decoration: underline; }"
      },
      {
        "title": "Hermano inmediato",
        "goal": "Resalta solo el aviso inmediatamente posterior a la lista.",
        "theory": "El signo + conecta dos hermanos contiguos. El elemento que recibe el estilo se escribe a la derecha.",
        "css": "ol + p { background: gold; }"
      },
      {
        "title": "Hermanos posteriores",
        "goal": "Pinta los dos avisos que vienen después de la lista.",
        "theory": "La virgulilla selecciona hermanos posteriores aun cuando haya otro elemento entre ellos.",
        "css": "ol ~ p { color: teal; }"
      },
      {
        "title": "Atributo presente",
        "goal": "Traza un borde izquierdo en los elementos que tengan data-marca.",
        "theory": "Los corchetes permiten seleccionar por presencia de un atributo personalizado, cualquiera que sea su valor.",
        "css": "[data-marca] { border-left: 3px solid orange; }"
      },
      {
        "title": "Atributo exacto",
        "goal": "Pon en negrita únicamente los Toyota.",
        "theory": "El operador igual dentro de los corchetes compara el valor completo del atributo.",
        "css": "[data-marca=\"Toyota\"] { font-weight: bold; }"
      },
      {
        "title": "La primera posición",
        "goal": "Señala con fondo crema el coche que abre la lista.",
        "theory": "first-child comprueba si el elemento ocupa el primer lugar entre sus hermanos. Cambia el orden del HTML para probarlo.",
        "css": "li:first-child { background: wheat; }"
      },
      {
        "title": "La última posición",
        "goal": "Añade una línea bajo el último coche.",
        "theory": "last-child se adapta a listas de longitud variable. Añade un quinto li y observa cómo se mueve el borde.",
        "css": "li:last-child { border-bottom: 2px solid red; }"
      },
      {
        "title": "Filas alternas",
        "goal": "Aplica fondo lavanda a las posiciones pares.",
        "theory": "nth-child cuenta hermanos empezando en uno. even equivale a 2n.",
        "css": "li:nth-child(even) { background: lavender; }"
      },
      {
        "title": "Contar desde el final",
        "goal": "Pinta de azul el penúltimo coche.",
        "theory": "nth-last-child invierte la dirección del recuento. El valor 2 busca el segundo desde el final.",
        "css": "li:nth-last-child(2) { color: blue; }"
      },
      {
        "title": "Primero de su tipo",
        "goal": "Pon en negrita el primer aviso aunque haya otros elementos antes.",
        "theory": "first-of-type compara únicamente hermanos con la misma etiqueta. Aquí el primer párrafo tiene varios hermanos anteriores.",
        "css": "p:first-of-type { font-weight: bold; }"
      },
      {
        "title": "Excluir coincidencias",
        "goal": "Atenúa todos los coches excepto el activo.",
        "theory": "not excluye los elementos que coinciden con el selector entre paréntesis. Se combina con li para limitar el alcance.",
        "css": "li:not(.activo) { opacity: .6; }"
      },
      {
        "title": "Detectar contenido",
        "goal": "Dibuja un marco en la lista solo cuando contenga un coche activo.",
        "theory": "has permite seleccionar un elemento según sus relaciones con otros. Quita la clase activo para comprobar la condición.",
        "css": "ol:has(.activo) { outline: 2px solid green; }"
      },
      {
        "title": "Añadir una copa",
        "goal": "Muestra una copa delante del primer modelo.",
        "theory": "before crea una caja antes del contenido. content proporciona el texto o símbolo que aparece en ella.",
        "css": "li:first-child::before { content: \"🏆 \"; }"
      },
      {
        "title": "Añadir información",
        "goal": "Escribe la marca tras cada modelo usando el propio atributo.",
        "theory": "after añade contenido al final. attr lee un atributo del elemento seleccionado.",
        "css": "li::after { content: \" · \" attr(data-marca); }"
      },
      {
        "title": "Letra inicial",
        "goal": "Agranda la primera letra de cada aviso a 28 px.",
        "theory": "first-letter toma la primera letra de la primera línea de un bloque de texto.",
        "css": "p::first-letter { font-size: 28px; }"
      },
      {
        "title": "Número de la lista",
        "goal": "Colorea de granate los números conservando el color de los coches.",
        "theory": "marker representa la viñeta o el número de un elemento de lista. Admite propiedades como color y font-weight.",
        "css": "li::marker { color: maroon; }"
      }
    ]
  },
  {
    "name": "Formularios e interacción",
    "level": "Inicial",
    "html": "<form><fieldset><legend>Ficha del piloto</legend><label for=\"alias\">Alias</label><input id=\"alias\" required placeholder=\"Tu apodo\"><label for=\"mail\">Correo</label><input id=\"mail\" type=\"email\" placeholder=\"piloto@ejemplo.es\"><label for=\"nivel\">Nivel (1–5)</label><input id=\"nivel\" type=\"number\" min=\"1\" max=\"5\" value=\"2\"><p><input id=\"listo\" type=\"checkbox\"><label for=\"listo\">Listo para salir</label></p><button type=\"button\">Probar motor</button> <button disabled>Salir</button></fieldset></form>",
    "base": "fieldset {display:grid;gap:6px} input:not([type=checkbox]) {max-width:230px}",
    "video": 2758,
    "lessons": [
      {
        "title": "Pasar el ratón",
        "goal": "Oscurece el botón disponible al situar el puntero encima.",
        "theory": "hover dura mientras el puntero está sobre el control. Prueba dentro de la vista del resultado.",
        "css": "button:enabled:hover { background: navy; color: white; }"
      },
      {
        "title": "Pulsación activa",
        "goal": "Desplaza el botón 2 px mientras mantienes pulsado.",
        "theory": "active representa la activación del control. Mantén el botón del ratón presionado para apreciar el estado.",
        "css": "button:active { transform: translateY(2px); }"
      },
      {
        "title": "Foco del campo",
        "goal": "Dibuja un contorno naranja cuando el alias reciba el foco.",
        "theory": "focus responde tanto a un clic como al teclado. Haz clic y después pulsa Tab.",
        "css": "#alias:focus { outline: 3px solid darkorange; }"
      },
      {
        "title": "Foco de teclado",
        "goal": "Destaca el botón cuando se navega hasta él con Tab.",
        "theory": "focus-visible sigue la decisión del navegador sobre cuándo conviene indicar el foco. Conserva una señal clara.",
        "css": "button:focus-visible { outline: 3px dashed blue; }"
      },
      {
        "title": "Foco del grupo",
        "goal": "Resalta el marco mientras editas cualquier campo interior.",
        "theory": "focus-within coincide con el padre si él o un descendiente tiene el foco.",
        "css": "fieldset:focus-within { border-color: teal; }"
      },
      {
        "title": "Casilla marcada",
        "goal": "Pon verde y en negrita el texto al marcar la casilla.",
        "theory": "checked selecciona la casilla marcada. El combinador + traslada el estilo a la etiqueta que viene justo después.",
        "css": "#listo:checked + label { color: green; font-weight: bold; }"
      },
      {
        "title": "Color de los controles",
        "goal": "Haz que la marca de la casilla sea morada.",
        "theory": "accent-color personaliza el acento de controles nativos. Marca la casilla para ver su color.",
        "css": "#listo { accent-color: purple; }"
      },
      {
        "title": "Control deshabilitado",
        "goal": "Baja la opacidad del botón de salida.",
        "theory": "disabled coincide con controles que el HTML ha deshabilitado. Su estado tiene efecto en el teclado y el ratón.",
        "css": "button:disabled { opacity: .45; }"
      },
      {
        "title": "Control disponible",
        "goal": "Añade borde verde al botón que sí puede pulsarse.",
        "theory": "enabled selecciona controles habilitados. Limita la regla a button para dejar fuera los campos.",
        "css": "button:enabled { border: 2px solid teal; }"
      },
      {
        "title": "Campo obligatorio",
        "goal": "Añade una banda naranja al alias obligatorio.",
        "theory": "required detecta la restricción HTML required. La regla sigue aplicándose aunque el campo ya esté rellenado.",
        "css": "input:required { border-left: 4px solid orange; }"
      },
      {
        "title": "Campo opcional",
        "goal": "Colorea el fondo de los campos de texto opcionales del formulario, incluido el correo.",
        "theory": "optional coincide con controles de formulario que admiten el atributo required y carecen de él. Excluye la casilla con not.",
        "css": "input:optional:not([type=checkbox]) { background: aliceblue; }"
      },
      {
        "title": "Validación del correo",
        "goal": "Haz aparecer un borde rojo al escribir un correo mal formado.",
        "theory": "invalid depende de las restricciones HTML del campo. Escribe una palabra sin arroba para provocar el error.",
        "css": "#mail:invalid { border: 2px solid crimson; }"
      },
      {
        "title": "Valor válido",
        "goal": "Pinta de verde el borde del alias al escribir un nombre.",
        "theory": "valid evalúa las reglas de validación. Un alias obligatorio vacío pasa a ser válido en cuanto introduces texto.",
        "css": "#alias:valid { border: 2px solid green; }"
      },
      {
        "title": "Número fuera de rango",
        "goal": "Resalta el nivel si introduces 6.",
        "theory": "out-of-range usa los límites min y max del HTML. Teclea el número directamente para superar el máximo.",
        "css": "#nivel:out-of-range { background: mistyrose; }"
      },
      {
        "title": "Número dentro de rango",
        "goal": "Destaca en verde suave los niveles del 1 al 5.",
        "theory": "in-range compara el valor con los extremos inclusivos. Prueba primero 3 y luego 8.",
        "css": "#nivel:in-range { background: honeydew; }"
      },
      {
        "title": "Texto de ayuda",
        "goal": "Pon en cursiva el texto provisional de los campos.",
        "theory": "placeholder da estilo al texto de ejemplo que aparece antes de escribir.",
        "css": "input::placeholder { font-style: italic; }"
      },
      {
        "title": "Campo aún vacío",
        "goal": "Haz discontinuo el borde del alias mientras muestre la ayuda.",
        "theory": "placeholder-shown representa al control mientras enseña el placeholder. Escribe y borra para alternar.",
        "css": "#alias:placeholder-shown { border-style: dashed; }"
      },
      {
        "title": "Etiqueta asociada",
        "goal": "Haz que el cursor cambie a una mano al pasar por el texto de la casilla.",
        "theory": "cursor afecta al puntero. El atributo for enlaza la etiqueta con el id del control y permite pulsar el texto.",
        "css": "label[for=\"listo\"] { cursor: pointer; }"
      },
      {
        "title": "Tipografía del botón",
        "goal": "Haz que el botón use la tipografía de la ficha.",
        "theory": "Algunos controles traen reglas propias del navegador. La abreviatura font con inherit copia los componentes tipográficos del padre.",
        "css": "button { font: inherit; }"
      },
      {
        "title": "Selección de texto",
        "goal": "Haz que al seleccionar el título de la ficha se vea con fondo amarillo.",
        "theory": "selection personaliza el fragmento resaltado por el usuario. Arrastra el puntero por el texto de la leyenda.",
        "css": "legend::selection { background: gold; color: black; }"
      }
    ]
  },
  {
    "name": "Distribuir con Flexbox",
    "level": "Intermedio",
    "html": "<section class=\"pista\"><div class=\"uno\">Supra</div><div class=\"dos\">M3</div><div class=\"tres\">RX-7</div><div class=\"cuatro\">AE86</div></section>",
    "base": ".pista {background:#e8e4f6;min-height:145px} .pista > div {background:#d5c7fc;padding:8px;border:1px solid #62518c} ",
    "video": 8854,
    "lessons": [
      {
        "title": "Activar Flexbox",
        "goal": "Coloca los cuatro coches en una fila con flex.",
        "theory": "display flex convierte los hijos directos en elementos flexibles. Por defecto se distribuyen en fila.",
        "css": ".pista { display: flex; }"
      },
      {
        "title": "Dirección vertical",
        "goal": "Dispón los coches en columna dentro de un contenedor flexible.",
        "theory": "flex-direction define el eje principal. column lo orienta desde arriba hacia abajo en escritura horizontal.",
        "css": ".pista { display: flex; flex-direction: column; }"
      },
      {
        "title": "Invertir la fila",
        "goal": "Muestra los coches de derecha a izquierda.",
        "theory": "row-reverse invierte el eje visual. El orden del documento sigue siendo el original.",
        "css": ".pista { display: flex; flex-direction: row-reverse; }"
      },
      {
        "title": "Invertir la columna",
        "goal": "Muestra el cuarto coche arriba y el primero abajo.",
        "theory": "column-reverse invierte el sentido de una columna flexible.",
        "css": ".pista { display: flex; flex-direction: column-reverse; }"
      },
      {
        "title": "Centrar la fila",
        "goal": "Centra el conjunto de coches horizontalmente.",
        "theory": "justify-content reparte el espacio libre sobre el eje principal.",
        "css": ".pista { display: flex; justify-content: center; }"
      },
      {
        "title": "Agrupar al final",
        "goal": "Lleva los cuatro coches al final de la fila.",
        "theory": "flex-end usa el extremo final del eje principal, que depende de la dirección elegida.",
        "css": ".pista { display: flex; justify-content: flex-end; }"
      },
      {
        "title": "Repartir entre extremos",
        "goal": "Pega el primer y último coche a los extremos y reparte el hueco interior.",
        "theory": "space-between distribuye el sobrante únicamente entre elementos consecutivos.",
        "css": ".pista { display: flex; justify-content: space-between; }"
      },
      {
        "title": "Espacios iguales",
        "goal": "Deja el mismo hueco al principio, entre coches y al final.",
        "theory": "space-evenly reparte por igual todos los huecos, incluidos los de los bordes.",
        "css": ".pista { display: flex; justify-content: space-evenly; }"
      },
      {
        "title": "Espacio alrededor",
        "goal": "Haz que cada hueco interior mida el doble que el exterior.",
        "theory": "space-around asigna a cada elemento espacio a ambos lados. En el interior se juntan dos mitades.",
        "css": ".pista { display: flex; justify-content: space-around; }"
      },
      {
        "title": "Separación constante",
        "goal": "Separa exactamente 12 px cada par de coches.",
        "theory": "gap crea canales entre elementos y deja libres los extremos de la fila.",
        "css": ".pista { display: flex; gap: 12px; }"
      },
      {
        "title": "Alineación transversal",
        "goal": "Centra todos los coches verticalmente en la pista.",
        "theory": "align-items alinea los elementos en el eje perpendicular al principal. La altura mínima de la pista deja espacio visible.",
        "css": ".pista { display: flex; align-items: center; }"
      },
      {
        "title": "Alinear por texto",
        "goal": "Agranda el primer modelo y alinea las líneas base del texto.",
        "theory": "baseline usa la línea sobre la que se apoyan las letras, útil con tamaños distintos.",
        "css": ".pista { display: flex; align-items: baseline; } .uno { font-size: 30px; }"
      },
      {
        "title": "Una excepción",
        "goal": "Centra los coches verticalmente salvo el segundo, que quedará abajo.",
        "theory": "align-self reemplaza para un solo elemento la alineación general establecida en el padre.",
        "css": ".pista { display: flex; align-items: center; } .dos { align-self: flex-end; }"
      },
      {
        "title": "Permitir salto de fila",
        "goal": "Da a cada coche una base de 110 px y deja que salte de línea.",
        "theory": "flex-wrap permite crear líneas adicionales. Reduce el ancho de la vista hasta que falte espacio.",
        "css": ".pista { display: flex; flex-wrap: wrap; } .pista > div { flex-basis: 110px; }"
      },
      {
        "title": "Repartir las líneas",
        "goal": "Separa verticalmente dos filas en una pista de 240 px de alto.",
        "theory": "align-content actúa sobre el conjunto de líneas. Fuerza dos líneas con una base del 40 % y activa wrap.",
        "css": ".pista { display: flex; height: 240px; flex-wrap: wrap; align-content: space-between; } .pista > div { flex-basis: 40%; }"
      },
      {
        "title": "Crecer para ocupar",
        "goal": "Haz que el primer coche ocupe todo el hueco sobrante.",
        "theory": "flex-grow indica qué elemento recibe espacio libre. Con los demás a cero, el primero recibe todo el sobrante.",
        "css": ".pista { display: flex; } .uno { flex-grow: 1; }"
      },
      {
        "title": "Reparto proporcional",
        "goal": "Haz que el primer coche reciba el doble de espacio flexible que cada uno de los demás.",
        "theory": "Usar la misma base cero hace que los factores de crecimiento controlen el reparto del espacio flexible.",
        "css": ".pista { display: flex; } .pista > div { flex: 1 1 0; } .pista > .uno { flex-grow: 2; }"
      },
      {
        "title": "Evitar contracción",
        "goal": "Asigna una base de 110 px y protege al segundo coche contra el encogimiento.",
        "theory": "flex-shrink reparte el déficit de espacio. Un factor cero conserva el tamaño base cuando estrechas la pista.",
        "css": ".pista { display: flex; } .pista > div { flex-basis: 110px; } .pista > .dos { flex-shrink: 0; }"
      },
      {
        "title": "Separar el último elemento",
        "goal": "Empuja solo el último coche al extremo derecho.",
        "theory": "Un margen automático en un elemento flexible absorbe el espacio positivo disponible de ese lado.",
        "css": ".pista { display: flex; } .cuatro { margin-inline-start: auto; }"
      },
      {
        "title": "Orden visual",
        "goal": "Coloca el tercer modelo al principio manteniendo el HTML intacto.",
        "theory": "order ordena visualmente por valor ascendente. Los elementos con valor cero quedan después de uno con valor negativo. En interfaces reales conserva un orden de lectura coherente.",
        "css": ".pista { display: flex; } .tres { order: -1; }"
      }
    ]
  },
  {
    "name": "Diseñar con Grid",
    "level": "Intermedio",
    "html": "<section class=\"pista\"><div class=\"uno\">Supra</div><div class=\"dos\">M3</div><div class=\"tres\">RX-7</div><div class=\"cuatro\">AE86</div></section>",
    "base": ".pista {background:#e8e4f6;min-height:145px} .pista > div {background:#d5c7fc;padding:8px;border:1px solid #62518c} .pista {display:grid}",
    "video": 11563,
    "lessons": [
      {
        "title": "Dos columnas iguales",
        "goal": "Divide la pista en dos columnas de igual ancho.",
        "theory": "Una fracción fr representa una parte del espacio disponible tras descontar tamaños fijos y huecos.",
        "css": ".pista { grid-template-columns: 1fr 1fr; }"
      },
      {
        "title": "Columna lateral fija",
        "goal": "Crea una columna de 90 px y otra que rellene el resto.",
        "theory": "Una plantilla puede mezclar longitudes fijas y unidades flexibles. Estrecha la vista para ver cuál cambia.",
        "css": ".pista { grid-template-columns: 90px 1fr; }"
      },
      {
        "title": "Columnas proporcionales",
        "goal": "Da a la columna derecha el doble de fracciones que a la izquierda.",
        "theory": "Los factores fr controlan la proporción del sobrante y respetan los tamaños mínimos de contenido.",
        "css": ".pista { grid-template-columns: 1fr 2fr; }"
      },
      {
        "title": "Repetición de pistas",
        "goal": "Crea cuatro columnas iguales con repeat.",
        "theory": "repeat evita escribir varias veces el mismo patrón de pistas.",
        "css": ".pista { grid-template-columns: repeat(4, 1fr); }"
      },
      {
        "title": "Filas explícitas",
        "goal": "Crea dos columnas y filas de 40 y 90 px.",
        "theory": "grid-template-rows dimensiona las pistas horizontales. La colocación automática rellena primero la fila superior.",
        "css": ".pista { grid-template-columns: repeat(2,1fr); grid-template-rows: 40px 90px; }"
      },
      {
        "title": "Filas implícitas",
        "goal": "Haz que cada fila creada automáticamente mida 64 px.",
        "theory": "grid-auto-rows controla las filas que surgen fuera de la plantilla explícita.",
        "css": ".pista { grid-template-columns: repeat(2,1fr); grid-auto-rows: 64px; }"
      },
      {
        "title": "Canales de la rejilla",
        "goal": "Separa las filas 8 px y las columnas 20 px.",
        "theory": "gap admite dos valores. En Grid se corresponden con la separación entre filas y entre columnas.",
        "css": ".pista { grid-template-columns: 1fr 1fr; gap: 8px 20px; }"
      },
      {
        "title": "Ocupar dos columnas",
        "goal": "Haz que el primer coche abarque dos de tres columnas.",
        "theory": "span cuenta pistas desde la posición asignada automáticamente. Los demás elementos se acomodan en las celdas restantes.",
        "css": ".pista { grid-template-columns: repeat(3,1fr); } .uno { grid-column: span 2; }"
      },
      {
        "title": "Título a todo el ancho",
        "goal": "Extiende el primer coche desde la primera hasta la última línea de la rejilla.",
        "theory": "En la cuadrícula explícita las líneas negativas se cuentan desde el final. -1 identifica el último borde.",
        "css": ".pista { grid-template-columns: repeat(3,1fr); } .uno { grid-column: 1 / -1; }"
      },
      {
        "title": "Ocupar dos filas",
        "goal": "Haz que el primer coche ocupe las dos primeras filas de una cuadrícula de dos columnas.",
        "theory": "grid-row describe el tramo vertical. Un elemento alto cambia el recorrido de colocación del resto.",
        "css": ".pista { grid-template-columns: 1fr 1fr; } .uno { grid-row: span 2; }"
      },
      {
        "title": "Colocación por líneas",
        "goal": "Lleva el cuarto modelo a la esquina superior izquierda.",
        "theory": "grid-column y grid-row sitúan un elemento en intersecciones concretas. Los elementos automáticos rodean las celdas ocupadas.",
        "css": ".pista { grid-template-columns: 1fr 1fr; } .cuatro { grid-column: 1; grid-row: 1; }"
      },
      {
        "title": "Alinear dentro de cada celda",
        "goal": "Centra el contenido como cajas independientes en ambos ejes.",
        "theory": "place-items reúne align-items y justify-items. Cambia la posición de las cajas dentro de sus celdas.",
        "css": ".pista { grid-template-columns: 1fr 1fr; place-items: center; }"
      },
      {
        "title": "Alinear solo una celda",
        "goal": "Lleva el segundo coche al extremo derecho de su celda.",
        "theory": "justify-self modifica la alineación individual en el eje en línea. El resto sigue estirándose por defecto.",
        "css": ".pista { grid-template-columns: 1fr 1fr; } .dos { justify-self: end; }"
      },
      {
        "title": "Centrar toda la cuadrícula",
        "goal": "Centra dos columnas de 70 px y dos filas de 40 px dentro de la pista.",
        "theory": "place-content mueve el conjunto de pistas cuando son más pequeñas que el contenedor.",
        "css": ".pista { grid-template-columns: repeat(2,70px); grid-template-rows: repeat(2,40px); place-content: center; }"
      },
      {
        "title": "Límites con minmax",
        "goal": "Crea una primera columna entre 80 y 160 px y otra flexible.",
        "theory": "minmax define los extremos de una pista. El máximo puede ser fijo o flexible.",
        "css": ".pista { grid-template-columns: minmax(80px,160px) 1fr; }"
      },
      {
        "title": "Mosaico adaptable",
        "goal": "Crea tantas columnas de al menos 85 px como quepan y reparte el sobrante.",
        "theory": "auto-fit ajusta el número de repeticiones al ancho y colapsa las pistas vacías. Mueve el ancho de la vista.",
        "css": ".pista { grid-template-columns: repeat(auto-fit,minmax(85px,1fr)); }"
      },
      {
        "title": "Reservar pistas vacías",
        "goal": "Conserva columnas disponibles aunque haya pocos coches.",
        "theory": "auto-fill mantiene las pistas vacías que cabrían. Amplía la vista o elimina dos coches del HTML para apreciar la diferencia.",
        "css": ".pista { grid-template-columns: repeat(auto-fill,minmax(60px,1fr)); }"
      },
      {
        "title": "Flujo por columnas",
        "goal": "Rellena primero de arriba abajo en dos filas.",
        "theory": "grid-auto-flow column cambia el eje de colocación automática. Con dos filas, los dos primeros coches aparecen en una columna.",
        "css": ".pista { grid-template-rows: repeat(2,1fr); grid-auto-flow: column; }"
      },
      {
        "title": "Áreas con nombre",
        "goal": "Monta una cabecera a todo el ancho, dos celdas centrales y un pie completo.",
        "theory": "Las cadenas de grid-template-areas dibujan regiones rectangulares. Cada hijo se vincula mediante grid-area.",
        "css": ".pista { grid-template-areas: \"a a\" \"b c\" \"d d\"; } .uno { grid-area:a; } .dos { grid-area:b; } .tres { grid-area:c; } .cuatro { grid-area:d; }"
      },
      {
        "title": "Líneas con nombre",
        "goal": "Haz que el primer coche abarque entre las líneas inicio y fin.",
        "theory": "Puedes nombrar las líneas entre corchetes. Después usa esos nombres al posicionar elementos para expresar su función.",
        "css": ".pista { grid-template-columns: [inicio] 1fr [medio] 1fr [fin]; } .uno { grid-column: inicio / fin; }"
      }
    ]
  },
  {
    "name": "Composición y desbordamiento",
    "level": "Intermedio",
    "html": "<section class=\"visor\"><article class=\"ficha\"><b class=\"sello\">DIRECTO</b><h2>Radio Triana</h2><p class=\"texto\">La programación de hoy incluye entrevistas, noticias y una sesión especial de música en vivo.</p><p class=\"clave\">programacionespecialdemusicayentrevistas</p></article><aside>Próxima emisión · 22:00</aside></section>",
    "base": ".visor {height:175px;overflow:auto;background:#ede9fe} .ficha {background:#fff4d6;padding:10px} .sello {background:#ffcf74} aside {background:#c9eedf;padding:8px}",
    "video": 7082,
    "lessons": [
      {
        "title": "Flujo de bloque",
        "goal": "Haz que el sello ocupe su propia fila completa.",
        "theory": "Un elemento con display block genera una caja de bloque y su ancho automático ocupa el espacio disponible.",
        "css": ".sello { display: block; }"
      },
      {
        "title": "Bloque en línea",
        "goal": "Haz que el sello admita ancho de 110 px y siga en línea.",
        "theory": "inline-block participa en la línea y admite medidas de caja como width.",
        "css": ".sello { display: inline-block; width: 110px; }"
      },
      {
        "title": "Ocultar y liberar hueco",
        "goal": "Oculta el título y comprueba que el texto sube.",
        "theory": "display none excluye el elemento de la disposición. Observa el espacio vertical del artículo.",
        "css": "h2 { display: none; }"
      },
      {
        "title": "Conservar el hueco",
        "goal": "Oculta el título dejando el espacio que ocupaba.",
        "theory": "visibility hidden mantiene las dimensiones y la participación en el flujo.",
        "css": "h2 { visibility: hidden; }"
      },
      {
        "title": "Desplazamiento relativo",
        "goal": "Desplaza el sello 12 px a la derecha sin alterar el resto.",
        "theory": "position relative permite un desplazamiento visual desde la posición normal del elemento.",
        "css": ".sello { position: relative; left: 12px; }"
      },
      {
        "title": "Anclar una insignia",
        "goal": "Fija el sello a 6 px de la esquina superior derecha del artículo.",
        "theory": "Una caja absoluta busca un antepasado que forme un bloque de referencia. position relative en la ficha proporciona esa referencia.",
        "css": ".ficha { position: relative; } .sello { position: absolute; top: 6px; right: 6px; }"
      },
      {
        "title": "Fijo en la ventana",
        "goal": "Mantén el sello a 8 px de la esquina inferior derecha de la vista al desplazar la ficha.",
        "theory": "fixed se posiciona respecto a la ventana de la vista previa en esta escena. Desplaza el contenido del visor.",
        "css": ".sello { position: fixed; right: 8px; bottom: 8px; }"
      },
      {
        "title": "Cabecera pegajosa",
        "goal": "Mantén el título visible arriba mientras desplazas el artículo.",
        "theory": "sticky combina flujo normal y un límite de desplazamiento dentro de su contenedor. Necesita un umbral como top.",
        "css": "h2 { position: sticky; top: 0; background: white; }"
      },
      {
        "title": "Capas superpuestas",
        "goal": "Superpón el sello y el título dejando el sello delante.",
        "theory": "z-index ordena cajas posicionadas en el mismo contexto de apilamiento. Acerca las dos cajas para observar cuál tapa a cuál.",
        "css": ".ficha {position:relative} .sello {position:absolute;top:35px;z-index:2} h2 {position:relative;background:white;z-index:1}"
      },
      {
        "title": "Contener una capa",
        "goal": "Haz que la ficha cree su propio contexto de apilamiento.",
        "theory": "isolation isolate agrupa sus capas para que se ordenen como un conjunto frente a elementos externos. Se aprecia al solapar el aviso y el sello.",
        "css": ".ficha { isolation: isolate; position: relative; } .sello {position:absolute;bottom:-12px;z-index:10} aside {position:relative}"
      },
      {
        "title": "Recortar contenido",
        "goal": "Limita el texto a 100 por 30 px y oculta lo que sobresalga.",
        "theory": "overflow hidden recorta la pintura al área de la caja. Comprueba qué palabras quedan fuera.",
        "css": ".texto { width: 100px; height: 30px; overflow: hidden; }"
      },
      {
        "title": "Barra de desplazamiento",
        "goal": "Mantén todo el texto accesible dentro de una caja de 130 por 45 px.",
        "theory": "overflow auto ofrece desplazamiento cuando el contenido supera la caja. Prueba la rueda dentro del párrafo.",
        "css": ".texto { width: 130px; height: 45px; overflow: auto; }"
      },
      {
        "title": "Una sola línea",
        "goal": "Impide los saltos de línea de la descripción.",
        "theory": "white-space nowrap mantiene el texto en una línea. Puede producir desbordamiento si el contenedor es estrecho.",
        "css": ".texto { white-space: nowrap; }"
      },
      {
        "title": "Puntos suspensivos",
        "goal": "Muestra elipsis en la descripción al superar los 175 px.",
        "theory": "text-overflow requiere contenido que desborde en línea y una caja que lo recorte. Combina el ancho, nowrap y overflow.",
        "css": ".texto { width: 175px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }"
      },
      {
        "title": "Palabras largas",
        "goal": "Haz que la clave quepa en 120 px rompiéndose solo cuando haga falta.",
        "theory": "overflow-wrap anywhere permite una oportunidad de salto en cadenas sin espacios.",
        "css": ".clave { width: 120px; overflow-wrap: anywhere; }"
      },
      {
        "title": "Ancho de lectura",
        "goal": "Limita la descripción a unas 24 unidades de carácter.",
        "theory": "ch se basa en el ancho del cero de la fuente. Es útil para limitar la longitud aproximada de las líneas.",
        "css": ".texto { max-width: 24ch; }"
      },
      {
        "title": "Columnas de texto",
        "goal": "Reparte la descripción en dos columnas periodísticas.",
        "theory": "column-count divide el contenido en columnas consecutivas. Observa cómo la lectura continúa de arriba abajo.",
        "css": ".texto { column-count: 2; }"
      },
      {
        "title": "Separador de columnas",
        "goal": "Dibuja una línea violeta entre dos columnas del párrafo.",
        "theory": "column-rule pinta una línea dentro del canal que separa columnas sin aumentar su ancho.",
        "css": ".texto { column-count: 2; column-rule: 2px solid purple; }"
      },
      {
        "title": "Flotar el sello",
        "goal": "Haz que el título y el texto rodeen el sello por la derecha.",
        "theory": "float retira la caja del flujo de bloques y permite que las líneas contiguas la rodeen.",
        "css": ".sello { float: left; height: 65px; margin-right: 12px; }"
      },
      {
        "title": "Limpiar un flotante",
        "goal": "Haz flotar el sello y obliga al párrafo de descripción a empezar debajo.",
        "theory": "clear evita que el borde superior del bloque quede al lado de un flotante anterior del lado indicado.",
        "css": ".sello { float: left; height: 90px; } .texto { clear: left; }"
      }
    ]
  },
  {
    "name": "Diseño adaptable",
    "level": "Avanzado",
    "html": "<section class=\"panel\"><article class=\"tarjeta\"><small>AGENDA CAMPUS</small><h2>Esta semana</h2><p>Entrega de programación y práctica de hojas de estilo.</p><button>Ver tareas</button></article></section>",
    "base": ".panel {background:#efeafa;padding:8px} .tarjeta {background:white;padding:8px}",
    "video": 4717,
    "lessons": [
      {
        "title": "Tamaño desde la raíz",
        "goal": "Pon el título a 2 rem.",
        "theory": "rem se calcula respecto a la fuente raíz del documento. Cambia el tamaño de html para comprobar cómo responde.",
        "css": "h2 { font-size: 2rem; }"
      },
      {
        "title": "Tamaño del padre",
        "goal": "Duplica la letra del título respecto a una tarjeta de 14 px.",
        "theory": "En font-size la unidad em se calcula respecto a la fuente heredada.",
        "css": ".tarjeta {font-size:14px} h2 { font-size: 2em; }"
      },
      {
        "title": "Porcentaje de ventana",
        "goal": "Haz que la tarjeta use la mitad del ancho de la vista previa.",
        "theory": "vw se refiere al ancho de la ventana del documento, aquí el marco del laboratorio. 1vw equivale al 1 %.",
        "css": ".tarjeta { width: 50vw; }"
      },
      {
        "title": "Altura de ventana",
        "goal": "Reserva la mitad de la altura de la vista para el panel.",
        "theory": "vh toma como referencia la altura del viewport. Usa min-height para permitir que el contenido siga creciendo.",
        "css": ".panel { min-height: 50vh; }"
      },
      {
        "title": "Altura dinámica",
        "goal": "Extiende el panel hasta un 70 % de la altura dinámica disponible.",
        "theory": "dvh sigue la altura dinámica de la ventana, útil cuando la interfaz de un móvil cambia de tamaño.",
        "css": ".panel { min-height: 70dvh; }"
      },
      {
        "title": "Restar espacio",
        "goal": "Haz que el ancho de la tarjeta sea el disponible menos 40 px.",
        "theory": "calc combina unidades con operaciones. Deja espacios alrededor de los operadores de suma y resta.",
        "css": ".tarjeta { box-sizing: border-box; width: calc(100% - 40px); }"
      },
      {
        "title": "Elegir el menor",
        "goal": "Haz que el panel mida el menor de 100 % y 280 px.",
        "theory": "min acepta varias expresiones y escoge la menor al calcular el tamaño.",
        "css": ".panel { box-sizing:border-box; width: min(100%, 280px); }"
      },
      {
        "title": "Elegir el mayor",
        "goal": "Da a la tarjeta un relleno de al menos 12 px que crezca con la ventana.",
        "theory": "max escoge el mayor valor. Compara 12px con una medida como 4vw.",
        "css": ".tarjeta { padding: max(12px, 4vw); }"
      },
      {
        "title": "Tipografía fluida",
        "goal": "Deja crecer el título con la ventana entre 20 y 40 px.",
        "theory": "clamp combina mínimo, valor preferido y máximo. Ajusta la anchura del laboratorio para apreciar la progresión.",
        "css": "h2 { font-size: clamp(20px, 7vw, 40px); }"
      },
      {
        "title": "Punto de ruptura",
        "goal": "Usa un fondo lavanda cuando la vista mida como máximo 420 px.",
        "theory": "Una consulta media comprueba propiedades del entorno. El ancho se mide sobre el marco de vista previa.",
        "css": "@media (max-width: 420px) { .tarjeta { background: lavender; } }"
      },
      {
        "title": "Primero el móvil",
        "goal": "Centra el texto inicialmente y alinéalo a la izquierda desde 440 px.",
        "theory": "Empieza con las reglas de la pantalla pequeña y añade cambios cuando haya más sitio.",
        "css": ".tarjeta {text-align:center} @media (min-width:440px) { .tarjeta {text-align:left} }"
      },
      {
        "title": "Un intervalo",
        "goal": "Activa un borde naranja solo entre 300 y 480 px.",
        "theory": "La sintaxis de rango puede comprobar un mínimo y un máximo en la misma condición.",
        "css": "@media (300px <= width <= 480px) { .tarjeta { border:4px solid orange; } }"
      },
      {
        "title": "Orientación",
        "goal": "Pinta el panel de amarillo en una vista más alta que ancha.",
        "theory": "orientation describe las proporciones del viewport. Estrecha mucho la vista para pasar a portrait.",
        "css": "@media (orientation: portrait) { .panel { background: gold; } }"
      },
      {
        "title": "Tema oscuro del sistema",
        "goal": "Ofrece una tarjeta oscura con texto claro cuando el sistema prefiera modo oscuro.",
        "theory": "prefers-color-scheme consulta la preferencia del usuario. Puedes alternarla en las herramientas de renderizado del navegador.",
        "css": "@media (prefers-color-scheme: dark) { .tarjeta {background:#252236;color:white} }"
      },
      {
        "title": "Estilos de impresión",
        "goal": "Oculta el botón únicamente al imprimir.",
        "theory": "La consulta print permite adaptar un documento al papel. Comprueba el efecto en la emulación del medio print en las herramientas del navegador.",
        "css": "@media print { button {display:none} }"
      },
      {
        "title": "Puntero táctil",
        "goal": "Amplía el área del botón a 48 px de alto para punteros poco precisos.",
        "theory": "pointer coarse describe el puntero primario. Usa la emulación de un dispositivo táctil para comprobar la regla.",
        "css": "@media (pointer:coarse) { button {min-height:48px} }"
      },
      {
        "title": "Consultar el contenedor",
        "goal": "Pon la tarjeta en dos columnas cuando el panel supere 360 px.",
        "theory": "container-type inline-size permite consultar el ancho de un antepasado. La regla interior se aplica a un descendiente.",
        "css": ".panel {container-type:inline-size} @container (min-width:360px) { .tarjeta {display:grid;grid-template-columns:1fr 1fr} }"
      },
      {
        "title": "Contenedor con nombre",
        "goal": "Cambia el color del título cuando el contenedor agenda supere 300 px.",
        "theory": "Nombrar un contenedor evita depender del contenedor consultable más cercano de cualquier nombre.",
        "css": ".panel {container:agenda / inline-size} @container agenda (min-width:300px) { h2 {color:purple} }"
      },
      {
        "title": "Unidades del contenedor",
        "goal": "Ajusta el tamaño del título al 9 % del ancho del panel.",
        "theory": "cqi representa una centésima de la dimensión en línea del contenedor consultable.",
        "css": ".panel {container-type:inline-size} h2 {font-size:9cqi}"
      },
      {
        "title": "Mejora progresiva",
        "goal": "Da un fondo sólido a la tarjeta y mézclalo con blanco si se admite color-mix.",
        "theory": "supports comprueba si el navegador reconoce una declaración. Conserva una base usable antes de la condición.",
        "css": ".tarjeta {background:lavender} @supports (background:color-mix(in srgb, teal, white)) { .tarjeta {background:color-mix(in srgb, teal 25%, white)} }"
      }
    ]
  },
  {
    "name": "Movimiento y efectos",
    "level": "Avanzado",
    "html": "<section class=\"escena\"><button class=\"pieza\">Acelerar</button><p>Pasa el ratón o prueba el botón con el teclado.</p></section>",
    "base": ".escena {padding:32px;background:#f1edfc} .pieza {background:#55309a;color:white;padding:12px 20px;border:0;border-radius:8px}",
    "video": 17338,
    "lessons": [
      {
        "title": "Trasladar",
        "goal": "Desplaza el botón 16 px a la derecha al pasar el ratón.",
        "theory": "translateX modifica la pintura sin reservar otro hueco en el flujo del documento.",
        "css": ".pieza:hover { transform: translateX(16px); }"
      },
      {
        "title": "Rotar",
        "goal": "Gira el botón 8 grados en sentido horario.",
        "theory": "rotate usa ángulos. Un ángulo pequeño permite mantener el texto legible.",
        "css": ".pieza { transform: rotate(8deg); }"
      },
      {
        "title": "Escalar",
        "goal": "Amplía el botón un 10 % al enfocarlo.",
        "theory": "scale usa factores relativos. Haz clic o llega con Tab para ver el efecto.",
        "css": ".pieza:focus { transform: scale(1.1); }"
      },
      {
        "title": "Inclinar",
        "goal": "Inclina el botón 10 grados hacia la izquierda.",
        "theory": "skewX deforma el eje horizontal. Un signo negativo cambia el sentido.",
        "css": ".pieza { transform: skewX(-10deg); }"
      },
      {
        "title": "Origen del giro",
        "goal": "Haz girar el botón desde su esquina superior izquierda.",
        "theory": "transform-origin sitúa el punto alrededor del que ocurre la transformación.",
        "css": ".pieza { transform-origin: top left; transform: rotate(15deg); }"
      },
      {
        "title": "Combinar transformaciones",
        "goal": "Rota 12 grados el sistema local y desplaza el botón 18 px sobre su eje.",
        "theory": "Las transformaciones se componen en orden. Intercambia rotate y translateX y observa la trayectoria.",
        "css": ".pieza { transform: rotate(12deg) translateX(18px); }"
      },
      {
        "title": "Transición de color",
        "goal": "Suaviza en medio segundo el cambio a fondo verde al pasar el ratón.",
        "theory": "transition interpola entre el valor inicial y el final. Ponla en la regla base para que también se suavice la vuelta.",
        "css": ".pieza { transition: background-color .5s; } .pieza:hover { background-color: teal; }"
      },
      {
        "title": "Retraso inicial",
        "goal": "Espera 300 ms antes de ampliar el botón al pasar el ratón.",
        "theory": "transition-delay retrasa el comienzo. Distingue la espera inicial del tiempo que dura el movimiento.",
        "css": ".pieza {transition:transform .4s;transition-delay:300ms} .pieza:hover {transform:scale(1.15)}"
      },
      {
        "title": "Ritmo lineal",
        "goal": "Haz que el botón avance 20 px a velocidad constante durante un segundo.",
        "theory": "linear asigna el mismo progreso a intervalos iguales de tiempo. Compara con ease.",
        "css": ".pieza {transition:transform 1s linear} .pieza:hover {transform:translateX(20px)}"
      },
      {
        "title": "Curva personalizada",
        "goal": "Suaviza un giro con una curva cúbica definida por cuatro números.",
        "theory": "cubic-bezier define dos puntos de control. Sus coordenadas horizontales deben estar entre cero y uno.",
        "css": ".pieza {transition:transform .8s cubic-bezier(.2,.8,.2,1)} .pieza:hover {transform:rotate(12deg)}"
      },
      {
        "title": "Fotogramas clave",
        "goal": "Crea una animación que desplace el botón 28 px y vuelva en dos segundos.",
        "theory": "keyframes describe estados por porcentaje. Si omites los extremos, se usan los valores normales del elemento.",
        "css": "@keyframes paseo {50% {transform:translateX(28px)}} .pieza {animation:paseo 2s infinite}"
      },
      {
        "title": "Dirección alterna",
        "goal": "Mueve el botón de un lado al otro sin salto entre ciclos.",
        "theory": "alternate invierte el sentido en ciclos sucesivos. Basta definir el extremo final.",
        "css": "@keyframes avance {to {transform:translateX(30px)}} .pieza {animation:avance 1s linear infinite alternate}"
      },
      {
        "title": "Pausar al interactuar",
        "goal": "Detén una animación continua mientras el ratón esté sobre el botón.",
        "theory": "animation-play-state conserva el punto exacto del progreso durante la pausa.",
        "css": "@keyframes brillo {to {opacity:.5}} .pieza {animation:brillo 1s infinite alternate} .pieza:hover {animation-play-state:paused}"
      },
      {
        "title": "Conservar el final",
        "goal": "Termina con el botón verde y conserva ese color después de un segundo.",
        "theory": "forwards conserva los valores del último fotograma al terminar la animación. Reabre la lección para verla desde el comienzo.",
        "css": "@keyframes listo {to {background:teal}} .pieza {animation:listo 1s forwards}"
      },
      {
        "title": "Movimiento reducido",
        "goal": "Activa un desplazamiento suave al enfocar solo si el usuario acepta movimiento.",
        "theory": "prefers-reduced-motion permite respetar la preferencia del sistema. Sitúa el efecto dentro de no-preference para dejar una base estática.",
        "css": "@media (prefers-reduced-motion:no-preference) { .pieza {transition:transform .3s} .pieza:focus {transform:translateY(-4px)} }"
      },
      {
        "title": "Degradado lineal",
        "goal": "Pinta el botón con una transición violeta a granate de izquierda a derecha.",
        "theory": "linear-gradient genera una imagen CSS. Define un ángulo de 90 grados y al menos dos colores.",
        "css": ".pieza {background:linear-gradient(90deg,indigo,maroon)}"
      },
      {
        "title": "Degradado radial",
        "goal": "Dibuja un resplandor circular en el botón.",
        "theory": "radial-gradient interpola desde un centro hacia fuera. Usa dos tonos para hacer visible el radio.",
        "css": ".pieza {background:radial-gradient(circle,#8454c5,#311254)}"
      },
      {
        "title": "Brillo con filtro",
        "goal": "Aclara el botón un 30 % al pasar el puntero.",
        "theory": "brightness multiplica los valores de luminosidad del resultado pintado. El valor 1 mantiene el aspecto.",
        "css": ".pieza:hover {filter:brightness(1.3)}"
      },
      {
        "title": "Recorte geométrico",
        "goal": "Recorta las dos esquinas derechas del botón para formar una punta.",
        "theory": "clip-path polygon recibe pares de coordenadas que recorren el contorno. Los porcentajes se adaptan al tamaño.",
        "css": ".pieza {clip-path:polygon(0 0,85% 0,100% 50%,85% 100%,0 100%)}"
      },
      {
        "title": "Perspectiva",
        "goal": "Inclina el botón alrededor del eje vertical con sensación de profundidad.",
        "theory": "perspective en el padre define la distancia del observador. rotateY gira en el espacio tridimensional.",
        "css": ".escena {perspective:300px} .pieza {transform:rotateY(35deg)}"
      }
    ]
  },
  {
    "name": "Cascada y sistemas de diseño",
    "level": "Avanzado",
    "html": "<section class=\"tema\"><article class=\"card\"><small>FICHA DE CIRCUITO</small><h2 class=\"titulo\" id=\"circuito\">Laguna Seca</h2><p>Una vuelta por el Sacacorchos.</p><button class=\"accion\">Ver trazado</button></article></section>",
    "base": ".card {padding:15px;background:#f0ecfb} .accion {padding:8px}",
    "video": 3772,
    "lessons": [
      {
        "title": "Variable de color",
        "goal": "Define un acento en la raíz y úsalo en el título.",
        "theory": "Una propiedad personalizada empieza por dos guiones. var recupera su valor allí donde se aplica la declaración.",
        "css": ":root {--acento:teal} .titulo {color:var(--acento)}"
      },
      {
        "title": "Variable local",
        "goal": "Define un acento global morado y sobrescríbelo en la tarjeta con granate.",
        "theory": "Las propiedades personalizadas normalmente se heredan. Un valor local puede crear una variante de un componente.",
        "css": ":root {--acento:purple} .card {--acento:maroon} .accion {color:var(--acento)}"
      },
      {
        "title": "Valor de reserva",
        "goal": "Usa naranja oscuro si falta la variable de marca.",
        "theory": "El segundo argumento de var sirve de reserva cuando la propiedad personalizada no está definida o tiene el valor inválido garantizado.",
        "css": ".titulo {color:var(--marca,darkorange)}"
      },
      {
        "title": "Escala de espacio",
        "goal": "Define una unidad de 6 px y aplica cuatro unidades de relleno.",
        "theory": "Combinar calc y variables conecta decisiones de espaciado. Cambiar una unidad modifica las medidas derivadas.",
        "css": ".tema {--paso:6px} .card {padding:calc(4 * var(--paso))}"
      },
      {
        "title": "Color actual",
        "goal": "Aplica un borde al botón que siga siempre su color de texto.",
        "theory": "currentColor referencia el valor calculado de color. Cambia el color para comprobar que el borde lo acompaña.",
        "css": ".accion {color:purple;border:2px solid currentColor}"
      },
      {
        "title": "Mezcla de color",
        "goal": "Crea un fondo con 20 % del color de marca y el resto blanco.",
        "theory": "color-mix combina colores en el espacio de color indicado. Los porcentajes permiten derivar variantes de un único acento.",
        "css": ".tema {--marca:indigo} .card {background:color-mix(in srgb,var(--marca) 20%,white)}"
      },
      {
        "title": "Colores perceptuales",
        "goal": "Pinta el título con una luminosidad de 45 %, croma de 0,14 y matiz 290.",
        "theory": "oklch describe luminosidad, intensidad cromática y matiz. Variar la luminosidad permite explorar escalas de color.",
        "css": ".titulo {color:oklch(45% .14 290)}"
      },
      {
        "title": "Especificidad de clase",
        "goal": "Haz que una clase verde gane a una regla posterior de etiqueta roja.",
        "theory": "En condiciones equivalentes, un selector de clase tiene mayor especificidad que uno de tipo. Cambia el orden y comprueba el resultado.",
        "css": ".titulo {color:teal} h2 {color:red}"
      },
      {
        "title": "Peso de un ID",
        "goal": "Haz que una regla de id violeta gane a una clase azul posterior.",
        "theory": "Un id aporta más especificidad que una clase. Usa el caso para diagnosticar por qué una declaración posterior puede perder.",
        "css": "#circuito {color:purple} .titulo {color:blue}"
      },
      {
        "title": "Peso cero con where",
        "goal": "Define un título azul de base y permite que h2 lo cambie a granate.",
        "theory": "where hace coincidir su argumento con especificidad cero. Es útil para valores iniciales fáciles de personalizar.",
        "css": ":where(.card .titulo) {color:blue} h2 {color:maroon}"
      },
      {
        "title": "Agrupar con is",
        "goal": "Da el mismo color al título y al botón con un solo selector.",
        "theory": "is permite alternativas dentro de un selector. Su especificidad incorpora la del argumento más específico.",
        "css": ".card :is(h2,button) {color:darkgreen}"
      },
      {
        "title": "Orden de capas",
        "goal": "Declara base antes de tema y haz que la capa tema gane en el título.",
        "theory": "Las capas ordenan reglas antes de comparar su especificidad. Para declaraciones normales gana la capa posterior.",
        "css": "@layer base, tema; @layer tema {h2 {color:teal}} @layer base {#circuito {color:red}}"
      },
      {
        "title": "Reglas sin capa",
        "goal": "Haz que una regla normal fuera de capas gane sobre un id dentro de una capa.",
        "theory": "En el mismo origen, las declaraciones normales sin capa tienen prioridad frente a las normales situadas en capas.",
        "css": "@layer base {#circuito {color:red}} h2 {color:navy}"
      },
      {
        "title": "Volver a la capa anterior",
        "goal": "Recupera en la capa componentes el verde definido en la capa base.",
        "theory": "revert-layer descarta la contribución de la capa actual para esa propiedad y busca el valor en las capas anteriores.",
        "css": "@layer base,componentes; @layer base {h2 {color:teal}} @layer componentes {h2 {color:purple} .titulo {color:revert-layer}}"
      },
      {
        "title": "Valor inicial",
        "goal": "Devuelve el tamaño del título al valor inicial de font-size.",
        "theory": "initial pide el valor inicial definido por CSS para la propiedad. En font-size corresponde a medium.",
        "css": "h2 {font-size:initial}"
      },
      {
        "title": "Restablecer con unset",
        "goal": "Haz que el título herede el color granate de la ficha mediante unset.",
        "theory": "unset actúa como inherit en propiedades heredables y como initial en las demás. color es heredable.",
        "css": ".card {color:maroon} .titulo {color:unset}"
      },
      {
        "title": "Anidamiento nativo",
        "goal": "Escribe dentro de la regla de tarjeta un estilo para su título.",
        "theory": "El anidamiento CSS agrupa estilos relacionados. El símbolo & representa el selector de la regla exterior.",
        "css": ".card {background:lavender; & .titulo {color:indigo}}"
      },
      {
        "title": "Estado anidado",
        "goal": "Define en el mismo bloque el color normal del botón y su fondo al pasar el ratón.",
        "theory": "Al unir & con :hover se selecciona el propio componente en ese estado. Con un espacio se buscaría un descendiente.",
        "css": ".accion {color:navy; &:hover {background:gold}}"
      },
      {
        "title": "Propiedad registrada",
        "goal": "Registra un acento de tipo color con valor inicial teal y úsalo en el título.",
        "theory": "property añade tipo, herencia y valor inicial. Una asignación incompatible como 20px deja que se resuelva el valor registrado.",
        "css": "@property --tinta {syntax:\"<color>\";inherits:false;initial-value:teal} .titulo {--tinta:20px;color:var(--tinta)}"
      },
      {
        "title": "Proyecto final · ficha adaptable",
        "goal": "Construye una ficha con acento reutilizable, rejilla adaptable, botón con foco visible y título fluido.",
        "theory": "Combina un token heredable, columnas flexibles y una consulta que reorganice la ficha según su ancho. Prueba Tab y estrecha la vista para revisar los dos estados.",
        "css": ".tema {--marca:#463181;container-type:inline-size} .card {display:grid;gap:12px;border-top:5px solid var(--marca)} .titulo {font-size:clamp(20px,7cqi,34px);color:var(--marca)} .accion:focus-visible {outline:3px solid var(--marca)} @container (min-width:360px) {.card {grid-template-columns:2fr 1fr}.titulo {grid-column:1 / -1}}"
      }
    ]
  }
];
