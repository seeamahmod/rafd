import type { ReactNode } from "react";
import { CircleInfoOutline18 } from "./icons";

export function Notice({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <aside aria-label={title} className={`flex gap-4 rounded-card border border-iris/30 bg-white p-5 text-start ${className}`}>
      <CircleInfoOutline18 className="mt-1 size-5 shrink-0 text-iris" />
      <div>
        <p className="font-semibold leading-relaxed">{title}</p>
        <p className="mt-1 text-slate">{children}</p>
      </div>
    </aside>
  );
}

/** Repeated near the top of every page that could be mistaken for a real bank service. */
export const ConceptNotice = ({ className }: { className?: string }) => (
  <Notice title="رفد مصرف تصوّري غير حقيقي" className={className}>
    هذا الموقع عمل تصميمي وبرمجي. رفد غير مرخّص من مصرف الإمارات العربية المتحدة المركزي، ولا يفتح حسابات، ولا يطلب كلمة مرور أو بيانات بطاقة أو هوية.
  </Notice>
);
