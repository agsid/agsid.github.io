// Proxies PocketBase uploads, resized to WebP. PocketBase gives every upload a
// unique file name, so responses can be cached forever.
import type { APIRoute } from "astro";
import sharp from "sharp";
import { PB_URL } from "../../../../lib/data";

const COLLECTIONS = new Set(["projects", "volunteering", "awards", "activities"]);
const WIDTHS = new Set([400, 480, 640, 800, 960, 1280]);
const cache = new Map<string, Uint8Array<ArrayBuffer>>();

export const GET: APIRoute = async ({ params, url }) => {
  const { collection = "", id = "", file = "" } = params;
  const width = Number(url.searchParams.get("w") ?? 1280);
  if (!COLLECTIONS.has(collection) || !/^\w+$/.test(id) || !/^[\w.-]+$/.test(file) || !WIDTHS.has(width)) {
    return new Response("Not found", { status: 404 });
  }

  const key = `${collection}/${id}/${file}?${width}`;
  let body = cache.get(key);
  if (!body) {
    const upstream = await fetch(`${PB_URL}/api/files/${collection}/${id}/${file}`);
    if (!upstream.ok) return new Response("Not found", { status: 404 });
    const resized = await sharp(await upstream.arrayBuffer(), { animated: true })
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    body = new Uint8Array(resized);
    if (cache.size >= 200) cache.delete(cache.keys().next().value!);
    cache.set(key, body);
  }
  return new Response(body, {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  });
};
