"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCompare } from "./CompareContext";
import type { College } from "@/types/college";

export default function CompareTray() {
  const { ids, remove, clear } = useCompare();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ids.length === 0) {
      setColleges([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all(
      ids.map((id) =>
        fetch(`/api/colleges/${id}`)
          .then((r) => r.json())
          .then((j) => (j.ok ? (j.data as College) : null))
          .catch(() => null)
      )
    ).then((results) => {
      if (cancelled) return;
      setColleges(results.filter((c): c is College => c !== null));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [ids]);

  if (ids.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl">
      <div className="bg-ink text-paper rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-medium text-paper/70 shrink-0">
            Compare:
          </span>
          {loading && colleges.length === 0 ? (
            <span className="text-xs text-paper/60">Loading…</span>
          ) : (
            colleges.map((c) => (
              <span
                key={c.id}
                className="flex items-center gap-1.5 bg-paper/10 rounded-full px-3 py-1 text-xs shrink-0"
              >
                {c.shortName}
                <button
                  onClick={() => remove(c.id)}
                  aria-label={`Remove ${c.shortName}`}
                  className="text-paper/60 hover:text-paper"
                >
                  ×
                </button>
              </span>
            ))
          )}
        </div>
        <button
          onClick={clear}
          className="text-xs text-paper/60 hover:text-paper px-2"
        >
          Clear
        </button>
        <Link
          href="/compare"
          className={`text-xs font-medium px-4 py-1.5 rounded-full transition-colors ${
            ids.length < 2
              ? "bg-paper/20 text-paper/60 cursor-not-allowed pointer-events-none"
              : "bg-paper text-ink hover:bg-paper/90"
          }`}
        >
          Compare {ids.length < 2 ? `(${ids.length}/2)` : `(${ids.length})`}
        </Link>
      </div>
    </div>
  );
}
