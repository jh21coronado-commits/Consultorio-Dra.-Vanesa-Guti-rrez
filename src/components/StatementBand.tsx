import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ShieldCheck, Smile, Star } from 'lucide-react';
import { DentalModel3D } from './DentalModel3D';

interface InfographicItem {
  value: string;
  label: string;
  sub: string;
  ringPct: number;
  icon: typeof Award;
  accent: string;
}

const INFOGRAPHICS: InfographicItem[] = [
  {
    value: '5.0',
    label: 'Calificación perfecta en Google',
    sub: 'Reconocida por sus pacientes',
    ringPct: 100,
    icon: Star,
    accent: '#DFC388',
  },
  {
    value: '69+',
    label: 'Reseñas verificadas',
    sub: 'En Edificio Alto Prado, Bucaramanga',
    ringPct: 94,
    icon: Smile,
    accent: '#F5E7C4',
  },
  {
    value: '7',
    label: 'Días de atención',
    sub: 'Lun a dom hasta las 8 p. m.',
    ringPct: 100,
    icon: Award,
    accent: '#DFC388',
  },
  {
    value: '100%',
    label: 'Estética personalizada',
    sub: 'Lentes cerámicos ultrafinos',
    ringPct: 100,
    icon: ShieldCheck,
    accent: '#F5E7C4',
  },
];

function AnimatedStat({ raw }: { raw: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (!inView) return;
    const isDecimal = raw.includes('.');
    const hasPlus = raw.includes('+');
    const hasPct = raw.includes('%');
    const numeric = Number(raw.replace(/[^0-9.]/g, ''));
    if (Number.isNaN(numeric)) return;

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = numeric * eased;
      if (isDecimal) {
        setDisplay(val.toFixed(1));
      } else {
        setDisplay(`${Math.round(val)}${hasPlus ? '+' : ''}${hasPct ? '%' : ''}`);
      }
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, raw]);

  return (
    <p
      ref={ref}
      className="font-display tabular-nums text-[clamp(2rem,3.4vw,2.65rem)] font-semibold leading-none tracking-[-0.03em] text-white"
    >
      {display}
    </p>
  );
}

function ToothMiniIcon({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M12 5.5c-1.8-1.6-5.2-1.8-6.4 1.3-.9 2.3.1 4.9.8 7 .6 1.8.8 5.2 2.2 5.4 1.3.2 1.8-2.9 3.4-2.9s2.1 3.1 3.4 2.9c1.4-.2 1.6-3.6 2.2-5.4.7-2.1 1.7-4.7.8-7-1.2-3.1-4.6-2.9-6.4-1.3Z" />
    </svg>
  );
}

export function StatementBand() {
  const circumference = 2 * Math.PI * 30;

  return (
    <section
      aria-label="Infografía clínica y modelo 3D"
      className="relative overflow-hidden bg-gradient-to-br from-[#111111] via-[#1B1712] to-[#111111] py-16 text-white sm:py-22 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #B8924A 0%, transparent 72%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[320px] w-[320px] rounded-full opacity-18 blur-3xl"
        style={{ background: 'radial-gradient(circle, #DFC388 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <motion.h2
            initial={{ opacity: 0.9, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display max-w-3xl text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white"
          >
            Excelencia estética en cada milímetro
          </motion.h2>
          <p className="type-body mx-auto mt-4 max-w-2xl text-[#BFB6A6]">
            Precisión en lentes cerámicos ultrafinos, planificación facial y
            atención cálida todos los días en Edificio Alto Prado, Bucaramanga.
          </p>

          <div className="mt-6 w-full">
            <DentalModel3D />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/14 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {INFOGRAPHICS.map((item, idx) => {
            const Icon = item.icon;
            const dashOffset = circumference * (1 - item.ringPct / 100);
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0.9, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col items-center rounded-[24px] border border-[#DFC388]/18 bg-white/[0.04] p-6 text-center backdrop-blur-sm transition-[border-color,background-color,transform] duration-200 hover:-translate-y-1 hover:border-[#DFC388]/50 hover:bg-white/[0.07]"
              >
                <div className="relative flex h-[74px] w-[74px] items-center justify-center">
                  <svg
                    viewBox="0 0 72 72"
                    className="absolute inset-0 h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="3.5"
                    />
                    <motion.circle
                      cx="36"
                      cy="36"
                      r="30"
                      fill="none"
                      stroke={item.accent}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: dashOffset }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 1.0, delay: 0.1 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>

                  {idx === 3 ? (
                    <ToothMiniIcon color={item.accent} />
                  ) : (
                    <Icon className="h-6 w-6" style={{ color: item.accent }} />
                  )}
                </div>

                <div className="mt-5">
                  <AnimatedStat raw={item.value} />
                  <p className="type-body mt-2 font-semibold text-white">
                    {item.label}
                  </p>
                  <p className="type-sm mt-1 text-[#BFB6A6]">{item.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
