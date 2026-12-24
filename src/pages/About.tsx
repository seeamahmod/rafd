import { Breadcrumb } from "../components/Breadcrumb";
import { TextLink } from "../components/Button";
import { Photo } from "../components/Img";
import { Khatam } from "../components/Khatam";
import { ConceptNotice } from "../components/Notice";
import { SectionHead } from "../components/SectionHead";

const principles = [
  { title: "الوضوح قبل التوقيع", text: "ملخص من صفحتين لكل عقد، يذكر الربح والمخاطرة ومن يتحملها. إن لم نستطع شرح منتج لجدّك فلن نطلقه." },
  { title: "لا نربح من التعثر", text: "لا رسوم على التأخير ولا ربح إضافي. من يتعثر يحتاج إلى خطة، لا إلى فاتورة أخرى." },
  { title: "العائلة هي الحساب", text: "الهدف المشترك والحساب الصغير والنفقة على الوالدين ليست مزايا جانبية، بل هي أصل التصميم." },
  { title: "الخصوصية داخل البيت", text: "المشاركة لا تعني الكشف. ترى أمك تقدّم هدف العمرة، ولا ترى مشترياتك." },
];

const facts = [
  { value: "3", label: "حسابات تغطي اليوم والمستقبل والأبناء" },
  { value: "4", label: "تقارير شرعية منشورة كل عام" },
  { value: "8", label: "دقائق لإكمال خطوات فتح الحساب" },
];

export default function About() {
  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden bg-mist pt-26 lg:pt-36">
        <Khatam className="absolute -left-24 top-24 size-[480px] text-iris/25 lg:left-[8%] lg:size-[560px]" />
        <div className="wrap relative">
          <Breadcrumb current="من نحن" />
          <h1 id="page-title" data-split className="type-h1 mt-5 max-w-[1000px]">
            الرِّفد في العربية: العطاء والعون
          </h1>
          <p data-reveal className="mt-8 max-w-[640px] text-xl leading-[1.8] text-slate">
            رفد فلان فلاناً أي أعطاه وأعانه، والرافد ما يصبّ في النهر فيزيده. من هذه الكلمة جاء تصوّر مصرف يصبّ في حياة العائلة ولا يقتطع منها.
          </p>
          <Photo name="family-gathering" alt="عائلة تجتمع حول الشاي والتمر في مجلس تضيئه الفوانيس وظلال المشربيات" sizes="(min-width: 1366px) 1320px, 110vw" speed={0.9} position="object-[50%_68%]" className="mt-12 aspect-[4/3] w-full sm:aspect-[2/1] lg:mt-16 lg:-mb-24" />
        </div>
      </section>

      <section aria-labelledby="why-title" className="section-y lg:!pt-[216px]">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 id="why-title" data-split className="type-h2">
            لماذا نحتاج إلى مصرف يشبه البيت؟
          </h2>
          <div className="grid gap-6 text-lg leading-[1.9] text-slate">
            <p data-reveal>معظم التطبيقات المصرفية صُممت لشخص واحد. لكن المال في بيوتنا يتحرك بين أكثر من يد: مصروف الأبناء، ونفقة الوالدين، وقسط المنزل، وصدقة آخر الشهر.</p>
            <p data-reveal>ومعظم التطبيقات الإسلامية تكتفي بختم في أسفل الصفحة. أردنا أن يظهر العقد نفسه في التصميم: من شريك مَن، ومن يتحمل ماذا، وأين ذهب كل درهم.</p>
            <p data-reveal>رفد محاولة للجمع بين الأمرين: هدوء البيت ووضوح العقد.</p>
          </div>
        </div>
        <dl data-stagger className="wrap mt-16 grid gap-8 sm:grid-cols-3 lg:mt-24">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end border-t-2 border-ink pt-6">
              <dt className="mt-3 max-w-[260px] text-slate">{f.label}</dt>
              <dd className="font-display text-7xl font-semibold leading-[1.1]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="principles-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="principles-title" label="01 / مبادئنا" title="أربعة قرارات لا نتراجع عنها" />
          <ol data-stagger className="mt-12 grid gap-x-20 gap-y-12 md:grid-cols-2 lg:mt-16">
            {principles.map((p, i) => (
              <li key={p.title} className="flex gap-6">
                <span className="font-display text-xl font-medium leading-[1.4] text-iris">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="type-h4">{p.title}</h3>
                  <p className="mt-3 text-slate">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="concept-title" className="section-y">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="concept-title" data-split className="type-h2">
              ما هو رفد، وما ليس هو
            </h2>
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
              <TextLink to="/sharia-board">الهيئة الشرعية</TextLink>
              <TextLink to="/careers">الوظائف</TextLink>
              <TextLink to="/terms">شروط الموقع</TextLink>
            </div>
          </div>
          <div>
            <ConceptNotice />
            <p className="mt-6 text-slate">الأشخاص في الصور والقصص، وأرقام العملاء والتقييمات، والرسوم والتقارير، كلها عناصر من التصوّر لإظهار كيف قد يبدو منتج كهذا.</p>
          </div>
        </div>
      </section>
    </>
  );
}
