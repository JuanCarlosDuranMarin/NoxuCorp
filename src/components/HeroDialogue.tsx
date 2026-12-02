import { motion, useReducedMotion } from 'motion/react';
import { NoxuCube3D } from '@/src/components/NoxuCube3D';

interface HeroDialogueProps {
  onGoToContact: () => void;
}

export function HeroDialogue({ onGoToContact }: HeroDialogueProps) {
  const shouldReduceMotion = useReducedMotion();

  const textHidden = shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 };
  const textVisible = { opacity: 1, y: 0 };
  const viewportConfig = { once: false, amount: 0.18 } as const;

  return (
    <div>
      {/* Hero Section */}
      <section
        id="inicio"
        className="relative isolate flex min-h-[min(800px,100svh)] items-center overflow-hidden px-[5.5vw] pt-[140px] pb-[88px] max-[760px]:min-h-[890px] max-[760px]:items-start max-[760px]:px-[6vw] max-[760px]:pt-[135px] max-[760px]:pb-[75px] max-[420px]:min-h-[940px]"
        style={{
          background:
            'radial-gradient(ellipse at 80% 47%, rgba(250,179,39,.25), transparent 36%), radial-gradient(ellipse at 9% 12%, rgba(255,209,102,.28), transparent 34%), #e09a14',
        }}
      >
        {/* Anillos orbitales de fondo */}
        <div
          aria-hidden="true"
          className="noxu-orbit pointer-events-none absolute -top-[18vw] right-[9%] -z-10 h-[35vw] min-h-[300px] w-[35vw] min-w-[300px] rounded-full border border-[#171714]/12 blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="noxu-orbit-reverse pointer-events-none absolute -right-[15vw] -bottom-[20vw] -z-10 h-[50vw] min-h-[300px] w-[50vw] min-w-[300px] rounded-full border border-[#171714]/12 blur-[1px]"
        />

        <div className="hero-content relative mx-auto w-full max-w-[1160px]">
          <div className="hero-copy relative z-[2] w-[min(57%,620px)] max-[760px]:w-full">
            <motion.h1
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3.5 max-w-[590px] text-[clamp(0.98rem,1.25vw,1.08rem)] font-extrabold leading-[1.8] text-[#171714] max-[760px]:max-w-[560px] max-[760px]:text-[0.96rem]"
            >
              ¡Bienvenidos a la página oficial de NOXUCORP!
            </motion.h1>

            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 max-w-[590px] text-[clamp(0.98rem,1.25vw,1.08rem)] leading-[1.8] text-[#171714]/85 max-[760px]:max-w-[560px] max-[760px]:text-[0.96rem]"
            >
              Somos un estudio freelance de tecnología independiente dedicado a transformar ideas en
              soluciones prácticas para tu día a día. Desarrollamos software diseñado a medida para
              distintos públicos: desde aplicaciones intuitivas para gestionar tus finanzas
              personales, hasta videojuegos interactivos para disfrutar con familia y amigos.
            </motion.p>

            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 max-w-[590px] text-[clamp(0.98rem,1.25vw,1.08rem)] leading-[1.8] text-[#171714]/85 max-[760px]:max-w-[560px] max-[760px]:text-[0.96rem]"
            >
              Nuestro objetivo es hacerte la vida más fácil con software creado para ti. Si te gusta
              nuestro trabajo, puedes apoyarnos siguiéndonos en redes sociales o realizando una
              donación. ¡Gracias por visitarnos!
            </motion.p>
          </div>

          {/* Cubo 3D NOXUCORP con esquinas redondeadas selladas */}
          <div className="hero-logo absolute top-1/2 right-[1.5%] -translate-y-1/2 max-[760px]:top-auto max-[760px]:right-1/2 max-[760px]:bottom-[25px] max-[760px]:translate-x-1/2 max-[760px]:translate-y-0">
            <NoxuCube3D />
          </div>
        </div>

        <a
          href="#idea"
          className="absolute right-[5.5vw] bottom-[29px] flex items-center gap-[11px] text-[0.67rem] font-bold tracking-[0.15em] text-[#171714]/75 uppercase no-underline after:h-px after:w-[34px] after:bg-current max-[760px]:right-[6vw] max-[760px]:bottom-[22px]"
        >
          Desliza
        </a>
      </section>

      {/* ¿Tienes una idea? */}
      <section
        id="idea"
        className="bg-[#e09a14] px-[5.5vw] py-[104px] max-[760px]:px-[6vw] max-[760px]:py-[80px]"
      >
        <div className="mx-auto w-full max-w-[1160px]">
          <div className="max-w-[760px]">
            <motion.h2
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-[18px] font-display text-[clamp(1.9rem,4vw,3.15rem)] leading-[1.08] font-extrabold tracking-[-0.045em] text-[#171714] text-balance"
            >
              ¿Tienes una idea y quieres hacerla realidad?
            </motion.h2>

            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 max-w-[720px] text-[clamp(1rem,1.5vw,1.12rem)] leading-[1.8] text-[#171714]"
            >
              Ponte en contacto con nuestro equipo de soporte y sé el próximo en tener tu propio
              software a medida: totalmente privado, seguro y diseñado para ti.
            </motion.p>

            <motion.div
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 rounded-[4px] border border-[#171714] bg-white px-[22px] text-[0.9rem] font-bold text-[#171714] transition-all duration-200 hover:-translate-y-[3px] hover:bg-[#171714] hover:text-white whitespace-nowrap"
              >
                Contáctanos{' '}
                <span aria-hidden="true" className="text-[1.2rem] leading-none">
                  ↗
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Datos del fundador y redes sociales */}
      <section
        id="fundador"
        className="flex min-h-[min(420px,55svh)] items-center bg-[#e09a14] px-[5.5vw] py-[80px] max-[760px]:px-[6vw]"
      >
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Izquierda: Datos ordenados */}
          <div className="grid gap-3 text-left">
            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="m-0 text-[clamp(1rem,1.6vw,1.22rem)] leading-[1.6] text-[#171714]"
            >
              <strong className="font-extrabold tracking-[0.035em]">EMPRESA:</strong> NOXUCORP
            </motion.p>
            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="m-0 text-[clamp(1rem,1.6vw,1.22rem)] leading-[1.6] text-[#171714]"
            >
              <strong className="font-extrabold tracking-[0.035em]">FUNDADOR:</strong> Juan Carlos
              Duran Marin
            </motion.p>
            <motion.p
              initial={textHidden}
              whileInView={textVisible}
              viewport={viewportConfig}
              transition={{ duration: 0.48, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="m-0 text-[clamp(1rem,1.6vw,1.22rem)] leading-[1.6] text-[#171714]"
            >
              <strong className="font-extrabold tracking-[0.035em]">SEDE:</strong> Arica, Chile
            </motion.p>
          </div>

          {/* Derecha: Redes sociales uno al lado del otro con icono */}
          <motion.div
            initial={textHidden}
            whileInView={textVisible}
            viewport={viewportConfig}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start gap-3 md:items-end"
          >
            <p className="m-0 text-xs font-extrabold tracking-[0.12em] text-[#171714]/80 uppercase">
              Redes sociales
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="https://www.instagram.com/noxucorp/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de NOXUCORP (@noxucorp)"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#171714]/20 bg-[#171714] px-4 py-3 text-sm font-bold text-[#fffef9] transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-[#fab327] whitespace-nowrap shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@noxucorp</span>
              </a>

              <a
                href="https://github.com/JuanCarlosDuranMarin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Juan Carlos Duran Marin"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#171714]/20 bg-[#171714] px-4 py-3 text-sm font-bold text-[#fffef9] transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-[#fab327] whitespace-nowrap shrink-0"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                  />
                </svg>
                <span>JuanCarlosDuranMarin</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
