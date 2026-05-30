"use client";

import Link from "next/link";
import type { College } from "@/types/college";
import { formatINR, formatLpa } from "@/lib/format";
import { useCompare } from "./CompareContext";

export default function CollegeCard({ college }: { college: College }) {
  const { has, toggle, isFull } = useCompare();
  const selected = has(college.id);
  const disabled = !selected && isFull;

  return (
    <article className="card-hover bg-white border border-ink/10 rounded-2xl overflow-hidden flex flex-col">
      <div
        className="h-32 relative"
        style={{
          background: `linear-gradient(135deg, ${college.accent}, ${college.accent}dd 60%, ${college.accent}88)`,
        }}
      >
        <div className="absolute inset-0 p-4 flex justify-between items-start">
          <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">
            {college.type}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">
            Est. {college.established}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 text-white">
          <span className="font-display text-3xl leading-none">
            {college.rating.toFixed(1)}
          </span>
          <span className="text-xs text-white/70 ml-1">/ 5</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <Link href={`/colleges/${college.slug}`} className="group">
          <h3 className="font-display text-xl leading-snug group-hover:underline decoration-1 underline-offset-4">
            {college.name}
          </h3>
        </Link>
        <p className="text-sm text-ink/60 mt-1">
          {college.city}, {college.state}
        </p>

        <div className="mt-4 pt-4 border-t border-ink/10 grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-ink/50">
              Annual Fees
            </p>
            <p className="font-medium mt-0.5">{formatINR(college.annualFees)}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wider text-ink/50">
              Avg. Package
            </p>
            <p className="font-medium mt-0.5">
              {formatLpa(college.placements.averagePackageLpa)}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link
            href={`/colleges/${college.slug}`}
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            View details →
          </Link>
          <button
            onClick={() => toggle(college.id)}
            disabled={disabled}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              selected
                ? "bg-ink text-paper border-ink"
                : disabled
                ? "border-ink/10 text-ink/30 cursor-not-allowed"
                : "border-ink/20 text-ink/70 hover:border-ink hover:text-ink"
            }`}
          >
            {selected ? "Added" : "Compare"}
          </button>
        </div>
      </div>
    </article>
  );
}
