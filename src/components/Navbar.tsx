import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, site } from "../data/site";
import { cn } from "../utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-ivory/90 shadow-[0_8px_30px_-15px_rgba(43,33,28,0.25)] backdrop-blur-md py-3"
          : "bg-gradient-to-b from-black/40 via-black/10 to-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <a href="#home" className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl sm:text-2xl tracking-[0.12em] transition-colors",
              scrolled ? "text-wine" : "text-ivory"
            )}
          >
            MADHU MAHAL RESORT
          </span>
          <span
            className={cn(
              "mt-1 hidden sm:block text-[0.58rem] tracking-widest-lux uppercase transition-colors",
              scrolled ? "text-charcoal-soft" : "text-ivory/80"
            )}
          >
            Luxury Weddings • Celebrations • Hospitality
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-[0.72rem] font-semibold uppercase tracking-widest-lux transition-colors hover:opacity-70",
                scrolled ? "text-charcoal-soft" : "text-ivory"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phoneHref}
            className={cn(
              "text-[0.72rem] font-semibold uppercase tracking-widest-lux transition-colors hover:opacity-70",
              scrolled ? "text-wine" : "text-ivory"
            )}
          >
            Check Availability
          </a>
          <a
            href="#planner"
            className="rounded-full border border-gold bg-wine px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-widest-lux text-ivory transition-colors hover:bg-wine-dark"
          >
            Plan Your Wedding
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          className={cn(
            "lg:hidden",
            scrolled ? "text-wine" : "text-ivory"
          )}
          aria-label="Open menu"
        >
          <Menu size={28} strokeWidth={1.5} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-ivory px-8 py-8 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl tracking-[0.12em] text-wine">
              MADHU MAHAL
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-wine">
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="mt-16 flex flex-1 flex-col gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-charcoal"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full border border-wine px-6 py-3.5 text-xs font-semibold uppercase tracking-widest-lux text-wine"
            >
              <Phone size={16} /> Call {site.phone}
            </a>
            <a
              href="#planner"
              onClick={() => setOpen(false)}
              className="rounded-full bg-wine px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-widest-lux text-ivory"
            >
              Plan Your Wedding
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
