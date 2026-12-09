import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/layout/PageBanner";
import { SeoHead } from "@/components/shared/SeoHead";
import { LESSON_PACKAGES } from "@/data/catalog";

// PLACEHOLDER prices in GBP (£) — replace with final regional tariffs from Django API
export function Lessons() {
  return (
    <>
      <SeoHead
        title="Driving Lessons & Prices"
        description="Compare manual, automatic, intensive fast-track, Pass Plus, and refresher driving lesson prices in GBP (£) at PassDrive UK."
        path="/lessons"
      />
      <PageBanner
        eyebrow="Tuition & Tariffs"
        title="Lessons & Transparent Prices"
        description="Every tuition pathway includes one-to-one coaching in a modern dual-control vehicle, door-to-door pick-up, and structured DVSA progress tracking."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/35 bg-white px-5 py-4 text-sm text-racing-green-dark">
            <p>
              <strong>Note:</strong> Displayed tariffs are illustrative{" "}
              <span className="underline decoration-gold">placeholder prices</span> in GBP (&pound;)
              and will sync with your local postcode zone.
            </p>
            <Link to="/areas" className="font-semibold text-racing-green hover:text-gold-dark">
              Check postcode coverage &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LESSON_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs transition-colors hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-racing-green/10 px-3 py-1 text-xs font-semibold text-racing-green">
                      {pkg.transmission}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-racing-green-dark">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-heading text-2xl font-semibold text-racing-green-dark">
                    {pkg.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{pkg.duration}</p>

                  {/* PLACEHOLDER GBP price */}
                  <div className="mt-5 border-y border-border py-4">
                    <p className="font-heading text-3xl font-semibold text-racing-green">
                      &pound;{pkg.priceGbp.toLocaleString("en-GB")}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{pkg.priceUnit}</p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-racing-green-dark"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/book"
                  className="mt-7 inline-flex items-center justify-center rounded-full bg-racing-green px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Enquire About {pkg.title}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Lessons;
