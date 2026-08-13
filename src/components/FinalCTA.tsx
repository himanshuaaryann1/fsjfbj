import { Reveal } from "./Reveal";
import { img } from "../data/media";
import { site } from "../data/site";

export function FinalCTA() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-charcoal">
      <img
        src={img.nightCelebration}
        alt="Evening wedding celebration at Madhu Mahal Resort"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-24 text-center sm:px-8 lg:px-14">
        <Reveal>
          <span className="eyebrow text-champagne">Madhu Mahal Resort</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mx-auto mt-6 max-w-3xl text-balance text-4xl italic leading-tight text-ivory sm:text-5xl lg:text-6xl">
            Your Most Beautiful Moments Deserve A Beautiful Beginning.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-balance text-sm font-light leading-relaxed text-ivory/85 sm:text-base">
            Let's create a celebration your family will remember for years to
            come.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#planner"
              className="rounded-full bg-wine px-9 py-4 text-xs font-semibold uppercase tracking-widest-lux text-ivory shadow-lg shadow-black/40 transition-transform hover:scale-[1.03]"
            >
              Plan Your Wedding
            </a>
            <a
              href={site.phoneHref}
              className="rounded-full border border-ivory/60 px-9 py-4 text-xs font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-ivory/10"
            >
              Call Madhu Mahal
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
