import { useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { TextLink } from "../components/Button";
import { MoneyField, RangeField, Segmented } from "../components/fields";
import { CheckOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { OtherProducts } from "../components/OtherProducts";
import { RollingAmount } from "../components/RollingAmount";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { ijara, murabaha } from "../lib/finance";
import { formatMoney, formatNumber } from "../lib/format";

type Contract = "murabaha" | "ijara";
const defaultRate: Record<Contract, number> = { murabaha: 3, ijara: 5 };
const yearsLabel = (n: number) => (n <= 10 ? `${n} سنوات` : `${n} سنة`);

function Calculator() {
  const [contract, setContract] = useState<Contract>("murabaha");
  const [price, setPrice] = useState(1500000);
  const [downPercent, setDown] = useState(20);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(defaultRate.murabaha);

  const input = { price, downPercent, years, rate };
  const m = murabaha(input);
  const j = ijara(input);
  const isMurabaha = contract === "murabaha";

  const rows = isMurabaha
    ? [
        ["الدفعة الأولى", m.down],
        ["تكلفة رفد بعد الدفعة الأولى", m.financed],
        ["ربح رفد المعلن", m.profit],
        ["ثمن البيع المقسّط", m.salePrice],
      ]
    : [
        ["الدفعة الأولى", j.down],
        ["حصة رفد عند البدء", j.financed],
        ["آخر دفعة شهرية", j.last],
        ["مجموع الأجرة خلال المدة", j.totalRent],
      ];

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <Segmented
          legend="نوع العقد"
          value={contract}
          onChange={(next) => {
            setContract(next);
            setRate(defaultRate[next]);
          }}
          options={[
            { value: "murabaha", label: "مرابحة" },
            { value: "ijara", label: "إجارة منتهية بالتمليك" },
          ]}
        />
        <MoneyField label="ثمن المنزل" value={price} onChange={setPrice} />
        <RangeField label="الدفعة الأولى" value={downPercent} min={15} max={70} step={5} onChange={setDown} display={`${downPercent}%`} text={`${downPercent} بالمئة`} />
        <RangeField label="مدة التمويل" value={years} min={3} max={25} step={1} onChange={setYears} display={yearsLabel(years)} text={yearsLabel(years)} />
        <RangeField
          label={isMurabaha ? "معدل الربح السنوي على أصل المبلغ (مفترض)" : "معدل الأجرة السنوي على الحصة الباقية (مفترض)"}
          value={rate}
          min={1}
          max={9}
          step={0.25}
          onChange={setRate}
          display={`${rate}%`}
          text={`${rate} بالمئة`}
        />
      </div>
      <div className="on-dark flex flex-col rounded-card bg-ink p-6 text-white sm:p-12">
        <p className="font-semibold leading-normal text-haze">{isMurabaha ? "قسطك الشهري الثابت" : "أول دفعة شهرية"}</p>
        <p aria-live="polite" className="mt-6 flex items-end gap-3 font-display font-semibold leading-[1.1]">
          <RollingAmount value={Math.round(isMurabaha ? m.instalment : j.first)} className="text-[clamp(2.75rem,12vw,6rem)]" />
          <span className="font-sans text-xl font-normal leading-[1.7] text-haze">د.إ</span>
        </p>
        <dl className="mt-7">
          {rows.map(([label, value]) => (
            <div key={label as string} className="flex justify-between gap-4 border-t-2 border-white/16 py-4 leading-normal">
              <dt>{label}</dt>
              <dd className="shrink-0 font-semibold">{formatMoney(Math.round(value as number))} د.إ</dd>
            </div>
          ))}
        </dl>
        <PaymentShape first={isMurabaha ? m.instalment : j.first} last={isMurabaha ? m.instalment : j.last} years={years} />
        <p className="mt-6 text-sm leading-relaxed text-haze">تقدير للتوضيح لا يمثّل عرضاً ولا موافقة، ولا يشمل رسوم التسجيل والتقييم والتأمين.</p>
      </div>
    </div>
  );
}

/** One bar per year, right to left: level for murabaha, stepping down for ijara. */
function PaymentShape({ first, last, years }: { first: number; last: number; years: number }) {
  return (
    <div className="mt-6">
      <div role="img" aria-label={`شكل الدفعات من السنة الأولى (${formatNumber(first)} د.إ) إلى الأخيرة (${formatNumber(last)} د.إ)`} className="flex h-20 items-end gap-0.5 sm:gap-1">
        {Array.from({ length: years }, (_, i) => {
          const value = first + ((last - first) * i) / Math.max(1, years - 1);
          return <span key={i} className="grow rounded-t-[2px] bg-iris transition-[height] duration-700 ease-out-soft" style={{ height: `${first ? (value / first) * 100 : 0}%` }} />;
        })}
      </div>
      <div className="mt-2 flex justify-between text-sm text-haze">
        <span>السنة 1</span>
        <span>السنة {years}</span>
      </div>
    </div>
  );
}

const differences = [
  { q: "من يملك المنزل أثناء السداد؟", m: "أنت، من يوم البيع", i: "رفد، وتنتقل إليك في النهاية" },
  { q: "هل تتغيّر الدفعة؟", m: "ثابتة طوال المدة", i: "تنخفض مع نمو حصتك" },
  { q: "من يتحمل الصيانة الأساسية؟", m: "أنت", i: "المالك، أي رفد" },
  { q: "ماذا عن السداد المبكر؟", m: "يُسقط جزء من الربح وفق السياسة المعلنة", i: "تشتري الحصة الباقية وتتوقف الأجرة" },
  { q: "لمن يناسب أكثر؟", m: "دخل ثابت وميزانية لا تحتمل التغيّر", i: "من يخطط للسداد قبل نهاية المدة" },
];

const steps = [
  { title: "موافقة مبدئية", meta: "يوم واحد", text: "ترسل بيانات الدخل والالتزامات، فتعرف السقف المناسب قبل أن تبحث عن المنزل." },
  { title: "اختيار المنزل وتقييمه", meta: "5 أيام", text: "يعاين مقيّم مستقل العقار، ونراجع سند الملكية والمخالفات." },
  { title: "نشتري المنزل", meta: "7 أيام", text: "يتملك رفد العقار أولاً. قبل هذه الخطوة لا يُوقَّع أي عقد بيع معك." },
  { title: "نبيعه أو نؤجره لك", meta: "يوم واحد", text: "توقّع العقد الذي اخترته بعد أن تقرأ الثمن والربح أو جدول الأجرة كاملاً." },
];

const documents = ["هوية إماراتية سارية، وجواز السفر والإقامة للمقيمين", "شهادة راتب حديثة أو رخصة تجارية لأصحاب الأعمال", "كشف حساب لآخر ستة أشهر", "اتفاقية البيع المبدئية مع المالك أو المطوّر", "بيان بالالتزامات القائمة إن وُجدت"];

export default function HomeFinance() {
  return (
    <>
      <section aria-labelledby="page-title" className="relative grid bg-mist lg:min-h-[720px] lg:grid-cols-2">
        <div className="half-start flex flex-col justify-center pe-5 pt-26 pb-14 md:pe-8 lg:pt-32 lg:pe-14 lg:pb-20 desk:pe-20">
          <Breadcrumb current="التمويل العقاري" />
          <h1 id="page-title" data-split className="type-h1 mt-5 lg:text-[44px] desk:text-[56px]">
            تمويل عقاري إسلامي بأرقام تعرفها قبل التوقيع
          </h1>
          <p data-reveal className="type-lead mt-6 max-w-[500px]">
            نشتري المنزل ثم نبيعه لك بالمرابحة أو نؤجره لك حتى تتملكه. في الحالتين ترى الربح مكتوباً، ولا يزيد عليك شيء إن تأخرت.
          </p>
        </div>
        <Photo name="family-keys" alt="عائلة إماراتية من أربعة أفراد تحمل مفتاح منزلها الجديد عند الغروب" sizes="(min-width: 1024px) 80vw, 110vw" speed={0.9} priority position="object-[45%_50%]" className="aspect-[4/3] !rounded-none lg:aspect-auto" />
      </section>

      <section aria-labelledby="calc-title" className="section-y">
        <div className="wrap">
          <SectionHead id="calc-title" label="01 / حاسبة الأقساط" title="احسب قسطك بالمرابحة أو الإجارة" lead="المعدلات قيم افتراضية تعدّلها أنت. لا تمثّل أسعار رفد ولا أسعار أي مصرف." />
          <div className="mt-10 rounded-card bg-mist p-5 sm:p-10 lg:p-14 [&>div]:mt-0">
            <Calculator />
          </div>
        </div>
      </section>

      <section aria-labelledby="diff-title" className="section-next">
        <div className="wrap">
          <SectionHead id="diff-title" label="02 / الفرق بين العقدين" title="خمسة أسئلة تحسم الاختيار" />
          <table className="mt-12 w-full border-t-2 border-ink text-start max-sm:block">
            <caption className="sr-only">مقارنة بين المرابحة والإجارة المنتهية بالتمليك</caption>
            <thead className="max-sm:sr-only">
              <tr>
                <th scope="col" className="w-2/5 py-5 text-start text-sm font-semibold text-iris">السؤال</th>
                <th scope="col" className="py-5 text-start font-display text-xl font-semibold">مرابحة</th>
                <th scope="col" className="py-5 text-start font-display text-xl font-semibold">إجارة</th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {differences.map((d) => (
                <tr key={d.q} className="border-t-2 border-line max-sm:block max-sm:py-6">
                  <th scope="row" className="text-start font-semibold max-sm:block sm:py-6 sm:pe-8">{d.q}</th>
                  <td className="text-slate max-sm:mt-3 max-sm:block sm:py-6 sm:pe-8">
                    <span className="font-semibold text-ink sm:hidden">مرابحة: </span>
                    {d.m}
                  </td>
                  <td className="text-slate max-sm:mt-1 max-sm:block sm:py-6">
                    <span className="font-semibold text-ink sm:hidden">إجارة: </span>
                    {d.i}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-8">
            <TextLink to="/guides/murabaha-or-ijara">اقرأ المقارنة الكاملة بمثال رقمي</TextLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="path-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="path-title" label="03 / خطوات التمويل" title="من الموافقة إلى المفتاح في أسبوعين تقريباً" />
          <div className="mt-12 lg:mt-16">
            <Steps items={steps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="docs-title" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Photo name="house-key" alt="يد تمسك مفتاحاً بميدالية خشبية أمام باب منزل أزرق" sizes="(min-width: 1024px) 620px, 100vw" className="aspect-[4/3] w-full" />
          <div className="self-center">
            <h2 id="docs-title" data-split className="type-h2">
              جهّز هذه الأوراق أولاً
            </h2>
            <ul data-stagger="0.07" className="mt-8 grid gap-4">
              {documents.map((d) => (
                <li key={d} className="flex gap-3">
                  <CheckOutline18 className="mt-1 size-5 shrink-0 text-iris" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-slate">هذه قائمة عامة لما تطلبه المصارف عادةً. لا ترسل أي وثيقة عبر هذا الموقع، فهو موقع تصوّري ولا يستقبل طلبات.</p>
          </div>
        </div>
      </section>
      <OtherProducts after="/home-finance" />
    </>
  );
}
