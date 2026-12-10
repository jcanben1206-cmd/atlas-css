const retos = [
  {
    "id": "entrada",
    "nombre": "Entrada de concierto",
    "nivel": "Inicial",
    "tema": "Caja, bordes y tipografía",
    "objetivo": "Reproduce una entrada de papel sobre un fondo burdeos. Centra el billete y separa los datos de acceso con una línea discontinua.",
    "paleta": "#532538 · #fff1d2 · #aa492b",
    "pista": "Ancho del billete de 440 px, relleno de 28 px y título de 42 px.",
    "html": "<article class=\"entrada\">\n    <header><span>SALA SUR</span><span>SEVILLA</span></header>\n    <p class=\"tipo\">SESIÓN EN DIRECTO</p>\n    <h1>Patio sonoro</h1>\n    <p>Una noche de guitarra y percusión.</p>\n    <footer><strong>12 JUN · 21:30</strong><span>PUERTA B</span></footer>\n</article>",
    "foto": "clon-entrada.png"
  },
  {
    "id": "horario",
    "nombre": "Horario de DAW",
    "nivel": "Inicial",
    "tema": "Tablas y filas alternas",
    "objetivo": "Construye un horario con cabecera verde oscura. Alinea horas y asignaturas y alterna el fondo de las filas.",
    "paleta": "#f1f3eb · #25463c · #e1eddf",
    "pista": "Usa border-collapse, 12 px de relleno en las celdas y nth-child para las franjas.",
    "html": "<main class=\"horario\">\n    <small>IES ALIXAR / DAW 1</small>\n    <h1>Horario del lunes</h1>\n    <table>\n        <thead><tr><th>Hora</th><th>Asignatura</th><th>Aula</th></tr></thead>\n        <tbody>\n            <tr><td>08:15</td><td>Programación</td><td>A-12</td></tr>\n            <tr><td>09:15</td><td>Bases de Datos</td><td>A-14</td></tr>\n            <tr><td>10:15</td><td>Lenguaje de Marcas</td><td>A-12</td></tr>\n            <tr><td>11:45</td><td>Sistemas Informáticos</td><td>A-10</td></tr>\n        </tbody>\n    </table>\n</main>",
    "foto": "clon-horario.png"
  },
  {
    "id": "podio",
    "nombre": "Podio de Laguna Seca",
    "nivel": "Intermedio",
    "tema": "Flexbox y alineación",
    "objetivo": "Coloca tres pilotos sobre una misma línea de base. El primer puesto va en el centro y cada caja debe tener una altura distinta.",
    "paleta": "#152232 · #83d8c2 · #ffc971",
    "pista": "Utiliza align-items en el contenedor. Las alturas son 160, 205 y 125 px, de izquierda a derecha.",
    "html": "<main>\n    <small>RESULTADOS / GT SERIES</small>\n    <h1>Laguna Seca</h1>\n    <section class=\"podio\">\n        <article class=\"plata\"><b>02</b><h2>Vega</h2><p>BMW M3</p></article>\n        <article class=\"oro\"><b>01</b><h2>Luna</h2><p>Toyota Supra</p></article>\n        <article class=\"bronce\"><b>03</b><h2>Sol</h2><p>Mazda RX-7</p></article>\n    </section>\n</main>",
    "foto": "clon-podio.png"
  },
  {
    "id": "carta",
    "nombre": "Carta de un café",
    "nivel": "Intermedio",
    "tema": "Filas flexibles y jerarquía",
    "objetivo": "Dale a la carta un aspecto de menú impreso. Alinea cada precio a la derecha y separa las bebidas con líneas finas.",
    "paleta": "#eee3d2 · #faf5ea · #79372c",
    "pista": "La carta mide 520 px. Deja 24 px de relleno y alinea cada pareja de nombre y precio con Flexbox.",
    "html": "<main class=\"carta\">\n    <header><small>CAFÉ DE BARRIO</small><h1>La sobremesa</h1></header>\n    <section>\n        <h2>Cafés de la casa</h2>\n        <article><span>Espresso doble</span><b>2,40 €</b></article>\n        <article><span>Café con leche</span><b>2,80 €</b></article>\n        <article><span>Latte con canela</span><b>3,20 €</b></article>\n    </section>\n    <footer>Servimos de 08:00 a 13:30</footer>\n</main>",
    "foto": "clon-carta.png"
  },
  {
    "id": "revista",
    "nombre": "Portada de una revista",
    "nivel": "Avanzado",
    "tema": "Grid y composición editorial",
    "objetivo": "Maqueta una revista con una noticia principal a la izquierda y dos piezas cortas a la derecha. La principal ocupa dos filas.",
    "paleta": "#f6f2e7 · #ffb15e · #254539",
    "pista": "Crea una rejilla de columnas 1.45fr y 1fr con 10 px de separación. Usa grid-row en la noticia principal.",
    "html": "<main>\n    <header><h1>Sur editorial</h1><span>EDICIÓN 04</span></header>\n    <section class=\"noticias\">\n        <article class=\"principal\"><small>ARQUITECTURA</small><h2>La ciudad de los patios</h2><p>Un recorrido por los espacios que guardan la sombra.</p></article>\n        <article class=\"verde\"><small>CRÓNICA</small><h3>El río al alba</h3></article>\n        <article class=\"clara\"><small>AGENDA</small><h3>Tres paseos a pie</h3></article>\n    </section>\n</main>",
    "foto": "clon-revista.png"
  },
  {
    "id": "panel",
    "nombre": "Panel de telemetría",
    "nivel": "Avanzado",
    "tema": "Grid, barras y variables",
    "objetivo": "Reproduce un panel oscuro de circuito. La cabecera ocupa todo el ancho, las métricas van a la izquierda y las tres barras tienen distinta longitud.",
    "paleta": "#10191c · #203237 · #9ce8a8",
    "pista": "Las columnas miden 1fr y 1.5fr. Usa ::before o un fondo para representar 80 %, 55 % y 35 %.",
    "html": "<main class=\"panel\">\n    <header><small>TELEMETRÍA / SESIÓN 03</small><h1>Vuelta rápida</h1></header>\n    <section class=\"tiempo\"><small>MEJOR TIEMPO</small><h2>1:47.9</h2><p>Laguna Seca</p></section>\n    <section class=\"datos\">\n        <h3>Uso de pedales</h3>\n        <label>Acelerador</label><div class=\"barra gas\"></div>\n        <label>Freno</label><div class=\"barra freno\"></div>\n        <label>Embrague</label><div class=\"barra embrague\"></div>\n    </section>\n</main>",
    "foto": "clon-panel.png"
  }
];
