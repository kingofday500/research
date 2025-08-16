import context from 'modules/Fund/Compare/Context/CompareContext';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import { useContext } from 'react';

const useFindName = () => {
  const ctx = useContext(context);
  return (isin: string) => {
    const item = ctx?.fundsInfo?.find((item) => item.nationalCode === isin);
    return <ManageNameFund fundData={item} justShowFundSymbol />;
  };
};

export default useFindName;
