const nullValueChecker = (
  value: any,
  onSuccess?: (value: any, ...rest: any) => string,
  params?: any[]
): string => {
  if (value === null || typeof value === 'undefined') return '-';
  if (onSuccess)
    return onSuccess.apply(null, params ? [value, ...params] : [value]);
  else return value;
};
export default nullValueChecker;
