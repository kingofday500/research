import isFeatureConfirmed, { featuresEnum } from 'config/isFeatureConfirmed';
import { mergeClass } from 'helpers/utils/string';
import {
  TConditionalOverviewType,
  TOverViewFunds,
  TOverViewIndustry,
  TOverViewStockResult,
} from 'modules/MarketOverview/models';
import PageWrapper from 'modules/Shared/Components/PageWrapper';
import useNavigateByScrollToElement from 'modules/Shared/Hooks/useNavigateByScrollToElement';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useTranslation } from 'react-i18next';
import { TabButtons } from 'react-kod';
import useControl from '../Hooks/useControl';
import useFetchData from '../Hooks/useFetchData';
import { MarketEnum } from '../models';
import MemoizedMarketTab from './MemoizedMarketTab';

type Props = {
  serverActiveTab: string;
  data: TConditionalOverviewType;
};

const MarketOverview = ({ data, serverActiveTab }: Props) => {
  const { t } = useTranslation();
  useNavigateByScrollToElement();
  const { isBodyScrolled, activeTab, handleActiveTab } = useControl();
  const {
    stockTabData,
    fundsTabData,
    loadingStockData,
    loadingFundData,
    industryTabData,
    loadingIndustryData,
  } = useFetchData(data, serverActiveTab, activeTab);

  return (
    <PageWrapper
      id={'market-overview'}
      className={mergeClass(styles.marketOverview, [
        isBodyScrolled,
        styles.bodyScrolled,
      ])}
    >
      <p className={styles.pageHeader}>{t('instantViewMarket')}</p>
      <div className={styles.tabsWrapper}>
        <TabButtons
          id="tab-market-overview"
          className={styles.mainTabs}
          initialActiveKey={MarketEnum.stocks}
          activeKey={activeTab}
          onChange={handleActiveTab as () => void}
          tabs={[
            {
              key: MarketEnum.stocks,
              text: t('stocks'),
            },
            {
              key: MarketEnum.funds,
              text: t('fund'),
            },
            ...(isFeatureConfirmed(featuresEnum.overview_industry)
              ? [
                  {
                    key: MarketEnum.industry,
                    text: t('industry'),
                    disabled: !isFeatureConfirmed(
                      featuresEnum.overview_industry
                    ),
                  },
                ]
              : []),
              ...(isFeatureConfirmed(featuresEnum.overview_option)
              ? [
                  {
                    key: MarketEnum.option,
                    text: t('option'),
                    disabled: !isFeatureConfirmed(
                      featuresEnum.overview_option
                    ),
                  },
                ]
              : []),
          ]}
        />
      </div>
      <div className={`${styles.contentContainer} page`}>
        <MemoizedMarketTab
          activeTab={activeTab}
          stockTabData={stockTabData as TOverViewStockResult}
          industryTabData={industryTabData as TOverViewIndustry}
          fundsTabData={fundsTabData as TOverViewFunds}
          optionTabData={{}} // change later
          loadingOptionData={false} // change later
          loadingStockData={loadingStockData}
          loadingFundData={loadingFundData}
          loadingIndustryData={loadingIndustryData}
        />
      </div>
    </PageWrapper>
  );
};
export default MarketOverview;
