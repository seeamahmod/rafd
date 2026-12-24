export type Account = {
  id: string;
  name: string;
  tagline: string;
  text: string;
  facts: { label: string; value: string }[];
  link: { label: string; to: string };
};

export const accounts: Account[] = [
  {
    id: "current",
    name: "الحساب الجاري",
    tagline: "ليومك",
    text: "لراتبك ومشترياتك وفواتيرك. يقوم على عقد القرض الحسن: المصرف ضامن لمالك، ولا ربح لك ولا رسوم شهرية عليك.",
    facts: [
      { label: "الرسوم الشهرية", value: "0 د.إ" },
      { label: "الحد الأدنى", value: "لا يوجد" },
      { label: "البطاقة", value: "خصم فقط" },
      { label: "الباقة", value: "الأساسية" },
    ],
    link: { label: "شاهد الباقة الأساسية", to: "/plans" },
  },
  {
    id: "savings",
    name: "حساب التوفير العائلي",
    tagline: "لما هو أبعد من هذا الشهر",
    text: "حساب مضاربة يستطيع الزوجان إدارته معاً. تُوزَّع أرباحه الفعلية كل شهر، ويمكن تقسيمه إلى أهداف يحمل كل منها اسماً وموعداً.",
    facts: [
      { label: "العقد", value: "مضاربة" },
      { label: "التوزيع", value: "شهري" },
      { label: "بدء احتساب الربح", value: "100 د.إ" },
      { label: "الباقة", value: "العائلية وبريميوم" },
    ],
    link: { label: "افهم توزيع الأرباح", to: "/savings" },
  },
  {
    id: "kids",
    name: "حساب الأبناء",
    tagline: "من 6 إلى 17 عاماً",
    text: "حساب يراه الابن ووليّ أمره. ثلاثة أبواب للمصروف، وسقف أسبوعي تضعه أنت، وإشعار بكل عملية.",
    facts: [
      { label: "العدد", value: "حتى 5 أبناء" },
      { label: "الشراء عبر الإنترنت", value: "مغلق حتى تفتحه" },
      { label: "البطاقة", value: "باسم الابن" },
      { label: "الباقة", value: "العائلية وبريميوم" },
    ],
    link: { label: "اقرأ قصة عائشة وابنتها", to: "/stories/aisha-al-muhairi" },
  },
];

export const fees: { service: string; fee: string; note: string }[] = [
  { service: "فتح الحساب وإغلاقه", fee: "مجاناً", note: "في أي وقت" },
  { service: "تحويل محلي", fee: "مجاناً", note: "لكل الباقات" },
  { service: "تحويل دولي", fee: "15 د.إ", note: "بعد انتهاء العدد المجاني في باقتك" },
  { service: "بطاقة خصم بديلة", fee: "25 د.إ", note: "البطاقة الأولى مجانية" },
  { service: "سحب نقدي من صراف مصرف آخر", fee: "2 د.إ", note: "أول 4 عمليات في الشهر مجانية" },
  { service: "التأخر عن سداد أو نقص الرصيد", fee: "لا رسوم", note: "لا نربح من تعثّرك" },
];
