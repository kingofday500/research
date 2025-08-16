import { navigateToMarketInfo } from 'config/routes';
import { ctxFunds } from 'modules/MarketOverview/Context';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import { TDataColumnChartComponent } from 'modules/Shared/Models/Chart';
import { FundTypeCodeEnum } from 'modules/Shared/Models/Fund';
import { useCallback, useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import RealDataTabItemByColumnChart from '../../Shared/RealDataTabItemByColumnChart';
type FundTypeTab = 'fixedIncome' | 'stockType' | 'commodity' | 'others';

const Returns = ({ chartId }: { chartId: string[] }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<FundTypeTab>('stockType');
  const ctx = useContext(ctxFunds);
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab as FundTypeTab);
  };

  const tabItem = useMemo(
    (): { key: string, data: TDataColumnChartComponent[] }[] => [
      // {
      //   key: "fixedIncome",
      //   data: ctx?.return?.daramadSabet,
      // },
      {
        key: 'stockType',
        data: ctx?.return?.sahami.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'commodity',
        data: ctx?.return?.kalayi.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          id: item.instrumentIsin,
          y: item.value,
          subLabel: item.fundType
        })) ?? [],
      },
      {
        key: 'others',
        data: ctx?.return?.sayer.map(item => ({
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
      fixedIncome: {
        object: 'fund' as const,
        category: 'returns',
        fund_type: FundTypeCodeEnum.daramadSabet,
        sort: 'desc',
        col: 'lastPriceChangePercent',
      },
      stockType: {
        object: 'fund' as const,
        category: 'returns',
        fund_type: FundTypeCodeEnum.darSahaam,
        sort: 'desc',
        col: 'lastPriceChangePercent',
      },
      commodity: {
        object: 'fund' as const,
        category: 'returns',
        fund_type: FundTypeCodeEnum.kalayi,
        sort: 'desc',
        col: 'lastPriceChangePercent',
      },
      others: {
        object: 'fund' as const,
        category: 'returns',
        fund_type: FundTypeCodeEnum.sayer,
        sort: 'desc',
        col: 'lastPriceChangePercent',
      },
    }[type];
  }, []);

  return (
    <Card
      title={
        <>
          <Title className="only-desktop" as="h4" children="returns" />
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
          <Tab key={item.key} title={t(item.key)} tabKey={item.key}>
            <RealDataTabItemByColumnChart
              isPercentageValue
              event="lastPrice"
              id={`returns-${chartId[index]}`}
              loading={false}
              height={249}
              hasSign={false}
              yAxisPercentage
              data={item?.data}
            />
          </Tab>
        ))}
      </Tabs>
    </Card>
  );
};

export default Returns;
