import type { ReactNode } from "react";
import type { LinkItem } from "../data/site";
import { Breadcrumb } from "./Breadcrumb";

type Props = {
  current: string;
  trail?: LinkItem[];
  title: string;
  lead?: ReactNode;
  tone?: "mist" | "white" | "night";
  /** Second column on desktop */
  aside?: ReactNode;
  /** Drawn behind the text, for example a star pattern */
  backdrop?: ReactNode;
  children?: ReactNode;
};

const tones = { mist: "bg-mist", white: "bg-white", night: "bg-night text-white on-dark" };

/** Opening block of the inner pages: breadcrumb, the only h1, a lead, and whatever the page adds. */
export function PageIntro({ current, trail, title, lead, tone = "mist", aside, backdrop, children }: Props) {
  const dark = tone === "night";
  return (
    <section aria-labelledby="page-title" className={`relative overflow-x-clip pt-26 pb-16 md:pb-24 lg:pt-36 ${tones[tone]}`}>
      {backdrop && <div className="absolute inset-0 overflow-hidden">{backdrop}</div>}
      <div className={`wrap relative ${aside ? "grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20" : ""}`}>
        <div>
          <Breadcrumb trail={trail} current={current} className={dark ? "text-haze" : "text-slate"} />
          <h1 id="page-title" data-split className="type-h1 mt-5 max-w-[880px]">
            {title}
          </h1>
          {lead && (
            <p data-reveal data-delay="0.15" className={`mt-6 max-w-[620px] text-lg leading-[1.7] ${dark ? "text-haze" : "text-slate"}`}>
              {lead}
            </p>
          )}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
