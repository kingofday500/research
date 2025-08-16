import { apiMaskAddresses } from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import { SeriesOptionsType } from 'highcharts';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import ContextProvider from 'modules/Shared/Context/SymbolLiveDataContext';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { Dispatch, SetStateAction, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { IItemList, ISellBuyQueue } from '../models';

interface ITabItem {
  series: SeriesOptionsType[] | undefined;
  progress: {
    color: string;
    percent: number;
    text: React.JSX.Element;
  }[];
  sellTable: IItemList[] | undefined;
  buyTable: IItemList[] | undefined;
}
interface IResultHook {
  all: ITabItem;
  largeShares: ITabItem;
  mediumShares: ITabItem;
  smallShares: ITabItem;
}

const useControlQueueSellAndBuy = (): {
  refTargetElement: Dispatch<SetStateAction<Element | null>>;
  data: IResultHook | null;
  loading: boolean;
} => {
  const { t } = useTranslation();
  const { setIsins } = useContext(ContextProvider);
  const { ref, isIntersecting } = useIntersectionObserver({
    options: {
      // visibilityPercentage: 1,
      offset: '20px 0px 0px 0px',
    },
  });

  const currentDate = new Date();
  const [http, loading, res] = useApi<ISellBuyQueue, IResultHook>({
    onSuccess(res, data) {
      const instrumentIsinList: string[] = Object.values(res ?? []).flatMap(
        (arr: any) => {
          if (Array.isArray(arr)) {
            return arr.map((obj: any) => obj.instrumentIsin);
          }
        }
      );
      setIsins((prev) => [...(prev ?? []), ...instrumentIsinList]);
    },
    mapper: (data) => {
      const queueHistory = data?.queueHistory;
      const {
        largeBuy = 0,
        largeSell = 0,
        mediumBuy = 0,
        mediumSell = 0,
        smallBuy = 0,
        smallSell = 0,
      } = queueHistory?.lastState ?? {};
      return {
        all: {
          series: [
            {
              name: t('numberOfSellQueue'),
              color: 'var(--red)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0], currentDate),
                item[2] + item[4] + item[6],
              ]),
              type: 'spline',
            },
            {
              name: t('numberOfBuyQueue'),
              color: 'var(--green)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0], currentDate),
                +item[1] + +item[3] + +item[5],
              ]),
              type: 'spline',
            },
          ],
          progress: [
            {
              color: 'var(--red)',
              percent: calculatePercentage(
                largeSell + mediumSell + smallSell,
                largeBuy + mediumBuy + smallBuy
              ),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='red'
                  option={{
                    suffix: t('queueValueSell'),
                  }}
                  value={largeSell}
                />
              ),
            },
            {
              color: 'var(--green)',
              percent: calculatePercentage(
                largeBuy + mediumBuy + smallBuy,
                largeSell + mediumSell + smallSell
              ),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='green'
                  option={{
                    suffix: t('queueValueBuy'),
                  }}
                  value={largeBuy}

                />
              ),
            },
          ],
          buyTable: [
            ...data?.largeBuy!,
            ...data?.mediumBuy!,
            ...data?.smallBuy!,
          ]
            .sort((a, b) => b.volume - a.volume)
            .slice(0, 6),
          sellTable: [
            ...data?.largeSell!,
            ...data?.mediumSell!,
            ...data?.smallSell!,
          ]
            .sort((a, b) => b.volume - a.volume)
            .slice(0, 6),
        },
        largeShares: {
          series: [
            {
              name: t('numberOfSellQueue'),
              color: 'var(--red)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[2],
              ]),
              type: 'spline',
            },
            {
              name: t('numberOfBuyQueue'),
              color: 'var(--green)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[1],
              ]),
              type: 'spline',
            },
          ],
          progress: [
            {
              color: 'var(--red)',
              percent: calculatePercentage(largeSell, largeBuy),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='red'
                  option={{
                    suffix: t('queueValueSell'),
                  }}
                  value={largeSell}
                />
              ),
            },
            {
              color: 'var(--green)',
              percent: calculatePercentage(largeBuy, largeSell),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='green'
                  option={{
                    suffix: t('queueValueBuy'),
                  }}
                  value={largeBuy}

                />
              ),
            },
          ],
          buyTable: data?.largeBuy,
          sellTable: data?.largeSell,
        },
        mediumShares: {
          series: [
            {
              name: t('numberOfSellQueue'),
              color: 'var(--red)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[4],
              ]),
              type: 'spline',
            },
            {
              name: t('numberOfBuyQueue'),
              color: 'var(--green)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[3],
              ]),
              type: 'spline',
            },
          ],
          progress: [
            {
              color: 'var(--red)',
              percent: calculatePercentage(mediumSell, mediumBuy),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='red'
                  option={{
                    suffix: t('queueValueSell'),
                  }}
                  value={mediumSell}
                />
              ),
            },
            {
              color: 'var(--green)',
              percent: calculatePercentage(mediumBuy, mediumSell),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='green'
                  option={{
                    suffix: t('queueValueBuy'),
                  }}
                  value={mediumBuy}
                />
              ),
            },
          ],
          buyTable: data?.mediumBuy,
          sellTable: data?.mediumSell,
        },
        smallShares: {
          series: [
            {
              name: t('numberOfSellQueue'),
              color: 'var(--red)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[6],
              ]),
              type: 'spline',
            },
            {
              name: t('numberOfBuyQueue'),
              color: 'var(--green)',
              lineWidth: 3,
              data: queueHistory?.allInQueueCountsByScale.map((item) => [
                convertTimeToDate(item[0] as string, currentDate),
                item[5],
              ]),
              type: 'spline',
            },
          ],
          progress: [
            {
              color: 'var(--red)',
              percent: calculatePercentage(smallSell, smallBuy),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='red'
                  option={{
                    suffix: t('queueValueSell'),
                  }}
                  value={smallSell}
                />
              ),
            },
            {
              color: 'var(--green)',
              percent: calculatePercentage(smallBuy, smallSell),
              text: (
                <ManageNumber
                  type='bigNum'
                  className='green'
                  option={{
                    suffix: t('queueValueBuy'),
                  }}
                  value={smallBuy}

                />
              ),
            },
          ],
          buyTable: data?.smallBuy,
          sellTable: data?.smallSell,
        },
      };
    },
  });
  useEffect(() => {
    if (isIntersecting && !res) {
      http.get(apiMaskAddresses.marketSellBuyQueue);
    }
  }, [isIntersecting]);
  return {
    loading,
    refTargetElement: ref,
    data: res as IResultHook,
  };
};

export default useControlQueueSellAndBuy;
const calculatePercentage = (PrimaryValue: number, secondaryValue: number) => {
  if (PrimaryValue + secondaryValue === 0) {
    return 0;
  }
  return (PrimaryValue / (PrimaryValue + secondaryValue)) * 100;
};
