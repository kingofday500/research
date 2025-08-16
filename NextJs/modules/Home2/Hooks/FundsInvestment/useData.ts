import addreses from 'config/api/addresses';
import { convertTimeToDate } from 'helpers/utils/date';
import useApi from 'modules/Shared/Hooks/useApi';
import useIntersectionObserver from 'modules/Shared/Hooks/useIntersectionObserver';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FundsTypeEnum,
  TFormattedFundsInvestment,
  TFundsInvestment,
} from '../../Models';
export const useFundsInvestment = (autoCall?: boolean) => {
  const [hovered, setHover] = useState(false);
  const { t } = useTranslation();
  const [http, loading, data] = useApi<
    TFundsInvestment,
    TFormattedFundsInvestment
  >({
    initLoading: true,
    autoGetUrl: autoCall ? addreses.landingFundsInvestment : undefined,
    //cachingLifeTimeInSeconds: 60,
    mapper: (res) => {
      const aggMapper = (x: string) => {
        const currentData = new Date();
        const [time, value] = x.split('|');
        const date = convertTimeToDate(time, currentData);
        return { date, value: parseFloat(value) };
      };
      return {
        ...res,
        aggregationTrades: Object.keys(res?.aggregationTrades ?? {}).map(
          (key) => {
            let title = '';
            switch (key) {
              case FundsTypeEnum.stockType:
                title = t('stockType');
                break;
              case FundsTypeEnum.fixedIncome:
                title = t('fixedIncome');
                break;
              case FundsTypeEnum.commodity:
                title = t('commodity');
                break;
            }
            const data = res?.aggregationTrades
              ? (res.aggregationTrades[
                  key as keyof typeof res.aggregationTrades
                ]?.map(aggMapper) ?? [])
              : [];
            return {
              key,
              title,
              data,
            };
          }
        ),
      };
    },
  });
  const { ref } = useIntersectionObserver({
    options: {
      offset: '20px 0px 0px 0px',
    },
    callback: (entry, _, prev) => {
      if (!autoCall && entry.isIntersecting && !prev)
        http.get(addreses.landingFundsInvestment);
    },
  });
  return {
    ref,
    data: data as TFormattedFundsInvestment | null,
    loading,
    hovered,
    setHover,
  };
};
