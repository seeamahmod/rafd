import { plans } from "../data/plans";
import { Button } from "./Button";
import { CheckOutline18 } from "./icons";

/** The three plans between two ink lines, shared by the home page and the plans page. */
export function PlanColumns({ highlight = "family" }: { highlight?: string }) {
  return (
    <div className="grid border-y-2 border-ink lg:grid-cols-3">
      {plans.map((p) => (
        <article
          key={p.id}
          className={`flex flex-col items-start border-line px-6 py-10 transition-colors duration-500 not-first:border-t-2 sm:px-10 lg:px-8 lg:not-first:border-s-2 lg:not-first:border-t-0 desk:px-10 ${p.id === highlight ? "bg-mist" : ""}`}
        >
          <div className={`flex w-full items-center gap-4 ${p.badge ? "justify-between" : "lg:justify-end"}`}>
            <h3 className="text-lg font-semibold leading-normal">{p.name}</h3>
            {p.badge && <span className="rounded-card bg-iris px-2.5 py-1 text-xs font-semibold leading-normal text-white">{p.badge}</span>}
          </div>
          <p className="mt-6 flex items-end gap-2">
            <span className="font-display text-7xl font-semibold leading-[1.1]">{p.price}</span>
            <span className="text-slate">د.إ / شهرياً</span>
          </p>
          <p className="mt-6 text-slate">{p.text}</p>
          <Button to={`/open-account?plan=${p.id}`} className="mt-6">
            {p.action}
          </Button>
          <ul className="mt-6 grid gap-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 leading-normal">
                <CheckOutline18 className="size-4.5 shrink-0 text-iris" />
                {f}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
