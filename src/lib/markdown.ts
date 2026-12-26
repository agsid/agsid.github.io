// Same Markdown processor Astro used for the old content files, run at request time.
import { satteri } from "@astrojs/markdown-satteri";

const renderer = satteri().createRenderer({});

export const renderMarkdown = async (source: string) => (await (await renderer).render(source)).code;
