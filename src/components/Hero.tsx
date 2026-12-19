import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const HEADLINE_WORDS = ['Alta', 'estética', 'dental', 'y', 'lentes', 'cerámicos'];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);
  const copyY = useTransform(scrollYProgress, [0, 0.85], [0, 38]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#111111]"
    >
      {/* Dramatic real 4K studio smile portrait bleeding seamlessly to y = 0 */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        initial={{ scale: 1.07 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/vanesa_retrato_sonrisa_4k.jpg"
          alt="Sonrisa luminosa de alta estética en Consultorio Dra. Vanesa Gutiérrez"
          className="h-full w-full object-cover object-[52%_22%]"
        />
        <div
          className="absolute inset-x-0 top-0 h-36"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,17,17,0.82) 0%, rgba(17,17,17,0.35) 55%, rgba(17,17,17,0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[66%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.52) 45%, rgba(17,17,17,0.95) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/2 h-[320px] w-[92vw] max-w-4xl -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #DFC388 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Centered monumental kinetic typography */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-36 text-center sm:px-8 sm:pb-16 lg:px-10 lg:pb-20"
      >
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display flex flex-wrap justify-center gap-x-[0.26em] text-[clamp(2.8rem,7.6vw,6.6rem)] font-medium leading-[0.95] tracking-[-0.04em] text-white">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden pb-1">
                <motion.span
                  className={`inline-block ${
                    word === 'lentes' || word === 'cerámicos'
                      ? 'text-[#DFC388]'
                      : 'text-white'
                  }`}
                  initial={{ y: '105%', opacity: 0.9 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.075,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 h-[2px] w-28 origin-center bg-gradient-to-r from-[#B8924A] via-[#DFC388] to-[#B8924A]"
          />

          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col items-center justify-center gap-6"
          >
            <p className="mx-auto max-w-xl text-[16px] leading-[1.6] text-white/90 sm:text-[17px]">
              Odontología integral, diseño de sonrisa e implantes con la Dra.
              Vanesa Gutiérrez en Edificio Alto Prado, Bucaramanga. Horario
              extendido de lunes a domingo.
            </p>

            <motion.a
              href="#agendar"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#DFC388] px-7 py-3.5 text-[15px] font-semibold text-[#111111] shadow-[0_14px_34px_rgba(0,0,0,0.34)] transition-colors duration-200 hover:bg-white"
            >
              <span>Agendar valoración</span>
              <ArrowDownRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
