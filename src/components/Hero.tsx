import { motion } from "framer-motion";
import { heroVideo } from "../data/media";

export function Hero() {
  return (
    <section id="home" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-charcoal">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={heroVideo.poster}
      >
        <source src={heroVideo.src} type="video/mp4" />
      </video>

      {/* cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-14 sm:px-8 sm:pb-20 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-gold-light" />
          <span className="eyebrow text-champagne">Madhu Mahal Resort · Ambala</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-4xl text-balance text-[2.75rem] italic leading-[1.05] text-ivory sm:text-6xl md:text-7xl"
        >
          Where Your Forever Begins
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-balance text-sm font-light leading-relaxed text-ivory/85 sm:text-base"
        >
          A grand setting for unforgettable celebrations, timeless moments and
          beautiful beginnings.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#planner"
            className="rounded-full bg-wine px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-lux text-ivory shadow-lg shadow-black/30 transition-transform hover:scale-[1.03]"
          >
            Plan Your Wedding
          </a>
          <a
            href="#experience"
            className="rounded-full border border-ivory/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-ivory/10"
          >
            Explore The Venue
          </a>
        </motion.div>

        {/* floating info strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="mt-16 hidden gap-10 border-t border-ivory/20 pt-6 sm:flex"
        >
          {[
            ["Madhu Mahal Resort", "Ambala, Haryana"],
            ["Weddings", "Receptions • Celebrations"],
            ["Private Events", "By Appointment"],
          ].map(([title, sub]) => (
            <div key={title} className="flex flex-col">
              <span className="text-[0.68rem] font-semibold uppercase tracking-widest-lux text-champagne">
                {title}
              </span>
              <span className="mt-1 text-xs font-light text-ivory/70">{sub}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-2 sm:flex lg:right-14"
      >
        <span className="text-[0.6rem] font-semibold uppercase tracking-widest-lux text-ivory/80">
          Scroll To Discover
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-ivory/80"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
