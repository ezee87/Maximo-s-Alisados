# Web de un negocio local de España

Esta carpeta es la web de **un** negocio local de España: una demo que se le envía al dueño para venderle la página. Es una copia de la plantilla `webs-espana/plantilla`. Todo es HTML, CSS y JS estático, sin compilación, para poder subirlo tal cual a Netlify Drop.

## Archivos

| Archivo | Qué es | ¿Se toca? |
|---|---|---|
| `datos.js` | Textos, colores, tipografías, fotos, horario y contacto del negocio | **Sí: es lo principal** |
| `personalizado.css` | Ajustes de diseño solo para este negocio (se carga después de `estilos.css`) | Sí, con moderación |
| `img/` | Fotos del negocio | Sí |
| `app.js`, `estilos.css`, `index.html` | El motor de la plantilla: estructura, animaciones y estilos base | **No**, salvo que el usuario lo pida expresamente |

## Cuando el usuario pega la información de un negocio

### 1. Leer todo lo que haya
Puede ser la ficha de Google Maps, la bio de Instagram, reseñas o notas sueltas. Listá `img/` para ver qué fotos hay.

### 2. Reescribir `datos.js` entero
Mantené las mismas claves y secciones que trae la plantilla.

**Idioma y tono:**
- Español de España.
- Al visitante se le habla de **tú**; el negocio habla en **nosotros**. Si es un profesional solo (por ejemplo, una psicóloga), en **primera persona del singular**.
- Tono según el rubro: cercano para una peluquería, sobrio para un abogado.
- Frases cortas y concretas, sin relleno de marketing: nada de «soluciones integrales», «calidad y profesionalidad» o «tu bienestar es nuestra prioridad».

**Titular de portada:**
- Entre 3 y 7 palabras que digan qué consigue el cliente.
- Usá `\n` para cortar en 2 o 3 líneas equilibradas.

**Subtítulo de portada:** dos frases cortas separadas por `\n`, de largo parecido, para que queden dos filas del mismo ancho (en móvil el corte se ignora).

**Títulos de sección:** si el título tiene `\n`, la primera línea sale chica y caligráfica (tipografía de acento) y el resto grande. Por ejemplo «Nuestros\ntratamientos» o «Tu alisado,\npaso a paso». Usalo en todas las secciones o en ninguna, para que el recorrido se vea parejo. El título del cierre no lleva línea caligráfica: ahí `\n` solo corta la línea.

**Cinta:** `cinta: []` la oculta (recomendado). Si se completa, aparece una franja de palabras en movimiento debajo de la portada.

**Manifiesto:**
- Una o dos frases, de 20 a 35 palabras, con lo que hace distinto a este negocio.
- Sacalo de las reseñas: lo que más repiten los clientes es lo que mejor vende.

**Servicios:**
- Entre 3 y 6, con el detalle en una sola frase.
- En `extra`, el precio solo si es real. Si no se sabe, una duración o un dato cierto, o vacío.
- `foto` (opcional) es la miniatura de la tarjeta: una foto o un vídeo corto (`img/s1.mp4` con `poster: "img/s1.jpg"`). Que no sean los mismos de la galería. Si a un servicio le falta, no se muestra ninguna miniatura, para que las tarjetas queden parejas.
- El detalle, en unas 20 palabras: la sección tiene que entrar en una pantalla.

**Proceso:**
- Tres pasos de cómo es la primera visita o el encargo.
- Que sean verdaderos para cualquier negocio del rubro, como «Nos escribes → Te damos cita → …».

**Preguntas:**
- Entre 3 y 4 que un cliente de ese rubro realmente se hace.
- Responé solo con lo que se sepa o con «Escríbenos y te lo confirmamos». Si no hay nada seguro que decir, dejá `items: []` y la sección no se muestra.

**Reseñas:**
- Hasta 4 reseñas reales, textuales. Se pueden recortar con «…», pero nunca reescribir.
- El autor va con su nombre y la inicial del apellido.

