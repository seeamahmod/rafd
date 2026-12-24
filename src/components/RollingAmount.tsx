import { useLayoutEffect, useRef } from "react";
import { formatMoney } from "../lib/format";
import { gsap, prefersReducedMotion } from "../lib/motion";

/** Large result that rolls from the last value to the new one. Screen readers get only the final figure. */
export function RollingAmount({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || shown.current === value) return;
    if (prefersReducedMotion()) {
      shown.current = value;
      el.textContent = formatMoney(value);
      return;
    }
    const state = { v: shown.current };
    const tween = gsap.to(state, {
      v: value,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => {
        shown.current = state.v;
        el.textContent = formatMoney(Math.round(state.v));
      },
      onComplete: () => {
        shown.current = value;
        el.textContent = formatMoney(value);
      },
    });
    return () => {
      tween.kill();
    };
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className={className}>
        {formatMoney(shown.current)}
      </span>
      <span className="sr-only">{formatMoney(value)}</span>
    </>
  );
}
