import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface IResult {
  [key: string]: string;
}
const useGetEnumText = (enumObj: IResult): ((key: string) => string) => {
  const { t } = useTranslation();
  const items = useMemo(
    () =>
      Object.keys(enumObj).reduce(
        (acc: IResult, k) => ({
          ...acc,
          [enumObj[k]]: t(k),
        }),
        {}
      ),
    [enumObj]
  );
  return (key: string): string => {
    return items[key];
  };
};
export default useGetEnumText;
