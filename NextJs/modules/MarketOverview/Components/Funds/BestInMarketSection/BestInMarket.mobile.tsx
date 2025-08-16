import { Tab, Tabs } from 'react-kod';
import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import TradesValue from 'modules/MarketOverview/Components/Funds/BestInMarketSection/TradesValue';
import Returns from 'modules/MarketOverview/Components/Funds/BestInMarketSection/Returns';

const BestInMarketMobile = () => {
  const { onTabChange, activeTab } = useTabsChangeQS('bestInMarket', 'returns');

  const { t } = useTranslation();

  return (
    <Tabs onChange={onTabChange} activeTab={activeTab} variant="pill">
      <Tab
        key={'returns'}
        tabKey="returns"
        title={<h4> {t('todayReturns')}</h4>}
      >
        <Returns
          chartId={[
            'fixedIncome-mobile',
            'stockType-mobile',
            'commodity-mobile',
            'others-mobile',
          ]}
        />
      </Tab>

      <Tab
        key={'tradeValue'}
        tabKey="tradeValue"
        title={<h4> {t('tradesValue')}</h4>}
      >
        <TradesValue
          chartId={[
            'all-mobile',
            'fixedIncome-mobile',
            'stockType-mobile',
            'commodity-mobile',
            'others-mobile',
          ]}
        />
      </Tab>
    </Tabs>
  );
};

export default BestInMarketMobile;
