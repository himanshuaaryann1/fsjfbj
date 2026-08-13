import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal, SectionEyebrow } from "./Reveal";
import { galleryItems } from "../data/media";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length));
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryItems.length));

  return (
    <section id="gallery" className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>Moments Worth Remembering</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            A Glimpse Into Celebrations At Madhu Mahal
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4 lg:auto-rows-[240px]">
          {galleryItems.map((item, i) => {
            const spanClasses =
              i === 0
                ? "row-span-2 col-span-1"
                : i === 3
                ? "row-span-2 col-span-1 md:col-span-2"
                : i === 6
                ? "row-span-2 col-span-1"
                : i === 8
                ? "col-span-2"
                : "";
            return (
              <Reveal key={item.src + i} delay={0.03 * i} className={spanClasses}>
                <button
                  onClick={() => setActiveIndex(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-sm"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/20" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 sm:p-10"
            onClick={close}
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 text-ivory/80 transition-colors hover:text-ivory"
              aria-label="Close"
            >
              <X size={30} strokeWidth={1.5} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-ivory/70 transition-colors hover:text-ivory sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft size={36} strokeWidth={1.2} />
            </button>
            <motion.img
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={galleryItems[activeIndex].src}
              alt={galleryItems[activeIndex].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-[92vw] rounded-sm object-contain shadow-2xl"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 transition-colors hover:text-ivory sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight size={36} strokeWidth={1.2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
