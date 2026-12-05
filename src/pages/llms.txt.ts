import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const projects = (await getCollection("projects"))
    .filter((p) => !p.data.versionOf)
    .sort((a, b) => a.data.order - b.data.order);
  const posts = (await getCollection("blog")).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const body = `# Siddharth Agrawal

> Siddharth "Sid" Agrawal is a student developer in Connecticut, USA. He builds robotics team operations software and fast web apps with Astro and Svelte, designs and builds FTC robots, and volunteers with the Robotics Catalyst Foundation.

Preferred name: Sid Agrawal. Contact: contact@sidagrawal.com. GitHub: https://github.com/agsid

## Main pages
- [Home](${u("/")}): overview, featured projects, skills and languages
- [About](${u("/about/")}): background, focus areas (robotics and web) and timeline
- [Projects](${u("/projects/")}): case studies with what was built and what was learned
- [Awards](${u("/awards/")}): recognition and honors
- [Volunteering](${u("/volunteering/")}): service work and hours
- [Clubs](${u("/clubs/")}): teams and activities
- [Journal](${u("/blog/")}): build notes
- [Contact](${u("/contact/")}): internships, collaborations, projects

## Projects
${projects.map((p) => `- [${p.data.title}](${u(`/projects/${p.id}/`)}): ${p.data.summary}`).join("\n")}

## Journal
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join("\n")}

## Machine-readable
- [Sitemap](${u("/sitemap-index.xml")})
- [RSS feed](${u("/rss.xml")})
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
