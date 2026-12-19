import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator } from 'lucide-react';

interface PricingPlan {
  id: string;
  label: string;
  bookingTitle: string;
  basePrice: number;
  unitLabel?: string;
  unitPrice?: number;
  minUnits?: number;
  maxUnits?: number;
  defaultUnits?: number;
  note: string;
}

const PLANS: PricingPlan[] = [
  {
    id: 'lentes',
    label: 'Lentes cerámicos',
    bookingTitle: 'Lentes cerámicos ultrafinos',
    basePrice: 0,
    unitLabel: 'Número de piezas',
    unitPrice: 1350000,
    minUnits: 2,
    maxUnits: 10,
    defaultUnits: 6,
    note: 'Cerámica ultrafina de alta estética con diseño digital y prueba temporal.',
  },
  {
    id: 'blanqueamiento',
    label: 'Blanqueamiento',
    bookingTitle: 'Blanqueamiento clínico',
    basePrice: 850000,
    note: 'Incluye limpieza previa, ciclos controlados y gel desensibilizante.',
  },
  {
    id: 'diseno',
    label: 'Diseño de sonrisa',
    bookingTitle: 'Diseño de sonrisa',
    basePrice: 2800000,
    note: 'Armonización dental en resina de alta estética adaptada a tu rostro.',
  },
  {
    id: 'implante',
    label: 'Implante dental',
    bookingTitle: 'Implantes dentales',
    basePrice: 0,
    unitLabel: 'Implantes estimados',
    unitPrice: 3900000,
    minUnits: 1,
    maxUnits: 6,
    defaultUnits: 1,
    note: 'Incluye planificación digital, implante biocompatible y corona estética.',
  },
  {
    id: 'integral',
    label: 'Integral',
    bookingTitle: 'Odontología integral y urgencias',
    basePrice: 250000,
    note: 'Valoración completa, limpieza profunda y diagnóstico clínico.',
  },
];

const INSTALLMENTS = [1, 3, 6, 12, 18];

function formatCOP(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

interface InvestmentCalculatorProps {
  onSelectPlanForBooking: (treatmentTitle: string) => void;
}

export function InvestmentCalculator({
  onSelectPlanForBooking,
}: InvestmentCalculatorProps) {
  const [planId, setPlanId] = useState(PLANS[0].id);
  const [units, setUnits] = useState<number>(6);
  const [months, setMonths] = useState<number>(12);

  const activePlan = PLANS.find((p) => p.id === planId) ?? PLANS[0];

  const handlePlanChange = (nextId: string) => {
    setPlanId(nextId);
    const next = PLANS.find((p) => p.id === nextId);
    if (next?.defaultUnits) setUnits(next.defaultUnits);
  };

  const { total, monthly, discountAmount } = useMemo(() => {
    const rawTotal = activePlan.unitPrice
      ? activePlan.unitPrice * units
      : activePlan.basePrice;
    const isCash = months === 1;
    const discount = isCash ? rawTotal * 0.08 : 0;
    const netTotal = rawTotal - discount;
    const perMonth = netTotal / months;
    return {
      total: netTotal,
      monthly: perMonth,
      discountAmount: discount,
    };
  }, [activePlan, units, months]);

  const handleBookPlan = () => {
    onSelectPlanForBooking(activePlan.bookingTitle);
    const el = document.getElementById('agendar');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="inversion"
      className="bg-[#FFFFFF] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="type-heading text-[#111111]">
            Calcula tu inversión aproximada
          </h2>
          <p className="type-body mt-3 text-[#524A40]">
            Estima tu cuota mensual en pesos colombianos antes de tu valoración.
            Recibes presupuesto exacto en consulta.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Controls */}
          <div className="rounded-[28px] border border-[#0B171B]/10 bg-[#FAF8F4] p-6 text-center sm:p-9 lg:col-span-7">
            <div>
              <p className="type-sm mb-3 font-semibold text-[#111111]">
                1. Selecciona el tratamiento
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {PLANS.map((plan) => {
                  const active = plan.id === planId;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => handlePlanChange(plan.id)}
                      className={`relative rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors duration-200 ${
                        active
                          ? 'text-white'
                          : 'border border-[#0B171B]/12 bg-white text-[#22363D] hover:border-[#9A7432]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="calcPlanBg"
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 rounded-full bg-[#111111]"
                        />
                      )}
                      <span className="relative z-10">{plan.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activePlan.unitPrice && (
              <div className="mt-8 border-t border-[#0B171B]/10 pt-7">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="calc-units"
                    className="type-sm font-semibold text-[#111111]"
                  >
                    2. {activePlan.unitLabel}
                  </label>
                  <span className="font-display tabular-nums text-[28px] font-semibold text-[#9A7432]">
                    {units}
                  </span>
                </div>
                <input
                  id="calc-units"
                  type="range"
                  min={activePlan.minUnits}
                  max={activePlan.maxUnits}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#D8CBB0] accent-[#9A7432]"
                />
                <div className="type-sm tabular-nums mt-2 flex justify-between text-[#524A40]">
                  <span>{activePlan.minUnits}</span>
                  <span>{activePlan.maxUnits}</span>
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-[#0B171B]/10 pt-7">
              <p className="type-sm mb-3 font-semibold text-[#111111]">
                {activePlan.unitPrice ? '3.' : '2.'} Modalidad de pago
              </p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {INSTALLMENTS.map((m) => {
                  const active = months === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`tabular-nums rounded-xl border py-3 text-[14px] font-semibold transition-colors duration-200 ${
                        active
                          ? 'border-[#9A7432] bg-[#9A7432] text-white'
                          : 'border-[#0B171B]/12 bg-white text-[#111111] hover:border-[#9A7432]'
                      }`}
                    >
                      {m === 1 ? 'Contado' : `${m} cuotas`}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="type-sm mt-7 text-[#524A40]">{activePlan.note}</p>
          </div>

          {/* Live Estimate Output (centered) */}
          <div className="flex flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#111111] via-[#1E1912] to-[#2A2116] p-7 text-center text-white shadow-[0_24px_54px_rgba(9,21,25,0.2)] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-center gap-2 text-[#DFC388]">
                <Calculator className="h-5 w-5" />
                <span className="type-sm font-semibold">
                  Estimación referencial
                </span>
              </div>

              <p className="type-body mt-5 text-[#BFB6A6]">
                {months === 1
                  ? 'Total con 8% de beneficio por pago de contado'
                  : `Cuota mensual estimada (${months} meses)`}
              </p>

              <p className="font-display tabular-nums mt-2 text-[clamp(2.3rem,4.5vw,3.3rem)] font-semibold leading-none tracking-[-0.03em] text-white">
                {formatCOP(monthly)}
              </p>

              <div className="mt-7 space-y-2.5 border-t border-white/14 pt-5 text-[15px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#BFB6A6]">Tratamiento</span>
                  <span className="font-semibold text-white">
                    {activePlan.label}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#BFB6A6]">Ahorro contado</span>
                    <span className="tabular-nums font-semibold text-[#DFC388]">
                      - {formatCOP(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#BFB6A6]">Total estimado</span>
                  <span className="tabular-nums font-semibold text-white">
                    {formatCOP(total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleBookPlan}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-[15px] font-semibold text-[#111111] transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#DFC388]"
              >
                <span>Agendar valoración con este plan</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <p className="type-sm mt-3 text-[#BFB6A6]">
                Valores aproximados en COP sujetos a diagnóstico clínico presencial.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
