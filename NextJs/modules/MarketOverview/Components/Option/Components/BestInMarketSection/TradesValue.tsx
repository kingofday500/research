import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';
import ColumnStackedChart from 'modules/Shared/Components/Charts/ColumnStackedChart';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import { OptionEnum } from 'modules/Shared/Models/option';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import RealDataTabItemByColumnChart from '../../../Shared/RealDataTabItemByColumnChart';

type TDataColumnChartComponent = {
  label: string;
  pageUrl: string;
  tradeQuantity: number | undefined;
  y: number;
};

type TBaseInstrumentItem = {
  label: string;
  buySum: number;
  sellSum: number;
};

type OptionTypeTab = 'buyOption' | 'sellOption' | 'baseInstrument';

type TabItemType =
  | {
      key: 'buyOption' | 'sellOption';
      data: TDataColumnChartComponent[];
      information?: string;
    }
  | {
      key: 'baseInstrument';
      data: TBaseInstrumentItem[];
      information?: string;
    };

const TradesValue = ({
  data,
  loading,
}: {
  data: IMarketOptionsOverviewAdditional | null;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<OptionTypeTab>('buyOption');

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab as OptionTypeTab);
  };

  const customBaseInstrumentTooltip = (data: any) => {
    return `
      <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
        <div style="width:100%;display:flex;justify-content:space-between;"> 
          <span>${formatNumber(data[0].total ?? 0)}</span>
          <span>${data[0].label}</span>
        </div>
        <div style="color:rgba(120, 123, 134, 1)">${t('sumOfSellAndBuyOption')}</div>
        <div style="width:100%;display:flex;justify-content:space-between;">
          <span style="color:var(--green)">${formatNumber(data[0].y ?? 0)}</span>
          <span>${t('buyOption')}</span>
        </div>
        <div style="width:100%;display:flex;justify-content:space-between;">
          <span style="color:var(--red)">${formatNumber(data[1].y ?? 0)}</span>
          <span>${t('sellOption')}</span>
        </div>
      </div>
    `;
  };

  const tabItem: TabItemType[] = useMemo(() => {
    return [
      {
        key: 'buyOption',
        data:
          data?.tradeCapital?.buy.map((item) => ({
            label: item.optionName,
            pageUrl: item.pageUrl,
            tradeQuantity: item.tradeQuantity,
            y: item.value,
          })) ?? [],
      },
      {
        key: 'sellOption',
        data:
          data?.tradeCapital?.sell.map((item) => ({
            label: item.optionName,
            pageUrl: item.pageUrl,
            tradeQuantity: item.tradeQuantity,
            y: item.value,
          })) ?? [],
      },
      {
        key: 'baseInstrument',
        data:
          data?.tradeCapital?.instrument.map((item) => ({
            label: item.symbol,
            buySum: item.buySum,
            sellSum: item.sellSum,
          })) ?? [],
        information: '.',
      },
    ];
  }, [data]);

  const navigateData = useCallback((type: OptionTypeTab) => {
    return {
      buyOption: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.hame),
        sort: 'desc',
        col: 'tradeCapital',
      },
      sellOption: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.sell),
        sort: 'desc',
        col: 'tradeCapital',
      },
      baseInstrument: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.buy),
        sort: 'desc',
        col: 'tradeCapital',
      },
    }[type];
  }, []);

  return (
    <Card
      title={
        <>
          <Title className="only-desktop" as="h4" children="mostValueTrades" />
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
        {tabItem.map((item) => (
          <Tab
            title={
              <div className={styles.tooltipWrapper}>
                {t(item.key)}
                {item.information && <InfoTooltip title={item.information} />}
              </div>
            }
            key={item.key}
            tabKey={item.key}
          >
            {item.key === 'baseInstrument' ? (
              <ColumnStackedChart
                customTooltip={customBaseInstrumentTooltip}
                height={249}
                loading={loading}
                id="trades-value-base-instrument"
                seriesData={[
                  {
                    name: 'buySum',
                    color: 'var(--green)',
                    data: item.data.map((i) => ({
                      label: i.label,
                      value: i.buySum,
                    })),
                  },
                  {
                    name: 'sellSum',
                    color: 'var(--red)',
                    data: item.data.map((i) => ({
                      label: i.label,
                      value: i.sellSum,
                    })),
                  },
                ]}
              />
            ) : (
              <RealDataTabItemByColumnChart
                hasAbsoluteColumnChart
                event="closePrice"
                id={`trades-value-${item.key}`}
                color="var(--blue)"
                hasAbsoluteValue
                hasSign={false}
                height={249}
                loading={loading}
                data={detectingIsMobile() ? item.data.slice(0, 5) : item.data}
              />
            )}
          </Tab>
        ))}
      </Tabs>
    </Card>
  );
};

export default TradesValue;
