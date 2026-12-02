import { motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, UserCheck } from 'lucide-react';
import { ProjectLogo } from '@/src/components/ProjectLogo';

interface FounderPurposeProps {
  onGoToProjects: () => void;
  onGoToContact: () => void;
}

export function FounderPurpose({
  onGoToProjects,
  onGoToContact,
}: FounderPurposeProps) {
  const pillars = [
    {
      index: '01.',
      title: 'Propósito humano y orden cotidiano',
      description:
        'Nacimos para ayudar a las personas que necesitan una herramienta digital propia. A veces un problema diario o de trabajo se resuelve por completo cuando cuentas con una aplicación hecha exactamente para darte comodidad y orden.',
    },
    {
      index: '02.',
      title: 'Protección de tu idea y desarrollo a medida',
      description:
        'Cada proyecto se construye de forma independiente y personalizada. Cuidamos la confidencialidad de lo que nos propones y aseguramos una estructura limpia para que tengas el control real de tu software.',
    },
    {
      index: '03.',
      title: 'Trato directo y cotización transparente',
      description:
        'Sin intermediarios ni respuestas automatizadas impersonales. Hablas directamente con quien diseña y programa tu solución para definir alcances, plazos y un precio justo acorde a lo que necesitas.',
    },
  ];

  return (
    <section
      id="nosotros"
      className="py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Founder & Origin Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-neutral-950/15 bg-[#0A0A0C] p-8 text-[#FAFAFA] lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              <ProjectLogo variant="noxus" size="lg" tone="yellow" />
              <div>
                <p className="text-xs font-medium text-neutral-400">
                  Empresa freelance independiente
                </p>
                <h2 className="font-display text-2xl font-extrabold text-[#FACC15]">
                  Noxus Corp
                </h2>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-neutral-200">
              “Creamos tecnología cercana porque entendemos que una buena aplicación o programa de
              computador puede ahorrar horas de esfuerzo y devolver tranquilidad a tu rutina.”
            </p>

            <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                <div>
                  <p className="text-xs text-neutral-400">Creador y fundador</p>
                  <p className="font-semibold text-[#FAFAFA]">Juan Carlos Durán Marín</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                <div>
                  <p className="text-xs text-neutral-400">Fecha de fundación</p>
                  <p className="font-semibold tabular-nums text-[#FAFAFA]">
                    12 de noviembre de 2026
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                <div>
                  <p className="text-xs text-neutral-400">Ubicación</p>
                  <p className="font-semibold text-[#FAFAFA]">Arica, Chile</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Purpose & 3 Pillars */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0A0A0C] text-balance sm:text-4xl">
              ¿Por qué existe Noxus Corp y qué problema ayudamos a resolver?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-900">
              Muchas personas y pequeños negocios se ven obligados a adaptarse a programas genéricos
              que no encajan con su forma de trabajar. En Noxus Corp desarrollamos aplicaciones
              móviles y programas para ordenadores pensados para servir a las personas y darles un
              orden más cómodo, claro y seguro.
            </p>

            <div className="mt-8 space-y-4">
              {pillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-neutral-950/15 bg-[#FFFDF2] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#0A0A0C]">
                    <span className="mr-2 font-mono text-sm font-semibold text-neutral-600 tabular-nums">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-800">
                    {pillar.description}
                  </p>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGoToProjects}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0A0A0C] px-5 py-3 text-xs font-bold text-[#FACC15] transition-colors hover:bg-neutral-800 whitespace-nowrap shrink-0"
              >
                Ver proyectos disponibles
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-950/30 bg-[#FFFDF2] px-5 py-3 text-xs font-bold text-[#0A0A0C] transition-colors hover:bg-white whitespace-nowrap shrink-0"
              >
                Cotizar un proyecto
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
