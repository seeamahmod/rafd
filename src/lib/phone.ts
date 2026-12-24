import { toWesternDigits } from "./format";

/** Accepts 50 123 4567, 0501234567, +971501234567 and Arabic digits. Returns the 9 local digits or null. */
export function parseUaeMobile(input: string) {
  const digits = toWesternDigits(input).replace(/\D/g, "").replace(/^(00)?971/, "").replace(/^0/, "");
  return /^5[024568]\d{7}$/.test(digits) ? digits : null;
}

export const PHONE_ERROR = "أدخل رقم جوال إماراتياً صحيحاً من 9 أرقام يبدأ بالرقم 5، مثل 50 123 4567.";
