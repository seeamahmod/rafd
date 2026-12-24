import { Link, useParams } from "react-router-dom";
import { Breadcrumb } from "../components/Breadcrumb";
import { Button } from "../components/Button";
import { Photo } from "../components/Img";
import { headingId, headingsOf, Prose } from "../components/Prose";
import { guideBodies } from "../data/guide-bodies";
import { guides } from "../data/guides";
import NotFound from "./NotFound";

export default function Guide() {
  const { slug } = useParams();
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return <NotFound />;
  const blocks = guideBodies[guide.slug];
  const related = [...guides.filter((g) => g !== guide && g.topic === guide.topic), ...guides.filter((g) => g !== guide && g.topic !== guide.topic)].slice(0, 2);

  return (
    <>
      <article>
        <header className="wrap pt-26 lg:pt-36">
          <Breadcrumb trail={[{ label: "الأدلة", to: "/guides" }]} current={guide.title} />
          <h1 data-split className="type-h1 mt-5 max-w-[960px]">
            {guide.title}
          </h1>
          <p className="mt-6 text-slate">
            <span className="font-semibold text-iris">{guide.topic}</span> · <time dateTime={guide.date}>{guide.dateLabel}</time> · {guide.minutes} دقائق قراءة
          </p>
          <Photo name={guide.image} alt={guide.alt} sizes="(min-width: 1366px) 1320px, 100vw" priority speed={0.92} position={guide.position} className="mt-10 aspect-[4/3] w-full sm:aspect-[2.2/1] lg:mt-14" />
        </header>
        <div className="wrap grid grid-cols-1 gap-12 pt-12 pb-18 md:pb-24 lg:grid-cols-[300px_minmax(0,720px)] lg:gap-20 lg:pt-20 lg:pb-[120px]">
          <aside>
            <nav aria-label="محتويات الدليل" className="border-t-2 border-ink pt-5 lg:sticky lg:top-24">
              <p className="font-semibold">في هذا الدليل</p>
              <ol className="mt-3">
                {headingsOf(blocks).map((h, i) => (
                  <li key={h}>
                    <Link to={`#${headingId(i)}`} className="block py-1.5 leading-relaxed text-slate underline-offset-4 hover:text-ink hover:underline">
                      {h}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
          <div>
            <Prose blocks={blocks} />
            <div className="mt-12">
              <Button to={guide.next.to} className="max-sm:w-full">
                {guide.next.label}
              </Button>
            </div>
          </div>
        </div>
      </article>
      <section aria-labelledby="related-title" className="bg-mist py-18 lg:py-24">
        <div className="wrap">
          <h2 id="related-title" className="type-h3">
            اقرأ بعده
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((g) => (
              <li key={g.slug} className="group relative flex gap-5 rounded-card bg-white p-4 sm:p-5">
                <Photo name={g.image} alt="" sizes="300px" speed={1} position={g.position} className="size-24 shrink-0 sm:size-32" />
                <div className="self-center">
                  <p className="text-sm font-semibold text-iris">{g.topic}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-normal">
                    <Link to={`/guides/${g.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
                      {g.title}
                    </Link>
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
