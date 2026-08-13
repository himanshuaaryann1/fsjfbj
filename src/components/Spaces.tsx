import { Reveal, SectionEyebrow } from "./Reveal";
import { img } from "../data/media";

const spaces = [
  {
    title: "The Grand Hall",
    desc: "For receptions, ceremonies and large celebrations, set within an elegant chandelier-lit interior.",
    image: img.chandelierHall,
  },
  {
    title: "The Celebration Lawn",
    desc: "For open-air weddings, ceremonies and grand gatherings beneath the sky.",
    image: img.outdoorSetupLawn,
  },
  {
    title: "The Banquet Space",
    desc: "For elegant indoor celebrations, family functions and festive evenings.",
    image: img.emptyBanquetHall,
  },
  {
    title: "The Dining Experience",
    desc: "For memorable meals, warm hospitality and beautifully presented cuisine.",
    image: img.banquetFloralBuffet,
  },
];

export function Spaces() {
  return (
    <section id="spaces" className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>The Spaces</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            Spaces Made For Celebrations
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-14">
          {spaces.map((space, i) => (
            <Reveal key={space.title} delay={0.08 * i}>
              <div
                className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-5 lg:gap-14 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative aspect-[16/10] overflow-hidden rounded-sm lg:col-span-3">
                  <img
                    src={space.image}
                    alt={space.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
                <div className="lg:col-span-2">
                  <span className="font-display text-3xl italic text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display mt-3 text-3xl text-charcoal sm:text-4xl">
                    {space.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-charcoal-soft">
                    {space.desc}
                  </p>
                  <a
                    href="#planner"
                    className="mt-6 inline-flex items-center gap-2 border-b border-wine pb-1 text-xs font-semibold uppercase tracking-widest-lux text-wine transition-opacity hover:opacity-70"
                  >
                    Explore Space <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
