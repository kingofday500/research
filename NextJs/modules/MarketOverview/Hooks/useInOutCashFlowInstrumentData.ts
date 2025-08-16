import { convertTimeToDate } from 'helpers/utils/date';
import { ctxStocks } from 'modules/MarketOverview/Context';
import { useContext, useMemo } from 'react';

const useInOutCashFlowInstrumentData = () => {
  const ctx = useContext(ctxStocks);
  const currentDate = new Date();

  const lineData = useMemo(() => {
    if (!ctx?.normalMarketCashFlow) return [];
    const cashFlow = [];
    const dataLength = ctx?.normalMarketCashFlow?.length ?? 0;
    for (var i = 0; i < dataLength; i += 1) {
      cashFlow.push([
        convertTimeToDate(ctx?.normalMarketCashFlow[i], currentDate),
        Number(ctx?.normalMarketCashFlow[i].split('|')[1]),
      ]);
    }
    return cashFlow;
  }, [ctx?.normalMarketCashFlow]);
  const ohlc = useMemo(() => {
    if (!ctx?.bourseIndexCandle) return [];

    const newOhlc = [];
    const dataLengthOhlc = ctx?.bourseIndexCandle?.length ?? 0;

    for (var i = 0; i < dataLengthOhlc; i += 1) {
      const date = ctx?.bourseIndexCandle[i].split('|')[0];
      const [h, m] = date.split(':');

      newOhlc.push([
        convertTimeToDate(ctx?.bourseIndexCandle[i], currentDate),
        Number(ctx?.bourseIndexCandle[i].split('|')[1]), // open
        Number(ctx?.bourseIndexCandle[i].split('|')[2]), // high
        Number(ctx?.bourseIndexCandle[i].split('|')[3]), // low
        Number(ctx?.bourseIndexCandle[i].split('|')[4]), // close
      ]);
    }

    return newOhlc;
  }, [ctx?.bourseIndexCandle]);
  return {
    lineData: lineData,
    candleData: ohlc,
  };
};

export default useInOutCashFlowInstrumentData;
