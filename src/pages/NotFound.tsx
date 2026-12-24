import { Button, TextLink } from "../components/Button";
import { Khatam } from "../components/Khatam";

export default function NotFound() {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-mist">
      <Khatam className="absolute left-1/2 top-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 text-iris/20 lg:left-[24%]" />
      <div className="wrap relative flex min-h-[82svh] flex-col items-start justify-center pt-30 pb-20">
        <p className="font-display text-lg font-medium text-iris">خطأ 404</p>
        <h1 id="page-title" data-split className="type-h1 mt-4 max-w-[760px]">
          هذه الصفحة غير موجودة
        </h1>
        <p className="type-lead mt-6 max-w-[520px]">ربما تغيّر عنوانها أو نقص حرف من الرابط. من هنا تصل إلى أكثر ما يُبحث عنه.</p>
        <Button to="/" className="mt-8">
          عد إلى الرئيسية
        </Button>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2">
          <TextLink to="/zakat">حاسبة الزكاة</TextLink>
          <TextLink to="/home-finance">التمويل العقاري</TextLink>
          <TextLink to="/help">مركز المساعدة</TextLink>
        </div>
      </div>
    </section>
  );
}
