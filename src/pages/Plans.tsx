import { useState } from "react";
import { Button, TextLink } from "../components/Button";
import { Segmented } from "../components/fields";
import { CheckOutline18, MinusOutline18 } from "../components/icons";
import { PageIntro } from "../components/PageIntro";
import { PlanColumns } from "../components/PlanColumns";
import { SectionHead } from "../components/SectionHead";
import { comparison, plans, type Cell, type Plan } from "../data/plans";

type Answer = "yes" | "no";
const questions = [
  { id: "kids", text: "هل تريد حسابات لأبنائك أو هدفاً مشتركاً؟" },
  { id: "home", text: "هل تخطط لتمويل منزل خلال سنتين؟" },
  { id: "invest", text: "هل تريد الاستثمار في الصكوك والمحافظ؟" },
] as const;
type Answers = Partial<Record<(typeof questions)[number]["id"], Answer>>;

const reasons: Record<Plan["id"], string> = {
  basic: "حساب جارٍ وحاسبة زكاة دون رسم شهري. تستطيع الترقية متى تغيّرت حاجتك.",
  family: "حسابات الأبناء والأهداف المشتركة وأرباح المضاربة في باقة واحدة.",
  premium: "مستشار التمويل والصكوك لا يتوفران إلا في هذه الباقة.",
};

function recommend(a: Answers): Plan["id"] | null {
  if (questions.some((q) => !a[q.id])) return null;
  if (a.home === "yes" || a.invest === "yes") return "premium";
  return a.kids === "yes" ? "family" : "basic";
}

function PlanFinder({ answers, onChange }: { answers: Answers; onChange: (a: Answers) => void }) {
  const id = recommend(answers);
  const plan = plans.find((p) => p.id === id);
  return (
    <div data-reveal className="rounded-card bg-mist p-6 sm:p-10">
      <h2 className="type-h4">أي باقة تناسبك؟</h2>
      <div className="mt-6 grid gap-5">
        {questions.map((q) => (
          <Segmented
            key={q.id}
            legend={q.text}
            value={(answers[q.id] ?? "") as Answer}
            onChange={(v) => onChange({ ...answers, [q.id]: v })}
            options={[
              { value: "yes", label: "نعم" },
              { value: "no", label: "لا" },
            ]}
          />
        ))}
      </div>
      <p role="status" className="mt-6 min-h-20 border-t-2 border-line pt-5">
        {plan ? (
          <>
            <strong className="font-display font-semibold">الباقة {plan.id === "basic" ? "الأساسية" : plan.id === "family" ? "العائلية" : "بريميوم"}.</strong> {reasons[plan.id]}
          </>
        ) : (
          <span className="text-slate">أجب عن الأسئلة الثلاثة لنرشّح لك باقة.</span>
        )}
      </p>
    </div>
  );
}

function CellValue({ value }: { value: Cell }) {
  if (value === true)
    return (
      <>
        <CheckOutline18 className="size-5 text-iris" />
        <span className="sr-only">متوفر</span>
      </>
    );
  if (value === false)
    return (
      <>
        <MinusOutline18 className="size-5 text-haze" />
        <span className="sr-only">غير متوفر</span>
      </>
    );
  return <span className="font-medium">{value}</span>;
}

function ComparisonTable() {
  // On a phone one plan is compared at a time; from tablet up all three columns show.
  const [shown, setShown] = useState<Plan["id"]>("family");
  return (
    <div className="mt-12">
      <div className="mb-6 md:hidden">
        <Segmented legend="اعرض مزايا الباقة" value={shown} onChange={setShown} options={plans.map((p) => ({ value: p.id, label: p.name }))} />
      </div>
      <table className="w-full border-t-2 md:table-fixed border-ink text-start">
        <caption className="sr-only">مقارنة مزايا باقات رفد</caption>
        <thead className="sticky top-0 z-10 bg-white">
          <tr>
            <th scope="col" className="border-b-2 border-line py-5 text-start text-sm font-semibold text-iris md:w-2/5">الميزة</th>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={`border-b-2 border-line px-3 py-5 text-start font-display text-lg font-semibold ${p.id === shown ? "" : "max-md:hidden"} ${p.id === "family" ? "md:bg-mist" : ""}`}>
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        {comparison.map((g) => (
          <tbody key={g.group}>
            <tr>
              <th scope="rowgroup" colSpan={4} className="pt-9 pb-3 text-start text-sm font-semibold text-iris">
                {g.group}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.label} className="border-t border-line">
                <th scope="row" className="py-4 pe-4 text-start font-normal">{r.label}</th>
                {r.cells.map((c, i) => (
                  <td key={plans[i].id} className={`px-3 py-4 max-md:whitespace-nowrap ${plans[i].id === shown ? "" : "max-md:hidden"} ${plans[i].id === "family" ? "md:bg-mist" : ""}`}>
                    <CellValue value={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export default function Plans() {
  const [answers, setAnswers] = useState<Answers>({});
  return (
    <>
      <PageIntro
        tone="white"
        current="الباقات"
        title="ثلاث باقات، وسعر شهري واحد لكل منها"
        lead="تبدأ دون رسوم، وتغيّر باقتك في أي شهر. لا عقود سنوية ولا رسوم خروج."
        aside={<PlanFinder answers={answers} onChange={setAnswers} />}
      />

      <section aria-label="أسعار الباقات" className="pb-18 md:pb-24 lg:pb-[120px]">
        <div className="wrap">
          <PlanColumns highlight={recommend(answers) ?? "family"} />
        </div>
      </section>

      <section aria-labelledby="compare-title" className="section-next">
        <div className="wrap">
          <SectionHead id="compare-title" label="01 / المقارنة" title="كل ميزة في مكانها" />
          <ComparisonTable />
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button to="/open-account">خطوات فتح الحساب</Button>
            <TextLink to="/accounts">تفاصيل الحسابات والرسوم</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
