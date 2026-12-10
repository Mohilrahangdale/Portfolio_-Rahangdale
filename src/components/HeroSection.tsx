import { useCallback, useEffect, useRef, useState } from 'react';
import { FileText, Github, Linkedin, Mail, Printer, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CURRENT_LEARNING, EDUCATION, PROFILE, SKILLS } from '../data/portfolio';
import { HeroSculpture } from './HeroSculpture';
import type { NavSectionId } from './Navbar';

interface HeroSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

const RING_PARTICLES = [
  { top: '-6%', left: '52%', size: 4, color: '#35D6FF', delay: '0s', duration: '5.6s' },
  { top: '14%', right: '-5%', size: 3.5, color: '#4D8DFF', delay: '1.1s', duration: '6.4s' },
  { top: '54%', right: '-7%', size: 4, color: '#9B7BFF', delay: '2.2s', duration: '5.8s' },
  { bottom: '6%', right: '14%', size: 3, color: '#4D8DFF', delay: '0.7s', duration: '6.8s' },
  { bottom: '-6%', left: '42%', size: 3.5, color: '#35D6FF', delay: '1.8s', duration: '6.1s' },
  { bottom: '18%', left: '-6%', size: 3.5, color: '#4D8DFF', delay: '2.9s', duration: '5.4s' },
  { top: '20%', left: '-5%', size: 3.5, color: '#9B7BFF', delay: '0.4s', duration: '6.6s' },
];

