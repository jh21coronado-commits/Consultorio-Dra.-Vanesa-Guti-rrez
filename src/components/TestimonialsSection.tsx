import { useEffect, useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play, Star, ThumbsUp } from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../config/clinic';

type Filter = 'Todos' | Testimonial['category'];
const FILTERS: Filter[] = ['Todos', 'Estética', 'Blanqueamiento', 'Implantes', 'Prevención'];

const RATING_BARS = [
  { stars: 5, pct: 100 },
  { stars: 4, pct: 0 },
  { stars: 3, pct: 0 },
];

export function TestimonialsSection() {
  const [filter, setFilter] = useState<Filter>('Todos');
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [helpfulMap, setHelpfulMap] = useState<Record<string, boolean>>({});

  const list =
    filter === 'Todos'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.category === filter);

  const safeIndex = index >= list.length ? 0 : index;
  const current = list[safeIndex];

  const go = (nextIdx: number, dir: number) => {
    const wrapped = (nextIdx + list.length) % list.length;
    setDirection(dir);
    setIndex(wrapped);
  };

  const handleNext = () => go(safeIndex + 1, 1);
  const handlePrev = () => go(safeIndex - 1, -1);

  const handleFilterChange = (next: Filter) => {
    setFilter(next);
    setDirection(1);
    setIndex(0);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 400) {
      handlePrev();
    }
  };

  const toggleHelpful = (id: string) => {
    setHelpfulMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!isPlaying || hovered || list.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % list.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, hovered, list.length]);

  const prevItem = list[(safeIndex - 1 + list.length) % list.length];
  const nextItem = list[(safeIndex + 1) % list.length];

  return (
    <section
      id="testimonios"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden bg-gradient-to-b from-[#111111] via-[#1B1712] to-[#111111] py-16 text-white sm:py-22 lg:py-24"
    >
      {/* Luminous atmospheric color pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-[380px] w-[380px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #B8924A 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[340px] w-[340px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #D9A436 0%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header + Rating Summary (all centered) */}
        <div className="flex flex-col items-center gap-8 border-b border-white/12 pb-10 text-center">
          <div className="max-w-2xl">
            <h2 className="type-heading text-white">
              Historias reales de pacientes en Colombia
            </h2>
            <p className="type-body mx-auto mt-3 max-w-xl text-[#BFB6A6]">
              Desliza las tarjetas, filtra por tratamiento o explora cada
              experiencia verificada.
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-md items-center gap-6 rounded-2xl border border-white/12 bg-white/5 p-5 backdrop-blur-md">
            <div className="text-center">
              <p className="font-display tabular-nums text-[42px] font-semibold leading-none text-white">
                5.0
              </p>
              <div className="mt-2 flex items-center justify-center gap-0.5 text-[#E0B454]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="type-sm tabular-nums mt-1 text-[#BFB6A6]">
                69 reseñas
              </p>
            </div>

            <div className="flex-1 space-y-2 border-l border-white/12 pl-5">
              {RATING_BARS.map((row) => (
                <div key={row.stars} className="flex items-center gap-2.5 text-[13px]">
                  <span className="tabular-nums w-4 text-white/80">
                    {row.stars}
                  </span>
                  <Star className="h-3 w-3 shrink-0 fill-[#E0B454] text-[#E0B454]" />
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/12">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#DFC388] to-[#E0B454]"
                    />
                  </div>
                  <span className="tabular-nums w-8 text-right text-[#BFB6A6]">
                    {row.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Centered Underline Filter Bar */}
        <div
          role="tablist"
          aria-label="Filtrar testimonios por tratamiento"
          className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 border-b border-white/12"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(item)}
                className={`relative pb-3 text-[14px] font-semibold transition-colors duration-200 ${
                  active ? 'text-white' : 'text-[#BFB6A6] hover:text-[#DFC388]'
                }`}
              >
                {item}
                {active && (
                  <motion.span
                    layoutId="testimonialFilterLine"
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#DFC388]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive 3-Card Stage (Drag/Swipe Center Card + Clickable Side Previews on Desktop) */}
        <div className="relative mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left Preview Card (desktop) */}
          {list.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Ver testimonio de ${prevItem.name}`}
              className="hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-6 text-left opacity-55 transition-[opacity,transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#DFC388]/40 hover:opacity-85 lg:col-span-3 lg:block"
            >
              <div className="flex items-center gap-3">
                <img
                  src={prevItem.avatar}
                  alt={prevItem.name}
                  className="h-12 w-12 rounded-full object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-white">
                    {prevItem.name}
                  </p>
                  <p className="truncate text-[13px] text-[#BFB6A6]">
                    {prevItem.city}
                  </p>
                </div>
              </div>
              <p className="type-sm mt-4 line-clamp-3 text-white/75">
                “{prevItem.quote}”
              </p>
            </button>
          )}

          {/* Active Draggable Feature Card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={`${filter}-${current.id}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 52, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction * -52, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                drag={list.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                className="cursor-grab rounded-[30px] border border-white/18 bg-white p-7 text-center text-[#0B171B] shadow-[0_28px_70px_rgba(0,0,0,0.38)] active:cursor-grabbing sm:p-10 sm:text-left"
              >
                {/* Stars & Rating */}
                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                  <div className="flex items-center gap-1 text-[#D9A436]">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                    <span className="tabular-nums ml-2 text-[15px] font-semibold text-[#0B171B]">
                      {current.rating}.0
                    </span>
                  </div>
                  <span className="type-sm font-medium text-[#9A7432]">
                    {current.treatment}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="font-display mt-6 text-[clamp(1.35rem,2.4vw,1.8rem)] font-medium leading-[1.32] tracking-[-0.02em] text-[#111111]">
                  “{current.quote}”
                </blockquote>

                {/* Patient Avatar + Info + Interactive Helpful Toggle */}
                <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-[#0B171B]/10 pt-6 sm:flex-row">
                  <div className="flex flex-col items-center gap-3.5 sm:flex-row">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="h-16 w-16 rounded-full border-2 border-[#9A7432]/25 object-cover object-top shadow-md"
                    />
                    <div className="text-center sm:text-left">
                      <p className="type-body font-semibold text-[#111111]">
                        {current.name}
                      </p>
                      <p className="type-sm text-[#524A40]">
                        {current.city} · {current.date}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleHelpful(current.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-colors duration-200 ${
                      helpfulMap[current.id]
                        ? 'border-[#9A7432] bg-[#9A7432] text-white'
                        : 'border-[#0B171B]/15 text-[#524A40] hover:border-[#9A7432] hover:text-[#9A7432]'
                    }`}
                  >
                    <ThumbsUp className="h-4 w-4" />
                    <span className="tabular-nums">
                      Útil (
                      {current.helpfulCount + (helpfulMap[current.id] ? 1 : 0)})
                    </span>
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right Preview Card (desktop) */}
          {list.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Ver testimonio de ${nextItem.name}`}
              className="hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-6 text-left opacity-55 transition-[opacity,transform,border-color] duration-200 hover:-translate-y-1 hover:border-[#DFC388]/40 hover:opacity-85 lg:col-span-3 lg:block"
            >
              <div className="flex items-center gap-3">
                <img
                  src={nextItem.avatar}
                  alt={nextItem.name}
                  className="h-12 w-12 rounded-full object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-white">
                    {nextItem.name}
                  </p>
                  <p className="truncate text-[13px] text-[#BFB6A6]">
                    {nextItem.city}
                  </p>
                </div>
              </div>
              <p className="type-sm mt-4 line-clamp-3 text-white/75">
                “{nextItem.quote}”
              </p>
            </button>
          )}
        </div>

        {/* Interactive Controls + Autoplay Progress Bar (centered) */}
        {list.length > 1 && (
          <div className="mt-9 flex flex-col items-center justify-center gap-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimonio anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:border-[#DFC388] hover:bg-[#DFC388] hover:text-[#111111]"
              >
                <ArrowLeft className="h-4.5 w-4.5" />
              </button>

              <div className="flex items-center gap-2">
                {list.map((item, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(idx, idx > safeIndex ? 1 : -1)}
                      aria-label={`Ver testimonio de ${item.name}`}
                      className={`h-2 rounded-full transition-[width,background-color] duration-250 ${
                        active
                          ? 'w-9 bg-[#DFC388]'
                          : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente testimonio"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-200 hover:border-[#DFC388] hover:bg-[#DFC388] hover:text-[#111111]"
              >
                <ArrowRight className="h-4.5 w-4.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pausar carrusel' : 'Reanudar carrusel'}
                className="ml-1 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/85 transition-colors duration-200 hover:border-white hover:text-white"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Quick avatar switcher strip */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {list.map((item, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(idx, idx > safeIndex ? 1 : -1)}
                    aria-label={`Seleccionar a ${item.name}`}
                    className={`rounded-full p-0.5 transition-[transform,opacity,box-shadow] duration-200 ${
                      active
                        ? 'scale-110 opacity-100 ring-2 ring-[#E0B454]'
                        : 'opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-10 w-10 rounded-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
