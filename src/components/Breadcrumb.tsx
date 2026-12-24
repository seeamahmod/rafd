import { Link } from "react-router-dom";
import type { LinkItem } from "../data/site";

export function Breadcrumb({ trail = [], current, className = "text-slate" }: { trail?: LinkItem[]; current: string; className?: string }) {
  return (
    <nav aria-label="مسار التصفح" className={`text-sm leading-normal ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {[{ label: "الرئيسية", to: "/" }, ...trail].map((l) => (
          <li key={l.to} className="flex items-center gap-2">
            <Link to={l.to} className="inline-block py-1.5 underline-offset-4 hover:underline">
              {l.label}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="py-1.5 font-medium">
          {current}
        </li>
      </ol>
    </nav>
  );
}
