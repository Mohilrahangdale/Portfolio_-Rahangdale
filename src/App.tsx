import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { WarriorIntroOverlay } from './components/WarriorIntroOverlay';

const INTRO_STORAGE_KEY = 'mr_intro_seen';
const SECTION_IDS: NavSectionId[] = ['home', 'about', 'skills', 'projects', 'education', 'contact'];

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [replayCount, setReplayCount] = useState(0);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveSection('home');
    setReplayCount((c) => c + 1);
    setShowIntro(true);
  }, []);

  const handleNavigate = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as NavSectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll only while the intro video overlay is active
  useEffect(() => {
    if (!showIntro) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen bg-[#090C13] text-[#F3F6FA]">
      {/* Entire portfolio & 3D Hero are pre-mounted and ready underneath the intro overlay */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
      </main>

      <ContactFooter onNavigate={handleNavigate} onReplayIntro={handleReplayIntro} />

      {/* Full-screen Warrior Intro + Dust-to-Homepage Transition */}
      {showIntro && (
        <WarriorIntroOverlay key={replayCount} isOpen={showIntro} onComplete={handleIntroComplete} />
      )}
    </div>
  );
}
