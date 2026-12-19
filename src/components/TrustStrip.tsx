import { Check, Minus } from 'lucide-react';

const COMPARISON = [
  {
    feature: 'Diagnóstico inicial',
    traditional: 'Explicación rápida sin vista previa',
    alba: 'Escaneo digital en pantalla y prueba previa',
  },
  {
    feature: 'Tomas de impresión',
    traditional: 'Pastas y moldes incómodos',
    alba: 'Escáner intraoral digital rápido y limpio',
  },
  {
    feature: 'Control de sensibilidad',
    traditional: 'Tratamientos estándar sin ajuste',
    alba: 'Gel pH neutro y protocolo desensibilizante',
  },
  {
    feature: 'Agenda y presupuesto',
    traditional: 'Llamadas en espera y costos poco claros',
    alba: 'Pase de cita digital y estimación en COP',
  },
];

const PAYMENT_LOGOS = [
  { src: '/images/payments/nequi.png', alt: 'Nequi' },
  { src: '/images/payments/pse.png', alt: 'PSE Pagos en línea' },
  { src: '/images/payments/bancolombia.png', alt: 'Bancolombia' },
  { src: '/images/payments/daviplata.png', alt: 'DaviPlata' },
  { src: '/images/payments/visa.png', alt: 'Visa' },
  { src: '/images/payments/mastercard.png', alt: 'Mastercard' },
  { src: '/images/payments/tarjetas.png', alt: 'Tarjetas de crédito y débito' },
  { src: '/images/payments/transferencia.png', alt: 'Transferencia bancaria inmediata' },
];

export function TrustStrip() {
  const trackItems = [...PAYMENT_LOGOS, ...PAYMENT_LOGOS];

  return (
    <section
      aria-label="Diferenciales y medios de pago"
      className="bg-[#FAF8F4] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="type-heading text-[#111111]">
            Por qué elegir una clínica digital
          </h2>
        </div>

        {/* Clean hairline comparison matrix (centered) */}
        <div className="mt-10 overflow-hidden rounded-[26px] border border-[#0B171B]/10 bg-white">
          <div className="hidden grid-cols-12 border-b border-[#0B171B]/10 bg-[#F3ECE0]/70 px-6 py-4 text-center text-[14px] font-semibold text-[#111111] sm:grid sm:px-8">
            <div className="col-span-4">Aspecto</div>
            <div className="col-span-4 text-[#524A40]">Consulta tradicional</div>
            <div className="col-span-4 text-[#9A7432]">Dra. Vanesa Gutiérrez</div>
          </div>

          <div className="divide-y divide-[#0B171B]/10">
            {COMPARISON.map((row) => (
              <div
                key={row.feature}
                className="grid grid-cols-1 gap-3 px-6 py-5 text-center sm:grid-cols-12 sm:items-center sm:px-8"
              >
                <p className="type-body font-semibold text-[#111111] sm:col-span-4">
                  {row.feature}
                </p>
                <p className="type-body flex items-center justify-center gap-2 text-[#524A40] sm:col-span-4">
                  <Minus className="h-4 w-4 shrink-0 text-[#8FA6AA]" />
                  <span>{row.traditional}</span>
                </p>
                <p className="type-body flex items-center justify-center gap-2 font-medium text-[#9A7432] sm:col-span-4">
                  <Check className="h-4 w-4 shrink-0 text-[#9A7432]" />
                  <span>{row.alba}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Smooth sliding PNG payment methods carousel */}
        <div className="mt-12 border-t border-[#0B171B]/10 pt-10 text-center">
          <p className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
            Medios de pago aceptados
          </p>
          <p className="type-sm mt-1.5 text-[#524A40]">
            Pagos seguros en consultorio, en línea o por transferencia.
          </p>

          <div className="payment-marquee-wrap relative mt-7 overflow-hidden py-2">
            {/* Soft seamless fade masks matching #FAF8F4 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAF8F4] to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAF8F4] to-transparent sm:w-28"
            />

            <div className="payment-marquee-track items-center gap-5 pr-5">
              {trackItems.map((logo, idx) => (
                <div
                  key={`${logo.alt}-${idx}`}
                  className="flex h-[74px] w-[184px] shrink-0 items-center justify-center rounded-2xl border border-[#0B171B]/8 bg-white px-4 shadow-[0_6px_20px_rgba(9,21,25,0.04)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#9A7432]/35 hover:shadow-[0_12px_26px_rgba(9,21,25,0.08)] sm:h-[80px] sm:w-[200px]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    className="h-12 w-auto max-w-full object-contain sm:h-14"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
