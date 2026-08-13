import { Reveal, SectionEyebrow } from "./Reveal";
import { img } from "../data/media";

const categories = [
  { title: "Indian Cuisine", image: img.thaliServing },
  { title: "Regional Specialties", image: img.dumplingsSamosas },
  { title: "Wedding Favourites", image: img.foodDisplay },
  { title: "Desserts", image: img.blossomTableSetting },
  { title: "Beverages", image: img.prayingBeforeFood },
];

export function Catering() {
  return (
    <section className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <SectionEyebrow>Hospitality &amp; Cuisine</SectionEyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display mt-5 max-w-xl text-balance text-4xl italic text-charcoal sm:text-5xl">
                A Feast Worth Remembering
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <a
              href="#planner"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-wine px-7 py-3 text-xs font-semibold uppercase tracking-widest-lux text-wine transition-colors hover:bg-wine hover:text-ivory"
            >
              Explore Catering Options
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={0.06 * i}>
              <div className="group relative aspect-[3/4] overflow-hidden rounded-sm">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 text-sm font-semibold uppercase tracking-wide text-ivory">
                  {cat.title}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-xs font-light leading-relaxed text-charcoal-soft">
          Menus are curated with your celebration in mind. Specific dishes and
          packages are shared during your personal consultation with our
          hospitality team.
        </p>
      </div>
    </section>
  );
}
