import React from "react";
import FadeInView from "@/components/motion/FadeInView";

const services = [
  {
    num: "01",
    title: "Websites & Portals",
    desc: "Fast company sites, booking platforms, and e-commerce.",
  },
  {
    num: "02",
    title: "Mobile Apps",
    desc: "Android & iOS apps for customers and teams.",
  },
  {
    num: "03",
    title: "Business Software",
    desc: "Custom systems built around your workflow.",
  },
  {
    num: "04",
    title: "Cloud & AI",
    desc: "Scalable hosting, automation, and reporting.",
  },
];

export default function HomeAboutAndServices() {
  return (
    <section className="bg-[var(--color-bg-light)] text-[var(--color-text-dark)]">
      {/* ABOUT */}
      <div
        id="about"
        className="max-w-[var(--content-max-width)] mx-auto px-6 py-20 md:py-24 scroll-mt-16"
      >
        <FadeInView>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-brand-dark)] font-semibold mb-4">
            About
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-bold font-heading leading-[1.28] tracking-tight max-w-4xl text-[var(--color-text-dark)]">
            NAFI Solutions is an Ethiopian software company helping businesses,
            schools, and organizations{" "}
            <span className="text-[var(--color-brand-dark)]">
              replace manual work with reliable digital systems.
            </span>
          </h2>
        </FadeInView>
      </div>

      {/* Hairline divider */}
      <div className="max-w-[var(--content-max-width)] mx-auto px-6">
        <div className="border-t border-[var(--color-border-light)]" />
      </div>

      {/* SERVICES */}
      <div
        id="services"
        className="max-w-[var(--content-max-width)] mx-auto px-6 py-16 md:py-20 scroll-mt-16"
      >
        <FadeInView>
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-brand-dark)] font-semibold mb-8">
            Services
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((svc, idx) => (
            <FadeInView key={svc.num} delay={idx * 0.05}>
              <div className="h-full bg-[var(--color-bg-light-card)] rounded-2xl border border-[var(--color-border-light)] p-6 sm:p-7 flex flex-col justify-between min-h-[192px] shadow-[0_1px_2px_rgba(17,22,19,0.03)] hover:border-[rgba(31,122,84,0.3)] transition-colors duration-200">
                <span className="w-7 h-7 rounded-full bg-[var(--color-bg-light)] border border-[var(--color-border-light)] inline-flex items-center justify-center text-[11px] font-mono text-[var(--color-text-dark-muted)]">
                  {svc.num}
                </span>

                <div className="mt-8">
                  <h3 className="text-base font-bold font-heading text-[var(--color-text-dark)] mb-1.5">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[var(--color-text-dark-muted)] font-body leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
