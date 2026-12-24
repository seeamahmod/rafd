import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Button, TextLink } from "../components/Button";
import { Segmented, TextField } from "../components/fields";
import { CheckOutline18 } from "../components/icons";
import { ConceptNotice } from "../components/Notice";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";
import { plans, type Plan } from "../data/plans";
import { PHONE_ERROR, parseUaeMobile } from "../lib/phone";

const steps = [
  { title: "رقم الجوال", minutes: 1, text: "تكتب رقمك ويصل رمز تأكيد إلى هاتفك." },
  { title: "قراءة الهوية", minutes: 2, text: "تقرأ كاميرا التطبيق هويتك الإماراتية وتملأ الحقول عنك." },
  { title: "تأكيد الوجه", minutes: 1, text: "لقطة قصيرة تتحقق من أنك صاحب الهوية." },
  { title: "العمل والدخل", minutes: 2, text: "أسئلة قصيرة تفرضها أنظمة مكافحة غسل الأموال." },
  { title: "العقد والتوقيع", minutes: 2, text: "ملخص من صفحتين، ثم النص الكامل، ثم توقيعك." },
];

const needs = ["هوية إماراتية سارية", "رقم جوال مسجّل باسمك داخل الدولة", "هاتف يدعم قراءة الوجه أو البصمة", "عمر 18 عاماً فأكثر، أو وليّ أمر لحساب الأبناء"];

function DemoForm() {
  const { search } = useLocation();
  const [plan, setPlan] = useState<Plan["id"]>("basic");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);
  const result = useRef<HTMLHeadingElement>(null);

  // The plan buttons elsewhere arrive with ?plan=family.
  useEffect(() => {
    const wanted = plans.find((p) => p.id === new URLSearchParams(search).get("plan"));
    if (wanted) setPlan(wanted.id);
  }, [search]);

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "اكتب اسمك الأول، حرفان على الأقل.";
    if (!parseUaeMobile(phone)) next.phone = PHONE_ERROR;
    setErrors(next);
    setDone(!Object.keys(next).length);
  };

  const chosen = plans.find((p) => p.id === plan)!;

  if (done)
    return (
      <div className="rounded-card bg-white p-6 sm:p-10">
        <span className="grid size-14 place-items-center rounded-card bg-iris text-white">
          <CheckOutline18 className="size-7" />
        </span>
        <h2 ref={result} tabIndex={-1} className="type-h3 mt-6 outline-none">
          أهلاً {name.trim()}، اكتملت التجربة
        </h2>
        <p className="mt-4 text-slate">
          لم يُفتح أي حساب ولم يُرسل أي رابط، فهذا نموذج تجريبي. في مصرف حقيقي كنت ستتابع الآن من التطبيق بالباقة «{chosen.name}» وقيمتها {chosen.price} د.إ شهرياً.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/zakat">جرّب حاسبة الزكاة</Button>
          <Button tone="outline" arrow={false} onClick={() => setDone(false)}>
            عدّل البيانات
          </Button>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 rounded-card bg-white p-6 sm:p-10">
      <h2 className="type-h4">جرّب الخطوة الأولى</h2>
      <Segmented legend="الباقة" value={plan} onChange={setPlan} options={plans.map((p) => ({ value: p.id, label: p.name }))} />
      <TextField label="الاسم الأول" value={name} onChange={setName} error={errors.name} autoComplete="given-name" />
      <TextField label="رقم الجوال في الإمارات" type="tel" dir="ltr" value={phone} onChange={setPhone} error={errors.phone} autoComplete="tel" placeholder="+971 50 123 4567" />
      <Button type="submit" className="sm:justify-self-start">
        تابع التجربة
      </Button>
      <p className="text-sm leading-relaxed text-slate">نموذج تجريبي: لا يُرسل شيء ولا يُحفظ شيء.</p>
    </form>
  );
}

export default function OpenAccount() {
  return (
    <>
      <PageIntro current="افتح حساباً" title="فتح حساب إسلامي في ثماني دقائق" lead="هكذا صُممت الرحلة في تطبيق رفد. اقرأ الخطوات، ثم جرّب أولها هنا دون أي أثر." aside={<DemoForm />}>
        <ConceptNotice className="mt-8 max-w-[620px]" />
      </PageIntro>

      <section aria-labelledby="steps-title" className="section-y">
        <div className="wrap">
          <SectionHead id="steps-title" label="01 / الخطوات" title="ثماني دقائق، دقيقة بدقيقة" />
          {/* Each column is as wide as the minutes it takes. */}
          <ol className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_1.6fr_1fr_1.6fr_1.6fr] lg:gap-3">
            {steps.map((s, i) => (
              <li key={s.title} className="max-lg:grid max-lg:grid-cols-[72px_1fr] max-lg:gap-5">
                <div data-fill className={`flex h-16 items-center rounded-card px-4 font-display font-semibold whitespace-nowrap text-white max-lg:justify-center max-lg:px-2 ${i % 2 ? "bg-iris" : "bg-ink"}`}>
                  {s.minutes === 1 ? "دقيقة" : "دقيقتان"}
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold leading-[1.4] lg:mt-6">{s.title}</h3>
                  <p className="mt-2 text-slate lg:pe-4">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="needs-title" className="section-y bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 id="needs-title" data-split className="type-h2">
            ما الذي تجهّزه قبل أن تبدأ
          </h2>
          <div>
            <ul data-stagger="0.07" className="border-t-2 border-ink">
              {needs.map((n) => (
                <li key={n} className="flex items-center gap-4 border-b border-line py-5 text-lg">
                  <CheckOutline18 className="size-5 shrink-0 text-iris" />
                  {n}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
              <TextLink to="/plans">قارن الباقات أولاً</TextLink>
              <TextLink to="/help#accounts">أسئلة عن الحسابات</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
