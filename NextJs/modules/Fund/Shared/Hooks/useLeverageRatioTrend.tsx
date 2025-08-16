import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { sortAsc } from 'helpers/utils/sort';
import useApi from 'modules/Shared/Hooks/useApi';

type DataType = {
  date: number;
  leverageRatioInStockWeight: number | null;
  leverageRatio: number | null;
};

const useLeverageRatioTrend = (id: String): [boolean, null | DataType[]] => {

  const [_, loading, result] = useApi<
    [number, number, number][],
    DataType[]
  >({
    initLoading: true,
    autoGetUrl: `${apiMaskAddresses.leverageRatioTrend}?nationalCode=${id}`,
    cachingLifeTimeInSeconds: 600,
    mapper: (data) => {
      return (
        data
          ?.map((x) => ({
            date: convertFromUnixToDateTime(x[0]),
            leverageRatio: x[1],
            leverageRatioInStockWeight: x[2],
          }))
          .sort(sortAsc('date')) ?? []
      );
    },
  });

  return [loading, result as null | DataType[]];
};
export default useLeverageRatioTrend;
