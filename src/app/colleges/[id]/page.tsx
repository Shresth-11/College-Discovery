"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { College } from "@/types/college";
import { formatINR, formatLpa } from "@/lib/format";
import { useCompare } from "@/components/CompareContext";

type Tab = "overview" | "courses" | "placements" | "reviews";

export default function CollegeDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("overview");

  const { has, toggle, isFull } = useCompare();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/colleges/${id}`)
      .then((r) => r.json())
      .then((json) => {
        if (json.ok) setCollege(json.data);
        else setError(json.error || "Not found");
      })
      .catch(() => setError("Failed to load"))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-ink/10 w-32 rounded" />
          <div className="h-12 bg-ink/10 w-3/4 rounded" />
          <div className="h-4 bg-ink/10 w-1/2 rounded" />
          <div className="h-48 bg-ink/5 rounded-2xl mt-8" />
        </div>
      </div>
    );
  }

  if (error || !college) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-3xl">College not found</p>
        <p className="text-ink/60 mt-2 text-sm">{error}</p>
        <Link
          href="/"
          className="inline-block mt-6 px-4 py-2 text-sm bg-ink text-paper rounded-full"
        >
          ← Back to browse
        </Link>
      </div>
    );
  }

  const selected = has(college.id);
  const compareDisabled = !selected && isFull;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link
        href="/"
        className="text-sm text-ink/60 hover:text-ink inline-flex items-center gap-1"
      >
        ← Back to all colleges
      </Link>

      <div
        className="mt-6 rounded-3xl overflow-hidden p-8 sm:p-10 text-white"
        style={{
          background: `linear-gradient(135deg, ${college.accent}, ${college.accent}cc 70%, ${college.accent}77)`,
        }}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-white/80">
          <span>{college.type}</span>
          <span className="text-white/40">•</span>
          <span>Established {college.established}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
          {college.name}
        </h1>
        <p className="mt-2 text-white/80">
          {college.city}, {college.state}
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <Stat label="Rating" value={`${college.rating.toFixed(1)} / 5`} />
          <Stat label="Annual fees" value={formatINR(college.annualFees)} />
          <Stat
            label="Avg. package"
            value={formatLpa(college.placements.averagePackageLpa)}
          />
          <Stat
            label="Placement rate"
            value={`${college.placements.placementRate}%`}
          />
        </div>

        <button
          onClick={() => toggle(college.id)}
          disabled={compareDisabled}
          className={`mt-8 px-4 py-2 text-sm rounded-full transition-colors ${
            selected
              ? "bg-white text-ink"
              : compareDisabled
              ? "bg-white/10 text-white/40 cursor-not-allowed"
              : "bg-white/15 text-white hover:bg-white/25 backdrop-blur"
          }`}
        >
          {selected ? "✓ Added to compare" : "+ Add to compare"}
        </button>
      </div>

      <nav className="mt-10 flex gap-1 border-b border-ink/10 overflow-x-auto no-scrollbar">
        {(["overview", "courses", "placements", "reviews"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-3 text-sm capitalize transition-colors border-b-2 -mb-px ${
              tab === t
                ? "border-ink text-ink font-medium"
                : "border-transparent text-ink/50 hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </nav>

      <div className="mt-8 min-h-[300px]">
        {tab === "overview" && <OverviewTab college={college} />}
        {tab === "courses" && <CoursesTab college={college} />}
        {tab === "placements" && <PlacementsTab college={college} />}
        {tab === "reviews" && <ReviewsTab college={college} />}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-widest text-white/60">
        {label}
      </p>
      <p className="text-xl font-display mt-1">{value}</p>
    </div>
  );
}

function OverviewTab({ college }: { college: College }) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display text-2xl mb-3">About</h2>
        <p className="text-ink/80 leading-relaxed">{college.overview}</p>
      </section>
      <section>
        <h2 className="font-display text-2xl mb-3">Facilities</h2>
        <div className="flex flex-wrap gap-2">
          {college.facilities.map((f) => (
            <span
              key={f}
              className="text-sm bg-white border border-ink/10 px-3 py-1.5 rounded-full"
            >
              {f}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function CoursesTab({ college }: { college: College }) {
  return (
    <div className="overflow-x-auto -mx-6 px-6">
      <table className="w-full text-sm border-collapse min-w-[600px]">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wider text-ink/50 border-b border-ink/10">
            <th className="py-3 pr-4 font-medium">Course</th>
            <th className="py-3 pr-4 font-medium">Duration</th>
            <th className="py-3 pr-4 font-medium">Annual Fees</th>
            <th className="py-3 font-medium">Seats</th>
          </tr>
        </thead>
        <tbody>
          {college.courses.map((c) => (
            <tr key={c.name} className="border-b border-ink/5">
              <td className="py-4 pr-4 font-medium">{c.name}</td>
              <td className="py-4 pr-4 text-ink/70">{c.duration}</td>
              <td className="py-4 pr-4 text-ink/70">{formatINR(c.annualFees)}</td>
              <td className="py-4 text-ink/70">{c.seats}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PlacementsTab({ college }: { college: College }) {
  const p = college.placements;
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <BigStat label="Average Package" value={formatLpa(p.averagePackageLpa)} />
        <BigStat label="Highest Package" value={formatLpa(p.highestPackageLpa)} />
        <BigStat label="Placement Rate" value={`${p.placementRate}%`} />
      </div>
      <section>
        <h2 className="font-display text-2xl mb-3">Top recruiters</h2>
        <div className="flex flex-wrap gap-2">
          {p.topRecruiters.map((r) => (
            <span
              key={r}
              className="text-sm bg-white border border-ink/10 px-3 py-1.5 rounded-full"
            >
              {r}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function BigStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-ink/10 rounded-2xl p-5">
      <p className="text-xs uppercase tracking-wider text-ink/50">{label}</p>
      <p className="font-display text-3xl mt-2">{value}</p>
    </div>
  );
}

function ReviewsTab({ college }: { college: College }) {
  if (college.reviews.length === 0) {
    return <p className="text-ink/60">No reviews yet.</p>;
  }
  return (
    <div className="space-y-4">
      {college.reviews.map((r, i) => (
        <article
          key={i}
          className="bg-white border border-ink/10 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between">
            <p className="font-medium">{r.author}</p>
            <span className="text-sm text-ink/60">
              {"★".repeat(r.rating)}
              <span className="text-ink/20">{"★".repeat(5 - r.rating)}</span>
            </span>
          </div>
          <p className="text-ink/80 mt-2 leading-relaxed">{r.text}</p>
          <p className="text-xs text-ink/40 mt-3">{r.date}</p>
        </article>
      ))}
    </div>
  );
}
