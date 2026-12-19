import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Calculator,
  Calendar,
  MapPin,
  Sparkles,
  Stethoscope,
  MessageSquareQuote,
  Building2,
} from 'lucide-react';
import { CLINIC } from '../config/clinic';

const NAV_LINKS = [
  { label: 'Resultados', href: '#resultados', icon: Sparkles },
  { label: 'Tratamientos', href: '#tratamientos', icon: Stethoscope },
  { label: 'Consultorio', href: '#instalaciones', icon: Building2 },
  { label: 'Inversión', href: '#inversion', icon: Calculator },
  { label: 'Testimonios', href: '#testimonios', icon: MessageSquareQuote },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-200 ${
          scrolled
            ? 'header-glass border-b border-[#141210]/10 py-2.5 shadow-[0_8px_28px_rgba(17,17,17,0.08)]'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Official Vector SVG Logo (gold over dark hero, dark obsidian once scrolled) */}
          <a
            href="#inicio"
            className="flex shrink-0 items-center focus:outline-none"
            aria-label={`${CLINIC.brandName} ${CLINIC.brandSubtitle}`}
          >
            <img
              src={scrolled ? CLINIC.logoDark : CLINIC.logoGold}
              alt="Logo Dra. Vanesa Gutiérrez Odontología Integral y Estética"
              className="h-11 w-auto object-contain transition-transform duration-200 hover:scale-[1.03] sm:h-13"
            />
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[14.5px] font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-[#141210]/85 hover:text-[#9A7432]'
                    : 'text-white/90 hover:text-[#DFC388]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#agendar"
              className={`hidden whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.98] sm:inline-flex ${
                scrolled
                  ? 'bg-[#111111] text-[#DFC388] hover:bg-[#9A7432] hover:text-white'
                  : 'bg-[#DFC388] text-[#111111] hover:bg-white'
              }`}
            >
              Agendar cita
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className={`relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 active:scale-95 lg:hidden ${
                mobileOpen
                  ? 'border-white/25 bg-white/10 text-white'
                  : scrolled
                    ? 'border-[#141210]/15 bg-white/90 text-[#111111] shadow-sm'
                    : 'border-white/25 bg-[#111111]/60 text-[#DFC388]'
              }`}
            >
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-250 ease-out ${
                  mobileOpen ? 'translate-y-[4px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-transform duration-250 ease-out ${
                  mobileOpen ? '-translate-y-[4px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#9A7432] via-[#DFC388] to-[#B8924A]"
          style={{ scaleX: smoothProgress }}
        />
      </header>

      {/* Luxury Obsidian & Champagne-Gold Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative ml-auto flex h-full w-[88%] max-w-[390px] flex-col justify-between overflow-y-auto bg-gradient-to-b from-[#111111] via-[#1A1712] to-[#111111] p-7 text-white shadow-2xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 top-20 h-56 w-56 rounded-full opacity-20 blur-3xl"
                style={{
                  background: 'radial-gradient(circle, #DFC388 0%, transparent 72%)',
                }}
              />

              <div className="relative">
                <div className="border-b border-white/12 pb-6 pr-12">
                  <img
                    src={CLINIC.logoGold}
                    alt="Dra. Vanesa Gutiérrez"
                    className="h-14 w-auto object-contain"
                  />
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-white/10">
                  {NAV_LINKS.map((link, idx) => {
                    const Icon = link.icon;
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: 0.06 + idx * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex items-center justify-between py-4 text-white transition-colors duration-150 hover:text-[#DFC388]"
                      >
                        <span className="flex items-center gap-3.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-[#DFC388] transition-colors duration-150 group-hover:bg-[#DFC388] group-hover:text-[#111111]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-display text-[24px] font-medium leading-none tracking-[-0.02em]">
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4.5 w-4.5 text-white/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DFC388]" />
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.25 }}
                className="relative mt-8 space-y-5 border-t border-white/12 pt-6"
              >
                <a
                  href="#agendar"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#DFC388] px-6 py-4 text-[15px] font-semibold text-[#111111] transition-colors duration-200 hover:bg-white"
                >
                  <Calendar className="h-4.5 w-4.5" />
                  <span>Agendar cita</span>
                </a>

                <div className="space-y-1.5 text-center">
                  <p className="type-sm flex items-center justify-center gap-1.5 text-white/80">
                    <MapPin className="h-4 w-4 text-[#DFC388]" />
                    <span>Edificio Alto Prado, Bucaramanga</span>
                  </p>
                  <p className="type-sm tabular-nums text-[#BFB6A6]">
                    Lun a dom hasta las 8:00 p. m.
                  </p>
                </div>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
