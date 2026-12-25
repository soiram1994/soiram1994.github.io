import { getCollection } from "astro:content";

export const languages = ["en", "el"] as const;
export type Lang = (typeof languages)[number];

export const text = {
  en: { name: "English", description: "Notes on mathematics, computers and software.", empty: "No posts yet.", locale: "en-GB" },
  el: { name: "Ελληνικά", description: "Σημειώσεις για μαθηματικά, υπολογιστές και λογισμικό.", empty: "Δεν υπάρχουν ακόμα κείμενα.", locale: "el-GR" },
};

export const siteTitle = "soiram1994";

export async function postsIn(lang: Lang) {
  const all = await getCollection("posts", ({ id }) => id.startsWith(`${lang}/`));
  return all
    .map((entry) => ({ entry, slug: entry.id.slice(3) }))
    .sort((a, b) => b.entry.data.date.valueOf() - a.entry.data.date.valueOf());
}

export const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(text[lang].locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
