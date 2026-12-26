export type LinkItem = { label: string; to: string };

export const mainNav: LinkItem[] = [
  { label: "الحسابات", to: "/accounts" },
  { label: "التمويل", to: "/home-finance" },
  { label: "الزكاة", to: "/zakat" },
  { label: "الأسئلة", to: "/help" },
];

/** Shown only in the full-screen menu, under the main links. */
export const menuExtra: LinkItem[] = [
  { label: "كل المنتجات", to: "/products" },
  { label: "التوفير بالمضاربة", to: "/savings" },
  { label: "ادخار الحج والعمرة", to: "/hajj-umrah-savings" },
  { label: "تمويل السيارة", to: "/car-finance" },
  { label: "ادخار التعليم", to: "/education-savings" },
  { label: "التكافل العائلي", to: "/family-takaful" },
  { label: "صدقة العائلة", to: "/family-sadaqah" },
  { label: "الباقات", to: "/plans" },
  { label: "الهيئة الشرعية", to: "/sharia-board" },
  { label: "قصص العملاء", to: "/stories" },
  { label: "الأدلة", to: "/guides" },
];

export const footerColumns: { title: string; links: LinkItem[] }[] = [
  {
    title: "المنتجات",
    links: [
      { label: "الحسابات", to: "/accounts" },
      { label: "التمويل العقاري", to: "/home-finance" },
      { label: "الزكاة", to: "/zakat" },
      { label: "ادخار الحج", to: "/hajj-umrah-savings" },
    ],
  },
  {
    title: "الشركة",
    links: [
      { label: "من نحن", to: "/about" },
      { label: "الهيئة الشرعية", to: "/sharia-board" },
      { label: "الوظائف", to: "/careers" },
      { label: "تواصل معنا", to: "/contact" },
    ],
  },
  {
    title: "المساعدة",
    links: [
      { label: "مركز المساعدة", to: "/help" },
      { label: "الأمان", to: "/security" },
      { label: "الشكاوى", to: "/complaints" },
      { label: "الشروط", to: "/terms" },
    ],
  },
];

export const footerMore: LinkItem[] = [
  { label: "كل المنتجات", to: "/products" },
  { label: "التوفير بالمضاربة", to: "/savings" },
  { label: "الباقات", to: "/plans" },
  { label: "قصص العملاء", to: "/stories" },
  { label: "الأدلة", to: "/guides" },
  { label: "الخصوصية", to: "/privacy" },
];

export const socials = [
  { name: "instagram", label: "إنستغرام", href: "https://www.instagram.com/" },
  { name: "linkedin", label: "لينكدإن", href: "https://www.linkedin.com/" },
  { name: "youtube", label: "يوتيوب", href: "https://www.youtube.com/" },
] as const;

export const legal = {
  copyright: "© 2026 رفد للخدمات المصرفية الرقمية. جميع المنتجات معتمدة من هيئة الرقابة الشرعية المستقلة لدى رفد.",
  concept: "موقع تصوّري: رفد ليس مصرفاً حقيقياً، وغير مرخّص من مصرف الإمارات العربية المتحدة المركزي، ولا يقدّم أي خدمة مالية. تصميم وتطوير",
  credit: "Seeam Ahmod",
};

/** What the transparent header sits on at the top of a page. Pages not listed start on a light background. */
export const headerBackdrop: Record<string, "photo" | "night"> = {
  "/": "photo",
  "/home-finance": "photo",
  "/hajj-umrah-savings": "photo",
  "/sharia-board": "night",
  "/security": "night",
};

/** Pages that already explain how to join, so the closing invitation is left out. */
export const pagesWithoutCta = ["/open-account", "/login", "/privacy", "/terms", "/complaints", "/404"];
