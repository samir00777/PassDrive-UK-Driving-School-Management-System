import { BookingForm } from "@/components/forms/BookingForm";
import { PageBanner } from "@/components/layout/PageBanner";
import { SeoHead } from "@/components/shared/SeoHead";

export function Book() {
  return (
    <>
      <SeoHead
        title="Book a Driving Lesson"
        description="Submit a driving lesson booking enquiry with your UK postcode, manual or automatic preference, and preferred schedule."
        path="/book"
      />
      <PageBanner
        eyebrow="Start Your Journey"
        title="Book a Driving Lesson Enquiry"
        description="Share your postcode, transmission preference, and availability. We will match you with a DVSA Approved Driving Instructor in your area."
      />
      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-racing-green/15 bg-white p-7 shadow-xs sm:p-10">
            <h2 className="font-heading text-2xl font-semibold text-racing-green-dark">
              Pupil Booking Enquiry
            </h2>
            <p className="mt-2 mb-7 text-sm text-muted-foreground">
              Fields marked with * are required. No payment is taken until your first lesson slot is
              confirmed with your instructor.
            </p>
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}

export default Book;
