/** Folds Arabic spelling variants so "الزكاه" finds "الزكاة" and "اسال" finds "أسأل". */
export const foldArabic = (text: string) =>
  text
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .toLowerCase()
    .trim();

/** Every typed word must appear somewhere in the text. A leading "ال" is optional. */
export function matches(query: string, text: string) {
  const haystack = foldArabic(text);
  return foldArabic(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word) || (word.length > 4 && word.startsWith("ال") && haystack.includes(word.slice(2))));
}
