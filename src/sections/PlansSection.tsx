import { PlanColumns } from "../components/PlanColumns";
import { Rule } from "../components/Rule";

export function PlansSection() {
  return (
    <section data-section="05" aria-labelledby="plans-title" className="section-next">
      <div className="wrap">
        <Rule>04 / الباقات</Rule>
        <h2 id="plans-title" data-split className="type-h2 mt-8 max-w-[860px]">
          باقة تناسب كل مرحلة من حياة عائلتك
        </h2>
        <div data-reveal className="mt-12 lg:mt-14">
          <PlanColumns />
        </div>
      </div>
    </section>
  );
}
