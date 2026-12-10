import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

/**
 * Easily configurable timing constants synchronized with the warrior intro video.
 * Video duration: ~4.032s (1280x720, 24fps).
 * - At ~2.35s, the warrior strikes the ground and the dust explosion erupts.
 * - From ~2.68s onward, dust covers almost the entire screen.
 * - Cross-fade completes before the final frame (3.93s) so no black cut ever appears.
 */
export const TRANSITION_CONFIG = {
  /** Playback timestamp (seconds) when the video overlay begins fading to reveal the homepage */
  transitionStartTime: 2.68,
  /** Duration (seconds) of the smooth dust-to-homepage cross-fade */
  fadeDuration: 1.25,
  /** Playback timestamp (seconds) when the canvas dust particle burst ignites */
  dustBurstTime: 2.38,
  /** Total time (seconds) the dispersing dust particles linger after burst */
  particleDispersalDuration: 2.4,
  /** Swift fade duration (ms) when the user clicks Skip Intro */
  skipFadeMs: 420,
} as const;

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  tone: 'amber' | 'ochre' | 'silver';
  drift: number;
  growRate: number;
}

interface WarriorIntroOverlayProps {
  isOpen: boolean;
  onComplete: () => void;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function WarriorIntroOverlay({ isOpen, onComplete }: WarriorIntroOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<DustParticle[]>([]);
  const burstTriggeredRef = useRef(false);
  const completedRef = useRef(false);
  const skippingRef = useRef(false);
  const skipStartRef = useRef<number>(0);

  const [videoOpacity, setVideoOpacity] = useState(1);
  const [videoScale, setVideoScale] = useState(1);
  const [hazeOpacity, setHazeOpacity] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    cancelAnimationFrame(rafRef.current);
    onComplete();
  }, [onComplete]);

  const spawnDustBurst = useCallback((width: number, height: number, count = 175) => {
    const epicenterX = width * 0.5;
    const epicenterY = height * 0.62;
    const next: DustParticle[] = [];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speedBias = 0.35 + Math.random() * 1.15;
      const radialSpeed = (Math.min(width, height) * 0.38 + Math.random() * 420) * speedBias;
      const isCloudPuff = i < count * 0.32;
      const toneRoll = Math.random();
      const tone: DustParticle['tone'] =
        toneRoll < 0.52 ? 'ochre' : toneRoll < 0.82 ? 'amber' : 'silver';

      next.push({
        x: epicenterX + (Math.random() - 0.5) * width * 0.38,
        y: epicenterY + (Math.random() - 0.5) * height * 0.25,
        vx: Math.cos(angle) * radialSpeed * (isCloudPuff ? 0.55 : 0.9),
        vy: Math.sin(angle) * radialSpeed * (isCloudPuff ? 0.5 : 0.82) - Math.random() * 65,
        radius: isCloudPuff ? 55 + Math.random() * 110 : 3 + Math.random() * 12,
        alpha: 0,
        maxAlpha: isCloudPuff ? 0.14 + Math.random() * 0.14 : 0.38 + Math.random() * 0.38,
        life: 0,
        maxLife: isCloudPuff
          ? TRANSITION_CONFIG.particleDispersalDuration * (0.8 + Math.random() * 0.35)
          : TRANSITION_CONFIG.particleDispersalDuration * (0.65 + Math.random() * 0.45),
        tone,
        drift: (Math.random() - 0.5) * 45,
        growRate: isCloudPuff ? 48 + Math.random() * 45 : 6 + Math.random() * 10,
      });
    }

    particlesRef.current = next;
  }, []);

  const handleSkip = useCallback(() => {
    if (skippingRef.current || completedRef.current) return;
    skippingRef.current = true;
    skipStartRef.current = performance.now();
    setIsFadingOut(true);

    const canvas = canvasRef.current;
    if (canvas && !burstTriggeredRef.current) {
      burstTriggeredRef.current = true;
      spawnDustBurst(canvas.width, canvas.height, 90);
    }
  }, [spawnDustBurst]);

  // Reset state whenever overlay opens (supports Replay Intro from footer)
  useEffect(() => {
    if (!isOpen) return;

    completedRef.current = false;
    burstTriggeredRef.current = false;
    skippingRef.current = false;
    particlesRef.current = [];

    setVideoOpacity(1);
    setVideoScale(1);
    setHazeOpacity(0);
    setIsFadingOut(false);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked by browser policies, smoothly reveal homepage
          handleSkip();
        });
      }
    }
  }, [isOpen, handleSkip]);

  // Escape key shortcut to skip intro
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleSkip]);

  // Main synchronization + canvas particle dispersal loop
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let lastTimestamp = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      const video = videoRef.current;

      if (skippingRef.current) {
        const elapsedMs = now - skipStartRef.current;
        const p = Math.min(elapsedMs / TRANSITION_CONFIG.skipFadeMs, 1);
        const eased = easeOutQuart(p);
        setVideoOpacity(1 - eased);
        setHazeOpacity((1 - eased) * 0.25);

        if (p >= 1 && particlesRef.current.length === 0) {
          finishIntro();
          return;
        }
      } else if (video) {
        const currentTime = video.currentTime;
        const duration =
          Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.032;

        // Adapt dynamically if a custom video has a shorter/longer duration
        const effectiveStart =
          duration < TRANSITION_CONFIG.transitionStartTime + 0.6
            ? Math.max(0, duration * 0.65)
            : TRANSITION_CONFIG.transitionStartTime;
        const effectiveBurst = Math.max(0, effectiveStart - 0.3);
        const effectiveFadeDur = Math.min(
          TRANSITION_CONFIG.fadeDuration,
          Math.max(0.6, duration - effectiveStart - 0.05),
        );

        // Phase 2: Dust impact burst
        if (currentTime >= effectiveBurst && !burstTriggeredRef.current && canvas) {
          burstTriggeredRef.current = true;
          spawnDustBurst(canvas.width, canvas.height);
        }

        // Phase 3: Cross-fade video overlay during full-screen dust cloud
        if (currentTime >= effectiveStart) {
          const rawProgress = Math.min(
            Math.max((currentTime - effectiveStart) / effectiveFadeDur, 0),
            1,
          );
          const eased = easeInOutCubic(rawProgress);
          setVideoOpacity(1 - eased);
          setVideoScale(1 + eased * 0.045);

          // Atmospheric dust veil peaks right at crossfade midpoint then thins out
          const veil = Math.sin(rawProgress * Math.PI) * 0.42;
          setHazeOpacity(veil);

          if (rawProgress >= 1) {
            setIsFadingOut(true);
          }
        }
      }

      // Phase 4: Update & render dispersing dust particles
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const list = particlesRef.current;

        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            list.splice(i, 1);
            continue;
          }

          const progress = p.life / p.maxLife;
          // Drag slows radial blast into drifting atmospheric dust
          const drag = Math.pow(0.28, dt);
          p.vx *= drag;
          p.vy = p.vy * drag - 12 * dt;
          p.x += (p.vx + p.drift) * dt;
          p.y += p.vy * dt;
          p.radius += p.growRate * dt;

          // Fade in quickly, then disperse smoothly
          const fadeIn = Math.min(progress / 0.14, 1);
          const fadeOut = 1 - easeOutQuart(Math.max((progress - 0.18) / 0.82, 0));
          p.alpha = p.maxAlpha * fadeIn * fadeOut;

          if (p.alpha <= 0.004) continue;

          if (p.radius > 16) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            const rgb =
              p.tone === 'ochre'
                ? '206, 162, 112'
                : p.tone === 'amber'
                  ? '226, 174, 108'
                  : '198, 212, 236';
            grad.addColorStop(0, `rgba(${rgb}, ${p.alpha})`);
            grad.addColorStop(0.55, `rgba(${rgb}, ${p.alpha * 0.45})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const rgb =
              p.tone === 'ochre'
                ? '224, 184, 134'
                : p.tone === 'amber'
                  ? '242, 198, 132'
                  : '217, 225, 239';
            ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Complete transition once video has faded and particles have dispersed
        if (
          (skippingRef.current || (videoRef.current && videoRef.current.ended)) &&
          list.length === 0
        ) {
          finishIntro();
          return;
        }
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isOpen, finishIntro, spawnDustBurst]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        isFadingOut ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-label="Cinematic warrior introduction"
    >
      {/* Original warrior intro video layer — fades seamlessly as dust covers the frame */}
      <div
        className="absolute inset-0 will-change-[opacity,transform]"
        style={{
          opacity: videoOpacity,
          transform: `scale(${videoScale})`,
        }}
      >
        <video
          ref={videoRef}
          src={PROFILE.introVideoPath}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={() => {
            setVideoOpacity(0);
            setIsFadingOut(true);
            if (!burstTriggeredRef.current && canvasRef.current) {
              burstTriggeredRef.current = true;
              spawnDustBurst(canvasRef.current.width, canvasRef.current.height);
            }
          }}
          onError={() => {
            handleSkip();
          }}
          className="h-full w-full object-cover"
        />

        {/* Subtle bottom-right contrast scrim only behind Skip Intro control */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080B12]/70 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Atmospheric dust veil bridging warm impact smoke with dark obsidian canvas */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: hazeOpacity,
          background:
            'radial-gradient(circle at 50% 60%, rgba(212, 168, 118, 0.35) 0%, rgba(17, 26, 43, 0.28) 55%, rgba(8, 11, 18, 0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Real-time radial dust dispersal particle canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Minimal, elegant Skip Intro button */}
      {!isFadingOut && (
        <button
          type="button"
          onClick={handleSkip}
          className="fixed right-6 bottom-6 z-[52] inline-flex items-center gap-2 rounded-lg border border-[#D9E1EF]/20 bg-[#080B12]/75 px-4 py-2.5 text-xs font-medium tracking-wider text-[#D9E1EF] uppercase transition-all duration-200 hover:border-[#4D8DFF]/60 hover:bg-[#111A2B]/90 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D8DFF] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Skip Intro</span>
          <span aria-hidden="true" className="text-[#98A5BC]">
            →
          </span>
        </button>
      )}
    </div>
  );
}
