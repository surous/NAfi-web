import React from "react";
import Link from "next/link";
import FadeInView from "@/components/motion/FadeInView";

const bars = [
  { height: "42%", active: false },
  { height: "54%", active: false },
  { height: "48%", active: false },
  { height: "64%", active: false },
  { height: "58%", active: "soft" },
  { height: "90%", active: true },
  { height: "72%", active: "mid" },
];

export default function HeroSection() {
  return (
    <section className="relative bg-[var(--color-bg-page)] pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Subtle emerald glow top-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 78% 24%, rgba(34, 197, 139, 0.14) 0%, transparent 68%)",
        }}
      />

      <div className="relative z-10 max-w-[var(--content-max-width)] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Headline, Subtext & CTAs */}
          <div className="lg:col-span-6">
            <FadeInView delay={0}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold font-heading tracking-tight leading-[1.08] mb-5 text-balance">
                <span className="text-[var(--color-text-primary)]">
                  Clean, dependable software{" "}
                </span>
                <span className="text-[#7D8C86]">for modern businesses.</span>
              </h1>
            </FadeInView>

            <FadeInView delay={0.08}>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-body leading-relaxed max-w-md mb-8">
                We build custom websites, mobile apps, and business platforms —
                including GULBETOPS and EDUCORE — in Adama, Ethiopia.
              </p>
            </FadeInView>

            <FadeInView delay={0.14}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#090D0B] px-6 py-3 text-xs sm:text-sm font-semibold font-body hover:bg-[#E7ECE9] transition-colors duration-200"
                >
                  Start a Project
                </Link>
                <Link
                  href="/#products"
                  className="inline-flex items-center justify-center rounded-full bg-transparent border border-[var(--color-border-strong)] text-[var(--color-text-primary)] px-6 py-3 text-xs sm:text-sm font-medium font-body hover:bg-white/[0.04] hover:border-white/25 transition-colors duration-200"
                >
                  View Products
                </Link>
              </div>
            </FadeInView>
          </div>

          {/* Right: Minimal Product Preview Graphic */}
          <div className="lg:col-span-6">
            <FadeInView delay={0.12} direction="right">
              <div className="relative max-w-lg mx-auto lg:ml-auto lg:mr-0 pb-6 pl-3 sm:pl-6">
                {/* Main GULBETOPS Card */}
                <div className="rounded-2xl bg-[#0D1310]/95 border border-white/[0.08] p-5 sm:p-6 shadow-2xl">
                  {/* Window Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="text-[11px] font-mono tracking-wider text-[var(--color-text-secondary)] uppercase">
                      GULBETOPS
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#10B981]/12 text-[#34D399] border border-[#10B981]/25">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                      Live
                    </span>
                  </div>

                  {/* Minimal Bar Visualization */}
                  <div
                    className="flex items-end gap-2.5 h-32 sm:h-36 pt-2 pb-5 border-b border-white/[0.06]"
                    aria-hidden="true"
                  >
                    {bars.map((bar, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t-md transition-all duration-300"
                        style={{
                          height: bar.height,
                          backgroundColor:
                            bar.active === true
                              ? "#22C58B"
                              : bar.active === "mid"
                                ? "#197B59"
                                : bar.active === "soft"
                                  ? "#173026"
                                  : "#151D19",
                        }}
                      />
                    ))}
                  </div>

                  {/* Minimal Status Rows */}
                  <div className="pt-5 flex items-center gap-3.5" aria-hidden="true">
                    <span className="w-7 h-7 rounded-full bg-[#172821] border border-[#22C58B]/20 shrink-0" />
                    <div className="space-y-2 flex-1">
                      <div className="h-2 rounded-full bg-white/10 w-3/5" />
                      <div className="h-2 rounded-full bg-white/[0.05] w-2/5" />
                    </div>
                  </div>
                </div>

                {/* Floating EDUCORE Mini Card */}
                <div className="relative z-10 -mt-10 sm:-mt-12 -ml-3 sm:-ml-6 w-48 sm:w-56 rounded-xl bg-[#111815] border border-white/10 p-4 shadow-2xl">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono tracking-widest text-[var(--color-text-secondary)] uppercase">
                      EDUCORE
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4]" />
                  </div>
                  <div className="space-y-2" aria-hidden="true">
                    <div className="h-1.5 rounded-full bg-[#22C58B] w-4/5" />
                    <div className="h-1.5 rounded-full bg-white/15 w-3/5" />
                    <div className="h-1.5 rounded-full bg-white/10 w-1/2" />
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
