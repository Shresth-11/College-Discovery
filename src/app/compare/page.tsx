"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { College } from "@/types/college";
import { formatINR, formatLpa } from "@/lib/format";
import { useCompare } from "@/components/CompareContext";

export default function ComparePage() {
  const { ids, remove, clear } = useCompare();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ids.length < 2) {
      setColleges([]);
      return;
    }
    setLoading(true);
    setError(null);

    fetch("/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids }),
    })
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) setColleges(json.data.colleges);
        else setError(json.error || "Failed to compare");
      })
      .catch(() => setError("Network error"))
      .finally(() => setLoading(false));
  }, [ids]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link
        href="/"
        className="text-sm text-ink/60 hover:text-ink inline-flex items-center gap-1"
      >
        ← Back to browse
      </Link>

      <div className="mt-4 flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
            Side by side
          </p>
          <h1 className="font-display text-4xl mt-2">Compare colleges</h1>
        </div>
        {ids.length > 0 && (
          <button
            onClick={clear}
            className="text-sm text-ink/60 hover:text-ink"
          >
            Clear all
          </button>
        )}
      </div>

      {ids.length < 2 ? (
        <EmptyCompare currentCount={ids.length} />
      ) : loading ? (
        <p className="mt-12 text-ink/60">Loading comparison…</p>
      ) : error ? (
        <div className="mt-8 bg-red-50 border border-red-200 text-red-900 text-sm rounded-xl p-4">
          {error}
        </div>
      ) : (
        <ComparisonTable colleges={colleges} onRemove={remove} />
      )}
    </div>
  );
}

function EmptyCompare({ currentCount }: { currentCount: number }) {
  return (
    <div className="mt-12 border border-dashed border-ink/15 rounded-2xl p-12 text-center">
      <p className="font-display text-2xl">
        {currentCount === 0
          ? "Add at least 2 colleges to compare"
          : "Add one more college"}
      </p>
      <p className="text-sm text-ink/60 mt-2">
        Browse the catalogue and tap <span className="font-medium">Compare</span>{" "}
        on the cards you want to evaluate side by side.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 px-4 py-2 text-sm bg-ink text-paper rounded-full hover:bg-ink/90"
      >
        Browse colleges
      </Link>
    </div>
  );
}

function ComparisonTable({
  colleges,
  onRemove,
}: {
  colleges: College[];
  onRemove: (id: string) => void;
}) {
  // Find best value in each numeric row, to highlight
  const bestByMetric = {
    rating: Math.max(...colleges.map((c) => c.rating)),
    fees: Math.min(...colleges.map((c) => c.annualFees)),
    avg: Math.max(...colleges.map((c) => c.placements.averagePackageLpa)),
    high: Math.max(...colleges.map((c) => c.placements.highestPackageLpa)),
    rate: Math.max(...colleges.map((c) => c.placements.placementRate)),
  };

  const gridCols =
    colleges.length === 2
      ? "grid-cols-[180px_1fr_1fr]"
      : "grid-cols-[180px_1fr_1fr_1fr]";

  const Row = ({
    label,
    render,
    best,
  }: {
    label: string;
    render: (c: College) => React.ReactNode;
    best?: (c: College) => boolean;
  }) => (
    <div
      className={`grid ${gridCols} gap-4 px-5 py-4 border-b border-ink/10 items-center`}
    >
      <div className="text-xs uppercase tracking-wider text-ink/50">
        {label}
      </div>
      {colleges.map((c) => {
        const isBest = best?.(c);
        return (
          <div
            key={c.id}
            className={`text-sm ${isBest ? "font-medium text-moss-700" : "text-ink/80"}`}
          >
            {render(c)}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="mt-8 bg-white border border-ink/10 rounded-2xl overflow-hidden">
      {/* Header row */}
      <div className={`grid ${gridCols} gap-4 px-5 py-5 bg-ink/[0.02] border-b border-ink/10`}>
        <div />
        {colleges.map((c) => (
          <div key={c.id} className="relative">
            <button
              onClick={() => onRemove(c.id)}
              aria-label={`Remove ${c.shortName}`}
              className="absolute top-0 right-0 text-ink/40 hover:text-ink text-lg leading-none"
            >
              ×
            </button>
            <div
              className="h-1 w-12 rounded-full mb-3"
              style={{ background: c.accent }}
            />
            <Link
              href={`/colleges/${c.slug}`}
              className="font-display text-lg leading-snug hover:underline underline-offset-4 block pr-6"
            >
              {c.name}
            </Link>
            <p className="text-xs text-ink/60 mt-1">
              {c.city}, {c.state}
            </p>
          </div>
        ))}
      </div>

      <Row
        label="Type"
        render={(c) => c.type}
      />
      <Row
        label="Established"
        render={(c) => c.established}
      />
      <Row
        label="Rating"
        render={(c) => `${c.rating.toFixed(1)} / 5`}
        best={(c) => c.rating === bestByMetric.rating}
      />
      <Row
        label="Annual fees"
        render={(c) => formatINR(c.annualFees)}
        best={(c) => c.annualFees === bestByMetric.fees}
      />
      <Row
        label="Avg. package"
        render={(c) => formatLpa(c.placements.averagePackageLpa)}
        best={(c) => c.placements.averagePackageLpa === bestByMetric.avg}
      />
      <Row
        label="Highest package"
        render={(c) => formatLpa(c.placements.highestPackageLpa)}
        best={(c) => c.placements.highestPackageLpa === bestByMetric.high}
      />
      <Row
        label="Placement rate"
        render={(c) => `${c.placements.placementRate}%`}
        best={(c) => c.placements.placementRate === bestByMetric.rate}
      />
      <Row
        label="Top recruiters"
        render={(c) => (
          <div className="flex flex-wrap gap-1.5">
            {c.placements.topRecruiters.slice(0, 4).map((r) => (
              <span
                key={r}
                className="text-[11px] bg-ink/5 px-2 py-0.5 rounded-full"
              >
                {r}
              </span>
            ))}
          </div>
        )}
      />
      <Row
        label="Courses"
        render={(c) => (
          <ul className="space-y-1">
            {c.courses.slice(0, 4).map((co) => (
              <li key={co.name} className="text-[13px] text-ink/70">
                {co.name}
              </li>
            ))}
          </ul>
        )}
      />

      <div className="px-5 py-4 bg-ink/[0.02] text-xs text-ink/50">
        Highlighted cells show the leading value for each metric.
      </div>
    </div>
  );
}
