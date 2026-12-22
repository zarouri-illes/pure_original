import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
    }
    const extension = ALLOWED_TYPES[file.type];
    if (!extension) {
      return NextResponse.json(
        { error: "Format non supporté. Utilise JPG, PNG, WEBP, GIF ou AVIF." },
        { status: 400 },
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "L'image ne doit pas dépasser 5 Mo." }, { status: 400 });
    }

    const { env } = await getCloudflareContext({ async: true });
    if (!env.BUCKET) {
      return NextResponse.json({ error: "Stockage d'images indisponible (R2 non configuré)." }, { status: 503 });
    }

    const key = `products/${crypto.randomUUID()}.${extension}`;
    const buffer = await file.arrayBuffer();
    await env.BUCKET.put(key, buffer, {
      httpMetadata: { contentType: file.type, cacheControl: "public, max-age=31536000, immutable" },
      customMetadata: { originalName: file.name },
    });

    return NextResponse.json({ url: `/api/media/${key}` }, { status: 201 });
  } catch (error) {
    console.error("[api/upload] failed:", error);
    return NextResponse.json({ error: "Impossible de téléverser l'image pour le moment." }, { status: 500 });
  }
}
