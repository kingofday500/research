import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';

const useNetAssetValue = (
  id: string
): [boolean, null | { date: number; value: number | null }[]] => {

  const [_, loading, result] = useApi<
    [number, number][],
    { date: number; value: number | null }[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsNetAssetValue}?nationalCode=${id}`,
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

  return [loading, result as null | { date: number; value: number | null }[]];
};
export default useNetAssetValue;
