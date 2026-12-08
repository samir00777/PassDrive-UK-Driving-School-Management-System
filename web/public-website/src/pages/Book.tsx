import { PageBanner } from "@/components/layout/PageBanner";

export function Book() {
  return (
    <>
      <PageBanner
        eyebrow="Start Your Journey"
        title="Book a Driving Lesson Enquiry"
        description="Share your postcode, transmission preference, and availability. We will match you with a DVSA Approved Driving Instructor in your area."
      />
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-racing-green/15 bg-white p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
              Pupil Booking Enquiry
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Full validated booking form arriving in the next commit.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Book;
