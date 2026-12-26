import type { ImageName } from "./images";

export const guideTopics = ["الزكاة", "الادخار", "التمويل", "العائلة"] as const;
export type GuideTopic = (typeof guideTopics)[number];

export type Guide = {
  slug: string;
  topic: GuideTopic;
  title: string;
  excerpt: string;
  image: ImageName;
  alt: string;
  position?: string;
  minutes: number;
  date: string;
  dateLabel: string;
  metaTitle: string;
  metaDescription: string;
  /** Related page inside the site */
  next: { label: string; to: string };
};

export const guides: Guide[] = [
  {
    slug: "zakat-on-savings",
    topic: "الزكاة",
    title: "كيف تحسب زكاة مدخراتك خطوة بخطوة",
    excerpt: "موعد واحد في السنة، وجمع واحد، ومقارنة واحدة بالنصاب. هذه الطريقة تكفي معظم أصحاب الرواتب.",
    image: "dates-prayer",
    position: "object-[50%_30%]",
    alt: "صحن تمر على طاولة بجانب سجادة صلاة مطوية",
    minutes: 5,
    date: "2026-02-10",
    dateLabel: "10 فبراير 2026",
    metaTitle: "كيف تحسب زكاة المدخرات خطوة بخطوة",
    metaDescription: "دليل عملي لحساب زكاة المدخرات والراتب: تحديد الحول، وجمع الأموال الزكوية، وخصم الديون الحالّة، ومقارنة الناتج بنصاب الذهب، مع مثال محلول.",
    next: { label: "احسب زكاتك الآن", to: "/zakat" },
  },
  {
    slug: "zakat-on-gold",
    topic: "الزكاة",
    title: "زكاة الذهب: العيار والوزن وحليّ الزينة",
    excerpt: "الغرام في عيار 21 ليس غراماً خالصاً. تعلّم تحويل العيار قبل أن تقارن ذهبك بالنصاب.",
    image: "gold-necklace",
    position: "object-[50%_68%]",
    alt: "قلادة ذهبية على شكل زهرة فوق سطح حجري فاتح",
    minutes: 4,
    date: "2026-03-03",
    dateLabel: "3 مارس 2026",
    metaTitle: "زكاة الذهب حسب العيار والوزن مع أمثلة",
    metaDescription: "كيف تحوّل ذهب عيار 21 و18 إلى ذهب خالص، ومتى يبلغ النصاب، ولماذا اختلف الفقهاء في حليّ الزينة، مع جدول تحويل ومثال محسوب بالدرهم.",
    next: { label: "أدخل قيمة ذهبك في الحاسبة", to: "/zakat" },
  },
  {
    slug: "mudaraba-vs-interest",
    topic: "الادخار",
    title: "المضاربة والفائدة: أين يقع الفرق فعلاً؟",
    excerpt: "قد يتشابه الرقمان في كشف الحساب، لكن من يملك المخاطرة يختلف تماماً.",
    image: "report-desk",
    alt: "تقارير مالية وآلة حاسبة على مكتب خشبي",
    minutes: 6,
    date: "2026-04-14",
    dateLabel: "14 أبريل 2026",
    metaTitle: "الفرق بين المضاربة والفائدة بأمثلة رقمية",
    metaDescription: "شرح مبسّط للفرق بين ربح المضاربة والفائدة المصرفية: من يتحمل الخسارة، وكيف تُحسب الحصة، ولماذا لا يحق للمصرف أن يضمن لك عائداً ثابتاً.",
    next: { label: "جرّب أداة توزيع الأرباح", to: "/savings" },
  },
  {
    slug: "murabaha-or-ijara",
    topic: "التمويل",
    title: "مرابحة أم إجارة؟ كيف تختار عقد منزلك",
    excerpt: "قسط ثابت من اليوم الأول، أم إيجار يتناقص مع حصتك؟ قارن بين العقدين بأسئلة قصيرة.",
    image: "villa-sunset",
    alt: "منزل حديث مطل على مسبح عند الغروب",
    position: "object-[50%_60%]",
    minutes: 6,
    date: "2026-05-19",
    dateLabel: "19 مايو 2026",
    metaTitle: "المرابحة أم الإجارة لتمويل المنزل؟ مقارنة",
    metaDescription: "قارن بين المرابحة والإجارة المنتهية بالتمليك من حيث القسط والملكية والصيانة والسداد المبكر، مع مثال رقمي واحد محسوب بالطريقتين لمنزل واحد.",
    next: { label: "احسب القسط بالعقدين", to: "/home-finance" },
  },
  {
    slug: "umrah-savings-plan",
    topic: "الادخار",
    title: "خطة عمرة عائلية في اثني عشر شهراً",
    excerpt: "كيف تكتب ميزانية الرحلة، وتقسمها على الشهور، وتترك مكاناً لما لا يخطر على البال.",
    image: "white-courtyard",
    alt: "ساحة رخامية بيضاء واسعة تنتهي بقبة مسجد تحت سماء صافية",
    minutes: 4,
    date: "2026-06-22",
    dateLabel: "22 يونيو 2026",
    metaTitle: "خطة ادخار لعمرة عائلية في 12 شهراً",
    metaDescription: "خطة عملية لادخار تكلفة عمرة عائلية: بنود الميزانية، والقسط الشهري، وهامش الطوارئ، وما تفعله إذا تعثر شهر، دون اقتراض أو استعجال.",
    next: { label: "ضع هدفك في المخطط", to: "/hajj-umrah-savings" },
  },
  {
    slug: "teach-children-saving",
    topic: "العائلة",
    title: "علّم أبناءك الادخار بثلاثة أبواب",
    excerpt: "إنفاق وادخار وصدقة: تقسيم بسيط يفهمه طفل في السابعة ويكبر معه.",
    image: "family-gathering",
    alt: "عائلة تجتمع حول الشاي والتمر في مجلس مضاء بالفوانيس",
    position: "object-[50%_60%]",
    minutes: 4,
    date: "2026-08-05",
    dateLabel: "5 أغسطس 2026",
    metaTitle: "كيف تعلّم أبناءك الادخار والصدقة",
    metaDescription: "طريقة الأبواب الثلاثة لتعليم الأبناء إدارة المصروف حسب العمر، مع عبارات تساعدك في الحوار وأخطاء شائعة يقع فيها الآباء عند الحديث عن المال.",
    next: { label: "تعرّف إلى حساب الأبناء", to: "/accounts#kids" },
  },
  {
    slug: "car-murabaha-checklist",
    topic: "التمويل",
    title: "مرابحة السيارة: ما تسأل عنه قبل التوقيع",
    excerpt: "القسط أسهل رقم في العرض وأقلها فائدة. ابدأ من الثمن الكلي، ومن ورقة تثبت من يملك السيارة.",
    image: "car-steering",
    alt: "يدان على مقود سيارة في ضوء النهار",
    position: "object-[50%_30%]",
    minutes: 5,
    date: "2026-09-16",
    dateLabel: "16 سبتمبر 2026",
    metaTitle: "أسئلة قبل تمويل سيارة بالمرابحة مع مثال",
    metaDescription: "كيف تقرأ عرض مرابحة السيارة: الثمن الكلي قبل القسط، وترتيب التملك والبيع، وأثر المدة في الربح، وتكاليف التأمين والصيانة، مع مقارنة رقمية.",
    next: { label: "احسب قسط سيارتك", to: "/car-finance" },
  },
  {
    slug: "takaful-explained",
    topic: "العائلة",
    title: "التكافل العائلي بالأرقام: ماذا يحدث لاشتراكك؟",
    excerpt: "ألف مشترك وصندوق واحد وسنة كاملة. تتبّع الدرهم من يدك إلى عائلة تحتاج إليه.",
    image: "hands-together",
    alt: "أيدٍ كثيرة تلتقي في الوسط فوق طاولة خشبية دافئة اللون",
    minutes: 6,
    date: "2026-10-27",
    dateLabel: "27 أكتوبر 2026",
    metaTitle: "شرح التكافل العائلي والفائض بمثال رقمي",
    metaDescription: "ما معنى التبرع في التكافل، وكيف يُدفع أجر الإدارة والتعويضات، ولمن يعود الفائض، وما يقوله مجمع الفقه الإسلامي الدولي عن التأمين التجاري.",
    next: { label: "قدّر ما تحتاجه عائلتك", to: "/family-takaful" },
  },
];
