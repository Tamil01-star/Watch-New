import { FAQS } from '../data/faqs';

export function FAQ() {
  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Client Support</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">FAQs, Shipping &amp; Returns</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        <div className="space-y-4">
          {FAQS.map((f, idx) => (
            <div key={idx} className="border border-[#E8E5DE] bg-[#F8F7F3]/50 p-6 space-y-2">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C2A16A]">{f.category}</p>
              <h2 className="font-display text-2xl text-[#171717]">{f.question}</h2>
              <p className="text-sm text-[#555555] leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>

        <div id="shipping" className="border-t border-[#E8E5DE] pt-10 space-y-2">
          <h2 className="font-display text-3xl">Shipping Information</h2>
          <p className="text-sm text-[#666666] leading-relaxed">
            Standard insured delivery takes 4–6 business days and is complimentary above ₹9,999.
            Express air delivery is available for ₹599 (2–3 business days).
          </p>
        </div>

        <div id="returns" className="border-t border-[#E8E5DE] pt-10 space-y-2">
          <h2 className="font-display text-3xl">Return Policy</h2>
          <p className="text-sm text-[#666666] leading-relaxed">
            Unworn timepieces with intact stickers and complete original packaging may be returned
            or exchanged within 14 days of delivery.
          </p>
        </div>
      </div>
    </div>
  );
}
