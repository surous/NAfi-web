import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export default function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className="w-8 h-8 rounded-[8px] bg-[var(--color-brand)] flex items-center justify-center shrink-0 shadow-sm p-1"
        aria-hidden="true"
      >
        <Image
          src="/nafi-n.png"
          alt=""
          width={24}
          height={18}
          className="w-6 h-auto object-contain"
          priority
        />
      </span>
      <span className="text-[15px] font-heading tracking-tight leading-none">
        <strong className="font-bold text-[var(--color-text-primary)]">NAFI</strong>{" "}
        <span className="font-normal text-[var(--color-text-secondary)]">Solutions</span>
      </span>
    </span>
  );
}
