import { substractDate } from 'helpers/utils/date';
import { ChartRangeType } from 'modules/Shared/Models';
import { Dispatch, SetStateAction, createContext } from 'react';
const prevYear = substractDate({ offset: 1, type: 'year' });
const FiltersContext = createContext<{
  filter: {
    dates: [null | Date, null | Date];
    range: ChartRangeType | null;
  };
  setFilter: Dispatch<
    SetStateAction<{
      dates: [null | Date, null | Date];
      range: ChartRangeType | null;
    }>
  >;
}>({
  setFilter: () => {},
  filter: {
    dates: [prevYear, new Date()],
    range: ChartRangeType.OneYear,
  },
});
export default FiltersContext;
