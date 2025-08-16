import { apiMaskAddresses } from 'config/api/addresses';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { ISymbolPositiveNegatineCounts } from '../models';
import { useEffect } from 'react';
import { SeriesOptionsType } from 'highcharts/highstock';

export interface INegativePositiveSymbolResultHook {
  series: SeriesOptionsType[];
  lastItem: (string | number)[] | null;
  lastItemSum: number;
}

const useNegativePositiveSymbol = (apiUrl: string ) => {
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
  });

  const [http, loading, response] = useApi<
    ISymbolPositiveNegatineCounts,
    INegativePositiveSymbolResultHook
  >({
    mapper: (data) => {
      const lastItem = data?.data?.length
        ? data.data[data.data.length - 1].slice(1)
        : null;

      const lastItemSum = lastItem
        ? lastItem.reduce((sum: number, value) => sum + (value as number), 0)
        : 1;

      const createSeriesItem = (
        index: number,
        key: string
      ): SeriesOptionsType => ({
        name: data?.legend[index]?.title || '',
        id: data?.legend[index]?.title,
        custom: {
          key,
          mobileName: data?.legend[index]?.title || '',
          color: data?.legend[index]?.color || '',
          legendRange: [data?.legend[index]?.from, data?.legend[index]?.to],
        },
        color: data?.legend[index]?.color || '',
        lineWidth: 3,
        data:
          data?.data?.map((item) => {
            const [time, period] = item[0].split(' ');
            let [hours, minutes, seconds] = time.split(':').map(Number);

            if (period === 'PM' && hours !== 12) hours += 12;
            if (period === 'AM' && hours === 12) hours = 0;

            const date = new Date();
            date.setHours(hours, minutes, seconds, 0);
            return [date.getTime(), item[index + 1]];
          }) || [],
        type: 'spline',
      });

      const series: SeriesOptionsType[] = [
        createSeriesItem(0, 'lessThanFourPercent'),
        createSeriesItem(1, 'betweenMinusOneAndMinusFour'),
        createSeriesItem(2, 'betweenOneAndMinusOne'),
        createSeriesItem(3, 'betweenOneAndFour'),
        createSeriesItem(4, 'moreThanFour'),
      ];

      return { series, lastItem, lastItemSum };
    },
  });

  useEffect(() => {
    if (isIntersecting && !response) {
      http.get(apiUrl);
    }
  }, [isIntersecting]);

  return {
    loading,
    refTargetElement: ref,
    data: response as INegativePositiveSymbolResultHook,
  };
};

export default useNegativePositiveSymbol;
