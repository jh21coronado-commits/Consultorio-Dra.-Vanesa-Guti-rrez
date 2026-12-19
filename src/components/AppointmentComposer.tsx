import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  MapPin,
  UserRound,
} from 'lucide-react';
import { CLINIC, DOCTORS, TREATMENTS, buildWhatsAppUrl } from '../config/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface DayOption {
  id: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
  isSaturday: boolean;
}

const WEEKDAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const WEEKDAYS_FULL = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

const MORNING_SLOTS = ['08:30 a. m.', '09:30 a. m.', '11:00 a. m.', '12:00 m.'];
const AFTERNOON_SLOTS = ['02:00 p. m.', '03:30 p. m.', '04:30 p. m.', '05:30 p. m.'];

function generateUpcomingDays(count = 10): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dow = cursor.getDay();
    const id = cursor.toISOString().slice(0, 10);
    days.push({
      id,
      weekday: WEEKDAYS[dow],
      dayNum: String(cursor.getDate()),
      month: MONTHS[cursor.getMonth()],
      fullLabel: `${WEEKDAYS_FULL[dow]} ${cursor.getDate()} de ${MONTHS[cursor.getMonth()]}`,
      isSaturday: false,
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

interface AppointmentComposerProps {
  preselectedTreatment?: string;
}

export function AppointmentComposer({
  preselectedTreatment,
}: AppointmentComposerProps) {
  const upcomingDays = useMemo(() => generateUpcomingDays(10), []);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [treatmentTitle, setTreatmentTitle] = useState(TREATMENTS[0].title);
  const [specialist, setSpecialist] = useState('Primer especialista disponible');
  const [selectedDay, setSelectedDay] = useState<DayOption>(upcomingDays[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(MORNING_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedTreatment =
    TREATMENTS.find((t) => t.title === treatmentTitle) ?? TREATMENTS[0];

  const availableAfternoon = !selectedDay.isSaturday;

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatmentTitle(preselectedTreatment);
      setStep(2);
    }
  }, [preselectedTreatment]);

  // Keep slot valid when switching to Saturday
  useEffect(() => {
    if (selectedDay.isSaturday && AFTERNOON_SLOTS.includes(selectedSlot)) {
      setSelectedSlot(MORNING_SLOTS[1]);
    }
  }, [selectedDay, selectedSlot]);

  // Deterministic friendly reference code based on selection
  const bookingCode = useMemo(() => {
    const seed =
      (name.length * 17 +
        selectedDay.dayNum.charCodeAt(0) * 13 +
        selectedSlot.charCodeAt(0) * 7 +
        treatmentTitle.length * 11) %
      899;
    return `VG-${100 + seed}`;
  }, [name, selectedDay, selectedSlot, treatmentTitle]);

  const summaryMessage = useMemo(() => {
    const lines = [
      `Hola ${CLINIC.brandName} ${CLINIC.brandSubtitle}, quiero confirmar esta solicitud de cita:`,
      `Código de referencia: ${bookingCode}`,
      `Tratamiento: ${selectedTreatment.title}`,
      `Fecha deseada: ${selectedDay.fullLabel}`,
      `Hora preferida: ${selectedSlot}`,
      `Especialista: ${specialist}`,
    ];
    if (name.trim()) lines.push(`Paciente: ${name.trim()}`);
    if (phone.trim()) lines.push(`Teléfono: ${phone.trim()}`);
    if (notes.trim()) lines.push(`Notas: ${notes.trim()}`);
    lines.push('Por favor confírmenme si este espacio está disponible.');
    return lines.join('\n');
  }, [bookingCode, selectedTreatment, selectedDay, selectedSlot, specialist, name, phone, notes]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable on insecure contexts
    }
  };

  const whatsappUrl = buildWhatsAppUrl(summaryMessage);

  const stepsMeta: Array<{ id: 1 | 2 | 3; label: string }> = [
    { id: 1, label: 'Servicio' },
    { id: 2, label: 'Fecha y hora' },
    { id: 3, label: 'Tus datos' },
  ];

  return (
    <section
      id="agendar"
      className="bg-[#F3ECE0] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="max-w-2xl">
            <h2 className="type-heading text-[#111111]">
              Agenda tu cita paso a paso
            </h2>
            <p className="type-body mx-auto mt-3 max-w-xl text-[#524A40]">
              Arma tu pase de cita con fecha, horario y especialista en menos de
              un minuto. Confirmamos tu espacio por WhatsApp.
            </p>
          </div>

          {/* Step selector tabs */}
          <div
            role="tablist"
            aria-label="Pasos de agenda"
            className="inline-flex w-full max-w-md rounded-full border border-[#0E171A]/12 bg-white p-1"
          >
            {stepsMeta.map((item) => {
              const active = step === item.id;
              const completed = step > item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStep(item.id)}
                  className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-[13.5px] font-semibold transition-colors duration-200 ${
                    active
                      ? 'text-white'
                      : completed
                        ? 'text-[#9A7432]'
                        : 'text-[#4B595E] hover:text-[#111111]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="agendaStepBg"
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-full bg-[#111111]"
                    />
                  )}
                  <span className="tabular-nums relative z-10 flex items-center gap-1.5">
                    {completed ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <span>{item.id}.</span>
                    )}
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Interactive Multi-Step Panel */}
          <div className="rounded-[28px] bg-white p-6 shadow-[0_18px_46px_rgba(12,21,24,0.06)] sm:p-9 lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-7"
                >
                  <div>
                    <label
                      htmlFor="agenda-service"
                      className="type-body block font-semibold text-[#111111]"
                    >
                      ¿Qué tratamiento deseas agendar?
                    </label>
                    <div className="mt-4 divide-y divide-[#0E171A]/10 border-y border-[#0E171A]/10">
                      {TREATMENTS.map((item) => {
                        const checked = item.title === treatmentTitle;
                        return (
                          <label
                            key={item.id}
                            className={`flex cursor-pointer items-center justify-between gap-4 py-4 transition-colors duration-150 ${
                              checked ? 'text-[#9A7432]' : 'text-[#111111] hover:text-[#9A7432]'
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              <input
                                type="radio"
                                name="treatment-choice"
                                value={item.title}
                                checked={checked}
                                onChange={() => setTreatmentTitle(item.title)}
                                className="mt-1 h-4.5 w-4.5 accent-[#9A7432]"
                              />
                              <div>
                                <p className="type-body font-semibold text-[#111111]">
                                  {item.title}
                                </p>
                                <p className="type-sm text-[#4B595E]">
                                  {item.duration} · {item.sessions}
                                </p>
                              </div>
                            </div>
                            <span className="type-sm hidden shrink-0 text-[#4B595E] sm:inline">
                              {item.category}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="agenda-doctor"
                      className="type-sm mb-2 block font-semibold text-[#111111]"
                    >
                      Especialista preferido
                    </label>
                    <select
                      id="agenda-doctor"
                      value={specialist}
                      onChange={(e) => setSpecialist(e.target.value)}
                      className="w-full cursor-pointer border-b border-[#0E171A]/25 bg-transparent py-3 text-[16px] text-[#111111] outline-none transition-colors duration-200 focus:border-[#9A7432]"
                    >
                      <option value="Primer especialista disponible">
                        Primer especialista disponible
                      </option>
                      {DOCTORS.map((doc) => (
                        <option key={doc.id} value={doc.name}>
                          {doc.name} ({doc.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#9A7432]"
                    >
                      <span>Elegir fecha y hora</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-8"
                >
                  {/* Interactive upcoming business-day calendar strip */}
                  <div>
                    <p className="type-body flex items-center gap-2 font-semibold text-[#111111]">
                      <CalendarDays className="h-4.5 w-4.5 text-[#9A7432]" />
                      <span>Selecciona un día disponible</span>
                    </p>
                    <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-5 sm:gap-2.5">
                      {upcomingDays.map((day) => {
                        const active = selectedDay.id === day.id;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            onClick={() => setSelectedDay(day)}
                            aria-pressed={active}
                            className={`flex flex-col items-center rounded-2xl border py-3 text-center transition-[background-color,border-color,color,transform] duration-200 ${
                              active
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#0E171A]/12 bg-[#F6F7F8] text-[#111111] hover:border-[#9A7432]'
                            }`}
                          >
                            <span
                              className={`text-[13px] font-medium ${
                                active ? 'text-[#DFC388]' : 'text-[#4B595E]'
                              }`}
                            >
                              {day.weekday}
                            </span>
                            <span className="font-display tabular-nums mt-0.5 text-[24px] font-semibold leading-none">
                              {day.dayNum}
                            </span>
                            <span
                              className={`mt-1 text-[13px] ${
                                active ? 'text-white/80' : 'text-[#4B595E]'
                              }`}
                            >
                              {day.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Morning & Afternoon time slots */}
                  <div>
                    <p className="type-body flex items-center gap-2 font-semibold text-[#111111]">
                      <Clock className="h-4.5 w-4.5 text-[#9A7432]" />
                      <span>Horarios para {selectedDay.fullLabel}</span>
                    </p>

                    <div className="mt-4 space-y-4">
                      <div>
                        <p className="type-sm mb-2.5 font-medium text-[#4B595E]">
                          Jornada mañana
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                          {MORNING_SLOTS.map((slot) => {
                            const active = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedSlot(slot)}
                                className={`tabular-nums rounded-xl border py-3 text-[14px] font-semibold transition-colors duration-200 ${
                                  active
                                    ? 'border-[#9A7432] bg-[#9A7432] text-white'
                                    : 'border-[#0E171A]/12 bg-[#F6F7F8] text-[#111111] hover:border-[#9A7432]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {availableAfternoon ? (
                        <div>
                          <p className="type-sm mb-2.5 font-medium text-[#4B595E]">
                            Jornada tarde
                          </p>
                          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                            {AFTERNOON_SLOTS.map((slot) => {
                              const active = selectedSlot === slot;
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => setSelectedSlot(slot)}
                                  className={`tabular-nums rounded-xl border py-3 text-[14px] font-semibold transition-colors duration-200 ${
                                    active
                                      ? 'border-[#9A7432] bg-[#9A7432] text-white'
                                      : 'border-[#0E171A]/12 bg-[#F6F7F8] text-[#111111] hover:border-[#9A7432]'
                                  }`}
                                >
                                  {slot}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <p className="type-sm text-[#4B595E]">
                          Los sábados atendemos únicamente en jornada de la mañana.
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#4B595E] transition-colors duration-200 hover:text-[#111111]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Volver</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#9A7432]"
                    >
                      <span>Completar datos</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="type-sm mb-2 block font-semibold text-[#111111]"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Carolina Gómez"
                        className="w-full border-b border-[#0E171A]/25 bg-transparent py-3 text-[16px] text-[#111111] placeholder-[#6B7A80] outline-none transition-colors duration-200 focus:border-[#9A7432]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="type-sm mb-2 block font-semibold text-[#111111]"
                      >
                        Celular (opcional)
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. 300 000 0000"
                        className="tabular-nums w-full border-b border-[#0E171A]/25 bg-transparent py-3 text-[16px] text-[#111111] placeholder-[#6B7A80] outline-none transition-colors duration-200 focus:border-[#9A7432]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="type-sm mb-2 block font-semibold text-[#111111]"
                    >
                      ¿Algo que debamos saber antes de tu cita? (opcional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Sensibilidad dental, radiografías previas, dolor puntual o dudas específicas."
                      className="w-full resize-none border-b border-[#0E171A]/25 bg-transparent py-2.5 text-[16px] text-[#111111] placeholder-[#6B7A80] outline-none transition-colors duration-200 focus:border-[#9A7432]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#4B595E] transition-colors duration-200 hover:text-[#111111]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Cambiar fecha</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#9A7432] transition-colors duration-200 hover:text-[#111111]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Resumen copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copiar resumen</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Live Digital Appointment Pass (Boarding-pass inspired) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="overflow-hidden rounded-[28px] bg-[#111111] text-white shadow-[0_24px_56px_rgba(12,21,24,0.18)]">
              {/* Top ticket band */}
              <div className="flex items-center justify-between border-b border-dashed border-white/20 px-6 py-5 sm:px-7">
                <div>
                  <p className="type-sm text-[#DFC388]">Pase de solicitud</p>
                  <p className="font-display text-[22px] font-medium text-white">
                    {CLINIC.brandName} {CLINIC.brandSubtitle}
                  </p>
                </div>
                <div className="text-right">
                  <p className="type-sm text-[#A9B6BB]">Referencia</p>
                  <p className="tabular-nums text-[16px] font-semibold text-white">
                    {bookingCode}
                  </p>
                </div>
              </div>

              {/* Ticket details */}
              <div className="space-y-4 px-6 py-6 sm:px-7">
                <div>
                  <p className="type-sm text-[#A9B6BB]">Tratamiento</p>
                  <p className="font-display mt-0.5 text-[22px] font-medium leading-tight text-white">
                    {selectedTreatment.title}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-white/12 py-4">
                  <div>
                    <p className="type-sm text-[#A9B6BB]">Fecha</p>
                    <p className="type-body font-semibold text-white">
                      {selectedDay.fullLabel}
                    </p>
                  </div>
                  <div>
                    <p className="type-sm text-[#A9B6BB]">Hora</p>
                    <p className="type-body tabular-nums font-semibold text-[#DFC388]">
                      {selectedSlot}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-[14.5px] text-white/85">
                  <p className="flex items-center gap-2.5">
                    <UserRound className="h-4 w-4 shrink-0 text-[#DFC388]" />
                    <span>{specialist}</span>
                  </p>
                  {name.trim() && (
                    <p className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#DFC388]" />
                      <span>Paciente: {name.trim()}</span>
                    </p>
                  )}
                  <p className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#DFC388]" />
                    <span>
                      {CLINIC.address}, Bucaramanga
                    </span>
                  </p>
                </div>
              </div>

              {/* Confirm CTA (compact, centered, refined luxury finish) */}
              <div className="flex flex-col items-center bg-[#1A1713] px-6 py-6 text-center sm:px-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-wa-premium inline-flex w-fit items-center justify-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-semibold text-white ring-1 ring-white/20"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Confirmar cita por WhatsApp</span>
                </a>
                <p className="type-sm mt-3 text-center text-[#BFB6A6]">
                  Sin costo por reservar. Reprogramas cuando necesites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
