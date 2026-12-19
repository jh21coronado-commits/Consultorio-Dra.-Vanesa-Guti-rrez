import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { TREATMENTS, Treatment } from '../config/clinic';

type Category = 'Todos' | Treatment['category'];
const CATEGORIES: Category[] = [
  'Todos',
  'Estética y Lentes',
  'Implantes y Rehabilitación',
  'Integral y Prevención',
];

interface TreatmentsSectionProps {
  onSelectForBooking: (treatmentTitle: string) => void;
}

export function TreatmentsSection({ onSelectForBooking }: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('Todos');
  const [hoveredId, setHoveredId] = useState<string>(TREATMENTS[0].id);
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  const filtered =
    activeCategory === 'Todos'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === activeCategory);

  const previewTreatment =
    filtered.find((t) => t.id === hoveredId) ?? filtered[0] ?? TREATMENTS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTreatment(null);
    };
    if (selectedTreatment) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedTreatment]);

  const handleBookFromModal = (title: string) => {
    setSelectedTreatment(null);
    onSelectForBooking(title);
    const el = document.getElementById('agendar');
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  };

  return (
    <section
      id="tratamientos"
      className="bg-[#FAF8F4] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered heading and subtitle */}
        <div className="flex flex-col items-center border-b border-[#0B171B]/12 pb-8 text-center">
          <h2 className="type-heading max-w-2xl text-[#111111]">
            Tratamientos diseñados para durar
          </h2>
          <p className="type-body mx-auto mt-3 max-w-xl text-[#524A40]">
            Selecciona una especialidad para ver su protocolo clínico y reservar
            tu valoración sin salir de la página.
          </p>
        </div>

        {/* Centered underline tab bar */}
        <div
          role="tablist"
          aria-label="Filtrar tratamientos por especialidad"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 border-b border-[#0B171B]/10"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3.5 text-[14px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#111111]'
                    : 'text-[#4B595E] hover:text-[#9A7432]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="categoryUnderline"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#9A7432]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Editorial Directory + Sticky Large-Format Preview */}
        <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="divide-y divide-[#0E171A]/12 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => {
                const isPreviewed = previewTreatment.id === item.id;
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    onMouseEnter={() => setHoveredId(item.id)}
                    className="group"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedTreatment(item)}
                      className="flex w-full flex-col gap-3 py-4 text-left transition-colors duration-200 focus:outline-none sm:py-5"
                    >
                      <div className="flex items-start justify-between gap-5">
                        <div className="min-w-0 flex-1">
                          <h3
                            className={`font-display text-[clamp(1.45rem,2.4vw,1.95rem)] font-medium leading-[1.15] tracking-[-0.02em] transition-colors duration-200 ${
                              isPreviewed
                                ? 'text-[#9A7432]'
                                : 'text-[#111111] group-hover:text-[#9A7432]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="type-body mt-2 max-w-[60ch] text-[#4B595E]">
                            {item.shortDescription}
                          </p>
                          <p className="type-sm tabular-nums mt-3 font-medium text-[#0E171A]/75">
                            {item.category} · {item.duration} · {item.sessions}
                          </p>
                        </div>

                        <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#0E171A]/15 text-[#111111] transition-[background-color,border-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white">
                          <ArrowUpRight className="h-4.5 w-4.5" />
                        </span>
                      </div>

                      {/* Responsive mobile-only inline thumbnail */}
                      <div className="overflow-hidden rounded-2xl bg-[#E3E7EA] lg:hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Sticky preview pane (desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[28px] bg-[#E5EAED]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewTreatment.id}
                    src={previewTreatment.image}
                    alt={previewTreatment.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="bg-white p-6">
                <p className="type-sm font-medium text-[#9A7432]">
                  {previewTreatment.duration} · {previewTreatment.sessions}
                </p>
                <p className="font-display mt-1 text-[22px] font-medium text-[#111111]">
                  {previewTreatment.title}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(previewTreatment)}
                  className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#111111] underline decoration-[#0E171A]/30 underline-offset-4 transition-colors duration-200 hover:text-[#9A7432] hover:decoration-[#9A7432]"
                >
                  <span>Ver protocolo completo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-over detail drawer (single action routes to smart agenda) */}
      <AnimatePresence>
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedTreatment(null)}
            className="fixed inset-0 z-[70] flex justify-end bg-[#111111]/55 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="drawer-treatment-title"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F6F7F8] shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#DCE2E6]">
                <img
                  src={selectedTreatment.image}
                  alt={selectedTreatment.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  aria-label="Cerrar detalle"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/92 text-[#111111] shadow-md transition-colors duration-200 hover:bg-[#111111] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-9">
                <p className="type-sm tabular-nums font-medium text-[#9A7432]">
                  {selectedTreatment.category} · {selectedTreatment.duration} ·{' '}
                  {selectedTreatment.sessions}
                </p>
                <h3
                  id="drawer-treatment-title"
                  className="type-heading mt-2 text-[#111111]"
                >
                  {selectedTreatment.title}
                </h3>

                <p className="type-body mt-5 text-[#334247]">
                  {selectedTreatment.fullDescription}
                </p>

                <div className="mt-8 border-t border-[#0E171A]/12 pt-7">
                  <p className="text-[14px] font-semibold text-[#111111]">
                    Beneficios principales
                  </p>
                  <ul className="mt-4 space-y-3">
                    {selectedTreatment.benefits.map((b) => (
                      <li
                        key={b}
                        className="type-body flex items-start gap-3 text-[#263439]"
                      >
                        <Check className="mt-1.5 h-4 w-4 shrink-0 text-[#9A7432]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#0E171A]/12 pt-7">
                  <p className="text-[14px] font-semibold text-[#111111]">
                    Paso a paso clínico
                  </p>
                  <ol className="mt-4 space-y-3">
                    {selectedTreatment.protocol.map((step, i) => (
                      <li
                        key={step}
                        className="type-body flex items-start gap-3 text-[#263439]"
                      >
                        <span className="tabular-nums font-semibold text-[#9A7432]">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-auto pt-10">
                  <button
                    type="button"
                    onClick={() => handleBookFromModal(selectedTreatment.title)}
                    className="flex w-full items-center justify-center rounded-full bg-[#111111] px-7 py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#9A7432]"
                  >
                    Agendar este tratamiento
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
