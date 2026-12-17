import { useEffect, useMemo, useState } from 'react';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MicroLabSection } from './components/MicroLabSection';
import { Navbar } from './components/Navbar';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { SmartInsightsSection } from './components/SmartInsightsSection';
import { WorkSection } from './components/WorkSection';
import { CREDENTIALS, PROJECTS } from './data/portfolioData';
import { Project, TrackCategory } from './types/portfolio';
import {
  filterAndOrderProjects,
  generateExecutiveBriefMarkdown,
  parsePortfolioParams
} from './utils/portfolioLogic';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const initialParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return { track: 'all' as TrackCategory, role: '', org: '', projectId: '', autostart: false };
    }
    return parsePortfolioParams(window.location.search);
  }, []);

  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [targetOrg, setTargetOrg] = useState(initialParams.org);
  const [selectedProject, setSelectedProject] = useState<Project | null>(() => {
    if (!initialParams.projectId) return null;
    return PROJECTS.find((p) => p.id === initialParams.projectId) || null;
  });
  const [briefCopied, setBriefCopied] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const filteredProjects = useMemo(
    () => filterAndOrderProjects(PROJECTS, 'all', searchQuery),
    [searchQuery]
  );

  const handleExplorePortfolio = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyBrief = async () => {
    const markdown = generateExecutiveBriefMarkdown(
      PROJECTS,
      CREDENTIALS,
      initialParams.track,
      initialParams.role,
      targetOrg
    );
    try {
      await navigator.clipboard.writeText(markdown);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2500);
    } catch {
      const blob = new Blob([markdown], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CecilMiller-Executive-Brief.txt';
      link.click();
      URL.revokeObjectURL(url);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2500);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      const el = document.getElementById('selected-work');
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.75) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0e0e0e] text-[#141313] dark:text-[#e5e2e1] transition-colors duration-300">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      <main>
        <HeroSection
          isDark={isDark}
          targetOrg={targetOrg}
          onResetTargetOrg={() => setTargetOrg('')}
          onExplorePortfolio={handleExplorePortfolio}
          onCopyBrief={handleCopyBrief}
          briefCopied={briefCopied}
        />

        <WorkSection
          projects={filteredProjects}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectProject={setSelectedProject}
        />

        <MicroLabSection />

        <SmartInsightsSection
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
          defaultOrg={initialParams.org}
          defaultDiscipline={initialParams.track}
        />

        <CredentialsSection credentials={CREDENTIALS} />
      </main>

      <Footer />

      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}