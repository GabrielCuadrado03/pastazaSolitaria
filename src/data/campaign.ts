export interface BankDetails {
  institution: string;
  accountType: string;
  holder: string;
  number: string;
}

export interface FamilyCase {
  id: string;
  name: string;
  age?: number;
  description: string;
  image?: string;
  approved: boolean;
  bank?: BankDetails;
}

export const campaign = {
  title: 'Unidos por la Esperanza',
  subtitle: 'Pequeños gestos, grandes esperanzas.',
  community: 'Pastaza Solidaria',
  date: '26 de noviembre de 2026',
  injured: 12,
  deceased: 1,
  figuresVerified: true,
};

export const families: FamilyCase[] = [
  { id: 'genesis-reyes', image: '/images/genesis.webp', name: 'Génesis Reyes', age: 14, description: 'Tras el accidente del transporte escolar, Génesis necesita apoyo para su tratamiento quirúrgico y recuperación.', approved: true, bank: { institution: 'Banco Pichincha', accountType: 'Ahorros', holder: 'Cristina Gracia Zurita', number: '2205375618' } },
  { id: 'alan-illanes', image: '/images/alan.webp', name: 'Alan Illanes', age: 7, description: 'Unamos nuestros corazones para apoyar a Alan y su familia.', approved: true, bank: { institution: 'Banco Pichincha', accountType: 'Transaccional', holder: 'Norma Rojas', number: '2212759572' } },
  { id: 'mathias-fuentes', image: '/images/mathias.webp', name: 'Mathias Fuentes', age: 12, description: 'Cada gesto de solidaridad puede ayudar a Mathias y su familia.', approved: true, bank: { institution: 'CACPE Pastaza', accountType: 'Ahorros', holder: 'Solange Ortega', number: '170501075761' } },
];

export interface SolidarityEvent { title: string; organizer: string; status: string; description: string; image: string; location: string; contactUrl?: string; contactLabel?: string }
export const events: SolidarityEvent[] = [
  {"title":"Martes de Running Solidario","organizer":"Shell Trail Running Club","status":"Martes 8 de diciembre de 2026 · 19:00 · $3 por persona","description":"Carrera solidaria a favor de los niños de la Unidad Educativa Esperanza Eterna. Categorías de mujeres y hombres, hasta 30 años y mayores de 30 años. Sorteos de los auspiciantes. Consulta la disponibilidad de cupos con el organizador.","image":"/images/running_solidario_shell.webp","location":"Parque de Shell","contactUrl":"https://wa.me/593987057528","contactLabel":"Consultar inscripciones por WhatsApp"},
  {"title":"Bingo por la Esperanza","organizer":"Unidad Educativa Esperanza Eterna · Comité Central de Padres de Familia · Consejo Estudiantil","status":"Viernes 11 de diciembre de 2026 · 19:00 · $3 por boleto","description":"Bingo solidario en favor de los niños afectados en el accidente de tránsito del 26 de noviembre. Una iniciativa de la comunidad educativa para apoyar a las familias.","image":"/images/bingo_por_la_esperanza.webp","location":"Coliseo de la Unidad Educativa San Vicente Ferrer"},
  {"title":"Transmisión en vivo de la rifa solidaria","organizer":"Amazon Coffee","status":"Miércoles 2 de diciembre de 2026 · 17:00","description":"Transmisión de la rifa solidaria en beneficio de los niños de la Unidad Educativa Esperanza Eterna, con artistas invitados y música en vivo.","image":"/images/rifa_amazon_transmision.webp","location":"Facebook Live · Amazon Coffee"},
  {"title":"Gran Rifa Solidaria","organizer":"MAF · Alas de Socorro del Ecuador","status":"Viernes 11 de diciembre de 2026 · 16:00","description":"A favor de los niños de la Escuela Esperanza Eterna. El sorteo se transmitirá en vivo por Instagram.","image":"/images/rifa_alas_de_socorro.webp","location":"Shell: oficinas de Alas de Socorro. Puyo: Gimnasio Templo Fit, Cevichería Negro Medranda, Farmacia Económica (frente a la gasolinera Puyo) y Consultorio Psicológico Daniela Frías.","contactUrl":"https://wa.me/593960786572","contactLabel":"Consultar por WhatsApp"},
  { title: 'Café con corazón', organizer: 'Amazon Coffee · Unidos por Puyo', status: 'Viernes 27 de noviembre', description: 'El 30% de las ventas del día se destinará a apoyar a los niños y familias afectadas. También habrá una alcancía solidaria en caja.', image: '/images/amazon_coffee_event.webp', location: 'Plaza Álvaro Valladares, Puyo', contactUrl: 'https://www.instagram.com/amazon_coffe/', contactLabel: 'Instagram · @amazon_coffe' },
  { title: 'Rifa solidaria', organizer: 'Consejo Estudiantil · Esperanza Eterna', status: 'Viernes 27 de noviembre · $1', description: 'Rifa a beneficio de las familias afectadas, con varios premios. Venta de boletos desde las 4:00 p.m.', image: '/images/rifa_solidaria_event.webp', location: 'Amazon Coffee, Puyo', contactUrl: 'https://wa.me/593963430421', contactLabel: 'Consultar por WhatsApp' },
  { title: 'Gran venta solidaria', organizer: 'Consejo Estudiantil · Magic School', status: 'Lunes · 12:00 m. a 2:00 p.m.', description: 'Venta de helados, gelatinas, ensaladas de frutas, cupcakes, canguil y burbujas de jabón para recaudar fondos para los niños afectados.', image: '/images/magic_school_event.webp', location: 'Magic School' },
];

export const sources = [
  { name: 'El Universo · balance del ECU 911', url: 'https://www.eluniverso.com/comunidad/ecuador/un-fallecido-y-tres-heridos-tras-accidente-de-transito-entre-un-bus-y-una-volqueta-en-mera-pastaza-nota/' },
  { name: 'Extra', url: 'https://www.extra.ec/noticia/ecuador/pastaza-choque-buseta-escolar-volqueta-deja-estudiante-fallecido-nueve-heridos-169013.html' },
  { name: 'El Comercio', url: 'https://www.elcomercio.com/actualidad/ecuador/choque-bus-escolar-pastaza-nino-fallecido-estudiantes-heridos/' },
  { name: 'Primicias', url: 'https://www.primicias.ec/sucesos/accidente-transito-volqueta-bus-escolar-shell-puyo-pastaza-138069/' },
  { name: 'Teleamazonas', url: 'https://www.teleamazonas.com/actualidad/noticias/ecuador/nino-murio-choque-volqueta-buseta-escolar-pastaza-134184/' },
];
