import { useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { Button, TextLink } from "../components/Button";
import { MoneyField, RangeField, Segmented } from "../components/fields";
import { BellOutline18, CoinsOutline18, MosqueOutline24, UsersOutline18 } from "../components/icons";
import { Photo } from "../components/Img";
import { OtherProducts } from "../components/OtherProducts";
import { RollingAmount } from "../components/RollingAmount";
import { SectionHead } from "../components/SectionHead";
import { monthlySaving } from "../lib/finance";
import { formatNumber } from "../lib/format";

type Trip = "umrah" | "hajj";
const presets: Record<Trip, { target: number; months: number }> = { umrah: { target: 22000, months: 12 }, hajj: { target: 60000, months: 30 } };

const monthsLabel = (n: number) => (n === 1 ? "شهر واحد" : n === 2 ? "شهران" : n <= 10 ? `${n} أشهر` : `${n} شهراً`);

function GoalPlanner() {
  const [trip, setTrip] = useState<Trip>("umrah");
  const [target, setTarget] = useState(presets.umrah.target);
  const [saved, setSaved] = useState(14600);
  const [months, setMonths] = useState(presets.umrah.months);

  const monthly = monthlySaving(target, saved, months);
  const progress = target > 0 ? Math.min(100, (saved / target) * 100) : 0;
  const reached = target > 0 && saved >= target;

  const choose = (next: Trip) => {
    setTrip(next);
    setTarget(presets[next].target);
    setMonths(presets[next].months);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="grid content-start gap-7">
        <Segmented legend="الرحلة" value={trip} onChange={choose} options={[{ value: "umrah", label: "عمرة" }, { value: "hajj", label: "حج" }]} />
        <MoneyField label="التكلفة التقديرية للرحلة" value={target} onChange={setTarget} />
        <MoneyField label="ما ادخرته حتى الآن" value={saved} onChange={setSaved} />
        <RangeField label="المدة حتى موعد الرحلة" value={months} min={1} max={60} step={1} onChange={setMonths} display={monthsLabel(months)} text={monthsLabel(months)} />
      </div>
      <div className="flex flex-col rounded-card bg-white p-6 sm:p-12">
        <p className="font-semibold leading-normal text-slate">{reached ? "اكتمل هدفك" : "قسطك الشهري"}</p>
        <p aria-live="polite" className="mt-6 flex items-end gap-3 font-display font-semibold leading-[1.1]">
          <RollingAmount value={monthly} className="text-[clamp(3.25rem,13vw,6rem)]" />
          <span className="font-sans text-xl font-normal leading-[1.7] text-slate">د.إ</span>
        </p>
        <div className="mt-10 flex justify-between gap-4 text-sm">
          <p className="font-medium">{trip === "umrah" ? "هدف العمرة" : "هدف الحج"}</p>
          <p className="text-slate">
            {formatNumber(saved)} من {formatNumber(target)}
          </p>
        </div>
        <div className="relative mt-3 h-3 rounded-card bg-mist">
          <div className="h-full rounded-card bg-iris transition-[width] duration-700 ease-out-soft" style={{ width: `${progress}%` }} />
          {[25, 50, 75].map((m) => (
            <span key={m} aria-hidden="true" className={`absolute top-1/2 size-2.5 -translate-y-1/2 translate-x-1/2 rotate-45 rounded-[2px] border-2 transition-colors duration-500 ${progress >= m ? "border-white bg-iris" : "border-haze bg-white"}`} style={{ right: `${m}%` }} />
          ))}
        </div>
        <p className="mt-8 text-slate">
          {reached
            ? "ما ادخرته يغطي التكلفة التي كتبتها. راجع بنود الميزانية مرة أخيرة واترك هامشاً للطوارئ."
            : `بهذا القسط تجمع ${formatNumber(Math.max(0, target - saved))} د.إ خلال ${monthsLabel(months)}. الحساب لا يفترض أي أرباح، فما يأتي منها زيادة.`}
        </p>
        <div className="mt-auto pt-8">
          <Button to="/open-account?plan=family">ابدأ هدفك العائلي</Button>
        </div>
      </div>
    </div>
  );
}

const features = [
  { Icon: UsersOutline18, title: "هدف يجمع العائلة", text: "ادعُ والديك أو زوجك إلى الهدف. يرى كل مشارك نسبة التقدّم، ولا يرى حسابات غيره." },
  { Icon: BellOutline18, title: "تذكير لطيف", text: "رسالة واحدة قبل موعد القسط بيومين. وإذا مرّ شهر دون إضافة أعدنا توزيع الباقي ولم نلُمك." },
  { Icon: CoinsOutline18, title: "أجزاء صغيرة", text: "قرّب مشترياتك إلى أقرب درهم وحوّل الفرق إلى الهدف. القليل المتكرر يختصر الطريق." },
  { Icon: MosqueOutline24, title: "قائمة قبل السفر", text: "عند بلوغ 90% من الهدف تظهر لك قائمة بالوثائق والتطعيمات والحجوزات التي ينبغي مراجعتها." },
];

export default function HajjSavings() {
  return (
    <>
      <section aria-labelledby="page-title" className="relative flex min-h-[640px] items-end overflow-hidden lg:min-h-[760px]">
        <Photo name="white-courtyard" alt="ساحة رخامية بيضاء بزخارف زرقاء تمتد نحو مسجد أبيض تحت سماء صافية" sizes="100vw" speed={0.9} priority position="object-[50%_58%]" className="!absolute inset-0 !rounded-none" />
        <div className="absolute inset-0 bg-linear-to-t from-night via-night/55 to-night/5" />
        <div className="on-dark wrap relative pt-40 pb-14 text-white lg:pb-20">
          <Breadcrumb current="ادخار الحج والعمرة" className="text-white" />
          <h1 id="page-title" data-split className="type-h1 mt-4 max-w-[800px]">
            ادّخر للحج والعمرة بقسط تعرفه من اليوم
          </h1>
          <p data-reveal className="mt-5 max-w-[560px] text-lg text-white">
            اكتب التكلفة والموعد، ونقسم لك الطريق إلى أجزاء متساوية تتابعها مع من تحب.
          </p>
        </div>
      </section>

      <section aria-labelledby="planner-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="planner-title" label="01 / مخطط الهدف" title="كم تدّخر كل شهر؟" lead="المبالغ المكتوبة أمثلة للبدء. عدّلها حسب عرض السعر الذي حصلت عليه." />
          <div className="mt-12 lg:mt-16">
            <GoalPlanner />
          </div>
        </div>
      </section>

      <section aria-labelledby="features-title" className="section-y">
        <div className="wrap">
          <SectionHead id="features-title" label="02 / في الطريق" title="تفاصيل صغيرة تُبقي النية حاضرة" />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <Photo name="couple-planning" alt="زوجان يراجعان خطة رحلتهما على جهاز لوحي فوق طاولة خشبية" sizes="(min-width: 1024px) 800px, 100vw" className="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
            <ul data-stagger>
              {features.map(({ Icon, title, text }) => (
                <li key={title} className="flex gap-6 border-line py-8 first:pt-0 last:pb-0 not-first:border-t-2">
                  <Icon className="size-8 shrink-0 text-iris" strokeWidth={Icon === MosqueOutline24 ? 1.7 : 1.3} />
                  <div>
                    <h3 className="type-h4">{title}</h3>
                    <p className="mt-3 text-slate">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2">
            <TextLink to="/guides/umrah-savings-plan">خطة عمرة عائلية في اثني عشر شهراً</TextLink>
            <TextLink to="/stories/khalid-al-mansoori">كيف ادخر خالد لعمرة مع والدته</TextLink>
          </div>
        </div>
      </section>
      <OtherProducts after="/hajj-umrah-savings" />
    </>
  );
}
