export const formatMoney = (n: number | string, symbol = "₱") =>
  `${symbol}${Number(n).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Local date as YYYY-MM-DD (toISOString would give the UTC date, which is wrong after midnight in Manila). */
export const todayLocal = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

export const cap = (s: string) =>
  s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ");
