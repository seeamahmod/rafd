export type Plan = { id: "basic" | "family" | "premium"; name: string; price: number; text: string; action: string; badge?: string; features: string[] };

export const plans: Plan[] = [
  {
    id: "basic",
    name: "أساسي",
    price: 0,
    text: "للأفراد الذين يبدؤون رحلة الادخار الحلال.",
    action: "ابدأ مجاناً",
    features: ["حساب جارٍ بلا رسوم شهرية", "بطاقة خصم متوافقة مع الشريعة", "حاسبة الزكاة", "تحويلات محلية مجانية"],
  },
  {
    id: "family",
    name: "عائلي",
    price: 15,
    text: "للعائلات التي تدّخر لأهداف مشتركة.",
    action: "اختر الباقة العائلية",
    badge: "الأكثر اختياراً",
    features: ["حتى 5 حسابات للأبناء", "حساب مضاربة بأرباح شهرية", "أهداف الحج والعمرة", "دفع الزكاة والصدقات"],
  },
  {
    id: "premium",
    name: "بريميوم",
    price: 45,
    text: "لمن يخطط لتمويل منزل واستثمار أكبر.",
    action: "اختر بريميوم",
    features: ["كل مزايا الباقة العائلية", "مستشار تمويل عقاري مخصص", "صكوك ومحافظ استثمار حلال", "دخول صالات المطارات"],
  },
];

/** true = included, false = not included, text = the detail to show. Order: basic, family, premium. */
export type Cell = boolean | string;
export const comparison: { group: string; rows: { label: string; cells: [Cell, Cell, Cell] }[] }[] = [
  {
    group: "الحساب اليومي",
    rows: [
      { label: "حساب جارٍ وبطاقة خصم", cells: [true, true, true] },
      { label: "تحويلات محلية", cells: ["مجانية", "مجانية", "مجانية"] },
      { label: "تحويلات دولية مجانية شهرياً", cells: [false, "2", "10"] },
      { label: "بطاقات إضافية للعائلة", cells: [false, "حتى 6", "حتى 8"] },
    ],
  },
  {
    group: "الادخار والعطاء",
    rows: [
      { label: "حاسبة الزكاة", cells: [true, true, true] },
      { label: "دفع الزكاة والصدقات من التطبيق", cells: [false, true, true] },
      { label: "حساب مضاربة بأرباح شهرية", cells: [false, true, true] },
      { label: "أهداف الحج والعمرة", cells: [false, true, true] },
      { label: "حسابات الأبناء", cells: [false, "حتى 5", "حتى 5"] },
      { label: "هدف تعليم الأبناء", cells: [false, true, true] },
      { label: "صندوق صدقة العائلة", cells: [false, true, true] },
    ],
  },
  {
    group: "المنزل والسيارة والاستثمار",
    rows: [
      { label: "طلب تمويل عقاري", cells: [true, true, true] },
      { label: "طلب تمويل سيارة بالمرابحة", cells: [true, true, true] },
      { label: "الاشتراك في التكافل العائلي", cells: [false, true, true] },
      { label: "مستشار تمويل مخصص", cells: [false, false, true] },
      { label: "صكوك ومحافظ استثمار حلال", cells: [false, false, true] },
    ],
  },
  {
    group: "الخدمة والسفر",
    rows: [
      { label: "الدعم عبر التطبيق", cells: ["كل يوم", "كل يوم", "أولوية في الرد"] },
      { label: "دخول صالات المطارات", cells: [false, false, "4 زيارات سنوياً"] },
    ],
  },
];
