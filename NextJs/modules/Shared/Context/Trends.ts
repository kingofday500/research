import { substractDate } from 'helpers/utils/date';
import { Dispatch, SetStateAction, createContext } from 'react';
import { ChartRangeType } from '../Models';
import { ITabInfo, TrendFilterProps } from '../Models/Trends';
const prevYear = substractDate({ offset: 1, type: 'year' });
const TrendsContext = createContext<{
  filter: TrendFilterProps;
  setFilter: Dispatch<SetStateAction<TrendFilterProps>>;
  lastDate: number;
  setTabInfo: (key: string, info: ITabInfo) => void;
}>({
  setFilter: () => {},
  filter: {
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
    updating: false,
    updateCharts: false,
  },
  lastDate: 0,
  setTabInfo: () => {},
});
export default TrendsContext;
