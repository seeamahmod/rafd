import { Accordion } from "../components/Accordion";
import { Button } from "../components/Button";
import { CheckOutline18 } from "../components/icons";
import { Notice } from "../components/Notice";
import { PageIntro } from "../components/PageIntro";
import { SectionHead } from "../components/SectionHead";

const stages = [
  { day: "اليوم الأول", title: "استلام برقم متابعة", text: "تصلك رسالة فيها رقم الشكوى واسم المسؤول عنها. لا تُحال إلى شخص آخر دون إبلاغك." },
  { day: "حتى 3 أيام عمل", title: "رد أولي", text: "تُحل معظم الشكاوى هنا: رسم خُصم خطأً، أو بطاقة تأخرت، أو معاملة لم تصل." },
  { day: "حتى 10 أيام عمل", title: "قرار مكتوب", text: "يشرح القرار ما حدث وسببه وما سنفعله. وإن رفضنا الطلب ذكرنا البند الذي استندنا إليه." },
  { day: "بعد القرار", title: "المراجعة الداخلية", text: "إن لم ترضَ عن القرار راجعه فريق لم يشارك فيه، ويرد عليك خلال 7 أيام عمل." },
];

const useful = ["ما الذي حدث، ومتى، وبأي مبلغ", "ما الذي تتوقعه: استرداد، أو تصحيح، أو توضيح", "صورة من الشاشة بعد إخفاء الأرقام الحساسة", "محاولاتك السابقة وتواريخها"];

const questions = [
  { q: "شكواي عن حكم شرعي لا عن خدمة، فإلى من تذهب؟", a: "إلى أمانة هيئة الرقابة الشرعية مباشرة. يصلك رد مكتوب من الهيئة نفسها، ويُنشر ملخصه دون اسمك إن كان ينفع غيرك." },
  { q: "هل تؤثر الشكوى في طلب التمويل؟", a: "لا. ملفات الشكاوى معزولة عن فرق التمويل، ولا تظهر عند تقييم أي طلب." },
  { q: "أين أشتكي على مصرف حقيقي في الإمارات؟", a: "ابدأ بالمصرف نفسه واحتفظ برقم الشكوى. وإن لم تُحل فتوجد جهة مستقلة لتسوية منازعات عملاء المؤسسات المالية المرخّصة في الدولة هي وحدة «سندك»، وتجد شروطها على موقعها الرسمي." },
];

export default function Complaints() {
  return (
    <>
      <PageIntro current="الشكاوى" title="شكواك تصل إلى شخص له اسم" lead="المدد التالية جزء من تصوّر الخدمة. لا يستقبل هذا الموقع شكاوى فعلية.">
        <Notice title="موقع تصوّري" className="mt-8 max-w-[680px]">
          رفد ليس مصرفاً حقيقياً. إن كانت لديك مشكلة مع مصرفك فاكتب إليه مباشرة، وستجد في آخر الصفحة ما يفيدك.
        </Notice>
      </PageIntro>

      <section aria-labelledby="stages-title" className="section-y">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-20">
          <h2 id="stages-title" data-split className="type-h2 lg:sticky lg:top-24">
            ماذا يحدث بعد أن تكتب
          </h2>
          <ol data-stagger className="border-s-2 border-ink">
            {stages.map((s) => (
              <li key={s.title} className="relative ps-10 not-last:pb-12">
                <span aria-hidden="true" className="absolute -start-[9px] top-2 size-4 rotate-45 rounded-[2px] bg-iris" />
                <p className="text-sm font-semibold text-iris">{s.day}</p>
                <h3 className="type-h4 mt-2">{s.title}</h3>
                <p className="mt-3 max-w-[560px] text-slate">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="write-title" className="section-y bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="write-title" data-split className="type-h2">
              أربعة أسطر تختصر أسبوعاً
            </h2>
            <p data-reveal className="type-lead mt-6 max-w-[480px]">كلما كانت الشكوى أوضح كان الرد أسرع. اكتب هذه الأمور في البداية.</p>
            <Button to="/contact" className="mt-8">
              جرّب نموذج المراسلة
            </Button>
          </div>
          <ul data-stagger="0.07" className="border-t-2 border-ink">
            {useful.map((u) => (
              <li key={u} className="flex gap-4 border-b border-line py-5 text-lg">
                <CheckOutline18 className="mt-1.5 size-5 shrink-0 text-iris" />
                {u}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="complaint-faq" className="section-y">
        <div className="wrap">
          <SectionHead id="complaint-faq" label="أسئلة قبل الشكوى" title="ثلاثة أسئلة تتكرر" />
          <div className="mt-12">
            <Accordion items={questions} group="complaints" />
          </div>
        </div>
      </section>
    </>
  );
}
