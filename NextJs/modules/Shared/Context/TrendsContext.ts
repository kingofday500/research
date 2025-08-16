import { substractDate } from 'helpers/utils/date';
import { ChartRangeType } from 'modules/Shared/Models';
import { Dispatch, SetStateAction, createContext } from 'react';
import { TrendFilterProps } from '../../Fund/Shared/Models';
const prevYear = substractDate({ offset: 1, type: 'year' });
const TrendsContext = createContext<{
  filter: TrendFilterProps;
  setFilter: Dispatch<SetStateAction<TrendFilterProps>>;
  activityStartDate: string;
  lastTrendDate: string;
}>({
  setFilter: () => {},
  filter: {
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  },
  activityStartDate: '',
  lastTrendDate: '',
});
export default TrendsContext;
