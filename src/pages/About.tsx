import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, Watch } from 'lucide-react';

export function About() {
  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <section className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <img src="/images/logo/logo.webp" alt="WATCH NEW logo" className="w-20 h-20 object-contain mix-blend-multiply" />
            <p className="eyebrow">About WATCH NEW</p>
            <h1 className="font-display text-4xl sm:text-6xl leading-tight">
              Quiet Luxury Built for <span className="italic text-[#C2A16A]">Every Second.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              WATCH NEW unites serene light-filled aesthetics with enduring mechanical and quartz
              horology. Inspired by warm ivory guilloché dials, champagne gold PVD accents, and
              surgical-grade brushed steel, every timepiece is crafted to outlast fleeting trends.
            </p>
            <Link to="/shop" className="btn-luxury-primary">
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 bg-white border border-[#E8E5DE] p-2.5">
            <img src="/images/banners/chapter-dial.jpg" alt="WATCH NEW dial craftsmanship" className="w-full aspect-video object-cover" />
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid md:grid-cols-3 gap-7">
        {[
          { Icon: Watch, title: 'Reliable Calibres', text: 'Japanese quartz chronographs and 21–24 jewel automatic movements regulated for everyday accuracy.' },
          { Icon: Sparkles, title: 'Refined Materials', text: '316L brushed stainless steel, domed sapphire-coated crystal, champagne gold accents, and calfskin leather.' },
          { Icon: ShieldCheck, title: 'Enduring Assurance', text: 'Up to 3-year movement warranty, insured pan-India delivery, and 14-day effortless returns.' },
        ].map(({ Icon, title, text }) => (
          <div key={title} className="bg-[#F8F7F3] border border-[#E8E5DE] p-8 space-y-3">
            <Icon className="w-6 h-6 text-[#C2A16A]" strokeWidth={1.5} />
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="text-sm text-[#666666] leading-relaxed">{text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
