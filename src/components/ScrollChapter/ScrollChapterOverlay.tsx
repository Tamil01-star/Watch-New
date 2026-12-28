import type { ReferenceScene } from './chapters';

interface ScrollChapterOverlayProps {
  scene: ReferenceScene;
  opacity: number;
  offsetY: number;
  isActive: boolean;
}

/**
 * Floating luxury editorial typography placed strictly inside the reference
 * video's open negative space so the watch animation remains 100% unobstructed.
 */
export function ScrollChapterOverlay({
  scene,
  opacity,
  offsetY,
  isActive,
}: ScrollChapterOverlayProps) {
  if (scene.placement === 'side-margins') {
    return (
      <div
        style={{
          opacity,
          transform: `translate3d(0, ${offsetY}px, 0)`,
        }}
        aria-hidden={!isActive}
        className="absolute inset-0 pointer-events-none flex flex-col justify-between px-6 sm:px-10 lg:px-14 pt-28 pb-16 will-change-transform"
      >
        <div className="flex items-start justify-between gap-6">
          {/* Left Margin */}
          <div className="max-w-[230px] sm:max-w-[280px] space-y-2">
            <p className="eyebrow">{scene.eyebrow}</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[0.98] text-[#171717]">
              <span className="block">{scene.headlinePrimary}</span>
              <span className="block italic text-[#C2A16A]">{scene.headlineAccent}</span>
            </h2>
          </div>

          {/* Right Margin Specs */}
          {scene.meta && (
            <div className="hidden md:flex flex-col items-end gap-3 text-right pt-2">
              {scene.meta.map((item) => (
                <div key={item.label} className="border-r border-[#C2A16A] pr-3">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#777777]">
                    {item.label}
                  </p>
                  <p className="text-xs font-medium text-[#171717] mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom-left subtle caption (stays clear of baked bottom-center WATCH NEW wordmark) */}
        <p className="hidden sm:block max-w-[260px] text-xs leading-relaxed text-[#5F5F5F]">
          {scene.caption}
        </p>
      </div>
    );
  }

  const containerAlign = {
    'top-left': 'justify-start items-start pt-24 sm:pt-28',
    'bottom-left': 'justify-end items-start pb-20 sm:pb-24',
    'left-split': 'justify-start items-start pt-24 sm:pt-28',
  }[scene.placement];

  return (
    <div
      style={{
        opacity,
        transform: `translate3d(0, ${offsetY}px, 0)`,
      }}
      aria-hidden={!isActive}
      className={`absolute inset-0 pointer-events-none flex flex-col px-6 sm:px-10 lg:px-14 will-change-transform ${containerAlign}`}
    >
      <div className="max-w-[260px] sm:max-w-[300px] space-y-2.5">
        <div className="flex items-center gap-2.5">
          <span className="h-[1px] w-6 bg-[#C2A16A]" />
          <p className="eyebrow">{scene.eyebrow}</p>
        </div>

        <h2
          className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.96] text-[#171717]"
          style={{ textShadow: '0 2px 18px rgba(248, 247, 243, 0.85)' }}
        >
          <span className="block">{scene.headlinePrimary}</span>
          <span className="block italic text-[#C2A16A]">{scene.headlineAccent}</span>
        </h2>

        <p
          className="text-xs sm:text-sm leading-relaxed text-[#4F4F4F] max-w-[290px]"
          style={{ textShadow: '0 1px 12px rgba(248, 247, 243, 0.95)' }}
        >
          {scene.caption}
        </p>

        {scene.meta && (
          <div className="flex flex-wrap gap-5 pt-2">
            {scene.meta.map((item) => (
              <div key={item.label} className="border-l border-[#C2A16A] pl-2.5">
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#777777]">
                  {item.label}
                </p>
                <p className="text-xs font-medium text-[#171717] mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
