import { useState } from "react";
import { TextLink } from "../components/Button";
import { MoneyField, RangeField, Segmented } from "../components/fields";
import { OtherProducts } from "../components/OtherProducts";
import { ProductIntro } from "../components/ProductIntro";
import { ResultPanel } from "../components/ResultPanel";
import { SectionHead } from "../components/SectionHead";
import { educationPlan } from "../lib/finance";
import { formatNumber } from "../lib/format";

type Stage = "school" | "university";
const stages: Record<Stage, { startAge: number; years: number; fee: number }> = {
  school: { startAge: 6, years: 6, fee: 20000 },
  university: { startAge: 18, years: 4, fee: 45000 },
};
const ageLabel = (n: number) => (n === 0 ? "أقل من سنة" : n === 1 ? "سنة واحدة" : n === 2 ? "سنتان" : n <= 10 ? `${n} سنوات` : `${n} سنة`);

function Planner() {
  const [stage, setStage] = useState<Stage>("university");
  const [age, setAge] = useState(8);
  const [yearlyFee, setFee] = useState(stages.university.fee);
  const [saved, setSaved] = useState(30000);
  const { startAge, years } = stages[stage];
  const plan = educationPlan({ age, startAge, yearlyFee, years, saved });
  const later = educationPlan({ age: Math.min(age + 1, startAge - 1), startAge, yearlyFee, years, saved });

  const choose = (next: Stage) => {
    setStage(next);
    setFee(stages[next].fee);
    setAge(Math.min(age, stages[next].startAge - 1));
  };

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <Segmented
          legend="المرحلة التي تدّخر لها"
          value={stage}
          onChange={choose}
          options={[
            { value: "university", label: "الجامعة، من 18 عاماً" },
            { value: "school", label: "الابتدائية، من 6 أعوام" },
          ]}
        />
        <RangeField label="عمر طفلك اليوم" value={age} min={0} max={startAge - 1} step={1} onChange={setAge} display={ageLabel(age)} text={ageLabel(age)} />
        <MoneyField label="رسوم سنة دراسية واحدة" value={yearlyFee} onChange={setFee} hint={`نحسب ${years} سنوات دراسية. المبلغ مثال للبدء، فعدّله من موقع المؤسسة التي تفكر فيها.`} />
        <MoneyField label="ما ادخرته لهذا الهدف" value={saved} onChange={setSaved} />
      </div>
      <ResultPanel
        label="ادخارك الشهري"
        amount={plan.monthly}
        rows={[
          ["مجموع الرسوم", plan.total],
          ["الباقي بعد ما ادخرته", plan.missing],
        ]}
      >
        {/* The road from today's age to the first day of study, right to left. */}
        <div aria-hidden="true" className="mt-6">
          <div className="flex h-10 gap-1">
            {Array.from({ length: startAge + years }, (_, i) => (
              <span key={i} className={`grow rounded-[2px] transition-colors duration-500 ${i < age ? "bg-white/12" : i < startAge ? "bg-iris" : "bg-white"}`} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-sm text-haze">
            <span>الولادة</span>
            <span>التخرج</span>
          </div>
        </div>
        <p className="mt-6 leading-relaxed">
          أمامك {formatNumber(plan.months)} شهراً.{" "}
          {later.monthly > plan.monthly ? `لو أجّلت البداية سنة واحدة صار القسط ${formatNumber(later.monthly)} د.إ.` : "البداية المبكرة تترك لك متسعاً إن تغيّرت الرسوم."}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-haze">الحساب لا يفترض أرباحاً ولا ارتفاعاً في الرسوم. راجعه مرة كل عام دراسي.</p>
      </ResultPanel>
    </div>
  );
}

const path = [
  { when: "أكثر من خمس سنوات", title: "متسع لوعاء المضاربة", text: "الوقت طويل بما يكفي لاحتمال أشهر ضعيفة. اترك القسط يدخل الوعاء، واقرأ تقرير كل ربع." },
  { when: "بين سنتين وخمس", title: "ابدأ النقل بالتدريج", text: "انقل رسوم السنة الأولى إلى الحساب الجاري على دفعات، حتى لا يفاجئك شهر بلا ربح قرب التسجيل." },
  { when: "أقل من سنتين", title: "الأمان قبل الربح", text: "احفظ ما ستدفعه قريباً في الجاري كاملاً. المال الذي له موعد قريب لا يحتمل التغيّر." },
];

export default function EducationSavings() {
  return (
    <>
      <ProductIntro
        to="/education-savings"
        title="ادخار تعليم الأبناء، خطوة كل شهر"
        lead="اكتب عمر طفلك والرسوم التي تتوقعها. نقسم الطريق على الأشهر الباقية، ونذكّرك متى تنقل المال إلى مكان أهدأ."
        topic="education"
        action="ابدأ التخطيط"
      />

      <section id="calculator" aria-labelledby="calc-title" className="section-y bg-white">
        <div className="wrap">
          <SectionHead id="calc-title" label="01 / مخطط الرسوم" title="كم شهراً بقي حتى أول يوم دراسي؟" />
          <div className="mt-12 rounded-card bg-mist p-5 sm:p-10 lg:mt-16 lg:p-14 [&>div]:mt-0">
            <Planner />
          </div>
        </div>
      </section>

      <section aria-labelledby="path-title" className="section-next">
        <div className="wrap">
          <SectionHead id="path-title" label="02 / أين تضع المال" title="كلما اقترب الموعد، هدأ المال" lead="ربح المضاربة متغيّر وقد لا يتحقق. لذلك يتغيّر مكان الهدف مع الوقت، ولا يتغيّر اسمه." />
          <ol data-stagger className="mt-12 border-t-2 border-ink lg:mt-16">
            {path.map((p) => (
              <li key={p.when} className="grid gap-3 border-line py-8 not-first:border-t-2 lg:grid-cols-[260px_1fr_1.3fr] lg:gap-10">
                <p className="font-semibold text-iris">{p.when}</p>
                <h3 className="type-h4">{p.title}</h3>
                <p className="text-slate">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
            <TextLink to="/stories/saeed-al-kaabi">كيف يدّخر سعيد لثلاثة أحفاد</TextLink>
            <TextLink to="/savings">كيف تُوزَّع أرباح المضاربة</TextLink>
          </div>
        </div>
      </section>
      <OtherProducts after="/education-savings" />
    </>
  );
}
