import type { ImageName } from "./images";

export type Story = {
  slug: string;
  name: string;
  role: string;
  title: string;
  excerpt: string;
  image: ImageName;
  alt: string;
  /** Crop that keeps the face in view */
  position: string;
  facts: { label: string; value: string }[];
  metaTitle: string;
  metaDescription: string;
};

/** Illustrative stories: the people and the figures are invented for the concept, and each page says so. */
export const stories: Story[] = [
  {
    slug: "mariam-al-suwaidi",
    name: "مريم السويدي",
    role: "معلّمة، أبوظبي",
    title: "معلّمة رتّبت مدخراتها حول شيء واحد: الوضوح",
    excerpt: "كانت مريم تترك راتبها في حساب جارٍ لأنها لا تثق بما تجهله. ثم بدأت بمبلغ صغير وقرأت تقريراً واحداً.",
    image: "mariam",
    alt: "مريم السويدي أمام المدرسة وهي تحمل كتبها",
    position: "object-[50%_18%]",
    facts: [
      { label: "البداية", value: "500 د.إ شهرياً" },
      { label: "المنتج", value: "توفير بالمضاربة" },
      { label: "ما تراجعه", value: "تقرير الربع وكشف الأرباح" },
    ],
    metaTitle: "قصة مريم: معلّمة تدّخر بالمضاربة بوضوح | رفد",
    metaDescription: "كيف انتقلت مريم السويدي، معلّمة من أبوظبي، من ترك راتبها في الحساب الجاري إلى خطة ادخار بالمضاربة تفهم أرباحها وتُحسب زكاتها في موعدها.",
  },
  {
    slug: "khalid-al-mansoori",
    name: "خالد المنصوري",
    role: "مهندس برمجيات، دبي",
    title: "عمرة مع الوالدة، بلا دين وبلا استعجال",
    excerpt: "وضع خالد هدفاً مشتركاً مع والدته، فصار الحديث عن الرحلة جزءاً من كل اتصال بينهما.",
    image: "khalid-promenade",
    alt: "خالد المنصوري يبتسم لهاتفه على ممشى دبي",
    position: "object-[50%_25%]",
    facts: [
      { label: "الهدف", value: "عمرة لشخصين" },
      { label: "المدة", value: "14 شهراً" },
      { label: "المنتج", value: "هدف الحج والعمرة" },
    ],
    metaTitle: "قصة خالد: ادخار مشترك لعمرة مع والدته | رفد",
    metaDescription: "حوّل خالد المنصوري رغبته في مرافقة والدته إلى العمرة إلى هدف ادخار مشترك بقسط شهري ثابت، وهذه خطته كما رتبها على مدى أربعة عشر شهراً.",
  },
  {
    slug: "noura-al-hammadi",
    name: "نورة الحمادي",
    role: "مصممة داخلية، أبوظبي",
    title: "قرأت العقد كاملاً قبل أن تضع أول درهم",
    excerpt: "دخل نورة يتغيّر من شهر إلى آخر. احتاجت إلى ادخار مرن وإلى عقد تستطيع شرحه لغيرها.",
    image: "noura-cafe",
    alt: "نورة الحمادي تراجع حسابها على هاتفها في مقهى مطل على البحر",
    position: "object-[50%_30%]",
    facts: [
      { label: "الدخل", value: "غير منتظم" },
      { label: "الطريقة", value: "10% من كل دفعة" },
      { label: "المنتج", value: "توفير بالمضاربة" },
    ],
    metaTitle: "قصة نورة: ادخار مرن لدخل غير منتظم | رفد",
    metaDescription: "نورة الحمادي مصممة مستقلة يتغيّر دخلها كل شهر. تعرّف كيف جعلت الادخار نسبة لا مبلغاً، ولماذا أصرّت على قراءة عقد المضاربة كلمة كلمة.",
  },
  {
    slug: "aisha-al-muhairi",
    name: "عائشة المهيري",
    role: "أم لطفلة، دبي",
    title: "حساب صغير علّم ابنتها معنى الأمانة",
    excerpt: "بدأ الأمر بسؤال من طفلة في التاسعة: أين يذهب المال بعد أن نضعه في الهاتف؟",
    image: "hero-aisha",
    alt: "عائشة المهيري وابنتها تنظران معاً إلى الهاتف",
    position: "object-[50%_28%]",
    facts: [
      { label: "المصروف", value: "40 د.إ أسبوعياً" },
      { label: "التقسيم", value: "إنفاق وادخار وصدقة" },
      { label: "المنتج", value: "حساب الأبناء" },
    ],
    metaTitle: "قصة عائشة: حساب طفلة يعلّم الادخار | رفد",
    metaDescription: "قسّمت عائشة المهيري مصروف ابنتها إلى ثلاثة أبواب: إنفاق وادخار وصدقة. هكذا صار حساب الأبناء درساً أسبوعياً هادئاً في الأمانة والاختيار.",
  },
];
