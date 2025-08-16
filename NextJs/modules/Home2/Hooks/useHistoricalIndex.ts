import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import { TIndexItem, TMarket, TRange } from '../Models';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
const useHistoricalIndex = (): [
  (market: TMarket, range: Range) => void,
  boolean,
  TIndexItem[],
] => {
  const [call, loading, data] = useApi<[[number, number | null]], TIndexItem[]>({
    initLoading: true,
    mapper: (data) => {
      if (!data) return [];
      let lastValuePurIterate = data?.[0]?.[1];
      return data.map((x) => {
        let valueChange = (x[1] ?? 0) - (lastValuePurIterate ?? 0);
        let percentageChange = lastValuePurIterate ? (valueChange / lastValuePurIterate) * 100 : 0;
        lastValuePurIterate = x[1];
        return {
          date: convertFromUnixToDateTime(x[0]),
          value: x[1],
          valueChange,
          percentageChange,
        };
      });
    },
  });
  return [
    (market, range) =>
      call.get(`${apiMaskAddresses.shakhes}?market=${market}&range=${range}`, {
        cachingLifeTimeInSeconds: 600,
      }),
    loading,
    data as TIndexItem[],
  ];
};
export default useHistoricalIndex;
