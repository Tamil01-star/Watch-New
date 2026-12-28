import { BookOpen, Film, Grid2X2, SlidersHorizontal } from 'lucide-react';

const DOCK_ITEMS = [
  { label: 'Film', href: '#hero', icon: Film },
  { label: 'Story', href: '#story', icon: BookOpen },
  { label: 'Details', href: '#details', icon: SlidersHorizontal },
  { label: 'Collection', href: '#collection', icon: Grid2X2 },
];

export function MobileBottomNav() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/92 backdrop-blur-md border-t border-[#E8E5DE] shadow-[0_-6px_24px_rgba(23,23,23,0.05)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-4 h-[58px]">
        {DOCK_ITEMS.map(({ label, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(href);
            }}
            className="flex flex-col items-center justify-center gap-1 text-[#555555] active:text-[#C2A16A] transition-colors"
          >
            <Icon className="w-[18px] h-[18px]" strokeWidth={1.6} />
            <span className="text-[9px] uppercase tracking-[0.14em] font-medium">
              {label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
