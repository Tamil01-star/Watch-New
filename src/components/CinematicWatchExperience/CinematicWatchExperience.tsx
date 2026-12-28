import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { FRAME_COUNT, preloadSequenceFrames } from '../../utils/preloadFrames';
import { REFERENCE_SCENES } from '../ScrollChapter/chapters';
import { ScrollChapterOverlay } from '../ScrollChapter/ScrollChapterOverlay';

gsap.registerPlugin(ScrollTrigger);

/**
 * Primary reference animation recreation:
 * Frame-by-frame HTML5 Canvas 2D scrubbing of all 120 WebP frames extracted
 * directly from Design/Luxury_watch_commercial_production_f11c4620.mp4.
 */
export function CinematicWatchExperience() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const drawFrameToCanvas = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frames = framesRef.current;
    const clampedIndex = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));
    let img = frames[clampedIndex];

    // Fallback to nearest loaded frame so rapid scrolling never flashes blank
    if (!img) {
      for (let offset = 1; offset < frames.length; offset++) {
        if (frames[clampedIndex - offset]) {
          img = frames[clampedIndex - offset];
          break;
        }
        if (frames[clampedIndex + offset]) {
          img = frames[clampedIndex + offset];
          break;
        }
      }
    }
    if (!img) return;

    const width = canvas.width;
    const height = canvas.height;

    // Seamless warm ivory canvas fill matching reference studio backdrop
    ctx.fillStyle = '#F2ECE1';
    ctx.fillRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio >= 1.1) {
      // Landscape / Desktop: edge-to-edge cover matching reference framing
      if (canvasRatio > imgRatio) {
        drawWidth = width;
        drawHeight = width / imgRatio;
        offsetY = (height - drawHeight) / 2;
      } else {
        drawHeight = height;
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
      }
    } else {
      // Portrait / Mobile: preserve full watch & baked wordmark cleanly inside frame
      drawWidth = width * 1.18;
      drawHeight = drawWidth / imgRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      drawFrameToCanvas(Math.round(currentFrameRef.current));
    }
  }, [drawFrameToCanvas]);

  // Preload all 120 WebP frames (mobile or desktop variant)
  useEffect(() => {
    let active = true;
    const isMobile = window.innerWidth < 768;
    const variant: 'desktop' | 'mobile' = isMobile ? 'mobile' : 'desktop';

    preloadSequenceFrames(variant, FRAME_COUNT, (loaded, total, img, index) => {
      if (!active) return;
      if (img) {
        framesRef.current[index] = img;
      }
      if (index === 0 && img) {
        syncCanvasSize();
        drawFrameToCanvas(0);
      }
      setLoadProgress(Math.round((loaded / total) * 100));
    }).then((result) => {
      if (!active) return;
      framesRef.current = result.images;
      setLoadProgress(100);
      setIsLoaded(true);
      syncCanvasSize();
      drawFrameToCanvas(Math.round(currentFrameRef.current));
    });

    window.addEventListener('resize', syncCanvasSize);
    return () => {
      active = false;
      window.removeEventListener('resize', syncCanvasSize);
    };
  }, [drawFrameToCanvas, syncCanvasSize]);

  // Smooth requestAnimationFrame interpolation loop
  useEffect(() => {
    const tick = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.04) {
        currentFrameRef.current += diff * 0.18;
        drawFrameToCanvas(
          Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(currentFrameRef.current)))
        );
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrameToCanvas]);

  // GSAP ScrollTrigger pinning the full-viewport canvas across exact frame 001 -> 120
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      currentFrameRef.current = FRAME_COUNT - 1;
      targetFrameRef.current = FRAME_COUNT - 1;
      setScrollProgress(1);
      drawFrameToCanvas(FRAME_COUNT - 1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=420%',
        pin: true,
        scrub: 0.55,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);
          targetFrameRef.current = p * (FRAME_COUNT - 1);
        },
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [drawFrameToCanvas]);

  const activeSceneIndex = useMemo(() => {
    const idx = REFERENCE_SCENES.findIndex(
      (s) => scrollProgress >= s.startProgress && scrollProgress <= s.endProgress
    );
    return idx === -1 ? REFERENCE_SCENES.length - 1 : idx;
  }, [scrollProgress]);

  const jumpToScene = (index: number) => {
    const st = ScrollTrigger.getAll()[0];
    if (!st) return;
    const sc = REFERENCE_SCENES[index];
    const targetProgress = index === 0 ? 0 : (sc.startProgress + sc.endProgress) / 2;
    const y = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const getSceneMotion = (start: number, end: number, index: number) => {
    const span = end - start;
    const fadeInEnd = start + span * 0.18;
    const fadeOutStart = end - span * 0.18;

    if (index === 0 && scrollProgress < fadeOutStart) {
      return { opacity: 1, offsetY: -scrollProgress * 24 };
    }
    if (scrollProgress < start || scrollProgress > end) {
      return { opacity: 0, offsetY: scrollProgress < start ? 18 : -18 };
    }
    if (scrollProgress < fadeInEnd) {
      const t = (scrollProgress - start) / (fadeInEnd - start);
      return { opacity: t, offsetY: (1 - t) * 18 };
    }
    if (scrollProgress > fadeOutStart) {
      if (index === REFERENCE_SCENES.length - 1) return { opacity: 1, offsetY: 0 };
      const t = (scrollProgress - fadeOutStart) / (end - fadeOutStart);
      return { opacity: 1 - t, offsetY: -t * 18 };
    }
    return { opacity: 1, offsetY: 0 };
  };

  const currentFrameNumber = Math.min(
    FRAME_COUNT,
    Math.max(1, Math.round(scrollProgress * (FRAME_COUNT - 1)) + 1)
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="WATCH NEW Reference Animation Experience"
      className="relative w-full h-[100svh] min-h-[560px] bg-[#F2ECE1] overflow-hidden select-none"
    >
      {/* Preloader with Official WATCH NEW Logo */}
      {!isLoaded && (
        <div className="absolute inset-0 z-30 bg-[#F8F7F3] flex flex-col items-center justify-center gap-5 px-6">
          <img
            src="/images/logo/logo.webp"
            alt="WATCH NEW official logo"
            className="w-28 h-28 object-contain mix-blend-multiply"
          />
          <div className="w-56 h-[1.5px] bg-[#E8E5DE] overflow-hidden">
            <div
              className="h-full bg-[#C2A16A] transition-all duration-150"
              style={{ width: `${Math.max(6, loadProgress)}%` }}
            />
          </div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#777777]">
            Loading Sequence · {loadProgress}%
          </p>
        </div>
      )}

      {/* Primary HTML5 Canvas 2D Stage */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Minimal Negative-Space Editorial Overlays */}
      <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto pointer-events-none">
        {REFERENCE_SCENES.map((scene, idx) => {
          const { opacity, offsetY } = getSceneMotion(
            scene.startProgress,
            scene.endProgress,
            idx
          );
          return (
            <ScrollChapterOverlay
              key={scene.id}
              scene={scene}
              opacity={opacity}
              offsetY={offsetY}
              isActive={idx === activeSceneIndex}
            />
          );
        })}
      </div>

      {/* Right-Edge Minimal Scene Navigation Rail */}
      <aside
        aria-label="Animation scene progress"
        className="hidden lg:flex flex-col items-end gap-4 absolute right-7 top-1/2 -translate-y-1/2 z-20"
      >
        {REFERENCE_SCENES.map((sc, idx) => {
          const active = idx === activeSceneIndex;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => jumpToScene(idx)}
              className="group flex items-center gap-2.5 cursor-pointer py-0.5"
              aria-label={`Jump to ${sc.label}`}
            >
              <span
                className={`text-[9px] uppercase tracking-[0.22em] whitespace-nowrap transition-opacity duration-200 ${
                  active
                    ? 'text-[#171717] font-medium opacity-100'
                    : 'text-[#777777] opacity-0 group-hover:opacity-100'
                }`}
              >
                {sc.index} · {sc.label}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  active
                    ? 'w-7 h-[2px] bg-[#C2A16A]'
                    : 'w-2.5 h-[1px] bg-[#171717]/30 group-hover:w-4 group-hover:bg-[#C2A16A]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Subtle Bottom Progress, Mobile Scene Switcher & Scroll Cue */}
      <div className="absolute bottom-[68px] md:bottom-6 inset-x-4 sm:inset-x-10 lg:inset-x-14 z-20 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 pointer-events-none">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#171717]">
            {REFERENCE_SCENES[activeSceneIndex].index} / 04
          </span>
          <div className="w-16 sm:w-32 h-[1.5px] bg-[#171717]/15 overflow-hidden">
            <div
              className="h-full bg-[#C2A16A]"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
          <span className="hidden sm:inline text-[9px] uppercase tracking-[0.2em] text-[#777777]">
            Frame {String(currentFrameNumber).padStart(3, '0')} / {FRAME_COUNT}
          </span>
        </div>

        {/* Mobile Tap-to-Jump Scene Pills */}
        <div className="flex lg:hidden items-center gap-1.5" role="group" aria-label="Jump to animation scene">
          {REFERENCE_SCENES.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => jumpToScene(idx)}
              className={`w-7 h-7 text-[9px] font-medium tracking-wider border transition-colors cursor-pointer ${
                idx === activeSceneIndex
                  ? 'bg-[#171717] border-[#171717] text-white'
                  : 'bg-white/85 border-[#E8E5DE] text-[#171717]'
              }`}
              aria-label={`Jump to scene ${sc.index} ${sc.label}`}
            >
              {sc.index}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#555555] animate-scroll-hint pointer-events-none">
          <span>
            {scrollProgress < 0.9 ? 'Scroll to animate' : 'Continue below'}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-[#C2A16A]" strokeWidth={1.8} />
        </div>
      </div>
    </section>
  );
}
