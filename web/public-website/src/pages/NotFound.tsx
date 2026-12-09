import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { SeoHead } from "@/components/shared/SeoHead";

export function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404)"
        description="The requested PassDrive UK page could not be found."
        path="/404"
      />
      <section className="flex min-h-[75vh] items-center bg-racing-green pt-28 pb-20 text-cream">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">Error 404</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-cream sm:text-5xl">
            Wrong Turning — Page Not Found
          </h1>
          <p className="mt-4 text-base text-cream/80">
            The page you are looking for may have moved or is no longer signposted. Let us guide you
            back to the main road.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-racing-green-dark transition-colors hover:bg-gold-light"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Homepage
          </Link>
        </div>
      </section>
    </>
  );
}

export default NotFound;
