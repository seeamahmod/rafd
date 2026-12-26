import { ProductCard } from "../components/ProductCard";
import { RailArrows, useRail } from "../components/Rail";
import { Rule } from "../components/Rule";
import { products } from "../data/products";

export function Products() {
  const { ref, edge, move } = useRail<HTMLUListElement>();
  return (
    <section data-section="02" aria-labelledby="products-title" className="section-y">
      <div className="wrap">
        <Rule>01 / منتجاتنا</Rule>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="products-title" data-split className="type-h2 w-full max-w-[900px]">
            منتجات مصرفية خالية من الربا، مصممة للعائلات
          </h2>
          <RailArrows label="تصفّح المنتجات" previous="المنتجات السابقة" next="المنتجات التالية" atStart={edge.start} atEnd={edge.end} onMove={move} className="shrink-0 sm:mb-3" />
        </div>
        {/* Below the desktop layout the row runs to the screen edge, so the next card peeks in. */}
        <ul
          ref={ref}
          data-stagger
          className="-mx-5 mt-12 -mb-2 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:mt-16 lg:scroll-px-0 lg:px-0"
        >
          {products.map((p) => (
            <li key={p.to} className="w-[84%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
              <ProductCard product={p} sizes="(min-width: 1024px) 430px, (min-width: 640px) 60vw, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
