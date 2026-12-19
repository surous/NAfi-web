import React from "react";
import FadeInView from "@/components/motion/FadeInView";

export default function TestimonialTeaser() {
  return (
    <section className="bg-[var(--color-bg-light)] text-[var(--color-text-dark)] py-20 md:py-24">
      <div className="max-w-[var(--content-max-width)] mx-auto px-6">
        <FadeInView>
          <div className="max-w-3xl">
            <svg
              width="28"
              height="22"
              viewBox="0 0 28 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[var(--color-brand-dark)] mb-6"
              aria-hidden="true"
            >
              <path
                d="M11.6 0H5.2L0 11.2V22H10.4V11.2H5.6L11.6 0ZM27.6 0H21.2L16 11.2V22H26.4V11.2H21.6L27.6 0Z"
                fill="currentColor"
              />
            </svg>

            <blockquote className="text-2xl sm:text-3xl font-bold font-heading leading-[1.3] tracking-tight text-[var(--color-text-dark)] mb-6 text-balance">
              NAFI Solutions elevated Extreme Gym with a modern digital platform
              and streamlined our day-to-day operations.
            </blockquote>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold font-body text-[#3C4640]">
              <span
                className="w-4 h-px bg-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
              <span>Extreme Gym</span>
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
