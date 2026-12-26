import { useState } from "react";
import { TextLink } from "../components/Button";
import { MoneyField, RangeField } from "../components/fields";
import { Notice } from "../components/Notice";
import { OtherProducts } from "../components/OtherProducts";
import { ProductIntro } from "../components/ProductIntro";
import { ResultPanel } from "../components/ResultPanel";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { murabaha } from "../lib/finance";

const yearsLabel = (n: number) => (n === 1 ? "سنة واحدة" : n === 2 ? "سنتان" : `${n} سنوات`);

const steps = [
  { title: "تختار السيارة", text: "تحضر عرض سعر من المعرض باسم رفد، ومعه تقرير فحص إن كانت السيارة مستعملة." },
  { title: "نشتريها ونتملكها", text: "ندفع الثمن للمعرض وتدخل السيارة في ضماننا. لا بيع قبل هذه الخطوة." },
  { title: "نبيعها لك", text: "ترى التكلفة والربح وثمن البيع في صفحة واحدة، ثم توقّع إن رضيت." },
  { title: "تستلم وتسدد", text: "أقساط متساوية لا تزيد إن تأخرت، ويُفك الرهن بعد آخر قسط." },
];

const running = [
  { title: "التأمين السنوي", text: "اطلب عرضين على الأقل قبل التوقيع، واسأل عن التأمين التكافلي للمركبات." },
  { title: "التسجيل والفحص", text: "رسوم تتجدد كل عام، وتختلف حسب الإمارة وعمر السيارة." },
  { title: "الصيانة والإطارات", text: "بعد انتقال الملكية تصبح عليك. خصص لها مبلغاً ثابتاً كل شهر." },
  { title: "الوقود أو الشحن", text: "احسبه على مسافتك الفعلية بين البيت والعمل والمدرسة، لا على رقم الإعلان." },
];

function Calculator() {
  const [price, setPrice] = useState(120000);
  const [downPercent, setDown] = useState(25);
  const [years, setYears] = useState(4);
  const [rate, setRate] = useState(3);
  const result = murabaha({ price, downPercent, years, rate });

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <MoneyField label="ثمن السيارة في المعرض" value={price} onChange={setPrice} outlined />
        <RangeField label="الدفعة الأولى" value={downPercent} min={20} max={70} step={5} onChange={setDown} display={`${downPercent}%`} text={`${downPercent} بالمئة`} />
        <RangeField label="مدة السداد" value={years} min={1} max={5} step={1} onChange={setYears} display={yearsLabel(years)} text={yearsLabel(years)} />
        <RangeField label="معدل الربح السنوي على أصل المبلغ (مفترض)" value={rate} min={1} max={8} step={0.25} onChange={setRate} display={`${rate}%`} text={`${rate} بالمئة`} />
        <Notice title="لماذا 20% وخمس سنوات؟" className="!border-line">
          تضع أنظمة المصرف المركزي في الإمارات سقفاً لتمويل السيارات: 80% من قيمة المركبة، ومدة لا تتجاوز 60 شهراً. راجع القاعدة السارية يوم تقديم طلبك.
        </Notice>
      </div>
      <ResultPanel
        label="قسطك الشهري الثابت"
        amount={Math.round(result.instalment)}
        rows={[
          ["الدفعة الأولى", Math.round(result.down)],
          ["تكلفة رفد بعد الدفعة الأولى", Math.round(result.financed)],
          ["ربح رفد المعلن", Math.round(result.profit)],
          ["ثمن البيع المقسّط", Math.round(result.salePrice)],
        ]}
      >
        <p className="mt-6 text-sm leading-relaxed text-haze">تقدير للتوضيح وليس عرضاً. لا يشمل التأمين والتسجيل والصيانة.</p>
      </ResultPanel>
    </div>
  );
}

export default function CarFinance() {
  return (
    <>
      <ProductIntro
        to="/car-finance"
        title="تمويل سيارة العائلة بالمرابحة"
        lead="بيع حقيقي لسيارة نملكها، لا قرض بفائدة. تعرف ثمنها وربحنا وآخر قسط قبل أن تستلم المفتاح."
        topic="car"
        action="احسب القسط"
      />

      <section id="calculator" aria-labelledby="calc-title" className="section-y">
        <div className="wrap">
          <SectionHead id="calc-title" label="01 / الحاسبة" title="كم تدفع كل شهر، وكم تدفع في النهاية؟" lead="قصر المدة يرفع القسط ويخفض الثمن الكلي. جرّب المدتين قبل أن تختار." />
          <Calculator />
        </div>
      </section>

      <section aria-labelledby="steps-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="steps-title" label="02 / ترتيب العقد" title="الملك أولاً، ثم البيع" />
          <div className="mt-12 lg:mt-16">
            <Steps items={steps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="running-title" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-20">
          <div>
            <h2 id="running-title" data-split className="type-h2">
              ما لا يظهر في القسط
            </h2>
            <p data-reveal className="type-lead mt-6">للسيارة تكاليف تبدأ يوم الاستلام. أضفها إلى ميزانيتك قبل أن تحدد الثمن الذي يناسبك.</p>
            <div className="mt-8 grid justify-items-start gap-2">
              <TextLink to="/guides/car-murabaha-checklist">ما تسأل عنه قبل توقيع مرابحة السيارة</TextLink>
              <TextLink to="/stories/hind-al-zaabi">كيف اختارت هند سيارتها</TextLink>
            </div>
          </div>
          <dl data-stagger className="border-t-2 border-ink">
            {running.map((r) => (
              <div key={r.title} className="grid gap-2 border-line py-7 not-first:border-t-2 sm:grid-cols-[200px_1fr] sm:gap-8">
                <dt className="font-display text-lg font-semibold leading-normal">{r.title}</dt>
                <dd className="text-slate">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <OtherProducts after="/car-finance" />
    </>
  );
}
