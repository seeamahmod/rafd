import { Button } from "../components/Button";
import { FactTable } from "../components/FactTable";
import { PageIntro } from "../components/PageIntro";
import { ProductCard } from "../components/ProductCard";
import { SectionHead } from "../components/SectionHead";
import { products } from "../data/products";

export default function Products() {
  return (
    <>
      <PageIntro
        tone="white"
        current="كل المنتجات"
        title="ثمانية منتجات، وعقد واضح لكل منها"
        lead="ابدأ من حاجة بيتك: ادخار، أو شراء، أو حماية، أو عطاء. وتحت كل اسم صفحة تشرح العقد قبل الأرقام."
      />
      <section aria-label="المنتجات" className="wrap pb-18 md:pb-24 lg:pb-[120px]">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.to}>
              <ProductCard product={p} compact sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="compare-title" className="section-y bg-mist">
        <div className="wrap">
          <SectionHead id="compare-title" label="01 / المقارنة" title="العقد أولاً، ثم الاختيار" lead="اسم العقد يخبرك من يملك ومن يتحمل الخسارة. اقرأ هذا الجدول قبل أن تقارن الأرقام." />
          <div className="mt-12">
            <FactTable caption="مقارنة منتجات رفد الثمانية" head={["المنتج", "العقد", "يناسب", "انتبه إلى", "الباقة"]} rows={products.map((p) => [p.label, p.contract, p.purpose, p.mind, p.plan])} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/plans">قارن الباقات</Button>
            <Button to="/sharia-board" tone="outline" arrow={false}>
              كيف تُراجع العقود
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
