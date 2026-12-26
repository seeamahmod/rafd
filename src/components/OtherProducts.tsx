import { productsAfter } from "../data/products";
import { TextLink } from "./Button";
import { ProductCard } from "./ProductCard";
import { Rule } from "./Rule";

/** Closes a product page with the next three products. */
export function OtherProducts({ after }: { after: string }) {
  return (
    <section aria-labelledby="other-products" className="section-next">
      <div className="wrap">
        <Rule>منتجات أخرى</Rule>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="other-products" className="type-h3">
            للعائلة حاجات أخرى أيضاً
          </h2>
          <TextLink to="/products">كل المنتجات</TextLink>
        </div>
        <ul data-stagger className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {productsAfter(after, 3).map((p) => (
            <li key={p.to}>
              <ProductCard product={p} compact sizes="(min-width: 768px) 440px, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
