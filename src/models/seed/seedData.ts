import { HERO_CAROUSEL_ID, type AppState, type Booking, type BookingAnswer, type FieldDefinition } from '../types';

/** Fotografías de Unsplash (licencia Unsplash), usadas como imágenes de referencia. */
const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const PHOTOS = {
  mallDome: photo('1700671396855-895e3b3f7af2', 1920),
  plazaTree: photo('1767974972821-ed621f1b430c', 1920),
  goldenFacade: photo('1765299469665-f35984a73b2c', 1920),
  colorStreet: photo('1766428411180-e56a193f271c', 1920),
  litBranches: photo('1764461597598-b6bd9a487c46'),
  lightSphere: photo('1700157111724-7a1636759b63'),
  baubles: photo('1765886663894-c4ad88738a6c'),
  snowLamp: photo('1607207906285-25d744990d8e'),
  oakLights: photo('1768066617847-c9de4e884197'),
  house: photo('1733436134041-c0bed1cd888c'),
  gable: photo('1564340274-bf0d3f4735f0'),
};

const DAY = 86_400_000;
const ago = (days: number, hours = 0) => new Date(Date.now() - days * DAY - hours * 3_600_000).toISOString();
const ahead = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);

const field = (partial: Partial<FieldDefinition> & Pick<FieldDefinition, 'id' | 'label' | 'type'>): FieldDefinition => ({
  required: false, placeholder: '', options: [], width: 'half', ...partial,
});

const answers = (city: string, date: string, budget: string, scope: string, message: string): BookingAnswer[] => [
  { fieldId: 'city', label: 'Ciudad', type: 'text', value: city },
  { fieldId: 'date', label: 'Fecha estimada de encendido', type: 'date', value: date },
  { fieldId: 'budget', label: 'Presupuesto estimado (COP)', type: 'budget', value: budget },
  { fieldId: 'scope', label: 'Alcance del proyecto', type: 'select', value: scope },
  { fieldId: 'message', label: 'Cuéntanos tu visión', type: 'textarea', value: message },
];

function seedBookings(): Booking[] {
  return [
    {
      id: 'bk-demo-1', createdAt: ago(0, 3), status: 'new', read: false, category: 'malls',
      name: 'Mariana Restrepo', email: 'mrestrepo@plazamayor.example', phone: '+57 300 000 0101',
      answers: answers('Medellín', ahead(300), '185000000', 'Diseño, montaje y mantenimiento',
        'Queremos un árbol central de 14 metros en el atrio y cortinas de luz en las tres entradas. Nos interesa un show sincronizado con música cada hora.'),
      notes: [], replies: [],
    },
    {
      id: 'bk-demo-2', createdAt: ago(1, 5), status: 'quoting', read: true, category: 'public',
      name: 'Andrés Felipe Cárdenas', email: 'cultura@alcaldia.example', phone: '+57 300 000 0102',
      answers: answers('Tunja', ahead(320), '420000000', 'Diseño, montaje y mantenimiento',
        'Alumbrado del parque principal y cuatro corredores peatonales. Se requiere propuesta con plan de mantenimiento durante toda la temporada.'),
      notes: [{ id: 'nt-1', text: 'Visita técnica programada. Confirmar capacidad de acometida eléctrica.', createdAt: ago(0, 20) }],
      replies: [],
    },
    {
      id: 'bk-demo-3', createdAt: ago(4), status: 'approved', read: true, category: 'residential',
      name: 'Carolina Uribe', email: 'carolina.uribe@correo.example', phone: '+57 300 000 0103',
      answers: answers('Chía', ahead(280), '28000000', 'Diseño y montaje',
        'Casa campestre: perfilado de cubiertas en luz cálida, dos robles envueltos y un pesebre iluminado en el acceso.'),
      notes: [{ id: 'nt-2', text: 'Anticipo recibido. Agendar cuadrilla.', createdAt: ago(2) }],
      replies: [{ id: 'rp-1', channel: 'whatsapp', message: 'Hola Carolina, tu propuesta quedó aprobada. Coordinamos fecha de montaje.', createdAt: ago(2) }],
    },
    {
      id: 'bk-demo-4', createdAt: ago(6), status: 'new', read: false, category: 'corporate',
      name: 'Julián Ospina', email: 'jospina@hotelandino.example', phone: '+57 300 000 0104',
      answers: answers('Cartagena', ahead(295), '96000000', 'Diseño y montaje',
        'Fachada del hotel boutique y lobby. Buscamos una estética sobria en dorado, sin colores.'),
      notes: [], replies: [],
    },
    {
      id: 'bk-demo-5', createdAt: ago(24), status: 'archived', read: true, category: 'residential',
      name: 'Conjunto Reserva del Bosque', email: 'administracion@reservadelbosque.example', phone: '+57 300 000 0105',
      answers: answers('Bogotá', ahead(250), '15000000', 'Alquiler de elementos',
        'Portería y zonas comunes para la novena de aguinaldos.'),
      notes: [{ id: 'nt-3', text: 'El cliente pospone para la próxima temporada.', createdAt: ago(20) }],
      replies: [],
    },
  ];
}

