import useTabsChangeQS from 'modules/Shared/Hooks/useTabsChangeQS';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs } from 'react-kod';
import Returns from './Returns';
import Trades from './TopTradesCapital';

const BestInMarketMobile = () => {
  const { onTabChange, activeTab } = useTabsChangeQS('bestInMarket', 'returns');

  const { t } = useTranslation();

  return (
    <Tabs onChange={onTabChange} activeTab={activeTab} variant="pill">
      <Tab key="returns" tabKey="returns" title={<h4> {t('todayReturns')}</h4>}>
        <Returns chartId="return-best-in-market-mobile" />
      </Tab>

      <Tab
        key="tradeValue"
        tabKey="tradeValue"
        title={<h4> {t('tradesValue')}</h4>}
      >
        <Trades chartId="trades-most-value-mobile" />
      </Tab>
    </Tabs>
  );
};

export default BestInMarketMobile;