**SEO:**
- `seo.titulo`: «Nombre | Rubro en Barrio, Ciudad».
- `seo.descripcion`: unos 150 caracteres e incluye cómo pedir cita.

**Horario:**
- Pasalo al formato estructurado: `dias` va de 0 = domingo a 6 = sábado.
- `tramos` admite turno partido, por ejemplo `[["10:00","14:00"],["17:00","20:30"]]`.
- El texto `horas` es el que se muestra, por ejemplo «10:00 – 14:00 y 17:00 – 20:30».

**Fotos:**
- Usá rutas `img/…` de las que existan.
- Elegí para `portada.foto` la más luminosa y horizontal.
- La galería necesita 3 fotos o más; si no, no se muestra.
- **Nunca** dejes fotos de picsum ni de bancos de imágenes en un negocio real. Si no hay fotos, dejá el campo vacío (se muestra un bloque de color) y avisale al usuario qué fotos faltan.
- Podés dejar preparadas rutas como `img/g1.jpg` aunque la foto todavía no exista:
  - en la galería y en los servicios, las que no existan se ocultan solas;
  - en la portada y en «sobre», se muestra un bloque de color hasta que el usuario agregue la foto.

**Portada y cierre:** la portada va a pantalla completa, con la foto de fondo bajo un velo oscuro y el texto en blanco. Para `portada.foto` elegí una foto horizontal de al menos 1600 px de ancho; los vídeos verticales de Instagram no sirven ahí porque se ven pixelados. `cierre.foto` es opcional: si la ponés, el cierre también va con foto de fondo; si no, queda claro con un resplandor del color de acento.

**Favicon:** si `index.html` no trae uno, la página dibuja la inicial del negocio con la tipografía de titulares, en `acento` sobre `primario`. Para la entrega conviene guardarlo como `favicon.png` (se puede copiar del `link[rel=icon]` de la página) y enlazarlo en `index.html` con `<link rel="icon" type="image/png" href="favicon.png">`.

**Mapa:** si la dirección es rara (por ejemplo «Calle X 15, Pje. Y 2»), poné en `contacto.mapa` el nombre del negocio más la calle principal, para que el mapa ubique bien el punto. Se muestra igual la `direccion`.

### 3. No inventar datos verificables
Nunca inventes precios, años de experiencia, cantidad de clientes, títulos, mutuas, premios ni equipo.

Las cifras de `sobre.cifras` tienen que ser reales:
- nota de Google
- número de reseñas
- año de apertura, si figura
- años en el barrio, si se puede calcular

Si solo hay una o dos cifras reales, poné solo esas. Cuando dudes, preguntale al usuario o dejalo fuera, y al terminar listale lo que convendría confirmar con el dueño.

### 4. Elegir una identidad visual propia
Cada web tiene que verse distinta a la anterior: no repitas la paleta ni la tipografía del ejemplo (Fisio Atenea) salvo que encaje de verdad.

**Colores** (`tema`), sacados del logo, la fachada, el uniforme o las fotos del negocio:
- `primario`: un color con carácter y lo bastante oscuro para llevar texto blanco encima, con contraste de al menos 4,5:1 frente a `sobrePrimario`.
- `acento`: claro y luminoso, para el relleno del hover de los botones y la selección de texto. Encima va texto `tinta`.
- `fondo`: casi blanco, teñido muy suave hacia el primario o neutro. Evitá el crema genérico #F4F1EA.
- `acento2` (opcional): segundo acento para los resplandores del fondo, por ejemplo un rosa empolvado junto a un dorado.
- `oscuro`: fondo de los bloques oscuros (tratamientos y cierre) y de la sección de opiniones, muy oscuro y de la familia del primario. `sobreOscuro` es casi blanco.
- `tinta` y `suave`: texto principal y secundario sobre `fondo`, con contraste de al menos 4,5:1.
- `radio`: «28px» da un estilo suave y moderno, «12px» uno más sobrio, «0px» uno editorial o técnico.

