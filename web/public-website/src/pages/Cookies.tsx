import { PageBanner } from "@/components/layout/PageBanner";
import { SeoHead } from "@/components/shared/SeoHead";

// PLACEHOLDER UK Cookie Policy — review alongside final analytics & Django session cookie usage.
export function Cookies() {
  return (
    <>
      <SeoHead
        title="Cookie Policy"
        description="Details of strictly necessary security cookies and optional analytics consent preferences at PassDrive UK."
        path="/cookies"
      />
      <PageBanner
        eyebrow="PECR & Cookie Compliance"
        title="Cookie Policy"
        description="Details of strictly necessary cookies and optional preference/analytics storage used on the PassDrive UK website."
      />

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-racing-green/15 bg-white p-8 text-sm leading-relaxed text-racing-green-dark shadow-xs sm:p-10">
          <div className="rounded-xl border border-gold/50 bg-gold/10 px-4 py-3 text-xs font-semibold text-racing-green-dark">
            PLACEHOLDER POLICY NOTICE: Review with your legal and compliance team once backend
            session and analytics tools are finalised.
          </div>

          <h2 className="font-heading text-2xl font-semibold">1. Essential Cookies</h2>
          <p className="text-muted-foreground">
            Strictly necessary cookies (such as Django&apos;s <code>csrftoken</code> security cookie
            and your cookie consent preference) are required for secure form submission and basic
            site functionality.
          </p>

          <h2 className="font-heading text-2xl font-semibold">2. Optional Analytics Cookies</h2>
          <p className="text-muted-foreground">
            Non-essential analytics scripts are never loaded unless you explicitly choose
            &ldquo;Accept&rdquo; in our UK GDPR cookie banner. You can change or withdraw your
            choice at any time via browser storage settings.
          </p>
        </div>
      </section>
    </>
  );
}

export default Cookies;
