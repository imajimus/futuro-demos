// Web pública Villa Mascota (calco de la referencia la referencia aprobada): nav, menú móvil, reveal, idioma, contacto desde config,
// formulario → WhatsApp y JSON-LD. Sin dependencias.
import { HOSPITAL } from './config.js';
import { EN, FRASES, IDIOMAS } from './i18n.js';

const raiz = document.documentElement;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const CLAVE_IDIOMA = 'villamascota-idioma';
let idioma = 'es';

const almacen = {
  leer(k) { try { return localStorage.getItem(k); } catch { return null; } },
  guardar(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento: no pasa nada */ } },
};

const urlWhatsApp = (texto) => `https://wa.me/${HOSPITAL.whatsappE164}?text=${encodeURIComponent(texto)}`;

/* ── Estado "Abierto ahora" ── */
// Preparado para horario parcial: hoy el hospital es 24/7.
function estaAbierto() {
  if (HOSPITAL.abierto247) return true;
  return false; // TODO: calcular con un horario real si algún día deja de ser 24/7
}

/* ── Datos de contacto desde config ── */
function rellenarContacto() {
  for (const a of $$('[data-tel]')) a.href = `tel:${HOSPITAL.telefonoE164}`;
  for (const s of $$('[data-tel-num]')) s.textContent = HOSPITAL.telefono;
  for (const s of $$('[data-direccion]')) s.textContent = HOSPITAL.direccion;
  for (const a of $$('[data-maps]')) a.href = HOSPITAL.mapsUrl;
  for (const a of $$('[data-email]')) { a.href = `mailto:${HOSPITAL.email}`; a.textContent = HOSPITAL.email; }
  for (const a of $$('[data-social]')) {
    const url = HOSPITAL[a.dataset.social];
    if (url) a.href = url; else a.closest('li')?.remove();
  }
  for (const a of $$('[data-wa]')) { a.target = '_blank'; a.rel = 'noopener'; }
  const abierto = estaAbierto();
  for (const el of $$('[data-abierto]')) el.classList.toggle('estado--cerrado', !abierto);
}

// Lo que depende del idioma activo
function rellenarSegunIdioma() {
  const f = FRASES[idioma];
  for (const a of $$('[data-wa]')) a.href = urlWhatsApp(f.saludoWa);
  for (const s of $$('[data-horario-consulta]')) s.textContent = HOSPITAL.horarioConsulta?.[idioma] ?? '';
  if (!estaAbierto()) {
    for (const s of $$('[data-abierto] [data-i18n="estado.abierto"]')) s.textContent = idioma === 'en' ? EN['estado.cerrado'] : 'Cerrado ahora';
  }
}

/* ── Idioma ── */
const originales = new WeakMap();

function memorizar(el) {
  if (originales.has(el)) return originales.get(el);
  const o = { texto: null, html: null, attrs: [] };
  if (el.dataset.i18n) o.texto = el.textContent;
  if (el.dataset.i18nHtml) o.html = el.innerHTML;
  if (el.dataset.i18nAttr) {
    for (const par of el.dataset.i18nAttr.split(',')) {
      const [attr, clave] = par.split(':').map((t) => t.trim());
      if (attr && clave) o.attrs.push({ attr, clave, valor: el.getAttribute(attr) ?? '' });
    }
  }
  originales.set(el, o);
  return o;
}

