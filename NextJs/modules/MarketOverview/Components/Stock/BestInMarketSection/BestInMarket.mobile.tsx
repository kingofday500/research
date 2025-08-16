import infoDescription from 'config/api/realData/tooltipInfo.json';
import Returns from 'modules/MarketOverview/Components/Stock/BestInMarketSection/Returns';
import SuspiciousVolume from 'modules/MarketOverview/Components/Stock/BestInMarketSection/SuspiciousVolume';
import Trades from 'modules/MarketOverview/Components/Stock/BestInMarketSection/Trades';
import StockSymbolePositiveNegative from 'modules/MarketOverview/Components/Stock/BestInMarketSection/Trades/StockSymbolPositiveNagative';
import TransferOfOwnership from 'modules/MarketOverview/Components/Stock/BestInMarketSection/TransferOfOwnership';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Col, Tab, Tabs } from 'react-kod';

const BestInMarketMobile = () => {
  const [activeTab, setActiveTab] = useState('return');
  const { t } = useTranslation();

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <>
      <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
        <Tab
          key={'return'}
          tabKey="return"
          title={<h4> {t('todayReturns')}</h4>}
        >
          <Returns chartId="return-best-in-market-mobile" />
        </Tab>

        <Tab key={'trades'} tabKey="trades" title={<h4> {t('trades')}</h4>}>
          <Trades
            tradesCapitalChartId="trades-most-value-mobile"
            tradesQuantityChartId="trades-most-volume-mobile"
          />
        </Tab>
        <Tab
          key={'transferOfOwnership'}
          tabKey="transferOfOwnership"
          title={
            <div className={styles.tooltipWrapper}>
              <InfoTooltip title={infoDescription.transferOfOwnership} />
              <h4> {t('transferOfOwnership')}</h4>
            </div>
          }
        >
          <TransferOfOwnership chartId="transfer-of-ownership-mobile" />
        </Tab>
        <Tab
          key={'suspiciousVolume'}
          tabKey="suspiciousVolume"
          title={<h4> {t('suspiciousVolume')}</h4>}
        >
          <SuspiciousVolume chartId="suspicious-volume-mobile" />
        </Tab>
      </Tabs>
      <Col className="xs-24 sm-24 md-24 lg-24 xl-24">
        <StockSymbolePositiveNegative chartId="negative-positive-symbol-chart-mobile" />
      </Col>
    </>
  );
};

export default BestInMarketMobile;
