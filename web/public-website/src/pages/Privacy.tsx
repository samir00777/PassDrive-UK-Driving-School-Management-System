import { PageBanner } from "@/components/layout/PageBanner";
import { SeoHead } from "@/components/shared/SeoHead";

// PLACEHOLDER UK GDPR Privacy Policy — MUST undergo qualified UK legal review before production.
export function Privacy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy (UK GDPR)"
        description="How PassDrive UK handles learner and instructor personal data under UK GDPR and the Data Protection Act 2018."
        path="/privacy"
      />
      <PageBanner
        eyebrow="UK GDPR & Data Protection"
        title="Privacy Policy"
        description="How PassDrive UK collects, stores, and protects learner and instructor personal information under the UK GDPR and Data Protection Act 2018."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-racing-green/15 bg-white p-8 text-sm leading-relaxed text-racing-green-dark shadow-xs sm:p-10">
          <div className="rounded-xl border border-gold/50 bg-gold/10 px-4 py-3 text-xs font-semibold text-racing-green-dark">
            PLACEHOLDER POLICY NOTICE: This UK GDPR template text is provided for structural
            demonstration and must be reviewed by a qualified UK legal adviser prior to launch.
          </div>

          <h2 className="font-heading text-2xl font-semibold">1. Data Controller</h2>
          <p className="text-muted-foreground">
            PassDrive UK Ltd (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) acts as the
            Data Controller for personal data submitted through our website enquiry and booking
            forms.
          </p>

          <h2 className="font-heading text-2xl font-semibold">2. Information We Collect</h2>
          <p className="text-muted-foreground">
            We collect your full name, email address, UK mobile telephone number, postcode, lesson
            transmission preference, and optional message details solely to match you with a local
            DVSA Approved Driving Instructor and respond to your enquiry.
          </p>

          <h2 className="font-heading text-2xl font-semibold">3. Lawful Basis &amp; Retention</h2>
          <p className="text-muted-foreground">
            We process booking enquiries under legitimate interests and pre-contractual steps (UK
            GDPR Article 6(1)(b) and (f)). Enquiry records are retained only for as long as needed
            to arrange tuition or comply with statutory obligations.
          </p>

          <h2 className="font-heading text-2xl font-semibold">4. Your UK GDPR Rights</h2>
          <p className="text-muted-foreground">
            Under UK data protection law, you hold rights of access, rectification, erasure,
            restriction, objection, and data portability, as well as the right to lodge a complaint
            with the Information Commissioner&apos;s Office (ICO).
          </p>
        </div>
      </section>
    </>
  );
}

export default Privacy;
