import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber } from 'helpers/utils/string';
import { IMarketOptionsOverviewAdditional } from 'modules/MarketOverview/models';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import { OptionEnum } from 'modules/Shared/Models/option';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';
import RealDataTabItemByColumnChart from '../../../Shared/RealDataTabItemByColumnChart';


type optionTypeTab = 'buyOption' | 'sellOption' | 'baseInstrument';

const TradeQuantity = ({
  data,
  loading,
}: {
  data: IMarketOptionsOverviewAdditional|null;
  loading: boolean;
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<optionTypeTab>('buyOption');
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab as optionTypeTab);
  };

  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
   <div style="width:100%;display:flex;justify-content:space-between;"> 
    <span>
    ${formatNumber(value ?? 0, {
      prefix: '',
    })}
    </span>
   <span>
    ${data.label}
    </span>
   </div>
    <div style="color:rgba(120, 123, 134, 1)">${t('sumOfSellAndBuyOption')}</div>
   </div>
    `;
  };

  const tabItem = useMemo(
    () => [
      {
        key: 'buyOption',
        data: data?.tradeQuantity?.buy.map(item => ({
          label: item.optionName,
          pageUrl: item.pageUrl,
          tradeQuantity: item.tradeQuantity,
          y: item.value,
        })) ?? [],
      },
      {
        key: 'sellOption',
        data: data?.tradeQuantity?.sell.map(item => ({
          label: item.optionName,
          pageUrl: item.pageUrl,
          tradeQuantity: item.tradeQuantity,
          y: item.value,
        })) ?? [],
      },
      {
        key: 'baseInstrument',
        data: data?.tradeQuantity?.instrument.map(item => ({
          label: item.optionName,
          pageUrl: item.pageUrl,
          tradeQuantity: item.tradeQuantity,
          y: item.value,
        })) ?? [],
        information: ".",
      },
    ],
    [data]
  );

  const navigateData = useCallback((type: optionTypeTab) => {
    return {
      buyOption: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.hame),
        sort: 'desc',
        col: 'tradeQuantity',
      },
      sellOption: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.sell),
        sort: 'desc',
        col: 'tradeQuantity',
      },
      baseInstrument: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.buy),
        sort: 'desc',
        col: 'tradeQuantity',
      },
    }[type];
  }, []);

  return (
    <Card
      title={
        <>
          <Title className="only-desktop" as="h4" children="tradesVolume" />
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
          <Tab
            title={
              <div className={styles.tooltipWrapper}>
                {t(item.key)}
                {item?.information && <InfoTooltip title={item.information} />}
              </div>
            }
            key={item.key}
            tabKey={item.key}
          >
            <RealDataTabItemByColumnChart
              customizeTooltip={item?.key === 'baseInstrument' ? customTooltip : undefined}
              hasAbsoluteColumnChart
              event="closePrice"
              id={`trade-quantity-${item.key}`}
              color="var(--blue)"
              hasAbsoluteValue
              hasSign={false}
              height={249}
              loading={loading}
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

export default TradeQuantity;
