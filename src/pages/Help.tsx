import { useState } from "react";
import { Accordion } from "../components/Accordion";
import { TextLink } from "../components/Button";
import { MagnifierOutline18, XmarkOutline18 } from "../components/icons";
import { Khatam } from "../components/Khatam";
import { PageIntro } from "../components/PageIntro";
import { helpTopics } from "../data/help";
import { matches } from "../lib/search";

const popular = ["بطاقة", "أرباح", "سعر الذهب", "الدفعة الأولى", "سيارة", "رمز التحقق"];
const countLabel = (n: number) => (n === 1 ? "إجابة واحدة" : n === 2 ? "إجابتان" : n <= 10 ? `${n} إجابات` : `${n} إجابة`);

export default function Help() {
  const [query, setQuery] = useState("");
  const searching = query.trim().length > 1;
  const topics = helpTopics
    .map((t) => ({ ...t, items: searching ? t.items.filter((i) => matches(query, `${i.q} ${i.a} ${t.title}`)) : t.items }))
    .filter((t) => t.items.length);
  const total = topics.reduce((sum, t) => sum + t.items.length, 0);

  return (
    <>
      <PageIntro
        current="مركز المساعدة"
        title="كيف نساعدك اليوم؟"
        lead="اكتب كلمة واحدة من سؤالك، أو اختر موضوعاً."
        backdrop={<Khatam className="absolute -left-32 top-10 size-[520px] text-iris/20 lg:left-[4%]" />}
      >
        <search className="mt-8 block max-w-[680px]">
          <div className="flex items-center gap-3 rounded-card bg-white ps-5 pe-2 focus-within:outline-2 focus-within:outline-iris">
            <MagnifierOutline18 className="size-5 shrink-0 text-iris" />
            <input type="text" aria-label="ابحث في الأسئلة" placeholder="مثال: متى تُوزَّع الأرباح" value={query} onChange={(e) => setQuery(e.target.value)} className="h-16 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-slate" />
            {query && (
              <button type="button" aria-label="امسح البحث" onClick={() => setQuery("")} className="grid size-11 shrink-0 place-items-center">
                <XmarkOutline18 className="size-5" />
              </button>
            )}
          </div>
          <ul aria-label="كلمات شائعة" className="mt-4 flex flex-wrap gap-2">
            {popular.map((p) => (
              <li key={p}>
                <button type="button" onClick={() => setQuery(p)} className="min-h-11 rounded-card border border-ink/20 px-4 text-sm font-medium transition-colors hover:border-ink hover:bg-white">
                  {p}
                </button>
              </li>
            ))}
          </ul>
        </search>
      </PageIntro>

      <div className="wrap section-y grid items-start gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
        <nav aria-label="مواضيع المساعدة" className="lg:sticky lg:top-24">
          <p role="status" className="text-sm text-slate">
            {searching ? (total ? countLabel(total) : "لا نتائج") : "المواضيع"}
          </p>
          <ul className="mt-3 max-lg:flex max-lg:flex-wrap max-lg:gap-x-6">
            {topics.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="inline-block py-2 font-semibold underline-offset-4 hover:underline">
                  {t.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-16">
          {topics.map((t) => (
            <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="scroll-mt-24">
              <h2 id={`${t.id}-title`} className="type-h3 mb-6">
                {t.title}
              </h2>
              <Accordion key={query} items={t.items} group={`help-${t.id}`} numbered={false} openFirst={searching} />
            </section>
          ))}
          {!total && (
            <div className="border-t-2 border-ink pt-8">
              <h2 className="type-h3">لم نجد إجابة عن «{query}»</h2>
              <p className="mt-4 text-slate">جرّب كلمة أقصر مثل «بطاقة» أو «زكاة»، أو اكتب إلينا.</p>
              <div className="mt-4">
                <TextLink to="/contact">تواصل معنا</TextLink>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
