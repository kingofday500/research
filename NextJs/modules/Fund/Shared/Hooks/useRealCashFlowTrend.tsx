import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { TAggregateOrDailyColumnChart } from 'modules/Shared/Models/Chart';

const useRealCashFlowTrend = (
  id: string
): [boolean, null | TAggregateOrDailyColumnChart[]] => {
  const [_, loading, result] = useApi<
    [number, number | null, number | null][],
    TAggregateOrDailyColumnChart[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsIndividualCapital}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            buy: x[1],
            sell: x[2],
          }))
          .sort(sortAsc('date')) ?? []
      );
    },
  });

  return [loading, result as null | TAggregateOrDailyColumnChart[]];
};
export default useRealCashFlowTrend;
