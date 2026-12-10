import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

export type NavSectionId = 'home' | 'about' | 'skills' | 'projects' | 'education' | 'contact';

const NAV_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (id: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div
          className={`relative flex h-14 items-center justify-between gap-8 rounded-2xl border px-4 sm:px-6 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'border-[#E2E8F2]/14 bg-[#090C13]/82 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.8)]'
              : 'border-[#E2E8F2]/10 bg-[#090C13]/72 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.7)]'
          }`}
        >
          {/* Subtle top specular edge */}
          <div
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#E2E8F2]/20 to-transparent"
            aria-hidden="true"
          />

          {/* Zone 1: Clean MR Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('home');
            }}
            className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#F3F6FA] transition-colors duration-200 hover:text-[#8FB0EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E84CE]"
          >
            {PROFILE.initials}
          </a>

          {/* Zone 2: Refined Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(item.id);
                  }}
                  className={`relative py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E84CE] ${
                    isActive ? 'text-[#F3F6FA]' : 'text-[#8E9BB0] hover:text-[#F3F6FA]'
                  }`}
                >
                  <span>{item.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action / Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('contact');
              }}
              className="btn-glow-secondary hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F2]/14 bg-[#0F1624]/85 text-[#F3F6FA] md:hidden hover:border-[#5E84CE]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE] cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 rounded-2xl border border-[#E2E8F2]/12 bg-[#090C13]/92 backdrop-blur-xl p-3 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelect(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#141D2E] text-[#F3F6FA]'
                        : 'text-[#8E9BB0] hover:bg-[#0F1624] hover:text-[#F3F6FA]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-0.5 w-5 rounded-full bg-gradient-to-r from-[#5E84CE] to-[#8B78C4]" />
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
