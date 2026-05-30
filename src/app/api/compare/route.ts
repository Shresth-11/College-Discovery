import { NextRequest, NextResponse } from "next/server";
import { findCollegesByIds } from "@/lib/colleges";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const ids = Array.isArray(body?.ids) ? body.ids : [];

    if (ids.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Provide at least 2 college ids" },
        { status: 400 }
      );
    }
    if (ids.length > 3) {
      return NextResponse.json(
        { ok: false, error: "Cannot compare more than 3 colleges" },
        { status: 400 }
      );
    }

    const colleges = findCollegesByIds(ids.map(String));
    if (colleges.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Some college ids were invalid" },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, data: { colleges } });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Failed to compare colleges" },
      { status: 500 }
    );
  }
}
