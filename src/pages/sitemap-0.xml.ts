import type { APIRoute } from "astro";
import { getPosts, getProjects } from "../lib/data";

export const GET: APIRoute = async ({ site }) => {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  const paths = [
    "/", "/about/", "/awards/", "/blog/", "/clubs/", "/cluvio/", "/contact/", "/projects/", "/volunteering/",
    ...posts.map((p) => `/blog/${p.id}/`),
    ...projects.map((p) => `/projects/${p.id}/`),
  ];
  const urls = paths.map((path) => {
    const [priority, changefreq] =
      path === "/" ? ["1.0", "weekly"]
      : /^\/(projects|about|blog)\/$/.test(path) ? ["0.9", "monthly"]
      : ["0.7", "monthly"];
    return `<url><loc>${new URL(path, site)}</loc><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
