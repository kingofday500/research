import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { sortAsc } from 'helpers/utils/sort';
import context from 'modules/Fund/Compare/Context/CompareContext';
import useApi from 'modules/Shared/Hooks/useApi';
import { useRouter } from 'next/router';
import { useContext, useEffect } from 'react';
import {
  ComparePtofitSharingResult,
  ProfitSharingEntry,
} from '../Models/index';
const useProfitSharing = (): [boolean, null | ComparePtofitSharingResult] => {
  const router = useRouter();
  const ctx = useContext(context);
  const [call, loading, result] = useApi<
    ProfitSharingEntry,
    ComparePtofitSharingResult
  >({
    initLoading: true,
    mapper: (data): ComparePtofitSharingResult => {
      let activityStartDate: string | null = "";
      let lastTrendDate: string | null = "";

      const result = data
        ? Object.keys(data).reduce((acc, nc) => {
          const currentActivityStartDate = new Date(convertFromUnixToDateTime(data[nc].data?.[0]?.[0]));
          const currentLastTrendDate = new Date(convertFromUnixToDateTime(data[nc].data?.[data[nc].data.length - 1]?.[0]));
          console.log("firstss",currentLastTrendDate.toLocaleDateString("FA"))
          if (!activityStartDate || new Date(currentActivityStartDate!) < new Date(activityStartDate)) {
            activityStartDate = `${currentActivityStartDate}`;
          }
          if (!lastTrendDate || currentLastTrendDate > new Date(lastTrendDate)) {
            lastTrendDate = `${currentLastTrendDate}`;
          }

          return {
            ...acc,
            [nc]: {
              data:
                data[nc].data
                  ?.map((x) => ({
                    date: convertFromUnixToDateTime(x[0]),
                    value: x[1],
                    effectPercent: x[2],
                    yearlyPercent: x[3],
                  }))
                  .sort(sortAsc('date')) ?? [],
              activityStartDate: currentActivityStartDate,
            },
          };
        }, {})
        : {}

      return { result, lastTrendDate: new Date(lastTrendDate), activityStartDate: new Date(activityStartDate) };
    },
  });

  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    call.get(
      `${apiMaskAddresses.fundCompareProfitSharing}?${convertArrayToQueryString(ctx?.fundsInfo, 'nationalCode')}`,
      {
        cachingLifeTimeInSeconds: 600,
      }
    );
  }, [router.query.nationalCode, ctx?.fundsInfo]);
  return [loading, result as null | ComparePtofitSharingResult];
};
export default useProfitSharing;
