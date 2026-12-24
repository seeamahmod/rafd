import type { ReactNode } from "react";
import { formatMoney } from "../lib/format";
import type { ZakatResult as Result } from "../lib/zakat";
import { RollingAmount } from "./RollingAmount";

/** Dark result panel shared by the home section and the zakat page. */
export function ZakatResult({ result, nisabLabel, children }: { result: Result; nisabLabel: string; children?: ReactNode }) {
  const rows = [
    { label: "إجمالي المال الخاضع للزكاة", value: `${formatMoney(result.net)} د.إ` },
    { label: nisabLabel, value: `${formatMoney(result.nisab)} د.إ` },
    { label: "نسبة الزكاة", value: "2.5%" },
  ];
  // Seven digits and more need a smaller size to stay on one line.
  const long = formatMoney(result.due).length > 6;
  return (
    <div className="on-dark flex h-full flex-col rounded-card bg-ink p-6 text-white sm:p-12">
      <p className="font-semibold leading-normal text-haze">زكاتك المستحقة هذا العام</p>
      <p aria-live="polite" className="mt-7 flex items-end gap-3 font-display font-semibold leading-[1.1]">
        <RollingAmount value={result.due} className={long ? "text-[clamp(2.25rem,9vw,4.5rem)]" : "text-[clamp(4.5rem,20vw,7rem)]"} />
        <span className="font-sans text-xl font-normal leading-[1.7] text-haze">د.إ</span>
      </p>
      <dl className="mt-7">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-4 border-t-2 border-white/16 py-4 leading-normal">
            <dt>{r.label}</dt>
            <dd className="shrink-0 font-semibold">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-7">{children}</div>
    </div>
  );
}
