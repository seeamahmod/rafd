export type Step = { title: string; text: string; meta?: string };

/** Numbered path that runs from right to left on desktop and downwards on a phone. */
export function Steps({ items }: { items: Step[] }) {
  const columns = items.length === 3 ? "lg:grid-cols-3" : items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <ol data-stagger className={`grid gap-8 sm:grid-cols-2 ${columns}`}>
      {items.map((s, i) => (
        <li key={s.title} className="border-t-2 border-ink pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-display font-medium leading-normal text-iris">{String(i + 1).padStart(2, "0")}</span>
            {s.meta && <span className="text-sm leading-normal text-slate">{s.meta}</span>}
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold leading-[1.4]">{s.title}</h3>
          <p className="mt-3 text-slate">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
