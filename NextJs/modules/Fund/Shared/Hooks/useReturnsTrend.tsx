import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
import { FundReturnsEntry, ReturnsTrendResult } from '../Models';

const useReturnsTrend = ({
  isSahami,
  id,
  isETF,
}: {
  isSahami: boolean;
  isETF?: boolean;
  id: string;
}): [boolean, null | ReturnsTrendResult[]] => {
  const [_, loading, result] = useApi<
    FundReturnsEntry[],
    ReturnsTrendResult[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsReturnsTrend}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      if (!isETF) {
        return (
          data
            ?.map((x) => ({
              date: convertFromUnixToDateTime(x[0]),
              fund: x[1],
              totalIndex: isSahami ? x[2] : null,
              symbol: null,
            }))
            .sort(sortAsc('date')) ?? []
        );
      } else {
        return (
          data
            ?.map((x) => ({
              date: convertFromUnixToDateTime(x[0]),
              fund: x[1],
              totalIndex: isSahami ? x[2] : null,
              symbol: isSahami ? (x[3] ?? null) : x[2],
            }))
            .sort(sortAsc('date')) ?? []
        );
      }
    },
  });

  return [loading, result as null | ReturnsTrendResult[]];
};
export default useReturnsTrend;
