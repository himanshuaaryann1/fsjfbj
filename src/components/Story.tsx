import { Reveal, SectionEyebrow } from "./Reveal";
import { img } from "../data/media";

export function Story() {
  return (
    <section id="experience" className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal y={40} className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm sm:aspect-[5/6]">
            <img
              src={img.chandelierHall}
              alt="Elegant chandelier-lit hall at Madhu Mahal Resort"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-ivory/20" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-56 rounded-sm border border-champagne-dark bg-ivory p-6 shadow-xl sm:block lg:-right-10">
            <p className="font-display text-4xl italic text-wine">est.</p>
            <p className="mt-1 text-xs font-light uppercase tracking-widest-lux text-charcoal-soft">
              A destination built for celebrations in Ambala
            </p>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionEyebrow>The Madhu Mahal Experience</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-balance text-4xl italic leading-tight text-charcoal sm:text-5xl">
              More Than A Venue.
              <br />
              The Beginning Of Your Story.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-balance text-[0.95rem] font-light leading-relaxed text-charcoal-soft">
              Madhu Mahal Resort is designed for the moments that matter most —
              weddings, receptions, family celebrations and gatherings that
              deserve a beautiful setting. Every corner of the resort is
              considered, from the warmth of the welcome to the elegance of
              the surroundings, so your celebration feels effortless and
              unforgettable.
            </p>
            <p className="mt-5 max-w-xl text-balance text-[0.95rem] font-light leading-relaxed text-charcoal-soft">
              With spaces suited to both intimate gatherings and grand
              celebrations, thoughtful hospitality and an atmosphere built for
              beautiful photographs, Madhu Mahal is where families come to
              celebrate the moments they will remember for a lifetime.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href="#spaces"
              className="mt-8 inline-flex items-center gap-2 border-b border-wine pb-1 text-xs font-semibold uppercase tracking-widest-lux text-wine transition-opacity hover:opacity-70"
            >
              Discover Madhu Mahal <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
