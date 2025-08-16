import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';
type ResultData = {
  date: number;
  value: number | null;
  valueMutual: number | null;
  valueEtf: number | null;
}[];

const useNetAssetValueLeverage = (id: string): [boolean, null | ResultData] => {
  const [_, loading, result] = useApi<
    [number, number, number, number][],
    ResultData
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.fundDetailsNetAssetValueLeverage}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,

    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            value: x[2] + x[1],
            valueMutual: x[1],
            valueEtf: x[2],
          }))
          .sort(sortAsc('date')) ?? []
      );
    },
  });
  return [loading, result as null | ResultData];
};
export default useNetAssetValueLeverage;
