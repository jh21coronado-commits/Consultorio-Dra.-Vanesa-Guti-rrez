import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

interface FeaturedService {
  id: string;
  label: string;
  title: string;
  duration: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

const SERVICES: FeaturedService[] = [
  {
    id: 'lentes',
    label: 'Lentes cerámicos',
    title: 'Lentes cerámicos ultrafinos de autor',
    duration: '1 a 2 semanas',
    description:
      'Láminas cerámicas con translucidez y textura de esmalte real, diseñadas según tu rostro con mínimo desgaste dental.',
    highlights: [
      'Bordes incisales translúcidos y encías sanas.',
      'Prueba temporal antes de la cementación final.',
      'Estabilidad de color y resistencia superior.',
    ],
    image: '/images/vanesa_lentes_macro_4k.jpg',
    alt: 'Lentes cerámicos ultrafinos Dra. Vanesa Gutiérrez',
  },
  {
    id: 'diseno',
    label: 'Diseño de sonrisa',
    title: 'Armonización facial y diseño de sonrisa',
    duration: '2 a 3 visitas',
    description:
      'Equilibramos forma, proporción y luminosidad dental en resina de alta estética o porcelana adaptada a tu expresión.',
    highlights: [
      'Análisis estético personalizado en consultorio.',
      'Resultado luminoso y completamente natural.',
      'Citas flexibles de lunes a domingo.',
    ],
    image: '/images/vanesa_retrato_sonrisa_4k.jpg',
    alt: 'Diseño de sonrisa de alta estética',
  },
  {
    id: 'porcelana',
    label: 'Porcelana y rehabilitación',
    title: 'Rehabilitación oral y coronas estéticas',
    duration: 'Plan personalizado',
    description:
      'Restauraciones libres de metal con pulido de alto brillo que evita manchas y devuelve equilibrio funcional a tu mordida.',
    highlights: [
      'Materiales cerámicos biocompatibles certificados.',
      'Sellado milimétrico y comodidad al masticar.',
      'Seguimiento clínico directo en Alto Prado.',
    ],
    image: '/images/vanesa_porcelana_macro_4k.jpg',
    alt: 'Detalle macro de porcelana dental de alta estética',
  },
  {
    id: 'blanqueamiento',
    label: 'Blanqueamiento',
    title: 'Blanqueamiento clínico controlado',
    duration: '60 minutos',
    description:
      'Aclaramiento seguro con control de sensibilidad para realzar el tono natural de tu sonrisa desde la primera sesión.',
    highlights: [
      'Gel de pH neutro con protección de encías.',
      'Protocolo desensibilizante incluido.',
      'Blanco sano acorde a tu tono natural.',
    ],
    image: '/images/teeth-after.jpg',
    alt: 'Resultado de blanqueamiento clínico natural',
  },
];

export function TechnologySection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const current = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="servicios"
      className="bg-[#F3ECE0] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="max-w-2xl">
            <h2 className="type-heading text-[#111111]">
              Especialidades de alta estética
            </h2>
            <p className="type-body mx-auto mt-3 max-w-xl text-[#524A40]">
              Explora nuestros tratamientos principales en Edificio Alto Prado,
              Bucaramanga.
            </p>
          </div>

          <a
            href="#agendar"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[14.5px] font-semibold text-[#DFC388] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#9A7432] hover:text-white"
          >
            <span>Agendar valoración</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Especialidades destacadas"
          className="mt-8 flex flex-wrap justify-center gap-2 border-b border-[#141210]/12 pb-6"
        >
          {SERVICES.map((service) => {
            const active = service.id === activeId;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(service.id)}
                className={`relative rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors duration-200 ${
                  active
                    ? 'text-[#DFC388]'
                    : 'text-[#3A332A] hover:text-[#9A7432]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="vgServicePillActive"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10">{service.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-[28px] bg-white shadow-[0_22px_54px_rgba(17,17,17,0.08)] lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#181511] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col items-center justify-center p-7 text-center sm:p-10 lg:col-span-5">
              <p className="type-sm tabular-nums font-semibold text-[#9A7432]">
                {current.duration}
              </p>
              <h3 className="font-display mt-2 text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.14] tracking-[-0.02em] text-[#111111]">
                {current.title}
              </h3>
              <p className="type-body mt-4 max-w-md text-[#524A40]">
                {current.description}
              </p>

              <ul className="mt-6 w-full max-w-sm space-y-3 border-t border-[#141210]/10 pt-6 text-left">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="type-body flex items-start gap-2.5 text-[#2C2620]"
                  >
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-[#9A7432]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
