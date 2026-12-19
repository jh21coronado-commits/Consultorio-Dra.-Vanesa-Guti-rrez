import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

interface RealCase {
  id: string;
  tab: string;
  title: string;
  duration: string;
  beforeImg: string;
  afterImg: string;
  beforeLabel: string;
  afterLabel: string;
  imgClass?: string;
  summary: string;
}

const CASES: RealCase[] = [
  {
    id: 'lentes',
    tab: 'Lentes cerámicos',
    title: 'Lentes cerámicos ultrafinos',
    duration: 'Especialidad insignia',
    beforeImg: '/images/ba1_lentes_ceramicos_antes.jpg',
    afterImg: '/images/ba1_lentes_ceramicos_despues.jpg',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    summary:
      'Diseño de sonrisa mínimamente invasivo con porcelana de alta estética que respeta la estructura dental y logra un brillo natural duradero.',
  },
  {
    id: 'armonizacion',
    tab: 'Armonización estética',
    title: 'Diseño estético y luminosidad',
    duration: 'Estética dental',
    beforeImg: '/images/ba3_diseno_estetico_antes.jpg',
    afterImg: '/images/ba3_diseno_estetico_despues.jpg',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    imgClass: 'scale-[1.09]',
    summary:
      'Cierre de espacios, equilibrio en bordes incisales y tono luminoso respetando la expresión natural de tu sonrisa.',
  },
  {
    id: 'blanqueamiento',
    tab: 'Blanqueamiento clínico',
    title: 'Blanqueamiento con control de sensibilidad',
    duration: '1 sesión de 60 minutos',
    beforeImg: '/images/teeth-before.jpg',
    afterImg: '/images/teeth-after.jpg',
    beforeLabel: 'Antes',
    afterLabel: 'Después',
    summary:
      'Aclaramiento seguro con gel de pH neutro y protocolo desensibilizante para realzar el tono natural del esmalte.',
  },
];

export function BeforeAfterSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [position, setPosition] = useState(50);
  const active = CASES[activeIdx];

  const handleSelectCase = (idx: number) => {
    setActiveIdx(idx);
    setPosition(50);
  };

  return (
    <section
      id="resultados"
      className="relative overflow-hidden bg-gradient-to-b from-[#111111] via-[#181511] to-[#111111] py-16 text-white sm:py-22 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-[360px] w-[360px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DFC388 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="max-w-2xl">
            <h2 className="type-heading text-white">
              Desliza para ver el antes y después
            </h2>
            <p className="type-body mx-auto mt-3 max-w-xl text-[#BFB6A6]">
              Lentes cerámicos ultrafinos y diseño de sonrisa con translucidez,
              brillo y naturalidad de esmalte real.
            </p>
          </div>

          <div
            role="group"
            aria-label="Posición rápida del comparador"
            className="inline-flex w-fit rounded-full border border-white/18 bg-white/5 p-1"
          >
            {[
              { label: 'Ver antes', value: 92 },
              { label: '50 / 50', value: 50 },
              { label: 'Ver después', value: 8 },
            ].map((btn) => {
              const isCurrent = Math.abs(position - btn.value) <= 6;
              return (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => setPosition(btn.value)}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                    isCurrent
                      ? 'bg-[#DFC388] text-[#111111]'
                      : 'text-[#BFB6A6] hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Real Case Tabs */}
        <div
          role="tablist"
          aria-label="Seleccionar caso clínico"
          className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2 border-b border-white/12"
        >
          {CASES.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCase(idx)}
                className={`relative pb-3.5 text-[15px] font-semibold transition-colors duration-200 ${
                  isSelected
                    ? 'text-[#DFC388]'
                    : 'text-[#BFB6A6] hover:text-white'
                }`}
              >
                {item.tab}
                {isSelected && (
                  <motion.span
                    layoutId="vgCaseUnderline"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#DFC388]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Slider Stage */}
        <div className="mt-8 overflow-hidden rounded-[26px] border border-[#DFC388]/20 bg-[#1B1814] shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.35 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.35 }}
              transition={{ duration: 0.26 }}
              className="relative aspect-[4/3] w-full select-none overflow-hidden sm:aspect-[16/10]"
            >
              <img
                src={active.afterImg}
                alt={`${active.afterLabel}: ${active.title}`}
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center ${active.imgClass ?? ''}`}
              />

              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src={active.beforeImg}
                  alt={`${active.beforeLabel}: ${active.title}`}
                  className={`absolute inset-0 h-full w-full object-cover object-center ${active.imgClass ?? ''}`}
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-md bg-[#111111]/82 px-3 py-1.5 text-[14px] font-semibold text-white backdrop-blur-sm sm:left-6 sm:top-6">
                {active.beforeLabel}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-md bg-[#DFC388]/95 px-3 py-1.5 text-[14px] font-semibold text-[#111111] backdrop-blur-sm sm:right-6 sm:top-6">
                {active.afterLabel}
              </span>

              <div
                className="pointer-events-none absolute inset-y-0 w-[2.5px] bg-[#DFC388] shadow-[0_0_16px_rgba(0,0,0,0.5)]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DFC388] bg-[#111111] text-[#DFC388] shadow-xl sm:h-14 sm:w-14">
                  <MoveHorizontal className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={`Comparar ${active.title}`}
                className="slider-range absolute inset-0 z-20 h-full w-full opacity-0"
              />
            </motion.div>
          </AnimatePresence>

          <div className="grid grid-cols-1 gap-4 border-t border-white/12 px-6 py-6 text-center sm:grid-cols-3 sm:items-center sm:px-8">
            <div>
              <p className="type-sm font-medium text-[#DFC388]">
                {active.duration}
              </p>
              <p className="font-display text-[22px] font-medium text-white">
                {active.title}
              </p>
            </div>
            <p className="type-body text-[#BFB6A6] sm:col-span-2">
              {active.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
