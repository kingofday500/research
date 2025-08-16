import LargestInflowAndOutflowCash from 'modules/MarketOverview/Components/industry/CashFlowSection/LargestInflowAndOutflowCash';
import MainCashFlow from 'modules/MarketOverview/Components/industry/CashFlowSection/MainCashFlow';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';

const CashFlowMobile = () => {
  const { onTabChange, activeTab } = useTabsChangeQS(
    'cashFlow',
    'netInOutCash'
  );

  const { t } = useTranslation();

  return (
    <Tabs
      onChange={onTabChange}
      activeTab={activeTab}
      variant="pill"
      id="net-in-out-cashflow"
    >
      <Tab
        key="netInOutCash"
        tabKey="netInOutCash"
        title={<h4 style={{ fontWeight: 500 }}> {t('netInOutCashFlow')}</h4>}
      >
        <MainCashFlow chartId="combination-line-and-candle-chart-mobile" />
      </Tab>

      <Tab
        key="flowAndOutflowCash"
        tabKey="flowAndOutflowCash"
        title={
          <h4 style={{ fontWeight: 500 }}>
            {' '}
            {t('largestInflowAndOutflowCash')}
          </h4>
        }
      >
        <LargestInflowAndOutflowCash chartId="cashflow-column-industry-mobile" />
      </Tab>
    </Tabs>
  );
};

export default CashFlowMobile;
