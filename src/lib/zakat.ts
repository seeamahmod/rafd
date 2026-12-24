export const NISAB_GRAMS = 85;
export const ZAKAT_RATE = 0.025;
/** Assumed 24-carat gold price per gram in AED. An editable starting value, not a live price. */
export const DEFAULT_GOLD_PRICE = 316;

export type ZakatInput = {
  /** Every zakatable amount in AED */
  assets: number[];
  /** Debts that are due now, in AED */
  debts?: number;
  goldPrice?: number;
};

export type ZakatResult = {
  gross: number;
  /** Zakatable wealth after debts, never below zero */
  net: number;
  nisab: number;
  reachesNisab: boolean;
  /** Zakat due, rounded to the fils */
  due: number;
};

export function calculateZakat({ assets, debts = 0, goldPrice = DEFAULT_GOLD_PRICE }: ZakatInput): ZakatResult {
  const gross = assets.reduce((sum, amount) => sum + amount, 0);
  const net = Math.max(0, gross - debts);
  const nisab = NISAB_GRAMS * goldPrice;
  const reachesNisab = nisab > 0 && net >= nisab;
  return { gross, net, nisab, reachesNisab, due: reachesNisab ? Math.round(net * ZAKAT_RATE * 100) / 100 : 0 };
}
