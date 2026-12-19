import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg-footer)] border-t border-[var(--color-border)]">
      <div className="max-w-[var(--content-max-width)] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#9CA8A2] font-body">
          © 2026 NAFI Solutions
        </p>

        <div className="flex items-center gap-3 text-xs text-[#9CA8A2] font-body">
          <Link
            href="/privacy"
            className="hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            Privacy
          </Link>
          <span aria-hidden="true" className="text-[var(--color-text-disabled)]">
            ·
          </span>
          <Link
            href="/terms"
            className="hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
