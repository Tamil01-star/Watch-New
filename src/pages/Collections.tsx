import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';

export function Collections() {
  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Signature Series</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">Collections</h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 grid md:grid-cols-2 gap-8">
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} to={`/shop?category=${c.categoryFilter}`} className="group border border-[#E8E5DE] bg-white hover:border-[#C2A16A] transition-colors overflow-hidden grid sm:grid-cols-12">
            <div className="sm:col-span-5 bg-[#F8F7F3] overflow-hidden">
              <img src={c.image} alt={c.name} className="w-full h-full min-h-[240px] object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="sm:col-span-7 p-7 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="eyebrow">{c.eyebrow}</p>
                <h2 className="font-display text-3xl">{c.name}</h2>
                <p className="text-sm text-[#666666] leading-relaxed">{c.description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#171717] group-hover:text-[#C2A16A]">
                Explore {c.pieceCount} Pieces <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