**Tipografías** (`tipografias`): siempre de Google Fonts. El campo `google` es el parámetro `family=` sin ese prefijo. Una familia sola funciona bien; si usás dos, que se distingan claramente. Referencias por rubro:

| Rubro / carácter | Titulares (`google`) | Texto (`google`) | Peso y espaciado de titulares |
|---|---|---|---|
| Salud, fisio, deporte | `Bricolage+Grotesque:opsz,wght@12..96,300..700` | la misma | 500 / -0.035em |
| Estética, spa, nutrición | `Fraunces:opsz,wght@9..144,300..600` | `Manrope:wght@400..700` | 400 / -0.02em |
| Peluquería y belleza de autor | `Cormorant+Garamond:wght@400..700` | `Jost:wght@400..600` | 500 / -0.01em |
| Talleres, reformas, oficios | `Archivo:wdth,wght@62..125,300..800` | la misma | 700 / -0.03em |
| Abogados, gestorías, psicología | `Instrument+Serif:ital@0;1` | `Instrument+Sans:wght@400..700` | 400 / -0.015em |
| Barbería, tatuajes, estudios creativos | `Syne:wght@500..800` | `DM+Sans:opsz,wght@9..40,400..700` | 600 / -0.03em |
| Cafetería, panadería, restaurante | `Young+Serif` | `Figtree:wght@400..700` | 400 / -0.02em |
| Academias, clínicas dentales | `Familjen+Grotesk:wght@400..700` | la misma | 500 / -0.03em |

Son puntos de partida: podés elegir otras de Google Fonts si encajan mejor con el negocio.

**Tipografía de acento** (`tipografias.acento`, opcional): una caligráfica o cursiva de Google Fonts, por ejemplo `Pinyon+Script` o `Italianno`. Se usa en tres lugares:
- la última línea del titular de portada (por eso conviene que el titular tenga dos líneas);
- la firma del manifiesto;
- el autor de cada opinión.

También se usa en la primera línea de los títulos de sección que tienen `\n`, en los números de los pasos y en los títulos del pie.

Usala si encaja con el negocio, por ejemplo si su logo es caligráfico. Si no la ponés, esos textos salen en cursiva con la tipografía de los titulares.

### 5. Ajustes extra, solo si suman
Van en `personalizado.css`. Por ejemplo:
- el ancho del titular (`.hero-titulo { max-width: 12ch }`);
- la proporción de la foto de portada;
- una tipografía en mayúsculas para un taller.

No cambies el orden de las secciones ni el comportamiento de las animaciones. La estructura se mantiene igual en todas las webs.

### 6. Comprobar
Levantá un servidor en la carpeta raíz `webs-espana`, con `python -m http.server 4320` o el servidor `webs-espana` del launch.json, y abrí `http://localhost:4320/negocios/<carpeta>/`. Abriendo el archivo con doble clic, `datos.js` no carga.

Revisá:
- que no haya errores en la consola;
- cómo se ve en escritorio y en móvil de 375 px;
- que el titular no quede con una palabra suelta en la última línea.

### 7. Resumen final para el usuario
- Qué textos sacaste de dónde.
- Qué tuviste que suponer.
- Qué falta confirmar con el dueño.
- Qué fotos faltan.

## Entrega (cuando el cliente compra)
- Borrar la línea `<meta name="robots" content="noindex, nofollow">` de `index.html`.
- Completar `credito` en `datos.js` solo si el cliente acepta.

## Logo (opcional)

`datos.logo = { src: "img/logo-m.png", claro: "img/logo-m-claro.png" }` pone el símbolo junto al nombre en la cabecera y el pie. `claro` es la versión para fondos oscuros. Usar PNG transparente, cuadrado, de unos 256 px. Sin `logo`, queda solo el nombre.
