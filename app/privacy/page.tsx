import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NAFI Solutions handles project inquiries and client information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        headline="Privacy Policy"
        subheadline="How NAFI Solutions collects, uses, and protects your information."
      />

      <section className="py-20 bg-[var(--color-bg-page)]">
        <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm md:text-base text-[var(--color-text-secondary)] font-body leading-relaxed">
          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project inquiry through our website, we collect only the details you provide — such as your name, email address or phone number, company name, and project description.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use your contact details solely to respond to your inquiry, scope potential projects or product demos (such as GULBETOPS or EDUCORE), and communicate with you directly. We never sell or rent client contact details to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              3. Data Security &amp; Retention
            </h2>
            <p>
              We apply standard security practices to protect inquiry communications and retain client records only as long as necessary to support active discussions or ongoing service agreements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              4. Contact Us
            </h2>
            <p>
              If you have any questions or want your inquiry records removed, email{" "}
              <a href="mailto:support@nafisolutions.com.et" className="text-[var(--color-brand)] hover:underline">
                support@nafisolutions.com.et
              </a>{" "}
              or{" "}
              <Link href="/#contact" className="text-[var(--color-brand)] hover:underline">
                reach out directly
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
