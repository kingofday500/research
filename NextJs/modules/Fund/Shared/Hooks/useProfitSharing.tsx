import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { ProfitSharingEntry, ProfitSharingResult } from '../Models';

const useProfitSharing = (
  id: string
): [boolean, null | ProfitSharingResult] => {
  const [_, loading, result] = useApi<ProfitSharingEntry, ProfitSharingResult>({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsProfitSharing}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data): ProfitSharingResult => ({
      fund:
        data?.fund
          .map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
            effectPercent: x[2],
            yearlyPercent: x[3],
          }))
          .sort(sortAsc('date')) ?? [],
      coGroup:
        data?.coGroup
          .map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[1],
            effectPercent: x[2],
            yearlyPercent: x[3],
          }))
          .sort(sortAsc('date')) ?? [],
    }),
  });
  return [loading, result as null | ProfitSharingResult];
};
export default useProfitSharing;
