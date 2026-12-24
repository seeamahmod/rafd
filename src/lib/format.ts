/** Western digits with thousands separators, as used across the design. */
export const formatNumber = (value: number, decimals = 0) =>
  value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Shows fils only when there are any: 3,000 or 671.13 */
export const formatMoney = (value: number) => formatNumber(value, Math.abs(value - Math.round(value)) < 0.005 ? 0 : 2);

/** Turns Arabic-Indic and Persian digits into Western ones. */
export const toWesternDigits = (text: string) =>
  text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

/** Reads a typed amount such as "96,000", "٩٦٠٠٠" or "315.5". Empty text is 0. */
export const parseAmount = (text: string) => {
  const clean = toWesternDigits(text).replace(/٫/g, ".").replace(/[^\d.]/g, "");
  const value = parseFloat(clean);
  return Number.isFinite(value) ? Math.min(value, 999_999_999) : 0;
};
