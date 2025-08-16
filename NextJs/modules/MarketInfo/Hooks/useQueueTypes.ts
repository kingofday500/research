import { EQueueTypeEnum } from 'modules/Shared/Models/Fund';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const useQueueTypes = () => {
  const { t } = useTranslation();
  return useMemo(() => {
    return [
      {
        value: EQueueTypeEnum.all,
        label: t('all'),
      },
      {
        value: EQueueTypeEnum.buy,
        label: t('buyQueue'),
      },

      {
        value: EQueueTypeEnum.sell,
        label: t('sellQueue'),
      },
    ];
  }, []);
};
export default useQueueTypes;
