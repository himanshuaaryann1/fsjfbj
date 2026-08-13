import { site, navLinks } from "../data/site";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="relative bg-ivory-deep px-5 pb-8 pt-16 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-12 border-b border-champagne-dark pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-2xl tracking-[0.1em] text-wine">
              MADHU MAHAL RESORT
            </span>
            <p className="mt-3 text-xs uppercase tracking-widest-lux text-charcoal-soft">
              {site.tagline}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest-lux text-charcoal">
              Address
            </p>
            <p className="mt-3 text-sm font-light leading-relaxed text-charcoal-soft">
              {site.addressLine1}
              <br />
              {site.addressLine2}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest-lux text-charcoal">
              Contact
            </p>
            <a
              href={site.phoneHref}
              className="mt-3 block text-sm font-light text-charcoal-soft transition-colors hover:text-wine"
            >
              {site.phone}
            </a>
            <div className="mt-5 flex items-center gap-4 text-charcoal-soft">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="transition-colors hover:text-wine">
                <InstagramIcon size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="transition-colors hover:text-wine">
                <FacebookIcon size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="transition-colors hover:text-wine">
                <YoutubeIcon size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest-lux text-charcoal">
              Explore
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-light text-charcoal-soft transition-colors hover:text-wine"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-[0.7rem] font-light uppercase tracking-widest-lux text-charcoal-soft">
          © 2026 Madhu Mahal Resort. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
