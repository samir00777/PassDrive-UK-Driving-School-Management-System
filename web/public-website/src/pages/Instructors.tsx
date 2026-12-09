import { ShieldCheck, Car, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/layout/PageBanner";
import { SeoHead } from "@/components/shared/SeoHead";
import { INSTRUCTORS } from "@/data/catalog";

// PLACEHOLDER instructor profiles — replace with verified DVSA ADI roster from Django API
export function Instructors() {
  return (
    <>
      <SeoHead
        title="DVSA Approved Driving Instructors"
        description="Meet PassDrive UK Grade A and Grade B DVSA Approved Driving Instructors covering manual and automatic tuition."
        path="/instructors"
      />
      <PageBanner
        eyebrow="Our Teaching Faculty"
        title="DVSA Approved Driving Instructors"
        description="Every PassDrive UK instructor holds a current DVSA Approved Driving Instructor (ADI) green badge, enhanced DBS clearance, and dual-control tuition insurance."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSTRUCTORS.map((adi) => (
              <article
                key={adi.id}
                className="flex flex-col justify-between rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {/* Placeholder portrait monogram */}
                      <div
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-racing-green font-heading text-xl font-semibold text-gold"
                      >
                        {adi.initials}
                      </div>
                      <div>
                        <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
                          {adi.name}
                        </h2>
                        <p className="text-xs font-medium text-muted-foreground">
                          {adi.yearsExperience} years teaching experience · {adi.adiGrade}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-racing-green/20 bg-racing-green/10 px-3 py-1 text-xs font-semibold text-racing-green">
                      <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                      {adi.badgeLabel}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{adi.bio}</p>

                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-4 text-xs sm:grid-cols-2">
                    <div className="flex items-center gap-2 text-racing-green-dark">
                      <Car className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                      <span>
                        <strong>Tuition:</strong> {adi.transmission.join(" & ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-racing-green-dark">
                      <MapPin className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                      <span>
                        <strong>Postcodes:</strong> {adi.areas.join(", ")}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-muted-foreground">
                    Languages: {adi.languages.join(", ")}
                  </span>
                  <Link
                    to="/book"
                    className="text-sm font-semibold text-racing-green hover:text-gold-dark"
                  >
                    Request {adi.name.split(" ")[0]} &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Instructors;
