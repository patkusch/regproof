import { NextRequest, NextResponse } from "next/server";
import { approveCohort, ApprovalError } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    let body: { cohortId?: unknown; approver?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: false, error: "The request body must be JSON: { cohortId, approver }." }, { status: 400 });
    }
    const { cohortId, approver } = body ?? {};
    if (approver !== undefined && approver !== null && typeof approver !== "string") {
      return NextResponse.json({ ok: false, error: "The approver must be a name, written as text." }, { status: 400 });
    }
    const cohort = approveCohort(String(cohortId), approver ?? "");
    return NextResponse.json({ ok: true, cohort });
  } catch (e) {
    if (e instanceof ApprovalError) {
      return NextResponse.json({ ok: false, error: e.message }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: "Unexpected error" }, { status: 500 });
  }
}
