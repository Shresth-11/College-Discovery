"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CollegeCard from "@/components/CollegeCard";
import FilterPanel, {
  Filters,
  INITIAL_FILTERS,
} from "@/components/FilterPanel";
import type { College } from "@/types/college";

type ApiResponse = {
  ok: boolean;
  error?: string;
  data?: {
    items: College[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    facets: { states: string[]; types: string[] };
  };
};

export default function HomePage() {
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS);
  const [debouncedQ, setDebouncedQ] = useState(filters.q);
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<College[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [facets, setFacets] = useState<{ states: string[]; types: string[] }>({
    states: ["All"],
    types: ["All"],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Debounce text search to avoid hammering the API on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(filters.q), 250);
    return () => clearTimeout(t);
  }, [filters.q]);

  // Reset to page 1 whenever filters change (except text mid-typing)
  useEffect(() => {
    setPage(1);
  }, [
    debouncedQ,
    filters.state,
    filters.type,
    filters.maxFees,
    filters.minRating,
    filters.sort,
  ]);

  const requestRef = useRef(0);

  useEffect(() => {
    const reqId = ++requestRef.current;
    const params = new URLSearchParams();
    if (debouncedQ) params.set("q", debouncedQ);
    if (filters.state && filters.state !== "All") params.set("state", filters.state);
    if (filters.type && filters.type !== "All") params.set("type", filters.type);
    if (filters.maxFees) params.set("maxFees", filters.maxFees);
    if (filters.minRating) params.set("minRating", filters.minRating);
    if (filters.sort) params.set("sort", filters.sort);
    params.set("page", String(page));
    params.set("pageSize", "9");

    setLoading(true);
    setError(null);

    fetch(`/api/colleges?${params.toString()}`)
      .then((r) => r.json() as Promise<ApiResponse>)
      .then((json) => {
        // Ignore stale responses
        if (reqId !== requestRef.current) return;
        if (!json.ok || !json.data) {
          setError(json.error || "Failed to load colleges");
          setItems([]);
          return;
        }
        setItems(json.data.items);
        setTotal(json.data.total);
        setTotalPages(json.data.totalPages);
        setFacets(json.data.facets);
      })
      .catch(() => {
        if (reqId !== requestRef.current) return;
        setError("Network error. Please try again.");
        setItems([]);
      })
      .finally(() => {
        if (reqId !== requestRef.current) return;
        setLoading(false);
      });
  }, [
    debouncedQ,
    filters.state,
    filters.type,
    filters.maxFees,
    filters.minRating,
    filters.sort,
    page,
  ]);

  const pageButtons = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= totalPages; i++) arr.push(i);
    return arr;
  }, [totalPages]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <section className="mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-ink/50">
          A clearer way to choose
        </p>
        <h1 className="font-display text-5xl sm:text-6xl mt-3 leading-[1.05] tracking-tight max-w-3xl">
          Find a college that <em className="italic font-normal">actually</em>{" "}
          fits the next four years of your life.
        </h1>
        <p className="mt-5 text-ink/70 max-w-xl">
          Browse Indian colleges by location, fees, ratings, and placements.
          Add up to three to a side-by-side comparison.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        <aside>
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            states={facets.states}
            types={facets.types}
            totalResults={total}
          />
        </aside>

        <section>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-900 text-sm rounded-xl p-4 mb-6">
              {error}
            </div>
          )}

          {loading && items.length === 0 ? (
            <SkeletonGrid />
          ) : items.length === 0 ? (
            <EmptyState onReset={() => setFilters(INITIAL_FILTERS)} />
          ) : (
            <>
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 transition-opacity ${
                  loading ? "opacity-60" : "opacity-100"
                }`}
              >
                {items.map((c) => (
                  <CollegeCard key={c.id} college={c} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                    className="px-3 py-1.5 text-sm border border-ink/15 rounded-lg disabled:opacity-30 hover:border-ink"
                  >
                    ← Prev
                  </button>
                  {pageButtons.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 text-sm rounded-lg transition-colors ${
                        p === page
                          ? "bg-ink text-paper"
                          : "border border-ink/15 hover:border-ink"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-3 py-1.5 text-sm border border-ink/15 rounded-lg disabled:opacity-30 hover:border-ink"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white border border-ink/10 rounded-2xl overflow-hidden animate-pulse"
        >
          <div className="h-32 bg-ink/5" />
          <div className="p-5 space-y-3">
            <div className="h-5 bg-ink/10 rounded w-3/4" />
            <div className="h-3 bg-ink/10 rounded w-1/2" />
            <div className="h-4 bg-ink/5 rounded w-full mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-16 border border-dashed border-ink/15 rounded-2xl">
      <p className="font-display text-2xl">No colleges match your filters.</p>
      <p className="text-sm text-ink/60 mt-2">
        Try widening the criteria or resetting.
      </p>
      <button
        onClick={onReset}
        className="mt-5 inline-block px-4 py-2 text-sm bg-ink text-paper rounded-full hover:bg-ink/90"
      >
        Reset filters
      </button>
    </div>
  );
}
