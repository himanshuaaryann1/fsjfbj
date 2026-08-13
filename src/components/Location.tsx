import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Reveal, SectionEyebrow } from "./Reveal";
import { site } from "../data/site";

export function Location() {
  return (
    <section id="location" className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>Find Us</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            Find Your Way To Madhu Mahal
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-2" delay={0.15}>
            <div className="flex h-full flex-col justify-between rounded-sm border border-champagne-dark bg-blush/30 p-8 sm:p-10">
              <div>
                <div className="flex items-start gap-4">
                  <MapPin size={22} strokeWidth={1.3} className="mt-1 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest-lux text-charcoal">
                      Address
                    </p>
                    <p className="mt-2 text-base font-light leading-relaxed text-charcoal-soft">
                      {site.addressLine1}
                      <br />
                      {site.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-start gap-4">
                  <Phone size={22} strokeWidth={1.3} className="mt-1 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest-lux text-charcoal">
                      Call Us
                    </p>
                    <a
                      href={site.phoneHref}
                      className="mt-2 block text-base font-light text-charcoal-soft transition-colors hover:text-wine"
                    >
                      {site.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3">
                <a
                  href={site.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-wine px-6 py-3 text-xs font-semibold uppercase tracking-widest-lux text-wine transition-colors hover:bg-wine hover:text-ivory"
                >
                  Get Directions <ArrowUpRight size={14} />
                </a>
                <a
                  href="#planner"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-wine px-6 py-3 text-xs font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-wine-dark"
                >
                  Plan Your Visit
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.2}>
            <div className="h-[420px] w-full overflow-hidden rounded-sm border border-champagne-dark grayscale-[15%] sm:h-full">
              <iframe
                title="Madhu Mahal Resort Location"
                src={site.mapsEmbedSrc}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
