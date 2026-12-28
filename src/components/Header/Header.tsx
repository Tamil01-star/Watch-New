import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const NAV_ITEMS = [
  { label: 'Film', href: '#hero', num: '01' },
  { label: 'Story', href: '#story', num: '02' },
  { label: 'Craftsmanship', href: '#craftsmanship', num: '03' },
  { label: 'Details', href: '#details', num: '04' },
  { label: 'Collection', href: '#collection', num: '05' },
  { label: 'About', href: '#brand-story', num: '06' },
];

export function Header() {
  const { isScrolled } = useScrollAnimation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const solid = isScrolled || mobileOpen;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          solid
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E8E5DE] shadow-[0_1px_18px_rgba(23,23,23,0.03)]'
            : 'bg-gradient-to-b from-[#F8F7F3]/85 via-[#F8F7F3]/30 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-[64px] sm:h-[72px] flex items-center justify-between gap-3">
          {/* Left: Real WATCH NEW Logo from Design/logo.png */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex items-center gap-2.5 group shrink-0 min-h-[44px]"
            aria-label="WATCH NEW Home"
          >
            <img
              src="/images/logo/logo.webp"
              alt="WATCH NEW logo"
              className="h-10 sm:h-11 w-10 sm:w-11 object-contain mix-blend-multiply brightness-[1.05] contrast-[1.05] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-base sm:text-xl font-semibold tracking-[0.22em] text-[#171717] uppercase whitespace-nowrap">
              Watch New
            </span>
          </a>

          {/* Center: Desktop Editorial Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="relative text-[11px] uppercase tracking-[0.2em] font-medium text-[#555555] hover:text-[#171717] transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[#C2A16A] after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Explore CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#collection');
              }}
              className="inline-flex items-center px-3.5 sm:px-5 py-2 border border-[#171717] text-[10px] uppercase tracking-[0.2em] font-medium text-[#171717] hover:bg-[#171717] hover:text-white transition-colors min-h-[38px]"
            >
              Explore
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 flex items-center justify-center text-[#171717] hover:text-[#C2A16A] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Light-Mode Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#171717]/25 backdrop-blur-[2px] flex justify-end animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="w-full max-w-[320px] h-full bg-white border-l border-[#E8E5DE] flex flex-col justify-between shadow-2xl animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div>
              <div className="px-6 h-[64px] border-b border-[#E8E5DE] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/logo/logo.webp"
                    alt="WATCH NEW logo"
                    className="h-9 w-9 object-contain mix-blend-multiply"
                  />
                  <span className="font-display text-lg font-semibold tracking-[0.2em] uppercase text-[#171717]">
                    Watch New
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 flex items-center justify-center text-[#171717] hover:text-[#C2A16A] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="px-6 py-6 flex flex-col divide-y divide-[#F2EEE6]" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="py-4 flex items-center justify-between group min-h-[52px]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-sans tracking-[0.2em] text-[#C2A16A]">
                        {item.num}
                      </span>
                      <span className="font-display text-2xl text-[#171717] group-hover:text-[#C2A16A] transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C2A16A] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Drawer Footer */}
            <div className="px-6 py-6 bg-[#F8F7F3] border-t border-[#E8E5DE] space-y-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#C2A16A]">
                Design Gallery
              </p>
              <p className="text-xs text-[#666666] leading-relaxed">
                Kala Ghoda, Mumbai · concierge@watchnew.in
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
