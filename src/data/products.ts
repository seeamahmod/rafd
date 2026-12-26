import type { ImageName } from "./images";

export type Product = {
  label: string;
  title: string;
  text: string;
  image: ImageName;
  alt: string;
  /** Crop that keeps the subject in view */
  position?: string;
  to: string;
  /** For the comparison on the products page */
  contract: string;
  purpose: string;
  /** What the customer should know before choosing it */
  mind: string;
  plan: string;
};

/** Every family product, in the order of the home page. */
export const products: Product[] = [
  {
    label: "التوفير",
    title: "توفير بالمضاربة وأرباح شهرية",
    text: "تُستثمر مدخراتك في أصول متوافقة مع الشريعة، وتُوزَّع عليك الأرباح الفعلية كل شهر دون فائدة ثابتة.",
    image: "noura-cafe",
    alt: "امرأة تتابع مدخراتها على هاتفها في مقهى مطل على كورنيش أبوظبي",
    to: "/savings",
    contract: "مضاربة",
    purpose: "ادخار مفتوح دون موعد",
    mind: "الربح غير مضمون",
    plan: "العائلية وبريميوم",
  },
  {
    label: "التمويل العقاري",
    title: "تمويل منزلك بالمرابحة",
    text: "نشتري المنزل الذي تختاره ثم نبيعه لك بهامش ربح معلوم مسبقاً، بأقساط ثابتة طوال مدة التمويل.",
    image: "family-keys",
    alt: "عائلة إماراتية تحمل مفاتيح منزلها الجديد أمام الباب",
    to: "/home-finance",
    contract: "مرابحة أو إجارة",
    purpose: "شراء منزل على سنوات",
    mind: "التزام طويل المدة",
    plan: "كل الباقات",
  },
  {
    label: "الحج والعمرة",
    title: "ادّخر لرحلتك المباركة",
    text: "خطة ادخار شهرية تتابع تقدّمك نحو الحج أو العمرة، مع تذكير لطيف عند كل خطوة.",
    image: "couple-planning",
    alt: "زوجان يخططان لرحلة العمرة على جهاز لوحي في منزلهما",
    to: "/hajj-umrah-savings",
    contract: "عقد الحساب الذي يحمل الهدف",
    purpose: "رحلة لها تكلفة وموعد",
    mind: "أسعار الرحلات تتغيّر",
    plan: "العائلية وبريميوم",
  },
  {
    label: "حساب الأبناء",
    title: "أول حساب باسم ابنك",
    text: "مصروف أسبوعي موزّع على الإنفاق والادخار والصدقة، بسقف تضعه أنت وإشعار بكل عملية.",
    image: "kids-drawing",
    alt: "طفل وطفلة يبتسمان وهما يرسمان معاً على طاولة في المنزل",
    position: "object-[50%_30%]",
    to: "/accounts#kids",
    contract: "قرض حسن",
    purpose: "مصروف الأبناء من 6 إلى 17 عاماً",
    mind: "يفتحه وليّ الأمر",
    plan: "العائلية وبريميوم",
  },
  {
    label: "تمويل السيارة",
    title: "سيارة العائلة بالمرابحة",
    text: "نشتري السيارة من المعرض ونتملكها، ثم نبيعها لك بثمن معلوم وأقساط ثابتة حتى خمس سنوات.",
    image: "car-dubai",
    alt: "سيارة دفع رباعي بيضاء تعبر شارعاً هادئاً في دبي بين النخيل والبيوت الفاتحة",
    position: "object-[60%_50%]",
    to: "/car-finance",
    contract: "مرابحة",
    purpose: "شراء سيارة جديدة أو مستعملة",
    mind: "التأمين والصيانة عليك",
    plan: "كل الباقات",
  },
  {
    label: "ادخار التعليم",
    title: "مقعد جامعي يبدأ اليوم",
    text: "اكتب عمر طفلك وتكلفة دراسته المتوقعة، واعرف كم تدّخر كل شهر حتى يوم التسجيل.",
    image: "school-library",
    alt: "فتاة تحمل حقيبة مدرسية وردية وتنظر إلى رفوف مكتبة مضيئة",
    position: "object-[50%_30%]",
    to: "/education-savings",
    contract: "مضاربة ثم حساب جارٍ",
    purpose: "رسوم الدراسة بعد سنوات",
    mind: "الرسوم قد ترتفع",
    plan: "العائلية وبريميوم",
  },
  {
    label: "التكافل العائلي",
    title: "سند لبيتك إن غاب الدخل",
    text: "اشتراك تتبرع به لصندوق مشترك يعين عائلات المشتركين عند الوفاة أو العجز، بشروط مكتوبة.",
    image: "hands-held",
    alt: "يدان تتشابكان في ضوء دافئ فوق أرضية زرقاء فاتحة",
    position: "object-[50%_45%]",
    to: "/family-takaful",
    contract: "التزام بالتبرع ووكالة بأجر",
    purpose: "حماية من يعتمدون على دخلك",
    mind: "ليس وعاء ادخار",
    plan: "العائلية وبريميوم",
  },
  {
    label: "صدقة العائلة",
    title: "صندوق عطاء يجمع البيت",
    text: "مساهمة شهرية من كل فرد، وباب خير تختارونه معاً، وإيصال محفوظ من جهة خيرية مرخّصة.",
    image: "mosque-courtyard",
    alt: "أروقة مسجد أبيض وقبابه تنعكس على ساحته الرخامية قبيل الغروب",
    position: "object-[60%_50%]",
    to: "/family-sadaqah",
    contract: "وكالة في إيصال الصدقة",
    purpose: "عطاء شهري منتظم",
    mind: "لا يغني عن الزكاة",
    plan: "العائلية وبريميوم",
  },
];

/** The products that follow this one in the list, starting again from the top. */
export function productsAfter(to: string, count: number) {
  const index = products.findIndex((p) => p.to === to);
  return Array.from({ length: count }, (_, i) => products[(index + 1 + i) % products.length]);
}
