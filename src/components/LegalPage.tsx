import { Link } from "react-router-dom";
import { Breadcrumb } from "./Breadcrumb";
import { headingId, headingsOf, Prose, type Block } from "./Prose";

/** Shared layout of the privacy and terms pages: contents on one side, plain text on the other. */
export function LegalPage({ current, title, updated, blocks }: { current: string; title: string; updated: string; blocks: Block[] }) {
  return (
    <article className="section-y !pt-26 lg:!pt-36">
      <div className="wrap">
        <Breadcrumb current={current} />
        <h1 data-split className="type-h1 mt-5 max-w-[860px]">
          {title}
        </h1>
        <p className="mt-6 text-slate">آخر تحديث: {updated}</p>
        <div className="mt-12 grid grid-cols-1 gap-12 border-t-2 border-ink pt-12 lg:grid-cols-[300px_minmax(0,760px)] lg:gap-20">
          <nav aria-label="محتويات الصفحة">
            <ol className="lg:sticky lg:top-24">
              {headingsOf(blocks).map((h, i) => (
                <li key={h}>
                  <Link to={`#${headingId(i)}`} className="block py-1.5 leading-relaxed text-slate underline-offset-4 hover:text-ink hover:underline">
                    {h}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <Prose blocks={blocks} />
        </div>
      </div>
    </article>
  );
}
