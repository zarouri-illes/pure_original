import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const { key } = await params;
  const objectKey = key.join("/");
  if (!objectKey.startsWith("products/")) {
    return NextResponse.json({ error: "Introuvable." }, { status: 404 });
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    if (!env.BUCKET) {
      return NextResponse.json({ error: "Stockage d'images indisponible." }, { status: 503 });
    }
    const object = await env.BUCKET.get(objectKey);
    if (!object) {
      return NextResponse.json({ error: "Image introuvable." }, { status: 404 });
    }

    const headers = new Headers();
    headers.set("content-type", object.httpMetadata?.contentType ?? "application/octet-stream");
    if (object.httpMetadata?.contentDisposition) {
      headers.set("content-disposition", object.httpMetadata.contentDisposition);
    }
    headers.set("etag", object.httpEtag);
    headers.set("cache-control", "public, max-age=31536000, immutable");
    return new Response(object.body as unknown as BodyInit, { headers });
  } catch (error) {
    console.error("[api/media] failed:", error);
    return NextResponse.json({ error: "Impossible de charger l'image." }, { status: 500 });
  }
}
