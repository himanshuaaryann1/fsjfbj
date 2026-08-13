import { Reveal, SectionEyebrow } from "./Reveal";
import { img } from "../data/media";

const steps = [
  { num: "01", title: "Arrival", desc: "Your celebration begins the moment you arrive.", image: img.aerialCourtyard },
  { num: "02", title: "Welcome", desc: "Guests are welcomed into an elegant atmosphere.", image: img.corridorChandeliers },
  { num: "03", title: "Celebration", desc: "A beautifully designed setting brings everyone together.", image: img.joyfulDance },
  { num: "04", title: "Dining", desc: "An experience created around great food and hospitality.", image: img.banquetFloralBuffet },
  { num: "05", title: "Memories", desc: "Beautiful moments captured for years to come.", image: img.happyNewlywedsDelhi },
];

export function WeddingExperience() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>The Wedding Experience</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            A Journey Designed To Feel Effortless
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={0.08 * i} className="lg:col-span-1">
              <div className="flex flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-110"
                  />
                </div>
                <span className="font-display mt-5 text-2xl italic text-gold">{step.num}</span>
                <h3 className="font-display mt-1 text-2xl text-charcoal">{step.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-charcoal-soft">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
