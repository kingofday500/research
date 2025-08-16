import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { ApexDateValue } from 'modules/Shared/Models';

const useNavCancellationStatisticalDiff = (
  id: string
): [boolean, null | ApexDateValue[]] => {
  const [_, loading, result] = useApi<
    [number, number | null][],
    ApexDateValue[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsNavDistPercentTrend}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
          }))
          .sort(sortAsc('date')) ?? []
      );
    },
  });
  return [loading, result as null | ApexDateValue[]];
};
export default useNavCancellationStatisticalDiff;
