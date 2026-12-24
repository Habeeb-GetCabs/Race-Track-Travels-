import { WHY_CHOOSE_ITEMS } from '../data/siteContent';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="bg-[#101010] text-white py-20 sm:py-24 border-y border-[#242422]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium tracking-[0.12em] text-[#C8A45D] mb-3">
            Why Choose Us
          </p>
          <h2
            id="why-heading"
            className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold text-white"
            style={{ textWrap: 'balance' }}
          >
            Built on Punctuality, Comfort &amp; Clear Communication
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div key={item.number} className="pt-6 border-t border-[#C8A45D]/50">
              <span className="text-xs font-semibold tracking-[0.12em] text-[#C8A45D] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C4C0B7]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
