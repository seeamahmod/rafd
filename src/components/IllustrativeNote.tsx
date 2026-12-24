/** Marks invented people and figures as examples. */
export const IllustrativeNote = ({ className = "" }: { className?: string }) => (
  <p className={`text-sm leading-relaxed text-slate ${className}`}>محتوى توضيحي كُتب لهذا التصوّر. الأسماء والأرقام ليست لعملاء حقيقيين.</p>
);
