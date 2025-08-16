import context from 'modules/Fund/Compare/Context/CompareContext';
import ManageNameFund from 'modules/Shared/Components/ManageNameFund';
import { useContext } from 'react';
import { ActivityStartFundItem } from '../Models/ActivityStartFund';
import { CompareWithTimeline } from '../Models/index';

const useFormatForActivityDate = () => {
  const ctx = useContext(context);
  return (res: CompareWithTimeline) => {
    return ctx?.fundsInfo.reduce((acc: ActivityStartFundItem[], item, idx) => {
      if (res && res[item.nationalCode]) {
        const fundData = res[item.nationalCode];
        acc.push({
          name: <ManageNameFund fundData={item} justShowFundSymbol />,
          date: fundData.activityStartDate ?? '',
          color: item.color,
        });
      }
      return acc;
    }, []);
  };
};

export default useFormatForActivityDate;
