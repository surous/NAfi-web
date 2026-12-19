import React from "react";
import Link from "next/link";
import FadeInView from "@/components/motion/FadeInView";

const weeklyCheckins = [
  { day: "M", height: "44%", count: 78, state: "muted" },
  { day: "T", height: "58%", count: 102, state: "muted" },
  { day: "W", height: "51%", count: 90, state: "muted" },
  { day: "T", height: "68%", count: 118, state: "soft" },
  { day: "F", height: "61%", count: 106, state: "soft" },
  { day: "S", height: "90%", count: 142, state: "active" },
  { day: "S", height: "74%", count: 126, state: "mid" },
];

const recentMembers = [
  {
    initials: "DB",
    name: "Dawit Bekele",
    meta: "EG-1042 · 08:14 AM",
    status: "Active · 3M",
    tone: "emerald",
  },
  {
    initials: "ST",
    name: "Sara Tadesse",
    meta: "EG-1089 · 09:02 AM",
    status: "Renews 2d",
    tone: "amber",
  },
];

export default function HeroSection() {
  return (
    <section className="relative bg-[var(--color-bg-page)] pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden">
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

          {/* Right: Realistic Layered Dashboard Mockups (GULBETOPS + EDUCORE) */}
          <div className="lg:col-span-6">
            <FadeInView delay={0.12} direction="right">
              <div className="relative max-w-[540px] mx-auto lg:ml-auto lg:mr-0 pl-3 sm:pl-10">
                {/* Main GULBETOPS Dashboard Window */}
                <div className="rounded-2xl bg-[#0D1310]/95 border border-white/[0.09] p-4 sm:p-5 pb-10 sm:pb-12 shadow-2xl">
                  {/* Window Top Bar */}
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/[0.06]">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <span className="text-[11px] font-mono text-[var(--color-text-secondary)] truncate">
                      gulbetops.et / extreme-gym
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#10B981]/12 text-[#34D399] border border-[#10B981]/25 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                      Live
                    </span>
                  </div>

                  {/* Operational KPIs */}
                  <div className="grid grid-cols-3 gap-2.5 mb-3.5">
                    <div className="rounded-xl bg-[#090D0B]/75 border border-white/[0.06] p-2.5 sm:p-3">
                      <p className="text-[10px] font-body text-[var(--color-text-disabled)] truncate">
                        <span className="hidden sm:inline">Active </span>Members
                      </p>
                      <div className="flex items-baseline justify-between gap-1 mt-1">
                        <span className="text-base sm:text-lg font-bold font-heading tabular-nums text-[var(--color-text-primary)]">
                          418
                        </span>
                        <span className="text-[10px] font-mono text-[#22C58B]">
                          +12
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#090D0B]/75 border border-white/[0.06] p-2.5 sm:p-3">
                      <p className="text-[10px] font-body text-[var(--color-text-disabled)] truncate">
                        Check-ins
                      </p>
                      <div className="flex items-baseline justify-between gap-1 mt-1">
                        <span className="text-base sm:text-lg font-bold font-heading tabular-nums text-[var(--color-text-primary)]">
                          142
                        </span>
                        <span className="text-[10px] font-mono text-[var(--color-text-secondary)]">
                          Today
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#090D0B]/75 border border-white/[0.06] p-2.5 sm:p-3">
                      <p className="text-[10px] font-body text-[var(--color-text-disabled)] truncate">
                        Renewals Due
                      </p>
                      <div className="flex items-baseline justify-between gap-1 mt-1">
                        <span className="text-base sm:text-lg font-bold font-heading tabular-nums text-[var(--color-text-primary)]">
                          19
                        </span>
                        <span className="text-[10px] font-mono text-amber-300">
                          3d
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Weekly Check-in Chart */}
                  <div className="rounded-xl bg-[#090D0B]/75 border border-white/[0.06] p-3 mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-medium font-body text-[var(--color-text-secondary)]">
                        Weekly Check-ins
                      </span>
                      <span className="text-[10px] font-mono text-[#34D399]">
                        +18.4% vs last wk
                      </span>
                    </div>

                    <div
                      className="relative flex items-end gap-2 h-20 pt-3.5 border-b border-white/[0.06] pb-1.5"
                      aria-hidden="true"
                    >
                      <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/[0.05]" />
                      {weeklyCheckins.map((bar, idx) => (
                        <div
                          key={idx}
                          className="relative flex-1 h-full flex flex-col justify-end items-center"
                        >
                          {bar.state === "active" && (
                            <span className="text-[9px] font-mono text-[#34D399] mb-1 leading-none">
                              {bar.count}
                            </span>
                          )}
                          <div
                            className="w-full rounded-t-sm transition-all duration-300"
                            style={{
                              height: bar.height,
                              backgroundColor:
                                bar.state === "active"
                                  ? "#22C58B"
                                  : bar.state === "mid"
                                    ? "#197B59"
                                    : bar.state === "soft"
                                      ? "#18382B"
                                      : "#17201C",
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between gap-2 pt-1.5" aria-hidden="true">
                      {weeklyCheckins.map((bar, idx) => (
                        <span
                          key={idx}
                          className={`flex-1 text-center text-[10px] font-mono ${
                            bar.state === "active"
                              ? "text-[#34D399] font-semibold"
                              : "text-[var(--color-text-disabled)]"
                          }`}
                        >
                          {bar.day}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Live Member Check-ins List */}
                  <div className="rounded-xl bg-[#090D0B]/75 border border-white/[0.06] divide-y divide-white/[0.06]">
                    {recentMembers.map((member) => (
                      <div
                        key={member.name}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-[#15241D] border border-[#22C58B]/25 flex items-center justify-center text-[10px] font-mono font-semibold text-[#34D399] shrink-0">
                            {member.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold font-body text-[var(--color-text-primary)] truncate">
                              {member.name}
                            </p>
                            <p className="text-[10px] font-mono text-[var(--color-text-disabled)] truncate">
                              {member.meta}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono shrink-0 ${
                            member.tone === "emerald"
                              ? "bg-[#10B981]/12 text-[#34D399] border border-[#10B981]/25"
                              : "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                          }`}
                        >
                          {member.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Realistic EDUCORE Card */}
                <div className="relative z-10 -mt-9 -ml-3 sm:-ml-10 w-[238px] sm:w-[264px] rounded-xl bg-[#111916] border border-white/[0.12] p-3.5 sm:p-4 shadow-2xl">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#5EEAD4]" />
                      <span className="text-[10px] font-mono font-semibold tracking-widest text-[var(--color-text-primary)] uppercase">
                        EDUCORE
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-[#5EEAD4]">
                      Term 2
                    </span>
                  </div>

                  <div className="mb-2.5">
                    <div className="flex items-center justify-between text-[11px] mb-1.5">
                      <span className="text-[var(--color-text-secondary)] font-body">
                        Attendance Today
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[var(--color-text-primary)]">
                        96.4%
                      </span>
                    </div>
                    <div
                      className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden"
                      aria-hidden="true"
                    >
                      <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#22C58B] to-[#5EEAD4]" />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-[10px] font-mono text-[var(--color-text-secondary)]">
                    <span>1,240 Students</span>
                    <span className="text-[#34D399]">84 Alerts Sent</span>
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
