import { useState } from "react";
import { TextLink } from "../components/Button";
import { MoneyField, RangeField } from "../components/fields";
import { FactTable } from "../components/FactTable";
import { Notice } from "../components/Notice";
import { OtherProducts } from "../components/OtherProducts";
import { ProductIntro } from "../components/ProductIntro";
import { ResultPanel } from "../components/ResultPanel";
import { SectionHead } from "../components/SectionHead";
import { takafulNeed } from "../lib/finance";

const yearsLabel = (n: number) => (n === 1 ? "سنة واحدة" : n === 2 ? "سنتان" : `${n} سنوات`);

function NeedEstimator() {
  const [monthlyCosts, setCosts] = useState(9000);
  const [years, setYears] = useState(3);
  const [debts, setDebts] = useState(40000);
  const [savings, setSavings] = useState(64000);
  const { living, need } = takafulNeed({ monthlyCosts, years, debts, savings });
  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <MoneyField label="مصاريف البيت في الشهر" value={monthlyCosts} onChange={setCosts} />
        <RangeField label="المدة التي تريد تغطيتها" value={years} min={1} max={10} step={1} onChange={setYears} display={yearsLabel(years)} text={yearsLabel(years)} />
        <MoneyField label="ديون تريد ألا يحملها أهلك" value={debts} onChange={setDebts} />
        <MoneyField label="مدخرات يستطيعون الوصول إليها" value={savings} onChange={setSavings} />
      </div>
      <ResultPanel
        label={need ? "المبلغ الذي تحتاجه عائلتك" : "مدخراتك تغطي ما كتبته"}
        amount={need}
        rows={[
          ["مصاريف المدة كلها", living],
          ["الديون", debts],
          ["ما هو متوفر اليوم", savings],
        ]}
      >
        <p className="mt-6 text-sm leading-relaxed text-haze">تقدير لحجم الحاجة لا لقيمة الاشتراك. يُحدَّد الاشتراك في الواقع بحسب العمر والمدة وشروط الجهة، ولا نسألك هنا عن صحتك.</p>
      </ResultPanel>
    </div>
  );
}

const flow = [
  { name: "تبرع للصندوق", text: "الجزء الأكبر. ملك لمجموع المشتركين، ومنه تُدفع التعويضات.", tone: "bg-ink", grow: 70 },
  { name: "أجر الإدارة", text: "أجر معلوم للجهة المشغّلة عن عملها وكيلاً، يُكتب في الوثيقة سلفاً.", tone: "bg-iris", grow: 20 },
  { name: "احتياطي", text: "يُترك لسنة تزيد فيها المطالبات، وفق سياسة معلنة.", tone: "bg-haze", grow: 10 },
];

const difference = [
  ["طبيعة ما تدفعه", "تبرع ملتزم به لصندوق مشترك", "ثمن يُدفع مقابل الحماية"],
  ["من يملك الصندوق؟", "المشتركون، وتديره الجهة وكيلاً عنهم", "الشركة"],
  ["من يستحق الفائض؟", "يعود إلى الصندوق أو المشتركين حسب الوثيقة", "ربح للشركة"],
  ["ماذا لو عجز الصندوق؟", "قرض حسن من الجهة المشغّلة يُسترد من فائض لاحق", "تتحمله الشركة من مالها"],
];

const before = ["ما الحالات المستثناة من التغطية؟", "كم يبلغ أجر الإدارة، وهل يتغيّر؟", "كيف يُوزَّع الفائض، ومتى؟", "ماذا يحدث إن توقفت عن الدفع؟", "من المستفيد المسجل، وكيف أغيّره؟"];

export default function FamilyTakaful() {
  return (
    <>
      <ProductIntro
        to="/family-takaful"
        title="تكافل عائلي يسند من يعتمدون عليك"
        lead="صندوق يتبرع له المشتركون ليعين بعضهم بعضاً. تعرف قبل الاشتراك أين يذهب كل درهم، ومتى يُدفع التعويض، ومتى لا يُدفع."
        topic="takaful"
        action="قدّر حاجة عائلتك"
      />

      <section aria-labelledby="flow-title" className="section-y">
        <div className="wrap">
          <SectionHead id="flow-title" label="01 / كيف يعمل" title="اشتراك واحد وثلاث وجهات" lead="توزيع توضيحي. النسب الفعلية تُكتب في وثيقة كل صندوق." />
          <div data-fill aria-hidden="true" className="mt-12 flex h-20 gap-1 overflow-hidden rounded-card">
            {flow.map((f) => (
              <span key={f.name} className={f.tone} style={{ flexGrow: f.grow }} />
            ))}
          </div>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {flow.map((f) => (
              <li key={f.name}>
                <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
                  <span className={`size-3 rounded-[2px] ${f.tone}`} />
                  {f.name}
                </h3>
                <p className="mt-2 text-slate">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="calculator" aria-labelledby="calc-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="calc-title" label="02 / قدّر الحاجة" title="كم يحتاج بيتك إن غاب دخلك؟" />
          <NeedEstimator />
        </div>
      </section>

      <section aria-labelledby="diff-title" className="section-y">
        <div className="wrap">
          <SectionHead id="diff-title" label="03 / الفرق" title="التكافل والتأمين التجاري جنباً إلى جنب" />
          <div className="mt-12">
            <FactTable caption="مقارنة بين التكافل والتأمين التجاري" head={["السؤال", "التكافل", "التأمين التجاري"]} rows={difference} />
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="type-h3">خمسة أسئلة قبل التوقيع</h3>
              <ol data-stagger="0.07" className="mt-6 border-t-2 border-ink">
                {before.map((b, i) => (
                  <li key={b} className="flex gap-5 border-b border-line py-4 text-lg">
                    <span className="font-display font-medium text-iris">{i + 1}</span>
                    {b}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Notice title="تصوّر لا وثيقة تأمين">رفد لا يقدّم تغطية تكافلية. في الواقع تُشترى الوثيقة من شركة مرخّصة في الدولة، وتُقرأ شروطها كاملة قبل الدفع.</Notice>
              <div className="mt-6 grid justify-items-start gap-2">
                <TextLink to="/guides/takaful-explained">التكافل بالأرقام: ماذا يحدث لاشتراكك</TextLink>
                <TextLink to="/stories/nabil-haddad">لماذا بدأ نبيل من مصاريف بيته</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OtherProducts after="/family-takaful" />
    </>
  );
}
