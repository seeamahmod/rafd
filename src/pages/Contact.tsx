import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { Breadcrumb } from "../components/Breadcrumb";
import { Button } from "../components/Button";
import { Segmented, TextField } from "../components/fields";
import { CheckOutline18, ClockOutline18, MobileOutline18, ShieldCheckOutline18 } from "../components/icons";
import { Notice } from "../components/Notice";

type Topic = "account" | "zakat" | "finance" | "savings" | "hajj" | "car" | "education" | "takaful" | "sadaqah" | "security";
const topics: { value: Topic; label: string; tip: string; link: { to: string; label: string } }[] = [
  { value: "account", label: "الحسابات", tip: "الرسوم والبطاقات وحسابات الأبناء لها إجابات جاهزة.", link: { to: "/help#accounts", label: "أسئلة الحسابات" } },
  { value: "zakat", label: "الزكاة", tip: "جرّب الحاسبة أولاً، فهي تشرح النصاب والديون.", link: { to: "/zakat", label: "حاسبة الزكاة" } },
  { value: "finance", label: "تمويل المنزل", tip: "احسب القسط بالعقدين قبل أن تكتب إلينا.", link: { to: "/home-finance", label: "حاسبة الأقساط" } },
  { value: "savings", label: "التوفير", tip: "أداة توزيع الأرباح تريك حصتك من شهر واحد.", link: { to: "/help#savings", label: "أسئلة الادخار والأرباح" } },
  { value: "hajj", label: "الحج والعمرة", tip: "اكتب التكلفة والموعد في المخطط لترى قسطك.", link: { to: "/hajj-umrah-savings", label: "مخطط الهدف" } },
  { value: "car", label: "تمويل السيارة", tip: "جهّز ثمن السيارة والدفعة الأولى، فالحاسبة تبدأ منهما.", link: { to: "/car-finance", label: "حاسبة قسط السيارة" } },
  { value: "education", label: "ادخار التعليم", tip: "يكفي عمر طفلك ورسوم سنة واحدة لتقدير القسط.", link: { to: "/education-savings", label: "مخطط الرسوم" } },
  { value: "takaful", label: "التكافل العائلي", tip: "قدّر حاجة عائلتك أولاً، ولا تكتب هنا أي معلومة صحية.", link: { to: "/family-takaful", label: "مقدّر الحاجة" } },
  { value: "sadaqah", label: "صدقة العائلة", tip: "اقرأ الفرق بين الصدقة والزكاة قبل أن تختار الباب.", link: { to: "/family-sadaqah", label: "صندوق العائلة" } },
  { value: "security", label: "أمر أمني", tip: "إن شاركت رمزاً أو كلمة مرور فابدأ بخطوات الطوارئ.", link: { to: "/security#urgent", label: "ماذا أفعل الآن" } },
];

const channels = [
  { Icon: MobileOutline18, title: "من داخل التطبيق", text: "الطريق الأسرع في التصوّر، لأن الفريق يعرف هويتك دون أن يسألك عنها." },
  { Icon: ClockOutline18, title: "كل أيام الأسبوع", text: "من 8 صباحاً إلى 10 مساءً بتوقيت الإمارات، والبلاغات الأمنية على مدار الساعة." },
  { Icon: ShieldCheckOutline18, title: "لا نسألك عن الأسرار", text: "لن يطلب منك أحد كلمة مرور أو رمز تحقق أو رقم بطاقة، في أي قناة." },
];

const digitsRun = /\d(?:[\s-]?\d){9,}/;

export default function Contact() {
  const [topic, setTopic] = useState<Topic>("account");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [done, setDone] = useState(false);
  const { search } = useLocation();

  // Product pages arrive with ?topic=car.
  useEffect(() => {
    const wanted = topics.find((t) => t.value === new URLSearchParams(search).get("topic"));
    if (wanted) setTopic(wanted.value);
  }, [search]);

  const active = topics.find((t) => t.value === topic)!;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "اكتب اسمك الأول، حرفان على الأقل.";
    if (message.trim().length < 15) next.message = "اكتب سؤالك في 15 حرفاً على الأقل.";
    else if (digitsRun.test(message)) next.message = "تبدو رسالتك محتوية على رقم طويل. احذف أرقام الحسابات والبطاقات والهوية.";
    setErrors(next);
    setDone(!Object.keys(next).length);
  };

  return (
    <section aria-labelledby="page-title" className="bg-mist pt-26 pb-18 md:pb-24 lg:pt-36 lg:pb-[120px]">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-20">
        <div>
          <Breadcrumb current="تواصل معنا" />
          <h1 id="page-title" data-split className="type-h1 mt-5">
            تواصل معنا بالطريق الأسرع
          </h1>
          <p data-reveal className="type-lead mt-6 max-w-[480px]">اختر موضوعك وسنوجّهك أولاً إلى الإجابة الجاهزة إن وُجدت.</p>
          <ul data-stagger className="mt-10 border-t-2 border-ink">
            {channels.map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-5 border-line py-6 not-first:border-t-2">
                <Icon className="size-7 shrink-0 text-iris" />
                <div>
                  <h2 className="font-display text-lg font-semibold leading-normal">{title}</h2>
                  <p className="mt-1.5 text-slate">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-card bg-white p-6 sm:p-10">
          {done ? (
            <div role="status">
              <span className="grid size-14 place-items-center rounded-card bg-iris text-white">
                <CheckOutline18 className="size-7" />
              </span>
              <h2 className="type-h3 mt-6">شكراً يا {name.trim()}، النموذج مكتمل</h2>
              <p className="mt-4 text-slate">هذا نموذج تجريبي: لم تُرسل رسالتك إلى أي جهة ولم تُحفظ. في مصرف حقيقي يصلك هنا رقم متابعة ومدة الرد المتوقعة.</p>
              <Button onClick={() => { setDone(false); setMessage(""); }} tone="outline" arrow={false} className="mt-8">
                اكتب رسالة أخرى
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-7">
              <Segmented legend="موضوع السؤال" value={topic} onChange={setTopic} options={topics} />
              <p className="rounded-card bg-mist p-4 text-sm leading-relaxed">
                {active.tip}{" "}
                <Link to={active.link.to} className="font-semibold underline underline-offset-4">
                  {active.link.label}
                </Link>
              </p>
              <TextField label="الاسم الأول" value={name} onChange={setName} error={errors.name} autoComplete="given-name" />
              <div>
                <label htmlFor="message" className="block text-sm font-medium leading-normal text-slate">
                  سؤالك
                </label>
                <textarea
                  id="message"
                  rows={5}
                  maxLength={600}
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`mt-2 w-full rounded-card border px-5 py-4 text-lg leading-relaxed outline-none focus:border-iris focus:ring-1 focus:ring-iris ${errors.message ? "border-alert" : "border-ink/20"}`}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-2 text-sm leading-relaxed text-alert">
                    {errors.message}
                  </p>
                )}
              </div>
              <Button type="submit" className="sm:justify-self-start">
                تحقّق من الرسالة
              </Button>
              <Notice title="نموذج تجريبي" className="!border-line">
                لا يُرسل شيء من هذه الصفحة. لا تكتب أرقام حسابات أو بطاقات أو هوية.
              </Notice>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
