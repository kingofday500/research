import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import useApi from 'modules/Shared/Hooks/useApi';
import { IndexItem, Market, Range } from '../Models/IndexAreaSplineCharts';
import { StatusMarketEnum } from '../Models';

type TFinallyData = { marketTrend: StatusMarketEnum; historyData: IndexItem[] };
type TResultHook = {
  apiCall: (market: Market, range: Range) => void;
  loading: boolean;
  data: TFinallyData;
};
const useHistoricalIndex = (): TResultHook => {
  const [call, loading, data] = useApi<[[number, number | null]], TFinallyData>(
    {
      initLoading: true,
      mapper: (data) => {
        if (!data)
          return {
            historyData: [],
            marketTrend: StatusMarketEnum.bullMarket,
          };
        const lastValue = data?.[data?.length - 1]?.[1];
        const firstValue = data?.find((x) => x[1] !== null)?.[1];
        let lastValuePurIterate = data?.[0]?.[1];
        return {
          historyData: data.map((x) => {
            const valueChange = (x[1] ?? 0) - (lastValuePurIterate ?? 0);
            const percentageChange = lastValuePurIterate
              ? (valueChange / lastValuePurIterate) * 100
              : 0;
            lastValuePurIterate = x[1];
            return {
              date: convertFromUnixToDateTime(x[0]),
              value: x[1],
              valueChange,
              percentageChange,
            };
          }),
          marketTrend:
            (lastValue ?? 0) > (firstValue ?? 0)
              ? StatusMarketEnum.bullMarket
              : StatusMarketEnum.bearMarket,
        };
      },
    }
  );
  return {
    apiCall: (market, range) =>
      call.get(`${apiMaskAddresses.shakhes}?market=${market}&range=${range}`, {
        cachingLifeTimeInSeconds: 600,
      }),
    loading,
    data: data as TFinallyData,
  };
};
export default useHistoricalIndex;
