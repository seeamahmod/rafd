import { Breadcrumb } from "../components/Breadcrumb";
import { Button, TextLink } from "../components/Button";
import { FingerprintOutline18 } from "../components/icons";
import { Khatam } from "../components/Khatam";
import { ConceptNotice } from "../components/Notice";

const reasons = [
  { title: "لا كلمة مرور تُسرق", text: "ما لا يُكتب لا يُصوَّر ولا يُخمَّن. الدخول ببصمتك أو وجهك على هاتف مسجّل." },
  { title: "الصفحة المزيفة تنكشف", text: "حين تعرف أن الموقع لا يسأل عن كلمة مرور، تصبح أي صفحة تسأل عنها مزيفة حتماً." },
  { title: "فقدت هاتفك؟", text: "ثبّت التطبيق على هاتف آخر وأكّد هويتك بالوجه. يتوقف الجهاز المفقود في اللحظة نفسها." },
];

export default function Login() {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-mist pt-26 pb-18 md:pb-24 lg:pt-36 lg:pb-[120px]">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <Breadcrumb current="تسجيل الدخول" />
          <h1 id="page-title" data-split className="type-h1 mt-5">
            الدخول إلى رفد من التطبيق فقط
          </h1>
          <p data-reveal className="type-lead mt-6 max-w-[520px]">لا توجد هنا خانة لاسم المستخدم أو كلمة المرور، وهذا مقصود.</p>
          <ConceptNotice className="mt-8 max-w-[620px]" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/">عد إلى الرئيسية</Button>
            <Button to="/open-account" tone="outline" arrow={false}>
              خطوات فتح الحساب
            </Button>
          </div>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[520px] place-items-center max-sm:-my-6">
          <Khatam className="absolute inset-0 text-iris/45" />
          <div role="img" aria-label="رسم يوضح الدخول بالبصمة من الهاتف" className="relative grid h-[62%] w-[34%] place-items-center rounded-[28px] border-4 border-ink bg-white shadow-[0_24px_56px_rgb(14_18_48/0.22)]">
            <FingerprintOutline18 className="size-1/2 text-iris" strokeWidth={0.9} />
          </div>
        </div>
      </div>
      <div className="wrap mt-16 lg:mt-24">
        <h2 className="type-h3 mb-8">لماذا من التطبيق وحده؟</h2>
        <ul data-stagger className="grid gap-8 border-t-2 border-ink pt-10 md:grid-cols-3 lg:gap-14">
          {reasons.map((r) => (
            <li key={r.title}>
              <h3 className="type-h4">{r.title}</h3>
              <p className="mt-3 text-slate">{r.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <TextLink to="/security">اقرأ عن طبقات الحماية كلها</TextLink>
        </div>
      </div>
    </section>
  );
}
