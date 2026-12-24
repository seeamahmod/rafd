import { useState } from "react";
import { Button, TextLink } from "../components/Button";
import { BellOutline18, CheckOutline18, FingerprintOutline18, LockOutline18, MobileOutline18, XmarkOutline18 } from "../components/icons";
import { Khatam } from "../components/Khatam";
import { ConceptNotice } from "../components/Notice";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { Steps } from "../components/Steps";
import { layers, messages, urgentSteps } from "../data/security";

const icons = { fingerprint: FingerprintOutline18, mobile: MobileOutline18, lock: LockOutline18, bell: BellOutline18 };

function FraudTrainer() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const finished = step >= messages.length;
  const message = messages[Math.min(step, messages.length - 1)];
  const answered = answers.length > step;
  const right = answers.filter((a, i) => a === messages[i].fake).length;

  if (finished)
    return (
      <div role="status" className="rounded-card bg-white p-6 sm:p-12">
        <p className="font-display text-6xl font-semibold leading-[1.2]">
          {right} <span className="text-2xl text-slate">من {messages.length}</span>
        </p>
        <p className="mt-4 max-w-[520px] text-lg text-slate">
          {right === messages.length ? "ممتاز، لاحظت العلامات كلها. شارك الاختبار مع والديك فهما أكثر من يُستهدف." : "تذكّر القاعدة: من يستعجلك ويطلب سراً يحاول خداعك، ولو كان صوته مألوفاً."}
        </p>
        <Button tone="outline" arrow={false} onClick={() => { setStep(0); setAnswers([]); }} className="mt-8">
          أعد الاختبار
        </Button>
      </div>
    );

  const correct = answered && answers[step] === message.fake;
  return (
    <div className="rounded-card bg-white p-6 sm:p-12">
      <p className="text-sm text-slate">
        الرسالة {step + 1} من {messages.length} · {message.from}
      </p>
      <blockquote className="mt-5 rounded-card rounded-ss-none bg-mist p-6 text-xl leading-relaxed">{message.text}</blockquote>
      {answered ? (
        <div role="status" className="mt-6">
          <p className="flex items-center gap-3 font-display text-xl font-semibold">
            {correct ? <CheckOutline18 className="size-6 text-profit" /> : <XmarkOutline18 className="size-6 text-alert" />}
            {correct ? "صحيح" : "ليس تماماً"}، هذه رسالة {message.fake ? "احتيال" : "حقيقية"}
          </p>
          <p className="mt-3 max-w-[560px] text-slate">{message.why}</p>
          <Button onClick={() => setStep(step + 1)} className="mt-6">
            {step + 1 === messages.length ? "اعرض النتيجة" : "الرسالة التالية"}
          </Button>
        </div>
      ) : (
        <div className="mt-6 flex flex-wrap gap-3">
          <Button arrow={false} onClick={() => setAnswers([...answers, true])}>
            احتيال
          </Button>
          <Button arrow={false} tone="outline" onClick={() => setAnswers([...answers, false])}>
            حقيقية
          </Button>
        </div>
      )}
    </div>
  );
}

export default function Security() {
  return (
    <>
      <PageIntro
        tone="night"
        current="الأمان"
        title="أمان حسابك أربع طبقات، وأنت أولها"
        lead="صُمم الدخول والدفع في تصوّر رفد بحيث لا يكفي سر واحد لأخذ مالك."
        backdrop={<Khatam className="absolute -left-40 top-1/2 size-[560px] -translate-y-1/2 text-white/20 lg:left-[5%] lg:size-[600px]" />}
      >
        <ConceptNotice className="mt-8 max-w-[680px] text-ink" />
      </PageIntro>

      <section aria-labelledby="layers-title" className="section-y">
        <div className="wrap">
          <SectionHead id="layers-title" label="01 / طبقات الحماية" title="ما الذي يقف بين المحتال ومالك" />
          <ol data-stagger className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {layers.map((l) => {
              const Icon = icons[l.icon];
              return (
                <li key={l.title} className="border-line py-8 not-first:border-t-2 sm:border-t-2 sm:px-8 sm:first:ps-0 sm:odd:ps-0 sm:even:border-s-2 lg:border-t-0 lg:not-first:border-s-2 lg:not-first:border-t-0 lg:odd:not-first:ps-8 sm:[&:nth-child(-n+2)]:border-t-0">
                  <Icon className="size-9 text-iris" strokeWidth={1.2} />
                  <h3 className="type-h4 mt-6">{l.title}</h3>
                  <p className="mt-3 text-slate">{l.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section aria-labelledby="trainer-title" className="section-y bg-mist">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-20">
          <div>
            <h2 id="trainer-title" data-split className="type-h2">
              حقيقية أم احتيال؟
            </h2>
            <p data-reveal className="type-lead mt-6">أربع رسائل تصل إلى الناس كل يوم. احكم على كل واحدة قبل أن تقرأ التفسير.</p>
          </div>
          <FraudTrainer />
        </div>
      </section>

      <section id="urgent" aria-labelledby="urgent-title" className="section-y">
        <div className="wrap">
          <SectionHead id="urgent-title" label="02 / عند الطوارئ" title="شاركت بياناتك بالخطأ؟ ابدأ من هنا" lead="هذه الخطوات صالحة مع أي مصرف تتعامل معه." />
          <div className="mt-12 lg:mt-16">
            <Steps items={urgentSteps} />
          </div>
          <div className="mt-12">
            <TextLink to="/login">كيف يعمل الدخول دون كلمة مرور على الموقع</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
