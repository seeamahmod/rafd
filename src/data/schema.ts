import { helpTopics } from "./help";
import { guides } from "./guides";
import { homeQuestions } from "./home";
import { products } from "./products";
import { stories } from "./stories";
import type { Question } from "../components/Accordion";

const context = { "@context": "https://schema.org" };

const faq = (items: Question[]) => ({
  ...context,
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const itemList = (names: string[]) => ({
  ...context,
  "@type": "ItemList",
  itemListElement: names.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
});

/** Structured data that repeats only what the page shows. Imported by the build alone, never by the browser. */
export function schemaFor(path: string): object[] {
  if (path === "/") return [faq(homeQuestions)];
  if (path === "/help") return [faq(helpTopics.flatMap((t) => t.items))];
  if (path === "/guides") return [itemList(guides.map((g) => g.title))];
  if (path === "/products") return [itemList(products.map((p) => p.title))];
  if (path === "/stories") return [itemList(stories.map((s) => s.title))];
  const guide = guides.find((g) => path === `/guides/${g.slug}`);
  if (guide)
    return [
      {
        ...context,
        "@type": "Article",
        headline: guide.title,
        description: guide.metaDescription,
        inLanguage: "ar",
        datePublished: guide.date,
        author: { "@type": "Organization", name: "رفد" },
      },
    ];
  return [];
}
