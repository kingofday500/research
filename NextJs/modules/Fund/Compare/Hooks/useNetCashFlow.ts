import { apiMaskAddresses } from 'config/api/addresses';
import { convertFromUnixToDateTime } from 'helpers/utils/date';
import { convertArrayToQueryString } from 'helpers/utils/queryString';
import { sortAsc } from 'helpers/utils/sort';
import context from 'modules/Fund/Compare/Context/CompareContext';
import { CashFlowWithAUM } from 'modules/Fund/Shared/Models';
import useApi from 'modules/Shared/Hooks/useApi';
import { useRouter } from 'next/router';
import { useContext, useEffect } from 'react';
import { NetCashFlowResponse, NetCashFlowResult } from '../Models/index';

const useNetCashFlow = (): [boolean, NetCashFlowResult] => {
  const router = useRouter();
  const ctx = useContext(context);
  const [call, loading, result] = useApi<
    NetCashFlowResponse,
    NetCashFlowResult
  >({
    initLoading: true,
    mapper: (data) => {
      return data
        ? Object.keys(data).reduce((acc: NetCashFlowResult, nc) => {
            const manipulateData: CashFlowWithAUM[] = data[nc].data
              .map((x) => ({
                date: convertFromUnixToDateTime(x[0]),
                value: x[1],
                aum: x[2],
              }))
              .sort(sortAsc('date'));
            acc[nc] = {
              data: manipulateData,
              activityStartDate: data[nc].activityStartDate,
            };
            return acc;
          }, {})
        : {};
    },
  });
  useEffect(() => {
    if (!ctx?.fundsInfo.length) return;
    call.get(
      `${apiMaskAddresses.fundCompareCashFlow}?${convertArrayToQueryString(
        ctx?.fundsInfo,
        'nationalCode'
      )}`,
      { cachingLifeTimeInSeconds: 600 }
    );
  }, [router.query.nationalCode, ctx?.fundsInfo]);
  return [loading, result as NetCashFlowResult];
};
export default useNetCashFlow;
