import { useMemo, useState } from 'react';
import { Monitor, Search, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DESKTOP_PROJECTS_SORTED,
  MOBILE_PROJECTS_SORTED,
  type SoftwareProject,
} from '@/src/data/projects';
import { ProjectLogo } from '@/src/components/ProjectLogo';

type FilterMode = 'todos' | 'movil' | 'escritorio';

interface ProjectsCatalogProps {
  onSelectProject: (project: SoftwareProject) => void;
}

export function ProjectsCatalog({ onSelectProject }: ProjectsCatalogProps) {
  const [filter, setFilter] = useState<FilterMode>('todos');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredMobile = useMemo(() => {
    if (filter === 'escritorio') return [];
    return MOBILE_PROJECTS_SORTED.filter(
      (p) =>
        !normalizedQuery ||
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  }, [filter, normalizedQuery]);

  const filteredDesktop = useMemo(() => {
    if (filter === 'movil') return [];
    return DESKTOP_PROJECTS_SORTED.filter(
      (p) =>
        !normalizedQuery ||
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  }, [filter, normalizedQuery]);

  const showMobileSection = filter !== 'escritorio' && filteredMobile.length > 0;
  const showDesktopSection =
    filter !== 'movil' &&
    (filteredDesktop.length > 0 ||
      (DESKTOP_PROJECTS_SORTED.length === 0 && !normalizedQuery));
  const isEmptySearch =
    Boolean(normalizedQuery) &&
    filteredMobile.length === 0 &&
    filteredDesktop.length === 0;

  return (
    <section
      id="proyectos"
      className="min-h-[100svh] px-[5.5vw] pt-[130px] pb-[80px] max-[760px]:px-[6vw] max-[760px]:pt-[120px]"
    >
      <div className="mx-auto w-full max-w-[1160px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold tracking-wide text-[#171714]/80">
              Catálogo ordenado alfabéticamente (A–Z)
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#171714] text-balance sm:text-4xl">
              Proyectos
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#171714]/85">
              Explora nuestras aplicaciones móviles y programas que tenemos para ti. Adquiere alguno
              de ellos por medio de WhatsApp.
            </p>
          </motion.div>

          {/* Filtros y búsqueda */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              className="inline-flex items-center gap-1 rounded-xl border border-[#171714]/15 bg-[#171714] p-1"
              role="group"
              aria-label="Filtrar proyectos por categoría"
            >
              {[
                { id: 'todos', label: 'Todos' },
                { id: 'movil', label: 'Apps Móviles' },
                { id: 'escritorio', label: 'Programas PC' },
              ].map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as FilterMode)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#fab327] text-[#171714]'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-600" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar proyecto..."
                aria-label="Buscar proyecto por nombre"
                className="w-full rounded-xl border border-[#171714]/20 bg-[#fffef9] py-2 pr-3 pl-9 text-sm text-[#171714] placeholder:text-neutral-500 focus:border-[#171714] focus:outline-none sm:w-52"
              />
            </div>
          </div>
        </div>

        {isEmptySearch ? (
          <div className="mt-10 rounded-2xl border border-[#171714]/15 bg-[#fffef9] p-10 text-center">
            <p className="font-display text-lg font-bold text-[#171714]">
              No encontramos proyectos con “{query}”
            </p>
            <p className="mt-1 text-sm text-neutral-700">
              Prueba otro término o restablece el filtro para ver todo el catálogo ordenado de la A a la Z.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('todos');
                setQuery('');
              }}
              className="mt-4 cursor-pointer rounded-lg bg-[#171714] px-4 py-2 text-xs font-bold text-[#fab327]"
            >
              Mostrar todos los proyectos
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {/* Aplicaciones Móviles (A-Z) */}
            {showMobileSection && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#171714]/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="h-5 w-5 text-[#171714]" />
                    <h2 className="font-display text-2xl font-bold text-[#171714]">
                      Aplicaciones Móviles
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#171714]/75 tabular-nums">
                    Orden alfabético A–Z · {filteredMobile.length}{' '}
                    {filteredMobile.length === 1 ? 'proyecto' : 'proyectos'}
                  </span>
                </div>

                <div className="flex flex-col gap-5">
                  {filteredMobile.map((project, idx) => (
                    <HorizontalProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      onSelect={onSelectProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Programas para Ordenadores (A-Z) */}
            {showDesktopSection && (
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#171714]/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <Monitor className="h-5 w-5 text-[#171714]" />
                    <h2 className="font-display text-2xl font-bold text-[#171714]">
                      Programas para Ordenadores
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#171714]/75 tabular-nums">
                    {filteredDesktop.length > 0
                      ? `Orden alfabético A–Z · ${filteredDesktop.length} ${
                          filteredDesktop.length === 1 ? 'proyecto' : 'proyectos'
                        }`
                      : 'Próximamente'}
                  </span>
                </div>

                {filteredDesktop.length > 0 ? (
                  <div className="flex flex-col gap-5">
                    {filteredDesktop.map((project, idx) => (
                      <HorizontalProjectCard
                        key={project.id}
                        project={project}
                        index={idx}
                        onSelect={onSelectProject}
                      />
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.12 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-start gap-4 rounded-2xl border border-[#171714]/15 bg-[#171714] p-7 text-[#fffef9] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-neutral-900 text-[#fab327]">
                        <Monitor className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-white">
                          Aún no están disponibles
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-neutral-300">
                          Por el momento no hay programas para ordenadores publicados. Pronto
                          sumaremos nuevas herramientas de escritorio desarrolladas por NOXUCORP.
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-xs font-bold tracking-wide text-[#fab327] uppercase whitespace-nowrap shrink-0">
                      Próximamente
                    </span>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

interface HorizontalProjectCardProps {
  project: SoftwareProject;
  index: number;
  onSelect: (project: SoftwareProject) => void;
}

function HorizontalProjectCard({
  project,
  index,
  onSelect,
}: HorizontalProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const [iconError, setIconError] = useState(false);

  const projectTypeLabel =
    project.category === 'movil' ? 'Aplicación móvil' : 'Programa';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#171714]/15 bg-[#171714] text-left text-[#fffef9] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#625000] md:flex-row"
    >
      {/* Lado izquierdo: Imagen o icono de la aplicación */}
      <div
        className={`relative h-56 w-full shrink-0 overflow-hidden md:h-auto md:w-72 lg:w-80 ${
          project.iconImage
            ? 'flex items-center justify-center bg-gradient-to-br from-[#190d29] via-[#10081c] to-[#171714] p-6'
            : 'bg-neutral-900'
        }`}
      >
        {!imgError ? (
          project.iconImage ? (
            <img
              src={project.iconImage}
              alt={`Icono oficial de ${project.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-36 w-36 rounded-[28px] object-contain shadow-[0_18px_42px_-12px_rgba(168,85,247,0.5)] ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <img
              src={project.previewImage}
              alt={`Vista de ${project.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-950 p-6 text-center">
            <ProjectLogo variant={project.logoVariant} size="md" tone="yellow" />
            <p className="mt-2 text-xs font-semibold text-[#fab327]">
              {project.name}
            </p>
          </div>
        )}
      </div>

      {/* Lado derecho: Arriba título + descripción, abajo a la derecha el tipo de proyecto */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center gap-3">
            {project.iconImage && !iconError ? (
              <img
                src={project.iconImage}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setIconError(true)}
                className="h-10 w-10 shrink-0 rounded-xl object-contain ring-1 ring-white/15"
              />
            ) : (
              <ProjectLogo variant={project.logoVariant} size="sm" tone="yellow" />
            )}
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#fab327]">
              {project.name}
            </h3>
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {project.shortDescription}
          </p>
        </div>

        {/* Esquina inferior derecha: tipo de proyecto */}
        <div className="mt-6 flex items-end justify-end border-t border-white/10 pt-3.5">
          <span className="font-display text-xs font-bold tracking-wide text-[#fab327] uppercase">
            {projectTypeLabel}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
