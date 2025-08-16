import { OptionTypeEnum } from 'modules/Shared/Models/Fund';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const useOptionType = () => {
  const { t } = useTranslation();
  return useMemo(() => {
    return [
      {
        value: OptionTypeEnum.all,
        label: t('all'),
      },
      {
        value: OptionTypeEnum.buy,
        label: t('buyOption'),
      },

      {
        value: OptionTypeEnum.sell,
        label: t('sellOption'),
      },
    ];
  }, []);
};
export default useOptionType;
