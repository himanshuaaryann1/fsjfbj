import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
import { Reveal } from "./Reveal";
import { cinematicVideo } from "../data/media";

export function CinematicVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      v.muted = false;
      v.play();
      setPlaying(true);
    }
  };

  return (
    <section className="relative bg-charcoal px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <div className="relative aspect-video w-full overflow-hidden rounded-sm">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster={cinematicVideo.poster}
              loop
              playsInline
              onPause={() => setPlaying(false)}
            >
              <source src={cinematicVideo.src} type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40" />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-4 text-center">
              <span className="eyebrow text-champagne">Step Inside The Madhu Mahal Experience</span>
              <h2 className="font-display max-w-2xl text-balance text-3xl italic text-ivory sm:text-5xl">
                See The Celebration
              </h2>
              <button
                onClick={toggle}
                aria-label={playing ? "Pause video" : "Play video"}
                className="mt-2 flex h-16 w-16 items-center justify-center rounded-full border border-ivory/60 text-ivory backdrop-blur-sm transition-transform hover:scale-110 sm:h-20 sm:w-20"
              >
                {playing ? (
                  <Pause size={26} strokeWidth={1.3} />
                ) : (
                  <Play size={26} strokeWidth={1.3} className="ml-1" />
                )}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
