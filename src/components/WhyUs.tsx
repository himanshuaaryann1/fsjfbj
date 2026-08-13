import { Reveal, SectionEyebrow } from "./Reveal";

const reasons = [
  { title: "Grand Setting", desc: "Beautiful spaces designed for memorable celebrations of every scale." },
  { title: "Elegant Ambience", desc: "A refined environment that brings together comfort and celebration." },
  { title: "Flexible Celebrations", desc: "Spaces suitable for intimate gatherings and grand wedding celebrations alike." },
  { title: "Thoughtful Hospitality", desc: "A guest experience designed around comfort, warmth and convenience." },
  { title: "Beautiful Memories", desc: "Designed to create photographs and moments worth remembering forever." },
  { title: "Complete Celebration", desc: "A destination where every important moment comes together beautifully." },
];

export function WhyUs() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>Why Madhu Mahal</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-5 max-w-xl text-balance text-4xl italic text-charcoal sm:text-5xl">
                A Celebration Designed Around You
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 divide-y divide-champagne-dark border-t border-champagne-dark sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={0.06 * i}>
              <div className="group px-1 py-8 sm:px-8">
                <span className="font-display text-2xl text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-3 text-2xl text-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-charcoal-soft">
                  {reason.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
