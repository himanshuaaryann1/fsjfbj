import {
  ParkingSquare,
  Snowflake,
  BedDouble,
  UtensilsCrossed,
  Flower2,
  Zap,
  Sparkles,
  Trees,
  Building2,
  Users,
} from "lucide-react";
import { Reveal, SectionEyebrow } from "./Reveal";

const amenities = [
  { icon: ParkingSquare, title: "Ample Parking" },
  { icon: Snowflake, title: "Air Conditioning" },
  { icon: BedDouble, title: "Guest Accommodation" },
  { icon: UtensilsCrossed, title: "In-House Catering" },
  { icon: Flower2, title: "Decoration Services" },
  { icon: Zap, title: "Power Backup" },
  { icon: Sparkles, title: "Bridal Room" },
  { icon: Trees, title: "Outdoor Space" },
  { icon: Building2, title: "Indoor Banquet Space" },
  { icon: Users, title: "Event Support Staff" },
];

export function Amenities() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <SectionEyebrow>Facilities</SectionEyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl italic text-charcoal sm:text-5xl">
            Everything Arranged For Your Comfort
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {amenities.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <div className="flex flex-col items-start gap-4 border-t border-champagne-dark pt-5">
                <item.icon size={26} strokeWidth={1.2} className="text-gold" />
                <span className="text-sm font-medium leading-snug text-charcoal">
                  {item.title}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
