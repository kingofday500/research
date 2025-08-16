import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { ctxFunds } from 'modules/MarketOverview/Context';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';

const RealTransactions = () => {
  const [activeTab, setActiveTab] = useState('perCapita');
  const { t } = useTranslation();
  const ctx = useContext(ctxFunds);
  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
  const manipulateIndividualPerCapitas = ctx?.individualPerCapitas.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
    subLabel: item.fundType
  })) ?? []
  const manipulateCustomerPowers = ctx?.customerPowers.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
    subLabel: item.fundType
  })) ?? []

  const manipulateIndividualBuyMinusSellCapitals = ctx?.individualBuyMinusSellCapitals.map(item => ({
    label: item.symbol,
    pageUrl: item.pageUrl,
    id: item.instrumentIsin,
    y: item.value,
    subLabel: item.fundType
  })) ?? []
  const tabItem = useMemo(
    () => [
      {
        key: 'perCapita',
        data: detectingIsMobile()
          ? [
            ...(manipulateIndividualPerCapitas.slice(0, 5) ?? []),
            ...(manipulateIndividualPerCapitas.slice(15, 20) ?? []),
          ]
          : manipulateIndividualPerCapitas,
        information: infoDescription.perCapita,
        color: null,
        href: navigateToMarketInfo({
          object: 'fund',
          category: 'realTransactions',
          sort: 'desc',
          col: 'individualBuyPerCapita',
        }),
      },
      {
        key: 'buyPower',
        data: detectingIsMobile()
          ? manipulateCustomerPowers.slice(0, 5)
          : manipulateCustomerPowers,
        information: infoDescription.realBuyPower,
        color: 'var(--blue)',
        href: navigateToMarketInfo({
          object: 'fund',
          category: 'realTransactions',
          sort: 'desc',
          col: 'customerPowerByFormula',
        }),
      },
      {
        key: 'netRealBuy',
        data: detectingIsMobile()
          ? manipulateIndividualBuyMinusSellCapitals.slice(0, 5)
          : manipulateIndividualBuyMinusSellCapitals,
        information: infoDescription.netRealBuy,
        color: 'var(--green)',
        href: navigateToMarketInfo({
          object: 'fund',
          category: 'realTransactions',
          sort: 'desc',
          col: 'individualBuyMinusSellPerCapital',
        }),
      },
    ],
    []
  );
  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span style="direction:trl">
    ${(activeTab === 'realBuyPower' ? thousondSeparator : formatNumber)(
      value ?? 0,
      {
        prefix: '',
      }
    )}
    </span>
    <span>
    ${data.subLabel ? `<div style="color:var(--purple)">${data?.subLabel ?? ''}</div>` : ''}
    </span>
    `;
  };
  return (
    <div id="real-transaction" className={styles.titleWrapper}>
      <Title size="extra-large" mobileSize="medium">
        {'realTransactions'}
      </Title>

      <Tabs onChange={handleActiveTab} activeTab={activeTab} variant="pill">
        {tabItem.map((item) => (
          <Tab
            key={item.key}
            tabKey={item.key}
            title={
              <div className={styles.tooltipWrapper}>
                {t(item.key)}
                <InfoTooltip title={item.information} />
              </div>
            }
          >
            <Card
              title={<div></div>}
              extra={<More href={item.href} target={'_self'} />}
            >
              {activeTab === 'buyPower' || activeTab === 'netRealBuy' ? (
                <ColumnChartAbsoluteValue
                  id={`realTransaction-fund-${item.key}`}
                  loading={false}
                  height={400}
                  color={item.color}
                  data={item.data}
                  customTooltip={customTooltip}
                />
              ) : (
                <ColumnChartPositiveAndNegativeValue
                  id={`realTransaction-fund-${item.key}`}
                  loading={false}
                  height={400}
                  color={item.color}
                  data={item.data}
                />
              )}
            </Card>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default RealTransactions;
