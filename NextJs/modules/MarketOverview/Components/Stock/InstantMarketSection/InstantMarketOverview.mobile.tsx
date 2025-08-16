import { Market } from 'modules/Shared/Models/IndexAreaSplineCharts';
import IndexAreaSplineChartsMobile from 'modules/MarketOverview/Components/Stock/InstantMarketSection/IndexAreaSplineCharts.mobile';
import IndexImpactMobile from 'modules/MarketOverview/Components/Stock/InstantMarketSection/IndexImpact.mobile';
import TodayInfo from 'modules/Shared/Components/TodayInfo';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import { ctxStocks } from '../../../Context';

const InstantMarketOverviewMobile = () => {
  const { t } = useTranslation();
  const ctx = useContext(ctxStocks);
  return (
    <>
      <Card >
        <Tabs className={styles.tabsContainer} defaultActiveTab="bourse">
          <Tab key="bourse" title={t('bourse')} tabKey='bourse'>
            <div
              className={styles.wrapperChart}
              id="bource-index-today-overview"
            >
              <IndexAreaSplineChartsMobile
                market={Market.bource}
                data={ctx?.bourseIndex ?? {}}
              
              />
              <TodayInfo market="stock" data={ctx?.bourseIndex ?? {}} />
            </div>
          </Tab>
          <Tab key="equalWeightIndex" title={t('equalWeightIndex')} tabKey='equalWeightIndex'>
            <IndexAreaSplineChartsMobile
              market={Market.equalWeightIndex}
              data={ctx?.hamVaznIndex ?? {}}
            />
            <TodayInfo
              market="equalWeightIndex"
              data={ctx?.hamVaznIndex ?? {}}
              className={styles.topInfoWrapper}
            />
          </Tab>
          <Tab key="otc" title={t('otc')} tabKey='otc'>
            <div className={styles.wrapperChart}>
              <IndexAreaSplineChartsMobile
                market={Market.otc}
                data={ctx?.faraBourseIndex ?? {}}
              />
              <TodayInfo market="otc" data={ctx?.faraBourseIndex ?? {}} />
            </div>
          </Tab>
        </Tabs>
      </Card>
      <IndexImpactMobile />
    </>
  );
};

export default InstantMarketOverviewMobile;
