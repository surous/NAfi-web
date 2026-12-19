import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing the use of the NAFI Solutions website and inquiries.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        badge="Legal"
        headline="Terms of Service"
        subheadline="General terms for using the NAFI Solutions website and requesting project work."
      />

      <section className="py-20 bg-[var(--color-bg-page)]">
        <div className="max-w-3xl mx-auto px-6 space-y-8 text-sm md:text-base text-[var(--color-text-secondary)] font-body leading-relaxed">
          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              1. Website Use
            </h2>
            <p>
              This website provides information about NAFI Solutions, our proprietary platforms (GULBETOPS and EDUCORE), and custom software engineering services. Content is provided for general informational purposes.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              2. Project Engagements
            </h2>
            <p>
              All custom software development, website builds, mobile applications, and platform deployments are governed by a separate written scope, timeline, and service agreement signed with each client.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              3. Intellectual Property
            </h2>
            <p>
              NAFI Solutions retains ownership of its proprietary platforms GULBETOPS and EDUCORE, along with website copy, branding, and visual assets, unless explicitly transferred under a client agreement.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold font-heading text-[var(--color-text-primary)] mb-2">
              4. Questions
            </h2>
            <p>
              For questions about these terms, contact{" "}
              <a href="mailto:support@nafisolutions.com.et" className="text-[var(--color-brand)] hover:underline">
                support@nafisolutions.com.et
              </a>{" "}
              or{" "}
              <Link href="/#contact" className="text-[var(--color-brand)] hover:underline">
                send us a message
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
