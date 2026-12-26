import { Link } from "react-router-dom";
import { Breadcrumb } from "../components/Breadcrumb";
import { IllustrativeNote } from "../components/IllustrativeNote";
import { ArrowLeftOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { stories } from "../data/stories";

export default function Stories() {
  return (
    <>
      <section aria-labelledby="page-title" className="wrap pt-26 pb-14 lg:pt-36 lg:pb-20">
        <Breadcrumb current="قصص العملاء" />
        <h1 id="page-title" data-split className="type-h1 mt-5 max-w-[860px]">
          قصص عائلات رتّبت مالها على مهل
        </h1>
        <p data-reveal className="type-lead mt-6 max-w-[600px]">
          ثماني حكايات عن قرارات صغيرة: تحويل ثابت، وعقد مقروء، وهدف مشترك، وعلبة صدقة لا تُغلق.
        </p>
        <IllustrativeNote className="mt-4" />
      </section>
      <div className="wrap section-y !pt-0">
        <ul className="grid gap-16 lg:gap-24">
          {stories.map((s, i) => (
            <li key={s.slug}>
              <article className="group relative grid items-center gap-8 md:grid-cols-2 lg:gap-20">
                <Photo name={s.image} alt={s.alt} sizes="(min-width: 1366px) 900px, 120vw" position={s.position} className={`aspect-[4/3] w-full md:aspect-[5/4] ${i % 2 ? "md:order-2" : ""}`} />
                <div data-reveal>
                  <p className="text-sm font-semibold text-iris">
                    {s.name} · {s.role}
                  </p>
                  <h2 className="type-h3 mt-4 lg:text-4xl lg:leading-[1.35]">
                    <Link to={`/stories/${s.slug}`} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  </h2>
                  <p className="mt-5 max-w-[520px] text-lg text-slate">{s.excerpt}</p>
                  <p aria-hidden="true" className="mt-6 flex items-center gap-3 font-semibold">
                    اقرأ القصة
                    <ArrowLeftOutline18 className="size-5 transition-transform duration-500 ease-out-soft group-hover:-translate-x-2" />
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
