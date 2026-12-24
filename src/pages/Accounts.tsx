import { useState } from "react";
import { Button, TextLink } from "../components/Button";
import { RangeField } from "../components/fields";
import { MoonOutline18 } from "../components/icons";
import { Khatam } from "../components/Khatam";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { accounts, fees } from "../data/accounts";
import { formatNumber } from "../lib/format";

function CardVisual() {
  return (
    <div data-reveal className="relative mx-auto w-full max-w-[460px] py-8">
      <Khatam className="absolute -inset-x-6 top-1/2 aspect-square -translate-y-1/2 text-iris/30" />
      <div role="img" aria-label="تصميم بطاقة خصم رفد" className="relative flex aspect-[1.586] flex-col justify-between overflow-hidden rounded-xl bg-ink p-7 text-white shadow-[0_24px_56px_rgb(14_18_48/0.28)]">
        <Khatam className="absolute -bottom-28 -left-24 size-80 text-white/15" />
        <div className="relative flex items-center justify-between">
          <span className="flex items-center gap-2 font-display text-2xl font-semibold">
            <span className="grid size-7 place-items-center rounded-card bg-white text-ink">
              <MoonOutline18 className="size-3.5" />
            </span>
            رفد
          </span>
          <span className="text-sm text-haze">بطاقة خصم</span>
        </div>
        <div className="relative">
          <p className="text-sm text-haze">لا اقتراض ولا فائدة</p>
          <p className="mt-1 font-display text-lg font-medium">تصرف مما تملك فقط</p>
        </div>
      </div>
    </div>
  );
}

const doors = [
  { name: "إنفاق", share: 60, tone: "bg-ink" },
  { name: "ادخار", share: 30, tone: "bg-iris" },
  { name: "صدقة", share: 10, tone: "bg-haze" },
];

function KidsAllowance() {
  const [weekly, setWeekly] = useState(40);
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 id="kids-title" data-split className="type-h2">
          ثلاثة أبواب لمصروف ابنك
        </h2>
        <p data-reveal className="type-lead mt-6 max-w-[520px]">
          حرّك المصروف الأسبوعي لترى كيف يتوزع على الأبواب الثلاثة، وكم يصبح باب الادخار بعد عام كامل.
        </p>
        <div className="mt-8 max-w-[520px]">
          <RangeField label="المصروف الأسبوعي" value={weekly} min={10} max={200} step={10} onChange={setWeekly} display={`${weekly} د.إ`} text={`${weekly} درهماً`} />
        </div>
        <div className="mt-6">
          <TextLink to="/guides/teach-children-saving">اقرأ دليل تعليم الأبناء الادخار</TextLink>
        </div>
      </div>
      <div className="rounded-card bg-white p-6 sm:p-10">
        <div className="flex h-64 items-end gap-4" aria-hidden="true">
          {doors.map((d) => (
            <div key={d.name} className="flex h-full grow basis-0 flex-col justify-end">
              <div className={`origin-bottom rounded-t-card transition-[height] duration-700 ease-out-soft ${d.tone}`} style={{ height: `${Math.max(6, (d.share / 60) * (40 + (weekly / 200) * 60))}%` }} />
            </div>
          ))}
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-4">
          {doors.map((d) => (
            <div key={d.name}>
              <dt className="text-sm text-slate">{d.name}</dt>
              <dd className="font-display text-lg font-semibold leading-normal sm:text-xl">{formatNumber((weekly * d.share) / 100)} د.إ</dd>
            </div>
          ))}
        </dl>
        <p aria-live="polite" className="mt-6 border-t-2 border-line pt-5 font-medium">
          بعد 52 أسبوعاً يجمع باب الادخار {formatNumber(weekly * 0.3 * 52)} د.إ.
        </p>
      </div>
    </div>
  );
}

export default function Accounts() {
  return (
    <>
      <PageIntro
        current="الحسابات"
        title="حسابات إسلامية ليومك وعائلتك ومستقبل أبنائك"
        lead="ثلاثة حسابات بعقود واضحة ورسوم مكتوبة. ابدأ بالجاري، وأضف التوفير وحساب الأبناء حين تحتاج إليهما."
        aside={<CardVisual />}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/open-account">خطوات فتح الحساب</Button>
          <Button to="/plans" tone="outline" arrow={false}>
            قارن الباقات
          </Button>
        </div>
      </PageIntro>

      <section aria-labelledby="types-title" className="section-y">
        <div className="wrap">
          <SectionHead id="types-title" label="01 / أنواع الحسابات" title="اختر الحساب حسب ما تريد أن تفعله بمالك" />
          <div className="mt-12 border-t-2 border-ink lg:mt-16">
            {accounts.map((a) => (
              <article key={a.id} data-reveal className="grid gap-6 border-line py-10 not-first:border-t-2 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-14">
                <div>
                  <p className="text-sm font-semibold text-iris">{a.tagline}</p>
                  <h3 className="type-h3 mt-3">{a.name}</h3>
                  <p className="mt-4 max-w-[480px] text-slate">{a.text}</p>
                  <div className="mt-4">
                    <TextLink to={a.link.to}>{a.link.label}</TextLink>
                  </div>
                </div>
                <dl className="grid grid-cols-2 content-start gap-x-8">
                  {a.facts.map((f) => (
                    <div key={f.label} className="border-b border-line py-4">
                      <dt className="text-sm text-slate">{f.label}</dt>
                      <dd className="mt-1 font-semibold">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="kids" aria-labelledby="kids-title" className="section-y bg-mist">
        <div className="wrap">
          <KidsAllowance />
        </div>
      </section>

      <section aria-labelledby="fees-title" className="section-y">
        <div className="wrap">
          <SectionHead id="fees-title" label="02 / الرسوم" title="كل رسم مكتوب هنا، ولا شيء غيره" lead="الأرقام جزء من التصوّر وتُستخدم للتوضيح." />
          <div className="mt-12">
            <table className="w-full border-t-2 border-ink text-start">
              <caption className="sr-only">رسوم الخدمات</caption>
              <thead className="max-sm:sr-only">
                <tr className="text-sm text-iris">
                  <th scope="col" className="py-4 text-start font-semibold">الخدمة</th>
                  <th scope="col" className="py-4 text-start font-semibold">الرسم</th>
                  <th scope="col" className="py-4 text-start font-semibold">ملاحظة</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f) => (
                  <tr key={f.service} className="border-t border-line max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-4 max-sm:py-4">
                    <th scope="row" className="text-start font-medium sm:py-5">{f.service}</th>
                    <td className="font-semibold sm:py-5">{f.fee}</td>
                    <td className="text-slate max-sm:col-span-2 max-sm:text-sm sm:py-5">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
