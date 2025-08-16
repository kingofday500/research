import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { TCombinationColumnLineChart } from 'modules/Shared/Models/Chart';

const useTradeValue = (): [boolean, null | TCombinationColumnLineChart] => {
  const [call, loading, result] = useApi<
    [number, number, number][],
    TCombinationColumnLineChart
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.marketArchiveAggregation}`,
    mapper: (data): any =>
      data
        ?.map((x) => ({
          date: convertFromUnixToDateTime(x[0]),
          totalValue: x[1],
          totalCount: x[2],
        }))
        .sort(sortAsc('date')) ?? [],
  });
  return [loading, result as null | TCombinationColumnLineChart];
};
export default useTradeValue;
