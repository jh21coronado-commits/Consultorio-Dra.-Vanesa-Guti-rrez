export interface Treatment {
  id: string;
  title: string;
  category: 'Estética y Lentes' | 'Implantes y Rehabilitación' | 'Integral y Prevención';
  shortDescription: string;
  fullDescription: string;
  duration: string;
  sessions: string;
  image: string;
  benefits: string[];
  protocol: string[];
}

export interface FacilityPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface DigitalStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  role: string;
  registry: string;
  bio: string;
  specialties: string;
  image: string;
  experience: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  avatar: string;
  treatment: string;
  category: 'Estética' | 'Blanqueamiento' | 'Implantes' | 'Prevención';
  quote: string;
  rating: number;
  date: string;
  helpfulCount: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Configuracion centralizada: Consultorio Dra. Vanesa Gutierrez (Bucaramanga)
 * Cambia DEMO_MODE a true si deseas mostrar un aviso de vista previa temporal.
 */
export const DEMO_MODE = false;

export const CLINIC = {
  brandName: 'Dra. Vanesa Gutiérrez',
  brandSubtitle: 'Odontología Integral y Estética',
  tagline: 'Alta estética dental, lentes cerámicos ultrafinos e implantología en Bucaramanga',
  logoDark: '/images/vanesa_gutierrez_logo_vector.svg',
  logoGold: '/images/vanesa_gutierrez_logo_gold.svg',
  whatsappNumber: '573244925383',
  phoneDisplay: '+57 324 492 5383',
  email: 'citas@dravanegutierrez.com',
  address: 'Edificio Alto Prado, Cra. 34 #36-33 (Local 2)',
  city: 'Bucaramanga, Santander',
  instagramUrl: 'https://www.instagram.com/dra.vanesagutierrez/',
  instagramHandle: '@dra.vanesagutierrez',
  mapsUrl: 'https://maps.google.com/?q=Consultorio+Dra+Vanesa+Gutierrez+Cra+34+36-33+Bucaramanga',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Edificio%20Alto%20Prado%20Cra%2034%2036-33%20Bucaramanga%20Santander&t=&z=16&ie=UTF8&iwloc=&output=embed',
  hours: [
    { days: 'Lunes a sábado', time: '8:00 a. m. a 8:00 p. m.' },
    { days: 'Domingo', time: '9:00 a. m. a 8:00 p. m.' },
    { days: 'Sede', time: 'Edificio Alto Prado · Local 2' },
  ],
  metrics: [
    { value: '5.0', label: 'Calificación perfecta en Google' },
    { value: '69+', label: 'Reseñas verificadas' },
    { value: '7 días', label: 'Atención hasta las 8 p. m.' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const FACILITIES: FacilityPhoto[] = [
  {
    id: 'fachada',
    title: 'Edificio Alto Prado · Cra 34 #36-33',
    caption:
      'Ubicación exclusiva y central en Bucaramanga con atención extendida de lunes a domingo.',
    image: '/images/vanesa_fachada_4k.jpg',
    alt: 'Fachada oficial del Consultorio Dra. Vanesa Gutiérrez en Edificio Alto Prado, Bucaramanga',
  },
  {
    id: 'lentes-macro',
    title: 'Lentes cerámicos · Naturalidad macro',
    caption:
      'Bordes incisales translúcidos y encías sanas con sellado milimétrico en cada pieza.',
    image: '/images/vanesa_lentes_macro_4k.jpg',
    alt: 'Fotografía macro 4K de lentes cerámicos ultrafinos',
  },
  {
    id: 'porcelana-macro',
    title: 'Detalle porcelana · Textura de esmalte',
    caption:
      'Pulido de alto brillo que evita manchas y conserva su apariencia natural por años.',
    image: '/images/vanesa_porcelana_macro_4k.jpg',
    alt: 'Fotografía macro 4K de textura de porcelana dental',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'lentes-ceramicos',
    title: 'Lentes cerámicos ultrafinos',
    category: 'Estética y Lentes',
    shortDescription:
      'Láminas cerámicas ultrafinas de máxima resistencia y estética impecable, sin desgastes agresivos.',
    fullDescription:
      'Diseño de sonrisa mínimamente invasivo con porcelana de alta estética que respeta la estructura dental y logra un brillo natural duradero.',
    duration: '1 a 2 semanas',
    sessions: '2 a 3 visitas',
    image: '/images/vanesa_lentes_macro_4k.jpg',
    benefits: [
      'Diseño personalizado según tu armonía facial.',
      'Textura y translucidez idéntica al esmalte natural.',
      'Citas flexibles todos los días en Alto Prado.',
    ],
    protocol: [
      'Valoración clínica y análisis estético facial.',
      'Prueba visual temporal antes de elaborar las láminas.',
      'Elaboración en porcelana de alta estética.',
      'Cementación adhesiva y control fotográfico final.',
    ],
  },
  {
    id: 'diseno-sonrisa',
    title: 'Diseño de sonrisa',
    category: 'Estética y Lentes',
    shortDescription:
      'Armonización dental en resina de alta estética o porcelana adaptada a tu rostro, labios y expresión.',
    fullDescription:
      'Planificamos cada proporción dental respetando tu expresión natural para lograr sonrisas luminosas y equilibradas.',
    duration: '1 a 2 semanas',
    sessions: '2 a 3 visitas',
    image: '/images/vanesa_retrato_sonrisa_4k.jpg',
    benefits: [
      'Enfoque conservador que cuida tus dientes naturales.',
      'Acabado de estudio acorde a tu tono de piel.',
      'Acompañamiento cercano para pacientes locales y del exterior.',
    ],
    protocol: [
      'Estudio fotográfico y definición de objetivos.',
      'Diseño personalizado según tus rasgos.',
      'Ejecución estética y pulido de alto brillo.',
    ],
  },
  {
    id: 'implantes-dentales',
    title: 'Implantes dentales',
    category: 'Implantes y Rehabilitación',
    shortDescription:
      'Rehabilitación con implantes biocompatibles y coronas estéticas para recuperar función y seguridad.',
    fullDescription:
      'Soluciones fijas, funcionales y estéticas que devuelven la firmeza al masticar con integración natural.',
    duration: 'Según evaluación',
    sessions: 'Protocolo guiado',
    image: '/images/vanesa_fachada_4k.jpg',
    benefits: [
      'Implantes biocompatibles de alta precisión.',
      'Coronas estéticas libres de metal.',
      'Explicación clara y seguimiento cercano.',
    ],
    protocol: [
      'Diagnóstico clínico e imagenológico completo.',
      'Colocación precisa bajo anestesia sin dolor.',
      'Rehabilitación final integrada a tu sonrisa.',
    ],
  },
  {
    id: 'blanqueamiento-clinico',
    title: 'Blanqueamiento clínico',
    category: 'Estética y Lentes',
    shortDescription:
      'Aclaramiento seguro con control de sensibilidad para realzar el tono natural de tu sonrisa.',
    fullDescription:
      'Tratamiento supervisado en consultorio con geles de pH neutro que protegen el esmalte y logran un tono luminoso natural.',
    duration: '60 minutos',
    sessions: '1 sesión',
    image: '/images/teeth-after.jpg',
    benefits: [
      'Cambio visible desde la primera cita.',
      'Control clínico de sensibilidad.',
      'Luminosidad pareja sin aspecto artificial.',
    ],
    protocol: [
      'Evaluación inicial del tono del esmalte.',
      'Limpieza preparatoria y barrera gingival.',
      'Ciclos controlados y remineralización final.',
    ],
  },
  {
    id: 'rehabilitacion-oral',
    title: 'Rehabilitación oral',
    category: 'Implantes y Rehabilitación',
    shortDescription:
      'Restauraciones completas, coronas libres de metal y equilibrio oclusal con precisión clínica.',
    fullDescription:
      'Recuperamos salud, estabilidad de mordida y estética dental duradera mediante porcelana de alta calidad.',
    duration: 'Personalizado',
    sessions: 'Plan integral',
    image: '/images/vanesa_porcelana_macro_4k.jpg',
    benefits: [
      'Restauraciones estéticas de larga duración.',
      'Equilibrio funcional de la mordida.',
      'Atención personalizada en horario extendido.',
    ],
    protocol: [
      'Estudio oclusal y estético completo.',
      'Planeación por fases según tus necesidades.',
      'Instalación precisa y controles periódicos.',
    ],
  },
  {
    id: 'odontologia-integral',
    title: 'Odontología integral y urgencias',
    category: 'Integral y Prevención',
    shortDescription:
      'Limpieza profunda, resinas estéticas, diagnóstico completo y atención en horario extendido incluso domingos.',
    fullDescription:
      'Cuidamos tu salud oral todos los días de la semana hasta las 8:00 p. m. en Edificio Alto Prado, Bucaramanga.',
    duration: '45 minutos',
    sessions: 'Cada 6 meses o urgencia',
    image: '/images/vanesa_fachada_4k.jpg',
    benefits: [
      'Horario extendido lunes a domingo.',
      'Mantenimiento ideal para lentes e implantes.',
      'Diagnóstico claro y trato delicado sin dolor.',
    ],
    protocol: [
      'Revisión clínica completa.',
      'Limpieza profunda o atención de urgencia.',
      'Recomendaciones claras para cuidado en casa.',
    ],
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dra-vanesa',
    name: 'Dra. Vanesa Gutiérrez',
    role: 'Odontología Integral y Estética · Lentes Cerámicos',
    registry: 'Edificio Alto Prado · Cra. 34 #36-33, Local 2',
    bio: 'Especializada en lentes cerámicos ultrafinos, diseño de sonrisa natural y odontología estética de alta precisión en Bucaramanga.',
    specialties: 'Lentes cerámicos, diseño de sonrisa, implantología y rehabilitación',
    image: '/images/vanesa_retrato_sonrisa_4k.jpg',
    experience: '5.0★ en Google Maps',
  },
  {
    id: 'sede-alto-prado',
    name: 'Sede Edificio Alto Prado',
    role: 'Atención de lunes a domingo hasta las 8:00 p. m.',
    registry: 'Cabecera, Bucaramanga · Santander',
    bio: 'Ubicación central y exclusiva con horarios pensados para quienes trabajan en oficina o viajan desde otras ciudades y el exterior.',
    specialties: 'Citas flexibles, turismo dental, urgencias y estética integral',
    image: '/images/vanesa_fachada_4k.jpg',
    experience: '69+ reseñas verificadas',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Andrea M.',
    city: 'Bucaramanga',
    avatar: '/images/patient-andrea.jpg',
    treatment: 'Lentes cerámicos',
    category: 'Estética',
    quote:
      'Mis lentes cerámicos quedaron súper naturales, nadie nota que son carillas. La Dra. Vanesa cuida cada detalle.',
    rating: 5,
    date: 'Google 5.0★',
    helpfulCount: 22,
  },
  {
    id: 't2',
    name: 'Santiago R.',
    city: 'Bucaramanga',
    avatar: '/images/patient-santiago.jpg',
    treatment: 'Diseño de sonrisa',
    category: 'Estética',
    quote:
      'El horario extendido hasta las 8 p. m. me facilitó todo el tratamiento después de la oficina. Servicio 10/10.',
    rating: 5,
    date: 'Google 5.0★',
    helpfulCount: 18,
  },
  {
    id: 't3',
    name: 'Camila V.',
    city: 'Bucaramanga',
    avatar: '/images/patient-camila.jpg',
    treatment: 'Estética dental',
    category: 'Blanqueamiento',
    quote:
      'Un consultorio hermoso en Alto Prado, trato delicado y cero dolor. Salí feliz desde la primera sesión.',
    rating: 5,
    date: 'Google 5.0★',
    helpfulCount: 25,
  },
  {
    id: 't4',
    name: 'Mariana G.',
    city: 'Bucaramanga',
    avatar: '/images/patient-mariana.jpg',
    treatment: 'Implantes',
    category: 'Implantes',
    quote:
      'Excelente profesionalismo en rehabilitación e implantes. Explican todo con claridad y total transparencia.',
    rating: 5,
    date: 'Google Maps 5.0★',
    helpfulCount: 16,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: '¿Los lentes cerámicos desgastan mis dientes naturales?',
    answer:
      'Trabajamos técnicas mínimamente invasivas que preservan la estructura dental sana, logrando láminas ultrafinas de apariencia completamente natural.',
  },
  {
    id: 'f2',
    question: '¿Atienden en horario nocturno o domingos?',
    answer:
      'Sí. Nuestro horario extendido es de lunes a sábado de 8:00 a. m. a 8:00 p. m., y domingos de 9:00 a. m. a 8:00 p. m. en Edificio Alto Prado.',
  },
  {
    id: 'f3',
    question: '¿Qué medios de pago aceptan en el consultorio?',
    answer:
      'Aceptamos Bancolombia, Nequi, Daviplata, PSE, tarjetas Visa y Mastercard, transferencias y efectivo.',
  },
  {
    id: 'f4',
    question: '¿Cómo agendo mi valoración en Bucaramanga?',
    answer:
      'Usa nuestra agenda interactiva para elegir tratamiento, fecha y horario preferido y confírmalo en un clic al WhatsApp 324 492 5383.',
  },
];
