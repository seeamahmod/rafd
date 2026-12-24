import { useState } from "react";
import { Breadcrumb } from "../components/Breadcrumb";
import { TextLink } from "../components/Button";
import { MoneyField } from "../components/fields";
import { CheckOutline18, MinusOutline18 } from "../components/icons";
import { Khatam } from "../components/Khatam";
import { Notice } from "../components/Notice";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { ZakatResult } from "../components/ZakatResult";
import { counted, kinds, notCounted, paySteps, recipients } from "../data/zakat";
import { formatMoney } from "../lib/format";
import { calculateZakat, DEFAULT_GOLD_PRICE, NISAB_GRAMS, type ZakatResult as Result } from "../lib/zakat";

type Amounts = Record<(typeof kinds)[number]["id"], number>;
const start: Amounts = { cash: 96000, gold: 24000, shares: 0, trade: 0, owed: 0 };
const empty: Amounts = { cash: 0, gold: 0, shares: 0, trade: 0, owed: 0 };

/** Forty tiles for the whole wealth. When zakat is due, one of them steps out: 2.5% is one part in forty. */
function OneInForty({ result }: { result: Result }) {
  const due = result.reachesNisab;
  return (
    <div className="mt-2">
      <div aria-hidden="true" className="grid grid-cols-20 gap-1">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-[2px] transition-[background-color,rotate,scale] duration-700 ease-out-soft ${i === 0 && due ? "rotate-45 scale-90 bg-white" : due ? "bg-iris" : "bg-white/16"}`}
          />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-haze">
        {due ? "الزكاة جزء واحد من كل أربعين جزءاً. الباقي لك." : `مالك أقل من النصاب بمقدار ${formatMoney(result.nisab - result.net)} د.إ، فلا زكاة عليه وفق هذه الأرقام.`}
      </p>
    </div>
  );
}

export default function Zakat() {
  const [amounts, setAmounts] = useState<Amounts>(start);
  const [debts, setDebts] = useState(0);
  const [goldPrice, setGoldPrice] = useState(DEFAULT_GOLD_PRICE);
  const result = calculateZakat({ assets: Object.values(amounts), debts, goldPrice });

  const reset = () => {
    setAmounts(empty);
    setDebts(0);
    setGoldPrice(DEFAULT_GOLD_PRICE);
  };

  return (
    <>
      <section aria-labelledby="page-title" className="relative bg-mist pt-26 pb-18 md:pb-24 lg:pt-36 lg:pb-[120px]">
        <div className="absolute inset-0 overflow-hidden">
          <Khatam className="absolute -top-40 -left-44 size-[620px] text-iris/20" />
        </div>
        <div className="wrap relative">
          <Breadcrumb current="الزكاة" />
          <h1 id="page-title" data-split className="type-h1 mt-5 max-w-[820px]">
            حاسبة الزكاة على نصاب الذهب
          </h1>
          <p data-reveal className="type-lead mt-6 max-w-[620px]">
            أدخل ما حال عليه الحول من أموالك، واخصم ما حلّ من ديونك، وعدّل سعر الذهب إلى سعر يومك. تُحسب النتيجة على جهازك ولا تُحفظ.
          </p>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-14 desk:grid-cols-[1fr_600px] desk:gap-20">
            <form onSubmit={(e) => e.preventDefault()} aria-label="بيانات حساب الزكاة" className="grid gap-7">
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1 desk:grid-cols-2">
                {kinds.map((k) => (
                  <MoneyField key={k.id} label={k.label} hint={k.hint} value={amounts[k.id]} onChange={(v) => setAmounts({ ...amounts, [k.id]: v })} />
                ))}
                <MoneyField label="ديون عليك حلّ موعدها" hint="تُطرح من المجموع، مثل قسط هذا الشهر." value={debts} onChange={setDebts} />
              </div>
              <div className="border-t-2 border-line pt-7">
                <MoneyField
                  label="سعر غرام الذهب الخالص (عيار 24)"
                  unit="د.إ / غرام"
                  decimals={2}
                  value={goldPrice}
                  onChange={setGoldPrice}
                  hint={`قيمة افتراضية قدرها ${DEFAULT_GOLD_PRICE} د.إ وليست سعراً مباشراً. اكتب سعر يوم وجوب زكاتك. النصاب = السعر × ${NISAB_GRAMS} غراماً.`}
                />
              </div>
              <button type="button" onClick={reset} className="min-h-11 justify-self-start font-semibold underline underline-offset-[5px] transition-colors hover:text-iris">
                ابدأ من الصفر
              </button>
            </form>
            <div className="lg:sticky lg:top-24">
              <ZakatResult result={result} nisabLabel="النصاب بالسعر المدخل (85 غراماً)">
                <OneInForty result={result} />
              </ZakatResult>
            </div>
          </div>
          <Notice title="اسأل عن حالتك" className="mt-12">
            تعطيك الحاسبة تقديراً على رأي شائع في خصم الديون الحالّة وضمّ الأموال. مسائل مثل حليّ الزينة وأسهم الاستثمار الطويل والديون البعيدة فيها خلاف، فاعرضها على عالم مؤهل أو جهة إفتاء رسمية.
          </Notice>
        </div>
      </section>

      <section aria-labelledby="what-title" className="section-y">
        <div className="wrap">
          <SectionHead id="what-title" label="01 / ما الذي يُحسب" title="ما يدخل في الزكاة وما يبقى خارجها" />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-0">
            <div className="lg:pe-14">
              <h3 className="type-h4">تجب فيه الزكاة</h3>
              <ul data-stagger="0.06" className="mt-6 grid gap-4">
                {counted.map((c) => (
                  <li key={c} className="flex gap-3">
                    <CheckOutline18 className="mt-1 size-5 shrink-0 text-iris" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:border-s-2 lg:border-line lg:ps-14">
              <h3 className="type-h4">لا تجب فيه الزكاة</h3>
              <ul data-stagger="0.06" className="mt-6 grid gap-4 text-slate">
                {notCounted.map((c) => (
                  <li key={c} className="flex gap-3">
                    <MinusOutline18 className="mt-1 size-5 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-2">
            <TextLink to="/guides/zakat-on-savings">زكاة المدخرات خطوة بخطوة</TextLink>
            <TextLink to="/guides/zakat-on-gold">زكاة الذهب حسب العيار</TextLink>
          </div>
        </div>
      </section>

      <section id="pay" aria-labelledby="pay-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="pay-title" label="02 / من الحساب إلى العطاء" title="كيف تُدفع الزكاة من التطبيق" lead="وصف لما صُمم عليه التطبيق في هذا التصوّر. لا يستقبل الموقع أي مبالغ." />
          <div className="mt-12 lg:mt-16">
            <Steps items={paySteps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="who-title" className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-20">
          <div>
            <h2 id="who-title" data-split className="type-h2">
              ثمانية مصارف للزكاة
            </h2>
            <p data-reveal className="type-lead mt-6">حددت سورة التوبة من تُصرف لهم الزكاة. هذا تعريف مختصر بكل صنف، وتفصيله عند أهل العلم.</p>
          </div>
          <ol className="grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-10">
            {recipients.map((r, i) => (
              <li key={r.name} className="flex gap-4 border-b border-line py-5">
                <span className="w-6 shrink-0 font-display font-medium text-iris">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{r.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
