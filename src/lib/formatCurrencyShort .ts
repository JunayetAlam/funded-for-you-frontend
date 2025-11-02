export const formatCurrencyShort = (value: string | number): string => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "$0";

  const absNum = Math.abs(num);

  if (absNum >= 1_000_000_000) {
    return `$${(num / 1_000_000_000).toFixed(num % 1_000_000_000 === 0 ? 0 : 1)}b`;
  } else if (absNum >= 1_000_000) {
    return `$${(num / 1_000_000).toFixed(num % 1_000_000 === 0 ? 0 : 1)}m`;
  } else if (absNum >= 1_000) {
    return `$${(num / 1_000).toFixed(num % 1_000 === 0 ? 0 : 1)}k`;
  } else {
    return `$${num}`;
  }
};
