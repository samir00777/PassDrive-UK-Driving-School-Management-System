import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { PageBanner } from "@/components/layout/PageBanner";
import { OPENING_HOURS } from "@/data/catalog";
import { SITE_INFO } from "@/data/content";

export function Contact() {
  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact PassDrive UK"
        description="Speak with our pupil support team regarding instructor availability, intensive courses, or test-day car hire."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs">
            <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
              School Office &amp; Opening Hours
            </h2>

            <div className="space-y-3 text-sm text-racing-green-dark">
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </p>
            </div>

            <div className="border-t border-border pt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-racing-green-dark">
                <Clock className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                Tuition &amp; Support Hours
              </h3>
              <dl className="mt-3 space-y-2 text-sm">
                {OPENING_HOURS.map((slot) => (
                  <div key={slot.days} className="flex justify-between text-muted-foreground">
                    <dt>{slot.days}</dt>
                    <dd className="font-medium text-racing-green-dark">{slot.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map placeholder */}
            <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-racing-green/30 bg-cream p-6 text-center text-xs text-muted-foreground">
              Interactive UK Coverage Map Placeholder — St James&apos;s Square, London SW1Y 4LB
            </div>
          </div>

          <div className="rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs">
            <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
              Send a General Enquiry
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Looking to start driving lessons? Use our dedicated{" "}
              <Link to="/book" className="font-semibold text-racing-green underline">
                Lesson Booking Enquiry
              </Link>{" "}
              or message our team below.
            </p>
            <div className="mt-6 rounded-xl border border-border bg-cream/50 p-6 text-sm text-muted-foreground">
              Validated contact form will be connected in the next step.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
