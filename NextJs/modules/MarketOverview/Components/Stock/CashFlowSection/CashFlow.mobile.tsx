import LargestInflowAndOutflowCash from 'modules/MarketOverview/Components/Stock/CashFlowSection/LargestInflowAndOutflowCash';
import MainCashFlow from 'modules/MarketOverview/Components/Stock/CashFlowSection/MainCashFlow';
import { useState } from 'react';
import { Tab, Tabs } from 'react-kod';
import { useTranslation } from 'react-i18next';
import styles from 'public/styles/app/market-overview/cashflow.module.scss';

const CashFlowMobile = () => {
  const [activeTab, setActiveTab] = useState('mainCashFlow');
  const { t } = useTranslation();

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
      <Tab
        key={'mainCashFlow'}
        tabKey="mainCashFlow"
        title={
          <div className={styles.cashTabsTitle}>
            <h4> {t('netInOutCashFlow')}</h4>
          </div>
        }
      >
        <MainCashFlow chartId="combination-line-and-candle-chart-mobile" />
      </Tab>

      <Tab
        key={'flowAndOutflowCash'}
        tabKey="flowAndOutflowCash"
        title={
          <div className={styles.cashTabsTitle}>
            <h4> {t('largestInflowAndOutflowCash')}</h4>
          </div>
        }
      >
        <LargestInflowAndOutflowCash chartId='cashflow-column-stock-mobile' />
      </Tab>
    </Tabs>
  );
};

export default CashFlowMobile;