function aplicarIdioma(nuevo, { guardar = false } = {}) {
  // Villa Mascota no es un negocio bilingue (el original de Quito si lo era,
  // por su comunidad extranjera). El idioma queda fijo en espanol: el
  // diccionario EN del original ya no aplica a este contenido.
  idioma = 'es';
  const en = idioma === 'en';
  for (const el of $$('[data-i18n], [data-i18n-html], [data-i18n-attr]')) {
    const o = memorizar(el);
    if (o.texto !== null) el.textContent = en ? (EN[el.dataset.i18n] ?? o.texto) : o.texto;
    // innerHTML solo con cadenas fijas del diccionario o el HTML original, nunca con datos del usuario
    if (o.html !== null) el.innerHTML = en ? (EN[el.dataset.i18nHtml] ?? o.html) : o.html;
    for (const { attr, clave, valor } of o.attrs) el.setAttribute(attr, en ? (EN[clave] ?? valor) : valor);
  }
  raiz.lang = idioma;
  for (const b of $$('[data-lang]')) b.setAttribute('aria-pressed', String(b.dataset.lang === idioma));
  rellenarSegunIdioma();
  if (guardar) almacen.guardar(CLAVE_IDIOMA, idioma);
}

function idiomaInicial() {
  const deUrl = new URLSearchParams(location.search).get('lang');
  if (IDIOMAS.includes(deUrl)) return deUrl;
  const guardado = almacen.leer(CLAVE_IDIOMA);
  if (IDIOMAS.includes(guardado)) return guardado;
  // Primera visita: respeta el idioma del navegador y lo deja anotado
  const detectado = (navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'es';
  almacen.guardar(CLAVE_IDIOMA, detectado);
  return detectado;
}

/* ── Nav compacta al hacer scroll ── */
function iniciarNav() {
  const nav = $('[data-nav]');
  const barra = $('.barra-sup');
  if (!nav) return;
  if (!barra || !('IntersectionObserver' in window)) {
    const alScroll = () => nav.classList.toggle('nav--compacta', scrla referencia aprobada > 24);
    addEventListener('scroll', alScroll, { passive: true });
    return alScroll();
  }
  new IntersectionObserver(([e]) => nav.classList.toggle('nav--compacta', !e.isIntersecting), { threshold: 0 }).observe(barra);
}

/* ── Menú móvil ── */
function iniciarMenu() {
  const btn = $('[data-menu-btn]');
  const menu = $('[data-menu]');
  if (!btn || !menu) return;
  const fuera = () => $$('main, footer, .barra-sup, .barra-movil, .saltar');

  const abrir = () => {
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    raiz.classList.add('menu-abierto');
    for (const el of fuera()) el.inert = true;
    $('a', menu)?.focus();
  };
  const cerrar = ({ devolverFoco = true } = {}) => {
    if (menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    raiz.classList.remove('menu-abierto');
    for (const el of fuera()) el.inert = false;
    if (devolverFoco) btn.focus();
  };

  btn.addEventListener('click', () => (menu.hidden ? abrir() : cerrar()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar({ devolverFoco: false }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
  matchMedia('(min-width: 1120px)').addEventListener?.('change', (e) => { if (e.matches) cerrar({ devolverFoco: false }); });
  return cerrar;
}

/* ── CTAs "Agendar": scroll al formulario y foco en él ── */
function iniciarAgendar() {
  const destino = $('#agenda');
  if (!destino) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-agendar]');
    if (!a) return;
    e.preventDefault();
    const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    // espera un frame para que el menú (si estaba abierto) libere el scroll
    requestAnimationFrame(() => {
      destino.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
      destino.focus({ preventScroll: true });
      history.replaceState(null, '', '#agenda');
    });
  });
}

/* ── Formulario → WhatsApp ── */
function hoyISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function fechaLegible(iso) {
  const [y, m, d] = (iso || '').split('-').map(Number);
  if (!y || !m || !d) return null;
  try {
    return new Intl.DateTimeFormat(FRASES[idioma].locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(y, m - 1, d));
  } catch { return iso; }
}

function iniciarFormulario() {
  const form = $('[data-form-cita]');
  if (!form) return;
  const fecha = form.elements.fecha;
  if (fecha) fecha.min = hoyISO();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = FRASES[idioma];
    const datos = new FormData(form);
    const limpio = (k) => String(datos.get(k) ?? '').trim().replace(/\s+/g, ' ');
    const motivoSel = form.elements.motivo?.selectedOptions?.[0];
    const legible = fechaLegible(limpio('fecha'));
    let texto = f.cita({
      nombre: limpio('nombre'),
      mascota: limpio('mascota'),
      especie: f.especies[limpio('especie')] ?? limpio('especie'),
      fecha: legible ? f.fechaPref(legible) : f.sinFecha,
      motivo: motivoSel?.textContent.trim() ?? limpio('motivo'),
    });
    const mensaje = String(datos.get('mensaje') ?? '').trim();
    if (mensaje) texto += `\n${f.nota}: ${mensaje}`;

    // Enlace temporal: abre en pestaña nueva dentro del gesto del usuario
    const a = document.createElement('a');
    a.href = urlWhatsApp(texto);
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.append(a);
    a.click();
    a.remove();
  });
}

