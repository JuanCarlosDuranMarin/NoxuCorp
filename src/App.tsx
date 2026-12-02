import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, type ActiveSection } from '@/src/components/Navbar';
import { HeroDialogue } from '@/src/components/HeroDialogue';
import { ProjectsCatalog } from '@/src/components/ProjectsCatalog';
import { ProjectDetailView } from '@/src/components/ProjectDetailView';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';
import { PROJECTS_SORTED, type SoftwareProject } from '@/src/data/projects';

interface AppHistoryState {
  section: ActiveSection;
  projectId?: string;
}

function readAppHistoryState(state: unknown): AppHistoryState | null {
  if (typeof state !== 'object' || state === null || !('section' in state)) {
    return null;
  }

  const section = state.section;
  if (
    section !== 'inicio' &&
    section !== 'proyectos' &&
    section !== 'contactos'
  ) {
    return null;
  }

  const projectId = 'projectId' in state ? state.projectId : undefined;
  if (projectId !== undefined && typeof projectId !== 'string') {
    return null;
  }

  return {
    section,
    ...(typeof projectId === 'string' ? { projectId } : {}),
  };
}

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('inicio');
  const [selectedProject, setSelectedProject] = useState<SoftwareProject | null>(
    null
  );
  const [contactPrefill, setContactPrefill] = useState<{
    projectType: string;
    subject: string;
    nonce: number;
  } | null>(null);

  const pageTheme: 'default' | 'purple' =
    selectedProject?.accentTheme === 'purple' ? 'purple' : 'default';

  useEffect(() => {
    const bgHex = pageTheme === 'purple' ? '#2b1250' : '#e09a14';
    document.body.style.backgroundColor = bgHex;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', bgHex);
    }
  }, [pageTheme]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const historyState = readAppHistoryState(event.state);
      if (!historyState) return;

      const project = historyState.projectId
        ? PROJECTS_SORTED.find(({ id }) => id === historyState.projectId) ?? null
        : null;

      setSelectedProject(project);
      setActiveSection(historyState.section);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (section: ActiveSection) => {
    window.history.replaceState({ section }, '', window.location.href);
    setSelectedProject(null);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectProject = (project: SoftwareProject) => {
    const currentHistoryState = readAppHistoryState(window.history.state);
    if (currentHistoryState?.section !== 'proyectos' || currentHistoryState.projectId) {
      window.history.pushState(
        { section: 'proyectos' } satisfies AppHistoryState,
        '',
        window.location.href
      );
    }
    window.history.pushState(
      { section: 'proyectos', projectId: project.id } satisfies AppHistoryState,
      '',
      window.location.href
    );
    setSelectedProject(project);
    setActiveSection('proyectos');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToProjects = () => {
    const currentHistoryState = readAppHistoryState(window.history.state);
    if (currentHistoryState?.projectId) {
      window.history.back();
      return;
    }

    setSelectedProject(null);
    setActiveSection('proyectos');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAskCustomQuoteFromProject = (projectName: string) => {
    const categoryLabel =
      selectedProject?.category === 'movil'
        ? 'Aplicación Móvil'
        : 'Programa para Ordenador';
    window.history.replaceState(
        { section: 'contactos' } satisfies AppHistoryState,
        '',
        window.location.href
    );
    setSelectedProject(null);
    setContactPrefill({
      projectType: categoryLabel,
      subject: `Cotización de adaptación basada en ${projectName}`,
      nonce: Date.now(),
    });
    setActiveSection('contactos');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const viewKey = selectedProject
    ? `project-${selectedProject.id}`
    : `section-${activeSection}`;

  return (
    <div
      className={`relative flex min-h-screen flex-col transition-colors duration-500 ${
        pageTheme === 'purple'
          ? 'bg-[#2b1250] bg-[radial-gradient(ellipse_at_75%_18%,rgba(168,85,247,0.22),transparent_48%),radial-gradient(ellipse_at_12%_75%,rgba(124,58,237,0.24),transparent_52%)] text-white'
          : 'bg-[#e09a14] text-[#171714]'
      }`}
    >
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={pageTheme}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {selectedProject ? (
              <ProjectDetailView
                project={selectedProject}
                onBack={handleBackToProjects}
                onAskCustomQuote={handleAskCustomQuoteFromProject}
              />
            ) : activeSection === 'inicio' ? (
              <HeroDialogue onGoToContact={() => handleNavigate('contactos')} />
            ) : activeSection === 'proyectos' ? (
              <ProjectsCatalog onSelectProject={handleSelectProject} />
            ) : (
              <ContactSection prefill={contactPrefill} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer theme={pageTheme} />
    </div>
  );
}