export function createSeed(): AppState {
  return {
    content: {
      brand: { name: 'Lumina Noël', tagline: 'Arquitectura de luz navideña' },
      nav: { about: 'Nosotros', services: 'Servicios', portfolio: 'Portafolio', booking: 'Cotizar', contact: 'Contacto', cta: 'Reservar temporada' },
      hero: {
        eyebrow: 'Temporada de Navidad · Cupos limitados', primaryCta: 'Diseñar mi proyecto', secondaryCta: 'Ver portafolio',
        stat1Value: '180+', stat1Label: 'Montajes monumentales', stat2Value: '4,2 M', stat2Label: 'Luces LED instaladas',
        stat3Value: '24/7', stat3Label: 'Soporte en temporada',
      },
      about: {
        eyebrow: 'Quiénes somos', title: 'Diseñamos la Navidad como se diseña un edificio',
        body: 'Somos un estudio de iluminación festiva que combina arquitectura, ingeniería eléctrica y dirección de arte. Cada proyecto nace de un plano: estudiamos recorridos, alturas, cargas y puntos de vista para que la magia sea impecable de día y sobrecogedora de noche.',
        image: PHOTOS.lightSphere, imageAlt: 'Esfera luminosa suspendida con guirnaldas de luz cálida',
        pillar1Title: 'Diseño a medida', pillar1Text: 'Renders y maquetas digitales antes de instalar el primer bombillo.',
        pillar2Title: 'Ingeniería segura', pillar2Text: 'Equipos certificados, trabajo en alturas y cálculo de cargas eléctricas.',
        pillar3Title: 'Operación completa', pillar3Text: 'Montaje, mantenimiento nocturno, desmontaje y bodegaje.',
      },
      services: {
        eyebrow: 'Servicios', title: 'Cada escenario, su propia luz',
        subtitle: 'Soluciones llave en mano para espacios que reciben miles de miradas y para hogares que merecen algo irrepetible.',
        filterAll: 'Todos', cardCta: 'Cotizar este servicio',
      },
      categories: {
        malls: 'Centros Comerciales y Plazas', public: 'Parques, Alcaldías y Espacios Públicos',
        residential: 'Casas, Mansiones y Residenciales', corporate: 'Negocios, Hoteles y Fachadas',
      },
      portfolio: {
        eyebrow: 'Portafolio', title: 'Noches que se quedan en la memoria',
        subtitle: 'Una muestra del lenguaje visual que podemos llevar a tu espacio.', hint: 'Toca una imagen para verla en pantalla completa',
      },
      booking: {
        eyebrow: 'Reservas y cotización', title: 'Reserva tu temporada',
        subtitle: 'Cuéntanos sobre tu espacio. Un director de proyecto te responderá en menos de 24 horas hábiles.',
        submit: 'Enviar solicitud', sending: 'Enviando…', successTitle: '¡Tu solicitud está encendida!',
        successBody: 'Hemos recibido los detalles de tu proyecto. Nuestro equipo de diseño se pondrá en contacto muy pronto.',
        successButton: 'Enviar otra solicitud', privacy: 'Demostración: los datos se guardan únicamente en este navegador.',
      },
      contact: {
        eyebrow: 'Contacto', title: 'Hablemos de tu proyecto', subtitle: 'Visitamos tu espacio y diseñamos contigo.',
        phone: '+57 (601) 000 0000', whatsapp: '+57 300 000 0000', email: 'proyectos@luminanoel.demo',
        address: 'Calle 93 # 11-20, Of. 501', city: 'Bogotá, Colombia', hours: 'Lunes a sábado, 8:00 a. m. – 6:00 p. m.',
        instagram: '@luminanoel.demo',
      },
      footer: {
        description: 'Iluminación y decoración navideña a gran escala: diseño, montaje y operación.',
        copyright: '© Lumina Noël. Todos los derechos reservados.',
        disclaimer: 'Sitio de demostración. Empresa, cifras y proyectos ficticios; fotografías de referencia de Unsplash.',
      },
    },
    serviceAttributes: [
      { id: 'lead', label: 'Tiempo de producción', type: 'text', options: [] },
      { id: 'level', label: 'Nivel', type: 'select', options: ['Signature', 'Premium', 'Monumental'] },
    ],
    services: [
      {
        id: 'srv-1', category: 'malls', title: 'Atrios y árboles monumentales',
        summary: 'Piezas centrales suspendidas, árboles de gran formato y recorridos fotográficos que aumentan el tráfico y la permanencia.',
        image: PHOTOS.mallDome, imageAlt: 'Cúpula de centro comercial decorada con esferas navideñas gigantes',
        features: 'Árboles de 6 a 25 metros\nSuspensión certificada en cúpulas\nZonas de fotografía para visitantes',
        attributes: { lead: '8 a 10 semanas', level: 'Monumental' },
      },
      {
        id: 'srv-2', category: 'public', title: 'Alumbrado de ciudad y parques',
        summary: 'Circuitos peatonales, plazas y calles comerciales iluminadas con eficiencia LED y planes de operación para toda la temporada.',
        image: PHOTOS.colorStreet, imageAlt: 'Calle comercial con fachadas completamente cubiertas de luces de colores',
        features: 'Diseño de recorridos y tótems\nLED de bajo consumo\nCuadrillas de mantenimiento nocturno',
        attributes: { lead: '10 a 14 semanas', level: 'Monumental' },
      },
      {
        id: 'srv-3', category: 'residential', title: 'Mansiones y jardines de autor',
        summary: 'Perfilado arquitectónico en luz cálida, árboles envueltos rama a rama y accesos que reciben como en una película.',
        image: PHOTOS.litBranches, imageAlt: 'Árbol envuelto rama por rama con miles de luces cálidas',
        features: 'Perfilado de cubiertas y columnas\nEnvolvimiento de árboles\nTemporizadores y control remoto',
        attributes: { lead: '3 a 5 semanas', level: 'Signature' },
      },
      {
        id: 'srv-4', category: 'corporate', title: 'Fachadas de hoteles y marcas',
        summary: 'Cortinas de luz, vitrinas y lobbies que expresan la identidad de tu marca con sobriedad y brillo.',
        image: PHOTOS.goldenFacade, imageAlt: 'Fachada corporativa cubierta por cortinas de luces doradas',
        features: 'Cortinas LED a medida\nVitrinas y lobbies\nColor corporativo controlado',
        attributes: { lead: '5 a 7 semanas', level: 'Premium' },
      },
    ],
    formFields: [
      field({ id: 'name', label: 'Nombre o razón social', type: 'text', required: true, placeholder: '¿A nombre de quién?', system: 'name' }),
      field({ id: 'email', label: 'Correo electrónico', type: 'email', required: true, placeholder: 'tu@correo.com', system: 'email' }),
      field({ id: 'phone', label: 'Teléfono / WhatsApp', type: 'tel', required: true, placeholder: '+57 300 000 0000', system: 'phone' }),
      field({ id: 'category', label: 'Tipo de espacio', type: 'category', required: true, system: 'category' }),
      field({ id: 'city', label: 'Ciudad', type: 'text', required: true, placeholder: 'Bogotá, Medellín…' }),
      field({ id: 'date', label: 'Fecha estimada de encendido', type: 'date' }),
      field({ id: 'budget', label: 'Presupuesto estimado (COP)', type: 'budget', placeholder: '50000000' }),
      field({
        id: 'scope', label: 'Alcance del proyecto', type: 'select',
        options: ['Diseño, montaje y mantenimiento', 'Diseño y montaje', 'Solo diseño', 'Alquiler de elementos'],
      }),
      field({ id: 'message', label: 'Cuéntanos tu visión', type: 'textarea', width: 'full', placeholder: 'Dimensiones, referencias, fechas clave…' }),
    ],
    carousels: [
      {
        id: HERO_CAROUSEL_ID, title: 'Carrusel principal', description: 'Diapositivas a pantalla completa del Hero.', category: null,
        slides: [
          { id: 'hs-1', image: PHOTOS.goldenFacade, title: 'La Navidad, convertida en arquitectura', subtitle: 'Diseñamos y montamos iluminación monumental para espacios que quieren ser recordados.', alt: 'Fachada urbana cubierta de luces navideñas doradas' },
          { id: 'hs-2', image: PHOTOS.mallDome, title: 'Centros comerciales que detienen el paso', subtitle: 'Experiencias suspendidas que elevan el tráfico, la permanencia y las ventas de temporada.', alt: 'Cúpula de centro comercial con decoración navideña suspendida' },
          { id: 'hs-3', image: PHOTOS.plazaTree, title: 'Plazas que reúnen a toda una ciudad', subtitle: 'Árboles monumentales y alumbrados públicos con ingeniería segura y eficiente.', alt: 'Gran árbol de Navidad iluminado en una plaza de noche' },
        ],
      },
      {
        id: 'gal-malls', title: 'Atrio Cúpula Imperial', description: 'Esferas suspendidas y guirnaldas a gran altura.', category: 'malls',
        slides: [
          { id: 'g1-1', image: PHOTOS.mallDome, title: 'Cúpula suspendida', subtitle: 'Esferas de gran formato', alt: 'Esferas navideñas gigantes colgando bajo una cúpula de vidrio' },
          { id: 'g1-2', image: PHOTOS.baubles, title: 'Escultura de esferas', subtitle: 'Pieza de acceso', alt: 'Esculturas de esferas rojas gigantes apiladas' },
          { id: 'g1-3', image: PHOTOS.lightSphere, title: 'Astro central', subtitle: 'Iluminación aérea', alt: 'Esfera de luz suspendida con tensores iluminados' },
        ],
      },
      {
        id: 'gal-public', title: 'Ciudad Encendida', description: 'Calles, plazas y árboles urbanos.', category: 'public',
        slides: [
          { id: 'g2-1', image: PHOTOS.colorStreet, title: 'Calle Mayor', subtitle: 'Fachadas continuas', alt: 'Hilera de edificios cubiertos de luces de colores' },
          { id: 'g2-2', image: PHOTOS.plazaTree, title: 'Árbol de la plaza', subtitle: 'Punto de encuentro', alt: 'Árbol monumental con esferas y luces en una plaza' },
          { id: 'g2-3', image: PHOTOS.snowLamp, title: 'Alameda nevada', subtitle: 'Efecto invernal', alt: 'Ramas iluminadas por un farol mientras cae nieve' },
        ],
      },
      {
        id: 'gal-residential', title: 'Residencias de Autor', description: 'Hogares, jardines y accesos privados.', category: 'residential',
        slides: [
          { id: 'g3-1', image: PHOTOS.litBranches, title: 'Roble de luz', subtitle: 'Envolvimiento rama a rama', alt: 'Árbol cubierto de luces cálidas visto desde abajo' },
          { id: 'g3-2', image: PHOTOS.oakLights, title: 'Avenida privada', subtitle: 'Luz blanca sobre robles', alt: 'Robles con troncos iluminados en una calle residencial' },
          { id: 'g3-3', image: PHOTOS.house, title: 'Casa de cuento', subtitle: 'Perfilado de cubiertas', alt: 'Casa con cubiertas delineadas por luces navideñas' },
          { id: 'g3-4', image: PHOTOS.gable, title: 'Bajo las estrellas', subtitle: 'Contorno arquitectónico', alt: 'Cubierta a dos aguas iluminada bajo un cielo estrellado' },
        ],
      },
    ],
    bookings: seedBookings(),
    animation: { mode: 'mixed', count: 140, speed: 1, glow: 0.7, garland: true, hoverSparkles: true, respectReducedMotion: true },
    seo: {
      title: 'Lumina Noël | Iluminación y decoración navideña monumental',
      description: 'Diseño, montaje y mantenimiento de iluminación navideña para centros comerciales, ciudades, hoteles y residencias de lujo en Colombia.',
      keywords: 'iluminación navideña, decoración navideña, alumbrado navideño, árboles monumentales, Colombia',
      ogImage: photo('1765299469665-f35984a73b2c', 1200),
      siteUrl: 'https://www.luminanoel.demo/',
      priceRange: '$$$',
    },
  };
}
