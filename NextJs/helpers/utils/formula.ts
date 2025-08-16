export const percentFormula = (
  firstValue: number | null | undefined,
  value: number | null
) => {
  if (
    typeof firstValue === 'undefined' ||
    firstValue === null ||
    value === null
  )
    return value;
  return (value / firstValue - 1) * 100;
};

export const zeroFormula = (
  minValue: number | null | undefined,
  value: number | null
) => {
  if (typeof minValue === 'undefined' || minValue === null || value === null)
    return value;
  return value - minValue;
};
