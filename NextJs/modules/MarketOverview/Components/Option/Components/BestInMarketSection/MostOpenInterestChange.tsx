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

const MostOpenInterestChange = ({ data, loading }: { data: IMarketOptionsOverviewAdditional|null; loading: boolean }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<optionTypeTab>('buyOption');
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab as optionTypeTab);
  };

  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span style="display:flex;justify-content:space-between;gap:10px;">
    <span>
    ${formatNumber(value ?? 0, {
      prefix: '',
    })}   </span>
        <span style="color:${data.diffPercentage > 0 ? 'green' : 'red'}">
    ${formatNumber(data.diffPercentage ?? 0, {
      prefix: '%',
    })}
    </span>
    </span>
    <span>
    </span>
    `;
  };

  const tabItem = useMemo(
    () => [
      {
        key: 'buyOption',
        data: data?.openPosition?.buy.map(item => ({
          label: item.optionName,
          pageUrl: item.pageUrl,
          diffPercentage: item.diffPercentage,
          y: item.value,
        })) ?? [],
      },
      {
        key: 'sellOption',
        data: data?.openPosition?.sell.map(item => ({
          label: item.optionName,
          pageUrl: item.pageUrl,
          diffPercentage: item.diffPercentage,
          y: item.value,
        })) ?? [],
      },
      {
        key: 'baseInstrument',
        data: data?.openPosition?.instrument.map(item => ({
          label: item.symbol,
          pageUrl: item.pageUrl,
          diffPercentage: item.diffPercentage,
          y: item.value,
        })) ?? [],
        information: '.',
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
        col: 'openPosition',
      },
      sellOption: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.sell),
        sort: 'desc',
        col: 'openPosition',
      },
      baseInstrument: {
        object: 'option' as const,
        category: 'tradesAndMarket',
        option_type: String(OptionEnum.buy),
        sort: 'desc',
        col: 'openPosition',
      },
    }[type];
  }, []);

  return (
    <Card
      title={
        <>
          <Title
            className="only-desktop"
            as="h4"
            children="mostOpenInterestChange"
          />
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
              customizeTooltip={customTooltip}
              hasAbsoluteColumnChart
              event="closePrice"
              id={`open-position-${item.key}`}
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

export default MostOpenInterestChange;
