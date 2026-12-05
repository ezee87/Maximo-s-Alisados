/* ==========================================================================
   Plantilla de webs para negocios (v3). Lee window.NEGOCIO (datos.js), arma
   la página y le agrega las animaciones. Normalmente NO hace falta tocar
   esto: todo lo que cambia entre negocios está en datos.js.
   ========================================================================== */
(function () {
  'use strict';

  const d = window.NEGOCIO;
  const app = document.getElementById('app');
  if (!d) { app.innerHTML = '<p style="padding:40px">Falta el archivo datos.js</p>'; return; }

  const root = document.documentElement;
  const body = document.body;
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animar = !!(window.gsap && window.ScrollTrigger) && !reducir;
  root.classList.add(animar ? 'anim' : 'sin-anim');

  /* ---------- Utilidades ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const digitos = s => String(s || '').replace(/\D/g, '');
  const lista = x => Array.isArray(x) ? x : [];
  const hora = s => String(s).replace(/^0(\d)/, '$1');
  const conSaltos = s => esc(s).replace(/\n/g, '<br>');
  // Intros: cada frase (separada por salto de línea) es un bloque, para equilibrar sus filas
  const frases = s => String(s).split('\n').map(f => `<span class="frase">${esc(f)}</span>`).join(' ');
  // Títulos de sección: si el texto tiene \n, la primera línea va caligráfica
  // y más chica (.pre) y el resto con la tipografía de titulares (.tit).
  const titulo = s => {
    const l = String(s || '').split('\n');
    return l.length > 1 ? `<span class="pre">${esc(l[0])}</span><span class="tit">${l.slice(1).map(esc).join('<br>')}</span>` : `<span class="tit">${esc(l[0])}</span>`;
  };
  const ultimaLinea = s => { const t = String(s || '').split('\n').pop().trim(); return t.charAt(0).toUpperCase() + t.slice(1); };

  /* ---------- Tema: colores y tipografías ---------- */
  const tema = d.tema || {};
  const vars = { acento2: '--acento-2', fondo: '--fondo', superficie: '--superficie', tinta: '--tinta', suave: '--suave', primario: '--primario', sobrePrimario: '--sobre-primario', acento: '--acento', oscuro: '--oscuro', sobreOscuro: '--sobre-oscuro', radio: '--radio' };
  Object.entries(vars).forEach(([k, v]) => { if (tema[k] != null) root.style.setProperty(v, tema[k]); });

  // titulos y texto: obligatorias. acento (opcional): una caligráfica o cursiva
  // para la última línea del titular, la firma y los autores de las opiniones.
  const tip = d.tipografias || {};
  const fuentesGoogle = [...new Set([tip.titulos, tip.texto, tip.acento].filter(Boolean).map(f => f.google).filter(Boolean))];
  if (fuentesGoogle.length) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + fuentesGoogle.map(g => 'family=' + g).join('&') + '&display=swap';
    document.head.appendChild(link);
  }
  if (tip.titulos) {
    root.style.setProperty('--f-titulos', `"${tip.titulos.familia}", ${tip.titulos.respaldo || 'system-ui, sans-serif'}`);
    if (tip.titulos.peso) root.style.setProperty('--peso-titulos', tip.titulos.peso);
    if (tip.titulos.espaciado != null) root.style.setProperty('--tracking-titulos', tip.titulos.espaciado);
  }
  if (tip.texto) root.style.setProperty('--f-texto', `"${tip.texto.familia}", ${tip.texto.respaldo || 'system-ui, sans-serif'}`);
  if (tip.acento) {
    root.style.setProperty('--f-acento', `"${tip.acento.familia}", ${tip.acento.respaldo || 'cursive'}`);
    root.style.setProperty('--estilo-acento', tip.acento.estilo || 'normal');
  }

  /* ---------- Contacto ---------- */
  const c = d.contacto || {};
  const tel = digitos(c.telefono);
  const wa = digitos(c.whatsapp || c.telefono);
  const linkWa = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(c.mensajeWhatsapp || `Hola, quería pedir información sobre ${d.nombre}.`)}` : '#contacto';
  const linkTel = tel ? `tel:+${tel}` : '#contacto';
  const inicial = (d.nombre || '?').trim().charAt(0).toUpperCase();

  const icono = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6a4.2 4.2 0 0 0 1.9.1 3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.2-.6-.4M12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6m8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.1 24l6.3-1.6A11.8 11.8 0 0 0 23.8 12a11.7 11.7 0 0 0-3.4-8.4"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
    izq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    der: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    brillo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c.6 6.5 5.5 11.4 12 12-6.5.6-11.4 5.5-12 12-.6-6.5-5.5-11.4-12-12C6.5 11.4 11.4 6.5 12 0z"/></svg>'
  };

  // Acepta fotos (.jpg, .png, .webp) y vídeos (.mp4, .webm): los vídeos van
  // siempre sin sonido y solo se reproducen cuando están a la vista.
  const esVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(String(src || ''));
  const foto = (src, alt, pronto, poster) => !src
    ? `<div class="sin-foto" aria-hidden="true">${esc(inicial)}</div>`
    : esVideo(src)
      ? `<video src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ''} muted loop playsinline preload="${pronto ? 'metadata' : 'none'}" aria-label="${esc(alt || d.nombre)}"></video>`
      : `<img src="${esc(src)}" alt="${esc(alt || d.nombre)}" ${pronto ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const imagenDe = m => m && (esVideo(m.src) ? m.poster : m.src);
  const btnTexto = t => `<span class="btn-texto"><span>${esc(t)}</span><span aria-hidden="true">${esc(t)}</span></span>`;
  const notaTexto = n => String(n).replace('.', ',');

  /* ---------- Horario: abierto / cerrado ahora (hora de España) ---------- */
  const aMin = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
  function ahoraEspana() {
    const partes = new Intl.DateTimeFormat('en-GB', { timeZone: d.zonaHoraria || 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const p = k => partes.find(x => x.type === k)?.value;
    return { dia: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[p('weekday')], min: Number(p('hour')) * 60 + Number(p('minute')) };
  }
  const tramosDe = dia => lista(d.horario).filter(h => lista(h.dias).includes(dia)).flatMap(h => lista(h.tramos));
  function estadoHorario() {
    if (!lista(d.horario).some(h => lista(h.tramos).length)) return null;
    const { dia, min } = ahoraEspana();
    for (const [a, z] of tramosDe(dia)) if (min >= aMin(a) && min < aMin(z)) return { abierto: true, texto: `Abierto ahora, hasta las ${hora(z)}` };
    const nombres = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    for (let i = 0; i < 8; i++) {
      const dd = (dia + i) % 7;
      const aperturas = tramosDe(dd).map(t => t[0]).sort((x, y) => aMin(x) - aMin(y));
      for (const a of aperturas) {
        if (i === 0 && aMin(a) <= min) continue;
        const cuando = i === 0 ? 'hoy' : i === 1 ? 'mañana' : 'el ' + nombres[dd];
        return { abierto: false, texto: `Cerrado ahora. Abre ${cuando} a las ${hora(a)}` };
      }
    }
    return { abierto: false, texto: 'Cerrado ahora' };
  }

  /* ---------- Contenido ---------- */
  const p = d.portada || {};
  const val = d.valoracion;
  const serv = d.servicios || {};
  const sob = d.sobre || {};
  const gal = d.galeria || {};
  const pro = d.proceso || {};
  const res = d.resenas || {};
  const preg = d.preguntas || {};
  const cie = d.cierre || {};
  const fotosGaleria = lista(gal.fotos).map(f => typeof f === 'string' ? { src: f } : f).filter(f => f.src);
  const botonCita = p.boton || 'Pedir cita';

  // Titular: si tiene varias líneas, la última va con la tipografía de acento
  const lineasTitular = String(p.titular || d.nombre).split('\n');
  const titular = lineasTitular.map((l, i) => i === lineasTitular.length - 1 && lineasTitular.length > 1 ? `<span class="acento">${esc(l)}</span>` : esc(l)).join('<br>');
  const cintaItems = lista(d.cinta);
  const servItems = lista(serv.items);
  // Las miniaturas solo se muestran si todos los servicios tienen la suya
  const hayFotosServ = servItems.length > 0 && servItems.every(s => s.foto);

  const filaAcordeon = (titulo, texto) => `
    <li data-aparece>
      <button class="fila" aria-expanded="false">
        <span class="fila-nombre">${esc(titulo)}</span>
        <span class="mas" aria-hidden="true"></span>
      </button>
      <div class="detalle"><div><p>${esc(texto)}</p></div></div>
    </li>`;

  // Riel del recorrido: una parada por sección
  const paradas = [
    ['inicio', 'Inicio'],
    servItems.length && ['servicios', d.menu?.servicios || ultimaLinea(serv.titulo) || 'Servicios'],
    sob.titulo && ['nosotros', d.menu?.nosotros || 'Nosotros'],
    fotosGaleria.length >= 3 && ['resultados', ultimaLinea(gal.titulo) || 'Galería'],
    lista(pro.pasos).length && ['proceso', ultimaLinea(pro.titulo) || 'Proceso'],
    lista(res.items).length && ['opiniones', 'Opiniones'],
    lista(preg.items).length && ['preguntas', 'Preguntas'],
    ['contacto', 'Contacto']
  ].filter(Boolean);

  // Cifras de «Nosotros» en tarjetas. La nota de Google lleva estrellas y la
  // cantidad de opiniones, las iniciales de quienes opinaron (datos reales).
  function tarjetaCifra(x) {
    const esNota = val && Number(String(x.valor).replace(',', '.')) === Number(val.nota);
    const esCantidad = val && digitos(x.valor) === String(val.cantidad);
    const caras = lista(res.items).slice(0, 4).map(r => `<i>${esc(String(r.autor).trim().charAt(0))}</i>`).join('');
    const enlaza = (esNota || esCantidad) && lista(res.items).length;
    const extra = esNota ? `<div class="cifra-estrellas" style="--lleno:${Math.min(100, val.nota * 20)}%" aria-hidden="true"><i></i></div>`
      : esCantidad && caras ? `<div class="cifra-caras" aria-hidden="true">${caras}</div>` : '';
    const etiqueta = enlaza ? 'a href="#opiniones"' : 'div';
    return `<${etiqueta} class="cifra${esNota ? ' destacada' : ''}" data-aparece>${extra}<b>${esc(x.valor)}</b><span>${esc(x.texto)}</span>${enlaza ? `<em>${esNota ? 'Ver opiniones' : 'Léelas aquí'}</em>` : ''}</${enlaza ? 'a' : 'div'}>`;
  }

  // Símbolo del logo (opcional): datos.logo = { src, claro } junto al nombre.
  // `claro` es la variante para fondos oscuros.
  function simbolo() {
    if (!d.logo?.src) return '';
    return `<span class="simbolo" aria-hidden="true"><img src="${esc(d.logo.src)}" alt=""><img class="claro" src="${esc(d.logo.claro || d.logo.src)}" alt=""></span>`;
  }

  const menu = [
    servItems.length && ['#servicios', d.menu?.servicios || 'Servicios'],
    sob.titulo && ['#nosotros', d.menu?.nosotros || 'Nosotros'],
    lista(res.items).length && ['#opiniones', 'Opiniones'],
    ['#contacto', 'Contacto']
  ].filter(Boolean).map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('');

  const html = [];

  if (animar && !sessionStorage.getItem('intro-' + d.nombre)) {
    html.push(`<div class="cargador" aria-hidden="true"><div class="cargador-nombre"><span style="display:inline-block">${esc(d.nombre)}</span></div><div class="cargador-barra"><i></i></div></div>`);
  }

  html.push(`
  <div class="progreso" aria-hidden="true"></div>
  <nav class="recorrido" aria-label="Recorrido">${paradas.map(([id, t]) => `<a href="#${id}" data-parada="${id}"><span>${esc(t)}</span><i></i></a>`).join('')}</nav>
  <header class="cabecera">
    <div class="wrap">
      <div class="cabecera-caja">
        <a class="marca" href="#inicio">${simbolo()}${esc(d.nombre)}</a>
        <nav class="menu" aria-label="Secciones">${menu}</nav>
        <a class="btn" href="${linkWa}" target="_blank" rel="noopener">${btnTexto(botonCita)}</a>
      </div>
    </div>
  </header>
  <main>
  <section class="hero" id="inicio" data-sec="hero">
    <div class="hero-fondo"><div class="img-mov">${foto(p.foto, d.nombre, true, p.poster)}</div><div class="hero-velo"></div></div>
    <div class="wrap hero-contenido">
      ${d.lugar ? `<p class="hero-lugar" data-aparece>${esc(d.lugar)}</p>` : ''}
      <h1 class="hero-titulo">${titular}</h1>
      ${p.subtitulo ? `<p class="hero-sub" data-aparece>${esc(p.subtitulo).replace(/\n/g, '<br class="br-esc"> ')}</p>` : ''}
      <div class="hero-acciones" data-aparece>
        <a class="btn btn-luz btn-grande" href="${linkWa}" target="_blank" rel="noopener" data-magnetico>${icono.wa}${btnTexto(botonCita + ' por WhatsApp')}</a>
      </div>
    </div>
    ${val ? `<div class="hero-sello" data-aparece><b>${notaTexto(val.nota)}</b><div><span class="estrellas" aria-hidden="true">★★★★★</span><small>${esc(val.cantidad)} opiniones en Google</small></div></div>` : ''}
  </section>`);

  if (cintaItems.length) {
    const grupo = [...cintaItems, ...cintaItems].map(x => `<span class="cinta-item">${esc(x)}</span><span class="cinta-sep">${icono.brillo}</span>`).join('');
    html.push(`<section class="cinta" aria-hidden="true" data-sec="cinta"><div class="cinta-pista"><div class="cinta-grupo">${grupo}</div><div class="cinta-grupo">${grupo}</div></div></section>`);
  }

  if (d.manifiesto?.texto) {
    html.push(`
  <section class="manifiesto" data-sec="manifiesto">
    <div class="wrap">
      <p class="manifiesto-texto">${esc(d.manifiesto.texto)}</p>
      ${d.manifiesto.firma ? `<p class="manifiesto-firma" data-aparece>${esc(d.manifiesto.firma)}</p>` : ''}
    </div>
  </section>`);
  }

  if (servItems.length) {
    html.push(`
  <section class="servicios" id="servicios" data-sec="servicios">
    <div class="wrap">
      <div class="panel zona-oscura">
        <div class="serv-cab"><h2 data-lineas>${titulo(serv.titulo || 'Servicios')}</h2>${serv.intro ? `<p class="intro" data-aparece>${frases(serv.intro)}</p>` : ''}</div>
        <div class="serv-cards">
          ${servItems.map(s => `
          <article class="serv-card" data-aparece>
            ${hayFotosServ ? `<div class="serv-thumb">${foto(s.foto, s.nombre, false, s.poster)}</div>` : ''}
            <h3>${esc(s.nombre)}</h3>
            ${s.extra ? `<span class="serv-extra">${esc(s.extra)}</span>` : ''}
            <p>${esc(s.detalle)}</p>
          </article>`).join('')}
        </div>
      </div>
    </div>
  </section>`);
  }

  if (sob.titulo) {
    html.push(`
  <section class="sobre" id="nosotros" data-sec="sobre">
    <div class="wrap">
      <h2 class="sobre-tit" data-lineas>${titulo(sob.titulo)}</h2>
      <div class="sobre-grid">
        <div class="sobre-foto"><div class="sobre-marco" aria-hidden="true"></div><div class="sobre-img">${foto(sob.foto || imagenDe(fotosGaleria[0]), d.nombre, true, sob.poster)}</div></div>
        <div>
          <div class="sobre-texto">${lista(sob.parrafos).map(t => `<p data-aparece>${esc(t)}</p>`).join('')}</div>
          ${lista(sob.cifras).length ? `<div class="cifras">${sob.cifras.map(tarjetaCifra).join('')}</div>` : ''}
        </div>
      </div>
    </div>
  </section>`);
  }

  if (fotosGaleria.length >= 3) {
    html.push(`
  <section class="galeria" id="resultados" data-sec="galeria">
    <div class="galeria-marco">
      <div class="wrap galeria-cab"><h2 data-lineas>${titulo(gal.titulo || 'Galería')}</h2><span class="galeria-cuenta">${fotosGaleria.length} ${fotosGaleria.every(f => esVideo(f.src)) ? 'vídeos' : 'fotos'}</span></div>
      <div class="pista-scroll"><div class="pista">${fotosGaleria.map(f => `<figure${esVideo(f.src) ? ' class="es-video"' : ''}>${foto(f.src, f.alt, true, f.poster)}</figure>`).join('')}</div></div>
    </div>
  </section>`);
  }

  if (lista(pro.pasos).length) {
    html.push(`
  <section class="proceso" id="proceso" data-sec="proceso">
    <div class="wrap">
      <div class="proceso-cab"><h2 data-lineas>${titulo(pro.titulo || 'Cómo trabajamos')}</h2>${pro.intro ? `<p class="intro" data-aparece>${frases(pro.intro)}</p>` : ''}</div>
      <div class="pasos" style="--n:${pro.pasos.length}">
        <div class="pasos-linea" aria-hidden="true"><i></i></div>
        ${pro.pasos.map((x, i) => `<div class="paso"><span class="paso-num">Paso ${i + 1}</span><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></div>`).join('')}
      </div>
    </div>
  </section>`);
  }

  if (lista(res.items).length) {
    const r0 = res.items[0];
    html.push(`
  <section class="resenas" id="opiniones" data-sec="resenas">
    <div class="wrap">
      <div class="resenas-cab">
        <h2 data-lineas>${titulo(res.titulo || 'Lo que dicen de nosotros')}</h2>
        ${val ? `<div class="nota-google esquinas" data-aparece><b>${notaTexto(val.nota)}</b><div><span class="estrellas" aria-hidden="true">★★★★★</span><span>${esc(val.cantidad)} opiniones en Google</span></div></div>` : ''}
      </div>
      <figure class="cita" data-aparece><blockquote>“${esc(r0.texto)}”</blockquote><figcaption>${esc(r0.autor)}</figcaption></figure>
      ${res.items.length > 1 ? `
      <div class="cita-controles" data-aparece>
        <button class="flecha" data-dir="-1" aria-label="Opinión anterior">${icono.izq}</button>
        <div class="cita-barras">${res.items.map((_, i) => `<button aria-label="Ver opinión ${i + 1}"><i></i></button>`).join('')}</div>
        <button class="flecha" data-dir="1" aria-label="Opinión siguiente">${icono.der}</button>
      </div>` : ''}
    </div>
  </section>`);
  }

  if (lista(preg.items).length) {
    html.push(`
  <section class="preguntas" id="preguntas" data-sec="preguntas">
    <div class="wrap preguntas-grid">
      <div class="cab-preguntas"><h2 data-lineas>${titulo(preg.titulo || 'Preguntas frecuentes')}</h2>${preg.intro ? `<p class="intro" data-aparece style="margin-top:24px">${frases(preg.intro)}</p>` : ''}</div>
      <ul class="lista" data-acordeon>${preg.items.map(x => filaAcordeon(x.pregunta, x.respuesta)).join('')}</ul>
    </div>
  </section>`);
  }

  const est = estadoHorario();
  const diaHoy = ahoraEspana().dia;
  const fotoCierre = cie.foto;
  html.push(`
  <section class="contacto" id="contacto" data-sec="contacto">
    <div class="wrap contacto-grid">
      <div>
        <h2 data-lineas>${titulo(d.contactoTitulo || 'Ven a vernos')}</h2>
        ${est ? `<div class="estado${est.abierto ? ' abierto' : ''}" data-aparece><i></i><span>${esc(est.texto)}</span></div>` : '<div style="height:36px"></div>'}
        ${lista(d.horario).length ? `<table class="horario" data-aparece>${d.horario.map(h => `<tr class="${lista(h.dias).includes(diaHoy) ? 'hoy' : ''}"><td>${esc(h.texto)}</td><td>${esc(h.horas)}</td></tr>`).join('')}</table>` : ''}
        <div class="datos-contacto" data-aparece>
          ${c.direccion ? `<a class="enlace" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapa || c.direccion)}" target="_blank" rel="noopener">${icono.pin}<span>${esc(c.direccion)}</span></a>` : ''}
          ${tel ? `<a class="enlace" href="${linkTel}">${icono.tel}<span>${esc(c.telefono)}</span></a>` : ''}
          ${c.email ? `<a class="enlace" href="mailto:${esc(c.email)}">${icono.mail}<span>${esc(c.email)}</span></a>` : ''}
          ${c.instagram ? `<a class="enlace" href="https://instagram.com/${esc(c.instagram.replace('@', ''))}" target="_blank" rel="noopener">${icono.ig}<span><small>Instagram</small>@${esc(c.instagram.replace('@', ''))}</span></a>` : ''}
        </div>
      </div>
      <div class="mapa" data-aparece>${c.direccion ? `<iframe src="https://maps.google.com/maps?q=${encodeURIComponent(c.mapa || c.direccion)}&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Mapa de ${esc(d.nombre)}"></iframe>` : ''}</div>
    </div>
  </section>

  <section class="cierre" data-sec="cierre">
      <div class="panel zona-oscura">
        ${fotoCierre ? `<div class="cierre-fondo"><div class="img-mov">${foto(fotoCierre, '', false, cie.poster)}</div></div>` : ''}
        <h2 data-lineas>${conSaltos(cie.titulo || '¿Hablamos?')}</h2>
        <div class="cierre-acciones" data-aparece>
          <a class="btn btn-luz btn-grande" href="${linkWa}" target="_blank" rel="noopener" data-magnetico>${icono.wa}${btnTexto(cie.boton || botonCita)}</a>
          ${tel ? `<a class="enlace" href="${linkTel}">o llama al ${esc(c.telefono)}</a>` : ''}
        </div>
      </div>
  </section>
  </main>

  <footer class="pie">
    <div class="wrap">
      <div class="pie-grid">
        <div class="pie-marca"><a class="marca" href="#inicio">${simbolo()}${esc(d.nombre)}</a>${d.lugar ? `<p>${esc(d.lugar)}</p>` : ''}</div>
        ${c.direccion ? `<div class="pie-col"><span class="pie-tit">Dónde</span><a class="enlace" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapa || c.direccion)}" target="_blank" rel="noopener">${esc(c.direccion)}</a></div>` : ''}
        ${lista(d.horario).length ? `<div class="pie-col"><span class="pie-tit">Horario</span>${d.horario.map(h => `<span class="fila-h"><span>${esc(h.texto)}</span><span>${esc(h.horas)}</span></span>`).join('')}</div>` : ''}
        <div class="pie-col"><span class="pie-tit">Contacto</span>
          ${wa ? `<a class="enlace" href="${linkWa}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
          ${tel ? `<a class="enlace" href="${linkTel}">${esc(c.telefono)}</a>` : ''}
          ${c.email ? `<a class="enlace" href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}
          ${c.instagram ? `<a class="enlace" href="https://instagram.com/${esc(c.instagram.replace('@', ''))}" target="_blank" rel="noopener">Instagram</a>` : ''}
        </div>
      </div>
      <div class="pie-base">
        <span>© ${new Date().getFullYear()} ${esc(d.nombre)}</span>
        ${d.credito?.texto ? (d.credito.url ? `<a class="enlace" href="${esc(d.credito.url)}" target="_blank" rel="noopener">${esc(d.credito.texto)}</a>` : `<span>${esc(d.credito.texto)}</span>`) : ''}
        <a class="enlace" href="#inicio">Volver arriba</a>
      </div>
    </div>
  </footer>

  ${wa ? `<a class="wa" href="${linkWa}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">${icono.wa}</a>` : ''}`);

  app.innerHTML = html.join('');
  body.classList.add('en-hero');

  document.title = d.seo?.titulo || `${d.nombre} | ${d.rubro}${d.ciudad ? ' en ' + d.ciudad : ''}`;
  document.querySelector('meta[name=description]').content = d.seo?.descripcion || p.subtitulo || '';

  // Si una foto no carga: las de apoyo (panel de servicios, miniaturas) se
  // quitan; las principales se reemplazan por el bloque de color.
  app.querySelectorAll('img[src]').forEach(img => img.addEventListener('error', () => {
    if (img.closest('.serv-thumb')) { quitarMiniaturas(); return; }
    const div = document.createElement('div');
    div.className = 'sin-foto'; div.textContent = inicial;
    img.replaceWith(div);
  }, { once: true }));

  // Si falla una miniatura de servicio se quitan todas, para que las tarjetas queden parejas
  function quitarMiniaturas() { app.querySelectorAll('.serv-thumb').forEach(t => t.remove()); window.ScrollTrigger?.refresh(); }

  // Fotos que faltan: se quitan de la galería (si quedan menos de 3, se oculta)
  // y de los servicios, para no mostrar imágenes rotas.
  const cargaImg = src => esVideo(src)
    ? fetch(src, { method: 'HEAD' }).then(r => r.ok).catch(() => false)
    : new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; });
  const fotosRevisadas = (async () => {
    const figs = [...app.querySelectorAll('.pista figure')];
    const okGal = await Promise.all(figs.map(f => { const m = f.querySelector('img, video'); return m ? cargaImg(m.getAttribute('src')) : false; }));
    figs.forEach((f, i) => { if (!okGal[i]) f.remove(); });
    const galeria = app.querySelector('.galeria');
    if (galeria) {
      const quedan = [...galeria.querySelectorAll('.pista figure')];
      if (quedan.length < 3) { galeria.remove(); app.querySelector('.recorrido a[data-parada="resultados"]')?.remove(); }
      else galeria.querySelector('.galeria-cuenta').textContent = `${quedan.length} ${quedan.every(f => f.querySelector('video')) ? 'vídeos' : 'fotos'}`;
    }
    const thumbs = [...app.querySelectorAll('.serv-thumb')];
    const okThumbs = await Promise.all(thumbs.map(t => { const m = t.querySelector('img, video'); return m ? cargaImg(m.getAttribute('src')) : false; }));
    if (okThumbs.includes(false)) quitarMiniaturas();
  })();

  // Vídeos: se reproducen (sin sonido) solo mientras se ven
  const videos = [...app.querySelectorAll('video')];
  if (videos.length && !reducir && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { const pr = v.play(); if (pr) pr.catch(() => {}); } else v.pause();
    }), { rootMargin: '150px' });
    videos.forEach(v => { v.muted = true; io.observe(v); });
  }

  /* ---------- Interacciones que funcionan con o sin animaciones ---------- */
  app.querySelectorAll('[data-acordeon] .fila').forEach(btn => btn.addEventListener('click', () => {
    const li = btn.closest('li');
    const abierto = li.classList.toggle('abierto');
    btn.setAttribute('aria-expanded', abierto);
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 650);
  }));

  // Botones: el brillo sigue al cursor
  app.querySelectorAll('.btn').forEach(b => b.addEventListener('pointermove', e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    b.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  // Riel del recorrido: marca la sección que ocupa el centro de la pantalla
  const paradasEl = [...app.querySelectorAll('.recorrido a')];
  const seccionesRiel = paradasEl.map(a => document.getElementById(a.dataset.parada));
  function marcarRiel() {
    let actual = 0;
    seccionesRiel.forEach((s, n) => { if (s && s.getBoundingClientRect().top <= innerHeight * .5) actual = n; });
    paradasEl.forEach((a, n) => a.classList.toggle('activo', n === actual));
    // Sobre el bloque oscuro del cierre, los puntos pasan a claro
    const z = app.querySelector('.cierre')?.getBoundingClientRect();
    app.querySelector('.recorrido')?.classList.toggle('claro', !!z && z.top < innerHeight * .45 && z.bottom > innerHeight * .55);
  }

  // El botón de WhatsApp se esconde en el cierre y el pie, para no tapar nada
  const botonWa = app.querySelector('.wa');
  if (botonWa && 'IntersectionObserver' in window) {
    const zonas = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? zonas.add(e.target) : zonas.delete(e.target));
      botonWa.classList.toggle('fuera', zonas.size > 0);
    }, { rootMargin: '0px 0px -20% 0px' });
    app.querySelectorAll('.cierre, .pie').forEach(el => io.observe(el));
  }

  // Favicon: la inicial con la tipografía de titulares (si index.html no trae uno)
  if (!document.querySelector('link[rel~="icon"]')) addEventListener('load', () => {
    const cs = getComputedStyle(root);
    const fuente = `${cs.getPropertyValue('--peso-titulos').trim() || 600} 92px ${cs.getPropertyValue('--f-titulos')}`;
    const dibujar = () => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128;
      const x = cv.getContext('2d');
      x.fillStyle = cs.getPropertyValue('--primario').trim();
      if (x.roundRect) { x.beginPath(); x.roundRect(0, 0, 128, 128, 30); x.fill(); } else x.fillRect(0, 0, 128, 128);
      x.fillStyle = cs.getPropertyValue('--acento').trim();
      x.font = fuente; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      const m = x.measureText(inicial);
      x.fillText(inicial, 64, 64 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      const link = document.createElement('link'); link.rel = 'icon'; link.href = cv.toDataURL('image/png');
      document.head.appendChild(link);
    };
    document.fonts.load(fuente, inicial).then(dibujar, dibujar);
  });

  setInterval(() => {
    const e = estadoHorario(), el = app.querySelector('.estado');
    if (e && el) { el.classList.toggle('abierto', e.abierto); el.querySelector('span').textContent = e.texto; }
  }, 60000);

  iniciarCitas();

  if (!animar) {
    const cab = app.querySelector('.cabecera');
    const hero = app.querySelector('.hero');
    const alScroll = () => {
      cab.classList.toggle('con-fondo', scrollY > 40);
      body.classList.toggle('en-hero', hero.getBoundingClientRect().bottom > 90);
      marcarRiel();
    };
    addEventListener('scroll', alScroll, { passive: true }); alScroll();
    root.style.scrollBehavior = reducir ? 'auto' : 'smooth';
    return;
  }

  // Animaciones: esperar a las fuentes y a revisar las fotos (máx. 3,5 s) para medir bien
  const desactivar = () => {
    root.classList.remove('anim'); root.classList.add('sin-anim');
    app.querySelectorAll('.cargador').forEach(el => el.remove());
    app.querySelectorAll('[data-lineas], .hero-titulo').forEach(el => { el.style.visibility = 'visible'; });
    addEventListener('scroll', marcarRiel, { passive: true }); marcarRiel();
    window.__lenis?.start();
  };
  const vigia = setTimeout(() => { if (app.querySelector('.cargador')) desactivar(); }, 8000);
  Promise.race([Promise.all([document.fonts.ready, fotosRevisadas]), new Promise(r => setTimeout(r, 3500))]).then(() => {
    try { animaciones(); }
    catch (err) { console.error(err); clearTimeout(vigia); desactivar(); }
  });
  addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());

  /* ======================================================================== */
  function iniciarCitas() {
    const items = lista(res.items);
    const cita = app.querySelector('.cita');
    if (!cita || items.length < 2) return;
    const bq = cita.querySelector('blockquote'), cap = cita.querySelector('figcaption');
    const barras = [...app.querySelectorAll('.cita-barras i')];
    const g = animar ? window.gsap : null;
    const DUR = 7;
    let i = 0, tween = null;

    function marcarBarras() {
      barras.forEach((b, n) => { b.style.transform = `scaleX(${n < i ? 1 : 0})`; });
      tween?.kill();
      if (g) tween = g.fromTo(barras[i], { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none', onComplete: () => ir(i + 1) });
      else barras[i].style.transform = 'scaleX(1)';
    }
    function ir(n) {
      const sig = (n + items.length) % items.length;
      const pintar = () => { bq.textContent = `“${items[sig].texto}”`; cap.textContent = items[sig].autor; };
      i = sig;
      if (g) {
        g.timeline()
          .to([bq, cap], { opacity: 0, y: -12, filter: 'blur(8px)', duration: .4, ease: 'power2.in', stagger: .04 })
          .add(pintar)
          .fromTo([bq, cap], { opacity: 0, y: 16, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'expo.out', stagger: .08 });
      } else pintar();
      marcarBarras();
    }
    app.querySelectorAll('.cita-barras button').forEach((b, n) => b.addEventListener('click', () => ir(n)));
    app.querySelectorAll('.flecha').forEach(b => b.addEventListener('click', () => ir(i + Number(b.dataset.dir))));
    const zona = cita.closest('.wrap');
    zona.addEventListener('mouseenter', () => tween?.pause());
    zona.addEventListener('mouseleave', () => tween?.resume());
    marcarBarras();
  }

  /* ======================================================================== */
  function animaciones() {
    const gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    const haySplit = !!window.SplitText;
    if (haySplit) gsap.registerPlugin(window.SplitText);
    const puntero = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const radio = () => parseFloat(getComputedStyle(root).getPropertyValue('--radio')) || 0;

    // Scroll suave
    let lenis = null;
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: .085, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ST.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    app.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const destino = id.length > 1 && document.querySelector(id);
      if (!destino) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(destino, { duration: 1.6, offset: id === '#inicio' ? -999 : 0 });
      else destino.scrollIntoView({ behavior: 'smooth' });
    }));

    // Títulos: las líneas suben desde una máscara
    // La línea caligráfica (.pre) llega desenfocada y se asienta un instante antes
    const lineas = (el, extra = {}) => {
      const pre = el.querySelector('.pre');
      const cuerpo = el.querySelector('.tit') || el;
      gsap.set(el, { visibility: 'visible' });
      const tl = gsap.timeline();
      if (pre) tl.from(pre, { opacity: 0, x: -18, filter: 'blur(8px)', duration: 1.4, ease: 'expo.out', clearProps: 'filter,transform' }, 0);
      if (!haySplit) return tl.from(cuerpo, { opacity: 0, y: 30, duration: 1, ease: 'expo.out', ...extra }, pre ? .12 : 0);
      const split = window.SplitText.create(cuerpo, { type: 'lines', mask: 'lines' });
      return tl.from(split.lines, { yPercent: 115, duration: 1.25, ease: 'expo.out', stagger: .1, ...extra, onComplete: () => split.revert() }, pre ? .12 : 0);
    };
    // Enfoque: de desenfocado a nítido al entrar, sin recortes ni expansiones
    const enfoque = (el, trigger) => gsap.fromTo(el, { filter: 'blur(18px)', opacity: .35, scale: 1.06 }, {
      filter: 'blur(0px)', opacity: 1, scale: 1, ease: 'none',
      scrollTrigger: { trigger: trigger || el, start: 'top 95%', end: 'top 35%', scrub: .6 }
    });
    // Portada: cada palabra pasa de desenfocada a nítida
    const palabras = (el, extra = {}) => {
      gsap.set(el, { visibility: 'visible' });
      if (!haySplit) return gsap.from(el, { opacity: 0, filter: 'blur(14px)', duration: 1.6, ease: 'expo.out' });
      const split = window.SplitText.create(el, { type: 'words' });
      return gsap.from(split.words, { opacity: 0, filter: 'blur(16px)', yPercent: 30, duration: 1.6, ease: 'expo.out', stagger: .09, ...extra });
    };
    const mostrar = (els, extra = {}) => gsap.to(els, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out', stagger: .09, ...extra,
      onComplete: () => Array.from(els.length != null ? els : [els]).forEach(el => { el.classList.add('visto'); gsap.set(el, { clearProps: 'opacity,transform,filter' }); })
    });

    // Cabecera y barra de progreso
    const cab = app.querySelector('.cabecera');
    const heroEl = app.querySelector('.hero');
    const resenasEl = app.querySelector('.resenas');
    // Se calcula por posición en cada scroll (también tras saltos del menú)
    const marcarHero = () => {
      body.classList.toggle('en-hero', heroEl.getBoundingClientRect().bottom > 90);
      if (resenasEl) { const r = resenasEl.getBoundingClientRect(); body.classList.toggle('oscuro', r.top < innerHeight * .55 && r.bottom > innerHeight * .45); }
    };
    ST.create({
      start: 0, end: 'max',
      onRefresh() { marcarHero(); marcarRiel(); },
      onUpdate(self) {
        marcarHero(); marcarRiel();
        const y = self.scroll();
        cab.classList.toggle('con-fondo', y > innerHeight * .6);
        cab.classList.toggle('oculta', self.direction === 1 && y > innerHeight * 1.1);
      }
    });
    gsap.to('.progreso', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

    // Botones magnéticos
    if (puntero) app.querySelectorAll('[data-magnetico]').forEach(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: .9, ease: 'elastic.out(1, .45)' });
      const yTo = gsap.quickTo(el, 'y', { duration: .9, ease: 'elastic.out(1, .45)' });
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * .3);
        yTo((e.clientY - (r.top + r.height / 2)) * .3);
      });
      el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });

    // Efectos de cada sección, creados en el orden de la página
    const especiales = {
      hero(sec) {
        const fondo = sec.querySelector('.hero-fondo');
        const media = fondo.querySelector('img, video, .sin-foto');
        const contenido = sec.querySelector('.hero-contenido');

        // Entrada: la foto sale de la penumbra y el titular se enfoca palabra a palabra
        const entrada = () => {
          const tl = gsap.timeline();
          if (media) tl.fromTo(media, { scale: 1.16, filter: 'blur(18px) brightness(.45)' }, { scale: 1, filter: 'blur(0px) brightness(1)', duration: 2.6, ease: 'expo.out', clearProps: 'filter' }, 0);
          tl.add(palabras(sec.querySelector('.hero-titulo')), .25);
          tl.add(mostrar(sec.querySelectorAll('[data-aparece]'), { stagger: .12 }), .75);
          return tl;
        };

        const carg = app.querySelector('.cargador');
        if (carg) {
          lenis?.stop();
          sessionStorage.setItem('intro-' + d.nombre, '1');
          gsap.timeline({ onComplete: () => { carg.remove(); lenis?.start(); clearTimeout(vigia); } })
            .from('.cargador-nombre span', { opacity: 0, filter: 'blur(12px)', duration: 1, ease: 'expo.out' })
            .to('.cargador-barra i', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, .1)
            .to('.cargador-nombre span', { opacity: 0, filter: 'blur(10px)', duration: .5, ease: 'power2.in' }, '+=.05')
            .to(carg, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=.2')
            .add(entrada(), '-=.6');
        } else { clearTimeout(vigia); entrada(); }

        // Salida: la foto baja más lenta (paralaje) y el texto se desenfoca
        const salida = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
        salida
          .fromTo(fondo.querySelector('.img-mov'), { yPercent: 0 }, { yPercent: 14, ease: 'none' }, 0)
          .to(contenido, { yPercent: -14, opacity: 0, filter: 'blur(12px)', ease: 'none' }, 0);

        if (botonWa) ST.create({ trigger: sec, start: 'bottom 75%', onEnter: () => botonWa.classList.add('visible'), onLeaveBack: () => botonWa.classList.remove('visible') });
      },

      cinta(sec) {
        const loop = gsap.to(sec.querySelector('.cinta-pista'), { xPercent: -50, ease: 'none', duration: 42, repeat: -1 });
        ST.create({
          trigger: sec, start: 'top bottom', end: 'bottom top',
          onUpdate(self) {
            const extra = gsap.utils.clamp(0, 5, Math.abs(self.getVelocity()) / 350);
            gsap.to(loop, { timeScale: 1 + extra, duration: .15, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1.4, ease: 'power2.out' }) });
          }
        });
      },

      manifiesto(sec) {
        const texto = sec.querySelector('.manifiesto-texto');
        if (!haySplit) return;
        const split = window.SplitText.create(texto, { type: 'words' });
        gsap.fromTo(split.words, { opacity: .12, filter: 'blur(6px)' }, {
          opacity: 1, filter: 'blur(0px)', stagger: .1, ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: '+=95%', pin: true, scrub: .6 }
        });
      },

      servicios(sec) {
        // Las miniaturas se enfocan una tras otra al entrar
        const thumbs = sec.querySelectorAll('.serv-thumb > *');
        if (thumbs.length) gsap.from(thumbs, { filter: 'blur(14px)', scale: 1.08, duration: 1.6, ease: 'expo.out', stagger: .12, clearProps: 'filter,transform', scrollTrigger: { trigger: sec.querySelector('.serv-cards'), start: 'top 80%' } });
      },

      sobre(sec) {
        const caja = sec.querySelector('.sobre-img');
        // La foto se enfoca sola en cuanto asoma, sin depender de cuánto se baje
        const media = caja.querySelector('img, video, .sin-foto');
        gsap.fromTo(media, { filter: 'blur(14px)', opacity: .4 }, { filter: 'blur(0px)', opacity: 1, duration: 1, ease: 'power2.out', clearProps: 'filter,opacity', scrollTrigger: { trigger: caja, start: 'top 85%', once: true } });
        // La foto no tiene alto fijo: al cargar hay que volver a medir la página
        if (media.tagName === 'IMG' && !media.complete) media.addEventListener('load', () => ST.refresh(), { once: true });
        // El marco dorado sube un poco más lento que la foto
        gsap.fromTo(sec.querySelector('.sobre-marco'), { y: 50, opacity: 0 }, { y: -10, opacity: 1, ease: 'none', scrollTrigger: { trigger: caja, start: 'top 95%', end: 'bottom 40%', scrub: .6 } });
        // Cifras que cuentan
        sec.querySelectorAll('.cifra b').forEach(b => {
          const m = b.textContent.trim().match(/^(\D*)([\d.,]+)(.*)$/);
          if (!m) return;
          const [, pre, num, suf] = m;
          const miles = /^\d{1,3}(\.\d{3})+$/.test(num);
          const decimales = miles ? 0 : (num.split(/[.,]/)[1] || '').length;
          const valor = miles ? parseInt(num.replace(/\./g, ''), 10) : parseFloat(num.replace(',', '.'));
          const sep = num.includes(',') ? ',' : '.';
          const fmt = v => pre + (miles ? Math.round(v).toLocaleString('es-ES') : v.toFixed(decimales).replace('.', sep)) + suf;
          const o = { v: 0 };
          b.textContent = fmt(0);
          ST.create({ trigger: b, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: valor, duration: 2, ease: 'expo.out', delay: .2, onUpdate: () => { b.textContent = fmt(o.v); } }) });
        });
      },

      // Galería en arco: las piezas giran sobre un círculo grande al bajar
      galeria(sec) {
        const mm = gsap.matchMedia();
        mm.add('(min-width: 901px)', () => {
          const pista = sec.querySelector('.pista');
          const figs = [...pista.children];
          const n = figs.length;
          if (n < 3) return;
          const cuenta = sec.querySelector('.galeria-cuenta');
          const textoCuenta = cuenta.textContent;
          const soloVideos = figs.every(f => f.classList.contains('es-video'));
          sec.classList.add('arco');
          figs.forEach((f, i) => f.style.setProperty('--i', i));
          const medir = () => {
            const prop = soloVideos ? 15 / 9 : 5 / 4;
            const libre = innerHeight - 380;
            const ancho = Math.max(209, Math.min(374, innerWidth * .209, libre / prop * 1.1));
            const alto = ancho * prop;
            const R = Math.max(innerWidth * 1.5, 1700);
            const paso = (ancho + 40) / R * 180 / Math.PI;
            pista.style.setProperty('--ancho', ancho + 'px');
            pista.style.setProperty('--radio-arco', R + 'px');
            pista.style.setProperty('--paso', paso + 'deg');
            pista.style.setProperty('--alto-visible', (alto + innerHeight * .1) + 'px');
            return paso;
          };
          medir();
          // Cada pieza se detiene un instante cuando queda derecha
          const PAUSA = .55;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sec, start: 'top top', end: () => '+=' + (n - 1) * innerHeight * .75, pin: true, scrub: .5, invalidateOnRefresh: true
            },
            onUpdate: () => {
              const giro = parseFloat(pista.style.getPropertyValue('--giro')) || 0;
              cuenta.textContent = `${Math.min(n, Math.round(-giro / medir()) + 1)} / ${n}`;
            }
          });
          tl.set({}, {}, PAUSA * .5);
          for (let i = 1; i < n; i++) {
            tl.fromTo(pista, { '--giro': () => -(i - 1) * medir() + 'deg' }, { '--giro': () => -i * medir() + 'deg', duration: 1, ease: 'power2.inOut', immediateRender: i === 1 });
            tl.to({}, { duration: i === n - 1 ? PAUSA * .5 : PAUSA });
          }
          cuenta.textContent = `1 / ${n}`;
          return () => {
            sec.classList.remove('arco');
            figs.forEach(f => f.style.removeProperty('--i'));
            ['--ancho', '--radio-arco', '--paso', '--alto-visible', '--giro'].forEach(v => pista.style.removeProperty(v));
            cuenta.textContent = textoCuenta;
          };
        });
      },

      proceso(sec) {
        // La línea avanza con el scroll y cada paso se ilumina cuando llega a él
        const pasos = sec.querySelector('.pasos');
        const items = [...sec.querySelectorAll('.paso')];
        const n = items.length;
        const o = { v: 0 };
        gsap.to(o, {
          v: 1, ease: 'none',
          scrollTrigger: { trigger: pasos, start: 'top 78%', end: 'bottom 55%', scrub: .5 },
          onUpdate: () => {
            pasos.style.setProperty('--avance', o.v);
            items.forEach((p, i) => p.classList.toggle('activo', o.v >= i / n - .001 && o.v > 0.02));
          }
        });
      },

      cierre(sec) {
        const mov = sec.querySelector('.cierre-fondo .img-mov');
        if (mov) gsap.fromTo(mov, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    };

    app.querySelectorAll('main > section').forEach(sec => {
      const tipo = sec.dataset.sec;
      especiales[tipo]?.(sec);
      if (tipo === 'hero') return;
      sec.querySelectorAll('[data-lineas]').forEach(el => ST.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => lineas(el) }));
      const aparecen = [...sec.querySelectorAll('[data-aparece]')];
      if (aparecen.length) ST.batch(aparecen, { start: 'top 90%', once: true, onEnter: els => mostrar(els) });
    });

    ST.refresh();
  }
})();
