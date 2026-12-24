import { MinusOutline18, PlusOutline18 } from "./icons";

export type Question = { q: string; a: string };

/** Native <details>, so answers stay reachable without JavaScript and by find-in-page. */
export function Accordion({ items, group, openFirst = true, numbered = true }: { items: Question[]; group: string; openFirst?: boolean; numbered?: boolean }) {
  return (
    <div className="border-t-2 border-ink">
      {items.map(({ q, a }, i) => (
        <details key={q} name={group} open={openFirst && i === 0} className="faq group/faq border-line not-first:border-t-2">
          <summary className="flex list-none items-center gap-4 py-7 group-open/faq:pb-4 marker:content-none sm:gap-6 [&::-webkit-details-marker]:hidden">
            {numbered && <span className="w-6 shrink-0 font-display font-medium leading-normal text-iris">{String(i + 1).padStart(2, "0")}</span>}
            <h3 className="grow text-lg font-semibold leading-normal sm:text-xl">{q}</h3>
            <span className="shrink-0 text-ink">
              <PlusOutline18 className="size-5 group-open/faq:hidden" />
              <MinusOutline18 className="hidden size-5 group-open/faq:block" />
            </span>
          </summary>
          <p className={`pb-7 text-slate ${numbered ? "ps-10 sm:ps-12" : ""} pe-10 sm:pe-11`}>{a}</p>
        </details>
      ))}
    </div>
  );
}
