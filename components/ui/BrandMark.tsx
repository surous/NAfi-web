import React from "react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className="w-7 h-7 rounded-[7px] bg-[var(--color-brand)] flex items-center justify-center shrink-0 shadow-sm"
        aria-hidden="true"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#090D0B"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 19V5l12 14V5" />
        </svg>
      </span>
      <span className="text-[15px] font-heading tracking-tight leading-none">
        <strong className="font-bold text-[var(--color-text-primary)]">NAFI</strong>{" "}
        <span className="font-normal text-[var(--color-text-secondary)]">Solutions</span>
      </span>
    </span>
  );
}
