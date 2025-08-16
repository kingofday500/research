import FiltersContext from 'modules/Fund/Compare/Context/FiltersContext';
import { Spinner } from 'react-kod';

import DateRange from 'modules/Shared/Components/DateRange';
import { ChartRangeType } from 'modules/Shared/Models';

import { useContext } from 'react';
const ChartWrapper = ({
  min,
  max,
  loading = false,
}: {
  loading?: boolean;
  ranges?: ChartRangeType[];
  min: Date | null;
  max: Date | null;
}) => {
  const { filter, setFilter } = useContext(FiltersContext);
  return (
    <>
      <DateRange
        min={min}
        max={max}
        // modalId="fullscreen_wrapper"
        values={filter.dates}
        onChange={(newValues) =>
          setFilter({
            range: null,
            dates: newValues,
          })
        }
      />
      {loading && <Spinner />}
    </>
  );
};
export default ChartWrapper;
