import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ApiError, apiPost } from "@/lib/api";
import {
  bookingSchema,
  normaliseUkPostcode,
  PREFERRED_DAY_OPTIONS,
  type BookingFormValues,
} from "@/lib/validation";

type SubmitState = "idle" | "success" | "error";

export function BookingForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      postcode: "",
      transmission: "manual",
      experienceLevel: "complete-beginner",
      preferredDays: ["Weekday Mornings"],
      message: "",
      privacyConsent: false,
      website: "",
    },
  });

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitState("idle");
    setFeedback("");

    // Honeypot check: silently ignore automated spam submissions
    if (values.website && values.website.trim().length > 0) {
      setSubmitState("success");
      setFeedback("Thank you. Your booking enquiry has been received.");
      reset();
      return;
    }

    try {
      await apiPost("/bookings/enquiry/", {
        full_name: values.fullName,
        email: values.email,
        mobile: values.mobile,
        postcode: normaliseUkPostcode(values.postcode),
        transmission: values.transmission,
        experience_level: values.experienceLevel,
        preferred_days: values.preferredDays,
        message: values.message ?? "",
        privacy_consent: values.privacyConsent,
      });
      setSubmitState("success");
      setFeedback("Thank you. Your booking enquiry has been sent to our pupil coordination team.");
      reset();
    } catch (error) {
      setSubmitState("error");
      if (error instanceof ApiError) {
        setFeedback(
          `Booking endpoint returned status ${error.status}. Once the Django backend is running, enquiries will be saved automatically.`
        );
      } else {
        setFeedback(
          "We could not reach the booking server right now (Django backend not connected yet). Please call or message us on WhatsApp for immediate scheduling."
        );
      }
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-racing-green-dark placeholder:text-muted-foreground/70 focus:border-racing-green focus:bg-white focus:outline-2 focus:outline-offset-1 focus:outline-gold";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Hidden honeypot field for basic spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-racing-green-dark">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Oliver Bennett"
            className={inputClass}
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-racing-green-dark">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.co.uk"
            className={inputClass}
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="mobile" className="block text-sm font-medium text-racing-green-dark">
            UK Mobile Number *
          </label>
          <input
            id="mobile"
            type="tel"
            placeholder="07700 900123 or +44 7700 900123"
            className={inputClass}
            aria-invalid={Boolean(errors.mobile)}
            {...register("mobile")}
          />
          {errors.mobile && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.mobile.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="postcode" className="block text-sm font-medium text-racing-green-dark">
            UK Postcode *
          </label>
          <input
            id="postcode"
            type="text"
            placeholder="e.g. SW1A 1AA"
            className={inputClass}
            aria-invalid={Boolean(errors.postcode)}
            {...register("postcode")}
          />
          {errors.postcode && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.postcode.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <fieldset>
          <legend className="block text-sm font-medium text-racing-green-dark">
            Transmission Preference *
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["manual", "automatic"] as const).map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm font-medium text-racing-green-dark has-checked:border-racing-green has-checked:bg-racing-green/10"
              >
                <input
                  type="radio"
                  value={option}
                  className="accent-racing-green"
                  {...register("transmission")}
                />
                <span className="capitalize">{option}</span>
              </label>
            ))}
          </div>
          {errors.transmission && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.transmission.message}
            </p>
          )}
        </fieldset>

        <div>
          <label
            htmlFor="experienceLevel"
            className="block text-sm font-medium text-racing-green-dark"
          >
            Experience Level *
          </label>
          <select
            id="experienceLevel"
            className={inputClass}
            aria-invalid={Boolean(errors.experienceLevel)}
            {...register("experienceLevel")}
          >
            <option value="complete-beginner">Complete Beginner (0 hours)</option>
            <option value="some-experience">Some Previous Lessons</option>
            <option value="test-ready">Test-Ready / Mock Assessment</option>
            <option value="international-licence">International Licence Conversion</option>
            <option value="refresher">Full-Licence Refresher</option>
          </select>
          {errors.experienceLevel && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.experienceLevel.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-racing-green-dark">
          Preferred Days &amp; Times *
        </legend>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PREFERRED_DAY_OPTIONS.map((slot) => (
            <label
              key={slot}
              className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-cream/40 px-4 py-2.5 text-sm text-racing-green-dark has-checked:border-racing-green has-checked:bg-racing-green/10"
            >
              <input
                type="checkbox"
                value={slot}
                className="accent-racing-green"
                {...register("preferredDays")}
              />
              <span>{slot}</span>
            </label>
          ))}
        </div>
        {errors.preferredDays && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.preferredDays.message}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-racing-green-dark">
          Additional Notes (optional)
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your target test date, pick-up location, or instructor preference..."
          className={inputClass}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
        />
        {errors.message && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 accent-racing-green"
            aria-invalid={Boolean(errors.privacyConsent)}
            {...register("privacyConsent")}
          />
          <span>
            I agree to PassDrive UK processing my enquiry details in accordance with the{" "}
            <Link to="/privacy" className="font-semibold text-racing-green underline">
              Privacy Policy
            </Link>
            . *
          </span>
        </label>
        {errors.privacyConsent && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.privacyConsent.message}
          </p>
        )}
      </div>

      {submitState !== "idle" && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
            submitState === "success"
              ? "border-racing-green/30 bg-racing-green/10 text-racing-green-dark"
              : "border-amber-600/30 bg-amber-50 text-amber-900"
          }`}
        >
          {submitState === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-racing-green"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-racing-green px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-racing-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{isSubmitting ? "Submitting Enquiry..." : "Submit Booking Enquiry"}</span>
      </button>
    </form>
  );
}
