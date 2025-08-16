import { toPersianDate } from 'helpers/utils/date';
import { mergeClass, thousondSeparator } from 'helpers/utils/string';
import { InfoCircle } from 'iconsax-react';
import ManageNumber from 'modules/Shared/Components/ManageNumber';
import styles from 'public/styles/app/fund/shared/leverageAndParentTrend.module.scss';
import { useTranslation } from 'react-i18next';
import { Col, Row, Spinner, Tooltip } from 'react-kod';
import { LeverageInfo } from '../../Models';
import ToggleTypeLeverage from './ToggleTypeLeverage';

export type IntroductionLeverageProps = {
  isEtf?: boolean;
  loading?: boolean;
} & { data: LeverageInfo | undefined };
const DESCRIPTION_LEVERAGE = `همانطور که در نقشه شماتیک مشاهده می‌کنید، صندوق‌های اهرمی از دو واحد «عادی» و «ممتاز» تشکیل شده است.
<br /> واحدهای عادی مناسب افراد <span class="green">ریسک گریز</span> <span>(دارای بازه مشخص سوددهی سالانه)</span> و واحدهای ممتاز مناسب افراد
<span class="red">ریسک پذیر</span> <span >(دریافت سود پس از پوشش دادن کف سود واحد عادی)</span> هستند.`;

const IntroductionLeverage = ({
  data,
  isEtf,
  loading,
}: IntroductionLeverageProps) => {
  const { t } = useTranslation();
  const {
    assetDate,
    nav,
    leverageRatioMultipliedByAssetStructureStockPercent,
    siblingPageUrl,
  } = data ?? {};
  return (
    <Row gutter={[20, 20]} className={styles.wrapper}>
      {data && !loading ? (
        <>
          <Col
            className={mergeClass(
              styles.introduction_leverage_details,
              'xs-24 sm-24 md-24 lg-16'
            )}
          >
            <div className={styles.introduction_leverage_title}>
              <span>{`${t('fund')} ${t('leverage')} (${t('normal')} + ${t(
                'excellent'
              )})`}</span>
              {assetDate && (
                <>
                  <span className={styles.divider}>|</span>
                  <span className={styles.updateDate}>
                    {t('updateDate')} {toPersianDate(assetDate as string)}
                  </span>
                </>
              )}
            </div>
            <div
              className={styles.introduction_leverage_description}
              dangerouslySetInnerHTML={{ __html: DESCRIPTION_LEVERAGE }}
            ></div>
            <div className={styles.introduction_leverage_further}>
              <div className={styles.wrapper_field}>
                <span className={`${styles['top-title']}`}>
                  {t('netTotalAssetValue')}
                </span>
                <div className={`${styles.introduction_leverage_value}`}>
                  {thousondSeparator(nav)}
                </div>
              </div>
              <div className={styles.wrapper_field}>
                <span className={styles['top-title']}>
                  {`${t('stockWeight')} X ${t('leverageFactor')}`}{' '}
                  <Tooltip title={t('minimumRetentionPeriodInfo')}>
                    <InfoCircle size={14} />
                  </Tooltip>
                </span>
                <span className={styles.introduction_leverage_value}>
                  <ManageNumber
                    type='number'
                    value={leverageRatioMultipliedByAssetStructureStockPercent}
                  />
                </span>
              </div>
            </div>
          </Col>
          <Col className="xs-24 sm-24 md-24 lg-8">
            <ToggleTypeLeverage
              isEtf={isEtf}
              siblingPageUrl={siblingPageUrl ?? ''}
            />
          </Col>
        </>
      ) : (
        <div className={mergeClass('center', styles.wrapper_loading)}>
          <Spinner />
        </div>
      )}
    </Row>
  );
};

export default IntroductionLeverage;
