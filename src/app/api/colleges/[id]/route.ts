import { NextRequest, NextResponse } from "next/server";
import { findCollegeById } from "@/lib/colleges";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const college = findCollegeById(params.id);
    if (!college) {
      return NextResponse.json(
        { ok: false, error: "College not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true, data: college });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Failed to fetch college" },
      { status: 500 }
    );
  }
}
