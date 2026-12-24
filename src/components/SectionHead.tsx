import type { ReactNode } from "react";
import { Rule } from "./Rule";

/** Rule, heading and optional lead, spaced as on the home page. */
export function SectionHead({ id, label, title, lead }: { id: string; label: string; title: string; lead?: ReactNode }) {
  return (
    <div>
      <Rule>{label}</Rule>
      <h2 id={id} data-split className="type-h2 mt-8 max-w-[860px]">
        {title}
      </h2>
      {lead && (
        <p data-reveal className="type-lead mt-6 max-w-[620px]">
          {lead}
        </p>
      )}
    </div>
  );
}
