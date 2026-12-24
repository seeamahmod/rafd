import { Accordion } from "../components/Accordion";
import { TextLink } from "../components/Button";
import { Rule } from "../components/Rule";
import { homeQuestions } from "../data/home";

export function FaqSection() {
  return (
    <section data-section="07" aria-labelledby="faq-title" className="section-next">
      <div className="wrap">
        <Rule>06 / الأسئلة الشائعة</Rule>
        <div className="mt-12 grid items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14 desk:grid-cols-[440px_1fr] desk:gap-20">
          <div className="lg:sticky lg:top-24">
            <h2 id="faq-title" data-split className="type-h2">
              أسئلة يطرحها عملاؤنا قبل الانضمام
            </h2>
            <p data-reveal className="type-lead mt-7 max-w-[420px]">
              ما زال لديك سؤال؟ فريقنا في دبي يرد عبر التطبيق طوال أيام الأسبوع.
            </p>
            <div className="mt-6">
              <TextLink to="/contact">تحدّث معنا</TextLink>
            </div>
          </div>
          <Accordion items={homeQuestions} group="home-faq" />
        </div>
      </div>
    </section>
  );
}
