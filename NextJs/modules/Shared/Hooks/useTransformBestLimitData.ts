import { WebSocketEvents } from 'modules/Shared/Models/WebSocket';
import { useContext, useEffect, useMemo, useState } from 'react';
import SymbolLiveDataContext from '../Context/SymbolLiveDataContext';
import { FiveQuotesType, TBestLimitItem } from '../Models';

const useTransformBestLimitsData = (
  instrumentIsin: string,
  bestLimits: TBestLimitItem[],
  highPriceThreshold?: number,
  lowPriceThreshold?: number
): { buyData: FiveQuotesType; sellData: FiveQuotesType } => {
  const [value, updater] = useState<TBestLimitItem[]>(bestLimits);
  const ctx = useContext(SymbolLiveDataContext);
  useEffect(() => {
    updater(bestLimits);
    ctx.sub({
      event: WebSocketEvents.stockBestLimit,
      id: instrumentIsin as string,
      prop: 'bestLimits',
      updater: updater,
    });
    return () => {
      ctx.unsub({
        event: WebSocketEvents.stockBestLimit,
        id: instrumentIsin as string,
        prop: 'bestLimits',
      });
    };
  }, [instrumentIsin]);
  return useMemo(() => {
    const supplyAndDemandMax = value
      ? Math.max(
          ...value?.map((item) => item?.buyQuantity),
          ...value?.map((item) => item?.sellQuantity)
        )
      : 0;

    const transformBuyData = (inputData: TBestLimitItem[]) => {
      return inputData?.map((item) => {
        const shouldDisable =
          typeof lowPriceThreshold === 'number' &&
          typeof highPriceThreshold === 'number'
            ? !(
                item?.buyPrice >= lowPriceThreshold &&
                item?.buyPrice <= highPriceThreshold
              )
            : false;

        return {
          quantity: item?.buyQuantity,
          count: item?.buyNumber,
          price: item?.buyPrice,
          rowPlace: item?.rowPlace,
          percentage: (item?.buyQuantity / Number(supplyAndDemandMax)) * 100,
          buyQuantityMode: true,
          disable: shouldDisable,
        };
      });
    };

    const transformSellData = (inputData: TBestLimitItem[]) => {
      return inputData?.map((item) => {
        const shouldDisable =
          typeof lowPriceThreshold === 'number' &&
          typeof highPriceThreshold === 'number'
            ? !(
                item?.buyPrice >= lowPriceThreshold &&
                item?.buyPrice <= highPriceThreshold
              )
            : false;

        return {
          quantity: item?.sellQuantity,
          count: item?.sellNumber,
          price: item.sellPrice,
          rowPlace: item?.rowPlace,
          percentage: (item?.sellQuantity / Number(supplyAndDemandMax)) * 100,
          buyQuantityMode: false,
          disable: shouldDisable,
        };
      });
    };

    return {
      buyData: sortDataByPrice(transformBuyData(value ?? [])),
      sellData: sortDataByPrice(transformSellData(value ?? [])),
    };
  }, [value]);
};

export default useTransformBestLimitsData;
function sortDataByPrice(data: any) {
  if (!data) return [];
  const sortedData = [];
  let minPriceIndex;

  for (let i = 0; i < data.length; i++) {
    minPriceIndex = i;

    for (let j = i + 1; j < data.length; j++) {
      if (data[j].price < data[minPriceIndex].price) {
        minPriceIndex = j;
      }
    }

    const temp = data[i];
    data[i] = data[minPriceIndex];
    data[minPriceIndex] = temp;

    sortedData.push(data[i]);
  }
  return sortedData;
}
