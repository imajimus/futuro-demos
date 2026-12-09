// Datos del negocio: UNICO lugar donde viven telefono, WhatsApp,
// direccion, horarios y redes. El HTML no lleva ningun dato escrito a mano.
// (Export sigue llamandose HOSPITAL porque main.js lo importa por ese nombre
// exacto — es la "Plantilla Segura", heredada de Villa Mascota; renombrarlo
// obligaria a tocar main.js sin ganar nada.)
// Fuente: schema.org ya verificado en mercedes/index.html (sesion 8-dic-2026)
// + facebook.com/pasteleriamercedespuno.
// ⚠️ PENDIENTE: telefonoE164/whatsappE164 usan el FIJO de Puno (+51 51 354904).
// Un fijo no recibe WhatsApp — hace falta el celular real de Mercedes para
// que el botón de WhatsApp funcione. Hoy "Llamar ahora" sí funciona.

const direccion = 'Jr. Arequipa 144, Puno';

export const HOSPITAL = Object.freeze({
  nombre: 'Mercedes Pastelería Café',
  telefono: '+51 51 354904',
  telefonoE164: '+5151354904',
  whatsappE164: '5151354904', // ⚠️ fijo, no WhatsApp real — reemplazar cuando Mercedes dé su celular
  direccion,
  ciudad: 'Puno',
  pais: 'PE',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Mercedes Pastelería Café, ' + direccion),
  horarioUrgencias: 'Lunes a sábado, 7 a.m. a 8:30 p.m.',
  abierto247: false,
  horarioConsulta: Object.freeze({
    es: 'Lunes a sábado, de 7 a.m. a 8:30 p.m.',
    en: 'Monday to Saturday, 7 a.m. to 8:30 p.m.',
  }),
  dominio: 'https://imajimus.github.io/futuro-demos/mercedes-v2-segura',
  email: '',
  instagram: '',
  facebook: 'https://www.facebook.com/pasteleriamercedespuno',
  tiktok: '',
});
