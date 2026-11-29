import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { slugify } from "@/lib/content";

const MEDIA_DIR = path.join(process.cwd(), "public", "media");

const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "video/mp4": ".mp4",
  "video/webm": ".webm",
  "video/quicktime": ".mov",
};

export async function POST(request: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file" }, { status: 400 });
  }
  if (file.size > 200 * 1024 * 1024) {
    return NextResponse.json({ error: "File too large (max 200MB)" }, { status: 400 });
  }

  const ext =
    EXT_BY_TYPE[file.type] || (path.extname(file.name) || "").toLowerCase() || ".bin";
  const base = slugify(path.basename(file.name, path.extname(file.name))) || "media";
  fs.mkdirSync(MEDIA_DIR, { recursive: true });

  let name = `${base}${ext}`;
  let i = 1;
  while (fs.existsSync(path.join(MEDIA_DIR, name))) {
    name = `${base}-${i}${ext}`;
    i += 1;
  }

  const buf = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(MEDIA_DIR, name), buf);

  return NextResponse.json({ ok: true, path: `/media/${name}` });
}
