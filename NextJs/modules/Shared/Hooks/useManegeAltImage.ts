import { useTranslation } from 'react-i18next';
type FundFunction = (mainName: string, secondaryName: string) => string;

type AltImageFunction<T extends 'fund' | 'stock' | 'industry'> =
  T extends 'fund' ? FundFunction : (mainName: string) => string;

const useManegeAltImage = <T extends 'fund' | 'stock' | 'industry'>(
  type: T
): AltImageFunction<T> => {
  const { t } = useTranslation();
  switch (type) {
    case 'fund':
      return (mainName: string, secondaryName?: string) => {
        return mainName || secondaryName
          ? `${t('fundImage')} ${mainName ?? secondaryName}`
          : t('fundImage');
      };
    default:
      return (mainName: string) => {
        return mainName ? `${t('symbolImage')} ${mainName}` : t('symbolImage');
      };
  }
};

export default useManegeAltImage;
