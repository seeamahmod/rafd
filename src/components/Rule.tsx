import type { ReactNode } from "react";
import { StarMark } from "./Khatam";

/** Section label followed by a 2px line, as in every section of the design. */
export function Rule({ children }: { children: ReactNode }) {
  return (
    <div data-rule className="flex items-center gap-4">
      <p className="shrink-0 font-display text-base font-medium leading-normal text-iris">{children}</p>
      <span className="relative h-0.5 grow">
        <span data-rule-line className="absolute inset-0 bg-ink" />
        <span data-rule-star className="absolute -top-1.75 left-0 size-4 text-iris opacity-0">
          <StarMark className="size-4" />
        </span>
      </span>
    </div>
  );
}
