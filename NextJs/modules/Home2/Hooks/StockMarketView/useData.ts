import addreses from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import { TColumnChartData } from 'modules/MarketOverview/models';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useState } from 'react';
import { TFormattedStockMarketView, TStockMarketView } from '../../Models';

export const useStockMarketView = () => {
  const [hovered, setHover] = useState(false);
  const [http, loading, data] = useApi<
    TStockMarketView,
    TFormattedStockMarketView
  >({
    initLoading: true,
    //cachingLifeTimeInSeconds: 60,
    mapper: (res) => {
      const currentData = new Date();
      return {
        netInOutCashFlow:
          res?.normalMarketCashFlow?.map((x) => {
            const currentData = new Date();
            const [time, value] = x.split('|');
            const date = convertTimeToDate(time, currentData);
            return { date, value: parseFloat(value) };
          }) ?? [],
        mostNetInOutCashFlow:
          res?.stockCashFlow?.map(
            (x) =>
              ({
                pageUrl: x.pageUrl,
                symbol: x.symbol,
                value: x.value,
                instrumentIsin: x.instrumentIsin,
              }) as TColumnChartData
          ) ?? [],
        numberOfBuySellQueue: {
          lastBuy: res?.sellBuyQueueHistory?.[res?.sellBuyQueueHistory.length-1]?.[1]?? undefined,
          lastSell: res?.sellBuyQueueHistory?.[res?.sellBuyQueueHistory.length-1]?.[2]?? undefined,
          data: res?.sellBuyQueueHistory?.map((x) => ({
            date: convertTimeToDate(x[0], currentData),
            buy: x[1],
            sell: x[2],
          })),
        },
        suspicious: res?.suspicious,
      };
    },
  });
  const { ref } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
    callback: (entry, _, prev) => {
      if (entry.isIntersecting && !prev)
        http.get(addreses.landingStockMarketView2);
    },
  });
  return {
    ref,
    data: data as TFormattedStockMarketView | null,
    loading,
    hovered,
    setHover,
  };
};
