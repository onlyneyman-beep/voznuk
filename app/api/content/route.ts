import { NextResponse } from "next/server";
import { getContent, saveContent } from "@/lib/content";
import { isAuthed } from "@/lib/auth";
import type { SiteContent } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getContent());
}

export async function PUT(request: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || !body.site || !Array.isArray(body.works)) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  saveContent(body as SiteContent);
  return NextResponse.json({ ok: true });
}
