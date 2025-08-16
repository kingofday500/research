import addreses from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import useApi from 'modules/Shared/Hooks/useApi';
import { TCombinationColumnLineChart } from 'modules/Shared/Models/Chart';

const useTradeValueOption = (instrumentIsin: string): [boolean, null | TCombinationColumnLineChart] => {
  const [_, loading, result] = useApi<
    [number, number, number][],
    TCombinationColumnLineChart
  >({
    initLoading: true,
    autoGetUrl: `${addreses.optionDetailsTradeValue}?isin=${instrumentIsin as string}`,
    mapper: (data): any =>
      data
        ?.map((x) => ({
          date: convertFromUnixToDateTime(x[0]),
          totalValue: x[1],
          totalCount: x[2],
        }))??[]
  });
  return [loading, result as null | TCombinationColumnLineChart];
};
export default useTradeValueOption;
