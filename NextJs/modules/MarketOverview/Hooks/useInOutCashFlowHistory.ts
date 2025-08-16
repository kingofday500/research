import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime, substractDate } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { ChartFilterProps, ChartRangeType } from 'modules/Shared/Models';
import { TAggregateOrDailyColumnChart } from 'modules/Shared/Models/Chart';
import { useState } from 'react';

const useInOutCashFlowHistory = () => {
  const prevYear = substractDate({ offset: 1, type: 'year' });
  const [data, setData] = useState<TAggregateOrDailyColumnChart[]>([]);
  const [filter, setFilter] = useState<ChartFilterProps>({
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  });
  const [_, loading] = useApi<[number, number | null, number | null][]>({
    initLoading: true,
    autoGetUrl: apiMaskAddresses.marketArchiveIndividualCapital,
    cachingLifeTimeInSeconds: 600,
    onSuccess: (res) => {
      const sortedData =
        res
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            buy: x[1],
            sell: x[2],
          }))
          .sort(sortAsc('date')) ?? [];
      if (!sortedData.length) {
        setData(sortedData);
        return;
      }
      const startDate = sortedData[0].date;
      const aYearFromLastDate = substractDate({
        type: 'year',
        offset: 1,
        startDate: sortedData.length
          ? new Date(sortedData[sortedData.length - 1].date)
          : null,
      });
      if (aYearFromLastDate && aYearFromLastDate.getTime() < startDate) {
        setFilter({
          dates: [
            new Date(startDate),
            sortedData.length
              ? new Date(sortedData[sortedData.length - 1].date)
              : new Date(),
          ],
          range: ChartRangeType.All,
        });
      } else {
        setFilter({
          dates: [
            aYearFromLastDate,
            sortedData.length
              ? new Date(sortedData[sortedData.length - 1].date)
              : new Date(),
          ],
          range: ChartRangeType.OneYear,
        });
      }
      setData(sortedData);
    },
  });

  return {
    loading,
    data,
    filter,
    setFilter,
  };
};
export default useInOutCashFlowHistory;
