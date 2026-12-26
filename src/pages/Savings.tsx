import { useState } from "react";
import { TextLink } from "../components/Button";
import { MoneyField, RangeField } from "../components/fields";
import { Photo } from "../components/Img";
import { Notice } from "../components/Notice";
import { OtherProducts } from "../components/OtherProducts";
import { PageIntro } from "../components/PageIntro";
import { RollingAmount } from "../components/RollingAmount";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { mudarabaShare } from "../lib/finance";
import { formatMoney } from "../lib/format";

const steps = [
  { title: "تودع المال", text: "تبقى مالكاً لرصيدك، ويدخل في وعاء استثماري مع أموال بقية المدخرين." },
  { title: "نستثمره نحن", text: "يعمل رفد مضارباً، فيوجّه المال إلى أصول راجعتها الهيئة الشرعية." },
  { title: "نحسب الربح الفعلي", text: "في نهاية الشهر نجمع ما تحقق ونخصم المصاريف المباشرة المعلنة." },
  { title: "نقسم الناتج", text: "يأخذ كل طرف نسبته المكتوبة في العقد، ويصلك كشف بالأرقام كلها." },
];

const allocation = [
  { name: "صكوك", share: 45, text: "حصص في أصول مدرّة مثل المباني والمرافق", tone: "bg-ink" },
  { name: "مرابحات تجارية", share: 35, text: "شراء بضائع وبيعها بثمن مؤجل معلوم", tone: "bg-iris" },
  { name: "إجارة", share: 20, text: "أصول مؤجرة بعقود محددة المدة", tone: "bg-haze" },
];

const risks = [
  { title: "قد لا يتحقق ربح", text: "إذا لم يربح الوعاء في شهر ما فلا توزيع فيه، ولا نعوّض ذلك من أموالنا على أنه ربح." },
  { title: "قد ينقص رأس المال", text: "يتحمل صاحب المال الخسارة إن وقعت دون تعدٍّ أو تقصير من المضارب، فإن تعدّى أو قصّر ضمن." },
  { title: "السحب يؤثر في الحصة", text: "تستطيع السحب متى شئت، لكن حصتك تُحسب على متوسط رصيدك خلال الشهر." },
];

