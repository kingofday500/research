const isNan = (value?: number | null | string) => {
  return value === null || value === '' || Number.isNaN(Number(value));
};
export default isNan;
