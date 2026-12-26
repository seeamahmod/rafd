export type FinanceInput = {
  price: number;
  /** Down payment as a share of the price, in percent */
  downPercent: number;
  years: number;
  /** Yearly profit or rental rate, in percent */
  rate: number;
};

/** Murabaha: the bank resells the home at cost plus a profit agreed once, so every instalment is equal. */
export function murabaha({ price, downPercent, years, rate }: FinanceInput) {
  const down = (price * downPercent) / 100;
  const financed = price - down;
  const profit = financed * (rate / 100) * years;
  const salePrice = financed + profit;
  return { down, financed, profit, salePrice, instalment: salePrice / (years * 12) };
}

/** Ijara ending in ownership: rent falls month by month as the customer buys the bank's share. */
export function ijara({ price, downPercent, years, rate }: FinanceInput) {
  const down = (price * downPercent) / 100;
  const financed = price - down;
  const months = years * 12;
  const share = financed / months;
  const rent = (monthIndex: number) => ((financed - share * monthIndex) * (rate / 100)) / 12;
  // Rents form an arithmetic series from the first month to the last.
  const totalRent = ((rent(0) + rent(months - 1)) * months) / 2;
  return { down, financed, share, first: share + rent(0), last: share + rent(months - 1), totalRent, total: financed + totalRent };
}

/** Mudaraba: the customer's part of the profit actually made in one month. */
export function mudarabaShare({ balance, poolReturn, customerShare }: { balance: number; poolReturn: number; customerShare: number }) {
  const poolProfit = (balance * (poolReturn / 100)) / 12;
  const customer = (poolProfit * customerShare) / 100;
  return { poolProfit, customer, bank: poolProfit - customer };
}

/** Study fees from the first year to the last, and the monthly saving that covers them by the first day. */
export function educationPlan({ age, startAge, yearlyFee, years, saved }: { age: number; startAge: number; yearlyFee: number; years: number; saved: number }) {
  const months = Math.max(1, (startAge - age) * 12);
  const total = yearlyFee * years;
  return { months, total, missing: Math.max(0, total - saved), monthly: monthlySaving(total, saved, months) };
}

/** What a family would need if one income stopped: living costs and debts, minus what is already put aside. */
export function takafulNeed({ monthlyCosts, years, debts, savings }: { monthlyCosts: number; years: number; debts: number; savings: number }) {
  const living = monthlyCosts * 12 * years;
  return { living, need: Math.max(0, living + debts - savings) };
}

/** Monthly saving needed to reach a goal, rounded up to a whole dirham. */
export const monthlySaving = (target: number, saved: number, months: number) => Math.ceil(Math.max(0, target - saved) / Math.max(1, months));
