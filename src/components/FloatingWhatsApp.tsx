import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Calendar, DollarSign, MessageCircle, Siren, X } from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../config/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

const QUICK_ACTIONS = [
  {
    id: 'cita',
    label: 'Agendar valoración',
    icon: Calendar,
    message: `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, quiero agendar una cita de valoración.`,
  },
  {
    id: 'precios',
    label: 'Precios y financiación',
    icon: DollarSign,
    message: `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, deseo conocer rangos de precios y opciones de financiación.`,
  },
  {
    id: 'urgencia',
    label: 'Urgencia odontológica',
    icon: Siren,
    message: `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, presento una urgencia odontológica y requiero atención prioritaria.`,
  },
  {
    id: 'consulta',
    label: 'Escribir consulta',
    icon: MessageCircle,
    message: `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, tengo una pregunta sobre sus tratamientos.`,
  },
];

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2.5rem)] max-w-[320px] overflow-hidden rounded-[22px] border border-[#0B171B]/12 bg-white shadow-[0_22px_54px_rgba(9,21,25,0.24)]"
            role="dialog"
            aria-label="Atención rápida por WhatsApp"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#111111] to-[#231D15] px-5 py-4 text-white">
              <div>
                <p className="text-[14.5px] font-semibold">
                  {CLINIC.brandName} {CLINIC.brandSubtitle}
                </p>
                <p className="type-sm text-[#DFC388]">
                  ¿En qué te ayudamos hoy?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú de WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/75 transition-colors duration-150 hover:bg-white/12 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-[#0B171B]/8 p-2">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.id}
                    href={buildWhatsAppUrl(action.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-[#111111] transition-colors duration-150 hover:bg-[#F3ECE0]"
                  >
                    <span className="flex items-center gap-3 text-[14.5px] font-medium">
                      <Icon className="h-4 w-4 text-[#9A7432]" />
                      {action.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#524A40] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9A7432]" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sleek compact round floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Cerrar WhatsApp' : 'Abrir opciones de WhatsApp'}
        aria-expanded={open}
        className={`flex h-13 w-13 items-center justify-center rounded-full text-white ring-1 ring-white/25 ${
          open
            ? 'bg-[#111111] shadow-[0_12px_26px_rgba(9,21,25,0.38)] transition-[background-color,transform] duration-200 hover:scale-105'
            : 'btn-wa-premium'
        }`}
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <WhatsAppIcon className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
