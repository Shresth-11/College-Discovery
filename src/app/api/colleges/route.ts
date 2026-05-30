import { NextRequest, NextResponse } from "next/server";
import {
  COLLEGES,
  filterColleges,
  sortColleges,
  ALL_STATES,
  ALL_TYPES,
} from "@/lib/colleges";

function parseNumber(v: string | null): number | undefined {
  if (v === null || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;

    const q = sp.get("q") ?? undefined;
    const state = sp.get("state") ?? undefined;
    const type = sp.get("type") ?? undefined;
    const minFees = parseNumber(sp.get("minFees"));
    const maxFees = parseNumber(sp.get("maxFees"));
    const minRating = parseNumber(sp.get("minRating"));
    const sort = (sp.get("sort") as
      | "rating"
      | "fees-asc"
      | "fees-desc"
      | "name"
      | null) ?? "rating";
    const page = Math.max(1, parseNumber(sp.get("page")) ?? 1);
    const pageSize = Math.min(50, Math.max(1, parseNumber(sp.get("pageSize")) ?? 9));

    const filtered = filterColleges(COLLEGES, {
      q: q || undefined,
      state: state && state !== "All" ? state : undefined,
      type: type && type !== "All" ? type : undefined,
      minFees,
      maxFees,
      minRating,
    });

    const sorted = sortColleges(filtered, sort);

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const items = sorted.slice(start, start + pageSize);

    return NextResponse.json({
      ok: true,
      data: {
        items,
        page: safePage,
        pageSize,
        total,
        totalPages,
        facets: {
          states: ["All", ...ALL_STATES],
          types: ["All", ...ALL_TYPES],
        },
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Failed to fetch colleges" },
      { status: 500 }
    );
  }
}
