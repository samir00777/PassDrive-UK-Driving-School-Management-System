import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { FOOTER_COLUMNS, SITE_INFO } from "@/data/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-racing-green-dark text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand heritage summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-racing-green text-gold">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-xl font-semibold text-gold">
                {SITE_INFO.brandName}{" "}
                <span className="font-normal text-cream">{SITE_INFO.brandRegion}</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-cream/75">
              DVSA-aligned manual and automatic driving tuition built around safety, clarity, and
              calm road craft across the United Kingdom.
            </p>
            <div className="space-y-2 pt-1 text-xs text-cream/75">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </p>
            </div>
          </div>

          {/* Columns 2–4: Navigation groups */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-4">
              <h2 className="font-heading text-base font-semibold tracking-wide text-gold">
                {col.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-cream/80 transition-colors hover:text-gold focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar with social links & copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-cream/70 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_INFO.brandName} {SITE_INFO.brandRegion} Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PassDrive UK on Instagram"
              className="rounded-full border border-gold/30 px-3 py-1 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PassDrive UK on LinkedIn"
              className="rounded-full border border-gold/30 px-3 py-1 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            >
              LinkedIn
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="PassDrive UK on YouTube"
              className="rounded-full border border-gold/30 px-3 py-1 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
