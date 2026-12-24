import { useState } from "react";
import { Button, TextLink } from "../components/Button";
import { MoneyField } from "../components/fields";
import { Rule } from "../components/Rule";
import { ZakatResult } from "../components/ZakatResult";
import { calculateZakat, DEFAULT_GOLD_PRICE } from "../lib/zakat";

export function ZakatSection() {
  const [cash, setCash] = useState(96000);
  const [gold, setGold] = useState(24000);
  const result = calculateZakat({ assets: [cash, gold] });

  return (
    <section data-section="03" aria-labelledby="zakat-title" className="section-y bg-mist">
      <div className="wrap">
        <Rule>02 / حاسبة الزكاة</Rule>
        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-14 desk:grid-cols-[1fr_600px] desk:gap-[100px]">
          <div>
            <h2 id="zakat-title" data-split className="type-h2 max-w-[560px]">
              احسب زكاة مالك في أقل من دقيقة
            </h2>
            <p data-reveal className="type-lead mt-7 max-w-[540px]">
              أدخل مدخراتك وقيمة الذهب والاستثمارات التي حال عليها الحول، ونحسب لك الزكاة المستحقة وفق نصاب الذهب لهذا اليوم.
            </p>
            <div data-reveal className="mt-7 grid gap-7">
              <MoneyField label="النقد والمدخرات" value={cash} onChange={setCash} />
              <MoneyField label="الذهب والاستثمارات" value={gold} onChange={setGold} />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate">
              النصاب محسوب بسعر افتراضي قدره {DEFAULT_GOLD_PRICE} د.إ للغرام، لا بسعر السوق.{" "}
              <TextLink to="/zakat">عدّل السعر واخصم ديونك</TextLink>
            </p>
          </div>
          <div data-reveal>
            <ZakatResult result={result} nisabLabel="النصاب اليوم (85 غرام ذهب)">
              <Button to="/zakat#pay" tone="light" className="max-sm:w-full">
                ادفع زكاتك عبر التطبيق
              </Button>
            </ZakatResult>
          </div>
        </div>
      </div>
    </section>
  );
}
