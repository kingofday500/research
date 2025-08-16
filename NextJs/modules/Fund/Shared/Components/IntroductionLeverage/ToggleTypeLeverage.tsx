import { convertToPageUrl } from 'helpers/utils/string';
import styles from 'public/styles/app/fund/shared/leverageAndParentTrend.module.scss';
import { useTranslation } from 'react-i18next';

const ToggleTypeLeverage = ({
  isEtf,
  siblingPageUrl,
}: {
  siblingPageUrl: string;
  isEtf: boolean | undefined;
}) => {
  const { t } = useTranslation();

  const navigateToFundLeverage = (typeClick: string) => {
    if (isEtf) {
      if (typeClick === 'etf') {
        null;
      } else {
         window.location.assign(convertToPageUrl(siblingPageUrl));
      }
    } else if (typeClick === 'etf') {
       window.location.assign(convertToPageUrl(siblingPageUrl));
    } else {
      null;
    }
  };

  return (
    <div className={styles.toggleType_leverage}>
      <span>{`${t('fund')} ${t('leverage')} ${t('total')} (${t('normal')} + ${t('excellent')})`}</span>
      <div className={styles.toggleType_leverage_item}>
        <div
          className={`${styles.etf_leverage} ${isEtf ? styles.cursorPointer : ''}`}
          onClick={() => navigateToFundLeverage('mutual')}
        >
          {t('unit')} {t('normal')} ({t('mutual')})
        </div>
        <div
          className={`${styles.mutual_leverage} ${isEtf ? '' : styles.cursorPointer}`}
          onClick={() => navigateToFundLeverage('etf')}
        >
          {t('unit')} {t('excellent')} (ETF)
        </div>
      </div>
    </div>
  );
};

export default ToggleTypeLeverage;
