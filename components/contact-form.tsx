"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/button-link";

const inquiryTypes = [
  "Government / municipal partnership",
  "Olympic legacy program",
  "Surf exchange / athlete program",
  "Cultural commerce / Makinohara green tea",
  "Media inquiry",
  "General",
];

const fieldClasses =
  "w-full rounded-sm border border-ink/15 bg-white px-4 py-3 text-base text-ink placeholder:text-stone/60 transition-colors duration-200 focus:border-navy-soft";

const labelClasses = "text-sm font-semibold text-charcoal";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-lg border border-sencha/30 bg-sencha/10 p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sencha text-white">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-medium tracking-tightest text-ink">
          Thank you — message ready to send.
        </h3>
        <p className="prose-measure text-stone">
          This is a front-end demonstration form. Connect it to your preferred
          email service or CRM to begin receiving partnership inquiries. We
          typically respond from our Tokyo or Makinohara office within two
          business days.
        </p>
        <ButtonLink
          href="/"
          variant="outline"
          icon={false}
          className="mt-2"
        >
          Back to home
        </ButtonLink>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-6 rounded-lg border border-ink/10 bg-white p-8 sm:p-10"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClasses}
            placeholder="Your full name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClasses}
            placeholder="you@organization.org"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="organization" className={labelClasses}>
            Organization
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            className={fieldClasses}
            placeholder="Government, NGB, sponsor, foundation…"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="role" className={labelClasses}>
            Role / Title
          </label>
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            className={fieldClasses}
            placeholder="Your title"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="inquiry" className={labelClasses}>
          Inquiry type
        </label>
        <select id="inquiry" name="inquiry" className={fieldClasses} defaultValue="">
          <option value="" disabled>
            Select a partnership track
          </option>
          {inquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${fieldClasses} resize-y`}
          placeholder="Tell us what you'd like to build."
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs text-stone">
          By submitting, you agree to be contacted about your inquiry. We never
          share your details.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-8 py-3.5 font-sans text-base font-semibold tracking-tightest text-white transition-colors duration-200 hover:bg-navy-soft focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-navy-soft cursor-pointer"
        >
          Send inquiry
        </button>
      </div>
    </form>
  );
}
