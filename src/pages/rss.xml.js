import rss from "@astrojs/rss";
import { getPosts } from "../lib/data";

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: "Siddharth Agrawal — Journal",
    description: "Notes from Sid Agrawal on robotics and building on the web.",
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
      categories: p.data.tags,
    })),
    customData: "<language>en-us</language>",
  });
}
