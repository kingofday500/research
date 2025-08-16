import context from 'modules/Fund/Compare/Context/CompareContext';
import { useContext } from 'react';

const useFindColor = () => {
  const ctx = useContext(context);
  return (isin: string) => {
    const record = ctx?.fundsInfo?.find((item) => item.nationalCode === isin);
    return record?.color;
  };
};

export default useFindColor;
