import { ArrowUpRight } from 'lucide-react';
import { CLINIC, buildWhatsAppUrl } from '../config/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const directWaUrl = buildWhatsAppUrl(
    `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, me gustaría hacer una consulta directa.`
  );

  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        {/* Location & Embedded Google Map (centered header + balanced map) */}
        <div className="flex flex-col items-center gap-8 border-b border-white/14 pb-16 text-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
              Visítanos en Edificio Alto Prado, Bucaramanga
            </h2>
            <p className="type-body mx-auto mt-4 max-w-xl text-[#BFB6A6]">
              {CLINIC.address}, {CLINIC.city}. Atención para pacientes locales y
              extranjeros en el sector de Cabecera.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-premium inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-semibold text-white ring-1 ring-white/20"
              >
                <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                href={CLINIC.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-sm inline-flex items-center gap-1.5 font-semibold text-white/90 transition-colors duration-200 hover:text-[#DFC388]"
              >
                <span>Instagram ({CLINIC.instagramHandle})</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={CLINIC.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="type-sm inline-flex items-center gap-1.5 font-semibold text-[#DFC388] transition-colors duration-200 hover:text-white"
              >
                <span>Cómo llegar</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="w-full max-w-5xl">
            <div className="overflow-hidden rounded-[24px] border border-white/14 bg-[#131F24]">
              <iframe
                title="Ubicación de Consultorio Dra. Vanesa Gutiérrez en Bucaramanga"
                src={CLINIC.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full border-0 sm:h-[360px]"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Clean typographic info columns (all centered) */}
        <div className="grid grid-cols-1 gap-10 py-14 text-center sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center">
            <img
              src={CLINIC.logoGold}
              alt="Logo Dra. Vanesa Gutiérrez"
              className="h-14 w-auto object-contain"
            />
            <p className="type-sm mt-3 max-w-xs text-[#BFB6A6]">
              {CLINIC.tagline}.
            </p>
          </div>

          <div>
            <p className="type-sm font-semibold text-white">Dirección</p>
            <p className="type-sm mt-3 text-[#A9B6BB]">
              {CLINIC.address}
              <br />
              {CLINIC.city}
            </p>
          </div>

          <div>
            <p className="type-sm font-semibold text-white">Contacto</p>
            <div className="mt-3 space-y-2">
              <a
                href={`tel:${CLINIC.phoneDisplay.replace(/\s+/g, '')}`}
                className="type-sm tabular-nums block text-[#A9B6BB] transition-colors duration-200 hover:text-white"
              >
                {CLINIC.phoneDisplay}
              </a>
              <a
                href={`mailto:${CLINIC.email}`}
                className="type-sm block text-[#A9B6BB] transition-colors duration-200 hover:text-white"
              >
                {CLINIC.email}
              </a>
            </div>
          </div>

          <div>
            <p className="type-sm font-semibold text-white">Horarios</p>
            <ul className="mt-3 space-y-2">
              {CLINIC.hours.map((h) => (
                <li key={h.days} className="type-sm tabular-nums text-[#A9B6BB]">
                  <span className="text-white/90">{h.days}:</span> {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 border-t border-white/14 pt-6 text-center">
          <p className="type-sm text-[#BFB6A6]">
            © {new Date().getFullYear()} {CLINIC.brandName}{' '}
            {CLINIC.brandSubtitle}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="#resultados"
              className="type-sm text-[#A9B6BB] transition-colors duration-200 hover:text-white"
            >
              Antes y después
            </a>
            <a
              href="#instalaciones"
              className="type-sm text-[#A9B6BB] transition-colors duration-200 hover:text-white"
            >
              Instalaciones
            </a>
            <a
              href="#agendar"
              className="type-sm text-[#A9B6BB] transition-colors duration-200 hover:text-white"
            >
              Agendar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
