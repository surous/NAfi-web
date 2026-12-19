"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import FadeInView from "@/components/motion/FadeInView";

type Status = "idle" | "loading" | "success" | "error";

export default function HomeContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<{ message?: string }>;
      if (customEvent.detail?.message && !message.trim()) {
        setMessage(customEvent.detail.message);
      }
    };
    window.addEventListener("nafi:prefill-contact", handler);
    return () => window.removeEventListener("nafi:prefill-contact", handler);
  }, [message]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (contact.trim().length < 5) {
      setErrorMsg("Please enter a valid email address or phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please describe your project (at least 10 characters).");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          message: message.trim(),
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus("success");
        setName("");
        setContact("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(json.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[var(--color-bg-page)] py-20 md:py-24 overflow-hidden scroll-mt-16"
    >
      {/* Subtle emerald top glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(34, 197, 139, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[var(--content-max-width)] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <FadeInView>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--color-brand)] font-semibold mb-4">
                Contact
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-[var(--color-text-primary)] leading-[1.12] mb-4">
                Have a project in mind?
              </h2>

              <p className="text-sm text-[var(--color-text-secondary)] font-body leading-relaxed mb-8 max-w-sm">
                Tell us what you&apos;re building — we reply within 24 hours.
              </p>

              <ul className="space-y-4 mb-8">
                <li>
                  <a
                    href="mailto:support@nafisolutions.com.et"
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#131C17] border border-white/10 flex items-center justify-center text-[var(--color-brand)] shrink-0 mt-0.5">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-disabled)]">
                        Email
                      </span>
                      <span className="text-sm font-body text-[var(--color-text-primary)] group-hover:text-[var(--color-brand)] transition-colors">
                        support@nafisolutions.com.et
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href="tel:+251959360016"
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#131C17] border border-white/10 flex items-center justify-center text-[var(--color-brand)] shrink-0 mt-0.5">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-disabled)]">
                        Phone
                      </span>
                      <span className="text-sm font-body text-[var(--color-text-primary)] group-hover:text-[var(--color-brand)] transition-colors">
                        +251 959 36 00 16
                      </span>
                    </span>
                  </a>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="w-8 h-8 rounded-full bg-[#131C17] border border-white/10 flex items-center justify-center text-[var(--color-brand)] shrink-0 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-disabled)]">
                      Location
                    </span>
                    <span className="text-sm font-body text-[var(--color-text-primary)]">
                      Adama, Ethiopia
                    </span>
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://wa.me/251959360016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full text-xs font-medium font-body text-[var(--color-text-secondary)] border border-white/12 bg-white/[0.02] hover:text-white hover:border-white/25 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href="https://t.me/NafiSolutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 rounded-full text-xs font-medium font-body text-[var(--color-text-secondary)] border border-white/12 bg-white/[0.02] hover:text-white hover:border-white/25 transition-colors"
                >
                  Telegram
                </a>
              </div>
            </FadeInView>
          </div>

          {/* Right column: 3-field form card */}
          <div className="lg:col-span-7">
            <FadeInView delay={0.08}>
              <div className="bg-[#0D1310] border border-[var(--color-border)] rounded-2xl p-6 sm:p-8">
                {status === "success" ? (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#22C58B]/12 border border-[#22C58B]/30 flex items-center justify-center mx-auto mb-4 text-[#22C58B]">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-[var(--color-text-primary)] mb-2">
                      Message Sent
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] font-body mb-6">
                      Thank you! We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="text-xs font-semibold text-[var(--color-brand)] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="home-contact-name"
                        className="block text-xs font-medium font-body text-[var(--color-text-secondary)] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="home-contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-[var(--radius-sm)] bg-[#090D0B] border border-[var(--color-border)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] font-body focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-reach"
                        className="block text-xs font-medium font-body text-[var(--color-text-secondary)] mb-1.5"
                      >
                        Email or Phone
                      </label>
                      <input
                        id="home-contact-reach"
                        name="contact"
                        type="text"
                        autoComplete="email"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        className="w-full rounded-[var(--radius-sm)] bg-[#090D0B] border border-[var(--color-border)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] font-body focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-details"
                        className="block text-xs font-medium font-body text-[var(--color-text-secondary)] mb-1.5"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="home-contact-details"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full rounded-[var(--radius-sm)] bg-[#090D0B] border border-[var(--color-border)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] font-body focus:outline-none focus:border-[var(--color-brand)] transition-colors resize-none"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs text-[var(--color-error)] font-body">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#090D0B] py-3 px-6 text-sm font-semibold font-body hover:bg-[#E7ECE9] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
