import { useState } from "react";
import { TextLink } from "../components/Button";
import { RangeField } from "../components/fields";
import { FactTable } from "../components/FactTable";
import { OtherProducts } from "../components/OtherProducts";
import { ProductIntro } from "../components/ProductIntro";
import { ResultPanel } from "../components/ResultPanel";
import { SectionHead } from "../components/SectionHead";
import { formatMoney } from "../lib/format";

const doors = [
  { id: "food", name: "سلال غذائية", tone: "bg-white" },
  { id: "study", name: "رسوم طلاب", tone: "bg-iris" },
  { id: "health", name: "دواء وعلاج", tone: "bg-haze" },
] as const;
type Door = (typeof doors)[number]["id"];

const membersLabel = (n: number) => (n === 2 ? "فردان" : `${n} أفراد`);

function FundPlanner() {
  const [members, setMembers] = useState(4);
  const [each, setEach] = useState(100);
  // Weights rather than percentages, so moving one door never breaks the total.
  const [weights, setWeights] = useState<Record<Door, number>>({ food: 5, study: 3, health: 2 });
  const monthly = members * each;
  const sum = doors.reduce((total, d) => total + weights[d.id], 0);
  const share = (id: Door) => (sum ? weights[id] / sum : 0);

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <RangeField label="المشاركون من العائلة" value={members} min={2} max={10} step={1} onChange={setMembers} display={membersLabel(members)} text={membersLabel(members)} />
        <RangeField label="متوسط مساهمة الفرد في الشهر" value={each} min={10} max={500} step={10} onChange={setEach} display={`${each} د.إ`} text={`${each} درهماً`} />
        <fieldset className="grid gap-5 border-t-2 border-line pt-6">
          <legend className="sr-only">أبواب الخير</legend>
          <p className="text-slate">أيّ باب أقرب إلى قلوبكم؟ حرّك المؤشر لتزيد نصيبه.</p>
          {doors.map((d) => (
            <RangeField key={d.id} label={d.name} value={weights[d.id]} min={0} max={10} step={1} onChange={(v) => setWeights({ ...weights, [d.id]: v })} display={`${Math.round(share(d.id) * 100)}%`} text={`${Math.round(share(d.id) * 100)} بالمئة من الصندوق`} />
          ))}
        </fieldset>
      </div>
      <ResultPanel
        label="صندوقكم كل شهر"
        amount={monthly}
        rows={[...doors.map((d): [string, number] => [d.name, monthly * share(d.id)]), ["مجموع السنة", monthly * 12]]}
      >
        <div aria-hidden="true" className="mt-6 flex h-14 gap-1 overflow-hidden rounded-card bg-white/12">
          {doors.map((d) => (
            <span key={d.id} className={`transition-[flex-grow] duration-700 ease-out-soft ${d.tone}`} style={{ flexGrow: weights[d.id] }} />
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-haze">
          {sum ? `نصيب كل فرد من الصندوق ${formatMoney(each)} د.إ في المتوسط. من لا يقدر هذا الشهر لا يصله تذكير.` : "اختر باباً واحداً على الأقل ليُوزَّع الصندوق عليه."}
        </p>
      </ResultPanel>
    </div>
  );
}

const kinds = [
  ["الزكاة", "فرض على من بلغ ماله النصاب وحال عليه الحول", "2.5% من المال الزكوي", "الأصناف الثمانية"],
  ["الصدقة", "تطوّع في أي وقت", "ما تطيب به النفس", "أي باب خير مباح"],
  ["الوقف", "تطوّع يُحبس أصله وتُصرف منفعته", "أصل باقٍ مثل عقار أو سهم في وقف", "ما حدده الواقف"],
];

const rules = [
  { title: "جهة مرخّصة فقط", text: "ينظّم القانون الاتحادي جمع التبرعات في الإمارات ويقصره على الجهات المرخّصة. لذلك لا يصل المال إلى فرد أو حملة مجهولة." },
  { title: "إيصال لكل دفعة", text: "يحمل اسم الجهة والباب والتاريخ، ويبقى في سجل العطاء مع سنوات سابقة." },
  { title: "خصوصية داخل البيت", text: "يرى الجميع المجموع وحده. لا قوائم ترتيب، ولا اسم بجانب مبلغ." },
  { title: "توقّف بلا سؤال", text: "كل مساهمة اختيارية، وتستطيع إيقافها أو تعديلها قبل موعدها بيوم." },
];

export default function FamilySadaqah() {
  return (
    <>
      <ProductIntro
        to="/family-sadaqah"
        title="صدقة العائلة في صندوق واحد كل شهر"
        lead="مبالغ صغيرة من أكثر من يد، وباب تختارونه معاً على مائدة واحدة. نوصلها إلى جهة مرخّصة ونحفظ لكم الإيصال."
        topic="sadaqah"
        action="رتّب الصندوق"
      />

      <section id="calculator" aria-labelledby="calc-title" className="section-y">
        <div className="wrap">
          <SectionHead id="calc-title" label="01 / الصندوق" title="من أين يأتي، وإلى أين يذهب؟" />
          <FundPlanner />
        </div>
      </section>

      <section aria-labelledby="kinds-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="kinds-title" label="02 / قبل النية" title="زكاة أم صدقة أم وقف؟" lead="صندوق العائلة للصدقة. إن بلغ مالك النصاب فالزكاة حق مستقل لا يسقطه ما تتصدق به تطوعاً." />
          <div className="mt-12">
            <FactTable caption="الفرق بين الزكاة والصدقة والوقف" head={["الباب", "حكمه", "المقدار", "لمن"]} rows={kinds} />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
            <TextLink to="/zakat">احسب زكاتك أولاً</TextLink>
            <TextLink to="/stories/sara-idris">كيف جمعت سارة صدقة إخوتها</TextLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="rules-title" className="section-y">
        <div className="wrap">
          <h2 id="rules-title" data-split className="type-h2 max-w-[760px]">
            أربع قواعد تحفظ المال والنية
          </h2>
          <ul data-stagger className="mt-12 grid gap-x-20 gap-y-10 sm:grid-cols-2 lg:mt-16">
            {rules.map((r) => (
              <li key={r.title} className="border-t-2 border-ink pt-6">
                <h3 className="type-h4">{r.title}</h3>
                <p className="mt-3 max-w-[520px] text-slate">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <OtherProducts after="/family-sadaqah" />
    </>
  );
}
