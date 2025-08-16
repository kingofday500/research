import { navigateTo } from 'config/routes';
import { ArrowLeft } from 'iconsax-react';
import { Button } from 'react-kod';
import staticText from 'config/api/realData/tooltipInfo.json';
import { mergeClass } from 'helpers/utils/string';
import { MarketEnum } from 'modules/MarketOverview/models';
import CustomImage from 'modules/Shared/Components/CustomImage';
import CustomLink from 'modules/Shared/Components/CustomLink';
import styles from 'public/styles/app/market-overview/screener-banner.module.scss';
import { useTranslation } from 'react-i18next';
type Props = {
  market: MarketEnum;
};

const ScreenerBanner = ({ market }: Props) => {
  const { t } = useTranslation();
  const isFund = market === MarketEnum.funds;
  return (
    <div
      className={mergeClass(
        styles.screenerBanner,
        styles[`screener-banner-${market}`]
      )}
    >
      <div className={mergeClass('center', styles.screenerBannerLabel)}>
        <div className={styles.screenerBannerLabelImage}>
          <CustomImage
            src="/img/screenerAndCompare.svg"
            width={69}
            height={58}
            alt="screenerAndCompare"
          />
        </div>

        <div>
          <h5 className={styles.headerBanner}>
            {isFund ? t('monitorTheFunds') : t('stockScreenerOrWatch')}
          </h5>
          <p>{staticText.hintForClickToMore}</p>
        </div>
      </div>
      <CustomLink
        href={isFund ? navigateTo.fundScreenerEtf : navigateTo.stockScreener}
        target={'_self'}
      >
        <Button icon={<ArrowLeft color="var(--bg)" />}>
          {isFund ? t('fundsScreener') : t('stockScreener')}
        </Button>
      </CustomLink>
    </div>
  );
};

export default ScreenerBanner;
