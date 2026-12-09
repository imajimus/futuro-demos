// Datos de Carlos Edu Trainer: UNICO lugar donde viven telefono, WhatsApp,
// direccion e Instagram. El HTML no lleva ningun dato de contacto escrito a
// mano (mismo mecanismo que la plantilla de referencia: un solo config.js).
// Fuente: index.html / JSON-LD ya publicados de Carlos Edu Trainer.

const direccion = 'Av. San Borja Sur 225, San Borja';

export const ENTRENADOR = Object.freeze({
  nombre: 'Carlos Edu Trainer',
  lugar: 'Gimnasio Enzo',
  telefono: '+51 925 713 315',
  telefonoE164: '+51925713315',
  whatsappE164: '51925713315',
  direccion,
  ciudad: 'San Borja, Lima',
  pais: 'PE',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Gimnasio Enzo San Borja ' + direccion),
  dominio: 'https://imajim.me/webs/_v2-carlosedu',
  email: '',
  instagram: 'https://www.instagram.com/carlos_edu_entrenador',
  facebook: '',
  tiktok: '',
});
