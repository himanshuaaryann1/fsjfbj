import { Reveal, SectionEyebrow } from "./Reveal";

const highlights = [
  { num: "01", title: "Elegant Wedding Spaces", desc: "Indoor and outdoor settings designed for ceremonies both intimate and grand." },
  { num: "02", title: "Grand Celebrations", desc: "Spaces that comfortably bring families and friends together in style." },
  { num: "03", title: "Premium Hospitality", desc: "A guest experience built around comfort, warmth and attention to detail." },
  { num: "04", title: "Memories That Last", desc: "A beautiful backdrop for the photographs you will treasure forever." },
];

export function Highlights() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>A Celebration Worth Remembering</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-3xl italic text-charcoal sm:text-4xl">
            Every detail, thoughtfully arranged for your special day.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <Reveal key={item.num} delay={0.1 * i}>
              <div className="border-t border-champagne-dark pt-6">
                <span className="font-display text-5xl italic text-gold">{item.num}</span>
                <h3 className="font-display mt-4 text-xl text-charcoal">{item.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-charcoal-soft">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
