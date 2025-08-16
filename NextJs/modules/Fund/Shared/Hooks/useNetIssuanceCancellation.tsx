import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { TNetIssuanceCancellationChart } from 'modules/Shared/Models/Chart';

const useNetIssuanceCancellation = (
  id: string
): [boolean, null | TNetIssuanceCancellationChart[]] => {
  const [_, loading, result] = useApi<
    [number, number | null, number | null][],
    TNetIssuanceCancellationChart[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsNetCashFlowTrend}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
            aum: x[2],
          }))
          .sort(sortAsc('date')) ?? []
      );
    },
  });

  return [loading, result as null | TNetIssuanceCancellationChart[]];
};
export default useNetIssuanceCancellation;
