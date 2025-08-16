import infoDescription from 'config/api/realData/tooltipInfo.json';
import { navigateToMarketInfo } from 'config/routes';
import detectingIsMobile from 'helpers/utils/detectingIsMobile';
import { formatNumber, thousondSeparator } from 'helpers/utils/string';
import { IOverViewIndustryAdditonal } from 'modules/MarketOverview/models';
import ColumnChartAbsoluteValue from 'modules/Shared/Components/Charts/ColumnChartAbsoluteValue';
import ColumnChartPositiveAndNegativeValue from 'modules/Shared/Components/Charts/ColumnChartPositiveAndNegativeValue';
import InfoTooltip from 'modules/Shared/Components/InfoTooltip';
import More from 'modules/Shared/Components/More';
import NavigationLoading from 'modules/Shared/Components/PageWrapper/NavigationLoading';
import Title from 'modules/Shared/Components/Title';
import styles from 'public/styles/app/market-overview/index.module.scss';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tab, Tabs } from 'react-kod';

const RealTransactions = ({
  transactionData,
  isLoading,
}: {
  transactionData: IOverViewIndustryAdditonal;
  isLoading: boolean;
}) => {
  const [activeTab, setActiveTab] = useState<string>('perCapita');
  const { t } = useTranslation();

  const handleActiveTab = (tab: string) => {
    setActiveTab(tab);
  };
  const manipulateIndividualBuyPerCapita = transactionData?.individualBuyPerCapita.map(item => ({
    label: item.key,
    pageUrl: item.pageUrl,
    id: item.isin,
    y: item.value,
  })) ?? []
  const manipulateCustomerPowers = transactionData?.customerPowers.map(item => ({
    label: item.key,
    pageUrl: item.pageUrl,
    id: item.isin,
    y: item.value,
  })) ?? []

  const manipulateIndividualBuyMinusSellCapitals = transactionData?.individualBuyMinusSellCapitals.map(item => ({
    label: item.key,
    pageUrl: item.pageUrl,
    id: item.isin,
    y: item.value,
  })) ?? []
  const tabItem = useMemo(
    () => [
      {
        key: 'perCapita',
        data: detectingIsMobile()
          ? [
            ...(manipulateIndividualBuyPerCapita.slice(0, 5) ?? []),
            ...(manipulateIndividualBuyPerCapita.slice(15, 20) ?? []),
          ]
          : manipulateIndividualBuyPerCapita,
        information: infoDescription.perCapita,
        color: null,
        href: navigateToMarketInfo({
          object: 'industry',
          category: 'realTransactions',
          col: 'buyPerCapita',
          sort: 'desc',
        }),
      },
      {
        key: 'realBuyPower',
        data: detectingIsMobile()
          ? manipulateCustomerPowers.slice(0, 5)
          : manipulateCustomerPowers,
        information: infoDescription.realBuyPower,
        color: 'var(--blue)',
        href: navigateToMarketInfo({
          object: 'industry',
          category: 'realTransactions',
          col: 'customerPowers',
          sort: 'desc',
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
          object: 'industry',
          category: 'realTransactions',
          col: 'individualBuyMinusSellCapitals',
          sort: 'desc',
        }),
      },
    ],
    [transactionData, isLoading]
  );
  const customTooltip = (data: any, value: any) => {
    return ` <div style="font-size:.8125rem;display:flex;flex-flow:column;align-items:center;gap:10px;">
    <span>
    ${data.label}
    </span>
    <span>
    ${(activeTab === 'realBuyPower' ? thousondSeparator : formatNumber)(
      value ?? 0,
      {
        prefix: '',
      }
    )}
    </span>
    `;
  };
  return (
    <div id="realTransaction" className={styles.titleWrapper}>
      <Title size={'extra-large'} mobileSize="medium">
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
              {isLoading ? (
                <div className={styles.transactionLoading}>
                  <NavigationLoading />
                </div>
              ) : activeTab === 'realBuyPower' || activeTab === 'netRealBuy' ? (
                <ColumnChartAbsoluteValue
                  id={`realTransaction-industry-${item.key}`}
                  loading={isLoading}
                  height={400}
                  color={item.color}
                  data={item.data}
                  customTooltip={customTooltip}
                />
              ) : (
                <ColumnChartPositiveAndNegativeValue
                  id={`realTransaction-industry-${item.key}`}
                  loading={isLoading}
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
