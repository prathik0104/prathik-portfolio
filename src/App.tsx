import { useCallback, useEffect, useRef, useState } from 'react';
import { WORK_ITEMS, type WorkItem } from './data/portfolioData';
import {
  findWorkItemById,
  formatCopyToast,
  resolveNavAction,
  type WorkFilter,
} from './utils/portfolioLogic';
import { LiquidCanvas } from './components/LiquidCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BentoWorkSection } from './components/BentoWorkSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { LeadershipImpact } from './components/LeadershipImpact';
import { FooterContact } from './components/FooterContact';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { DossierModal } from './components/DossierModal';
import { GlassToast } from './components/GlassToast';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const selectedWorkItem: WorkItem | null = findWorkItemById(WORK_ITEMS, selectedWorkId);

  // Track active section smoothly while scrolling (clears highlight when Hero #top is active)
  useEffect(() => {
    const sectionIds = ['top', 'work', 'experience', 'leadership', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'top') {
              setActiveSection('');
            } else {
              setActiveSection((prev) => {
                if (id === 'work' && prev === 'publications') return prev;
                return id;
              });
            }
          }
        }
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string, id: string) => {
    setCopiedId(id);
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
      setToastMessage(null);
    }, 2400);
  }, []);

  const copyToClipboard = useCallback(
    (id: string, label: string, value: string) => {
      // Update feedback synchronously for zero-latency UI response
      showToast(formatCopyToast(label, value), id);

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).catch(() => {
          // Silent fallback if clipboard permission is restricted in embedded iframe
        });
      } else {
        try {
          const textArea = document.createElement('textarea');
          textArea.value = value;
          textArea.setAttribute('readonly', '');
          textArea.style.position = 'fixed';
          textArea.style.opacity = '0';
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
        } catch {
          // Ignore clipboard errors in restricted environments
        }
      }
    },
    [showToast]
  );

  const handleNavigate = useCallback((navId: string) => {
    const action = resolveNavAction(navId);
    if (action.workFilter) {
      setWorkFilter(action.workFilter);
    }
    setActiveSection(navId);
    const target = document.getElementById(action.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleExploreWork = useCallback(() => {
    setWorkFilter('all');
    setActiveSection('work');
    const target = document.getElementById('work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleFilterChange = useCallback((filter: WorkFilter) => {
    setWorkFilter(filter);
    setActiveSection(filter === 'publication' ? 'publications' : 'work');
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
      {/* Ambient HTML5 Canvas liquid-mercury wave mesh */}
      <LiquidCanvas />

      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FAFAFA] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#09090B]"
      >
        Skip to content
      </a>

      {/* Floating Liquid Glass Top Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenDossier={() => setDossierOpen(true)}
      />

      {/* Main Content */}
      <main id="main-content" className="relative z-10">
        <Hero
          onExploreWork={handleExploreWork}
          onOpenDossier={() => setDossierOpen(true)}
        />

        <BentoWorkSection
          activeFilter={workFilter}
          onFilterChange={handleFilterChange}
          onSelectWork={(item) => setSelectedWorkId(item.id)}
        />

        <ExperienceEducation />

        <TechnicalArsenal />

        <LeadershipImpact />
      </main>

      {/* Minimalist Footer & One-Click Contact */}
      <FooterContact copiedId={copiedId} onCopy={copyToClipboard} />

      {/* Interactive Case Study Drawer */}
      <CaseStudyDrawer
        item={selectedWorkItem}
        copiedCitation={copiedId === 'citation'}
        onCopyCitation={(citation) => copyToClipboard('citation', 'Citation', citation)}
        onClose={() => setSelectedWorkId(null)}
      />

      {/* Interactive Dossier / Resume Summary Modal */}
      <DossierModal
        open={dossierOpen}
        copiedId={copiedId}
        onCopy={copyToClipboard}
        onNotify={(msg) => showToast(msg, 'resume-download')}
        onClose={() => setDossierOpen(false)}
      />

      {/* Liquid Glass Clipboard Toast */}
      <GlassToast message={toastMessage} />
    </div>
  );
}
