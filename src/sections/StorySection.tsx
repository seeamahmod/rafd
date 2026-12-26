import { useRef, useState, type TouchEvent } from "react";
import { Link } from "react-router-dom";
import { Img } from "../components/Img";
import { RailArrows, useRail } from "../components/Rail";
import { Rule } from "../components/Rule";
import { homeStories } from "../data/home";

const layer = "transition-[opacity,translate,visibility] duration-700 ease-out-soft";
const last = homeStories.length - 1;

export function StorySection() {
  const [active, setActive] = useState(0);
  const { ref, reveal } = useRail<HTMLDivElement>();
  const touch = useRef({ x: 0, y: 0 });

  const show = (index: number) => {
    const next = Math.min(last, Math.max(0, index));
    setActive(next);
    reveal(next);
  };

  // The next story waits on the left, so a swipe to the right brings it in.
  const swipe = {
    onTouchStart: (e: TouchEvent) => {
      touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: TouchEvent) => {
      const x = e.changedTouches[0].clientX - touch.current.x;
      const y = e.changedTouches[0].clientY - touch.current.y;
      if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 2) show(active + Math.sign(x));
    },
  };

  return (
    <section data-section="04" aria-label="قصص عملاء رفد" className="section-y">
      <div className="wrap">
        <Rule>03 / قصص عملائنا</Rule>
        <div className="mt-12 grid grid-cols-1 items-end gap-8 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-12 lg:mt-14 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-20">
          <div data-parallax-img="0.92" {...swipe} className="relative h-[460px] touch-pan-y overflow-hidden rounded-card bg-mist max-md:aspect-[4/5] max-md:h-auto">
            <div data-parallax-target className="absolute inset-0">
              {homeStories.map((s, i) => (
                <div key={s.slug} aria-hidden={i !== active} className={`absolute inset-0 transition-[clip-path] duration-900 ease-out-soft ${i === active ? "z-10 [clip-path:inset(0)]" : i < active ? "[clip-path:inset(0_0_0_100%)]" : "[clip-path:inset(0_100%_0_0)]"}`}>
                  <Img name={s.image} alt={s.alt} sizes="(min-width: 768px) 700px, 100vw" className={`size-full object-cover ${s.position ?? ""}`} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="grid" {...swipe}>
              {homeStories.map((s, i) => (
                <figure key={s.slug} aria-hidden={i !== active} inert={i !== active} className={`col-start-1 row-start-1 flex touch-pan-y flex-col justify-end ${layer} ${i === active ? "" : "invisible translate-y-6 opacity-0"}`}>
                  <blockquote className="max-w-[790px] font-display text-[clamp(1.5rem,1rem+2vw,2.5rem)] font-medium leading-normal">«{s.quote}»</blockquote>
                  <figcaption className="mt-8 leading-normal lg:mt-14 desk:pb-3 desk:pe-[400px]">
                    <Link to={`/stories/${s.slug}`} className="inline-block text-lg font-semibold underline-offset-4 hover:underline">
                      {s.name}
                    </Link>
                    <p className="mt-0.5 text-sm leading-normal text-slate">{s.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="relative z-10 mt-8 flex items-center gap-5 desk:float-end desk:mt-[-72px]">
              <RailArrows label="تصفّح القصص" previous="القصة السابقة" next="القصة التالية" atStart={active === 0} atEnd={active === last} onMove={(direction) => show(active + direction)} className="shrink-0" />
              <div ref={ref} role="group" aria-label="اختر قصة" className="flex min-w-0 gap-3 overflow-x-auto [scrollbar-width:none] max-md:-me-5 max-md:pe-5 md:w-[240px]">
                {homeStories.map((s, i) => (
                  <button
                    key={s.slug}
                    type="button"
                    aria-label={`قصة ${s.name}`}
                    aria-pressed={i === active}
                    onClick={() => show(i)}
                    className={`relative size-18 shrink-0 overflow-hidden rounded-card transition-opacity duration-500 after:absolute after:inset-0 after:rounded-card after:border-2 after:transition-colors focus-visible:-outline-offset-2 ${
                      i === active ? "after:border-iris" : "opacity-50 after:border-transparent hover:opacity-100"
                    }`}
                  >
                    <Img name={s.image} alt="" sizes="108px" className="size-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
