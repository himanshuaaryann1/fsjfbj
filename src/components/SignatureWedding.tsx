import { Reveal } from "./Reveal";
import { img } from "../data/media";
import { site } from "../data/site";

export function SignatureWedding() {
  return (
    <section id="signature-wedding" className="relative flex min-h-[92vh] items-center overflow-hidden bg-charcoal">
      <img
        src={img.coupleEmbraceLandscape}
        alt="Bride and groom embracing at an Indian wedding celebration"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 py-24 sm:px-8 lg:px-14">
        <div className="max-w-2xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold-light" />
              <span className="eyebrow text-champagne">For The Couple</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display mt-6 text-balance text-4xl italic leading-tight text-ivory sm:text-5xl lg:text-6xl">
              Your Wedding Deserves A Setting This Beautiful.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-balance text-sm font-light leading-relaxed text-ivory/85 sm:text-base">
              From the first arrival to the final celebration, create a
              wedding experience surrounded by elegance, warmth and
              unforgettable moments — crafted around your family and your
              story.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#planner"
                className="rounded-full bg-wine px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-lux text-ivory shadow-lg shadow-black/30 transition-transform hover:scale-[1.03]"
              >
                Start Planning Your Wedding
              </a>
              <a
                href={site.phoneHref}
                className="rounded-full border border-ivory/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-ivory/10"
              >
                Call {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
