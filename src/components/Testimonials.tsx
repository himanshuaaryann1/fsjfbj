import { Star } from "lucide-react";
import { Reveal, SectionEyebrow } from "./Reveal";

const testimonials = [
  {
    quote:
      "[Placeholder testimonial] The setting, the hospitality and the attention to detail made our daughter's wedding truly memorable.",
    name: "[Guest Name]",
    event: "Wedding",
  },
  {
    quote:
      "[Placeholder testimonial] Our reception felt elegant and effortless from start to finish. Every guest was impressed.",
    name: "[Guest Name]",
    event: "Reception",
  },
  {
    quote:
      "[Placeholder testimonial] A beautiful venue with a warm team that made planning our celebration a joy.",
    name: "[Guest Name]",
    event: "Family Celebration",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>Guest Stories</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            Loved By Families. Remembered For The Moments.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + i} delay={0.1 * i}>
              <div className="flex h-full flex-col justify-between rounded-sm border border-champagne-dark bg-blush/40 p-8">
                <div>
                  <div className="flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="font-display mt-5 text-xl italic leading-snug text-charcoal">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-8">
                  <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="text-xs font-light uppercase tracking-widest-lux text-rose-dark">
                    {t.event}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs font-light text-charcoal-soft">
          Testimonials shown are placeholders for development purposes and
          will be replaced with verified guest reviews.
        </p>
      </div>
    </section>
  );
}
