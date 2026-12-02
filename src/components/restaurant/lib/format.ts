/** 12500 → "₦12,500". Grouping is fixed (en-GB) so server and client render the same string. */
export function formatPrice(value: number, currency: string): string {
  return `${currency}${value.toLocaleString("en-GB")}`;
}