function CircularProfileFrame({ reducedMotion }: { reducedMotion: boolean | null }) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const handleFrameMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reducedMotion || !frameRef.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * 14;
      const rotateX = -py * 14;
      frameRef.current.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    },
    [reducedMotion],
  );

  const handleFrameLeave = useCallback(() => {
    if (!frameRef.current) return;
    frameRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  }, []);

  return (
    <div
      className="group relative flex items-center justify-center"
      onPointerMove={handleFrameMove}
      onPointerLeave={handleFrameLeave}
    >
      {/* Subtle radial lighting behind the circle for depth */}
      <div
        className="pointer-events-none absolute -inset-16 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-85"
        style={{
          background:
            'radial-gradient(circle, rgba(77, 141, 255, 0.25) 0%, rgba(53, 214, 255, 0.14) 34%, rgba(155, 123, 255, 0.18) 60%, rgba(9, 12, 19, 0) 80%)',
        }}
        aria-hidden="true"
      />

      {/* Mouse-responsive 3D tilt wrapper */}
      <div
        ref={frameRef}
        className="relative aspect-square w-60 sm:w-68 md:w-[272px] lg:w-[348px] xl:w-[384px] transition-transform duration-300 ease-out will-change-transform"
      >
        {/* Soft animated outer glow shifting between electric blue, cyan, and violet */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-full blur-xl animate-profile-aura transition-all duration-500 group-hover:blur-2xl group-hover:opacity-95"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(77, 141, 255, 0.48), rgba(53, 214, 255, 0.44), rgba(155, 123, 255, 0.46), rgba(77, 141, 255, 0.48))',
          }}
          aria-hidden="true"
        />

        {/* Second outer ring with slow counter-rotation animation */}
        <div
          className="pointer-events-none absolute -inset-5 rounded-full animate-spin-slow-reverse opacity-75 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        >
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs>
              <linearGradient id="outerOrbitalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#35D6FF" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#4D8DFF" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#9B7BFF" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="98"
              fill="none"
              stroke="url(#outerOrbitalGrad)"
              strokeWidth="0.85"
              strokeDasharray="44 18 14 18"
            />
          </svg>
        </div>

        {/* Subtle accent ring */}
        <div
          className="pointer-events-none absolute -inset-2 rounded-full border border-[#4D8DFF]/25 transition-colors duration-500 group-hover:border-[#35D6FF]/45"
          aria-hidden="true"
        />

        {/* Floating light particles around the circle perimeter */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {RING_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute rounded-full animate-profile-particle"
              style={{
                top: p.top,
                left: p.left,
                right: p.right,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}`,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        {/* Thin rotating gradient border directly framing the circular photo */}
        <div className="relative h-full w-full rounded-full p-[2.5px] shadow-[0_20px_50px_-14px_rgba(77,141,255,0.45)] transition-shadow duration-500 group-hover:shadow-[0_24px_60px_-10px_rgba(53,214,255,0.55)]">
          <div
            className="pointer-events-none absolute inset-0 rounded-full animate-spin-slow"
            style={{
              background: 'conic-gradient(from 0deg, #4D8DFF, #35D6FF, #9B7BFF, #4D8DFF)',
            }}
            aria-hidden="true"
          />

          {/* Inner perfectly circular image mask */}
          <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0B111E] ring-1 ring-inset ring-white/10">
            {!imgError ? (
              <img
                src={PROFILE.profileImagePath}
                alt={PROFILE.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#101A2F] to-[#090C13]">
                <span className="font-[var(--font-display)] text-5xl font-bold tracking-wider text-[#D8E0EC]">
                  {PROFILE.initials}
                </span>
              </div>
            )}

            {/* Subtle inner vignette edge for seamless integration with dark navy background */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/12"
              style={{
                boxShadow: 'inset 0 0 28px rgba(9, 12, 19, 0.45)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const pointerOffset = useRef({ x: 0, y: 0 });
  const parallaxLayerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerOffset.current.x = nx;
    pointerOffset.current.y = ny;

    if (parallaxLayerRef.current) {
      parallaxLayerRef.current.style.transform = `translate3d(${nx * -10}px, ${ny * 8}px, 0)`;
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerOffset.current.x = 0;
    pointerOffset.current.y = 0;
    if (parallaxLayerRef.current) {
      parallaxLayerRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeOpen]);

  const enterInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 };
  const enterAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen md:min-h-[100svh] w-full overflow-hidden bg-gradient-to-b from-[#090C13] via-[#0D1422] to-[#090C13] pt-28 pb-16 md:py-24 flex items-center"
    >
      {/* Moved ambient animated lighting & fine dot-matrix field (exclusive to Home) */}
      <div
        ref={parallaxLayerRef}
        className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
        aria-hidden="true"
      >
        <div
          className="absolute -top-28 right-[10%] h-[520px] w-[520px] rounded-full opacity-45 blur-3xl animate-ambient-drift"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 120, 196, 0.2) 0%, rgba(94, 132, 206, 0.1) 48%, rgba(9, 12, 19, 0) 76%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-[8%] h-[500px] w-[500px] rounded-full opacity-45 blur-3xl animate-orb-reverse"
          style={{
            background:
              'radial-gradient(circle, rgba(94, 132, 206, 0.2) 0%, rgba(15, 22, 36, 0.12) 52%, rgba(9, 12, 19, 0) 76%)',
          }}
        />
      </div>

      {/* Fine dot-matrix texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(139, 120, 196, 0.45) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 72% 68% at 50% 50%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 68% at 50% 50%, black 25%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Full-screen interactive 3D metallic sculpture centerpiece */}
      <div className="absolute inset-0 z-[1]">
        <HeroSculpture pointerOffset={pointerOffset} />
      </div>

      {/* Measured radial contrast scrim keeping foreground typography crisp */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 74% 66% at 40% 50%, rgba(9, 12, 19, 0.78) 0%, rgba(9, 12, 19, 0.48) 56%, rgba(9, 12, 19, 0.2) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Two-Column Hero Layout: 55% Left (Information) + 45% Right (Glowing Circular Photo) */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-10 lg:gap-14">
          {/* LEFT SIDE (~55%): Greeting, Name, Role, Short Intro, Social Icons, Resume & Contact Me */}
          <div className="w-full md:w-[55%] flex flex-col items-center text-center md:items-start md:text-left">
            <motion.p
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.02 }}
              className="text-xs font-semibold tracking-[0.24em] text-[#4D8DFF] uppercase"
              style={{ textShadow: '0 0 14px rgba(77, 141, 255, 0.45)' }}
            >
              {PROFILE.heroLabel}
            </motion.p>

            <motion.h1
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="mt-3 font-[var(--font-display)] text-4xl font-bold tracking-tight text-[#F3F6FA] sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem] lg:leading-[1.06] text-balance"
              style={{ textShadow: '0 6px 28px rgba(9, 12, 19, 0.9)' }}
            >
              <span>{PROFILE.firstName} </span>
              <span
                className="bg-gradient-to-r from-[#F3F6FA] via-[#A9C7FF] to-[#9B7BFF] bg-clip-text text-transparent"
                style={{ filter: 'drop-shadow(0 0 18px rgba(77, 141, 255, 0.25))' }}
              >
                {PROFILE.lastName}
              </span>
            </motion.h1>

            <motion.p
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
              className="mt-4 text-lg font-medium tracking-wide text-[#D8E0EC] sm:text-xl lg:text-2xl"
              style={{ textShadow: '0 2px 16px rgba(9, 12, 19, 0.85)' }}
            >
              Aspiring{' '}
              <span
                className="font-semibold text-[#6FA4FF]"
                style={{ textShadow: '0 0 16px rgba(77, 141, 255, 0.38)' }}
              >
                Full-Stack Developer
              </span>
            </motion.p>

            <motion.p
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B9C5D9] sm:text-base lg:text-[17px]"
              style={{ textShadow: '0 2px 16px rgba(9, 12, 19, 0.9)' }}
            >
              I build modern web experiences and enjoy solving problems through code.
            </motion.p>

            {/* Social Media Icons */}
            <motion.div
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="pointer-events-auto mt-6 flex items-center justify-center md:justify-start gap-3"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/16 bg-[#0F1624]/80 text-[#D8E0EC] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4D8DFF]/70 hover:text-white hover:shadow-[0_0_16px_-4px_rgba(77,141,255,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/16 bg-[#0F1624]/80 text-[#D8E0EC] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9B7BFF]/70 hover:text-white hover:shadow-[0_0_16px_-4px_rgba(155,123,255,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Mohil Rahangdale"
                title={PROFILE.email}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/16 bg-[#0F1624]/80 text-[#D8E0EC] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#35D6FF]/70 hover:text-white hover:shadow-[0_0_16px_-4px_rgba(53,214,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Action Buttons: Resume & Contact Me */}
            <motion.div
              initial={enterInitial}
              animate={enterAnimate}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.36 }}
              className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="btn-glow-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="btn-glow-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT SIDE (~45%): Glowing Circular Profile Photo Element */}
          <motion.div
            initial={enterInitial}
            animate={enterAnimate}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
            className="pointer-events-auto w-full md:w-[45%] flex items-center justify-center md:justify-end"
          >
            <CircularProfileFrame reducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom interaction hint & seamless fade into About */}
      <p className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-[11px] tracking-[0.16em] text-[#8E9BB0]/75 uppercase whitespace-nowrap">
        Drag to orbit · Move cursor to tilt
      </p>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-20 bg-gradient-to-b from-transparent to-[#0B101B]"
        aria-hidden="true"
      />

      {/* Resume Summary & Print Modal */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090C13]/85 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#E2E8F2]/15 bg-[#0F1624] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F2]/10 pb-5">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-[var(--font-display)] text-2xl font-bold text-[#F3F6FA]"
                >
                  {PROFILE.name}
                </h2>
                <p className="mt-1 text-sm text-[#8FB0EC]">
                  {PROFILE.identity} · {PROFILE.status}
                </p>
                <p className="mt-1 text-xs text-[#8E9BB0]">{PROFILE.email}</p>
              </div>

              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F2]/14 bg-[#141D2E] text-[#F3F6FA] hover:border-[#5E84CE]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E84CE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#F3F6FA] uppercase">
                  Education
                </h3>
                <div className="mt-2.5 space-y-2">
                  <p className="text-sm font-medium text-[#D8E0EC]">{EDUCATION[0].degree}</p>
                  <p className="text-xs text-[#8E9BB0]">
                    {EDUCATION[0].period} · {EDUCATION[0].status}
                  </p>
                  <p className="text-xs leading-relaxed text-[#8E9BB0]">{EDUCATION[0].summary}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#F3F6FA] uppercase">
                  Currently Learning &amp; Technical Focus
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-[#D8E0EC]">
                  {CURRENT_LEARNING.map((item, idx) => (
                    <span key={item.title} className="inline-flex items-center gap-3">
                      <span>{item.title}</span>
                      {idx < CURRENT_LEARNING.length - 1 && (
                        <span aria-hidden="true" className="text-[#8E9BB0]/50">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#F3F6FA] uppercase">
                  Skills &amp; Technologies
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#8E9BB0]">
                  {SKILLS.map((s, idx) => (
                    <span key={s.name} className="inline-flex items-center gap-3">
                      <span className="text-[#D8E0EC]">{s.name}</span>
                      {idx < SKILLS.length - 1 && (
                        <span aria-hidden="true" className="text-[#8E9BB0]/40">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#E2E8F2]/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setResumeOpen(false);
                  onNavigate('projects');
                }}
                className="text-xs font-medium text-[#8FB0EC] hover:text-white transition-colors cursor-pointer"
              >
                View Study Builds →
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-glow-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  className="btn-glow-secondary rounded-xl px-4 py-2 text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
