// hooks/useOptionDueDateLogic.ts
import addresses from 'config/api/addresses';
import { convertDateToFaFullText } from 'helpers/utils/date';
import { convertToRealId } from 'helpers/utils/queryString';
import useApi from 'modules/Shared/Hooks/useApi';
import Context from 'modules/Stock/Details/Context';
import StockBaseInfoResponse from 'modules/Stock/Details/Models';
import { IOptionDueDateDetails } from 'modules/Stock/Details/Models/OptionDueDate';
import { useContext, useEffect, useState } from 'react';
import { ITabItem } from 'react-kod';

export function useOptionDueDate(data: StockBaseInfoResponse) {
  const { optionEndDates } = useContext(Context) ?? {};

  const tabList = optionEndDates!.map((date, index) => ({
    key: index.toString(),
    text: convertDateToFaFullText(date.toString()),
    enDate: date,
  }));

  const [activeTabKey, setActiveTabKey] = useState(tabList[0].key);
  const [activeDate, setActiveDate] = useState(tabList[0].enDate);

  const [mutate, loading, optionData] = useApi<IOptionDueDateDetails[]>({});
  useEffect(() => {
    mutate.get(
      `${addresses.stockDetailsOptionDueDate}?isin=${convertToRealId(data.instrumentIsin)}&endDate=${activeDate}`
    );
  }, [activeDate]);

  function handleChangeTab(tab?: ITabItem) {
    setActiveTabKey(tab?.key ?? '');
    setActiveDate(tab?.enDate ?? '');
  }

  return {
    loading,
    optionData,
    tabList,
    activeTabKey,
    handleChangeTab,
  };
}
