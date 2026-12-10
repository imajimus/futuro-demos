// Web de muestra Carlos Edu Trainer v2 (calco estructural de una plantilla de
// referencia aprobada): nav, menú móvil, reveal, contacto desde config,
// formulario → WhatsApp. Sin dependencias. Sin idioma (negocio no bilingüe,
// igual que la plantilla original).
import { ENTRENADOR } from './config.js';

const raiz = document.documentElement;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const urlWhatsApp = (texto) => `https://wa.me/${ENTRENADOR.whatsappE164}?text=${encodeURIComponent(texto)}`;

/* ── Datos de contacto desde config ── */
function rellenarContacto() {
  for (const a of $$('[data-tel]')) a.href = `tel:${ENTRENADOR.telefonoE164}`;
  for (const s of $$('[data-tel-num]')) s.textContent = ENTRENADOR.telefono;
  for (const s of $$('[data-direccion]')) s.textContent = ENTRENADOR.direccion;
  for (const a of $$('[data-maps]')) a.href = ENTRENADOR.mapsUrl;
  for (const a of $$('[data-email]')) {
    if (!ENTRENADOR.email) { a.closest('li')?.remove(); continue; }
    a.href = `mailto:${ENTRENADOR.email}`; a.textContent = ENTRENADOR.email;
  }
  for (const a of $$('[data-social]')) {
    const url = ENTRENADOR[a.dataset.social];
    if (url) a.href = url; else a.closest('li')?.remove();
  }
  for (const a of $$('[data-wa]')) {
    a.target = '_blank'; a.rel = 'noopener';
    a.href = urlWhatsApp('Hola Carlos, quiero agendar mi primera sesión');
  }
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
    requestAnimationFrame(() => {
      destino.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
      destino.focus({ preventScroll: true });
      history.replaceState(null, '', '#agenda');
    });
  });
}

/* ── Formulario → WhatsApp ── */
function iniciarFormulario() {
  const form = $('[data-form-cita]');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const datos = new FormData(form);
    const limpio = (k) => String(datos.get(k) ?? '').trim().replace(/\s+/g, ' ');
    const nivelSel = form.elements.nivel?.selectedOptions?.[0];

    let texto = `Hola Carlos, soy ${limpio('nombre')}.`;
    const nivel = nivelSel?.textContent.trim();
    if (nivel) texto += ` Mi nivel: ${nivel}.`;
    const objetivo = limpio('objetivo');
    if (objetivo) texto += ` Mi objetivo: ${objetivo}.`;
    texto += ' Quiero agendar mi primera sesión en Gimnasio Enzo.';
    const mensaje = String(datos.get('mensaje') ?? '').trim();
    if (mensaje) texto += `\nMensaje: ${mensaje}`;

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
  if (!('IntersectionObserver' in window) || reducido || document.visibilityState === 'hidden') {
    for (const el of items) el.classList.add('visible');
    return;
  }
  const alto = innerHeight;
  for (const el of items) if (el.getBoundingClientRect().top < alto * 0.95) el.classList.add('visible');
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  for (const el of items) if (!el.classList.contains('visible')) io.observe(el);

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

/* ── Arranque ── */
function iniciar() {
  rellenarContacto();
  iniciarReveal();
  raiz.classList.add('js');
  iniciarNav();
  iniciarMenu();
  iniciarAgendar();
  iniciarFormulario();
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.add('cargado')));
}

try { iniciar(); } catch (err) {
  raiz.classList.remove('js');
  console.error('[carlosedu]', err);
}
