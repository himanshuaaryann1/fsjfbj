import { InstagramIcon } from "./SocialIcons";
import { Reveal, SectionEyebrow } from "./Reveal";
import { galleryItems } from "../data/media";
import { site } from "../data/site";

const feed = galleryItems.slice(0, 8);

export function InstagramFeed() {
  return (
    <section className="relative bg-ivory-deep px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionEyebrow className="justify-center">Follow The Celebrations</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-5 text-balance text-4xl italic text-charcoal sm:text-5xl">
              @{site.instagramHandle.replace("@", "")}
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {feed.map((item, i) => (
            <Reveal key={item.src + i} delay={0.05 * i}>
              <div className="group relative aspect-square overflow-hidden rounded-sm">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-wine/0 text-ivory opacity-0 transition-all duration-300 group-hover:bg-wine/40 group-hover:opacity-100">
                  <InstagramIcon size={22} className="stroke-[1.4]" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-wine px-8 py-3 text-xs font-semibold uppercase tracking-widest-lux text-wine transition-colors hover:bg-wine hover:text-ivory"
          >
            <InstagramIcon size={15} /> Follow {site.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
