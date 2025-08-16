export function truncateDecimals(num: string | number | null, digits: number) {  if (typeof num === 'undefined' || num === null) return num;
  if (typeof num === 'undefined' || num === null) return num;
  let n = typeof num === 'string' ? parseFloat(num) : num;
  const factor = Math.pow(10, digits);
  return Math.floor(n * factor) / factor;
}