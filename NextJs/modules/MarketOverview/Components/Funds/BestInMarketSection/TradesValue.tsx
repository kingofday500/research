import { useCallback, useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { navigateToMarketInfo } from 'config/routes';
import { ctxFunds } from 'modules/MarketOverview/Context';
import More from 'modules/Shared/Components/More';
import { Card, Tab, Tabs } from 'react-kod';
import { FundTypeCodeEnum } from 'modules/Shared/Models/Fund';
import RealDataTabItemByColumnChart from '../../Shared/RealDataTabItemByColumnChart';
import Title from 'modules/Shared/Components/Title';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';

type FundTypeTab = 'all' | 'fixedIncome' | 'stockType' | 'commodity' | 'others';
const TradesValue = ({ chartId }: { chartId: string[] }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<FundTypeTab>('all');
  const ctx = useContext(ctxFunds);
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab as FundTypeTab);
  };

  function getTopTenValues(data: any) {
    const allValues = [];

    for (const group in data) {
      if (data.hasOwnProperty(group)) {
        const items = data[group];
        allValues.push(...items);
      }
    }
    return allValues.sort((a, b) => b.value - a.value).slice(0, 10);
  }

  const tabItem = useMemo(
    () => [
      {
        key: 'all',
        data: getTopTenValues(ctx?.tradesCapital)?.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'fixedIncome',
        data: ctx?.tradesCapital?.daramadSabet?.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'stockType',
        data: ctx?.tradesCapital?.sahami?.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'commodity',
        data: ctx?.tradesCapital?.kalayi?.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'others',
        data: ctx?.tradesCapital?.sayer?.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
    ],
    []
  );

  const navigateData = useCallback((type: FundTypeTab) => {
    return {
      all: {
        object: 'fund' as const,
        category: 'tradesAndMarket',
        fund_type: FundTypeCodeEnum.hame,
        sort: 'desc',
        col: 'tradeCapital',
      },
      fixedIncome: {
        object: 'fund' as const,
        category: 'tradesAndMarket',
        fund_type: FundTypeCodeEnum.daramadSabet,
        sort: 'desc',
        col: 'tradeCapital',
      },
      stockType: {
        object: 'fund' as const,
        category: 'tradesAndMarket',
        fund_type: FundTypeCodeEnum.darSahaam,
        sort: 'desc',
        col: 'tradeCapital',
      },
      commodity: {
        object: 'fund' as const,
        category: 'tradesAndMarket',
        fund_type: FundTypeCodeEnum.kalayi,
        sort: 'desc',
        col: 'tradeCapital',
      },
      others: {
        object: 'fund' as const,
        category: 'tradesAndMarket',
        fund_type: FundTypeCodeEnum.sayer,
        sort: 'desc',
        col: 'tradeCapital',
      },
    }[type];
  }, []);

  return (
    <Card
      title={
        <>
          <Title className="only-desktop" as="h4" children="tradesValue" />
          <div className="only-mobile"></div>
        </>
      }
      extra={
        <More
          href={navigateToMarketInfo(navigateData(activeTab))}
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
        {tabItem.map((item, index) => (
          <Tab title={t(item.key)} key={item.key} tabKey={item.key}>
            <RealDataTabItemByColumnChart
              hasAbsoluteColumnChart
              event="closePrice"
              id={`trades-value-${chartId[index]}`}
              color="var(--blue)"
              hasSign={false}
              height={249}
              loading={false}
              data={
                detectingIsMobile()
                  ? (item.data?.slice(0, 5) ?? [])
                  : (item.data ?? [])
              }
            />
          </Tab>
        ))}
      </Tabs>
    </Card>
  );
};

export default TradesValue;
