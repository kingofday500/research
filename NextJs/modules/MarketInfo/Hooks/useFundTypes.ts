import { FundTypeCodeEnum } from 'modules/Shared/Models/Fund';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { TMarketInfoFundItem } from '../models';

const useFundTypes = (data: TMarketInfoFundItem[]) => {
  const { t } = useTranslation();
  const types = useMemo(() => {
    const options = new Map<string, string>();
    data.forEach((item: TMarketInfoFundItem) => {
      if (item.isImportantType && !options.has(item.fundTypeCode)) {
        options.set(item.fundTypeCode, item.fundType);
      }
    });
    return [
      {
        value: FundTypeCodeEnum.hame,
        label: t('allFunds'),
      },
      ...Array.from(options).map((x) => ({
        value: x[0],
        label: x[1],
      })),
      {
        value: FundTypeCodeEnum.sayer,
        label: t('others'),
      },
    ];
  }, [data]);
  return types;
};
export default useFundTypes;
