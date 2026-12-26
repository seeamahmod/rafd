import type { ReactNode } from "react";
import { formatMoney } from "../lib/format";
import { RollingAmount } from "./RollingAmount";

type Props = { label: string; amount: number; rows: [label: string, value: number][]; children?: ReactNode };

/** Dark result box beside a calculator: one large amount and the figures behind it. */
export function ResultPanel({ label, amount, rows, children }: Props) {
  return (
    <div className="on-dark flex flex-col rounded-card bg-ink p-6 text-white sm:p-12">
      <p className="font-semibold leading-normal text-haze">{label}</p>
      <p aria-live="polite" className="mt-6 flex items-end gap-3 font-display font-semibold leading-[1.1]">
        <RollingAmount value={amount} className="text-[clamp(2.75rem,11vw,5.5rem)] lg:text-[64px] desk:text-[80px]" />
        <span className="font-sans text-xl font-normal leading-[1.7] text-haze">د.إ</span>
      </p>
      <dl className="mt-7">
        {rows.map(([name, value]) => (
          <div key={name} className="flex justify-between gap-4 border-t-2 border-white/16 py-4 leading-normal">
            <dt>{name}</dt>
            <dd className="shrink-0 font-semibold">{formatMoney(value)} د.إ</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
