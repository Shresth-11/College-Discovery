"use client";

export type Filters = {
  q: string;
  state: string;
  type: string;
  maxFees: string;
  minRating: string;
  sort: string;
};

export const INITIAL_FILTERS: Filters = {
  q: "",
  state: "All",
  type: "All",
  maxFees: "",
  minRating: "",
  sort: "rating",
};

type Props = {
  filters: Filters;
  setFilters: (f: Filters) => void;
  states: string[];
  types: string[];
  totalResults: number;
};

export default function FilterPanel({
  filters,
  setFilters,
  states,
  types,
  totalResults,
}: Props) {
  const update = (patch: Partial<Filters>) =>
    setFilters({ ...filters, ...patch });

  return (
    <div className="bg-white border border-ink/10 rounded-2xl p-5 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg">Refine</h2>
        <button
          onClick={() => setFilters(INITIAL_FILTERS)}
          className="text-xs text-ink/50 hover:text-ink"
        >
          Reset
        </button>
      </div>

      <label className="block">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          Search
        </span>
        <input
          type="text"
          value={filters.q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Name, city, state…"
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg focus:outline-none focus:border-ink"
        />
      </label>

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          State
        </span>
        <select
          value={filters.state}
          onChange={(e) => update({ state: e.target.value })}
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg bg-white focus:outline-none focus:border-ink"
        >
          {states.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          Type
        </span>
        <select
          value={filters.type}
          onChange={(e) => update({ type: e.target.value })}
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg bg-white focus:outline-none focus:border-ink"
        >
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          Max annual fees (₹)
        </span>
        <input
          type="number"
          inputMode="numeric"
          value={filters.maxFees}
          onChange={(e) => update({ maxFees: e.target.value })}
          placeholder="e.g. 500000"
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg focus:outline-none focus:border-ink"
        />
      </label>

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          Minimum rating
        </span>
        <select
          value={filters.minRating}
          onChange={(e) => update({ minRating: e.target.value })}
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg bg-white focus:outline-none focus:border-ink"
        >
          <option value="">Any</option>
          <option value="3.5">3.5+</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
        </select>
      </label>

      <label className="block mt-4">
        <span className="text-xs uppercase tracking-wider text-ink/50">
          Sort by
        </span>
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="mt-1.5 w-full px-3 py-2 text-sm border border-ink/15 rounded-lg bg-white focus:outline-none focus:border-ink"
        >
          <option value="rating">Top rated</option>
          <option value="fees-asc">Fees: low to high</option>
          <option value="fees-desc">Fees: high to low</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </label>

      <p className="mt-5 pt-4 border-t border-ink/10 text-xs text-ink/50">
        {totalResults} result{totalResults === 1 ? "" : "s"}
      </p>
    </div>
  );
}