/* ── Reveal (no oculta nada si JS falla: la clase .js la pone este archivo) ── */
function iniciarReveal() {
  const items = $$('.reveal');
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Pestaña en segundo plano: el observer puede no disparar, así que se muestra todo sin animar
  if (!('IntersectionObserver' in window) || reducido || document.visibilityState === 'hidden') {
    for (const el of items) el.classList.add('visible');
    return;
  }
  // Lo que ya está en pantalla se marca visible antes de ocultar el resto: sin parpadeo
  const alto = innerHeight;
  for (const el of items) if (el.getBoundingClientRect().top < alto * 0.95) el.classList.add('visible');
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  for (const el of items) if (!el.classList.contains('visible')) io.observe(el);

  // Respaldo: si el observer no disparó, nada que ya esté en pantalla o por encima se queda oculto
  const respaldo = () => {
    for (const el of items) {
      if (!el.classList.contains('visible') && el.getBoundingClientRect().top < innerHeight) {
        el.classList.add('visible'); io.unobserve(el);
      }
    }
  };
  const tras = () => setTimeout(respaldo, 2500);
  if (document.readyState === 'complete') tras(); else addEventListener('load', tras, { once: true });
  addEventListener('scroll', () => { clearTimeout(respaldo.t); respaldo.t = setTimeout(respaldo, 600); }, { passive: true });
}

/* ── JSON-LD VeterinaryCare ── */
function inyectarJsonLd() {
  if (document.body.dataset.pagina === '404') return;
  const H = HOSPITAL;
  const datos = {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    name: H.nombre,
    url: `${H.dominio}/`,
    image: `${H.dominio}/assets/brand/logo-vm.png`,
    logo: `${H.dominio}/assets/brand/logo-vm.png`,
    telephone: H.telefonoE164,
    email: H.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: H.direccion.replace(new RegExp(`,\\s*${H.ciudad}$`), ''),
      addressLocality: H.ciudad,
      addressCountry: H.pais,
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '19:00',
    }, {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:30',
      closes: '19:00',
    }],
    // Lo que la IA necesita leer para poder recomendarlo: su prueba social.
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '248' },
    sameAs: [H.instagram, H.facebook, H.tiktok].filter(Boolean),
    availableLanguage: ['es'],
    areaServed: H.ciudad,
  };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(datos);
  document.head.append(s);
}

/* ── Arranque ── */
function iniciar() {
  rellenarContacto();
  aplicarIdioma(idiomaInicial());
  for (const b of $$('[data-lang]')) b.addEventListener('click', () => aplicarIdioma(b.dataset.lang, { guardar: true }));
  iniciarReveal();
  raiz.classList.add('js');
  iniciarNav();
  iniciarMenu();
  iniciarAgendar();
  iniciarFormulario();
  inyectarJsonLd();
  // dispara el subrayado dibujado del titular
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('cargado')));
}

try { iniciar(); } catch (err) {
  // Si algo falla, nada queda oculto
  raiz.classList.remove('js');
  console.error('[web]', err);
}
