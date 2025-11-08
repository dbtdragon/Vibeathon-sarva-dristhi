export const USD_TO_INR = 83;

export function formatINR(usdAmount: number | string): string {
  const amount = typeof usdAmount === 'string' ? parseFloat(usdAmount) : usdAmount;
  const inrAmount = amount * USD_TO_INR;
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inrAmount);
}

export function convertToINR(usdAmount: number | string): number {
  const amount = typeof usdAmount === 'string' ? parseFloat(usdAmount) : usdAmount;
  return amount * USD_TO_INR;
}
