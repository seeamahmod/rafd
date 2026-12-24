import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftOutline18 } from "./icons";

const base =
  "group inline-flex min-h-13 items-center justify-center gap-3 rounded-card px-6 py-3 text-base font-semibold leading-[1.4] whitespace-nowrap transition-colors duration-300";

const tones = {
  primary: "bg-ink text-white hover:bg-iris",
  light: "bg-white text-ink hover:bg-mist",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "bg-ink/40 text-white hover:bg-ink",
};

type Props = {
  children: ReactNode;
  tone?: keyof typeof tones;
  arrow?: boolean;
  className?: string;
} & ({ to: string; onNavigate?: () => void } | { to?: undefined; type?: "button" | "submit"; onClick?: () => void });

export function Button({ children, tone = "primary", arrow = true, className = "", ...rest }: Props) {
  const classes = `${base} ${tones[tone]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowLeftOutline18 className="size-4.5 transition-transform duration-500 ease-out-soft group-hover:-translate-x-1" />}
    </>
  );
  if (rest.to !== undefined)
    return (
      <Link to={rest.to} onClick={rest.onNavigate} className={classes}>
        {content}
      </Link>
    );
  return (
    <button type={rest.type ?? "button"} onClick={rest.onClick} className={classes}>
      {content}
    </button>
  );
}

export function TextLink({ to, children, label }: { to: string; children: ReactNode; label?: string }) {
  return (
    <Link
      to={to}
      aria-label={label}
      className="inline-block py-1 font-semibold leading-normal text-ink underline decoration-1 underline-offset-[5px] transition-colors hover:text-iris"
    >
      {children}
    </Link>
  );
}
