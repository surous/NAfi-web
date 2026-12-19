"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import BrandMark from "@/components/ui/BrandMark";

const navLinks = [
  { href: "/#services", label: "Services", matchPath: "/services" },
  { href: "/#products", label: "Products", matchPath: "/products" },
  { href: "/#about", label: "About", matchPath: "/about" },
  { href: "/#contact", label: "Contact", matchPath: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setScrolled(latest > 16);
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[rgba(9,13,11,0.88)] backdrop-blur-md border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav
        className="max-w-[var(--content-max-width)] mx-auto px-6 h-16 flex items-center justify-between gap-4"
        role="navigation"
        aria-label="Main navigation"
      >
        <Link href="/" aria-label="NAFI Solutions Home" className="shrink-0">
          <BrandMark />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map(({ href, label, matchPath }) => {
            const isActive = pathname === matchPath;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "text-xs font-medium font-body transition-colors duration-200",
                  isActive
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block shrink-0">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-full bg-white text-[#090D0B] px-4 py-2 text-xs font-semibold font-body hover:bg-[#E7ECE9] transition-colors duration-200"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden flex items-center justify-center p-2 rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-surface)] transition-colors cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-[rgba(9,13,11,0.98)] backdrop-blur-md border-b border-[var(--color-border)] shadow-2xl overflow-hidden"
          >
            <div className="max-w-[var(--content-max-width)] mx-auto px-6 py-6 flex flex-col gap-1">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium font-body text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] rounded-[var(--radius-sm)] hover:bg-[var(--color-bg-surface)] transition-colors"
                >
                  {label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center w-full rounded-full bg-white text-[#090D0B] px-5 py-2.5 text-sm font-semibold font-body hover:bg-[#E7ECE9] transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
