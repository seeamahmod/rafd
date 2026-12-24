import { useState } from "react";
import { Segmented } from "../components/fields";
import { MinusOutline18, PlusOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { Notice } from "../components/Notice";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { hiringSteps, roles, teams, type Role, type Team } from "../data/careers";

type Filter = "الكل" | Team;
const filters: Filter[] = ["الكل", ...teams];

function RoleRow({ role }: { role: Role }) {
  return (
    <details className="group/role border-line not-first:border-t-2">
      <summary className="grid list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 marker:content-none sm:grid-cols-[1.3fr_1fr_auto] [&::-webkit-details-marker]:hidden">
        <h3 className="type-h4">{role.title}</h3>
        <p className="text-slate max-sm:row-start-2">
          {role.team} · {role.place}
        </p>
        <span className="max-sm:row-span-2 max-sm:row-start-1 max-sm:col-start-2">
          <PlusOutline18 className="size-6 group-open/role:hidden" />
          <MinusOutline18 className="hidden size-6 group-open/role:block" />
        </span>
      </summary>
      <div className="grid gap-8 pb-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-14">
        <p className="max-w-[460px] text-lg text-slate">{role.text}</p>
        {[
          ["ما ستعمل عليه", role.tasks],
          ["ما نبحث عنه", role.needs],
        ].map(([title, items]) => (
          <div key={title as string}>
            <h4 className="text-sm font-semibold text-iris">{title}</h4>
            <ul className="mt-3 grid list-[square] gap-2 ps-5 marker:text-iris">
              {(items as string[]).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export default function Careers() {
  const [filter, setFilter] = useState<Filter>("الكل");
  const shown = roles.filter((r) => filter === "الكل" || r.team === filter);

  return (
    <>
      <PageIntro
        tone="white"
        current="الوظائف"
        title="وظائف لمن يهمّه أن يفهم الناس عقودهم"
        lead="فرق صغيرة تعمل بالعربية، وتقيس نجاحها بعدد الأسئلة التي لم يعد العميل بحاجة إلى طرحها."
        aside={
          <Photo name="walk-skyline" alt="رجل وامرأة يمشيان إلى العمل في دبي وأمامهما برج خليفة" sizes="(min-width: 1024px) 620px, 100vw" position="object-[50%_78%]" className="aspect-[4/3] w-full" />
        }
      />

      <section aria-labelledby="roles-title" className="pb-18 md:pb-24 lg:pb-[120px]">
        <div className="wrap">
          <SectionHead id="roles-title" label="01 / الأدوار" title="ستة أدوار في أربعة فرق" />
          <Notice title="أدوار توضيحية" className="mt-8 max-w-[760px]">
            رفد مصرف تصوّري، فهذه الوظائف غير معروضة فعلاً ولا يستقبل الموقع طلبات أو سيراً ذاتية.
          </Notice>
          <div className="mt-10">
            <Segmented legend="اعرض وظائف فريق" hideLegend value={filter} onChange={setFilter} options={filters.map((f) => ({ value: f, label: f }))} />
          </div>
          <output className="sr-only">
            عدد الأدوار المعروضة: {shown.length}
          </output>
          <div className="mt-8 border-y-2 border-ink">
            {shown.map((r) => (
              <RoleRow key={r.title} role={r} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="hiring-title" className="section-y bg-mist">
        <div className="wrap">
          <Photo name="team-room" alt="فريق عمل إماراتي حول طاولة اجتماعات يناقش عرضاً على الشاشة أمام أفق المدينة" sizes="(min-width: 1366px) 1320px, 110vw" speed={0.9} className="mb-16 aspect-[4/3] w-full sm:aspect-[2.2/1] lg:mb-24" />
          <SectionHead id="hiring-title" label="02 / مراحل الاختيار" title="أربع خطوات، وأسبوعان على الأكثر" />
          <div className="mt-12 lg:mt-16">
            <Steps items={hiringSteps} />
          </div>
        </div>
      </section>
    </>
  );
}
