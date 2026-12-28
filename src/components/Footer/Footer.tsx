import { Instagram, Facebook, Youtube, Mail } from 'lucide-react';

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F8F7F3] border-t border-[#E8E5DE] text-[#171717] pb-20 md:pb-0">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
        {/* Brand with Official Logo */}
        <div className="md:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-3">
            <img
              src="/images/logo/logo.webp"
              alt="WATCH NEW official logo"
              className="w-14 h-14 object-contain mix-blend-multiply"
            />
            <span className="font-display text-2xl font-semibold tracking-[0.22em] uppercase">
              Watch New
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#777777] max-w-sm">
            Timeless horology presented in serene daylight. An editorial luxury watch showcase
            uniting champagne gold detailing, brushed 316L steel, and calm proportion.
          </p>
          <div className="flex items-center gap-3 pt-1">
            {[
              { icon: Instagram, label: 'Instagram' },
              { icon: Facebook, label: 'Facebook' },
              { icon: Youtube, label: 'YouTube' },
              { icon: Mail, label: 'Email' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#brand-story"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#brand-story');
                }}
                aria-label={label}
                className="w-10 h-10 border border-[#E8E5DE] bg-white flex items-center justify-center text-[#171717] hover:border-[#C2A16A] hover:text-[#C2A16A] transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3 space-y-4">
          <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] font-semibold text-[#171717]">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-[#777777]">
            {[
              ['Cinematic Film', '#hero'],
              ['The Story', '#story'],
              ['Craftsmanship', '#craftsmanship'],
              ['Watch Details', '#details'],
              ['Featured Collection', '#collection'],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(href);
                  }}
                  className="hover:text-[#C2A16A] transition-colors inline-block py-0.5"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Atelier */}
        <div className="md:col-span-4 space-y-4">
          <h3 className="text-[11px] font-sans uppercase tracking-[0.22em] font-semibold text-[#171717]">
            Atelier
          </h3>
          <p className="text-sm text-[#777777] leading-relaxed">
            Kala Ghoda Design Gallery<br />
            Mumbai, India
          </p>
          <p className="text-sm text-[#777777]">concierge@watchnew.in</p>
        </div>
      </div>

      <div className="border-t border-[#E8E5DE] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#777777]">
          <p>&copy; 2026 WATCH NEW. All Rights Reserved.</p>
          <p className="text-[11px] tracking-wide">
            Luxury Watch UI Showcase · Light Mode Editorial Edition
          </p>
        </div>
      </div>
    </footer>
  );
}
