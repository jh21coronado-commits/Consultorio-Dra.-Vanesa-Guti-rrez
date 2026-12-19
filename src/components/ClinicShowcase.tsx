import { motion } from 'framer-motion';
import { FACILITIES } from '../config/clinic';

export function ClinicShowcase() {
  const [lead, ...others] = FACILITIES;

  return (
    <section
      id="instalaciones"
      className="bg-[#FFFFFF] py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center border-b border-[#0E171A]/12 pb-8 text-center">
          <h2 className="type-heading max-w-2xl text-[#111111]">
            Conoce nuestra clínica y cómo te atendemos
          </h2>
          <p className="type-body mx-auto mt-3 max-w-xl text-[#524A40]">
            Consultorio en Edificio Alto Prado, Cabecera, Bucaramanga, pensado
            para una atención puntual, higiénica y cercana.
          </p>
        </div>

        {/* Asymmetric editorial photo layout with centered captions */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Panoramic lead photo: reception & lounge */}
          <motion.figure
            initial={{ opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group text-center lg:col-span-12"
          >
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[26px] bg-[#F3ECE0]">
              <img
                src={lead.image}
                alt={lead.alt}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mx-auto mt-4 max-w-2xl text-center">
              <p className="font-display text-[22px] font-medium text-[#111111]">
                {lead.title}
              </p>
              <p className="type-body mt-1.5 text-[#524A40]">{lead.caption}</p>
            </figcaption>
          </motion.figure>

          {/* Two side-by-side documentary clinical photos */}
          {others.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0.9, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group text-center lg:col-span-6"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-[#F3ECE0]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mx-auto mt-4 max-w-lg text-center">
                <p className="font-display text-[22px] font-medium text-[#111111]">
                  {item.title}
                </p>
                <p className="type-body mt-1.5 text-[#524A40]">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
