export function formatINR(amount: number): string {
  if (amount === 0) return "Free";
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toFixed(lakhs % 1 === 0 ? 0 : 2)} L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatLpa(value: number): string {
  return `₹${value.toFixed(1)} LPA`;
}
