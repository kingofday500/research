import LargestInflowAndOutflowCash from 'modules/MarketOverview/Components/Funds/CashFlowSection/largestInflowAndOutflowCash';
import NetInOutCashFlow from 'modules/MarketOverview/Components/Funds/CashFlowSection/NetInOutCashFlow';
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
      id="net-inOut-cashflow"
    >
      <Tab
        key="netInOutCash"
        tabKey="netInOutCash"
        title={<h4> {t('netInOutCashFlow')}</h4>}
      >
        <NetInOutCashFlow
          chartId={[
            'fixedIncome-mobile',
            'stockType-mobile',
            'commodity-mobile',
          ]}
        />
      </Tab>

      <Tab
        key="flowAndOutflowCash"
        tabKey="flowAndOutflowCash"
        title={<h4> {t('largestInflowAndOutflowCash')}</h4>}
      >
        <LargestInflowAndOutflowCash chartId='cashflow-column-fund-mobile' />
      </Tab>
    </Tabs>
  );
};

export default CashFlowMobile;
