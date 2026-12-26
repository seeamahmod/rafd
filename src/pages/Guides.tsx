import { useState } from "react";
import { Link } from "react-router-dom";
import { Breadcrumb } from "../components/Breadcrumb";
import { Segmented } from "../components/fields";
import { Photo } from "../components/Img";
import { guides, guideTopics, type GuideTopic } from "../data/guides";

type Filter = "الكل" | GuideTopic;
const filters: Filter[] = ["الكل", ...guideTopics];

const minutesLabel = (n: number) => `${n} دقائق قراءة`;

export default function Guides() {
  const [filter, setFilter] = useState<Filter>("الكل");
  const shown = guides.filter((g) => filter === "الكل" || g.topic === filter);

  return (
    <section aria-labelledby="page-title" className="section-y !pt-26 lg:!pt-36">
      <div className="wrap">
        <Breadcrumb current="الأدلة" />
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h1 id="page-title" data-split className="type-h1 max-w-[760px]">
              أدلة المال الحلال بلغة البيت
            </h1>
            <p data-reveal className="type-lead mt-6 max-w-[560px]">أرقام محلولة خطوة بخطوة، ومواضع الخلاف مذكورة كما هي، دون فتوى ولا وعود.</p>
          </div>
          <Segmented legend="صفّ الأدلة حسب الموضوع" hideLegend value={filter} onChange={setFilter} options={filters.map((f) => ({ value: f, label: f }))} />
        </div>
        <output className="sr-only">
          عدد الأدلة المعروضة: {shown.length}
        </output>
        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {shown.map((g, i) => {
            const all = filter === "الكل";
            const lead = all && i === 0;
            // Seven cards follow the lead, so the last one fills its own row, photo beside text.
            const closing = all && i === shown.length - 1;
            return (
              <li key={g.slug} className={lead || closing ? "sm:col-span-2 lg:col-span-3" : ""}>
                <article className={`group relative ${lead ? "grid items-center gap-8 border-b-2 border-line pb-14 md:grid-cols-[1.3fr_1fr] lg:gap-20" : closing ? "grid items-center gap-x-6 border-line sm:grid-cols-2 sm:border-t-2 sm:pt-14 lg:gap-x-20" : ""}`}>
                  <Photo name={g.image} alt={g.alt} sizes={lead || closing ? "(min-width: 1366px) 760px, 100vw" : "(min-width: 1024px) 640px, 100vw"} position={g.position} className={`w-full ${lead ? "aspect-[3/2]" : "aspect-[4/3]"}`} />
                  <div className={lead ? "" : closing ? "max-sm:mt-5" : "mt-5"}>
                    <p className="text-sm">
                      <span className="font-semibold text-iris">{g.topic}</span> <span className="text-slate">· {minutesLabel(g.minutes)}</span>
                    </p>
                    <h2 className={`mt-3 ${lead ? "type-h2 lg:text-[44px]" : closing ? "type-h3" : "type-h4"}`}>
                      <Link to={`/guides/${g.slug}`} className="underline-offset-8 after:absolute after:inset-0 group-hover:underline group-hover:decoration-2">
                        {g.title}
                      </Link>
                    </h2>
                    <p className={`mt-4 text-slate ${lead ? "text-lg" : ""}`}>{g.excerpt}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
