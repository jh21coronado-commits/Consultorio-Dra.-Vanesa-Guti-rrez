import { motion } from 'framer-motion';
import { DOCTORS } from '../config/clinic';

export function TeamSection() {
  return (
    <section
      id="equipo"
      className="bg-[#F3ECE0] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center border-b border-[#0B171B]/12 pb-8 text-center">
          <h2 className="type-heading max-w-2xl text-[#111111]">
            Especialistas que te explican todo con calma
          </h2>
          <p className="type-body mx-auto mt-3 max-w-xl text-[#524A40]">
            Atención directa, tiempos holgados y materiales biocompatibles
            certificados en cada cita.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
          {DOCTORS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0.9, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group text-center"
            >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-[26px] bg-[#EAE1D2]">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-6 border-t border-[#0B171B]/12 pt-5">
                <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-[#111111]">
                  {doc.name}
                </h3>
                <p className="type-sm tabular-nums mt-1 font-medium text-[#9A7432]">
                  {doc.experience}
                </p>
                <p className="type-body mt-1.5 font-medium text-[#22363D]">
                  {doc.role}
                </p>
                <p className="type-body mx-auto mt-3 max-w-[46ch] text-[#524A40]">
                  {doc.bio}
                </p>
                <p className="type-sm mt-3 text-[#524A40]">
                  Enfoque: {doc.specialties}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
