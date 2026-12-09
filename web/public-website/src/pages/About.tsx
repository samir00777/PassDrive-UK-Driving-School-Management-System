import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ABOUT_CTA, ABOUT_HERO } from "@/data/about";

// Public About Us page (/about). Reuses Navbar and Footer provided by App.tsx.
export function About() {
  return (
    <>
      {/* Page Hero with racing-green banner, breadcrumb, serif h1, and subtitle */}
      <section
        aria-labelledby="about-hero-heading"
        className="border-b border-gold/25 bg-racing-green pt-32 pb-16 text-cream"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs font-medium text-cream/80">
              <li>
                <Link
                  to={ABOUT_HERO.breadcrumbs[0].href}
                  className="transition-colors hover:text-gold focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {ABOUT_HERO.breadcrumbs[0].label}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
              </li>
              <li aria-current="page" className="text-gold">
                {ABOUT_HERO.breadcrumbs[1].label}
              </li>
            </ol>
          </nav>

          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {ABOUT_HERO.eyebrow}
          </p>
          <h1
            id="about-hero-heading"
            className="mt-3 font-heading text-3xl font-semibold text-cream sm:text-5xl"
          >
            {ABOUT_HERO.heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream/85">
            {ABOUT_HERO.subtitle}
          </p>
        </div>
      </section>

      {/* Section slots to be populated in Steps 3–5 */}
      <section aria-labelledby="history-heading" className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="history-heading"
            className="font-heading text-3xl font-semibold text-racing-green-dark"
          >
            Our History in Ruislip
          </h2>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="mission-heading"
            className="font-heading text-3xl font-semibold text-racing-green-dark"
          >
            Our Mission: Patient Tuition
          </h2>
        </div>
      </section>

      <section aria-labelledby="conduct-heading" className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="conduct-heading"
            className="font-heading text-3xl font-semibold text-racing-green-dark"
          >
            Our Commitment to the DVSA Code of Conduct
          </h2>
        </div>
      </section>

      {/* CTA Banner */}
      <section aria-labelledby="about-cta-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gold/40 bg-racing-green p-8 text-center text-cream shadow-xl sm:p-12">
            <h2
              id="about-cta-heading"
              className="font-heading text-3xl font-semibold text-cream sm:text-4xl"
            >
              {ABOUT_CTA.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream/85 sm:text-base">
              {ABOUT_CTA.subtitle}
            </p>
            <div className="mt-7">
              <Link
                to={ABOUT_CTA.buttonHref}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-racing-green-dark shadow-md transition-colors hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <span>{ABOUT_CTA.buttonLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
