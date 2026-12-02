import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar, type ActiveSection } from '@/src/components/Navbar';
import { HeroDialogue } from '@/src/components/HeroDialogue';
import { ProjectsCatalog } from '@/src/components/ProjectsCatalog';
import { ProjectDetailView } from '@/src/components/ProjectDetailView';
import { ContactSection } from '@/src/components/ContactSection';
import { Footer } from '@/src/components/Footer';
import type { SoftwareProject } from '@/src/data/projects';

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

  const handleNavigate = (section: ActiveSection) => {
    setSelectedProject(null);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectProject = (project: SoftwareProject) => {
    setSelectedProject(project);
    setActiveSection('proyectos');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
    setActiveSection('proyectos');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleAskCustomQuoteFromProject = (projectName: string) => {
    const categoryLabel =
      selectedProject?.category === 'movil'
        ? 'Aplicación Móvil'
        : 'Programa para Ordenador';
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
