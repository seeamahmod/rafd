import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { formatNumber, parseAmount } from "../lib/format";

type MoneyProps = {
  label: string;
  hint?: ReactNode;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  /** White box on a tinted section, or outlined box on a white one */
  outlined?: boolean;
  decimals?: number;
};

/** Amount field: groups thousands while typing and accepts Arabic digits. */
export function MoneyField({ label, hint, value, onChange, unit = "د.إ", outlined, decimals = 0 }: MoneyProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? (value ? formatNumber(value, Number.isInteger(value) ? 0 : decimals) : "");
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium leading-normal text-slate">
        {label}
      </label>
      <div className={`mt-2 flex items-center gap-3 rounded-card bg-white px-5 focus-within:outline-2 focus-within:outline-iris ${outlined ? "border border-line" : ""}`}>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          value={shown}
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => {
            const next = parseAmount(e.target.value);
            onChange(next);
            // Keep an unfinished decimal such as "315." as typed.
            setDraft(decimals && /[.٫]\d?$/.test(e.target.value) ? e.target.value : next ? formatNumber(next, Number.isInteger(next) ? 0 : decimals) : "");
          }}
          onBlur={() => setDraft(null)}
          className="h-[59px] w-full min-w-0 bg-transparent text-start font-display text-2xl font-semibold leading-[1.3] outline-none placeholder:text-haze"
        />
        <span className="shrink-0 text-sm leading-normal text-slate">{unit}</span>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm leading-relaxed text-slate">
          {hint}
        </p>
      )}
    </div>
  );
}

type RangeProps = { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void; display: ReactNode; text: string };

export function RangeField({ label, value, min, max, step, onChange, display, text }: RangeProps) {
  const id = useId();
  const fill = { "--fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium leading-normal text-slate">
          {label}
        </label>
        <span className="font-display text-lg font-semibold leading-normal">{display}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text} style={fill} onChange={(e) => onChange(Number(e.target.value))} className="range mt-1" />
    </div>
  );
}

type Option<T extends string> = { value: T; label: string };

/** Row of choices that behaves as one radio group. */
export function Segmented<T extends string>({ legend, options, value, onChange, hideLegend }: { legend: string; options: Option<T>[]; value: T; onChange: (value: T) => void; hideLegend?: boolean }) {
  const name = useId();
  return (
    <fieldset>
      <legend className={hideLegend ? "sr-only" : "mb-2 text-sm font-medium leading-normal text-slate"}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative flex min-h-11 cursor-pointer items-center rounded-card border border-ink/20 bg-white px-4 text-base font-medium leading-normal transition-colors has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-iris hover:border-ink"
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Outlined text input with a visible label and an error line. */
export function TextField({ label, value, onChange, error, autoComplete, dir, type = "text", placeholder }: { label: string; value: string; onChange: (value: string) => void; error?: string; autoComplete?: string; dir?: "ltr" | "rtl"; type?: "text" | "tel" | "email"; placeholder?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium leading-normal text-slate">
        {label}
      </label>
      <input
        id={id}
        type={type}
        dir={dir}
        value={value}
        maxLength={60}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-2 h-13 w-full rounded-card border bg-white px-5 text-right text-lg leading-normal outline-none placeholder:text-haze focus:border-iris focus:ring-1 focus:ring-iris ${error ? "border-alert" : "border-ink/20"}`}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm leading-relaxed text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
