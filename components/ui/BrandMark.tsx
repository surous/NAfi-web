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
        className="w-9 h-9 rounded-[9px] bg-[var(--color-brand)] flex items-center justify-center shrink-0 shadow-sm p-1.5"
        aria-hidden="true"
      >
        <Image
          src="/nafi-n.png"
          alt=""
          width={24}
          height={18}
          unoptimized
          className="w-full h-auto object-contain"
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