function ProfitExplorer() {
  const [balance, setBalance] = useState(84000);
  const [poolReturn, setPoolReturn] = useState(6);
  const [share, setShare] = useState(70);
  const result = mudarabaShare({ balance, poolReturn, customerShare: share });

  return (
    <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <MoneyField label="متوسط رصيدك خلال الشهر" value={balance} onChange={setBalance} />
        <RangeField label="ما حققه الوعاء هذا الشهر (معدل سنوي مفترض)" value={poolReturn} min={0} max={10} step={0.5} onChange={setPoolReturn} display={`${poolReturn}%`} text={`${poolReturn} بالمئة`} />
        <RangeField label="نسبتك من الربح في العقد" value={share} min={50} max={90} step={5} onChange={setShare} display={`${share}%`} text={`${share} بالمئة`} />
        <p className="text-sm leading-relaxed text-slate">كل النسب افتراضات تغيّرها أنت لفهم الحساب، وليست عرضاً ولا ربحاً متوقعاً.</p>
      </div>
      <div className="on-dark rounded-card bg-ink p-6 text-white sm:p-12">
        <p className="font-semibold leading-normal text-haze">حصتك من ربح الشهر</p>
        <p aria-live="polite" className="mt-6 flex items-end gap-3 font-display font-semibold leading-[1.1]">
          <RollingAmount value={result.customer} className="text-[clamp(2.75rem,11vw,5.5rem)]" />
          <span className="font-sans text-xl font-normal leading-[1.7] text-haze">د.إ</span>
        </p>
        <div aria-hidden="true" className="mt-8 flex h-14 gap-1 overflow-hidden rounded-card">
          <span className="bg-white transition-[flex-grow] duration-700 ease-out-soft" style={{ flexGrow: share }} />
          <span className="bg-iris transition-[flex-grow] duration-700 ease-out-soft" style={{ flexGrow: 100 - share }} />
        </div>
        <dl className="mt-4 grid gap-0">
          {[
            ["ربح رصيدك في الوعاء", result.poolProfit],
            ["حصتك", result.customer],
            ["حصة رفد مقابل الإدارة", result.bank],
          ].map(([label, value]) => (
            <div key={label as string} className="flex justify-between gap-4 border-white/16 py-4 leading-normal not-first:border-t-2">
              <dt>{label}</dt>
              <dd className="font-semibold">{formatMoney(value as number)} د.إ</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function Savings() {
  return (
    <>
      <PageIntro
        tone="white"
        current="التوفير بالمضاربة"
        title="توفير بالمضاربة: أرباح شهرية من استثمار حقيقي"
        lead="مالك يعمل وأنت تعرف أين. نوزّع ما تحقق فعلاً، لا رقماً مضموناً سلفاً، ونريك الحساب سطراً بسطر."
      />
      <div className="wrap">
        <Photo name="noura-cafe" alt="امرأة تتابع توزيع أرباحها الشهرية على هاتفها أمام نافذة مطلة على البحر" sizes="(min-width: 1366px) 1320px, 100vw" speed={0.9} position="object-[50%_12%]" className="aspect-[4/3] w-full sm:aspect-[2.4/1]" />
      </div>

      <section aria-labelledby="how-title" className="section-y">
        <div className="wrap">
          <SectionHead id="how-title" label="01 / كيف يعمل" title="شراكة من أربع خطوات" />
          <div className="mt-12 lg:mt-16">
            <Steps items={steps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="explore-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="explore-title" label="02 / جرّب بنفسك" title="كيف تُقسم أرباح شهر واحد؟" lead="غيّر الرصيد وناتج الوعاء ونسبة المشاركة، وراقب كيف تتبع حصتك النتيجة الفعلية." />
          <ProfitExplorer />
        </div>
      </section>

      <section aria-labelledby="where-title" className="section-y">
        <div className="wrap">
          <SectionHead id="where-title" label="03 / أين يُستثمر المال" title="وعاء واحد وثلاثة أنواع من الأصول" lead="توزيع توضيحي لوعاء متوازن. في مصرف حقيقي تجد التوزيع المحدّث في التقرير الربعي." />
          <div data-fill className="mt-12 flex h-20 gap-1 overflow-hidden rounded-card" aria-hidden="true">
            {allocation.map((a) => (
              <span key={a.name} className={a.tone} style={{ flexGrow: a.share }} />
            ))}
          </div>
          <ul className="mt-8 grid gap-8 sm:grid-cols-3">
            {allocation.map((a) => (
              <li key={a.name}>
                <p className="flex items-center gap-3 font-display text-xl font-semibold">
                  <span className={`size-3 rounded-[2px] ${a.tone}`} />
                  {a.name} {a.share}%
                </p>
                <p className="mt-2 text-slate">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="risk-title" className="section-next">
        <div className="wrap">
          <SectionHead id="risk-title" label="04 / ما عليك معرفته" title="المخاطر قبل الأرباح" />
          <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <dl data-stagger className="border-t-2 border-ink">
              {risks.map((r) => (
                <div key={r.title} className="grid gap-2 border-line py-7 not-first:border-t-2 sm:grid-cols-[220px_1fr] sm:gap-8">
                  <dt className="font-display text-lg font-semibold leading-normal">{r.title}</dt>
                  <dd className="text-slate">{r.text}</dd>
                </div>
              ))}
            </dl>
            <div>
              <Notice title="نصيحة عملية" className="!border-line !bg-mist">
                احتفظ بمصاريف أربعة أشهر في حساب جارٍ قبل أن تبدأ، ولا تبنِ التزاماً ثابتاً على ربح متغيّر.
              </Notice>
              <div className="mt-6 grid justify-items-start gap-2">
                <TextLink to="/guides/mudaraba-vs-interest">المضاربة والفائدة: أين يقع الفرق فعلاً؟</TextLink>
                <TextLink to="/sharia-board">كيف تراجع الهيئة الشرعية الوعاء</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <OtherProducts after="/savings" />
    </>
  );
}
