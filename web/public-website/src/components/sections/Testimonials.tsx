import { Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { TESTIMONIALS_CONTENT } from "@/data/content";

// PLACEHOLDER CONTENT: Testimonials rendered here are illustrative sample reviews.
// Connect verified Trustpilot / Google review data from Django API before launch.
export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="overflow-hidden bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
            {TESTIMONIALS_CONTENT.eyebrow}
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
          >
            {TESTIMONIALS_CONTENT.heading}
          </h2>
          <p className="mt-2 text-xs font-medium text-muted-foreground">
            {TESTIMONIALS_CONTENT.disclaimer}
          </p>
        </div>
      </div>

      {/* Infinite marquee with pause-on-hover for readability */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-cream to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-cream to-transparent sm:w-28"
        />

        <Marquee pauseOnHover className="[--duration:42s] [--gap:1.25rem]">
          {TESTIMONIALS_CONTENT.items.map((item) => (
            <article
              key={item.name}
              className="flex w-80 shrink-0 flex-col justify-between rounded-2xl border border-racing-green/15 bg-white p-6 shadow-xs sm:w-96"
            >
              <div>
                <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-racing-green-dark">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="font-heading text-base font-semibold text-racing-green-dark">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.location} · {item.course}
                </p>
              </div>
            </article>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
