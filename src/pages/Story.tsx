import { Link, useParams } from "react-router-dom";
import { Breadcrumb } from "../components/Breadcrumb";
import { IllustrativeNote } from "../components/IllustrativeNote";
import { ArrowLeftOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { Prose } from "../components/Prose";
import { stories } from "../data/stories";
import { storyBodies } from "../data/story-bodies";
import NotFound from "./NotFound";

export default function Story() {
  const { slug } = useParams();
  const index = stories.findIndex((s) => s.slug === slug);
  const story = stories[index];
  if (!story) return <NotFound />;
  const next = stories[(index + 1) % stories.length];

  return (
    <article>
      <header className="bg-mist pt-26 lg:pt-36">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_440px] lg:items-end lg:gap-20">
          <div className="lg:pb-20">
            <Breadcrumb trail={[{ label: "قصص العملاء", to: "/stories" }]} current={story.name} />
            <h1 data-split className="type-h1 mt-5 lg:text-[44px] desk:text-[56px]">
              {story.title}
            </h1>
            <p className="mt-6 text-lg font-semibold">
              {story.name} <span className="font-normal text-slate">· {story.role}</span>
            </p>
          </div>
          <Photo name={story.image} alt={story.alt} sizes="(min-width: 1024px) 860px, 160vw" priority position={story.position} speed={0.92} className="aspect-[4/5] w-full max-lg:aspect-[4/3] lg:-mb-14" />
        </div>
      </header>
      <div className="wrap grid grid-cols-1 gap-12 pt-14 pb-18 md:pb-24 lg:grid-cols-[1fr_440px] lg:gap-20 lg:pt-32 lg:pb-[120px]">
        <div className="max-w-[720px]">
          <Prose blocks={storyBodies[story.slug]} />
        </div>
        <aside aria-label="ملخص القصة" className="max-lg:order-first">
          <div className="lg:sticky lg:top-24">
            <dl className="border-t-2 border-ink">
              {story.facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 border-b border-line py-4">
                  <dt className="text-slate">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <IllustrativeNote className="mt-4" />
          </div>
        </aside>
      </div>
      <Link to={`/stories/${next.slug}`} className="group block border-t-2 border-line py-12 transition-colors hover:bg-mist lg:py-16">
        <span className="wrap flex items-center justify-between gap-6">
          <span>
            <span className="text-sm font-semibold text-iris">القصة التالية</span>
            <span className="type-h3 mt-2 block">{next.title}</span>
          </span>
          <ArrowLeftOutline18 className="size-8 shrink-0 transition-transform duration-500 ease-out-soft group-hover:-translate-x-2" />
        </span>
      </Link>
    </article>
  );
}
