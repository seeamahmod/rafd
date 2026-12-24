import { useState } from "react";
import { Accordion } from "../components/Accordion";
import { TextLink } from "../components/Button";
import { Segmented } from "../components/fields";
import { Photo } from "../components/Img";
import { Khatam } from "../components/Khatam";
import { Notice } from "../components/Notice";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { boardQuestions, reports, reviewSteps, seats, type Report } from "../data/sharia";
import { formatNumber } from "../lib/format";

function ReportViewer() {
  const [id, setId] = useState<string>(reports[0].id);
  const report = reports.find((r) => r.id === id) as Report;
  return (
    <div className="mt-12">
      <Segmented legend="اختر الربع" hideLegend value={id} onChange={setId} options={reports.map((r) => ({ value: r.id, label: r.label }))} />
      <article aria-live="polite" className="mt-6 grid gap-10 rounded-card bg-white p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:p-14">
        <div>
          <h3 className="type-h3">{report.title}</h3>
          <p className="mt-4 text-slate">{report.summary}</p>
          <p className="mt-6 text-sm leading-relaxed text-slate">نموذج توضيحي لشكل التقرير. الأرقام مبتكرة ولا تخص مصرفاً حقيقياً.</p>
        </div>
        <dl>
          {report.figures.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-6 border-line py-4 not-first:border-t-2">
              <dt>{f.label}</dt>
              <dd className="shrink-0 font-display text-xl font-semibold">
                {formatNumber(f.value, f.decimals ?? 0)}
                {f.unit}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  );
}

export default function ShariaBoard() {
  return (
    <>
      <PageIntro
        tone="night"
        current="الهيئة الشرعية"
        title="هيئة رقابة شرعية تملك حق الاعتراض"
        lead="ثلاثة مقاعد مستقلة عن الإدارة. لا يُطلق منتج قبل اعتمادها، ولا يُغلق ربع دون تقرير يقرؤه الجميع."
        backdrop={<Khatam className="absolute -left-40 top-1/2 size-[560px] -translate-y-1/2 text-white/20 lg:left-[6%] lg:size-[640px]" />}
      />

      <section aria-labelledby="seats-title" className="section-y">
        <div className="wrap">
          <SectionHead id="seats-title" label="01 / المقاعد" title="من يجلس على الطاولة" />
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <Photo name="sharia-review" alt="رجل بالزي الإماراتي يراجع وثائق في مكتب مطل على أبراج دبي" sizes="(min-width: 1024px) 760px, 100vw" className="aspect-[4/3] w-full" />
            <div>
              <ul data-stagger className="border-t-2 border-ink">
                {seats.map((s) => (
                  <li key={s.title} className="border-line py-6 not-first:border-t-2">
                    <h3 className="font-display text-xl font-semibold leading-normal">{s.title}</h3>
                    <p className="mt-2 text-slate">{s.text}</p>
                  </li>
                ))}
              </ul>
              <Notice title="لماذا لا ترى أسماء؟" className="mt-6">
                رفد مصرف تصوّري، ولم نشأ أن ننسب إلى عالم حقيقي ما لم يقله. نعرض هنا الأدوار كما ينبغي أن تكون، لا أشخاصاً.
              </Notice>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="review-title" className="section-next">
        <div className="wrap">
          <SectionHead id="review-title" label="02 / رحلة الاعتماد" title="خمس محطات قبل أن يصل المنتج إليك" />
          <div className="mt-12 lg:mt-16">
            <Steps items={reviewSteps} />
          </div>
        </div>
      </section>

      <section id="reports" aria-labelledby="reports-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="reports-title" label="03 / التقارير" title="تقرير التدقيق كما تراه العائلة" lead="صفحة واحدة بلغة مفهومة: كم عقداً راجعنا، وماذا وجدنا، وأين ذهب الدخل الذي لا يحل لنا." />
          <ReportViewer />
        </div>
      </section>

      <section aria-labelledby="ask-title" className="section-y">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-24">
            <h2 id="ask-title" data-split className="type-h2">
              من حقك أن تسأل
            </h2>
            <p data-reveal className="type-lead mt-6">الاعتراض الشرعي على منتج لا يمر على خدمة العملاء، بل يصل إلى أمانة الهيئة مباشرة.</p>
            <div className="mt-6">
              <TextLink to="/complaints">مسار الشكاوى والاعتراضات</TextLink>
            </div>
          </div>
          <Accordion items={boardQuestions} group="board" />
        </div>
      </section>
    </>
  );
}
