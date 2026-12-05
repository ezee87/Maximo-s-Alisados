// ============================================================================
// Máximo's Alisados (Málaga). Fuentes:
// - Ficha pública de Google Maps (03/12/2026): dirección, teléfono, horario,
//   nota 4,8 con 953 opiniones y reseñas textuales (recortadas con «…»).
// - Fachada (img/sobre.jpg): «Centro de alisados», beneficios del escaparate y
//   precios de 100 a 160 €. El escaparate dice «Martes a sábado 10:00 – 20:00»,
//   distinto de Google: CONFIRMAR HORARIO CON LA DUEÑA.
// - Directorio de peluquerías: taninoplastia, bótox capilar y otros (confirmar).
// - Descripciones de los tratamientos: información general (Hola, Treatwell,
//   IFEMA, Druni), con duraciones en rango y «suele».
// - Instagram @maximos_peluqueros: vídeos de resultados (img/g1…g5.mp4, sin audio).
// - Dueña: Nelly Carvallo.
// PENDIENTE DE CONFIRMAR: horario, tratamientos (sobre todo bótox) y precios.
// Originales de fotos y vídeos: webs-espana/recursos/maximos-alisados-malaga/
// ============================================================================

window.NEGOCIO = {
  nombre: "Máximo's Alisados",
  rubro: "Centro de alisados",
  ciudad: "Málaga",
  lugar: "Centro de alisados en Málaga",

  seo: {
    titulo: "Máximo's Alisados | Centro de alisados en Málaga",
    descripcion: "Alisado de keratina, taninoplastia y bótox capilar en Málaga. Pelo liso, sano y sin frizz. 4,8 en Google con 953 opiniones. Pide cita por WhatsApp."
  },

  menu: { servicios: "Tratamientos" },

  contacto: {
    telefono: "+34 603 16 08 57",
    whatsapp: "+34 603 16 08 57",
    mensajeWhatsapp: "Hola, quería información sobre el alisado.",
    email: "",
    instagram: "maximos_peluqueros",
    direccion: "Calle la Unión 15, Pje. Débora 2, 29006 Málaga",
    mapa: "Máximo's Alisados, Calle la Unión 15, 29006 Málaga"
  },

  // Su fachada (pizarra y letra dorada) llevada a tonos cálidos: fondo rosado
  // muy suave, espresso para el texto y los bloques oscuros, oro y rosa empolvado
  tema: {
    fondo: "#F3E9E3",
    superficie: "#FBF6F2",
    tinta: "#251A16",
    suave: "#6A564E",
    primario: "#2B1E1A",
    sobrePrimario: "#ffffff",
    acento: "#C9A15B",
    acento2: "#D8A79A",
    oscuro: "#1F1512",
    sobreOscuro: "#F5ECE5",
    radio: "22px"
  },
  tipografias: {
    titulos: { familia: "Cormorant Garamond", google: "Cormorant+Garamond:ital,wght@0,400..700;1,400..700", peso: 500, espaciado: "-0.02em", respaldo: "Georgia, serif" },
    texto:   { familia: "Jost", google: "Jost:wght@400..600" },
    // Caligráfica, como el nombre de su escaparate
    acento:  { familia: "Pinyon Script", google: "Pinyon+Script", respaldo: "cursive" }
  },

  logo: { src: "img/logo-m.png", claro: "img/logo-m-claro.png" },

  portada: {
    titular: "Liso, sano\ny sin frizz",
    subtitulo: "Keratina, taninoplastia y bótox capilar adaptados a tu pelo.\nAntes de empezar te decimos qué resultado vas a tener.",
    boton: "Pedir cita",
    foto: "img/portada.jpg"
  },
  valoracion: { nota: 4.8, cantidad: 953 },

  cinta: [],

  manifiesto: {
    texto: "Un buen alisado no se nota por lo liso, sino por lo sano. Por eso miramos tu pelo antes de tocarlo y te decimos la verdad sobre el resultado.",
    firma: "Nelly Carvallo"
  },

  servicios: {
    titulo: "Nuestros\ntratamientos",
    intro: "Cada pelo pide algo distinto.\nEn la valoración te decimos cuál le va mejor al tuyo.",
    items: [
      { nombre: "Alisado de keratina", detalle: "Sella la fibra con keratina y calor. Quita volumen y frizz y deja un liso suave y brillante que suele durar de tres a cinco meses.", extra: "Volumen y frizz", foto: "img/s1.mp4", poster: "img/s1.jpg" },
      { nombre: "Taninoplastia", detalle: "Alisado con taninos de origen vegetal que reduce el encrespamiento y el volumen. Ideal en pelo ondulado o rizado que busca un liso con movimiento.", extra: "Ondulado o rizado", foto: "img/s2.mp4", poster: "img/s2.jpg" },
      { nombre: "Bótox capilar", detalle: "No alisa: hidrata y repara la fibra, controla el frizz y devuelve el brillo sin cambiar la forma de tu pelo.", extra: "Hidratación", foto: "img/s3.mp4", poster: "img/s3.jpg" },
      { nombre: "Valoración del cabello", detalle: "Miramos tu pelo y su historial de tintes y decoloraciones, y te decimos con claridad qué resultado esperar.", extra: "Antes de empezar", foto: "img/s4.mp4", poster: "img/s4.jpg" }
    ]
  },

  sobre: {
    titulo: "Especialistas en\npelo liso y sano",
    parrafos: [
      "Detrás de Máximo's están Nelly Carvallo y su equipo. Cada día trabajan con pelo rizado, con volumen o con frizz, y buscan que salgas con un pelo liso, suave y fácil de peinar sin perder salud.",
      "Quienes vienen destacan lo mismo: que te asesoran desde el primer momento, te explican todo con claridad y trabajan con rapidez y cuidado."
    ],
    foto: "img/sobre.jpg",
    cifras: [
      { valor: "4,8", texto: "de nota media en Google" },
      { valor: "953", texto: "opiniones de clientas" }
    ]
  },

  galeria: {
    titulo: "Nuestros\nresultados",
    fotos: [
      { src: "img/g1.mp4", poster: "img/g1.jpg", alt: "Resultado de alisado en pelo castaño" },
      { src: "img/g2.mp4", poster: "img/g2.jpg", alt: "Resultado de alisado en pelo con mechas rosadas" },
      { src: "img/g3.mp4", poster: "img/g3.jpg", alt: "Resultado de alisado en pelo castaño claro" },
      { src: "img/g4.mp4", poster: "img/g4.jpg", alt: "Resultado de alisado en pelo oscuro" },
      { src: "img/g5.mp4", poster: "img/g5.jpg", alt: "Resultado de alisado en pelo castaño" }
    ]
  },

  proceso: {
    titulo: "Tu alisado,\npaso a paso",
    intro: "Escríbenos por WhatsApp y te damos cita.",
    pasos: [
      { titulo: "Nos escribes", texto: "Cuéntanos cómo es tu pelo y qué buscas. Si puedes, mándanos una foto." },
      { titulo: "Valoración", texto: "Miramos tu pelo y te decimos qué tratamiento le va mejor, cuánto cuesta y qué resultado esperar." },
      { titulo: "Tratamiento y cuidados", texto: "Aplicamos el tratamiento y te explicamos cómo cuidarlo en casa para que el resultado dure más." }
    ]
  },

  resenas: {
    titulo: "Lo que dicen\nnuestras clientas",
    items: [
      { autor: "Anna G.", texto: "Tengo el pelo muy rizado, con muchísimo volumen y bastante difícil de manejar, y Nelly ha conseguido dejarlo precioso, suave, brillante y con un acabado increíble." },
      { autor: "M. A.", texto: "Llevaba años probando varios tipos de alisado y desde que encontré este local ya no confío en nadie más. … El resultado siempre es de diez, consiguiendo además mantener el pelo sanísimo." },
      { autor: "Lidia C.", texto: "Nelly no solo es una maravillosa profesional sino una persona transparente y sincera, que busca siempre que quedes perfecta." },
      { autor: "Isabel M.", texto: "Desde el primer momento te asesora, te explica todo con claridad y trabaja con muchísima rapidez y cuidado." }
    ]
  },

  preguntas: {
    titulo: "Preguntas\nantes de venir",
    intro: "Si tienes otra duda, escríbenos por WhatsApp.",
    items: [
      { pregunta: "¿Queda como un liso de plancha?", respuesta: "No. Después de lavarlo en casa queda un liso natural, suave y sin frizz. Te lo explicamos antes de empezar." },
      { pregunta: "¿Cuánto dura el alisado?", respuesta: "Depende de tu pelo y de cómo lo cuides. Un alisado de keratina suele durar entre tres y cinco meses." },
      { pregunta: "¿Qué cuidados necesita después?", respuesta: "Champú sin sulfatos, una mascarilla hidratante a la semana y menos plancha y secador. Así el resultado dura más." },
      { pregunta: "¿Cuánto cuesta?", respuesta: "Depende del largo del pelo: entre 100 y 160 €. Escríbenos por WhatsApp y te damos el precio exacto." }
    ]
  },

  horario: [
    { texto: "Lunes a viernes", horas: "9:00 – 17:00", dias: [1, 2, 3, 4, 5], tramos: [["09:00", "17:00"]] },
    { texto: "Sábado", horas: "9:00 – 14:00", dias: [6], tramos: [["09:00", "14:00"]] },
    { texto: "Domingo", horas: "Cerrado", dias: [0], tramos: [] }
  ],
  contactoTitulo: "Te esperamos\nen Málaga",

  cierre: {
    titulo: "Cuéntanos cómo es tu pelo\ny te damos cita.",
    boton: "Pedir cita por WhatsApp"
  },

  credito: { texto: "", url: "" }
};
