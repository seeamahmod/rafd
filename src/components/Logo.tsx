import { Link } from "react-router-dom";
import { MoonOutline18 } from "./icons";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link to="/" aria-label="رفد، الصفحة الرئيسية" className={`flex min-h-11 items-center gap-2.5 ${onDark ? "text-white" : "text-ink"}`}>
      <span className={`grid size-8 place-items-center rounded-card ${onDark ? "bg-white text-ink" : "bg-ink text-white"}`}>
        <MoonOutline18 className="size-4" />
      </span>
      <span className="font-display text-[28px] font-semibold leading-[1.2]">رفد</span>
    </Link>
  );
}
