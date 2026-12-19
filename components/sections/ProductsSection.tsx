"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FadeInView from "@/components/motion/FadeInView";

export default function ProductsSection() {
  const handleRequestEducoreDemo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent("nafi:prefill-contact", {
          detail: {
            message: "We would like to request a demo of EDUCORE for our school.",
          },
        })
      );
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="products"
      className="bg-[var(--color-bg-page)] py-20 md:py-24 scroll-mt-16"
    >
      <div className="max-w-[var(--content-max-width)] mx-auto px-6">
        <FadeInView>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-brand)] font-semibold mb-8">
            Products
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* GULBETOPS */}
          <FadeInView delay={0.04} className="h-full">
            <div className="relative overflow-hidden rounded-2xl bg-[#0D1310] border border-[var(--color-border)] p-8 sm:p-10 flex flex-col min-h-[268px] hover:border-[var(--color-border-brand)] transition-colors duration-200 h-full">
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 88% 12%, rgba(34, 197, 139, 0.16) 0%, transparent 62%)",
                }}
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono bg-[#141D18] border border-white/10 text-[#C8D3CE]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C58B]" />
                  Live at Extreme Gym
                </span>
              </div>

              <div className="relative z-10 mt-10 flex-1 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-[var(--color-text-primary)] mb-2.5">
                  GULBETOPS
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] font-body leading-relaxed mb-6 max-w-md">
                  Gym management for memberships, check-ins, renewals, and
                  revenue.
                </p>
                <Link
                  href="/services#gulbetops"
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold font-body text-[var(--color-brand)] hover:text-[var(--color-accent)] transition-colors w-fit"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </FadeInView>

          {/* EDUCORE */}
          <FadeInView delay={0.08} className="h-full">
            <div className="relative overflow-hidden rounded-2xl bg-[#0D1310] border border-[var(--color-border)] p-8 sm:p-10 flex flex-col min-h-[268px] hover:border-white/20 transition-colors duration-200 h-full">
              <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(circle at 88% 12%, rgba(94, 234, 212, 0.11) 0%, transparent 62%)",
                }}
              />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono bg-[#141D18] border border-white/10 text-[#C8D3CE]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4]" />
                  Ready to Deploy
                </span>
              </div>

              <div className="relative z-10 mt-10 flex-1 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight text-[var(--color-text-primary)] mb-2.5">
                  EDUCORE
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] font-body leading-relaxed mb-6 max-w-md">
                  School platform for attendance, grading, fees, and parent
                  updates.
                </p>
                <Link
                  href="/#contact"
                  onClick={handleRequestEducoreDemo}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold font-body text-[#5EEAD4] hover:text-white transition-colors w-fit"
                >
                  Request Demo
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
