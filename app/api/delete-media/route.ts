import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";

const MEDIA_DIR = path.join(process.cwd(), "public", "media");

export async function POST(request: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const filePath = typeof body?.path === "string" ? body.path : "";
  if (!filePath.startsWith("/media/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  const resolved = path.resolve(path.join(process.cwd(), "public", filePath));
  if (!resolved.startsWith(MEDIA_DIR)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  if (fs.existsSync(resolved)) {
    fs.unlinkSync(resolved);
  }
  return NextResponse.json({ ok: true });
}
