import { Reveal, SectionEyebrow } from "./Reveal";
import { img } from "../data/media";

const events = [
  { title: "Weddings", desc: "Grand celebrations created around your special day.", image: img.floralMandapPortrait },
  { title: "Receptions", desc: "Elegant evenings filled with family, friends and memories.", image: img.grandIndoorReception },
  { title: "Engagements", desc: "Beautiful settings for the beginning of your next chapter.", image: img.fieldCouple },
  { title: "Anniversaries", desc: "Celebrate the years that made your story.", image: img.loveEmbrace },
  { title: "Family Celebrations", desc: "Bring everyone together for unforgettable occasions.", image: img.pureJoy },
  { title: "Corporate & Private Events", desc: "Elegant spaces for special gatherings and events.", image: img.luxuryHallColumns },
];

export function Events() {
  return (
    <section id="events" className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>Celebrations</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            Events We Host
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, i) => (
            <Reveal key={event.title} delay={0.06 * i}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-ivory">{event.title}</h3>
                  <p className="mt-2 max-w-[85%] text-xs font-light leading-relaxed text-ivory/85">
                    {event.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
