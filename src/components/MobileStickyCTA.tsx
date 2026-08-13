import { Phone, CalendarHeart } from "lucide-react";
import { site } from "../data/site";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-champagne-dark bg-ivory/95 backdrop-blur-md shadow-[0_-10px_30px_-15px_rgba(43,33,28,0.3)] lg:hidden">
      <a
        href={site.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 border-r border-champagne-dark py-4 text-xs font-semibold uppercase tracking-widest-lux text-wine"
      >
        <Phone size={15} /> Call Now
      </a>
      <a
        href="#planner"
        className="flex flex-1 items-center justify-center gap-2 bg-wine py-4 text-xs font-semibold uppercase tracking-widest-lux text-ivory"
      >
        <CalendarHeart size={15} /> Check Availability
      </a>
    </div>
  );
}
