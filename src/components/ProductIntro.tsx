import { Button } from "./Button";
import { Photo } from "./Img";
import { PageIntro } from "./PageIntro";
import { products } from "../data/products";

type Props = { to: string; title: string; lead: string; topic: string; action: string };

/** Opening of a product page: text and calls to action beside the product photo. */
export function ProductIntro({ to, title, lead, topic, action }: Props) {
  const product = products.find((p) => p.to === to)!;
  return (
    <PageIntro
      current={product.label}
      trail={[{ label: "المنتجات", to: "/products" }]}
      title={title}
      lead={lead}
      aside={<Photo name={product.image} alt={product.alt} sizes="(min-width: 1366px) 720px, (min-width: 1024px) 55vw, 110vw" priority speed={0.92} position={product.position} className="aspect-[4/3] w-full lg:aspect-[6/5]" />}
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="#calculator">{action}</Button>
        <Button to={`/contact?topic=${topic}`} tone="outline" arrow={false}>
          اسأل عن هذا المنتج
        </Button>
      </div>
    </PageIntro>
  );
}
