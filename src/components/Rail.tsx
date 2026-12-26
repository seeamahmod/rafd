import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/motion";
import { ArrowLeftOutline18 } from "./icons";

const behavior = (): ScrollBehavior => (prefersReducedMotion() ? "auto" : "smooth");

/** Swipeable row of cards. In Arabic the row runs to the left, so its scroll position counts below zero. */
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const offset = Math.abs(el.scrollLeft);
      const start = offset < 4;
      const end = offset + el.clientWidth > el.scrollWidth - 4;
      setEdge((old) => (old.start === start && old.end === end ? old : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  /** Moves by the number of cards that are fully in view. */
  const move = useCallback((direction: 1 | -1) => {
    const el = ref.current;
    const [first, second] = Array.from(el?.children ?? []) as HTMLElement[];
    if (!el || !second) return;
    const step = Math.abs(second.offsetLeft - first.offsetLeft);
    const gap = step - first.offsetWidth;
    const cards = Math.max(1, Math.floor((el.clientWidth + gap + 1) / step));
    el.scrollBy({ left: -direction * cards * step, behavior: behavior() });
  }, []);

  /** Centres one card, so its neighbours stay visible, without moving the page. */
  const reveal = useCallback((index: number) => {
    const el = ref.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (!el || !card) return;
    const box = el.getBoundingClientRect();
    const item = card.getBoundingClientRect();
    el.scrollBy({ left: item.left + item.width / 2 - box.left - box.width / 2, behavior: behavior() });
  }, []);

  return { ref, edge, move, reveal };
}

type ArrowsProps = { label: string; previous: string; next: string; atStart: boolean; atEnd: boolean; onMove: (direction: 1 | -1) => void; className?: string };

const arrow =
  "grid size-13 place-items-center rounded-card border border-ink/25 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white disabled:cursor-default disabled:border-line disabled:bg-transparent disabled:text-haze";

/** Previous points right and next points left, the way the page reads. */
export function RailArrows({ label, previous, next, atStart, atEnd, onMove, className = "" }: ArrowsProps) {
  return (
    <div role="group" aria-label={label} className={`flex gap-2 ${className}`}>
      <button type="button" aria-label={previous} disabled={atStart} onClick={() => onMove(-1)} className={arrow}>
        <ArrowLeftOutline18 className="size-5 rotate-180" />
      </button>
      <button type="button" aria-label={next} disabled={atEnd} onClick={() => onMove(1)} className={arrow}>
        <ArrowLeftOutline18 className="size-5" />
      </button>
    </div>
  );
}
