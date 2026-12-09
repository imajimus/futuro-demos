// Datos de la veterinaria: UNICO lugar donde viven telefono, WhatsApp,
// direccion, horarios y redes. El HTML no lleva ningun dato escrito a mano.
// Fuente: ficha de Google (dossier 3-dic-2026) + Facebook e Instagram oficiales.

const direccion = 'Calle Jorge Muelle 121, Urb. Torres de Limatambo, San Borja';

export const HOSPITAL = Object.freeze({
  nombre: 'Villa Mascota Veterinaria',
  telefono: '+51 999 444 685',
  telefonoE164: '+51999444685',
  whatsappE164: '51999444685',
  direccion,
  ciudad: 'San Borja, Lima',
  pais: 'PE',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Villa Mascota Veterinaria, ' + direccion),
  horarioUrgencias: 'Lunes a domingo, 8 a.m. a 7 p.m.',
  abierto247: false,
  horarioConsulta: Object.freeze({
    es: 'Lunes a domingo, de 8 a.m. a 7 p.m.',
    en: 'Monday to Sunday, 8 a.m. to 7 p.m.',
  }),
  dominio: 'https://imajim.me/webs/_v2-villamascota',
  email: '',
  instagram: 'https://instagram.com/villamascotaveterinaria',
  facebook: 'https://facebook.com/villamascotaveterinaria',
  tiktok: '',
});
