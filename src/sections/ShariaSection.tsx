import { FileContentOutline18, HeartOutline18, LockOutline18, ShieldCheckOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { Rule } from "../components/Rule";
import { trust } from "../data/home";

const icons = { shield: ShieldCheckOutline18, doc: FileContentOutline18, lock: LockOutline18, heart: HeartOutline18 };

export function ShariaSection() {
  return (
    <section data-section="06" aria-labelledby="sharia-title" className="section-next">
      <div className="wrap">
        <Rule>05 / الشفافية الشرعية</Rule>
        <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
          <div>
            <h2 id="sharia-title" data-split className="type-h2">
              شفافية شرعية تطمئن لها
            </h2>
            <p data-reveal className="type-lead mt-7">
              تراجع هيئة رقابة شرعية مستقلة من ثلاثة علماء كل منتج قبل إطلاقه، وننشر تقرير التدقيق الشرعي كل ربع سنة.
            </p>
            <Photo
              name="sharia-review"
              alt="رجل إماراتي يراجع تقرير التدقيق الشرعي في مكتب مطل على دبي"
              sizes="(min-width: 1024px) 440px, 100vw"
              className="mt-7 aspect-[3/2] w-full"
            />
          </div>
          <ul data-stagger className="grid content-start self-start sm:grid-cols-2">
            {trust.map((t, i) => {
              const Icon = icons[t.icon];
              return (
                <li
                  key={t.title}
                  className={`border-line py-10 max-sm:not-first:border-t-2 ${i % 2 ? "sm:border-s-2 sm:ps-10" : "sm:pe-10"} ${i > 1 ? "sm:border-t-2" : "max-lg:pt-0 max-sm:not-first:pt-10"}`}
                >
                  <Icon className="size-8 text-iris" strokeWidth={1.1} />
                  <h3 className="type-h4 mt-5">{t.title}</h3>
                  <p className="mt-5 max-w-[310px] text-slate">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
