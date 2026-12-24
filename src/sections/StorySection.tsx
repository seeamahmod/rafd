import { useState } from "react";
import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { Rule } from "../components/Rule";
import { homeStories } from "../data/home";

const layer = "transition-[opacity,translate,visibility] duration-700 ease-out-soft";

export function StorySection() {
  const [active, setActive] = useState(0);

  return (
    <section data-section="04" aria-label="قصص عملاء رفد" className="section-y">
      <div className="wrap">
        <Rule>03 / قصص عملائنا</Rule>
        <div className="mt-12 grid items-end gap-8 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12 lg:mt-14 lg:grid-cols-[360px_1fr] lg:gap-20">
          <div data-parallax-img="0.92" className="relative h-[460px] overflow-hidden rounded-card bg-mist max-md:aspect-[4/5] max-md:h-auto">
            <div data-parallax-target className="absolute inset-0">
              {homeStories.map((s, i) => (
                <div key={s.slug} aria-hidden={i !== active} className={`absolute inset-0 transition-[clip-path] duration-900 ease-out-soft ${i === active ? "z-10 [clip-path:inset(0)]" : i < active ? "[clip-path:inset(0_0_0_100%)]" : "[clip-path:inset(0_100%_0_0)]"}`}>
                  <Img name={s.image} alt={s.alt} sizes="(min-width: 768px) 700px, 100vw" className="size-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="grid">
              {homeStories.map((s, i) => (
                <figure key={s.slug} aria-hidden={i !== active} inert={i !== active} className={`col-start-1 row-start-1 flex flex-col justify-end ${layer} ${i === active ? "" : "invisible translate-y-6 opacity-0"}`}>
                  <blockquote className="max-w-[790px] font-display text-[clamp(1.5rem,1rem+2vw,2.5rem)] font-medium leading-normal">«{s.quote}»</blockquote>
                  <figcaption className="mt-8 leading-normal lg:mt-14 lg:pb-3 lg:pe-[260px]">
                    <Link to={`/stories/${s.slug}`} className="inline-block text-lg font-semibold underline-offset-4 hover:underline">
                      {s.name}
                    </Link>
                    <p className="mt-0.5 text-sm leading-normal text-slate">{s.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div role="group" aria-label="اختر قصة" className="mt-8 flex gap-3 lg:float-end lg:mt-[-72px]">
              {homeStories.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  aria-label={`قصة ${s.name}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`relative size-18 overflow-hidden rounded-card transition-opacity duration-500 after:absolute after:inset-0 after:rounded-card after:border-2 after:transition-colors ${
                    i === active ? "after:border-iris" : "opacity-50 after:border-transparent hover:opacity-100"
                  }`}
                >
                  <Img name={s.image} alt="" sizes="108px" className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
