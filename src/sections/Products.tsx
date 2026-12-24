import { TextLink } from "../components/Button";
import { Photo } from "../components/Img";
import { Rule } from "../components/Rule";
import { products } from "../data/home";

export function Products() {
  return (
    <section data-section="02" aria-labelledby="products-title" className="section-y">
      <div className="wrap">
        <Rule>01 / منتجاتنا</Rule>
        <h2 id="products-title" data-split className="type-h2 mt-8 max-w-[900px]">
          منتجات مصرفية خالية من الربا، مصممة للعائلات
        </h2>
        <ul data-stagger className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {/* On tablets the third card fills its own row, photo beside text. */}
          {products.map((p) => (
            <li key={p.to} className="group sm:max-lg:last:col-span-2">
              <article className="flex h-full flex-col sm:max-lg:group-last:grid sm:max-lg:group-last:grid-cols-2 sm:max-lg:group-last:items-center sm:max-lg:group-last:gap-6">
                <Photo name={p.image} alt={p.alt} sizes="(min-width: 1024px) 424px, (min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full" />
                <div className="flex flex-col items-start">
                  <p className="mt-5 text-sm font-semibold leading-normal text-iris">{p.label}</p>
                  <h3 className="type-h3 mt-5 lg:text-2xl desk:text-[28px]">{p.title}</h3>
                  <p className="mt-5 text-slate">{p.text}</p>
                  <div className="mt-4">
                    <TextLink to={p.to} label={`اعرف المزيد عن ${p.label}`}>
                      اعرف المزيد
                    </TextLink>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
