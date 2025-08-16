import addreses from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import { TDataItem } from 'modules/Shared/Components/Charts/ColoredAreaSplineChart';
import useApi from 'modules/Shared/Hooks/useApi';
import useIsMobile from 'modules/Shared/Hooks/useIsMobile';
import { StatusMarketEnum } from 'modules/Shared/Models';
type TBourseFormattedResponse = {
  marketTrend: StatusMarketEnum;
  data: TDataItem[];
};
export const useBourseIndex = () => {
  const isMobile = useIsMobile();
  const [_, loading, data] = useApi<string[], TBourseFormattedResponse>({
    autoGetUrl: addreses.landingBourseIndex2,
    mapper: (res) => {
      const mappedData =
        res?.map((x) => {
          const currentData = new Date();
          const [time, value] = x.split('|');
          const date = convertTimeToDate(time, currentData);
          return { date, value: parseFloat(value) };
        }) ?? [];
      let diff: number=0;
      if (mappedData.length > 0) {
        diff = mappedData[mappedData.length - 1].value - mappedData[0].value;
      }
      return {
        marketTrend:
          diff <= 0 ? StatusMarketEnum.bearMarket : StatusMarketEnum.bullMarket,
        data: mappedData,
      };
    },
  });
  return { isMobile, loading, data: data as (TBourseFormattedResponse | null) };
};
