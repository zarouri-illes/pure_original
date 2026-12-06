import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const formData = await request.formData();
  const files = formData.getAll("files").filter((entry): entry is File => entry instanceof File);
  if (!files.length) return NextResponse.json({ error: "No files uploaded." }, { status: 400 });

  const directory = path.join(process.cwd(), "public", "images", "uploads");
  await mkdir(directory, { recursive: true });

  const urls: string[] = [];
  for (const file of files) {
    if (!allowed.has(file.type)) return NextResponse.json({ error: `Unsupported file type: ${file.type}` }, { status: 400 });
    if (file.size > 6 * 1024 * 1024) return NextResponse.json({ error: "Files must be under 6 MB." }, { status: 400 });
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60)}`;
    await writeFile(path.join(directory, safeName), Buffer.from(await file.arrayBuffer()));
    urls.push(`/images/uploads/${safeName}`);
  }
  return NextResponse.json({ urls });
}
