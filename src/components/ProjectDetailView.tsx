import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Image as ImageIcon,
  MessageCircle,
  Monitor,
  Play,
  Shield,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { SoftwareProject } from '@/src/data/projects';
import { ProjectLogo } from '@/src/components/ProjectLogo';

interface ProjectDetailViewProps {
  project: SoftwareProject;
  onBack: () => void;
  onAskCustomQuote: (projectName: string) => void;
}

export function ProjectDetailView({
  project,
  onBack,
  onAskCustomQuote,
}: ProjectDetailViewProps) {
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [showPhotoCapture, setShowPhotoCapture] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [iconError, setIconError] = useState(false);
  const [isGuideWrapperOpen, setIsGuideWrapperOpen] = useState(false);
  const [openGuideIds, setOpenGuideIds] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setActiveScreenIdx(0);
    setShowPhotoCapture(false);
    setImgFailed(false);
    setIconError(false);
    setIsGuideWrapperOpen(false);
    setOpenGuideIds([]);
  }, [project.id, project.detailedGuide]);

  const hasVideoModules = project.screenModules.some((m) => Boolean(m.videoSrc));

  const prewrittenMessage = [
    'Hola, Juan Carlos / NOXUCORP.',
    '',
    'Quisiera consultar por la adquisición de este proyecto:',
    '',
    `• Producto: ${
      project.category === 'movil'
        ? 'Aplicación móvil (APK)'
        : 'Programa para ordenador'
    }`,
    `• Nombre: ${project.name}`,
    `• Versión: ${project.version}`,
    '',
    '¿Podrías indicarme el precio y los pasos para realizar el depósito?',
    '',
    'Gracias.',
  ].join('\n');

  const whatsappUrl = `https://wa.me/56956154862?text=${encodeURIComponent(
    prewrittenMessage
  )}`;

  const currentModule =
    project.screenModules[activeScreenIdx] ?? project.screenModules[0];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !currentModule?.videoSrc) return;
    vid.muted = true;
    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }, [currentModule?.videoSrc]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(prewrittenMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const toggleGuideSection = (id: string) => {
    setOpenGuideIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllGuides = () => {
    if (!project.detailedGuide) return;
    setOpenGuideIds(project.detailedGuide.map((sec) => sec.id));
  };

  const collapseAllGuides = () => {
    setOpenGuideIds([]);
  };

  const isPurple = project.accentTheme === 'purple';

  return (
    <section className="min-h-[100svh] px-[5.5vw] pt-[125px] pb-[80px] max-[760px]:px-[6vw] max-[760px]:pt-[115px]">
      <div className="mx-auto w-full max-w-[1160px]">
        {/* Back Navigation */}
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
            isPurple
              ? 'border-purple-300/25 bg-[#1a0b30] text-purple-100 hover:bg-[#261144]'
              : 'border-neutral-950/20 bg-[#FFFDF2] text-[#0A0A0C] hover:bg-white'
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a Proyectos
        </button>

        {/* Main Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Project Identity, Description, Purpose & Interactive Module Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4">
              {project.iconImage && !iconError ? (
                <img
                  src={project.iconImage}
                  alt={`Icono oficial de ${project.name}`}
                  referrerPolicy="no-referrer"
                  onError={() => setIconError(true)}
                  className={`h-16 w-16 shrink-0 rounded-2xl object-contain ring-1 ${
                    isPurple
                      ? 'shadow-[0_14px_34px_-8px_rgba(168,85,247,0.55)] ring-purple-300/30'
                      : 'shadow-[0_12px_28px_-8px_rgba(10,10,12,0.45)] ring-neutral-950/20'
                  }`}
                />
              ) : (
                <ProjectLogo variant={project.logoVariant} size="lg" tone="dark" />
              )}

              <div>
                <div
                  className={`flex flex-wrap items-center gap-2 text-xs font-semibold ${
                    isPurple ? 'text-purple-200' : 'text-neutral-900'
                  }`}
                >
                  <span>{project.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.platforms}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.version}</span>
                </div>
                <h1
                  className={`mt-1 font-display text-3xl font-extrabold tracking-tight text-balance sm:text-5xl ${
                    isPurple ? 'text-white' : 'text-[#0A0A0C]'
                  }`}
                >
                  {project.name}
                </h1>
              </div>
            </div>

            <p
              className={`mt-6 text-base leading-relaxed sm:text-lg ${
                isPurple ? 'text-purple-100/90' : 'text-neutral-900'
              }`}
            >
              {project.fullDescription}
            </p>

            <div
              className={`mt-5 rounded-2xl border p-5 ${
                isPurple
                  ? 'border-purple-300/20 bg-[#1a0b30]'
                  : 'border-neutral-950/15 bg-[#FFFDF2]'
              }`}
            >
              <p
                className={`text-xs font-bold ${
                  isPurple ? 'text-[#d8b4fe]' : 'text-neutral-700'
                }`}
              >
                Enfoque del proyecto
              </p>
              <p
                className={`mt-1.5 text-sm leading-relaxed ${
                  isPurple ? 'text-purple-100/90' : 'text-neutral-900'
                }`}
              >
                {project.purposeNote}
              </p>
            </div>

            {/* Interactive Screen / Video Module Switcher */}
            <div className="mt-6">
              <p
                className={`mb-2.5 text-xs font-bold ${
                  isPurple ? 'text-purple-100' : 'text-neutral-900'
                }`}
              >
                {hasVideoModules
                  ? 'Selecciona un apartado para ver cómo funciona en video:'
                  : 'Cambiar vista dentro del dispositivo animado:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.screenModules.map((mod, idx) => {
                  const active = !showPhotoCapture && activeScreenIdx === idx;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setShowPhotoCapture(false);
                        setActiveScreenIdx(idx);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? isPurple
                            ? 'bg-[#9333ea] text-white shadow-[0_6px_18px_-4px_rgba(168,85,247,0.6)]'
                            : 'bg-[#0A0A0C] text-[#fab327]'
                          : isPurple
                            ? 'border border-purple-300/25 bg-[#1a0b30] text-purple-100 hover:bg-[#2a134c]'
                            : 'border border-neutral-950/20 bg-[#FFFDF2] text-[#0A0A0C] hover:bg-white'
                      }`}
                    >
                      {mod.videoSrc && <Play className="h-3 w-3 shrink-0" />}
                      {mod.tabLabel}
                    </button>
                  );
                })}

                {!hasVideoModules && (
                  <button
                    type="button"
                    onClick={() => setShowPhotoCapture(true)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      showPhotoCapture
                        ? 'bg-[#0A0A0C] text-[#fab327]'
                        : 'border border-neutral-950/20 bg-[#FFFDF2] text-[#0A0A0C] hover:bg-white'
                    }`}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Captura visual
                  </button>
                )}
              </div>

              {/* Active Module Explanation Box */}
              {currentModule.moduleDescription && (
                <div
                  className={`mt-4 rounded-2xl border p-5 ${
                    isPurple
                      ? 'border-purple-300/25 bg-[#150826] text-white'
                      : 'border-neutral-950/15 bg-[#0A0A0C] text-[#FAFAFA]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      className={`font-display text-base font-bold ${
                        isPurple ? 'text-[#d8b4fe]' : 'text-[#fab327]'
                      }`}
                    >
                      {currentModule.screenTitle}
                    </h2>
                    <span
                      className={`text-[11px] font-semibold ${
                        isPurple ? 'text-purple-300/80' : 'text-neutral-400'
                      }`}
                    >
                      {currentModule.screenSubtitle}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPurple ? 'text-purple-100/90' : 'text-neutral-200'
                    }`}
                  >
                    {currentModule.moduleDescription}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Animated Floating 3D Phone or Desktop Monitor */}
          <div className="flex flex-col items-center justify-center py-2 lg:col-span-6">
            {project.category === 'movil' ? (
              <div className="flex flex-col items-center">
                <div className="animate-float-phone relative w-[320px] sm:w-[356px]">
                  {/* Futuristic 3D Smartphone Chassis */}
                  <div
                    className={`rounded-[2.45rem] border-[4px] bg-[#0A0A0C] p-2.5 ${
                      isPurple
                        ? 'border-[#3b2063] shadow-[0_32px_72px_-12px_rgba(147,51,234,0.5)]'
                        : 'border-[#1F2026] shadow-[0_32px_60px_-15px_rgba(10,10,12,0.55)]'
                    }`}
                  >
                    {/* Inside Phone Screen */}
                    <div
                      className={`relative overflow-hidden rounded-[1.85rem] border border-white/10 bg-[#0e0717] text-[#FAFAFA] ${
                        currentModule.videoSrc
                          ? 'aspect-[540/1148] w-full'
                          : 'h-[520px] sm:h-[550px]'
                      }`}
                    >
                      {currentModule.videoSrc ? (
                        <video
                          ref={videoRef}
                          key={currentModule.videoSrc}
                          src={currentModule.videoSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="auto"
                          disablePictureInPicture
                          disableRemotePlayback
                          onContextMenu={(e) => e.preventDefault()}
                          onCanPlay={(e) => {
                            const el = e.currentTarget;
                            el.muted = true;
                            el.play().catch(() => {});
                          }}
                          aria-label={`Demostración en video de ${currentModule.tabLabel} en ${project.name}`}
                          className="pointer-events-none block h-full w-full select-none bg-[#0e0717] object-cover"
                        />
                      ) : showPhotoCapture ? (
                        <div className="relative h-full w-full">
                          {!imgFailed ? (
                            <img
                              src={project.previewImage}
                              alt={`Captura interna de ${project.name}`}
                              referrerPolicy="no-referrer"
                              onError={() => setImgFailed(true)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                              <Smartphone className="mb-2 h-8 w-8 text-[#fab327]" />
                              <p className="text-sm font-bold">{project.name}</p>
                            </div>
                          )}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
                            <p className="text-xs font-bold text-[#fab327]">
                              Vista previa de interfaz
                            </p>
                            <p className="text-[11px] text-neutral-300">
                              {project.name} · {project.version}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full flex-col justify-between p-4">
                          <div>
                            {/* App Header inside Phone */}
                            <div className="flex items-center justify-between border-b border-white/10 pb-3">
                              <div className="flex items-center gap-2.5">
                                <ProjectLogo
                                  variant={project.logoVariant}
                                  size="sm"
                                  tone="yellow"
                                />
                                <div>
                                  <p className="font-display text-sm font-bold text-white">
                                    {project.name}
                                  </p>
                                  <p className="text-[11px] text-[#fab327]">
                                    {currentModule.screenTitle}
                                  </p>
                                </div>
                              </div>
                              <span className="font-mono text-[10px] text-neutral-400 tabular-nums">
                                v{project.version.replace(/[^\d.]/g, '')}
                              </span>
                            </div>

                            <p className="mt-3 text-xs text-neutral-400">
                              {currentModule.screenSubtitle}
                            </p>

                            {/* Interactive Module Cards inside Phone */}
                            <div className="mt-3 space-y-2.5">
                              {currentModule.highlights.map((item) => (
                                <div
                                  key={item.label}
                                  className="rounded-xl border border-white/10 bg-[#1B1C22] p-3"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-neutral-400">
                                      {item.label}
                                    </span>
                                    <span className="font-display text-sm font-bold text-[#fab327] tabular-nums">
                                      {item.value}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-neutral-200">
                                    {item.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#fab327] p-3 text-[#0A0A0C]">
                            <p className="text-[11px] font-bold">
                              Desarrollado por NOXUCORP
                            </p>
                            <p className="text-[11px] text-neutral-800">
                              Orden simple desde tu teléfono
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {currentModule.videoSrc && (
                  <p
                    className={`mt-5 text-center text-xs font-semibold ${
                      isPurple ? 'text-purple-200' : 'text-[#171714]/80'
                    }`}
                  >
                    Video real de la APK ·{' '}
                    <span
                      className={`font-bold ${
                        isPurple ? 'text-white' : 'text-[#0A0A0C]'
                      }`}
                    >
                      {currentModule.tabLabel}
                    </span>
                  </p>
                )}
              </div>
            ) : (
              /* Animated Floating Desktop Monitor for Computer Programs */
              <div className="animate-float-desktop w-full max-w-[540px]">
                <div className="rounded-2xl border-[5px] border-[#1F2026] bg-[#0A0A0C] p-3 shadow-[0_32px_60px_-15px_rgba(10,10,12,0.55)]">
                  {/* Window Top Bar */}
                  <div className="mb-2.5 flex items-center justify-between border-b border-white/10 px-2 pb-2">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-3.5 w-3.5 text-[#fab327]" />
                      <span className="text-xs font-semibold text-neutral-200">
                        {project.name} — Escritorio
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-neutral-400 tabular-nums">
                      {project.platforms}
                    </span>
                  </div>

                  {/* Inside Monitor Screen */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#121318] text-[#FAFAFA]">
                    {showPhotoCapture ? (
                      <div className="relative h-full w-full">
                        {!imgFailed ? (
                          <img
                            src={project.previewImage}
                            alt={`Captura de escritorio de ${project.name}`}
                            referrerPolicy="no-referrer"
                            onError={() => setImgFailed(true)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                            <Monitor className="mb-2 h-8 w-8 text-[#fab327]" />
                            <p className="text-sm font-bold">{project.name}</p>
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                          <p className="text-xs font-bold text-[#fab327]">
                            Captura de entorno de escritorio
                          </p>
                          <p className="text-[11px] text-neutral-300">
                            {project.name} · {project.version}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="grid h-full grid-cols-12">
                        {/* Desktop Sidebar */}
                        <div className="col-span-4 flex flex-col justify-between border-r border-white/10 bg-[#0D0E12] p-3.5">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <ProjectLogo
                                variant={project.logoVariant}
                                size="sm"
                                tone="yellow"
                              />
                              <span className="truncate font-display text-xs font-bold text-white">
                                {project.name}
                              </span>
                            </div>

                            <div className="mt-5 space-y-1.5">
                              {project.screenModules.map((mod, idx) => (
                                <button
                                  key={mod.id}
                                  type="button"
                                  onClick={() => setActiveScreenIdx(idx)}
                                  className={`w-full cursor-pointer rounded-lg px-2.5 py-2 text-left text-[11px] font-semibold transition-colors ${
                                    activeScreenIdx === idx
                                      ? 'bg-[#fab327] text-[#0A0A0C]'
                                      : 'text-neutral-300 hover:bg-white/5'
                                  }`}
                                >
                                  {mod.tabLabel}
                                </button>
                              ))}
                            </div>
                          </div>

                          <p className="text-[10px] text-neutral-500">
                            NOXUCORP · Arica
                          </p>
                        </div>

                        {/* Desktop Workspace Panel */}
                        <div className="col-span-8 flex flex-col justify-between p-4">
                          <div>
                            <p className="font-display text-sm font-bold text-[#fab327]">
                              {currentModule.screenTitle}
                            </p>
                            <p className="text-[11px] text-neutral-400">
                              {currentModule.screenSubtitle}
                            </p>

                            <div className="mt-3 space-y-2">
                              {currentModule.highlights.map((item) => (
                                <div
                                  key={item.label}
                                  className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#1B1C22] px-3 py-2"
                                >
                                  <div>
                                    <p className="text-xs font-semibold text-white">
                                      {item.label}
                                    </p>
                                    <p className="text-[10px] text-neutral-400">
                                      {item.detail}
                                    </p>
                                  </div>
                                  <span className="font-mono text-xs font-bold text-[#fab327] tabular-nums">
                                    {item.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-neutral-400">
                            <span>Ejecución estable local</span>
                            <span className="font-semibold text-[#fab327]">
                              Listo para instalar
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Monitor Stand */}
                <div className="mx-auto h-6 w-20 bg-[#1F2026]" />
                <div className="mx-auto h-2 w-40 rounded-full bg-[#0A0A0C]" />
              </div>
            )}
          </div>
        </div>

        {/* How It Works Section */}
        <div
          className={`mt-16 border-t pt-12 ${
            isPurple ? 'border-purple-300/20' : 'border-neutral-950/15'
          }`}
        >
          <h2
            className={`font-display text-2xl font-extrabold sm:text-3xl ${
              isPurple ? 'text-white' : 'text-[#0A0A0C]'
            }`}
          >
            ¿Cómo funciona {project.name} y qué apartados incluye?
          </h2>
          <p
            className={`mt-2 max-w-2xl text-sm leading-relaxed sm:text-base ${
              isPurple ? 'text-purple-100/85' : 'text-neutral-900'
            }`}
          >
            Cada módulo fue diseñado para que cualquier persona pueda utilizarlo de forma intuitiva,
            manteniendo sus registros ordenados y protegidos.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.howItWorks.map((step) => (
              <div
                key={step.step}
                className={`rounded-2xl border p-6 ${
                  isPurple
                    ? 'border-purple-300/20 bg-[#1a0b30]'
                    : 'border-neutral-950/15 bg-[#FFFDF2]'
                }`}
              >
                <p
                  className={`font-mono text-sm font-bold tabular-nums ${
                    isPurple ? 'text-[#c084fc]' : 'text-neutral-600'
                  }`}
                >
                  {step.step}
                </p>
                <h3
                  className={`mt-2 font-display text-lg font-bold ${
                    isPurple ? 'text-white' : 'text-[#0A0A0C]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isPurple ? 'text-purple-100/85' : 'text-neutral-800'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Expandable / Collapsible Outer Guide Wrapper -> Nested Sections A–G */}
          {project.detailedGuide && project.detailedGuide.length > 0 && (
            <div
              className={`mt-10 overflow-hidden rounded-2xl border ${
                isPurple
                  ? 'border-purple-300/25 bg-[#1a0b30]'
                  : 'border-neutral-950/15 bg-[#FFFDF2]'
              }`}
            >
              <button
                type="button"
                onClick={() => setIsGuideWrapperOpen((prev) => !prev)}
                aria-expanded={isGuideWrapperOpen}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-6 ${
                  isPurple ? 'hover:bg-[#241042]' : 'hover:bg-white'
                }`}
              >
                <div>
                  <h3
                    className={`font-display text-xl font-extrabold sm:text-2xl ${
                      isPurple ? 'text-white' : 'text-[#0A0A0C]'
                    }`}
                  >
                    Secciones y funcionalidades paso a paso
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      isPurple ? 'text-purple-200/85' : 'text-neutral-700'
                    }`}
                  >
                    Revisa la guía paso a paso para orientarte en el uso de la aplicación.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`hidden text-xs font-bold sm:inline whitespace-nowrap ${
                      isPurple ? 'text-[#d8b4fe]' : 'text-[#0A0A0C]'
                    }`}
                  >
                    {isGuideWrapperOpen ? 'Ocultar guía' : 'Desplegar guía'}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      isPurple ? 'text-purple-200' : 'text-[#0A0A0C]'
                    } ${isGuideWrapperOpen ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isGuideWrapperOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`border-t p-5 sm:p-6 ${
                        isPurple
                          ? 'border-purple-300/15 bg-[#140826]'
                          : 'border-neutral-950/10 bg-[#f9f6ea]'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p
                          className={`text-sm font-medium ${
                            isPurple ? 'text-purple-100/90' : 'text-neutral-800'
                          }`}
                        >
                          Despliega cada apartado para conocer en detalle cómo operar todas las
                          herramientas de {project.name}.
                        </p>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={expandAllGuides}
                            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                              isPurple
                                ? 'border-purple-300/25 bg-[#1a0b30] text-purple-100 hover:bg-[#2a134c]'
                                : 'border-neutral-950/20 bg-[#FFFDF2] text-[#0A0A0C] hover:bg-white'
                            }`}
                          >
                            Expandir todos
                          </button>
                          <button
                            type="button"
                            onClick={collapseAllGuides}
                            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                              isPurple
                                ? 'border-purple-300/25 bg-[#1a0b30] text-purple-100 hover:bg-[#2a134c]'
                                : 'border-neutral-950/20 bg-[#FFFDF2] text-[#0A0A0C] hover:bg-white'
                            }`}
                          >
                            Contraer todos
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 space-y-3">
                        {project.detailedGuide.map((section) => {
                          const isOpen = openGuideIds.includes(section.id);
                          return (
                            <div
                              key={section.id}
                              className={`overflow-hidden rounded-2xl border ${
                                isPurple
                                  ? 'border-purple-300/20 bg-[#1a0b30]'
                                  : 'border-neutral-950/15 bg-[#FFFDF2]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => toggleGuideSection(section.id)}
                                aria-expanded={isOpen}
                                className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                                  isPurple ? 'hover:bg-[#241042]' : 'hover:bg-white'
                                }`}
                              >
                                <div className="flex items-center gap-3.5">
                                  <span
                                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                                      isPurple
                                        ? 'bg-[#9333ea] text-white'
                                        : 'bg-[#0A0A0C] text-[#fab327]'
                                    }`}
                                  >
                                    {section.code}
                                  </span>
                                  <div>
                                    <p
                                      className={`font-display text-base font-bold sm:text-lg ${
                                        isPurple ? 'text-white' : 'text-[#0A0A0C]'
                                      }`}
                                    >
                                      {section.title}
                                    </p>
                                    <p
                                      className={`text-xs sm:text-sm ${
                                        isPurple
                                          ? 'text-purple-200/80'
                                          : 'text-neutral-600'
                                      }`}
                                    >
                                      {section.subtitle}
                                    </p>
                                  </div>
                                </div>

                                <ChevronDown
                                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                                    isPurple ? 'text-purple-200' : 'text-[#0A0A0C]'
                                  } ${isOpen ? 'rotate-180' : ''}`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{
                                      duration: 0.25,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="overflow-hidden"
                                  >
                                    <div
                                      className={`grid grid-cols-1 gap-4 border-t p-5 md:grid-cols-2 sm:p-6 ${
                                        isPurple
                                          ? 'border-purple-300/15 bg-[#130724]'
                                          : 'border-neutral-950/10 bg-[#f9f6ea]'
                                      }`}
                                    >
                                      {section.steps.map((st) => (
                                        <div
                                          key={`${section.id}-${st.step}`}
                                          className={`rounded-xl border p-4 ${
                                            isPurple
                                              ? 'border-purple-300/15 bg-[#1d0c36]'
                                              : 'border-neutral-950/10 bg-white'
                                          }`}
                                        >
                                          <p
                                            className={`font-mono text-xs font-bold tabular-nums ${
                                              isPurple
                                                ? 'text-[#c084fc]'
                                                : 'text-neutral-500'
                                            }`}
                                          >
                                            {st.step}
                                          </p>
                                          <h4
                                            className={`mt-1 font-display text-sm font-bold sm:text-base ${
                                              isPurple ? 'text-white' : 'text-[#0A0A0C]'
                                            }`}
                                          >
                                            {st.title}
                                          </h4>
                                          <p
                                            className={`mt-1.5 text-sm leading-relaxed ${
                                              isPurple
                                                ? 'text-purple-100/85'
                                                : 'text-neutral-700'
                                            }`}
                                          >
                                            {st.description}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Technical & Corporate Highlights */}
          {project.technicalHighlights && project.technicalHighlights.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.technicalHighlights.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-5 ${
                    isPurple
                      ? 'border-purple-300/20 bg-[#150826] text-white'
                      : 'border-neutral-950/15 bg-[#171714] text-[#fffef9]'
                  }`}
                >
                  <p
                    className={`font-display text-sm font-bold ${
                      isPurple ? 'text-[#d8b4fe]' : 'text-[#fab327]'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                      isPurple ? 'text-purple-100/85' : 'text-neutral-300'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Acquisition & WhatsApp Payment Section (+56 9 5615 4862) */}
        <div
          className={`mt-12 rounded-2xl border p-6 sm:p-8 ${
            isPurple
              ? 'border-purple-300/25 bg-[#130724] text-white shadow-[0_24px_60px_-20px_rgba(147,51,234,0.4)]'
              : 'border-neutral-950/20 bg-[#0A0A0C] text-[#FAFAFA]'
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div
                className={`flex items-center gap-2 text-xs font-bold ${
                  isPurple ? 'text-[#d8b4fe]' : 'text-[#fab327]'
                }`}
              >
                <Shield className="h-4 w-4" />
                <span>
                  Adquisición directa de {project.name} vía WhatsApp
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Obtén {project.name} ({project.platforms}) en su última versión
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isPurple ? 'text-purple-100/85' : 'text-neutral-300'
                }`}
              >
                Gestionamos la entrega de{' '}
                <strong className="text-white">{project.name}</strong> de forma
                personalizada por chat de WhatsApp al{' '}
                <strong
                  className={`font-mono tabular-nums ${
                    isPurple ? 'text-[#d8b4fe]' : 'text-[#fab327]'
                  }`}
                >
                  +56 9 5615 4862
                </strong>
                . Te enviaremos el valor privado de la última versión; una vez realizado el
                depósito y enviada la captura del comprobante, te entregamos la aplicación lista
                para instalar y usar.
              </p>

              {/* Preview of Pre-written Message */}
              <div
                className={`mt-5 rounded-xl border p-4 ${
                  isPurple
                    ? 'border-purple-300/20 bg-[#1d0c36]'
                    : 'border-white/10 bg-[#14151A]'
                }`}
              >
                <p
                  className={`text-[11px] font-semibold ${
                    isPurple ? 'text-purple-300' : 'text-neutral-400'
                  }`}
                >
                  Mensaje preescrito para adquirir {project.name} por WhatsApp:
                </p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-neutral-100">
                  {prewrittenMessage}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition-colors whitespace-nowrap ${
                  isPurple
                    ? 'bg-[#9333ea] text-white hover:bg-[#a855f7]'
                    : 'bg-[#fab327] text-[#0A0A0C] hover:bg-[#FDE047]'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                Adquirir {project.name} por WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-3 text-xs font-semibold text-white transition-colors whitespace-nowrap ${
                  isPurple
                    ? 'border-purple-300/25 bg-white/5 hover:bg-purple-400/15'
                    : 'border-white/20 bg-white/5 hover:bg-white/10'
                }`}
              >
                {copiedMessage ? (
                  <>
                    <Check
                      className={`h-4 w-4 ${
                        isPurple ? 'text-[#d8b4fe]' : 'text-[#fab327]'
                      }`}
                    />
                    Mensaje preescrito copiado
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copiar mensaje preescrito
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onAskCustomQuote(project.name)}
                className={`inline-flex w-full cursor-pointer items-center justify-center rounded-xl border border-transparent px-4 py-2.5 text-xs font-semibold underline-offset-4 hover:underline whitespace-nowrap ${
                  isPurple
                    ? 'text-purple-200 hover:text-[#d8b4fe]'
                    : 'text-neutral-300 hover:text-[#fab327]'
                }`}
              >
                ¿Prefieres cotizar una adaptación por correo?
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
