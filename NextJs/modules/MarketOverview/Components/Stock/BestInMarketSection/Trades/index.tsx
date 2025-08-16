import { navigateToMarketInfo } from 'config/routes';
import More from 'modules/Shared/Components/More';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import TopTradesCapital from './TopTradesCapital';
import TopTradesQuantity from './TopTradesQuantity';
import Title from 'modules/Shared/Components/Title';

const Trades = ({
  tradesQuantityChartId,
  tradesCapitalChartId,
}: {
  tradesQuantityChartId: string;
  tradesCapitalChartId: string;
}) => {
  const [activeTab, setActiveTab] = useState<string>('mostValue');
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
  const { t } = useTranslation();
  return (
    <Card
      title={
        <>
          <div className="only-mobile"></div>
          <Title className="only-desktop" as="h4" children="trades" />
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo({
            object: 'stocks',
            category: 'tradesAndMarket',
            sort: 'desc',
            col:
              activeTab === 'mostVolume'
                ? 'tradeQuantity'
                : activeTab === 'mostValue'
                  ? 'tradeCapital'
                  : activeTab === 'suspicious'
                    ? 'suspiciousValue'
                    : 'tradeQuantity',
          })}
          target={'_self'}
        />
      }
    >
      <Tabs
        onChange={handleActiveTab}
        activeTab={activeTab}
        variant="pill"
        mobileVariant="normal"
      >
        <Tab key="mostValue" tabKey="mostValue" title={t('mostValueTrades')}>
          <TopTradesCapital chartId={tradesCapitalChartId} />
        </Tab>
        <Tab key="mostVolume" tabKey="mostVolume" title={t('mostVolume')}>
          <TopTradesQuantity chartId={tradesQuantityChartId} />
        </Tab>
      </Tabs>
    </Card>
  );
};

export default Trades;
