import { helpTopics } from "./help";
import { guides } from "./guides";
import { homeQuestions } from "./home";
import type { Question } from "../components/Accordion";

const context = { "@context": "https://schema.org" };

const faq = (items: Question[]) => ({
  ...context,
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

/** Structured data that repeats only what the page shows. Imported by the build alone, never by the browser. */
export function schemaFor(path: string): object[] {
  if (path === "/") return [faq(homeQuestions)];
  if (path === "/help") return [faq(helpTopics.flatMap((t) => t.items))];
  if (path === "/guides")
    return [
      {
        ...context,
        "@type": "ItemList",
        itemListElement: guides.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title })),
      },
    ];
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
