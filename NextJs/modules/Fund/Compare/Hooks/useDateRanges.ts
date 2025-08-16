import { substractDate } from 'helpers/utils/date';
import { ChartRangeType } from 'modules/Shared/Models';
import { useContext, useMemo } from 'react';
import FiltersContext from '../Context/FiltersContext';
import { DateState } from '../Models/ActivityStartFund';

const useDateRanges = (dateState: DateState) => {
  const { setFilter } = useContext(FiltersContext);

  const newRanges = useMemo(() => {
    const startDate = dateState.date[0];
    const endDate = dateState.date[1] ?? new Date();

    return [
      ChartRangeType.OneMonth,
      ChartRangeType.ThreeMonths,
      ChartRangeType.SixMonths,
      ChartRangeType.OneYear,
      ChartRangeType.All,
    ].map((range, index) => {
      let offsetValue: number;
      let offsetType: 'month' | 'year';

      switch (range) {
        case ChartRangeType.OneMonth:
          return { key: range, disabled: false, index };

        case ChartRangeType.ThreeMonths:
          offsetValue = 3;
          offsetType = 'month';
          break;

        case ChartRangeType.SixMonths:
          offsetValue = 6;
          offsetType = 'month';
          break;

        case ChartRangeType.OneYear:
          offsetValue = 1;
          offsetType = 'year';
          break;

        case ChartRangeType.All:
        default:
          const fullRangeStart = dateState.dateRange?.[0]?.getTime() ?? 0;
          return {
            key: range,
            disabled: (startDate?.getTime() ?? 0) > fullRangeStart,
            index,
          };
      }

      const comparisonDate = substractDate({
        offset: offsetValue,
        type: offsetType,
        startDate: endDate,
      });

      return {
        key: range,
        disabled: (startDate?.getTime() ?? 0) > comparisonDate.getTime(),
        index,
      };
    });
  }, [dateState.date[0], dateState.date[1], dateState.dateRange]);

  const handleChangeRange = (newRange: ChartRangeType) => {
    const endDate = dateState.date[1] ?? new Date();

    let startDate;
    switch (newRange) {
      case ChartRangeType.OneMonth:
        startDate = substractDate({ offset: 1, type: 'month', startDate: endDate });
        break;

      case ChartRangeType.ThreeMonths:
        startDate = substractDate({ offset: 3, type: 'month', startDate: endDate });
        break;

      case ChartRangeType.SixMonths:
        startDate = substractDate({ offset: 6, type: 'month', startDate: endDate });
        break;

      case ChartRangeType.OneYear:
        startDate = substractDate({ offset: 1, type: 'year', startDate: endDate });
        break;

      case ChartRangeType.All:
      default:
        setFilter({
          dates: [dateState.dateRange[0], dateState.dateRange[1]],
          range: newRange,
        });
        return;
    }

    setFilter({
      dates: [startDate, endDate],
      range: newRange,
    });
  };

  return { handleChangeRange, newRanges };
};

export default useDateRanges;
