import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { languages, postsIn, siteTitle, text, type Lang } from "../../posts";

export const getStaticPaths = () => languages.map((lang) => ({ params: { lang } }));

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  return rss({
    title: siteTitle,
    description: text[lang].description,
    site: context.site!,
    items: (await postsIn(lang)).map(({ entry, slug }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: `/${lang}/${slug}/`,
    })),
  });
}
