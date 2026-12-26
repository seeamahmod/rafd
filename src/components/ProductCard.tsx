import type { Product } from "../data/products";
import { TextLink } from "./Button";
import { Photo } from "./Img";

/** Photo, label, title and text of one product. */
export function ProductCard({ product: p, sizes, compact }: { product: Product; sizes: string; compact?: boolean }) {
  return (
    <article className="flex h-full flex-col">
      <Photo name={p.image} alt={p.alt} sizes={sizes} position={p.position} className="aspect-[4/3] w-full" />
      <div className="flex flex-col items-start">
        <p className="mt-5 text-sm font-semibold leading-normal text-iris">{p.label}</p>
        <h3 className={compact ? "type-h4 mt-3" : "type-h3 mt-5 lg:text-2xl desk:text-[28px]"}>{p.title}</h3>
        <p className={compact ? "mt-3 text-slate" : "mt-5 text-slate"}>{p.text}</p>
        <div className={compact ? "mt-3" : "mt-4"}>
          <TextLink to={p.to} label={`اعرف المزيد عن ${p.label}`}>
            اعرف المزيد
          </TextLink>
        </div>
      </div>
    </article>
  );
}
